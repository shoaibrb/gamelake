"""Render every cover in covers.html to public/covers/<art>.webp (720×720).

    PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers python3 scripts/covers/render.py [id ...]

Needs Python Playwright (Chromium) and Pillow.
"""
import io
import pathlib
import sys

from PIL import Image
from playwright.sync_api import sync_playwright

HERE = pathlib.Path(__file__).resolve().parent
OUT = HERE.parent.parent / "public" / "covers"
SIZE = 720
QUALITY = 85


def main(only):
    OUT.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        browser = p.chromium.launch(args=["--allow-file-access-from-files"])
        page = browser.new_page(viewport={"width": SIZE, "height": SIZE}, device_scale_factor=1)
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto((HERE / "covers.html").as_uri() + "?render")
        page.evaluate("document.fonts.ready")
        page.wait_for_load_state("load")
        page.wait_for_timeout(1200)
        if errors:
            sys.exit("covers.html errors: " + "; ".join(errors))
        ids = page.eval_on_selector_all("figure", "els => els.map(e => e.dataset.id)")
        for art in ids:
            if only and art not in only:
                continue
            png = page.locator(f'figure[data-id="{art}"] svg.cv').screenshot()
            img = Image.open(io.BytesIO(png)).convert("RGB")
            dest = OUT / f"{art}.webp"
            img.save(dest, "WEBP", quality=QUALITY, method=6)
            print(f"{art:14} {dest.stat().st_size / 1024:5.1f} KB")
        browser.close()


if __name__ == "__main__":
    main(set(sys.argv[1:]))
