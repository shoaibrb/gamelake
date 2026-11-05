# Regenerates all Hops artwork. Put hops_art.py, hops_face_icon.py and this file in one folder, then:
#   python3 export_hops.py out/          -> SVGs
#   python3 export_hops.py out/ --png    -> also PNGs (needs: pip install playwright && playwright install chromium)
import os, sys
from hops_art import hops
from hops_face_icon import face_icon
X='xmlns="http://www.w3.org/2000/svg"'
MOODS={  # file names match the current /hop/*.webp images
 "idle":dict(lid=14,gaze=(7,4),brow=(-2,2)),
 "happy":dict(eye="happy",mouth="open",brow=(10,-4),arch=4,rot=-5),
 "think":dict(gaze=(-9,-11),lidL=6,lidR=20,browL=(12,-2),browR=(-2,6),mouth="side",rot=-8,extras=["dots"]),
 "win":dict(shades=True,mouth="smirk",hy=232,brows=False,extras=["shine"]),
 "lost":dict(hide=True,flag=True),
 "nervous":dict(tuck=True,hy=262,pr=7,gaze=(0,0),brow=(8,-10),mouth="wobble",extras=["sweat"]),
}
SEASONAL={
 "christmas":dict(skin="xmas",hat="santa",mouth="smile",eye="happy",brow=(8,-3)),
 "halloween":dict(skin="halloween",glow="#ff6b2c",mouth="flat",hat="witch",lid=16,brows=False,gaze=(6,3)),
 "valentine":dict(skin="valentine",eye="happy",mouth="smile",extras=["hearts"],brow=(8,-4)),
 "eid":dict(skin="eid",mouth="open",eye="happy",extras=["lantern"],brow=(8,-3)),
}
def main(out,png):
    os.makedirs(out,exist_ok=True); files={}
    for k,e in MOODS.items(): files[f"hops-{k}"]=hops(e,k)
    for k,e in SEASONAL.items(): files[f"hops-{k}"]=hops(e,k)
    files["gamelake-icon"]=face_icon("ic","B")   # transparent corners are NOT needed: stores mask the square
    for name,inner in files.items():
        open(f"{out}/{name}.svg","w").write(f'<svg {X} viewBox="0 0 400 400" width="400" height="400">{inner}</svg>')
    if png:
        from playwright.sync_api import sync_playwright
        with sync_playwright() as p:
            b=p.chromium.launch(); pg=b.new_page()
            jobs=[(n,1024 if n=="gamelake-icon" else 800) for n in files]
            jobs+=[("gamelake-icon",s) for s in (512,192,180,32,16)]
            for n,s in jobs:
                pg.set_viewport_size({"width":s,"height":s})
                svg=open(f"{out}/{n}.svg").read().replace('width="400" height="400"',f'width="{s}" height="{s}"')
                pg.set_content(f'<html><body style="margin:0;background:transparent">{svg}</body></html>')
                pg.screenshot(path=f"{out}/{n}-{s}.png",omit_background=(n!="gamelake-icon"))
            b.close()
if __name__=="__main__": main(sys.argv[1] if len(sys.argv)>1 else "out","--png" in sys.argv)
