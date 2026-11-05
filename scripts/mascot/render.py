"""Render the Hops artwork into the site.

    python3 scripts/mascot/render.py

Writes public/hop/<mood>.webp (the six moods, 512 px, transparent) and the
site icons (public/icon.svg, apple-icon.svg, apple-touch-icon.png, icon-192.png,
icon-512.png). Needs Python Playwright (Chromium) and Pillow.
"""
import io, pathlib, sys
from PIL import Image
from playwright.sync_api import sync_playwright
HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from hops_art import hops
from hops_face_icon import face_icon
from export_hops import MOODS

PUB = HERE.parent.parent / "public"
X = 'xmlns="http://www.w3.org/2000/svg"'

# The moods are cropped to the turtle (x 40–360, y 84–404 of the 400 art box) so he fills the square
# like the old renders did. Mascot.tsx's HEAD table is measured in this crop.
POSE_BOX = "40 84 320 320"

def svg(inner, size=400, box="0 0 400 400"):
    return f'<svg {X} viewBox="{box}" width="{size}" height="{size}">{inner}</svg>'

def main():
    icon = svg(face_icon("ic", "B"))
    # icon.svg (favicon) gets rounded corners so it looks like a tile in browser tabs
    rounded = icon.replace('<rect width="400" height="400" fill="#c8f53b"/>',
                           '<clipPath id="tile"><rect width="400" height="400" rx="88"/></clipPath><g clip-path="url(#tile)"><rect width="400" height="400" fill="#c8f53b"/>', 1).replace("</svg>", "</g></svg>")
    (PUB / "icon.svg").write_text(rounded)
    (PUB / "apple-icon.svg").write_text(icon)
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page()
        def shot(markup, size, transparent):
            pg.set_viewport_size({"width": size, "height": size})
            pg.set_content(f'<html><body style="margin:0;background:transparent">{markup.replace("width=\"400\" height=\"400\"", f"width=\"{size}\" height=\"{size}\"", 1)}</body></html>')
            return Image.open(io.BytesIO(pg.screenshot(omit_background=transparent)))
        (PUB / "hop").mkdir(exist_ok=True)
        for mood, e in MOODS.items():
            shot(svg(hops(e, mood), box=POSE_BOX), 512, True).save(PUB / "hop" / f"{mood}.webp", "WEBP", quality=90, method=6)
        for name, size in (("apple-touch-icon.png", 180), ("icon-192.png", 192), ("icon-512.png", 512)):
            shot(icon, size, False).convert("RGB").save(PUB / name, optimize=True)
        b.close()
    print("ok")

if __name__ == "__main__":
    main()
