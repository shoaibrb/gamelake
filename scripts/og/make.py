"""
Share pictures (og:image / twitter card), 1200 x 630 JPEG, in public/og/:
  - one per cover (game and variant pages, and the guides about that game): the cover on its own blurred colours,
  - one per "set" (home, categories, hubs): a fan of the covers those pages lead with.
No words except the wordmark, so one picture serves every language (the link preview prints the page's title).

Each file is named after what it was drawn from (a hash of the cover files + TEMPLATE), so a changed cover gets a
NEW address: Facebook, WhatsApp, X and LinkedIn cache share pictures by address and would otherwise keep the old one.
src/data/og.json maps cover paths and set ids to the files; scripts/release-check.mjs warns when a cover changed
and this wasn't run again.

  python3 scripts/og/make.py            (needs Playwright with Chromium, Pillow, npx tsx)
"""
import hashlib, json, os, subprocess, sys, io
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
PUB = ROOT / "public"
OUT = PUB / "og"
MAP = ROOT / "src" / "data" / "og.json"
TEMPLATE = "v1"  # change to redraw (and rename) every picture

FONT = (PUB / "fonts/files/bricolage-grotesque-latin-opsz-normal.woff2").as_uri()
ICON = (PUB / "icon.svg").as_uri()

BASE_CSS = f"""
@font-face {{ font-family: Brico; src: url({FONT}) format('woff2'); font-weight: 200 800; }}
* {{ box-sizing: border-box; margin: 0; }}
html, body {{ width: 1200px; height: 630px; overflow: hidden; background: #0d1420; }}
.mark {{ position: absolute; display: flex; align-items: center; gap: 16px; color: #fff;
  font: 800 52px/1 Brico, sans-serif; letter-spacing: -0.03em; }}
.mark img {{ width: 72px; height: 72px; border-radius: 16px; box-shadow: 0 8px 24px rgba(0,0,0,.35); }}
"""


def cover_page(src: str) -> str:
    return f"""<html><head><style>{BASE_CSS}
.bg {{ position: absolute; inset: -60px; background: url({src}) center/cover; filter: blur(46px) saturate(1.25) brightness(.62); }}
.shade {{ position: absolute; inset: 0; background: linear-gradient(90deg, rgba(13,20,32,.15) 0%, rgba(13,20,32,.55) 55%, rgba(13,20,32,.85) 100%); }}
.cover {{ position: absolute; left: 86px; top: 75px; width: 480px; height: 480px; border-radius: 44px;
  background: url({src}) center/cover; box-shadow: 0 30px 70px rgba(0,0,0,.5), 0 0 0 2px rgba(255,255,255,.12) inset; }}
.mark {{ left: 650px; top: 262px; }}
.play {{ position: absolute; left: 650px; top: 372px; width: 86px; height: 86px; border-radius: 50%; background: #c8f53b;
  box-shadow: 0 12px 30px rgba(0,0,0,.35); }}
.play::after {{ content: ""; position: absolute; left: 33px; top: 25px; border-left: 30px solid #10202a;
  border-top: 18px solid transparent; border-bottom: 18px solid transparent; }}
</style></head><body><div class="bg"></div><div class="shade"></div><div class="cover"></div>
<div class="mark"><img src="{ICON}">gamelake</div><div class="play"></div></body></html>"""


def set_page(srcs: list[str]) -> str:
    # a fan: the first cover in the middle and biggest, the others smaller to each side
    slots = [(0, 0, 330, 0), (-1, -250, 270, -9), (1, 250, 270, 9), (-2, -460, 220, -16), (2, 460, 220, 16)]
    tiles = []
    for (rank, dx, size, rot), src in zip(slots, srcs):
        z = 10 - abs(rank)
        tiles.append(
            f'<div class="t" style="width:{size}px;height:{size}px;left:{600 + dx - size / 2}px;'
            f'top:{262 - size / 2 + abs(rank) * 18}px;transform:rotate({rot}deg);z-index:{z};'
            f'background-image:url({src})"></div>'
        )
    first = srcs[0] if srcs else ""
    return f"""<html><head><style>{BASE_CSS}
.bg {{ position: absolute; inset: -60px; background: url({first}) center/cover; filter: blur(60px) saturate(1.2) brightness(.42); }}
.glow {{ position: absolute; inset: 0; background: radial-gradient(70% 60% at 50% 40%, rgba(200,245,59,.10), transparent 70%),
  linear-gradient(180deg, transparent 55%, rgba(13,20,32,.9)); }}
.t {{ position: absolute; border-radius: 32px; background: center/cover; box-shadow: 0 24px 60px rgba(0,0,0,.55), 0 0 0 2px rgba(255,255,255,.12) inset; }}
.mark {{ left: 50%; transform: translateX(-50%); bottom: 34px; font-size: 46px; }}
.mark img {{ width: 62px; height: 62px; border-radius: 14px; }}
</style></head><body><div class="bg"></div><div class="glow"></div>{''.join(tiles)}
<div class="mark"><img src="{ICON}">gamelake</div></body></html>"""


def file_hash(paths: list[Path]) -> str:
    h = hashlib.sha256(TEMPLATE.encode())
    for p in paths:
        h.update(p.read_bytes())
    return h.hexdigest()[:10]


def main() -> None:
    data = json.loads(subprocess.check_output(["npx", "tsx", str(ROOT / "scripts/og/sets.ts")], cwd=ROOT))
    OUT.mkdir(exist_ok=True)
    old = json.loads(MAP.read_text()) if MAP.exists() else {}
    jobs = []  # (key kind, key, filename, html, sources)
    for url in data["covers"]:
        p = PUB / url.lstrip("/")
        stem = p.stem
        jobs.append(("covers", url, f"{stem}-{file_hash([p])}.jpg", cover_page(p.as_uri()), [p]))
    for sid, urls in data["sets"].items():
        ps = [PUB / u.lstrip("/") for u in urls]
        jobs.append(("sets", sid, f"set-{sid}-{file_hash(ps)}.jpg", set_page([p.as_uri() for p in ps]), ps))

    out = {"covers": {}, "sets": {}}
    keep = set()
    tmp = OUT.parent.parent / ".og-render.html"
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        pg = b.new_page(viewport={"width": 1200, "height": 630})
        made = 0
        for kind, key, name, html, _ in jobs:
            keep.add(name)
            out[kind][key] = f"/og/{name}"
            if (OUT / name).exists():
                continue
            tmp.write_text(html)  # a file page, so the file:// covers, font and logo may load
            pg.goto(tmp.as_uri())
            pg.wait_for_load_state("networkidle")
            pg.evaluate("document.fonts.ready")
            png = pg.screenshot(type="png")
            Image.open(io.BytesIO(png)).convert("RGB").save(OUT / name, "JPEG", quality=84, optimize=True, progressive=True)
            made += 1
        b.close()
    tmp.unlink(missing_ok=True)
    gone = 0
    for f in OUT.iterdir():
        if f.name not in keep:
            f.unlink()
            gone += 1
    # sources, so release-check can tell a cover changed without this being run again
    out["src"] = {url: hashlib.sha256((PUB / url.lstrip("/")).read_bytes()).hexdigest()[:10] for url in data["covers"]}
    MAP.write_text(json.dumps(out, indent=1, sort_keys=True) + "\n")
    print(f"og: {len(jobs)} pictures, {made} drawn, {gone} removed; {'changed' if out != old else 'unchanged'}")


if __name__ == "__main__":
    sys.exit(main())
