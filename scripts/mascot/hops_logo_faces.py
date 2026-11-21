# Hops as the logo tile in each in-game mood (Shoaib picked it on 21 Nov 2026). Writes public/hop/face-<mood>.svg.
# Run: python3 scripts/mascot/hops_logo_faces.py
# Hops as the GameLake logo tile with expressions (mockup for Shoaib, 21 Nov 2026). Built on scripts/mascot/hops_face_icon.py.
import sys, math
sys.path.insert(0, __import__('os').path.dirname(__file__))
from hops_art import S, L, LS, LD, T, T2, O, hexgrid
BR = "#5f8f00"
SHL = "M-20 -20 H420 V150 C360 40 40 40 -20 150 Z"
EY, ER, MY = 210, 68, 330

def brow(cx, inner, yo, yi):
    xo, xi = cx - inner * 48, cx + inner * 46
    return f'<path d="M{xo} {yo} Q{cx} {min(yo, yi) - 10} {xi} {yi}" stroke="{BR}" stroke-width="24" fill="none" stroke-linecap="round"/>'

def eye(uid, cx, lid=62, low=0, pdx=16, pdy=22, pr=30, shut=None):
    if shut == 'happy':
        return f'<path d="M{cx-48} {EY+16} Q{cx} {EY-44} {cx+48} {EY+16}" stroke="{S}" stroke-width="22" fill="none" stroke-linecap="round"/>'
    if shut == 'wink':
        return f'<path d="M{cx-46} {EY+4} Q{cx} {EY+30} {cx+46} {EY+4}" stroke="{S}" stroke-width="20" fill="none" stroke-linecap="round"/>'
    # the lids are clipped to a slightly bigger circle so no white rim shows round them
    g = f'<clipPath id="{uid}e{cx}"><circle cx="{cx}" cy="{EY}" r="{ER+3}"/></clipPath><circle cx="{cx}" cy="{EY}" r="{ER}" fill="#fff"/>'
    px, py = cx + pdx, EY + pdy
    k = pr / 30
    g += f'<circle cx="{px}" cy="{py}" r="{pr}" fill="{S}"/><circle cx="{px-11*k}" cy="{py-12*k}" r="{11*k}" fill="#fff"/><circle cx="{px+12*k}" cy="{py+11*k}" r="{5*k}" fill="#fff"/>'
    if lid:
        yl = EY - ER + lid
        g += (f'<g clip-path="url(#{uid}e{cx})"><path d="M{cx-ER-4} {EY-ER-6} H{cx+ER+4} V{yl} Q{cx} {yl+12} {cx-ER-4} {yl} Z" fill="{L}"/>'
              f'<path d="M{cx+ER+4} {yl} Q{cx} {yl+12} {cx-ER-4} {yl}" stroke="{LD}" stroke-width="9" fill="none"/></g>')
    if low:
        yb = EY + ER - low
        g += (f'<g clip-path="url(#{uid}e{cx})"><path d="M{cx-ER-4} {EY+ER+6} H{cx+ER+4} V{yb} Q{cx} {yb-10} {cx-ER-4} {yb} Z" fill="{L}"/>'
              f'<path d="M{cx+ER+4} {yb} Q{cx} {yb-10} {cx-ER-4} {yb}" stroke="{LD}" stroke-width="8" fill="none"/></g>')
    return g

MOUTH = {
 'flat': f'<path d="M158 {MY-2} Q206 {MY+4} 246 {MY+10}" stroke="{S}" stroke-width="16" fill="none" stroke-linecap="round"/>',
 'side': f'<path d="M176 {MY+4} Q214 {MY+4} 244 {MY-6}" stroke="{S}" stroke-width="16" fill="none" stroke-linecap="round"/>',
 'smile': f'<path d="M150 {MY-14} Q200 {MY+28} 252 {MY-14}" stroke="{S}" stroke-width="16" fill="none" stroke-linecap="round"/>',
 'smirk': f'<path d="M160 {MY+6} Q214 {MY+12} 250 {MY-20}" stroke="{S}" stroke-width="16" fill="none" stroke-linecap="round"/>',
 'grin': (f'<path d="M136 {MY-26} Q200 {MY-6} 264 {MY-26} Q254 {MY+48} 200 {MY+50} Q146 {MY+48} 136 {MY-26} Z" fill="{S}"/>'
          f'<path d="M168 {MY+26} Q200 {MY+6} 232 {MY+26} Q220 {MY+44} 200 {MY+44} Q180 {MY+44} 168 {MY+26} Z" fill="{O}"/>'),
 'frown': f'<path d="M160 {MY+16} Q200 {MY-14} 240 {MY+16}" stroke="{S}" stroke-width="16" fill="none" stroke-linecap="round"/>',
 'o': f'<ellipse cx="202" cy="{MY+6}" rx="20" ry="25" fill="{S}"/>',
 'wave': f'<path d="M150 {MY+4} q12.5 -14 25 0 t25 0 t25 0 t25 0" stroke="{S}" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
}

# key: (label, when, left eye, right eye, brows (yo,yi) left/right, mouth, extra)
FACES = {
 'idle':    ('Bored', 'Waiting, idle (the logo as it is)', dict(lid=62), dict(lid=62), ((132, 140), (126, 138)), 'flat', ''),
 'think':   ('Thinking', 'Teach me working, Hops\' turn', dict(lid=40, pdx=-14, pdy=-18), dict(lid=40, pdx=-14, pdy=-18), ((128, 134), (100, 112)), 'side', ''),
 'pleased': ('Pleased', 'A good move, a group found', dict(lid=0, low=44, pdx=0, pdy=4), dict(lid=0, low=44, pdx=0, pdy=4), ((112, 108), (112, 108)), 'smile', ''),
 'smug':    ('Smug', 'Hops wins, "Told you"', dict(lid=58, low=30, pdx=10, pdy=4), dict(lid=58, low=30, pdx=10, pdy=4), ((118, 128), (118, 128)), 'smirk', ''),
 'grin':    ('Big grin', 'You win, a new record', dict(shut='happy'), dict(shut='happy'), ((96, 92), (96, 92)), 'grin', ''),
 'wink':    ('Wink', 'A hint given, Daily done', dict(lid=24, pdx=8, pdy=6), dict(shut='wink'), ((114, 112), (126, 134)), 'smirk', ''),
 'wow':     ('Surprised', 'A big combo, a lucky roll', dict(lid=0, pdx=0, pdy=0, pr=24), dict(lid=0, pdx=0, pdy=0, pr=24), ((96, 92), (96, 92)), 'o', ''),
 'nervous': ('Nervous', 'You\'re about to beat him, the clock', dict(lid=0, pdx=-6, pdy=6, pr=18), dict(lid=0, pdx=-6, pdy=6, pr=18), ((112, 100), (112, 100)), 'wave',
             f'<path d="M352 150 C340 172 336 184 344 194 C352 204 368 200 370 188 C372 176 362 164 352 150 Z" fill="#8fd8ff" stroke="#3a9ad0" stroke-width="5"/>'),
 'lost':    ('Lost', 'Hops loses, out of tries', dict(lid=50, pdx=0, pdy=26), dict(lid=50, pdx=0, pdy=26), ((136, 108), (136, 108)), 'frown', ''),
}

def face(key, uid, size=120, tile=True, radius=88):
    label, when, le, re, (bl, brr), mouth, extra = FACES[key]
    g = [f'<rect width="400" height="400" fill="{L}"/>',
         f'<ellipse cx="220" cy="470" rx="320" ry="150" fill="{LS}" opacity=".55"/>',
         f'<ellipse cx="96" cy="70" rx="80" ry="34" fill="#fff" opacity=".18"/>',
         hexgrid(uid + "h", SHL, [T], T2, r=34, box=(-40, -30, 440, 160)),
         '<path d="M-20 150 C40 40 360 40 420 150" stroke="#0f8f86" stroke-width="16" fill="none"/>',
         f'<g clip-path="url(#{uid}h)"><path d="M30 44 C70 24 130 14 180 12" stroke="#fff" stroke-opacity=".3" stroke-width="12" fill="none" stroke-linecap="round"/></g>']
    g.append(brow(126, 1, *bl)); g.append(brow(274, -1, *brr))
    g.append(eye(uid, 126, **le)); g.append(eye(uid, 274, **re))
    g.append(MOUTH[mouth]); g.append(extra)
    clip = f'<clipPath id="{uid}t"><rect width="400" height="400" rx="{radius}"/></clipPath>'
    return (f'<svg viewBox="0 0 400 400" width="{size}" height="{size}" style="display:block;flex:none" aria-hidden="true">'
            f'{clip}<g clip-path="url(#{uid}t)">{"".join(g)}</g></svg>')


MAP = {'idle': 'idle', 'think': 'think', 'nervous': 'nervous', 'happy': 'pleased', 'win': 'grin', 'lost': 'lost'}
if __name__ == '__main__':
    out = __import__('os').path.join(__import__('os').path.dirname(__file__), '..', '..', 'public', 'hop')
    for mood, key in MAP.items():
        svg = face(key, 'h', 400).replace(' style="display:block;flex:none" aria-hidden="true"', ' xmlns="http://www.w3.org/2000/svg"')
        open(f'{out}/face-{mood}.svg', 'w').write(svg)
