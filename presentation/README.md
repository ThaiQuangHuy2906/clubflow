# ClubFlow PA#6 Final Project Presentation

**Design Status:** `DESIGN FROZEN` (Porcelain Daylight Editorial & Precision Engineering Blueprint, 100% Unified Light Theme)  
**Release Status:** `Official` (synchronized to merged PA#6 demo build `main@f647ccdce022ec47012e785c648fa6427903a1bf`, GitHub Actions CI [`#51956712600`](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/51956712600) green)

Standalone, offline-capable 4-slide English Web Presentation (3 core slides + optional workflow slide) and 16:9 vector PDF for **ClubFlow** (CSC13008 Web Application Development, HCMUS, Team `24127044-24127177-24127505`).

> **Product Version Reference:** Synchronized to the official merged PA#6 demo build on `main` at commit `f647ccdce022ec47012e785c648fa6427903a1bf` ([PR #56](https://github.com/ThaiQuangHuy2906/clubflow/pull/56) UI redesign, [PR #57](https://github.com/ThaiQuangHuy2906/clubflow/pull/57) C7/C11 fixes, [PR #58](https://github.com/ThaiQuangHuy2906/clubflow/pull/58) `client/dist/` rebuild, and [PR #59](https://github.com/ThaiQuangHuy2906/clubflow/pull/59) final E2E/docs sync merged; post-merge `verify` + Ubuntu Docker `marking` CI [`#51956712600`](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/51956712600) green). Immutable PA5 release tag `final` remains untouched at `576fe5a61d5df8f41153e597cebecbce79ad5ce0`. This dedicated branch (`feat/pa6-presentation`) stores the presentation package independently without adding presentation source files to `main`.

![ClubFlow Final 4-Slide Contact Sheet](./previews/contact-sheet-4-slides.png)

---

## Quick Links

- **Official 4-Page 16:9 Vector PDF:** [`exports/24127044-24127177-24127505_slides.pdf`](./exports/24127044-24127177-24127505_slides.pdf)
- **Single-File Offline Presentation (HTML):** [`offline/ClubFlow-Presentation-Offline.html`](./offline/ClubFlow-Presentation-Offline.html)
- **81-Word English Speaker Script & Rehearsal Guide:** [`SPEAKER-NOTES.md`](./SPEAKER-NOTES.md)
- **1920×1080 Slide Previews:** [Slide 01](./previews/slide-01-scope.png) | [Slide 02](./previews/slide-02-architecture.png) | [Slide 03](./previews/slide-03-limitations.png) | [Slide 04](./previews/slide-04-workflow.png) | [Contact Sheet](./previews/contact-sheet-4-slides.png)
- **Automated Verification Summary:** [`exports/qa-results.json`](./exports/qa-results.json)

---

## PA#6 Official Requirements & Four-Slide Overview

Strictly aligned with the PA#6 assignment (3 core English slides + optional 4th slide on workflow, 16:9 widescreen, ~40-second live delivery before the product demo):

1. **Slide 01 — Scope (`F1–F11`) & Product-Owner Decisions:** Prominent `F1–F11` rubric scope matrix across public visitors and 3 authenticated roles (`Executive`, `Applicant`, `Interviewer`), compact Product Owner Decisions 1 & 2, real Applicant Portal screenshot (`/me/applications`), and a 6-stage connected vector timeline mapped to `F1–F11`.
2. **Slide 02 — One Architecture Diagram:** Same-origin React 19 + Vite 8 SPA (`/api` proxy, no open CORS), Node.js 22 + Express 5 REST API (`27` operations), salted `scrypt` + HS256 JWT (`<= 24h`) + live PostgreSQL authorization, PostgreSQL 17 (`23` tables), and isolated Private PDF Storage (`UUID.pdf`, `no-store` `application/pdf`) with 100% offline inline vector tech-stack logos and three interactive trace modes (`API Request`, `Login & JWT`, `Private CV`).
3. **Slide 03 — What Does Not Work Yet:** Honest priority separation between two direct product gaps (no leave-page dialog on unsaved schedule previews with live `/executive/schedule` evidence; undecided separate CV screening-rejection notification while final `Pass`/`Fail` notices work) and two intentional scope/workflow boundaries (out-of-scope applicant self-withdrawal; server-only lint and manual exact-head merge).
4. **Slide 04 — Our LLM Workflow & Repository Evidence (`W1–W4`):** Five-step connected `W1.1–W1.5` pipeline tracing Primary Candidate A (`aea32f5e -> ecb10408`) + ready alternate (`PA4 PR #33 screening.js`), paired with three open editorial pillars covering green CI `#130` & anti-test-gaming (`W2`), evolving `AGENTS.md` rules (`W3`), and non-delegable human gates & `Tool: none` team share decision (`W4`).

---

## Directory Structure

```text
presentation/
├── README.md                                  # This entry guide
├── SPEAKER-NOTES.md                           # 59-word English script (~26-28s est.) + rehearsal guide
├── src/
│   ├── template.html                          # Audience stage, HUD dock, Presenter & Print hosts
│   ├── content/slides-data.js                 # Metadata, slide copy, speaker scripts & delivery cues
│   ├── slides/                                # Slide 01, 02, 03 renderers
│   ├── diagrams/                              # Lifecycle timeline SVG + System Architecture blueprint SVG
│   ├── engine/                                # Scaling/navigation engine, WAAPI/rAF motion, Presenter Console
│   ├── styles/                                # Porcelain Daylight design tokens, stage, slide & console CSS
│   └── assets/
│       ├── fonts/                             # Self-hosted Be Vietnam Pro & JetBrains Mono WOFF2 + OFL 1.1 licenses
│       └── screenshots/                       # Curated high-DPI ClubFlow UI crops (synthetic demo fixtures)
├── scripts/
│   ├── build.mjs                              # Zero-dependency builder -> dist/ and offline/
│   ├── serve.mjs                              # Zero-dependency local HTTP server (127.0.0.1:4190)
│   ├── export-and-verify.py                   # Playwright + PyMuPDF PDF/preview exporter & full QA gate
│   └── prepare-assets.py                      # Optional asset refresh helper when syncing new product screenshots
├── dist/                                      # Ready-to-serve modular production web build
├── offline/                                   # Self-contained single-file HTML + Windows launcher + font licenses
├── exports/                                   # Official 3-page vector PDF + portable QA verification JSON
└── previews/                                  # Exact 1920x1080 PNGs + 3-slide contact sheet
```

---

## How to Open & Present

The presentation runs **completely independently** of the ClubFlow Node.js backend and PostgreSQL database, with zero external network requests.

### Option 1: Instant Offline Presentation (No Server, No Internet)
- **Windows:** Double-click `offline/open-presentation.bat` or open `offline/ClubFlow-Presentation-Offline.html` in Chrome or Edge.
- **macOS / Linux:** Open `offline/ClubFlow-Presentation-Offline.html` directly in Chromium/Chrome.
- Press `F` to enter Fullscreen (auto-hides the HUD dock) before sharing your screen on Google Meet.

### Option 2: Synchronized Two-Window Presenter Console (Audience + 30s Timer)
From the `presentation/` directory, start the zero-dependency local server (requires Node.js 20+ or 22+):

```sh
node scripts/serve.mjs
```

On Windows Command Prompt:

```bat
cd /d presentation
node scripts\serve.mjs
```

- **Audience screen (share on Google Meet):** `http://127.0.0.1:4190/`
- **Presenter Console (speaker notes, next slide preview, 30s rehearsal timer):** `http://127.0.0.1:4190/?presenter=1` (or press `P` from the audience window)

### Keyboard Shortcuts

| Key | Action |
| --- | --- |
| `Right` / `Space` / `PageDown` | Next slide |
| `Left` / `PageUp` | Previous slide |
| `1`, `2`, `3` | Jump directly to Slide 01, 02, or 03 |
| `Home` / `End` | Jump to first / last slide |
| `R` | Replay current slide animation |
| `F` | Toggle fullscreen (auto-hides HUD controls) |
| `S` | Toggle static presentation mode (no animations) |
| `M` | Toggle reduced motion |
| `P` | Open Presenter Console (`T` start/pause 30s timer, `Shift+T` reset) |
| `U` | Pin / unpin bottom HUD dock |
| `?` / `Esc` | Open / close keyboard shortcuts overlay |

---

## Rebuild, Export PDF & Verify from a Clean Clone

### 1. Rebuild Modular Web Build (`dist/`) & Single-File Offline HTML (`offline/`)
Requires **Node.js** only (zero npm install required):

```sh
cd presentation
node scripts/build.mjs
```

### 2. Export 3-Page Vector PDF, 1920×1080 Previews, Contact Sheet & Run Full QA
Requires **Python 3** with `playwright` (Chromium/Chrome/Edge), `PyMuPDF` (`fitz`), and `Pillow`:

```sh
cd presentation
python3 scripts/export-and-verify.py
```

On Windows Command Prompt:

```bat
cd /d presentation
python -X utf8 scripts\export-and-verify.py
```

Pass `--qa-dir <folder>` if you want to retain intermediate multi-viewport/trace/PDF-page inspection PNGs; otherwise temporary captures are cleaned up automatically so the repository stays clean.

---

## Synchronizing After Final Demo SHA Freeze (No Redesign Needed)

1. If the final demo product UI differs from `feat/ui-ux-redesign` (`9b67b7a`), refresh source screenshots (e.g., from `docs/presentation-assets/`) and run:
   ```sh
   python3 scripts/prepare-assets.py --shots-dir <path-to-presentation-assets> --fonts-dir <path-to-client-fonts>
   ```
2. Update `DECK_META` in `src/content/slides-data.js` (`releaseStatus`, exact verified demo SHA on `main`) and remove the candidate badge/note in `src/slides/slide1-scope.js`, `src/slides/slide3-limitations.js`, `src/template.html`, and this `README.md`.
3. Rebuild and re-verify:
   ```sh
   node scripts/build.mjs
   python3 scripts/export-and-verify.py
   ```

## Remaining Submission Requirements

- Live human visual acceptance and stopwatch rehearsal of the 59-word English script (`25–29s` target).
- Team confirmation of the exact demo SHA on `main` (with green post-merge `verify` + `marking` GitHub Actions CI for `W2.1`).
- Final Classroom upload of the synchronized `24127044-24127177-24127505_slides.pdf` alongside the integrated main-flow video and `SELF_ASSESSMENT_REPORT.pdf`.
