"""Turns full-size captures into the web images in assets/shots/. Run by hand, never in CI (ADR-0004).

usage: python3 scripts/shots.py <folder with masters named <project>--<shot>.png>
Needs Pillow. Masters are 2880 by 1800 (1440 by 900 at scale 2), or a phone capture. They stay outside the repository.
"""
import sys
from pathlib import Path

from PIL import Image

OUT = Path(__file__).resolve().parent.parent / "assets" / "shots"

for master in sorted(Path(sys.argv[1]).glob("*--*.png")):
    project, shot = master.stem.split("--")
    image = Image.open(master).convert("RGB")
    folder = OUT / project
    folder.mkdir(parents=True, exist_ok=True)
    widths = (360, 720) if image.height > image.width else (720, 1440, 2160)
    for width in widths:
        size = (width, round(image.height * width / image.width))
        image.resize(size, Image.LANCZOS).save(folder / f"{shot}-{width}.webp", quality=80, method=6)
    if shot == "main":
        # The picture a shared link shows: 1200 by 630, cut from the top of the main screen.
        top = image.resize((1200, 750), Image.LANCZOS).crop((0, 0, 1200, 630))
        top.save(folder / "og.jpg", quality=82, optimize=True, progressive=True)
    print(project, shot, [(folder / f"{shot}-{w}.webp").stat().st_size // 1024 for w in widths])
