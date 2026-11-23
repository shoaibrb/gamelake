"""GameLake Android icons from the logo art (public/icon.svg).
Usage: python3 -I icons.py <repo> <out_res_dir> <store_dir>
Writes legacy, round, adaptive (background/foreground/monochrome), splash and notification icons."""
import re, subprocess, sys, pathlib, tempfile

repo, res, store = map(pathlib.Path, sys.argv[1:4])
svg = (repo / "public/icon.svg").read_text()
inner = re.search(r'<g clip-path="url\(#tile\)">(.*)</g></svg>$', svg, re.S).group(1)

# Split the art: everything up to the first brow is the backdrop (lime, shading, cap, hexes, rim, gloss);
# the brows, eyes and mouth are the face.
cut = inner.index('<path d="M78 132')
back_art, face = inner[:cut], inner[cut:]

# Backdrop made wider so the adaptive layer (108dp; 72dp shows) has art under its 18dp margins.
hexes = []
for row in range(-3, 6):
    cy = -30 + row * 51
    off = 0 if row % 2 == 0 else 29.45
    for col in range(-5, 13):
        cx = -69.4 + off + col * 58.9
        pts = " ".join(f"{cx + 24.25 * dx:.1f},{cy + 14 * dy:.1f}" for dx, dy in [(1, 1), (0, 2), (-1, 1), (-1, -1), (0, -2), (1, -1)])
        hexes.append(f'<polygon points="{pts}" fill="#1fd1c1" stroke="#1fd1c1" stroke-width="4" stroke-linejoin="round"/>')
cap = "M-140 -140 H540 V150 L420 150 C360 40 40 40 -20 150 L-140 150 Z"
backdrop = (
    f'<rect x="-140" y="-140" width="680" height="680" fill="#c8f53b"/>'
    '<ellipse cx="220" cy="470" rx="420" ry="150" fill="#a6d628" opacity=".55"/>'
    f'<clipPath id="cap"><path d="{cap}"/></clipPath><g clip-path="url(#cap)"><path d="{cap}" fill="#0f8f86"/>{"".join(hexes)}</g>'
    '<path d="M-140 150 L-20 150 C40 40 360 40 420 150 L540 150" stroke="#0f8f86" stroke-width="16" fill="none"/>'
    '<g clip-path="url(#cap)"><path d="M30 44 C70 24 130 14 180 12" stroke="#fff" stroke-opacity=".3" stroke-width="12" fill="none" stroke-linecap="round"/></g>'
    '<ellipse cx="96" cy="70" rx="80" ry="34" fill="#fff" opacity=".18"/>'
)
VB = 'viewBox="-100 -100 600 600"'  # 108dp layer: the 400 art box = the 72dp you see

def doc(body, vb=VB):
    return f'<svg xmlns="http://www.w3.org/2000/svg" {vb}>{body}</svg>'

# Monochrome / notification: the face as one white shape (head disc with the eyes and mouth cut out).
mono_face = (
    '<mask id="m"><rect x="-100" y="-100" width="600" height="600" fill="#fff"/>'
    '<circle cx="126" cy="210" r="68" fill="#000"/><circle cx="274" cy="210" r="68" fill="#000"/>'
    '<path d="M158 328 Q206 334 246 340" stroke="#000" stroke-width="18" fill="none" stroke-linecap="round"/></mask>'
    '<g mask="url(#m)"><path d="M10 330 C10 120 80 60 200 60 C320 60 390 120 390 330 C390 380 330 400 200 400 C70 400 10 380 10 330 Z" fill="#fff"/></g>'
    '<circle cx="142" cy="232" r="26" fill="#fff"/><circle cx="290" cy="232" r="26" fill="#fff"/>'
    '<path d="M78 132 Q126 124 172 138" stroke="#fff" stroke-width="24" fill="none" stroke-linecap="round"/>'
    '<path d="M322 132 Q274 124 228 138" stroke="#fff" stroke-width="24" fill="none" stroke-linecap="round"/>'
)

tmp = pathlib.Path(tempfile.mkdtemp())
def render(name, body, px, out, vb=VB):
    s = tmp / f"{name}.svg"; s.write_text(doc(body, vb))
    out.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(["rsvg-convert", "-w", str(px), "-h", str(px), "-o", str(out), str(s)], check=True)

DENS = {"mdpi": 1, "hdpi": 1.5, "xhdpi": 2, "xxhdpi": 3, "xxxhdpi": 4}
tile = '<clipPath id="t"><rect width="400" height="400" rx="88"/></clipPath><g clip-path="url(#t)">' + inner + "</g>"
roundart = '<clipPath id="r"><circle cx="200" cy="200" r="200"/></clipPath><g clip-path="url(#r)">' + inner + "</g>"
for d, k in DENS.items():
    m = res / f"mipmap-{d}"
    render("legacy", tile, int(48 * k), m / "ic_launcher.png", 'viewBox="0 0 400 400"')
    render("round", roundart, int(48 * k), m / "ic_launcher_round.png", 'viewBox="0 0 400 400"')
    render("bg", backdrop, int(108 * k), m / "ic_launcher_background.png")
    render("fg", face, int(108 * k), m / "ic_launcher_foreground.png")
    render("mono", mono_face, int(108 * k), m / "ic_launcher_monochrome.png")
    render("note", mono_face, int(24 * k), res / f"drawable-{d}" / "ic_notification_icon.png", 'viewBox="-10 20 420 420"')
    render("splash", tile, int(160 * k), res / f"drawable-{d}" / "splash.png", 'viewBox="0 0 400 400"')

# Play Store: 512 × 512 full square (Play rounds it itself).
render("store", inner, 512, store / "play-icon-512.png", 'viewBox="0 0 400 400"')
# Preview of the adaptive icon under the common masks.
prev = ""
for i, clip in enumerate(['<circle cx="200" cy="200" r="200"/>', '<rect width="400" height="400" rx="120"/>', '<rect width="400" height="400" rx="40"/>']):
    prev += (f'<g transform="translate({i * 440} 0)"><clipPath id="p{i}">{clip}</clipPath><g clip-path="url(#p{i})">'
             f'{backdrop}{face}</g></g>')
prev += f'<g transform="translate(1320 0)"><rect width="400" height="400" rx="200" fill="#2d3a4a"/>{mono_face.replace("#fff", "#cfe3ff").replace("id=\"m\"", "id=\"m2\"").replace("url(#m)", "url(#m2)")}</g>'
render("preview", prev, 1720, store / "icon-preview.png", 'viewBox="0 0 1720 400"')
s = tmp / "preview.svg"; s.write_text(doc(prev, 'viewBox="0 0 1720 400"'))
subprocess.run(["rsvg-convert", "-w", "1720", "-h", "400", "-o", str(store / "icon-preview.png"), str(s)], check=True)
print("ok")
