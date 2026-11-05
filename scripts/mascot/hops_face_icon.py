from hops_art import *
# App icon: Hops's face fills the tile. var "B" (shell arch, bored) is the chosen icon; "A" pure face; "C" grinning.
def face_icon(uid,var="B"):
    g=[f'<rect width="400" height="400" fill="{L}"/>',
       f'<ellipse cx="220" cy="470" rx="320" ry="150" fill="{LS}" opacity=".55"/>',
       f'<ellipse cx="96" cy="70" rx="80" ry="34" fill="#fff" opacity=".18"/>']
    off=0
    if var=="B":
        SHL="M-20 -20 H420 V150 C360 40 40 40 -20 150 Z"
        g.append(hexgrid(uid+"h",SHL,[T],T2,r=34,box=(-40,-30,440,160)))
        g.append(f'<path d="M-20 150 C40 40 360 40 420 150" stroke="#0f8f86" stroke-width="16" fill="none"/>')
        g.append(f'<g clip-path="url(#{uid}h)"><path d="M30 44 C70 24 130 14 180 12" stroke="#fff" stroke-opacity=".3" stroke-width="12" fill="none" stroke-linecap="round"/></g>')
        off=40
    ER=68; BR="#5f8f00"
    for cx,inner in ((126,1),(274,-1)):
        ey=186+off*0.6
        if var=="C":
            g.append(f'<path d="M{cx-48} {ey+16} Q{cx} {ey-44} {cx+48} {ey+16}" stroke="{S}" stroke-width="22" fill="none" stroke-linecap="round"/>')
            g.append(f'<path d="M{cx-44} {ey-78} Q{cx} {ey-104} {cx+44} {ey-84}" stroke="{BR}" stroke-width="24" fill="none" stroke-linecap="round"/>')
            continue
        by=ey-ER-10
        g.append(f'<path d="M{cx-inner*48} {by} Q{cx} {by-8} {cx+inner*46} {by+6}" stroke="{BR}" stroke-width="24" fill="none" stroke-linecap="round"/>')
        g.append(f'<clipPath id="{uid}e{cx}"><circle cx="{cx}" cy="{ey}" r="{ER}"/></clipPath><circle cx="{cx}" cy="{ey}" r="{ER}" fill="#fff"/>')
        px,py=cx+16,ey+22
        g.append(f'<circle cx="{px}" cy="{py}" r="30" fill="{S}"/><circle cx="{px-11}" cy="{py-12}" r="11" fill="#fff"/><circle cx="{px+12}" cy="{py+11}" r="5" fill="#fff"/>')
        lid=62; yl=ey-ER+lid
        g.append(f'<g clip-path="url(#{uid}e{cx})"><path d="M{cx-ER-4} {ey-ER-6} H{cx+ER+4} V{yl} Q{cx} {yl+12} {cx-ER-4} {yl} Z" fill="{L}"/><path d="M{cx+ER+4} {yl} Q{cx} {yl+12} {cx-ER-4} {yl}" stroke="{LD}" stroke-width="9" fill="none"/></g>')
    my=318+off*0.3
    if var=="C":
        g.append(f'<path d="M136 {my-26} Q200 {my-6} 264 {my-26} Q254 {my+48} 200 {my+50} Q146 {my+48} 136 {my-26} Z" fill="{S}"/><path d="M168 {my+26} Q200 {my+6} 232 {my+26} Q220 {my+44} 200 {my+44} Q180 {my+44} 168 {my+26} Z" fill="{O}"/>')
    else:
        g.append(f'<path d="M158 {my-2} Q206 {my+4} 246 {my+10}" stroke="{S}" stroke-width="16" fill="none" stroke-linecap="round"/>')
    return ''.join(g)
