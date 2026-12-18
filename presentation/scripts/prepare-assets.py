"""Optional helper to refresh self-hosted OFL fonts and curated screenshot crops
for the ClubFlow PA#6 Web Presentation from a product checkout.

NOTE: presentation/src/assets/ already contains the committed DESIGN FROZEN fonts
and high-DPI UI crops so the presentation builds and runs independently on any
branch (including origin/main) without running this script.

Run this script ONLY when synchronizing with a new product UI capture set
(for example from feat/ui-ux-redesign or post-merge main):
    python -X utf8 scripts/prepare-assets.py
    python -X utf8 scripts/prepare-assets.py --fonts-dir <path> --shots-dir <path>
"""

from __future__ import annotations

import argparse
from pathlib import Path
import shutil
import sys

from PIL import Image

REPO_ROOT = Path(__file__).resolve().parents[2]
PRES_ROOT = Path(__file__).resolve().parents[1]

DEFAULT_SRC_FONTS = REPO_ROOT / "client" / "src" / "assets" / "fonts"
DST_FONTS = PRES_ROOT / "src" / "assets" / "fonts"

DEFAULT_SRC_SHOTS = REPO_ROOT / "docs" / "presentation-assets"
DST_SHOTS = PRES_ROOT / "src" / "assets" / "screenshots"

REQUIRED_SHOTS = [
    ("14-applicant-results-notifications-desktop.png", "applicant-results-crop.png", (488, 372, 2392, 1838), 1440),
    ("08-draft-schedule-desktop.png", "schedule-unsaved-preview-crop.png", (824, 980, 2616, 2110), 1440),
]


def copy_fonts(src_fonts: Path) -> None:
    if not src_fonts.is_dir():
        print(
            f"[skip] Font source directory not found: {src_fonts}\n"
            f"       Existing committed fonts in {DST_FONTS.relative_to(PRES_ROOT)} remain intact."
        )
        return
    DST_FONTS.mkdir(parents=True, exist_ok=True)
    copied = 0
    for item in sorted(src_fonts.iterdir()):
        if item.is_file():
            shutil.copy2(item, DST_FONTS / item.name)
            copied += 1
    print(f"Copied {copied} font & license files into {DST_FONTS.relative_to(PRES_ROOT)}")


def crop_and_save(src_shots: Path, src_name: str, dst_name: str, box: tuple[int, int, int, int], max_width: int) -> None:
    src_path = src_shots / src_name
    if not src_path.is_file():
        raise FileNotFoundError(f"Required source screenshot missing: {src_path}")
    img = Image.open(src_path).convert("RGB")
    w, h = img.size
    x0, y0, x1, y1 = box
    x1 = min(x1, w)
    y1 = min(y1, h)
    cropped = img.crop((x0, y0, x1, y1))
    cw, ch = cropped.size
    if cw > max_width:
        new_h = round(ch * (max_width / cw))
        cropped = cropped.resize((max_width, new_h), Image.Resampling.LANCZOS)
    DST_SHOTS.mkdir(parents=True, exist_ok=True)
    out_path = DST_SHOTS / dst_name
    cropped.save(out_path, format="PNG", optimize=True)
    print(
        f"Saved {dst_name}: source {w}x{h} -> crop {cw}x{ch} -> output "
        f"{cropped.size[0]}x{cropped.size[1]} ({out_path.stat().st_size // 1024} KB)"
    )


def main() -> int:
    parser = argparse.ArgumentParser(description="Refresh presentation fonts and UI screenshot crops.")
    parser.add_argument("--fonts-dir", type=Path, default=DEFAULT_SRC_FONTS, help="Directory with WOFF2 fonts & licenses")
    parser.add_argument("--shots-dir", type=Path, default=DEFAULT_SRC_SHOTS, help="Directory with product desktop screenshots")
    args = parser.parse_args()

    copy_fonts(args.fonts_dir)

    if not args.shots_dir.is_dir():
        print(
            f"[info] Source screenshot directory not found: {args.shots_dir}\n"
            f"       Committed frozen screenshots in {DST_SHOTS.relative_to(PRES_ROOT)} are already ready to build.\n"
            f"       Pass --shots-dir <path-to-docs/presentation-assets> when refreshing from a UI redesign checkout.",
            file=sys.stderr,
        )
        return 1

    for src_name, dst_name, box, max_width in REQUIRED_SHOTS:
        crop_and_save(args.shots_dir, src_name, dst_name, box, max_width)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
