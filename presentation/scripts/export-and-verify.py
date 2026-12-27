"""Export 3-page 16:9 vector PDF, exact 1920x1080 PNG previews, 3-slide contact sheet,
and run full multi-viewport + OS dark-mode immunity + Presenter sync + offline + PDF QA.

Portable across Windows, Linux, and macOS:
- Writes committed previews to presentation/previews/
- Writes vector PDF and portable relative-path QA summary to presentation/exports/
- Keeps intermediate QA screenshots inside a temporary directory unless --qa-dir is specified.
"""

from __future__ import annotations

import argparse
import functools
import http.server
import json
from pathlib import Path
import socketserver
import tempfile
import threading
import time

import fitz  # PyMuPDF
from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright

PRES_ROOT = Path(__file__).resolve().parents[1]
DIST_DIR = PRES_ROOT / "dist"
OFFLINE_HTML = PRES_ROOT / "offline" / "ClubFlow-Presentation-Offline.html"
EXPORTS_DIR = PRES_ROOT / "exports"
PREVIEWS_DIR = PRES_ROOT / "previews"
BASELINE_DIR = PRES_ROOT / "baseline"

PDF_NAME = "24127044-24127177-24127505_slides.pdf"
VIEWPORTS = [
    (1920, 1080),
    (1600, 900),
    (1440, 810),
    (1366, 768),
    (1280, 720),
]


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format, *args):  # noqa: A002
        pass


def start_local_server(directory: Path):
    handler = functools.partial(QuietHandler, directory=str(directory))
    httpd = socketserver.ThreadingTCPServer(("127.0.0.1", 0), handler)
    httpd.daemon_threads = True
    port = httpd.server_address[1]
    thread = threading.Thread(target=httpd.serve_forever, daemon=True)
    thread.start()
    return httpd, port


def launch_browser(p):
    for kwargs in (
        {"channel": "chrome", "headless": True},
        {"channel": "msedge", "headless": True},
        {"headless": True},
    ):
        try:
            return p.chromium.launch(**kwargs)
        except Exception:
            continue
    raise RuntimeError("Could not launch Chromium, Chrome, or Edge via Playwright.")


def load_font(bold: bool, size: int):
    candidates = (
        [
            "C:/Windows/Fonts/segoeuib.ttf",
            "arialbd.ttf",
            "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
            "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
            "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
        ]
        if bold
        else [
            "C:/Windows/Fonts/segoeui.ttf",
            "arial.ttf",
            "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
            "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
            "/System/Library/Fonts/Supplemental/Arial.ttf",
        ]
    )
    for c in candidates:
        try:
            return ImageFont.truetype(c, size)
        except OSError:
            continue
    return ImageFont.load_default()


def rel_posix(path: Path) -> str:
    return path.resolve().relative_to(PRES_ROOT.resolve()).as_posix()


def make_contact_sheet(slide_pngs: list[Path], out_path: Path) -> None:
    """Create a crisp 4-slide 2x2 editorial contact sheet (2160x1380) with labels."""
    bg = Image.new("RGB", (2160, 1380), (230, 237, 246))
    draw = ImageDraw.Draw(bg)

    draw.rectangle([0, 0, 2160, 106], fill=(11, 21, 38))
    font_title = load_font(True, 31)
    font_sub = load_font(False, 19)
    font_cap = load_font(True, 21)

    draw.text(
        (48, 22),
        "ClubFlow Final Project Presentation (CSC13008 PA6) - Final 4-Slide Contact Sheet",
        fill=(255, 255, 255),
        font=font_title,
    )
    draw.text(
        (48, 66),
        "Team 24127044-24127177-24127505 | Solutions Architect Blueprint Edition (>= 12px at 720p) | 16:9 Widescreen",
        fill=(148, 163, 184),
        font=font_sub,
    )

    labels = [
        "Slide 01: Scope (F1-F11) & Product Decisions",
        "Slide 02: System Architecture",
        "Slide 03: What Does Not Work Yet",
        "Slide 04: Our LLM Workflow",
    ]

    thumb_w, thumb_h = 1008, 567  # exact 16:9
    positions = [
        (48, 150),
        (1104, 150),
        (48, 768),
        (1104, 768),
    ]

    for idx, (png_path, (px, py)) in enumerate(zip(slide_pngs, positions)):
        img = Image.open(png_path).convert("RGB").resize((thumb_w, thumb_h), Image.Resampling.LANCZOS)
        draw.rounded_rectangle([px - 3, py - 3, px + thumb_w + 3, py + thumb_h + 3], radius=8, fill=(195, 208, 224))
        bg.paste(img, (px, py))
        draw.text((px, py - 32), labels[idx], fill=(11, 21, 38), font=font_cap)

    bg.save(out_path, format="PNG", optimize=True)


def run_qa_and_export(qa_dir: Path) -> dict:
    EXPORTS_DIR.mkdir(parents=True, exist_ok=True)
    PREVIEWS_DIR.mkdir(parents=True, exist_ok=True)
    qa_dir.mkdir(parents=True, exist_ok=True)

    assert (DIST_DIR / "index.html").is_file(), "dist/index.html missing; run `node scripts/build.mjs` first."
    assert OFFLINE_HTML.is_file(), "offline/ClubFlow-Presentation-Offline.html missing; run `node scripts/build.mjs` first."

    httpd, port = start_local_server(DIST_DIR)
    base_url = f"http://127.0.0.1:{port}"
    results: dict = {"checks": {}, "errors": [], "warnings": []}

    try:
        with sync_playwright() as p:
            browser = launch_browser(p)

            # ------------------------------------------------------------------
            # 1. Production Build (dist/) Interactive, Motion, Keyboard & Viewport QA
            # ------------------------------------------------------------------
            context = browser.new_context(viewport={"width": 1920, "height": 1080}, device_scale_factor=1)
            page = context.new_page()

            console_errors: list[str] = []
            page_errors: list[str] = []
            external_requests: list[str] = []
            failed_requests: list[str] = []

            page.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)
            page.on("pageerror", lambda err: page_errors.append(str(err)))
            page.on(
                "request",
                lambda req: external_requests.append(req.url)
                if not req.url.startswith((base_url, "data:", "blob:"))
                else None,
            )
            page.on("requestfailed", lambda req: failed_requests.append(f"{req.url} ({req.failure})"))
            page.on("response", lambda res: failed_requests.append(f"HTTP {res.status} {res.url}") if res.status >= 400 else None)

            page.goto(f"{base_url}/", wait_until="networkidle")
            page.evaluate("() => document.fonts.ready")
            time.sleep(0.35)

            fonts_info = page.evaluate("""() => {
                const loaded = [];
                for (const f of document.fonts) {
                    if (f.status === 'loaded') loaded.push(`${f.family}:${f.weight}`);
                }
                return Array.from(new Set(loaded)).sort();
            }""")
            results["checks"]["fonts_loaded"] = fonts_info
            assert any("Be Vietnam Pro" in f for f in fonts_info), f"Be Vietnam Pro did not load: {fonts_info}"
            assert any("JetBrains Mono" in f for f in fonts_info), f"JetBrains Mono did not load: {fonts_info}"

            # Check live packet motion on Slide 1 during playback
            page.keyboard.press("r")
            s1_packet_seen = False
            for _ in range(20):
                op = page.evaluate("""() => {
                    const p = document.querySelector('#slide-layer .lc-packet');
                    return p ? parseFloat(p.getAttribute('opacity') || '0') : 0;
                }""")
                if op > 0.1:
                    s1_packet_seen = True
                    break
                time.sleep(0.08)
            results["checks"]["slide1_packet_animated"] = s1_packet_seen
            assert s1_packet_seen, "Slide 1 packet did not animate!"

            # Test keyboard navigation -> Slide 2, verify unified Light Theme + packet motion + 3 flow modes
            page.keyboard.press("ArrowRight")
            time.sleep(0.3)
            assert page.evaluate("() => window.__CLUBFLOW_DECK__.getState().slideIndex") == 1
            assert not page.evaluate("() => document.getElementById('stage-shell').classList.contains('is-dark-stage')")
            assert not page.evaluate("() => Boolean(document.querySelector('.slide-frame--dark'))")

            s2_packet_seen = False
            for _ in range(22):
                op = page.evaluate("""() => {
                    const p = document.querySelector('#slide-layer .arch-packet--req');
                    return p ? parseFloat(p.getAttribute('opacity') || '0') : 0;
                }""")
                if op > 0.1:
                    s2_packet_seen = True
                    break
                time.sleep(0.08)
            results["checks"]["slide2_packet_animated"] = s2_packet_seen
            assert s2_packet_seen, "Slide 2 request packet did not animate!"

            page.click('[data-arch-flow="cv"]')
            time.sleep(0.2)
            assert page.get_attribute('[data-arch-flow="cv"]', "aria-pressed") == "true"
            page.click('[data-arch-flow="auth"]')
            time.sleep(0.2)
            assert page.get_attribute('[data-arch-flow="auth"]', "aria-pressed") == "true"
            page.click('[data-arch-flow="api"]')

            # Test Space -> Slide 3 -> Slide 4, ArrowLeft -> Slide 3, Home -> Slide 1, End -> Slide 4, 1/2/3/4 jumps
            page.keyboard.press("Space")
            time.sleep(0.15)
            assert page.evaluate("() => window.__CLUBFLOW_DECK__.getState().slideIndex") == 2
            page.keyboard.press("Space")
            time.sleep(0.2)
            assert page.evaluate("() => window.__CLUBFLOW_DECK__.getState().slideIndex") == 3
            s4_packet_seen = False
            for _ in range(20):
                op = page.evaluate("""() => {
                    const p = document.querySelector('#slide-layer .wf-packet');
                    return p ? parseFloat(p.getAttribute('opacity') || '0') : 0;
                }""")
                if op > 0.1:
                    s4_packet_seen = True
                    break
                time.sleep(0.08)
            results["checks"]["slide4_packet_animated"] = s4_packet_seen
            assert s4_packet_seen, "Slide 4 workflow packet did not animate!"

            page.keyboard.press("ArrowLeft")
            assert page.evaluate("() => window.__CLUBFLOW_DECK__.getState().slideIndex") == 2
            page.keyboard.press("Home")
            assert page.evaluate("() => window.__CLUBFLOW_DECK__.getState().slideIndex") == 0
            page.keyboard.press("End")
            assert page.evaluate("() => window.__CLUBFLOW_DECK__.getState().slideIndex") == 3
            page.keyboard.press("4")
            assert page.evaluate("() => window.__CLUBFLOW_DECK__.getState().slideIndex") == 3
            page.keyboard.press("1")
            assert page.evaluate("() => window.__CLUBFLOW_DECK__.getState().slideIndex") == 0

            # Test Shortcuts overlay (?) and Escape
            page.keyboard.press("?")
            assert not page.is_hidden("#help-overlay")
            page.keyboard.press("Escape")
            assert page.is_hidden("#help-overlay")

            # Test Reduced Motion (M) and Static Mode (S)
            page.keyboard.press("m")
            assert page.evaluate("() => document.documentElement.classList.contains('is-reduced-motion')")
            page.keyboard.press("m")
            assert not page.evaluate("() => document.documentElement.classList.contains('is-reduced-motion')")

            page.keyboard.press("s")
            assert page.evaluate("() => document.documentElement.classList.contains('is-static-mode')")
            page.keyboard.press("s")

            # Multi-viewport scaling & overflow audit across 1920x1080 .. 1280x720
            viewport_audit = []
            readability_1280 = []
            for vw, vh in VIEWPORTS:
                page.set_viewport_size({"width": vw, "height": vh})
                page.evaluate("() => { window.dispatchEvent(new Event('resize')); return new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); }")
                time.sleep(0.08)
                for idx in range(4):
                    page.evaluate(f"() => window.__CLUBFLOW_DECK__.goTo({idx}, true)")
                    time.sleep(0.06)
                    metrics = page.evaluate("""() => {
                        const frame = document.querySelector('#slide-layer .slide-frame');
                        const rect = frame.getBoundingClientRect();
                        const scale = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--stage-scale'));
                        const overflowX = frame.scrollWidth - frame.clientWidth;
                        const overflowY = frame.scrollHeight - frame.clientHeight;
                        const text = frame.innerText;
                        return {
                            scale: Number(scale.toFixed(4)),
                            fitInsideViewport: rect.left >= -1 && rect.top >= -1 && rect.right <= window.innerWidth + 1 && rect.bottom <= window.innerHeight + 1,
                            overflowX,
                            overflowY,
                            hasEmDash: text.includes('\\u2014'),
                            hasMiddleDot: text.includes('\\u00B7'),
                        };
                    }""")
                    assert metrics["fitInsideViewport"], f"Stage clipped at {vw}x{vh} slide {idx+1}: {metrics}"
                    assert metrics["overflowX"] <= 1 and metrics["overflowY"] <= 1, f"Content overflow at {vw}x{vh} slide {idx+1}: {metrics}"
                    assert not metrics["hasEmDash"], f"Em dash found in rendered DOM on slide {idx+1}"
                    assert not metrics["hasMiddleDot"], f"Middle dot found in rendered DOM on slide {idx+1}"
                    viewport_audit.append({"viewport": f"{vw}x{vh}", "slide": idx + 1, **metrics})

                    if (vw, vh) in [(1600, 900), (1440, 810), (1366, 768), (1280, 720)]:
                        page.evaluate("() => { document.querySelector('.hud-zone').style.display = 'none'; }")
                        page.screenshot(path=str(qa_dir / f"view-{vw}x{vh}-slide{idx+1}.png"))
                        page.evaluate("() => { document.querySelector('.hud-zone').style.display = ''; }")
                    if vw == 1280 and vh == 720:
                        page.evaluate("() => { document.querySelector('.hud-zone').style.display = 'none'; }")
                        rd = page.evaluate("""() => {
                            const frame = document.querySelector('#slide-layer .slide-frame');
                            const scale = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--stage-scale'));
                            const fsScale = 1280 / 1920;
                            const texts = [];
                            const walker = document.createTreeWalker(frame, NodeFilter.SHOW_TEXT);
                            let node;
                            while ((node = walker.nextNode())) {
                                const s = node.textContent.trim();
                                if (!s) continue;
                                const el = node.parentElement;
                                if (!el) continue;
                                const cs = getComputedStyle(el);
                                if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0) continue;
                                const fs = parseFloat(cs.fontSize);
                                texts.push({
                                    fs: Math.round(fs * 10) / 10,
                                    effWindowed: Math.round(fs * scale * 10) / 10,
                                    effFullscreen: Math.round(fs * fsScale * 10) / 10,
                                    words: s.split(/\\s+/).length,
                                });
                            }
                            const effFs = texts.map(t => t.effFullscreen).sort((a,b) => a-b);
                            const rawSizes = texts.map(t => t.fs).sort((a,b) => a-b);
                            return {
                                totalWords: texts.reduce((a, b) => a + b.words, 0),
                                textNodes: texts.length,
                                minRawFs: rawSizes[0] || 0,
                                minEff720FullscreenFs: effFs[0] || 0,
                                medianEff720FullscreenFs: effFs[Math.floor(effFs.length/2)] || 0,
                                nodesUnder12pxAt720Fullscreen: texts.filter(t => t.effFullscreen < 12).length,
                            };
                        }""")
                        assert rd["nodesUnder12pxAt720Fullscreen"] == 0, f"Slide {idx+1} has text under 12px at 720p: {rd}"
                        readability_1280.append({"slide": idx + 1, **rd})
                        page.evaluate("() => { document.querySelector('.hud-zone').style.display = ''; }")

            # Mid-flight Slide 2 trace mode captures (api / auth / cv) at 1280x720
            page.set_viewport_size({"width": 1280, "height": 720})
            page.evaluate("() => { document.documentElement.classList.add('is-capture-mode'); window.dispatchEvent(new Event('resize')); document.querySelector('.hud-zone').style.display = 'none'; }")
            page.evaluate("() => window.__CLUBFLOW_DECK__.goTo(1, true)")
            trace_mid_ok = {}
            for mode in ["api", "auth", "cv"]:
                page.evaluate(f"() => window.__CLUBFLOW_DECK__.setArchFlow('{mode}')")
                time.sleep(0.95)
                pkt_pos = page.evaluate("""() => {
                    const req = document.querySelector('#slide-layer .arch-packet--req');
                    const res = document.querySelector('#slide-layer .arch-packet--res');
                    return {
                        reqOpacity: req ? parseFloat(req.getAttribute('opacity') || '0') : 0,
                        resOpacity: res ? parseFloat(res.getAttribute('opacity') || '0') : 0,
                    };
                }""")
                page.screenshot(path=str(qa_dir / f"trace-1280-s2-{mode}-mid.png"))
                trace_mid_ok[mode] = pkt_pos["reqOpacity"] > 0.1 or pkt_pos["resOpacity"] > 0.1
                assert trace_mid_ok[mode], f"Slide 2 trace mode '{mode}' packet not visible mid-flight: {pkt_pos}"
            results["checks"]["slide2_trace_modes_verified"] = trace_mid_ok

            results["checks"]["viewport_audit_passed"] = len(viewport_audit)
            results["checks"]["readability_1280x720"] = readability_1280
            results["checks"]["dist_console_errors"] = console_errors
            results["checks"]["dist_page_errors"] = page_errors
            results["checks"]["dist_external_requests"] = external_requests
            results["checks"]["dist_failed_requests"] = failed_requests
            assert not console_errors, f"Console errors: {console_errors}"
            assert not page_errors, f"Page errors: {page_errors}"
            assert not external_requests, f"External requests: {external_requests}"
            assert not failed_requests, f"Failed requests: {failed_requests}"
            context.close()

            # ------------------------------------------------------------------
            # 1b. Exact 1920x1080 Clean Static Slide Previews (?capture=1&static=1)
            # ------------------------------------------------------------------
            cap_ctx = browser.new_context(viewport={"width": 1920, "height": 1080}, device_scale_factor=1)
            cap_page = cap_ctx.new_page()
            cap_page.goto(f"{base_url}/?capture=1&static=1", wait_until="networkidle")
            cap_page.evaluate("() => document.fonts.ready")
            cap_page.evaluate("() => { document.querySelector('.hud-zone').style.display = 'none'; }")
            time.sleep(0.2)

            slide_png_names = ["slide-01-scope.png", "slide-02-architecture.png", "slide-03-limitations.png", "slide-04-workflow.png"]
            slide_png_paths: list[Path] = []
            preview_dims = {}
            for idx, fname in enumerate(slide_png_names):
                cap_page.evaluate(f"() => window.__CLUBFLOW_DECK__.goTo({idx}, true)")
                time.sleep(0.12)
                img_stats = cap_page.evaluate("""() => {
                    return Array.from(document.querySelectorAll('#slide-layer img')).map(i => ({
                        alt: i.alt.slice(0, 36),
                        complete: i.complete,
                        naturalWidth: i.naturalWidth,
                        naturalHeight: i.naturalHeight
                    }));
                }""")
                for st in img_stats:
                    assert st["complete"] and st["naturalWidth"] > 0, f"Broken image on slide {idx+1}: {st}"

                out_png = PREVIEWS_DIR / fname
                cap_page.screenshot(path=str(out_png))
                with Image.open(out_png) as chk:
                    assert chk.size == (1920, 1080), f"Preview {fname} expected 1920x1080, got {chk.size}"
                    rgb = chk.convert("RGB")
                    samples = [rgb.getpixel((30, 30)), rgb.getpixel((1890, 30)), rgb.getpixel((30, 1040)), rgb.getpixel((960, 20))]
                    avg_lum = sum(sum(px) / 3 for px in samples) / len(samples)
                    assert avg_lum > 225, f"Slide {idx+1} does not appear to be Light Theme (avg border lum={avg_lum:.1f})"
                    preview_dims[fname] = f"{chk.size[0]}x{chk.size[1]} (light lum={avg_lum:.0f})"
                slide_png_paths.append(out_png)
            results["checks"]["preview_dimensions"] = preview_dims
            cap_ctx.close()

            # ------------------------------------------------------------------
            # 1c. System Dark-Mode Immunity Check (color_scheme="dark")
            # ------------------------------------------------------------------
            dark_ctx = browser.new_context(viewport={"width": 1280, "height": 720}, color_scheme="dark")
            dark_page = dark_ctx.new_page()
            dark_page.goto(f"{base_url}/?capture=1&static=1", wait_until="networkidle")
            dark_page.evaluate("() => document.fonts.ready")
            dark_page.evaluate("() => { document.querySelector('.hud-zone').style.display = 'none'; }")
            dark_lums = {}
            for idx in range(4):
                dark_page.evaluate(f"() => window.__CLUBFLOW_DECK__.goTo({idx}, true)")
                time.sleep(0.08)
                shot_path = qa_dir / f"os-dark-immunity-s{idx+1}.png"
                dark_page.screenshot(path=str(shot_path))
                with Image.open(shot_path) as chk:
                    rgb = chk.convert("RGB")
                    samples = [rgb.getpixel((20, 20)), rgb.getpixel((1260, 20)), rgb.getpixel((20, 700)), rgb.getpixel((640, 15))]
                    avg_lum = round(sum(sum(px) / 3 for px in samples) / len(samples), 1)
                    assert avg_lum > 225, f"Slide {idx+1} darkened under prefers-color-scheme:dark (lum={avg_lum})"
                    dark_lums[f"slide_{idx+1}"] = avg_lum
            results["checks"]["os_dark_mode_immunity_lum"] = dark_lums
            dark_ctx.close()

            # ------------------------------------------------------------------
            # 2. Presenter Console (?presenter=1) & Dual-Window Sync QA
            # ------------------------------------------------------------------
            p_ctx = browser.new_context(viewport={"width": 1360, "height": 820})
            aud_page = p_ctx.new_page()
            aud_page.goto(f"{base_url}/#slide=slide-1", wait_until="networkidle")
            p_page = p_ctx.new_page()
            p_errors: list[str] = []
            p_page.on("pageerror", lambda err: p_errors.append(str(err)))
            p_page.goto(f"{base_url}/?presenter=1", wait_until="networkidle")
            p_page.evaluate("() => document.fonts.ready")
            time.sleep(0.25)
            p_page.click("#p-timer-toggle")
            time.sleep(1.1)
            timer_txt = p_page.inner_text("#p-elapsed-text")
            assert timer_txt != "00:00 / 00:40", f"Presenter timer did not advance: {timer_txt}"
            p_page.screenshot(path=str(qa_dir / "presenter-console.png"))
            p_page.click("#p-next")
            time.sleep(0.25)
            aud_idx = aud_page.evaluate("() => window.__CLUBFLOW_DECK__.getState().slideIndex")
            assert aud_idx == 1, f"Audience window did not sync from Presenter Next click (got {aud_idx})"
            results["checks"]["presenter_console"] = {
                "timer_after_1s": timer_txt,
                "dual_window_sync_ok": aud_idx == 1,
                "errors": p_errors,
            }
            assert not p_errors, f"Presenter errors: {p_errors}"
            p_ctx.close()

            # ------------------------------------------------------------------
            # 3. Single-File Offline HTML Launch via file:// (Zero Network)
            # ------------------------------------------------------------------
            off_ctx = browser.new_context(viewport={"width": 1920, "height": 1080}, offline=True)
            off_page = off_ctx.new_page()
            off_errors: list[str] = []
            off_external: list[str] = []
            off_page.on("console", lambda msg: off_errors.append(msg.text) if msg.type == "error" else None)
            off_page.on("pageerror", lambda err: off_errors.append(str(err)))
            off_page.on(
                "request",
                lambda req: off_external.append(req.url)
                if not req.url.startswith(("file://", "data:", "blob:"))
                else None,
            )
            off_page.goto(OFFLINE_HTML.as_uri(), wait_until="load")
            off_page.evaluate("() => document.fonts.ready")
            time.sleep(0.25)
            off_imgs_ok = True
            for idx in range(4):
                off_page.evaluate(f"() => window.__CLUBFLOW_DECK__.goTo({idx}, true)")
                time.sleep(0.08)
                imgs = off_page.evaluate("""() => Array.from(document.querySelectorAll('#slide-layer img')).map(i => i.complete && i.naturalWidth > 0)""")
                if not all(imgs):
                    off_imgs_ok = False
            results["checks"]["offline_file_uri"] = {
                "images_ok": off_imgs_ok,
                "errors": off_errors,
                "external_requests": off_external,
            }
            assert off_imgs_ok, "Offline file:// had broken images!"
            assert not off_errors, f"Offline errors: {off_errors}"
            assert not off_external, f"Offline external requests: {off_external}"
            off_ctx.close()

            # ------------------------------------------------------------------
            # 4. Official 3-Page 16:9 Vector PDF Export (?print=1)
            # ------------------------------------------------------------------
            pdf_ctx = browser.new_context(viewport={"width": 1920, "height": 1080})
            pdf_page = pdf_ctx.new_page()
            pdf_page.goto(f"{base_url}/?print=1", wait_until="networkidle")
            pdf_page.evaluate("() => document.fonts.ready")
            time.sleep(0.3)

            dup_ids = pdf_page.evaluate("""() => {
                const seen = new Set();
                const dups = [];
                document.querySelectorAll('[id]').forEach(el => {
                    if (seen.has(el.id)) dups.push(el.id);
                    seen.add(el.id);
                });
                return dups;
            }""")
            results["checks"]["print_duplicate_ids"] = dup_ids
            assert not dup_ids, f"Duplicate IDs in print view: {dup_ids}"

            pdf_path = EXPORTS_DIR / PDF_NAME
            pdf_page.pdf(
                path=str(pdf_path),
                width="1920px",
                height="1080px",
                print_background=True,
                margin={"top": "0px", "right": "0px", "bottom": "0px", "left": "0px"},
                prefer_css_page_size=True,
            )
            pdf_ctx.close()
            browser.close()

        # ----------------------------------------------------------------------
        # 5. Deep PDF Inspection via PyMuPDF (clean public metadata verified)
        # ----------------------------------------------------------------------
        doc = fitz.open(str(pdf_path))
        page_count = len(doc)
        assert page_count == 4, f"Expected strictly 4 PDF pages, got {page_count}"

        pdf_pages_info = []
        for idx in range(page_count):
            pg = doc[idx]
            rect = pg.rect
            ratio = rect.width / rect.height
            assert abs(ratio - (16 / 9)) < 0.01, f"Page {idx+1} is not 16:9: {rect.width}x{rect.height}"
            text = pg.get_text("text")
            assert "\u2014" not in text, f"Em dash found in PDF page {idx+1}!"
            assert "\u00B7" not in text, f"Middle dot found in PDF page {idx+1}!"
            assert len(text.strip()) > 300, f"PDF page {idx+1} text looks empty or rasterized ({len(text)} chars)"

            pix = pg.get_pixmap(dpi=144)
            pix.save(str(qa_dir / f"pdf-page-{idx+1}.png"))

            pdf_pages_info.append({
                "page": idx + 1,
                "width_pt": round(rect.width, 2),
                "height_pt": round(rect.height, 2),
                "aspect": round(ratio, 4),
                "extracted_chars": len(text.strip()),
                "extracted_words": len(text.split()),
            })
        pdf_meta = dict(doc.metadata or {})
        doc.close()

        results["checks"]["pdf"] = {
            "path": rel_posix(pdf_path),
            "size_bytes": pdf_path.stat().st_size,
            "page_count": page_count,
            "metadata_title": pdf_meta.get("title", ""),
            "pages": pdf_pages_info,
        }

        # 6. Build Curated 4-Slide Contact Sheet in previews/
        contact_path = PREVIEWS_DIR / "contact-sheet-4-slides.png"
        make_contact_sheet(slide_png_paths, contact_path)
        old_contact = PREVIEWS_DIR / "contact-sheet-3-slides.png"
        if old_contact.exists():
            old_contact.unlink()
        results["checks"]["contact_sheet"] = rel_posix(contact_path)

    finally:
        httpd.shutdown()

    report_path = EXPORTS_DIR / "qa-results.json"
    report_path.write_text(json.dumps(results, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(results, indent=2))
    return results


def main() -> None:
    parser = argparse.ArgumentParser(description="Export ClubFlow presentation PDF/previews and run full QA.")
    parser.add_argument(
        "--qa-dir",
        type=Path,
        default=None,
        help="Optional directory to retain intermediate QA screenshots (defaults to an ephemeral temp dir).",
    )
    args = parser.parse_args()

    if args.qa_dir is not None:
        run_qa_and_export(args.qa_dir.resolve())
    else:
        with tempfile.TemporaryDirectory(prefix="clubflow-pres-qa-") as tmp:
            run_qa_and_export(Path(tmp))


if __name__ == "__main__":
    main()
