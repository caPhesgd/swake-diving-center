#!/usr/bin/env python3
"""Add photos to a dive site.

Usage (run from the project folder):
    python3 scripts/add_dive_site_photos.py <slug> land       photo1.HEIC [photo2.jpg ...]
    python3 scripts/add_dive_site_photos.py <slug> underwater photo1.jpg  [photo2.png ...]

What it does:
  * straightens each photo (phone rotation), resizes to max 2000px, saves as WebP
  * removes hidden metadata, including the GPS location the phone saved
  * names them land-1.webp, land-2.webp … / uw-1.webp, uw-2.webp … after any existing ones
  * saves them in public/images/dive-sites/<slug>/
  * prints the exact text to paste into lib/dive-sites.ts

Needs Pillow (already installed). For iPhone HEIC photos it also needs:
    pip install --user pillow-heif
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "lib" / "dive-sites.ts"
MAX_EDGE = 2000
PREFIX = {"land": "land", "underwater": "uw"}


def fail(msg: str) -> None:
    print(f"\n✗ {msg}\n", file=sys.stderr)
    sys.exit(1)


def main() -> None:
    if len(sys.argv) < 4 or sys.argv[2] not in PREFIX:
        print(__doc__)
        sys.exit(1)
    slug, kind, files = sys.argv[1], sys.argv[2], [Path(f).expanduser() for f in sys.argv[3:]]

    code = "\n".join(l for l in DATA.read_text(encoding="utf-8").splitlines() if not l.lstrip().startswith("//"))
    slugs = list(dict.fromkeys(re.findall(r'slug:\s*"([^"]+)"', code)))  # skip the example in the comments
    if slug not in slugs:
        fail(f'No site with slug "{slug}" in lib/dive-sites.ts.\n  Sites: ' + ", ".join(slugs)
             + "\n  (Add the site to the list first, then run this again.)")
    missing = [str(f) for f in files if not f.is_file()]
    if missing:
        fail("File(s) not found:\n  " + "\n  ".join(missing))

    try:
        from PIL import Image, ImageOps
    except ImportError:
        fail("Pillow isn't installed. Run:  pip install --user Pillow")
    if any(f.suffix.lower() in (".heic", ".heif") for f in files):
        try:
            from pillow_heif import register_heif_opener
            register_heif_opener()
        except ImportError:
            fail("HEIC photos need one extra package. Run:  pip install --user pillow-heif\n  then run this command again.")

    out_dir = ROOT / "public" / "images" / "dive-sites" / slug
    out_dir.mkdir(parents=True, exist_ok=True)
    prefix = PREFIX[kind]
    taken = [int(m.group(1)) for p in out_dir.glob(f"{prefix}-*.webp") if (m := re.match(rf"{prefix}-(\d+)\.webp$", p.name))]
    n = max(taken, default=0)

    created = []
    for f in files:
        try:
            im = ImageOps.exif_transpose(Image.open(f)).convert("RGB")
        except Exception as e:  # unreadable / unsupported file
            fail(f"Couldn't open {f.name}: {e}")
        im.thumbnail((MAX_EDGE, MAX_EDGE), Image.LANCZOS)
        n += 1
        name = f"{prefix}-{n}.webp"
        im.save(out_dir / name, "WEBP", quality=80, method=6)  # no exif passed → metadata/GPS removed
        size_kb = (out_dir / name).stat().st_size // 1024
        print(f"  ✓ {f.name}  →  public/images/dive-sites/{slug}/{name}  ({im.width}×{im.height}, {size_kb} KB)")
        created.append(name)

    listed = ", ".join(f'"{c}"' for c in created)
    field = "land" if kind == "land" else "underwater"
    print(f"\nNow open lib/dive-sites.ts, find  slug: \"{slug}\",  and add to  {field}: [ ... ]")
    print(f"\n    {listed}\n")
    print(f'For example:  {field}: [{listed}],   (keep any names already there, separated by commas)\n')


if __name__ == "__main__":
    main()
