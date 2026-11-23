"""Half-size copies of the 3D games' big textures for phones (Shoaib approved 21 Nov 2026 after a before/after:
they look the same on a phone screen and cut Pool + Rooftop's textures from 9.5 MB to 3.3 MB).

    python3 -I scripts/textures/phone.py

For each folder below: every .webp wider than 512 px gets a half-size copy in <folder>/m/ (webp q82), Pool's hall.hdr
a 512 x 256 copy, and src/games/<game>/phoneTex.ts lists the files that have one (loaded on phones only, see
src/games/shared/phoneTex.ts). Run it again after adding or changing a texture.
"""
import os, sys, json
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SETS = {"pool": "src/games/pool/phoneTex.ts", "rooftop": "src/games/rooftoprush/phoneTex.ts", "penalty": "src/games/penalty/phoneTex.ts",
        "drift/tex": "src/games/drift/phoneTexScan.ts", "drift/city": "src/games/drift/phoneTexCity.ts"}

for folder, out in SETS.items():
    src = os.path.join(ROOT, "public", folder)
    dst = os.path.join(src, "m")
    os.makedirs(dst, exist_ok=True)
    names = []
    for f in sorted(os.listdir(src)):
        p = os.path.join(src, f)
        if f.endswith(".webp"):
            im = Image.open(p)
            if im.size[0] <= 512 or im.size[1] < 512:
                continue
            im.resize((im.size[0] // 2, im.size[1] // 2), Image.LANCZOS).save(os.path.join(dst, f), "WEBP", quality=82, method=6)
            names.append(f)
        elif f == "hall.hdr":
            import cv2  # OpenCV reads and writes Radiance HDR
            hdr = cv2.imread(p, cv2.IMREAD_ANYDEPTH | cv2.IMREAD_COLOR)
            cv2.imwrite(os.path.join(dst, f), cv2.resize(hdr, (512, 256), interpolation=cv2.INTER_AREA))
            names.append(f)
    for f in os.listdir(dst):
        if f not in names:
            os.remove(os.path.join(dst, f))
    with open(os.path.join(ROOT, out), "w") as fh:
        fh.write("// Written by scripts/textures/phone.py: the textures with a half-size copy in /%s/m/ for phones.\n" % folder)
        fh.write("export const PHONE_TEX: ReadonlySet<string> = new Set(%s);\n" % json.dumps(names))
    print(folder, len(names), "files")
