import math
S="#0a1f2b"; L="#c8f53b"; LS="#a6d628"; LD="#7fae10"; T="#1fd1c1"; T2="#0f8f86"; T3="#4fe3d6"; O="#ff6b2c"; D="#1d5470"; G="#ffd23f"
def hexgrid(uid,clip,fills,gap,r=30,box=(40,96,360,300),special=None):
    out=f'<clipPath id="{uid}"><path d="{clip}"/></clipPath><g clip-path="url(#{uid})"><path d="{clip}" fill="{gap}"/>'
    w=math.sqrt(3)*r; row=0; y=box[1]; i=0
    while y<box[3]+r:
        x=box[0]-w/2+(w/2 if row%2 else 0)
        while x<box[2]+w:
            pts=' '.join(f'{x+(r-6)*math.cos(math.radians(60*k+30)):.1f},{y+(r-6)*math.sin(math.radians(60*k+30)):.1f}' for k in range(6))
            f=fills[(row*3+i)%len(fills)]
            out+=f'<polygon points="{pts}" fill="{f}" stroke="{f}" stroke-width="4" stroke-linejoin="round"/>'
            x+=w; i+=1
        y+=1.5*r; row+=1
    return out+'</g>'
DOME="M58 292 C58 86 342 86 342 292 Z"
def hops(e,uid):
    sk=e.get("skin","default")
    SK={"default":([T],T2,"#12a397"),"xmas":(["#e63946","#2a9d5c"],"#7a1420","#b71c2b"),"halloween":([O,"#ff8a3d"],"#b8431a","#d9521f"),
        "valentine":(["#ff6fae","#ff4d6d","#ff9cc6"],"#b0285a","#d93b72"),"eid":([D,"#245f80"],G,"#16425a")}[sk]
    tiles,gap,rim=SK
    g=[]
    if e.get("glow"): g.append(f'<filter id="gl{uid}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="16"/></filter><path d="{DOME}" fill="{e["glow"]}" opacity=".55" filter="url(#gl{uid})"/>')
    if not e.get("nofeet"): g.append(f'<ellipse cx="200" cy="350" rx="156" ry="15" fill="#04121a" opacity=".55"/>')
    # back feet peeking
    # shell
    g.append(hexgrid(uid+"s",DOME,tiles,gap))
    g.append(f'<g clip-path="url(#{uid}s)"><path d="M96 226 C108 180 156 150 210 146" stroke="#fff" stroke-opacity=".3" stroke-width="12" fill="none" stroke-linecap="round"/></g>')
    if sk=="halloween":
        g.append(f'<path d="M200 140 C196 120 204 106 222 100 C214 112 210 124 210 140 Z" fill="#3a7a1a"/><path d="M212 116 C232 106 248 116 244 132" stroke="#3a7a1a" stroke-width="5" fill="none" stroke-linecap="round"/>')
    if sk=="eid":
        g.append(f'<path d="M210 132 a24 24 0 1 0 0 40 a18 18 0 1 1 0 -40 Z" fill="{G}"/><path d="M228 144 l3 8 l8 0 l-6 5 l2 8 l-7 -5 l-7 5 l2 -8 l-6 -5 l8 0 Z" fill="{G}"/>')
    if sk=="valentine":
        g.append(f'<path transform="translate(200 128) scale(1.2)" d="M0 6 C-10 -6 -26 2 -18 16 L0 32 L18 16 C26 2 10 -6 0 6 Z" fill="#fff" opacity=".9"/>')
    g.append(f'<rect x="44" y="276" width="312" height="34" rx="17" fill="{rim}"/><path d="M60 282 H340" stroke="#fff" stroke-opacity=".22" stroke-width="5" stroke-linecap="round"/>')
    if sk=="xmas":
        cols=["#ffd23f","#ff4d4d","#3ddc84","#4fc3ff"]
        g.append(f'<path d="M50 298 Q90 312 130 298 T210 298 T290 298 T350 298" stroke="#08311a" stroke-width="3" fill="none"/>')
        g.append(''.join(f'<filter id="bl{uid}{k}" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="4"/></filter><circle cx="{60+k*36}" cy="{304 if k%2 else 300}" r="9" fill="{cols[k%4]}" opacity=".6" filter="url(#bl{uid}{k})"/><circle cx="{60+k*36}" cy="{304 if k%2 else 300}" r="5" fill="{cols[k%4]}"/>' for k in range(9)))
    if e.get("hide"):
        g.append(f'<ellipse cx="200" cy="296" rx="58" ry="18" fill="#04121a"/>')
        g.append(f'<circle cx="180" cy="294" r="11" fill="#fff"/><circle cx="220" cy="294" r="11" fill="#fff"/><circle cx="181" cy="297" r="5.5" fill="{S}"/><circle cx="221" cy="297" r="5.5" fill="{S}"/><path d="M168 288 L192 282 L192 280 L168 280 Z M232 288 L208 282 L208 280 L232 280 Z" fill="#04121a"/>')
        if e.get("flag"):
            g.append(f'<path d="M244 292 L262 222" stroke="#d9cbb0" stroke-width="5" stroke-linecap="round"/><path d="M262 222 Q284 214 300 226 Q284 238 258 238 Z" fill="#fff"/>')
        return ''.join(g)
    # front legs
    fl=e.get("legs","down")
    def leg(cx,cy,rot): return f'<g transform="rotate({rot} {cx} {cy})"><ellipse cx="{cx}" cy="{cy}" rx="36" ry="21" fill="{L}"/><ellipse cx="{cx}" cy="{cy+6}" rx="30" ry="12" fill="{LS}" opacity=".6"/><path d="M{cx-14} {cy+14} v6 M{cx} {cy+16} v6 M{cx+14} {cy+14} v6" stroke="{LD}" stroke-width="4" stroke-linecap="round"/></g>'
    hy=e.get("hy",240); hx=200
    neckbehind = e.get("tuck")
    head=[]
    head.append(f'<ellipse cx="{hx}" cy="{hy+54}" rx="54" ry="28" fill="{LS}"/>')
    RX,RY=94,76
    head.append(f'<clipPath id="hc{uid}"><ellipse cx="{hx}" cy="{hy}" rx="{RX}" ry="{RY}"/></clipPath><ellipse cx="{hx}" cy="{hy}" rx="{RX}" ry="{RY}" fill="{L}"/>'
                f'<g clip-path="url(#hc{uid})"><ellipse cx="{hx+16}" cy="{hy+56}" rx="104" ry="44" fill="{LS}" opacity=".5"/><ellipse cx="{hx-38}" cy="{hy-48}" rx="36" ry="15" fill="#fff" opacity=".2"/></g>')
    BR="#5f8f00"; ER=31
    for cx,inner,side in ((164,1,"L"),(236,-1,"R")):
        ey=hy-16; k=e.get("eye","open")
        # brow
        bl,bt=e.get("brow"+side,e.get("brow",(0,0)))
        by=ey-ER-14-bl; xi=cx+inner*20; xo=cx-inner*22
        yi=by+bt; yo=by-bt*0.4
        if e.get("brows",True):
            head.append(f'<path d="M{xo} {yo} Q{cx} {by-8-e.get("arch",0)} {xi} {yi}" stroke="{BR}" stroke-width="12" fill="none" stroke-linecap="round"/>')
        if k=="happy":
            head.append(f'<path d="M{cx-22} {ey+8} Q{cx} {ey-20} {cx+22} {ey+8}" stroke="{S}" stroke-width="10" fill="none" stroke-linecap="round"/>'); continue
        if k=="closed":
            head.append(f'<path d="M{cx-22} {ey} Q{cx} {ey+14} {cx+22} {ey}" stroke="{S}" stroke-width="9" fill="none" stroke-linecap="round"/>'); continue
        gx,gy=e.get("gaze",(2,3)); pr=e.get("pr",14)
        head.append(f'<clipPath id="ec{uid}{cx}"><circle cx="{cx}" cy="{ey}" r="{ER}"/></clipPath><circle cx="{cx}" cy="{ey}" r="{ER}" fill="#fff"/>'
                    f'<circle cx="{cx+gx}" cy="{ey+gy}" r="{pr}" fill="{S}"/><circle cx="{cx+gx-pr*0.35}" cy="{ey+gy-pr*0.38}" r="{max(3,pr*0.36)}" fill="#fff"/><circle cx="{cx+gx+pr*0.4}" cy="{ey+gy+pr*0.35}" r="{max(1.5,pr*0.15)}" fill="#fff"/>')
        lid=e.get("lid"+side,e.get("lid",0)); tilt=e.get("tilt",0)
        if lid:
            yi2=ey-ER+lid+tilt; yo2=ey-ER+lid-tilt; ym=(yi2+yo2)/2+5
            xi2=cx+inner*(ER+2); xo2=cx-inner*(ER+2)
            head.append(f'<g clip-path="url(#ec{uid}{cx})"><path d="M{xo2} {ey-ER-4} L{xi2} {ey-ER-4} L{xi2} {yi2} Q{cx} {ym} {xo2} {yo2} Z" fill="{L}"/><path d="M{xi2} {yi2} Q{cx} {ym} {xo2} {yo2}" stroke="{LD}" stroke-width="5" fill="none"/></g>')
        low=e.get("low",0)
        if low:
            yl=ey+ER-low
            head.append(f'<g clip-path="url(#ec{uid}{cx})"><path d="M{cx-ER-2} {ey+ER+4} L{cx+ER+2} {ey+ER+4} L{cx+ER+2} {yl} Q{cx} {yl-8} {cx-ER-2} {yl} Z" fill="{L}"/><path d="M{cx+ER} {yl} Q{cx} {yl-8} {cx-ER} {yl}" stroke="{LD}" stroke-width="4" fill="none"/></g>')
    m=e.get("mouth","flat"); y=hy+40
    lines=f'<path d="M160 {y-12} q-6 6 -2 14 M240 {y-12} q6 6 2 14" stroke="{LD}" stroke-width="5" fill="none" stroke-linecap="round"/>'
    head.append({"flat":f'<path d="M174 {y} Q200 {y+6} 226 {y}" stroke="{S}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
      "smile":f'<path d="M162 {y-8} Q200 {y+22} 238 {y-8}" stroke="{S}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'+lines,
      "open":f'<path d="M164 {y-10} Q200 {y+2} 236 {y-10} Q230 {y+34} 200 {y+36} Q170 {y+34} 164 {y-10} Z" fill="{S}"/><path d="M182 {y+22} Q200 {y+10} 218 {y+22} Q210 {y+33} 200 {y+33} Q190 {y+33} 182 {y+22} Z" fill="{O}"/>'+lines,
      "smirk":f'<path d="M176 {y+2} Q212 {y+8} 232 {y-12}" stroke="{S}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M240 {y-20} q6 6 2 14" stroke="{LD}" stroke-width="5" fill="none" stroke-linecap="round"/>',
      "side":f'<path d="M166 {y-4} Q178 {y+6} 194 {y}" stroke="{S}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
      "wobble":f'<path d="M172 {y} q7 -7 14 0 t14 0 t14 0 t14 0" stroke="{S}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
      "O":f'<ellipse cx="200" cy="{y+6}" rx="13" ry="16" fill="{S}"/>',
      "frown":f'<path d="M176 {y+8} Q200 {y-8} 224 {y+8}" stroke="{S}" stroke-width="7" fill="none" stroke-linecap="round"/>'}[m])
    if e.get("shades"):
        head.append(f'<path d="M126 {hy-40} H274 V{hy-30} Q272 {hy+4} 240 {hy+4} Q212 {hy+4} 208 {hy-24} H192 Q188 {hy+4} 160 {hy+4} Q128 {hy+4} 126 {hy-30} Z" fill="#0b0f12"/><path d="M138 {hy-32} l18 0 M214 {hy-32} l18 0" stroke="#fff" stroke-opacity=".5" stroke-width="4" stroke-linecap="round"/>')
    if e.get("hat")=="santa":
        head.append(f'<path d="M150 {hy-58} Q160 {hy-132} 238 {hy-136} Q268 {hy-134} 276 {hy-106} Q252 {hy-114} 246 {hy-96} Q252 {hy-76} 250 {hy-58} Z" fill="#e63946"/><rect x="138" y="{hy-74}" width="124" height="26" rx="13" fill="#fff"/><circle cx="276" cy="{hy-106}" r="14" fill="#fff"/>')
    if e.get("hat")=="witch":
        head.append(f'<ellipse cx="200" cy="{hy-66}" rx="88" ry="14" fill="#2c1f5c"/><path d="M160 {hy-70} L198 {hy-164} Q210 {hy-176} 230 {hy-170} Q210 {hy-156} 218 {hy-130} L240 {hy-70} Z" fill="#4b3592"/><rect x="164" y="{hy-88}" width="74" height="12" rx="4" fill="{O}"/>')
    if e.get("rot"): head=[f'<g transform="rotate({e["rot"]} {hx} {hy+40})">']+head+['</g>']
    if e.get("headonly"): return ''.join(head)
    if neckbehind:
        g.insert(3,''.join(head)); body=[]
    else: body=head
    # legs
    if e.get("nofeet"): fl="none"
    if fl=="down": g.append(leg(112,328,0)+leg(288,328,0))
    elif fl=="chin": g.append(leg(112,328,0)+leg(288,328,0))
    g+=body
    if fl=="chin": g.append(f'<ellipse cx="240" cy="{hy+46}" rx="22" ry="17" fill="{L}"/><path d="M228 {hy+38} h20" stroke="{LD}" stroke-width="4" stroke-linecap="round"/>')
    if fl=="cheer": g.append(leg(112,328,0)+leg(288,328,0))
    for x in e.get("extras",[]):
        if x=="dots": g.append(''.join(f'<circle cx="{280+i*22}" cy="{hy-90-i*10}" r="{6+i*2}" fill="#e6f2f5" opacity="{0.5+i*0.2}"/>' for i in range(3)))
        if x=="sweat": g.append(f'<path d="M282 {hy-70} C282 {hy-70} 296 {hy-52} 296 {hy-44} a14 14 0 0 1 -28 0 C268 {hy-52} 282 {hy-70} 282 {hy-70} Z" fill="#9be7ff"/><circle cx="277" cy="{hy-46}" r="3.5" fill="#fff" opacity=".8"/>')
        if x=="shine": g.append(''.join(f'<path d="M{x0} {y0} l{dx} {dy}" stroke="{G}" stroke-width="5" stroke-linecap="round"/>' for x0,y0,dx,dy in ((92,150,-14,-10),(104,128,-6,-16),(308,150,14,-10),(296,128,6,-16))))
        if x=="lantern": g.append(f'<path d="M340 330 V250" stroke="{G}" stroke-width="4"/><filter id="lt{uid}" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="12"/></filter><circle cx="340" cy="222" r="36" fill="{G}" opacity=".5" filter="url(#lt{uid})"/><path d="M324 198 L356 198 L364 222 L356 248 L324 248 L316 222 Z" fill="{D}" stroke="{G}" stroke-width="4"/><path d="M346 210 a13 13 0 1 0 0 24 a10 10 0 1 1 0 -24 Z" fill="{G}"/><rect x="330" y="186" width="20" height="10" rx="3" fill="{G}"/>')
        if x=="hearts": g.append(''.join(f'<path transform="translate({x0} {y0}) scale({s})" d="M0 6 C-10 -6 -26 2 -18 16 L0 32 L18 16 C26 2 10 -6 0 6 Z" fill="#ff6fae"/>' for x0,y0,s in ((80,120,0.8),(320,104,1.0),(338,170,0.6))))
    return ''.join(g)
def svg(inner,w,label,vb="0 0 400 400"): return f'<svg viewBox="{vb}" width="{w}" height="{w}" role="img" aria-label="{label}">{inner}</svg>'
