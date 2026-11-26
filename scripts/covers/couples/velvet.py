"""Couples covers in each game's own Velvet look (26 Nov 2026, Shoaib approved the "Cover direction" page of the canvas
https://claude.ai/artifact/GYBxE6p2DAUNojXxdsW3EM). Each game's colours come from src/games/shared/velvet/themes.ts.
No words on a cover (one cover serves all twelve languages): numbers and the game's own name (MASH) only.

    python3 scripts/covers/couples/velvet.py            # writes couples/<id>.js for every game below
    PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers python3 scripts/covers/render.py <ids>

Scenes are drawn on a 720 grid and scaled into the 400 viewBox covers.html uses. Every id inside a cover is prefixed
with the game's id (all covers share one page).
"""
import math
import pathlib

HERE = pathlib.Path(__file__).resolve().parent
HEART = "M0 -18 C-10 -34 -40 -30 -40 -6 C-40 16 -12 30 0 44 C12 30 40 16 40 -6 C40 -30 10 -34 0 -18Z"


class C:
    """One cover: its id prefix, defs and body."""

    def __init__(self, gid):
        self.g = gid
        self.defs = []
        self.n = 0

    def id(self, name):
        return f"{self.g}-{name}"

    def _def(self, s):
        self.defs.append(s)

    def shadow(self, dy=16, blur=16, op=0.45, color="#000"):
        self.n += 1
        i = self.id(f"sh{self.n}")
        self._def(f'<filter id="{i}" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="{dy}" stdDeviation="{blur}" flood-color="{color}" flood-opacity="{op}"/></filter>')
        return f'filter="url(#{i})"'

    def neon(self, blur=6):
        self.n += 1
        i = self.id(f"ne{self.n}")
        self._def(f'<filter id="{i}" filterUnits="userSpaceOnUse" x="-100" y="-100" width="920" height="920"><feGaussianBlur stdDeviation="{blur}" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>')
        return f'filter="url(#{i})"'

    def blur(self, b):
        self.n += 1
        i = self.id(f"bl{self.n}")
        self._def(f'<filter id="{i}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="{b}"/></filter>')
        return f'filter="url(#{i})"'

    def radial(self, stops, cx="50%", cy="50%", r="50%"):
        self.n += 1
        i = self.id(f"rg{self.n}")
        s = "".join(f'<stop offset="{o}" stop-color="{c}" stop-opacity="{a}"/>' for o, c, a in stops)
        self._def(f'<radialGradient id="{i}" cx="{cx}" cy="{cy}" r="{r}">{s}</radialGradient>')
        return f"url(#{i})"

    def linear(self, stops, x1=0, y1=0, x2=0, y2=1):
        self.n += 1
        i = self.id(f"lg{self.n}")
        s = "".join(f'<stop offset="{o}" stop-color="{c}" stop-opacity="{a}"/>' for o, c, a in stops)
        self._def(f'<linearGradient id="{i}" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}">{s}</linearGradient>')
        return f"url(#{i})"

    # --- shared pieces -------------------------------------------------
    def bg(self, top, mid, bot, lx=50, ly=34):
        g = self.radial([(0, top, 1), (0.48, mid, 1), (1, bot, 1)], f"{lx}%", f"{ly}%", "78%")
        return f'<rect width="720" height="720" fill="{g}"/>'

    def glow(self, cx, cy, r, color, op=0.5):
        g = self.radial([(0, color, op), (1, color, 0)])
        return f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{g}"/>'


def heart(cx, cy, s, fill, extra=""):
    return f'<path transform="translate({cx} {cy}) scale({s})" d="{HEART}" fill="{fill}" {extra}/>'


def sparkle(x, y, r, c, op=0.9):
    k = r * 0.28
    return (f'<path d="M{x} {y - r} L{x + k} {y - k} L{x + r} {y} L{x + k} {y + k} L{x} {y + r} L{x - k} {y + k} L{x - r} {y} L{x - k} {y - k}Z" '
            f'fill="{c}" opacity="{op}"/>')


def dots(pts, c, op=0.75):
    return "".join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}" opacity="{op}"/>' for x, y, r in pts)


def star5(cx, cy, r, fill, extra=""):
    p = []
    for i in range(10):
        a = -math.pi / 2 + i * math.pi / 5
        rr = r if i % 2 == 0 else r * 0.45
        p.append(f"{cx + rr * math.cos(a):.1f} {cy + rr * math.sin(a):.1f}")
    return f'<path d="M{" L".join(p)}Z" fill="{fill}" {extra}/>'


def tape(x, y, w, rot, c, op=0.62):
    return f'<rect x="{x - w / 2}" y="{y - 16}" width="{w}" height="32" rx="3" fill="{c}" opacity="{op}" transform="rotate({rot} {x} {y})"/>'


def person(cx, cy, s, body, head, extra=""):
    """A plain friendly figure: head and shoulders, no face details beyond eyes and a smile."""
    return (f'<g transform="translate({cx} {cy}) scale({s})" {extra}>'
            f'<path d="M-62 90 C-62 30 -34 14 0 14 C34 14 62 30 62 90Z" fill="{body}"/>'
            f'<circle cx="0" cy="-30" r="40" fill="{head}"/>'
            f'<circle cx="-13" cy="-32" r="4.5" fill="#2a1a24"/><circle cx="13" cy="-32" r="4.5" fill="#2a1a24"/>'
            f'<path d="M-12 -14 Q0 -4 12 -14" stroke="#2a1a24" stroke-width="4" fill="none" stroke-linecap="round"/>'
            f'<circle cx="-24" cy="-18" r="6" fill="#ff8fa8" opacity=".55"/><circle cx="24" cy="-18" r="6" fill="#ff8fa8" opacity=".55"/></g>')


# ======================================================================= scenes

def compatibility(c):
    o = c.bg("#5a2f66", "#3d2147", "#1a1028")
    o += c.glow(360, 330, 300, "#ff9ec4", 0.35)
    o += dots([(110, 120, 3), (620, 150, 4), (590, 590, 3), (130, 600, 2.5), (520, 90, 2)], "#ffd6e6")
    sh = c.shadow(18, 18, 0.5)
    pink = c.linear([(0, "#ffb3cf", 1), (1, "#e2638f", 1)], 0, 0, 1, 1)
    lil = c.linear([(0, "#dcc6ff", 1), (1, "#8f6fd8", 1)], 0, 0, 1, 1)
    # two satin rings, linked
    o += f'<g {sh}><circle cx="282" cy="350" r="132" fill="none" stroke="{pink}" stroke-width="44"/></g>'
    o += f'<g {sh}><circle cx="438" cy="350" r="132" fill="none" stroke="{lil}" stroke-width="44"/></g>'
    # pink ring passes over the lilac one at the top crossing
    o += f'<path d="M352 238 A132 132 0 0 1 360 248" stroke="{pink}" stroke-width="44" fill="none"/>'
    o += f'<path d="M244 252 A132 132 0 0 1 330 228" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".45"/>'
    o += f'<path d="M420 230 A132 132 0 0 1 520 262" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".4"/>'
    o += c.glow(360, 352, 110, "#ffd3e4", 0.6)
    o += heart(360, 350, 1.25, "#9c2f5c")
    o += heart(360, 344, 1.25, "#ff6f9e")
    o += '<path d="M330 318 Q334 302 350 300" stroke="#ffd0df" stroke-width="7" stroke-linecap="round" fill="none" opacity=".9"/>'
    o += sparkle(560, 170, 18, "#ffe3a8") + sparkle(150, 210, 13, "#fff6c8") + sparkle(570, 520, 11, "#ffc9df")
    return o


def thisorthat(c):
    o = c.bg("#6a3a52", "#3a2440", "#1d1428", ly=35)
    o += c.glow(360, 330, 300, "#ffc478", 0.4)
    o += dots([(110, 130, 3), (620, 160, 4), (600, 560, 3), (140, 590, 2.5)], "#ffd9a8", 0.7)
    o += sparkle(560, 92, 16, "#ffd9a8") + sparkle(150, 470, 11, "#ffd9a8", 0.7)
    sh = c.shadow(18, 18, 0.45)
    # cake polaroid
    o += f'<g {sh} transform="rotate(-8 230 380)"><rect x="80" y="190" width="290" height="360" rx="10" fill="#fffaf2"/>'
    o += '<rect x="104" y="214" width="242" height="232" rx="6" fill="#ffe7d6"/>'
    o += '<ellipse cx="225" cy="408" rx="86" ry="14" fill="#f2c7b3"/><rect x="160" y="320" width="130" height="80" rx="16" fill="#ff9fb8"/>'
    o += '<rect x="160" y="320" width="130" height="26" rx="13" fill="#fff4ec"/>'
    o += '<path d="M160 346q16 14 32 0t32 0 32 0 34 0" fill="none" stroke="#fff4ec" stroke-width="12" stroke-linecap="round"/>'
    o += '<rect x="220" y="282" width="10" height="40" rx="4" fill="#ffd36b"/><path d="M225 254q-12 16 0 28 12-12 0-28z" fill="#ff9a3c"/>'
    o += '<path d="M150 500 h150" stroke="#e9d9c8" stroke-width="10" stroke-linecap="round"/></g>'
    o += tape(225, 186, 110, 4, "#ff7aa2")
    # ice-cream polaroid
    o += f'<g {sh} transform="rotate(7 490 380)"><rect x="350" y="190" width="290" height="360" rx="10" fill="#eafbf8"/>'
    o += '<rect x="374" y="214" width="242" height="232" rx="6" fill="#c9f1ec"/>'
    o += '<path d="M460 344l35 92 35-92z" fill="#e8a866"/><path d="M466 356h58M474 380h42M482 404h26" stroke="#c98a4c" stroke-width="5"/>'
    o += '<circle cx="470" cy="320" r="34" fill="#5fd4c8"/><circle cx="522" cy="318" r="32" fill="#ffd36b"/><circle cx="496" cy="290" r="34" fill="#ff7aa2"/>'
    o += '<circle cx="500" cy="254" r="10" fill="#e2433b"/><path d="M420 500 h150" stroke="#cfe7e2" stroke-width="10" stroke-linecap="round"/></g>'
    o += tape(495, 186, 110, -5, "#5fd4c8")
    # the choice badge between them: two arrows
    o += f'<g {c.shadow(12, 10, 0.4)}><circle cx="360" cy="372" r="50" fill="#ff7aa2" stroke="#2b1d3a" stroke-width="6"/></g>'
    o += '<path d="M332 356 h44 l-12 -12 M388 388 h-44 l12 12" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'
    return o


def wouldyourather(c):
    o = c.bg("#7a5aa0", "#5a3f78", "#2b2148", ly=30)
    o += c.glow(360, 260, 300, "#f0d4ff", 0.38)
    # pastel hills
    o += '<path d="M0 470 C160 410 280 440 360 470 C460 430 580 410 720 450 V720 H0Z" fill="#8a6bb0"/>'
    o += '<path d="M0 520 C180 480 300 500 360 530 C440 500 560 480 720 510 V720 H0Z" fill="#a786c9"/>'
    # path forking in two
    o += '<path d="M330 720 C340 640 330 590 300 540 L230 470 L262 462 L334 528 C356 556 368 600 372 640 C378 600 392 556 420 528 L494 462 L526 470 L448 540 C410 590 400 640 410 720Z" fill="#f6dcef"/>'
    # two arch doorways, each with its own world
    sh = c.shadow(16, 14, 0.4)
    def door(x, y, rot, sky, inner):
        return (f'<g {sh} transform="rotate({rot} {x} {y + 120})"><path d="M{x - 88} {y + 240} V{y + 70} A88 88 0 0 1 {x + 88} {y + 70} V{y + 240}Z" fill="#fff7fd"/>'
                f'<path d="M{x - 70} {y + 226} V{y + 76} A70 70 0 0 1 {x + 70} {y + 76} V{y + 226}Z" fill="{sky}"/>{inner}</g>')
    beach = ('<circle cx="216" cy="196" r="26" fill="#ffd36b"/><path d="M146 300 C180 286 240 286 286 300 V352 H146Z" fill="#7fc8ff"/>'
             '<path d="M146 330 C190 318 240 318 286 330 V366 H146Z" fill="#ffe0b0"/>'
             '<path d="M196 330 Q192 278 214 250" stroke="#9a6a3a" stroke-width="7" fill="none" stroke-linecap="round"/>'
             '<path d="M214 250 q-30 -6 -46 10 M214 250 q-8 -28 -32 -32 M214 250 q24 -18 46 -8 M214 250 q24 4 34 26" stroke="#3fae7a" stroke-width="12" fill="none" stroke-linecap="round"/>')
    snow = ('<circle cx="540" cy="190" r="18" fill="#fff" opacity=".9"/><path d="M434 352 L482 262 L512 300 L546 226 L606 352Z" fill="#8fa8d8"/>'
            '<path d="M482 262 L470 284 L488 280 L498 292 L512 300Z M546 226 L530 258 L548 252 L562 266 L568 254Z" fill="#fff"/>'
            '<path d="M434 352 C470 340 560 340 606 352 V366 H434Z" fill="#fff"/>')
    o += door(216, 140, -6, "#ffd1e4", beach)
    o += door(520, 140, 6, "#cfe8ff", snow)
    # petals drifting
    for x, y, r, col in [(120, 120, 20, "#f5b8e8"), (620, 110, 26, "#bfe6ff"), (360, 120, 16, "#ffd9f2"), (90, 420, 14, "#f5b8e8"), (650, 420, 16, "#ffd9f2")]:
        o += f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{r * 0.55}" fill="{col}" transform="rotate({x % 60 - 30} {x} {y})" opacity=".9"/>'
    o += sparkle(360, 410, 14, "#fff") + sparkle(380, 220, 10, "#fff6ff", 0.8)
    return o


def twentyone(c):
    o = c.bg("#e2a8a2", "#a8676f", "#6a3a46", ly=28)
    o += c.glow(360, 300, 300, "#ffe0cf", 0.45)
    o += '<rect x="0" y="560" width="720" height="160" fill="#6e3e48"/><rect x="0" y="556" width="720" height="8" fill="#9a5e66"/>'
    sh = c.shadow(20, 18, 0.45)
    glass = c.linear([(0, "#ffffff", 0.28), (0.5, "#ffffff", 0.1), (1, "#ffffff", 0.22)], 0, 0, 1, 0)
    # jar body
    o += f'<g {sh}><path d="M210 230 C190 260 186 300 186 340 V520 C186 552 210 572 244 572 H476 C510 572 534 552 534 520 V340 C534 300 530 260 510 230Z" fill="#f3dcd2" opacity=".25"/></g>'
    # notes inside (folded paper, pastel)
    import random
    rnd = random.Random(21)
    cols = ["#fdf6ea", "#ffd1c4", "#fbe3b6", "#e9d7f2", "#cfe9e0", "#ffe7ef"]
    for k in range(46):
        x = 212 + rnd.random() * 296
        y = 352 + rnd.random() * 196 + (0 if k < 30 else -40)
        w, h = 46 + rnd.random() * 18, 22 + rnd.random() * 8
        col = cols[k % len(cols)]
        o += f'<g transform="rotate({rnd.uniform(-35, 35):.0f} {x:.0f} {y:.0f})"><rect x="{x - w / 2:.0f}" y="{y - h / 2:.0f}" width="{w:.0f}" height="{h:.0f}" rx="3" fill="{col}"/><path d="M{x - w / 2 + 6:.0f} {y:.0f} h{w - 12:.0f}" stroke="#c9a090" stroke-width="2" opacity=".35"/></g>'
    o += f'<path d="M210 230 C190 260 186 300 186 340 V520 C186 552 210 572 244 572 H476 C510 572 534 552 534 520 V340 C534 300 530 260 510 230Z" fill="{glass}" stroke="#fff" stroke-opacity=".55" stroke-width="5"/>'
    o += '<path d="M220 300 C212 360 212 440 222 520" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".35" fill="none"/>'
    # lid: kraft paper and twine with a bow
    o += '<rect x="198" y="196" width="324" height="44" rx="12" fill="#c99a6a"/><rect x="198" y="196" width="324" height="14" rx="7" fill="#e0b888"/>'
    o += '<path d="M196 230 H524" stroke="#8a5a3a" stroke-width="6"/>'
    o += '<path d="M360 230 c-30 -30 -70 -10 -50 10 c14 12 40 0 50 -10 c10 10 36 22 50 10 c20 -20 -20 -40 -50 -10z" fill="none" stroke="#8a5a3a" stroke-width="6"/>'
    o += '<path d="M354 234 l-22 46 M366 234 l22 46" stroke="#8a5a3a" stroke-width="6" stroke-linecap="round"/>'
    # one note out, unfolded, with the number
    o += f'<g {c.shadow(14, 12, 0.4)} transform="rotate(10 560 470)"><rect x="482" y="402" width="160" height="128" rx="6" fill="#fdf6ea"/>'
    o += '<path d="M482 466 H642" stroke="#e8d3bc" stroke-width="3"/>'
    o += '<text x="560" y="492" text-anchor="middle" font-family="Fraunces" font-weight="800" font-size="84" fill="#7f4a56">21</text></g>'
    o += heart(610, 420, 0.42, "#e2465b")
    o += sparkle(150, 140, 16, "#fff6e8") + sparkle(590, 140, 12, "#fff6e8", 0.8) + sparkle(110, 420, 9, "#ffe0cf", 0.8)
    return o


def knowme(c):
    o = c.bg("#3e4c78", "#2c3658", "#161d33", ly=30)
    o += c.glow(330, 320, 300, "#e8c27a", 0.22)
    sh = c.shadow(16, 16, 0.45)
    # letter with a question and a guessed answer, ticked
    o += f'<g {sh} transform="rotate(-7 300 380)"><rect x="90" y="170" width="380" height="450" rx="8" fill="#fbf3e4"/>'
    o += '<g stroke="#e8c27a" stroke-opacity=".5" stroke-width="2">' + "".join(f'<path d="M120 {y}h320"/>' for y in range(300, 600, 46)) + '</g>'
    o += '<text x="280" y="290" text-anchor="middle" font-family="Fraunces" font-weight="800" font-size="130" fill="#23294a">?</text>'
    o += '<path d="M130 364 q30 -18 60 0 t60 0 t60 0 t60 0" fill="none" stroke="#23294a" stroke-width="6" stroke-linecap="round"/>'
    o += '<path d="M130 456 q30 -18 60 0 t60 0 t60 0" fill="none" stroke="#b8323f" stroke-width="6" stroke-linecap="round"/>'
    o += '<path d="M130 548 q30 -18 60 0 t60 0" fill="none" stroke="#23294a" stroke-width="6" stroke-linecap="round" opacity=".5"/>'
    o += '<path d="M340 452 l18 22 38 -48" fill="none" stroke="#2fb37a" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></g>'
    # envelope with wax seal
    wax = c.radial([(0, "#e0505c", 1), (1, "#8e1f2a", 1)], "40%", "35%", "70%")
    o += f'<g {sh} transform="rotate(8 470 440)"><rect x="320" y="340" width="320" height="220" rx="8" fill="#f3e6cc"/>'
    o += '<path d="M320 348 l160 110 160 -110" fill="#efdfc0" stroke="#d9c39a" stroke-width="3"/>'
    o += f'<circle cx="480" cy="456" r="46" fill="{wax}"/><circle cx="480" cy="456" r="34" fill="none" stroke="#6e1620" stroke-width="3" opacity=".6"/>'
    o += heart(480, 452, 0.5, "#6e1620", 'opacity=".75"') + '</g>'
    # fountain pen
    o += f'<g {c.shadow(10, 8, 0.4)} transform="rotate(38 560 230)"><rect x="530" y="110" width="40" height="200" rx="18" fill="#1f2a44"/>'
    o += '<rect x="530" y="200" width="40" height="14" fill="#e8c27a"/><path d="M534 310 L550 360 L566 310Z" fill="#e8c27a"/><path d="M550 330 v26" stroke="#1f2a44" stroke-width="3"/></g>'
    o += dots([(600, 120, 3), (110, 120, 2.5), (650, 600, 2.5)], "#e8c27a", 0.8)
    return o


def hottakes(c):
    o = c.bg("#4a1424", "#2c0f1c", "#120710", ly=40)
    o += c.glow(360, 330, 300, "#ff5a3c", 0.32)
    # brick wall rows, faint
    o += '<g stroke="#3e1626" stroke-width="3" opacity=".7">' + "".join(f'<path d="M0 {y}H720"/>' for y in range(60, 720, 56)) + "".join(
        f'<path d="M{x + (28 if (y // 56) % 2 else 0)} {y}v56"/>' for y in range(60, 660, 56) for x in range(0, 720, 112)) + '</g>'
    n = c.neon(7)
    flame = "M360 150 C420 230 470 270 470 360 C470 440 420 500 360 500 C300 500 250 440 250 360 C250 300 290 270 300 220 C320 260 330 280 348 286 C340 240 344 190 360 150Z"
    o += f'<path d="{flame}" fill="none" stroke="#ff5a3c" stroke-width="14" stroke-linejoin="round" {n}/>'
    o += f'<path d="M360 300 C392 340 410 368 410 404 C410 440 388 462 360 462 C332 462 310 440 310 404 C310 380 326 360 336 340 C346 360 352 368 360 372 C356 350 352 324 360 300Z" fill="none" stroke="#ffc23c" stroke-width="12" stroke-linejoin="round" {n}/>'
    o += f'<path d="M360 160 C420 236 462 276 462 360" fill="none" stroke="#ffe0c8" stroke-width="4" opacity=".8"/>'
    # thumbs, neon outlines
    up = "M-30 30 V-6 H-14 L4 -44 C10 -56 28 -50 24 -34 L18 -12 H44 C56 -12 62 0 58 12 L50 40 C48 50 40 54 30 54 H-14 V30Z M-46 -6 H-30 V54 H-46Z"
    o += f'<g transform="translate(150 560) scale(1.4)"><path d="{up}" fill="none" stroke="#5fe08f" stroke-width="5" stroke-linejoin="round" {n}/></g>'
    o += f'<g transform="translate(570 560) scale(1.4) rotate(180)"><path d="{up}" fill="none" stroke="#ff4f6b" stroke-width="5" stroke-linejoin="round" {n}/></g>'
    o += sparkle(560, 160, 14, "#ffc23c") + sparkle(170, 200, 10, "#ff8a5c") + dots([(600, 300, 4), (120, 360, 3), (520, 90, 3)], "#ffc23c")
    return o


def neverhaveiever(c):
    o = c.bg("#3a1a5c", "#24103a", "#0e0719", ly=36)
    o += c.glow(360, 330, 300, "#c86bff", 0.32)
    n = c.neon(7)
    # neon hand, three fingers up, two folded
    hand = ("M270 560 C250 520 248 470 252 430 L252 300 C252 280 282 280 282 300 V400 "
            "M282 400 V220 C282 196 316 196 316 220 V390 "
            "M316 390 V200 C316 176 350 176 350 200 V392 "
            "M350 392 V232 C350 210 384 210 384 232 V420 "
            "M384 420 C400 400 430 392 446 404 C458 414 452 430 440 444 L400 500 C380 528 370 548 366 560")
    o += f'<path d="{hand}" fill="none" stroke="#c86bff" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" {n}/>'
    o += f'<path d="M350 392 C356 410 372 420 384 420 M316 390 C320 402 340 404 350 392" fill="none" stroke="#c86bff" stroke-width="8" stroke-linecap="round" {n} opacity=".8"/>'
    o += f'<path d="M262 600 H380" stroke="#6bf0d4" stroke-width="12" stroke-linecap="round" {n}/>'
    # three glowing count marks
    for i, x in enumerate((470, 510, 550)):
        o += f'<path d="M{x} 210 V300" stroke="#6bf0d4" stroke-width="11" stroke-linecap="round" {n}/>'
    o += f'<path d="M450 280 L580 230" stroke="#6bf0d4" stroke-width="9" stroke-linecap="round" opacity=".0"/>'
    o += sparkle(170, 170, 16, "#f6edff") + sparkle(580, 480, 12, "#6bf0d4") + sparkle(150, 470, 10, "#c86bff")
    o += dots([(600, 110, 3), (100, 300, 3), (620, 380, 2.5), (200, 640, 2.5)], "#f6edff", 0.6)
    return o


def redgreen(c):
    o = c.bg("#24503f", "#1a3a2e", "#0b1a15", ly=30)
    o += c.glow(360, 300, 300, "#8fffc0", 0.18)
    o += '<path d="M0 560 C200 520 520 520 720 560 V720 H0Z" fill="#12281f"/>'
    sh = c.shadow(16, 14, 0.5)
    gsat = c.linear([(0, "#8af0b0", 1), (1, "#2f9a5c", 1)], 0, 0, 1, 1)
    rsat = c.linear([(0, "#ff9a9a", 1), (1, "#c83c4a", 1)], 0, 0, 1, 1)
    # crossing poles
    o += f'<g {sh}><path d="M230 600 L330 170" stroke="#e8d4a8" stroke-width="12" stroke-linecap="round"/><circle cx="332" cy="162" r="13" fill="#ffd36b"/>'
    o += f'<path d="M490 600 L390 170" stroke="#e8d4a8" stroke-width="12" stroke-linecap="round"/><circle cx="388" cy="162" r="13" fill="#ffd36b"/></g>'
    # satin flags waving
    o += f'<g {sh}><path d="M322 190 C270 170 220 210 150 190 L176 330 C240 350 280 312 296 330Z" fill="{gsat}"/></g>'
    o += '<path d="M200 262 l26 28 48 -60" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>'
    o += '<path d="M312 200 C270 186 236 214 176 204" stroke="#fff" stroke-width="5" opacity=".35" fill="none"/>'
    o += f'<g {sh}><path d="M398 190 C450 170 500 210 570 190 L544 330 C480 350 440 312 424 330Z" fill="{rsat}"/></g>'
    o += '<path d="M462 230 l56 60 M518 230 l-56 60" stroke="#fff" stroke-width="13" stroke-linecap="round"/>'
    o += '<path d="M408 200 C450 186 484 214 544 204" stroke="#fff" stroke-width="5" opacity=".35" fill="none"/>'
    o += c.glow(360, 470, 100, "#ff9ec0", 0.4)
    o += heart(360, 476, 1.1, "#a8304a") + heart(360, 470, 1.1, "#ff6b6b")
    o += sparkle(140, 470, 12, "#f6fff9") + sparkle(590, 470, 12, "#f6fff9") + dots([(110, 120, 3), (620, 110, 3), (600, 610, 2.5)], "#cfffe0", 0.6)
    return o


def lovelanguage(c):
    o = c.bg("#8a3a5c", "#6b2c45", "#2e1322", ly=36)
    o += c.glow(360, 360, 300, "#ffb3c8", 0.35)
    sh = c.shadow(14, 12, 0.45)
    petal = c.linear([(0, "#ffd3df", 1), (1, "#ff8fb0", 1)])
    icons = [
        # gift
        '<rect x="-24" y="-12" width="48" height="36" rx="4" fill="#ffe0a8"/><rect x="-28" y="-22" width="56" height="14" rx="4" fill="#ffc86b"/><path d="M0 -22 V24" stroke="#e2465b" stroke-width="7"/><path d="M0 -22 c-14 -18 -30 -6 -18 2 M0 -22 c14 -18 30 -6 18 2" stroke="#e2465b" stroke-width="5" fill="none"/>',
        # clock
        '<circle r="28" fill="#fff6f8"/><circle r="28" fill="none" stroke="#ffc86b" stroke-width="6"/><path d="M0 0 V-16 M0 0 L12 8" stroke="#4a1f33" stroke-width="6" stroke-linecap="round"/>',
        # speech bubble with heart
        '<path d="M-30 -22 H30 C36 -22 38 -18 38 -12 V10 C38 16 34 20 30 20 H-6 L-20 32 L-18 20 H-30 C-36 20 -38 16 -38 10 V-12 C-38 -18 -34 -22 -30 -22Z" fill="#fff6f8"/>' + heart(0, -2, 0.34, "#e2465b"),
        # hand
        '<path d="M-14 30 C-24 18 -26 6 -24 -4 V-18 c0 -8 10 -8 10 0 V-4 V-26 c0 -8 10 -8 10 0 V-4 V-30 c0 -8 10 -8 10 0 V-4 V-24 c0 -8 10 -8 10 0 V4 C16 18 10 26 4 30Z" fill="#ffe0a8"/>',
        # helping hand: a little house roof with a heart (acts of service)
        '<path d="M-30 4 L0 -24 L30 4 V30 H-30Z" fill="#fff6f8"/><path d="M-36 6 L0 -28 L36 6" stroke="#ffc86b" stroke-width="7" fill="none" stroke-linecap="round"/>' + heart(0, 12, 0.3, "#e2465b"),
    ]
    for i, ic in enumerate(icons):
        a = -math.pi / 2 + i * 2 * math.pi / 5
        x, y = 360 + 190 * math.cos(a), 380 + 190 * math.sin(a)
        o += f'<g {sh}><ellipse cx="{x:.0f}" cy="{y:.0f}" rx="74" ry="74" fill="{petal}"/></g><g transform="translate({x:.0f} {y:.0f}) scale(1.25)">{ic}</g>'
        mx, my = 360 + 96 * math.cos(a), 380 + 96 * math.sin(a)
        o += f'<circle cx="{mx:.0f}" cy="{my:.0f}" r="6" fill="#ffe0a8" opacity=".8"/>'
    o += c.glow(360, 380, 120, "#ffe0e8", 0.55)
    o += f'<g {sh}>' + heart(360, 380, 1.35, "#ff4f7e") + '</g>' + '<path d="M326 346 Q330 330 348 328" stroke="#ffd0df" stroke-width="8" stroke-linecap="round" fill="none"/>'
    o += sparkle(110, 120, 14, "#ffe0a8") + sparkle(620, 110, 11, "#ffe0a8") + sparkle(620, 640, 10, "#ffb3c8")
    return o


def mostlikely(c):
    o = c.bg("#6a5024", "#4a3418", "#24190a", ly=32)
    o += c.glow(360, 300, 300, "#ffd98a", 0.35)
    sh = c.shadow(18, 16, 0.45)
    def pol(x, y, rot, sky, fig):
        return (f'<g {sh} transform="rotate({rot} {x} {y})"><rect x="{x - 130}" y="{y - 160}" width="260" height="320" rx="8" fill="#fffdf6"/>'
                f'<rect x="{x - 110}" y="{y - 140}" width="220" height="220" rx="4" fill="{sky}"/>{fig}</g>')
    o += pol(220, 380, -8, "#ffe2b0", f'<svg x="110" y="240" width="220" height="220" viewBox="-110 -110 220 220">{person(0, 30, 1.25, "#ff8aa0", "#f5cba0")}</svg>')
    o += pol(500, 380, 7, "#ffd1da", f'<svg x="390" y="240" width="220" height="220" viewBox="-110 -110 220 220">{person(0, 30, 1.25, "#5fb8d8", "#d9a07a")}</svg>')
    o += tape(220, 216, 100, 5, "#ffc94a") + tape(500, 216, 100, -6, "#ff8aa0")
    # the vote: a gold star sticker landing on the right photo, a pointing arrow
    o += f'<g {c.shadow(10, 8, 0.4)}>' + star5(578, 470, 54, "#ffc94a") + '</g>' + star5(578, 470, 30, "#fff0b8", 'opacity=".6"')
    o += '<path d="M240 140 C320 70 470 80 520 170" stroke="#fffdf6" stroke-width="9" fill="none" stroke-linecap="round" stroke-dasharray="2 22"/>'
    o += '<path d="M498 152 L522 176 L530 142" stroke="#fffdf6" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
    o += sparkle(120, 130, 14, "#ffc94a") + sparkle(630, 620, 12, "#ffc94a") + sparkle(100, 600, 9, "#fffdf6", 0.7)
    return o


def truthordare(c):
    o = c.bg("#4a1650", "#2a0d2e", "#0f0612", ly=34)
    o += c.glow(360, 300, 300, "#ff4fae", 0.28)
    n = c.neon(7)
    sh = c.shadow(18, 16, 0.5)
    # two neon-edged cards
    o += f'<g transform="rotate(-10 240 320)"><g {sh}><rect x="120" y="150" width="240" height="330" rx="22" fill="#1e0b22"/></g>'
    o += f'<rect x="120" y="150" width="240" height="330" rx="22" fill="none" stroke="#ff4fae" stroke-width="7" {n}/>'
    o += f'<text x="240" y="370" text-anchor="middle" font-family="Fraunces" font-weight="800" font-size="190" fill="none" stroke="#ff4fae" stroke-width="7" {n}>?</text></g>'
    o += f'<g transform="rotate(10 480 320)"><g {sh}><rect x="360" y="150" width="240" height="330" rx="22" fill="#1e0b22"/></g>'
    o += f'<rect x="360" y="150" width="240" height="330" rx="22" fill="none" stroke="#4fd8ff" stroke-width="7" {n}/>'
    o += f'<path d="M500 200 L430 330 H484 L456 440 L540 290 H484 L520 200Z" fill="none" stroke="#4fd8ff" stroke-width="8" stroke-linejoin="round" {n}/></g>'
    # spinner on a round mat
    o += '<ellipse cx="360" cy="590" rx="190" ry="48" fill="#2a0d2e" stroke="#ff4fae" stroke-opacity=".35" stroke-width="4"/>'
    o += f'<g transform="rotate(-18 360 584)"><path d="M250 584 L360 568 L470 584 L360 600Z" fill="#fff0f8"/><path d="M360 568 L470 584 L360 600Z" fill="#ff4fae"/><circle cx="360" cy="584" r="12" fill="#1e0b22" stroke="#fff0f8" stroke-width="4"/></g>'
    o += sparkle(620, 110, 14, "#fff0f8") + sparkle(100, 160, 11, "#4fd8ff") + heart(600, 560, 0.4, "#ff4fae", n) + heart(130, 540, 0.3, "#4fd8ff", n)
    return o


def fallinlove(c):
    o = c.bg("#6a3a1c", "#3a1c12", "#140905", lx=65, ly=30)
    o += c.glow(520, 250, 270, "#ffbf66", 0.5)
    o += '<rect x="0" y="560" width="720" height="160" fill="#1c0c06"/><rect x="0" y="556" width="720" height="6" fill="#4a2414"/>'
    sh = c.shadow(16, 16, 0.55)
    gold = c.linear([(0, "#b8862f", 1), (0.5, "#f3d28a", 1), (1, "#b8862f", 1)], 0, 0, 1, 0)
    o += f'<g {sh}><rect x="96" y="420" width="330" height="150" rx="14" fill="#e9d8bd" transform="rotate(-6 260 495)"/>'
    o += '<rect x="110" y="404" width="330" height="150" rx="14" fill="#f3e4cb" transform="rotate(3 275 479)"/>'
    o += f'<g transform="rotate(-3 280 330)"><rect x="100" y="190" width="360" height="270" rx="16" fill="#fff6e8" stroke="{gold}" stroke-width="7"/>'
    o += '<rect x="122" y="212" width="316" height="226" rx="10" fill="none" stroke="#e8b25a" stroke-width="2" opacity=".75"/>'
    o += '<text x="280" y="368" text-anchor="middle" font-family="Fraunces" font-weight="700" font-size="140" fill="#3a1c12">36</text>'
    o += '<path d="M180 400 H250 M310 400 H380" stroke="#e8b25a" stroke-width="3"/>' + heart(280, 398, 0.34, "#e8b25a") + '</g></g>'
    flame = c.radial([(0, "#fff3c4", 1), (0.5, "#ffb347", 1), (1, "#ff7a2a", 0)], "50%", "60%", "50%")
    o += f'<g {sh}><rect x="500" y="340" width="70" height="220" rx="10" fill="#f6ead6"/><rect x="500" y="340" width="22" height="220" rx="8" fill="#fffaf0" opacity=".6"/>'
    o += '<path d="M500 352 q35 16 70 0" fill="none" stroke="#e3d2b6" stroke-width="6"/><rect x="533" y="314" width="4" height="30" fill="#3a1c12"/>'
    o += f'<path d="M535 228 q-36 52 0 94 36 -42 0 -94z" fill="{flame}"/><path d="M535 270 q-12 22 0 44 12 -22 0 -44z" fill="#fff8de"/>'
    o += '<ellipse cx="535" cy="566" rx="80" ry="12" fill="#3a1a0c"/></g>'
    o += dots([(620, 140, 2.5), (430, 140, 2), (660, 300, 2)], "#ffd28a", 0.9)
    return o


def deepquestions(c):
    o = c.bg("#22346e", "#14204a", "#070c1e", ly=30)
    o += c.glow(360, 300, 320, "#9fb8ff", 0.22)
    import random
    rnd = random.Random(7)
    o += "".join(f'<circle cx="{rnd.randint(10, 710)}" cy="{rnd.randint(10, 520)}" r="{rnd.choice([1.5, 2, 2.5, 3])}" fill="#eef2ff" opacity="{rnd.uniform(.4, .95):.2f}"/>' for _ in range(90))
    # a question mark drawn as a constellation
    pts = [(290, 210), (330, 168), (392, 160), (438, 196), (440, 250), (400, 292), (366, 320), (360, 372)]
    o += '<path d="M' + " L".join(f"{x} {y}" for x, y in pts) + '" stroke="#9fb8ff" stroke-width="3" fill="none" opacity=".7"/>'
    n = c.neon(5)
    for x, y in pts:
        o += f'<circle cx="{x}" cy="{y}" r="9" fill="#eef2ff" {n}/>'
    o += f'<circle cx="360" cy="430" r="13" fill="#ffd7a0" {n}/>'
    # crescent moon
    o += f'<circle cx="580" cy="120" r="46" fill="#ffd7a0" {c.neon(8)}/><circle cx="600" cy="104" r="42" fill="#14204a"/>'
    # two figures on a hill looking up
    o += '<path d="M0 600 C180 520 520 520 720 600 V720 H0Z" fill="#0a1330"/>'
    o += '<g fill="#050916"><circle cx="318" cy="504" r="20"/><path d="M290 560 C292 530 304 520 318 520 C332 520 344 530 346 560Z"/>'
    o += '<circle cx="400" cy="500" r="20"/><path d="M372 560 C374 528 386 516 400 516 C414 516 426 528 428 560Z"/></g>'
    o += '<path d="M260 562 C320 552 400 552 460 562" stroke="#050916" stroke-width="14"/>'
    o += sparkle(150, 150, 14, "#ffd7a0") + sparkle(620, 360, 10, "#eef2ff")
    return o


def firstdate(c):
    o = c.bg("#6a4430", "#4d3020", "#24150d", ly=30)
    o += c.glow(360, 300, 300, "#ffd0b0", 0.35)
    # café table
    o += '<ellipse cx="360" cy="540" rx="320" ry="90" fill="#9fd6b8"/><ellipse cx="360" cy="528" rx="320" ry="90" fill="#c8ebd8"/>'
    o += '<g stroke="#9fd6b8" stroke-width="4" opacity=".7">' + "".join(f'<path d="M{x} 450 L{x - 60 + (x - 360) * 0.4} 610"/>' for x in range(120, 640, 60)) + '</g>'
    sh = c.shadow(14, 12, 0.4)
    def cup(x, body, rim):
        return (f'<g {sh}><ellipse cx="{x}" cy="510" rx="96" ry="22" fill="#fffaf4"/><path d="M{x - 66} 400 H{x + 66} L{x + 54} 494 C{x + 50} 506 {x + 40} 510 {x + 30} 510 H{x - 30} C{x - 40} 510 {x - 50} 506 {x - 54} 494Z" fill="{body}"/>'
                f'<path d="M{x + 62} 420 C{x + 110} 420 {x + 110} 476 {x + 56} 474" fill="none" stroke="{body}" stroke-width="14"/>'
                f'<ellipse cx="{x}" cy="400" rx="66" ry="16" fill="{rim}"/><ellipse cx="{x}" cy="402" rx="54" ry="11" fill="#8a5232"/></g>')
    o += cup(230, "#e8846a", "#fbd2c4") + cup(490, "#fffaf4", "#f2ebe0")
    # steam that meets into a heart
    o += '<path d="M220 380 C190 330 250 300 220 250 C200 214 260 180 330 200" stroke="#fffaf4" stroke-width="10" fill="none" stroke-linecap="round" opacity=".85"/>'
    o += '<path d="M500 380 C530 330 470 300 500 250 C520 214 460 180 390 200" stroke="#fffaf4" stroke-width="10" fill="none" stroke-linecap="round" opacity=".85"/>'
    o += c.glow(360, 200, 90, "#ffd0b0", 0.6) + heart(360, 196, 1.15, "#e8846a")
    # little vase with a flower between
    o += f'<g {sh}><rect x="342" y="420" width="36" height="80" rx="12" fill="#9fd6b8" opacity=".9"/></g><path d="M360 420 V346" stroke="#3f8a5c" stroke-width="5"/>'
    o += "".join(f'<circle cx="{360 + 13 * math.cos(a)}" cy="{338 + 13 * math.sin(a)}" r="10" fill="#ffd3df"/>' for a in [i * 2 * math.pi / 5 for i in range(5)]) + '<circle cx="360" cy="338" r="8" fill="#ffc86b"/>'
    o += sparkle(110, 130, 13, "#ffe0c8") + sparkle(620, 120, 10, "#ffe0c8")
    return o


def datenight(c):
    o = c.bg("#5a1e34", "#3e1424", "#18060d", ly=30)
    # string lights
    o += '<path d="M-20 90 Q180 170 360 110 T740 100" stroke="#2a0d18" stroke-width="3" fill="none"/>'
    n = c.neon(6)
    for i in range(11):
        t = i / 10
        x = -20 + 760 * t
        y = 90 + 60 * math.sin(math.pi * t * 2) * (1 if t < 0.5 else 0.6) + 10
        o += f'<circle cx="{x:.0f}" cy="{y:.0f}" r="9" fill="#ffd98a" {n}/>'
    o += c.glow(360, 380, 260, "#ffb070", 0.35)
    # table with cloth
    o += '<path d="M60 470 H660 L720 720 H0Z" fill="#7a1e36"/><path d="M60 470 H660 L668 490 H52Z" fill="#a8304e"/>'
    sh = c.shadow(12, 10, 0.45)
    for x in (210, 510):
        o += f'<g {sh}><ellipse cx="{x}" cy="560" rx="120" ry="36" fill="#fff4ef"/><ellipse cx="{x}" cy="556" rx="84" ry="24" fill="#f1ddd5"/></g>'
        o += heart(x, 552, 0.48, "#ff7f9e")
    # candle in a holder + a rose in a bud vase
    flame = c.radial([(0, "#fff3c4", 1), (0.5, "#ffb347", 1), (1, "#ff7a2a", 0)], "50%", "60%", "50%")
    o += f'<g {sh}><rect x="342" y="380" width="36" height="120" rx="8" fill="#fff4ef"/><ellipse cx="360" cy="506" rx="54" ry="14" fill="#d9a35b"/></g>'
    o += f'<path d="M360 300 q-26 40 0 74 26 -34 0 -74z" fill="{flame}"/><path d="M360 336 q-8 16 0 32 8 -16 0 -32z" fill="#fff8de"/>'
    o += f'<g {sh}><path d="M440 420 C440 400 470 400 470 420 V500 H440Z" fill="#ffb3c8" opacity=".55"/></g><path d="M455 420 C452 380 460 352 455 330" stroke="#3f7a4c" stroke-width="5" fill="none"/>'
    o += '<circle cx="455" cy="320" r="20" fill="#d9304e"/><path d="M445 316 q10 -10 20 0 q-10 8 -20 0" fill="#ff6f8e"/>'
    o += '<path d="M452 372 q-18 -10 -22 6 q14 6 22 -6z" fill="#3f7a4c"/>'
    o += sparkle(620, 300, 12, "#ffd98a") + sparkle(100, 320, 10, "#ffd98a", 0.8)
    return o


def flirty(c):
    o = c.bg("#8a1a34", "#5a1024", "#22050e", ly=32)
    o += c.glow(360, 320, 300, "#ff6d8a", 0.38)
    sh = c.shadow(18, 16, 0.5)
    sat = c.linear([(0, "#ff7f96", 1), (1, "#d6284e", 1)], 0, 0, 1, 1)
    # big speech bubble with a winking smile
    o += f'<g {sh}><path d="M150 140 H570 C610 140 630 160 630 200 V390 C630 430 610 450 570 450 H330 L250 530 L262 450 H150 C110 450 90 430 90 390 V200 C90 160 110 140 150 140Z" fill="{sat}"/></g>'
    o += '<path d="M140 170 H420" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".35"/>'
    o += '<circle cx="290" cy="270" r="22" fill="#fff2f3"/><path d="M410 272 q26 -24 52 0" stroke="#fff2f3" stroke-width="16" fill="none" stroke-linecap="round"/>'
    o += '<path d="M290 350 Q360 410 440 350" stroke="#fff2f3" stroke-width="16" fill="none" stroke-linecap="round"/>'
    o += '<circle cx="232" cy="334" r="18" fill="#ffc3a0" opacity=".6"/><circle cx="500" cy="334" r="18" fill="#ffc3a0" opacity=".6"/>'
    # a lipstick kiss print, bottom right
    o += f'<g transform="translate(540 580) rotate(-12)" {c.shadow(8, 6, 0.4)}><path d="M-80 -6 C-60 -40 -20 -36 0 -18 C20 -36 60 -40 80 -6 C50 4 30 0 0 4 C-30 0 -50 4 -80 -6Z" fill="#ff4d6d"/>'
    o += '<path d="M-80 2 C-50 14 -20 10 0 10 C20 10 50 14 80 2 C60 46 20 54 0 54 C-20 54 -60 46 -80 2Z" fill="#e8334f"/>'
    o += '<path d="M-60 -14 q20 -14 40 -2 M20 -16 q20 -10 36 2 M-50 22 q50 16 100 0" stroke="#ffc3a0" stroke-width="3" fill="none" opacity=".6"/></g>'
    o += heart(130, 590, 0.6, "#ff4d6d") + heart(620, 110, 0.42, "#ffc3a0") + sparkle(90, 110, 14, "#ffc3a0") + sparkle(660, 400, 11, "#fff2f3", 0.8)
    return o


def longdistance(c):
    o = c.bg("#24508a", "#163358", "#081428", ly=26)
    o += c.glow(360, 250, 320, "#8fd0ff", 0.25)
    import random
    rnd = random.Random(3)
    o += "".join(f'<circle cx="{rnd.randint(10, 710)}" cy="{rnd.randint(10, 360)}" r="{rnd.choice([1.5, 2, 2.5])}" fill="#eef7ff" opacity="{rnd.uniform(.4, .9):.2f}"/>' for _ in range(60))
    # the globe's curve
    globe = c.linear([(0, "#2f6aa8", 1), (1, "#10284a", 1)])
    o += f'<circle cx="360" cy="1060" r="660" fill="{globe}"/>'
    o += '<path d="M120 520 c40 -20 80 -10 100 10 c20 -16 60 -20 80 0 M460 500 c30 -20 70 -16 90 0 c20 -10 50 -8 60 6" stroke="#4f8fcf" stroke-width="14" fill="none" stroke-linecap="round" opacity=".6"/>'
    sh = c.shadow(10, 10, 0.5)
    n = c.neon(8)
    # two little houses far apart, windows lit
    def house(x, rot, win):
        return (f'<g {sh} transform="rotate({rot} {x} 470)"><rect x="{x - 50}" y="440" width="100" height="80" rx="6" fill="#eef7ff"/>'
                f'<path d="M{x - 62} 446 L{x} 392 L{x + 62} 446Z" fill="#ffb3c8"/>'
                f'<rect x="{x - 20}" y="462" width="40" height="34" rx="4" fill="{win}" {n}/></g>')
    o += house(150, -16, "#ffd98a") + house(570, 16, "#ffd98a")
    # paper plane on a dotted heart path
    o += '<path d="M168 380 C200 200 300 150 360 230 C420 150 520 200 552 380" stroke="#eef7ff" stroke-width="6" fill="none" stroke-dasharray="3 18" stroke-linecap="round" opacity=".85"/>'
    o += f'<g transform="translate(360 226) rotate(-12)" {c.shadow(10, 8, 0.4)}><path d="M-60 0 L60 -36 L10 40 Z" fill="#fff"/><path d="M60 -36 L-6 14 L10 40Z" fill="#cfe4f8"/><path d="M60 -36 L-6 14 L-20 6Z" fill="#e6f1fc"/></g>'
    o += heart(360, 128, 0.7, "#ffb3c8", n)
    o += f'<circle cx="610" cy="110" r="34" fill="#fff4d8" {c.neon(10)}/>'
    return o


def memories(c):
    o = c.bg("#5e4632", "#463426", "#1f1710", ly=28)
    o += c.glow(360, 280, 300, "#ffe0b0", 0.35)
    # a line with pegs
    o += '<path d="M-10 150 Q360 260 730 150" stroke="#e8d4b4" stroke-width="4" fill="none"/>'
    sh = c.shadow(16, 14, 0.45)
    def pol(x, y, rot, sky, art):
        return (f'<g {sh} transform="rotate({rot} {x} {y})"><rect x="{x - 96}" y="{y}" width="192" height="226" rx="6" fill="#fffaf0"/>'
                f'<rect x="{x - 82}" y="{y + 14}" width="164" height="160" rx="3" fill="{sky}"/>{art}'
                f'<rect x="{x - 8}" y="{y - 26}" width="16" height="44" rx="3" fill="#c98a5a"/></g>')
    sea = ('<circle cx="140" cy="236" r="20" fill="#ffd36b"/><path d="M60 280 C100 268 160 268 200 280 V312 H60Z" fill="#6aa8d8"/>'
           '<path d="M60 300 C100 292 160 292 200 300 V324 H60Z" fill="#f2dcb0"/>')
    hills = ('<path d="M278 340 L330 270 L360 304 L400 252 L442 340Z" fill="#8fb87a"/><circle cx="410" cy="234" r="14" fill="#fff"/>')
    city = ('<rect x="516" y="262" width="26" height="70" fill="#a8c4d8"/><rect x="546" y="236" width="30" height="96" fill="#8aa8c4"/>'
            '<rect x="580" y="272" width="28" height="60" fill="#a8c4d8"/><circle cx="600" cy="236" r="12" fill="#ffd36b"/>')
    o += pol(130, 186, -8, "#ffe8c8", sea) + pol(360, 216, 3, "#e8f2dc", hills) + pol(590, 186, 8, "#dfe8f2", city)
    # open album at the bottom
    o += f'<g {sh}><path d="M80 560 C200 530 300 540 360 570 C420 540 520 530 640 560 V690 C520 662 420 672 360 700 C300 672 200 662 80 690Z" fill="#c98a5a"/>'
    o += '<path d="M96 566 C210 540 300 548 352 574 V690 C300 666 210 660 96 680Z" fill="#fffaf0"/><path d="M368 574 C420 548 510 540 624 566 V680 C510 660 420 666 368 690Z" fill="#f6eedf"/></g>'
    o += '<rect x="140" y="590" width="80" height="66" rx="3" fill="#a8c4d8" transform="rotate(-4 180 620)"/>' + heart(520, 626, 0.6, "#e2465b")
    o += sparkle(110, 90, 12, "#fff6e0") + sparkle(620, 90, 10, "#fff6e0", 0.8)
    return o


def lovetester(c):
    o = c.bg("#7a1636", "#2c0614", "#16030b", ly=35)
    o += '<g opacity=".25" stroke="#ff2d5f" stroke-width="2"><path d="M0 600h720M0 640h720M0 680h720"/><path d="M360 560L80 720M360 560L640 720M360 560v160"/></g>'
    n = c.neon(6)
    o += f'<rect x="220" y="90" width="280" height="470" rx="40" fill="#1a040c" stroke="#ff2d5f" stroke-width="5" {n}/>'
    o += f'<path d="M360 150c-20-30-70-20-70 20 0 40 70 76 70 76s70-36 70-76c0-40-50-50-70-20z" fill="none" stroke="#ff6b8e" stroke-width="7" {n}/>'
    fill = c.linear([(0, "#ff2d5f", 1), (0.5, "#c86bff", 1), (1, "#6fd3ff", 1)])
    o += '<rect x="330" y="270" width="60" height="230" rx="30" fill="#2a0612" stroke="#ff6b8e" stroke-width="4"/>'
    o += f'<rect x="340" y="320" width="40" height="170" rx="20" fill="{fill}" {n}/>'
    o += '<g fill="#ff6b8e">' + "".join(f'<rect x="{298}" y="{y}" width="20" height="5" rx="2"/>' for y in range(290, 500, 30)) + '</g>'
    o += f'<g {n}><circle cx="170" cy="600" r="62" fill="#ff2d5f"/><circle cx="170" cy="590" r="46" fill="#ff6b8e"/><circle cx="550" cy="600" r="62" fill="#3aa8ff"/><circle cx="550" cy="590" r="46" fill="#6fd3ff"/></g>'
    o += dots([(120, 140, 3), (600, 120, 3), (640, 330, 2), (90, 360, 2)], "#fff", 0.8)
    return o


def twotruths(c):
    o = c.bg("#3a4064", "#151827", "#0d0f1a", ly=30)
    o += c.glow(360, 260, 300, "#ffb547", 0.25)
    sh = c.shadow(16, 14, 0.5)
    def case(x, rot, mark):
        return (f'<g {sh} transform="rotate({rot} {x} 330)"><rect x="{x - 100}" y="180" width="200" height="270" rx="8" fill="#f3ead7"/>'
                + "".join(f'<path d="M{x - 74} {y} h{148 if y % 3 else 110}" stroke="#b9ad92" stroke-width="7" stroke-linecap="round"/>' for y in (224, 254, 284, 314))
                + f'{mark}</g>')
    tick = lambda x: f'<circle cx="{x}" cy="392" r="34" fill="none" stroke="#2fb37a" stroke-width="7"/><path d="M{x - 16} 392 l11 13 24 -28" stroke="#2fb37a" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
    o += case(170, -9, tick(170)) + case(550, 9, tick(550))
    o += case(360, 0, '<g transform="rotate(-14 360 360)"><rect x="276" y="320" width="168" height="76" rx="8" fill="none" stroke="#e2433b" stroke-width="8"/><path d="M318 338 l84 40 M402 338 l-84 40" stroke="#e2433b" stroke-width="9" stroke-linecap="round"/></g>')
    # polygraph strip
    o += f'<g {sh}><rect x="70" y="530" width="580" height="110" rx="10" fill="#f3ead7"/></g>'
    o += '<g stroke="#d9cbb0" stroke-width="2">' + "".join(f'<path d="M70 {y}H650"/>' for y in (556, 584, 612)) + '</g>'
    pts, x = [], 90
    import random
    rnd = random.Random(5)
    while x < 630:
        amp = 34 if 330 < x < 420 else 8
        pts.append(f"{x} {585 + rnd.uniform(-amp, amp):.0f}")
        x += 8
    o += f'<path d="M{" L".join(pts)}" stroke="#e2433b" stroke-width="4" fill="none" stroke-linejoin="round"/>'
    o += sparkle(110, 110, 12, "#ffb547") + sparkle(620, 120, 10, "#ffb547", 0.8)
    return o


def minddial(c):
    o = c.bg("#3a3060", "#2a1f3f", "#3d2440", ly=30)
    o += c.glow(360, 380, 300, "#ff9a5c", 0.25)
    sh = c.shadow(18, 16, 0.5)
    cx, cy, r = 360, 470, 250
    o += f'<g {sh}><path d="M{cx - r - 30} {cy} A{r + 30} {r + 30} 0 0 1 {cx + r + 30} {cy} Z" fill="#fff4ea"/></g>'
    segs = ["#7ac0ff", "#9fb6ff", "#c8a8ff", "#ffb0c8", "#ffb07a", "#ff9a5c"]
    for i, col in enumerate(segs):
        a0 = math.pi + i * math.pi / 6
        a1 = a0 + math.pi / 6
        p = lambda a, rr: f"{cx + rr * math.cos(a):.1f} {cy + rr * math.sin(a):.1f}"
        o += f'<path d="M{p(a0, r)} A{r} {r} 0 0 1 {p(a1, r)} L{p(a1, 110)} A110 110 0 0 0 {p(a0, 110)}Z" fill="{col}"/>'
    # the target band
    a0, a1 = math.pi + 3.6 * math.pi / 6, math.pi + 4.3 * math.pi / 6
    p = lambda a, rr: f"{cx + rr * math.cos(a):.1f} {cy + rr * math.sin(a):.1f}"
    o += f'<path d="M{p(a0, r + 14)} A{r + 14} {r + 14} 0 0 1 {p(a1, r + 14)} L{p(a1, 100)} A100 100 0 0 0 {p(a0, 100)}Z" fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="14 10"/>'
    # two needles: the guesser (blue) almost on the hidden target (orange)
    for ang, col in ((math.pi + 3.85 * math.pi / 6, "#ff9a5c"), (math.pi + 4.05 * math.pi / 6, "#7ac0ff")):
        o += f'<path d="M{cx} {cy} L{cx + (r - 26) * math.cos(ang):.0f} {cy + (r - 26) * math.sin(ang):.0f}" stroke="{col}" stroke-width="12" stroke-linecap="round" {c.shadow(4, 3, 0.4)}/>'
    o += f'<circle cx="{cx}" cy="{cy}" r="34" fill="#1b2240" stroke="#fff4ea" stroke-width="6"/>'
    o += '<path d="M0 470 H720 V720 H0Z" fill="#241a38"/>'
    o += f'<path d="M{cx - r - 30} {cy} H{cx + r + 30}" stroke="#fff4ea" stroke-width="6"/>'
    o += sparkle(110, 140, 14, "#ffcfa8") + sparkle(620, 150, 11, "#cfe4ff") + dots([(600, 600, 3), (130, 610, 2.5)], "#fff4ea", 0.6)
    return o


def fortune(c):
    o = c.bg("#fbeedd", "#e9d1b2", "#c8a47c", ly=30)
    o += c.glow(360, 330, 300, "#fff", 0.45)
    sh = c.shadow(20, 18, 0.32, "#5a3a20")
    cols = [("#ff9fb8", "#e2708e"), ("#ffd36b", "#e0aa3a"), ("#7fd6c8", "#4fae9e"), ("#b9a3f0", "#8a72c8")]
    # paper fortune teller seen from above: four pointed flaps meeting at the middle
    o += f'<g {sh}>'
    cx, cy = 360, 360
    flaps = [(-1, -1), (1, -1), (1, 1), (-1, 1)]
    for (sx, sy), (light, dark) in zip(flaps, cols):
        tip = (cx + sx * 220, cy + sy * 220)
        a = (cx + sx * 220, cy)
        b = (cx, cy + sy * 220)
        o += f'<path d="M{cx} {cy} L{a[0]} {a[1]} L{tip[0]} {tip[1]}Z" fill="{light}"/><path d="M{cx} {cy} L{b[0]} {b[1]} L{tip[0]} {tip[1]}Z" fill="{dark}"/>'
    o += '</g>'
    o += f'<path d="M{cx} {cy - 220} V{cy + 220} M{cx - 220} {cy} H{cx + 220}" stroke="#fffaf2" stroke-width="3" opacity=".7"/>'
    # small shapes on the flaps (no words)
    o += heart(250, 300, 0.5, "#fffaf2") + star5(470, 250, 26, "#fffaf2") + f'<circle cx="470" cy="470" r="22" fill="#fffaf2"/>' + '<path d="M228 452 l26 26 l26 -26 l-26 -26z" fill="#fffaf2"/>'
    o += sparkle(110, 120, 14, "#e2465b", 0.8) + sparkle(620, 120, 12, "#c9a07a") + sparkle(630, 600, 10, "#e2465b", 0.7)
    return o


def coupleshow(c):
    o = c.bg("#4a1c66", "#1a0a26", "#0f0618", ly=26)
    # spotlights
    o += f'<path d="M140 0 L60 720 H300Z" fill="#ffcf5a" opacity=".08"/><path d="M580 0 L420 720 H660Z" fill="#ff4f86" opacity=".08"/>'
    n = c.neon(5)
    sh = c.shadow(16, 14, 0.5)
    # marquee sign with bulbs
    o += f'<g {sh}><rect x="160" y="90" width="400" height="160" rx="22" fill="#c8243e"/></g><rect x="176" y="106" width="368" height="128" rx="14" fill="#2a0f3a"/>'
    for i in range(14):
        o += f'<circle cx="{180 + i * 27.7:.0f}" cy="98" r="7" fill="#ffcf5a" {n}/><circle cx="{180 + i * 27.7:.0f}" cy="242" r="7" fill="#ffcf5a" {n}/>'
    o += f'<g {n}>' + heart(360, 166, 1.0, "#ff4f86") + '</g>'
    # two podiums with buzzers and score flaps
    def podium(x, col, deep, score):
        return (f'<g {sh}><path d="M{x - 110} 470 H{x + 110} L{x + 96} 650 H{x - 96}Z" fill="{col}"/><rect x="{x - 120}" y="452" width="240" height="30" rx="8" fill="{deep}"/></g>'
                f'<ellipse cx="{x}" cy="452" rx="44" ry="14" fill="#2a0f3a"/><path d="M{x - 34} 452 C{x - 34} 418 {x + 34} 418 {x + 34} 452Z" fill="#ffcf5a" {n}/>'
                + "".join(f'<rect x="{x - 66 + i * 46}" y="520" width="40" height="56" rx="6" fill="#1a0a26"/><text x="{x - 46 + i * 46}" y="562" text-anchor="middle" font-family="Grotesk" font-weight="700" font-size="40" fill="#fff7e6">{d}</text>' for i, d in enumerate(score)))
    o += podium(190, "#ff4f86", "#c22a62", "060") + podium(530, "#5a8aff", "#3a62d0", "040")
    o += '<rect x="0" y="650" width="720" height="70" fill="#0f0618"/>'
    o += sparkle(90, 320, 12, "#ffcf5a") + sparkle(640, 320, 12, "#ff4f86") + sparkle(360, 330, 16, "#fff7e6")
    return o


def mash(c):
    o = c.bg("#f7f2e6", "#efe8d6", "#d8ccb0", ly=30)
    sh = c.shadow(18, 16, 0.25, "#4a3a20")
    # notebook page, tilted
    o += f'<g {sh} transform="rotate(-6 340 380)"><rect x="110" y="110" width="460" height="560" rx="6" fill="#fffdf7"/>'
    o += '<g stroke="#a8c8e8" stroke-width="2">' + "".join(f'<path d="M110 {y}H570"/>' for y in range(200, 670, 40)) + '</g><path d="M168 110 V670" stroke="#f2a0a8" stroke-width="3"/>'
    o += "".join(f'<circle cx="136" cy="{y}" r="11" fill="#efe8d6"/>' for y in (190, 390, 590))
    # M A S H boxes
    for i, ch in enumerate("MASH"):
        x = 200 + i * 84
        o += f'<rect x="{x}" y="136" width="66" height="60" rx="6" fill="none" stroke="#2b2f4a" stroke-width="5"/><text x="{x + 33}" y="186" text-anchor="middle" font-family="Lilita" font-size="52" fill="#e2465b">{ch}</text>'
    # scribbled lines with red rings and a struck line
    for k, y in enumerate((260, 340, 420, 500)):
        o += f'<path d="M200 {y} q30 -16 60 0 t60 0 t60 0" fill="none" stroke="#2b2f4a" stroke-width="5" stroke-linecap="round"/>'
        if k in (0, 2):
            o += f'<ellipse cx="260" cy="{y - 2}" rx="78" ry="26" fill="none" stroke="#e2465b" stroke-width="5" transform="rotate(-4 260 {y})"/>'
        if k == 1:
            o += f'<path d="M190 {y - 4} H390" stroke="#e2465b" stroke-width="6" stroke-linecap="round"/>'
    # the blue spiral
    sp = []
    for t in range(0, 360 * 4, 12):
        a = math.radians(t)
        rr = 6 + t / 360 * 18
        sp.append(f"{470 + rr * math.cos(a):.0f} {420 + rr * math.sin(a):.0f}")
    o += f'<path d="M{" L".join(sp)}" stroke="#3b6fd8" stroke-width="6" fill="none" stroke-linecap="round"/></g>'
    # pencil
    o += f'<g {c.shadow(10, 8, 0.25, "#4a3a20")} transform="rotate(38 560 600)"><rect x="530" y="430" width="44" height="220" rx="6" fill="#ffd36b"/><rect x="530" y="430" width="44" height="30" rx="6" fill="#e2465b"/>'
    o += '<rect x="530" y="458" width="44" height="12" fill="#c9c2b0"/><path d="M530 650 L552 700 L574 650Z" fill="#f2d2a8"/><path d="M546 686 L552 700 L558 686Z" fill="#2b2f4a"/></g>'
    return o


def heartstring(c):
    o = c.bg("#4a2a5e", "#2c1d55", "#1a1440", ly=60)
    o += c.glow(360, 520, 340, "#ffb36b", 0.3)
    import random
    rnd = random.Random(9)
    o += "".join(f'<circle cx="{rnd.randint(10, 710)}" cy="{rnd.randint(10, 330)}" r="{rnd.choice([1.5, 2, 2.5])}" fill="#fff1e6" opacity="{rnd.uniform(.4, .9):.2f}"/>' for _ in range(50))
    o += '<circle cx="600" cy="110" r="40" fill="#fff1e6" opacity=".9"/>'
    # rooftops
    o += '<path d="M0 560 L60 520 L120 560 V720 H0Z M110 600 H260 V720 H110Z M240 540 L320 490 L400 540 V720 H240Z M390 590 H520 V720 H390Z M500 520 L590 470 L680 520 V720 H500Z M670 580 H720 V720 H670Z" fill="#140e30"/>'
    o += "".join(f'<rect x="{x}" y="{y}" width="18" height="24" rx="3" fill="#ffd98a" opacity=".75"/>' for x, y in ((150, 630), (300, 580), (560, 570), (440, 640)))
    n = c.neon(10)
    # the string between the two lanterns, with a heart in the middle
    o += f'<path d="M232 360 C300 450 420 450 488 340" stroke="#ffe8c8" stroke-width="6" fill="none" stroke-linecap="round" {n}/>'
    o += heart(360, 432, 0.5, "#ffb36b", n)
    def lantern(x, y, light, deep):
        g = c.radial([(0, "#fff", 0.9), (0.5, light, 1), (1, deep, 1)], "45%", "40%", "60%")
        return (c.glow(x, y, 120, light, 0.55) + f'<g {c.shadow(10, 10, 0.4)}><rect x="{x - 18}" y="{y - 92}" width="36" height="16" rx="5" fill="#3a2a1a"/>'
                f'<ellipse cx="{x}" cy="{y}" rx="70" ry="84" fill="{g}"/>'
                + "".join(f'<path d="M{x} {y - 84} C{x + k} {y - 40} {x + k} {y + 40} {x} {y + 84}" stroke="{deep}" stroke-width="3" fill="none" opacity=".45"/>' for k in (-60, -30, 0, 30, 60))
                + f'<rect x="{x - 18}" y="{y + 78}" width="36" height="14" rx="5" fill="#3a2a1a"/>'
                f'<circle cx="{x - 18}" cy="{y - 10}" r="7" fill="#2a1a24"/><circle cx="{x + 18}" cy="{y - 10}" r="7" fill="#2a1a24"/><path d="M{x - 12} {y + 14} Q{x} {y + 26} {x + 12} {y + 14}" stroke="#2a1a24" stroke-width="5" fill="none" stroke-linecap="round"/></g>')
    o += lantern(210, 300, "#ff8fb0", "#c8487a") + lantern(510, 280, "#6faeff", "#3a6ad0")
    return o


def seesaw(c):
    o = c.bg("#2f4f8f", "#1d3166", "#101a44", ly=20)
    import random
    rnd = random.Random(11)
    o += "".join(f'<circle cx="{rnd.randint(10, 710)}" cy="{rnd.randint(10, 300)}" r="{rnd.choice([1.5, 2, 2.5])}" fill="#f2f8ff" opacity="{rnd.uniform(.4, .9):.2f}"/>' for _ in range(50))
    o += f'<circle cx="580" cy="120" r="44" fill="#fff6dc" {c.neon(10)}/>'
    o += '<path d="M0 400 L140 300 L250 380 L380 270 L520 380 L620 320 L720 380 V460 H0Z" fill="#3a5a98"/><path d="M380 270 L350 300 L372 296 L390 310 Z M140 300 L120 318 L142 314Z" fill="#e6f0ff"/>'
    sea = c.linear([(0, "#2a5aa8", 1), (1, "#0f2650", 1)])
    o += f'<rect x="0" y="460" width="720" height="260" fill="{sea}"/>'
    o += '<g stroke="#8fc0ff" stroke-width="4" opacity=".4" fill="none">' + "".join(f'<path d="M{x} {y} q20 -10 40 0"/>' for x, y in ((60, 520), (520, 540), (300, 650), (620, 640), (140, 620))) + '</g>'
    sh = c.shadow(12, 10, 0.45)
    # ice floe
    o += f'<g {sh}><path d="M150 520 L210 488 H520 L580 520 L540 560 H190Z" fill="#e6f2ff"/><path d="M150 520 L190 560 H540 L580 520Z" fill="#b8d4f2"/></g>'
    o += f'<path d="M340 488 L360 440 L380 488Z" fill="#8fa8c8"/>'
    o += f'<g transform="rotate(-12 360 444)"><rect x="170" y="432" width="380" height="20" rx="8" fill="#ffb36b" {sh}/></g>'
    def penguin(x, y, scarf, s=1.0, rot=0):
        return (f'<g transform="translate({x} {y}) rotate({rot}) scale({s})" {sh}><ellipse cx="0" cy="0" rx="34" ry="44" fill="#1a2040"/><ellipse cx="0" cy="8" rx="24" ry="34" fill="#fff"/>'
                f'<circle cx="-9" cy="-18" r="4.5" fill="#1a2040"/><circle cx="9" cy="-18" r="4.5" fill="#1a2040"/><path d="M-7 -8 L7 -8 L0 2Z" fill="#ffb36b"/>'
                f'<path d="M-28 -2 C-20 6 20 6 28 -2 L26 8 C18 14 -18 14 -26 8Z" fill="{scarf}"/><path d="M14 6 L22 30 L10 30Z" fill="{scarf}"/>'
                f'<ellipse cx="-12" cy="44" rx="11" ry="5" fill="#ffb36b"/><ellipse cx="12" cy="44" rx="11" ry="5" fill="#ffb36b"/></g>')
    o += penguin(220, 410, "#ff7aa2", 1.0, -10)
    o += penguin(520, 230, "#4fb0ff", 1.0, 20)
    o += '<path d="M490 300 C470 330 480 370 500 380" stroke="#f2f8ff" stroke-width="5" fill="none" stroke-dasharray="2 12" stroke-linecap="round" opacity=".8"/>'
    o += star5(470, 180, 18, "#ffd36b") + sparkle(120, 200, 12, "#f2f8ff")
    return o


def duet(c):
    o = c.bg("#3a1a64", "#241040", "#170b2a", ly=20)
    # spotlights
    o += '<path d="M230 0 L120 720 H360Z" fill="#ffd36b" opacity=".07"/><path d="M490 0 L360 720 H600Z" fill="#4fb0ff" opacity=".07"/>'
    n = c.neon(6)
    sh = c.shadow(10, 10, 0.5)
    # two highways in perspective, mirrored
    def lane(x0, col, deep):
        top, bot = 150, 690
        o2 = f'<path d="M{x0 - 60} {top} H{x0 + 60} L{x0 + 150} {bot} H{x0 - 150}Z" fill="#1a0d33" stroke="{col}" stroke-width="4" {n}/>'
        o2 += f'<path d="M{x0 - 20} {top} L{x0 - 50} {bot} M{x0 + 20} {top} L{x0 + 50} {bot}" stroke="{col}" stroke-width="2" opacity=".35"/>'
        o2 += f'<path d="M{x0 - 140} 610 H{x0 + 140}" stroke="#fbeefe" stroke-width="5" {n}/>'
        return o2
    o += lane(220, "#ff7aa2", "#c8487a") + lane(500, "#4fb0ff", "#3a6ad0")
    def tile(cx, cy, w, h, col, deep):
        return f'<g {sh}><rect x="{cx - w / 2}" y="{cy - h / 2 + 6}" width="{w}" height="{h}" rx="6" fill="{deep}"/><rect x="{cx - w / 2}" y="{cy - h / 2}" width="{w}" height="{h}" rx="6" fill="{col}"/></g>'
    o += tile(190, 260, 40, 16, "#ff7aa2", "#a83a6a") + tile(250, 400, 58, 22, "#ff7aa2", "#a83a6a") + tile(176, 520, 74, 28, "#ff7aa2", "#a83a6a")
    o += tile(530, 300, 46, 18, "#4fb0ff", "#2a5ab0") + tile(470, 470, 66, 26, "#4fb0ff", "#2a5ab0")
    # the gold duet tiles, tied across the middle
    o += f'<path d="M262 590 H458" stroke="#ffd36b" stroke-width="8" {n}/>' + tile(240, 590, 90, 32, "#ffd36b", "#c8962a") + tile(480, 590, 90, 32, "#ffd36b", "#c8962a")
    # pads
    o += "".join(f'<rect x="{x - 40}" y="650" width="80" height="30" rx="8" fill="#241040" stroke="{col}" stroke-width="4"/>' for x, col in ((130, "#ff7aa2"), (220, "#ff7aa2"), (310, "#ff7aa2"), (410, "#4fb0ff"), (500, "#4fb0ff"), (590, "#4fb0ff")))
    # notes floating
    note = lambda x, y, col: f'<g fill="{col}" {n}><ellipse cx="{x}" cy="{y}" rx="14" ry="10" transform="rotate(-20 {x} {y})"/><rect x="{x + 10}" y="{y - 54}" width="6" height="54"/><path d="M{x + 16} {y - 54} q24 8 20 30 q-6 -16 -20 -14z"/></g>'
    o += note(90, 200, "#ff7aa2") + note(630, 180, "#4fb0ff") + note(360, 110, "#ffd36b")
    return o


def drawtogether(c):
    o = c.bg("#3a5a78", "#2b4560", "#16263a", ly=30)
    o += c.glow(360, 340, 300, "#ffe0ea", 0.25)
    sh = c.shadow(18, 16, 0.45)
    # paper on an easel board
    o += f'<g {sh}><rect x="120" y="120" width="480" height="470" rx="12" fill="#fffbf4"/></g>'
    # the heart painted in two halves with brush texture
    left = "M360 250 C330 190 200 190 200 300 C200 390 300 450 360 510Z"
    right = "M360 250 C390 190 520 190 520 300 C520 390 420 450 360 510Z"
    o += f'<path d="{left}" fill="#ff9ec0"/><path d="{right}" fill="#ffe08a"/>'
    o += '<g stroke="#fff" stroke-width="5" opacity=".35" fill="none" stroke-linecap="round"><path d="M230 290 C240 250 280 232 320 240"/><path d="M400 240 C440 232 480 250 492 290"/><path d="M240 340 C260 380 300 420 340 450"/></g>'
    o += '<g stroke="#ff7aa8" stroke-width="3" opacity=".5" fill="none"><path d="M216 320 C240 360 290 410 350 470"/></g><g stroke="#f0c050" stroke-width="3" opacity=".5" fill="none"><path d="M504 320 C480 360 430 410 370 470"/></g>'
    # two brushes meeting
    def brush(x, y, rot, tip, handle):
        return (f'<g transform="rotate({rot} {x} {y})" {c.shadow(10, 8, 0.4)}><rect x="{x - 10}" y="{y - 230}" width="20" height="170" rx="10" fill="{handle}"/>'
                f'<rect x="{x - 12}" y="{y - 66}" width="24" height="30" rx="3" fill="#cfd6de"/><path d="M{x - 12} {y - 36} C{x - 14} {y - 10} {x - 4} {y + 10} {x} {y + 14} C{x + 4} {y + 10} {x + 14} {y - 10} {x + 12} {y - 36}Z" fill="{tip}"/></g>')
    o += brush(330, 230, -32, "#ff9ec0", "#2b4560") + brush(390, 230, 32, "#ffe08a", "#1f3346")
    # paint splats and petals
    o += '<circle cx="170" cy="560" r="14" fill="#ff9ec0"/><circle cx="196" cy="548" r="7" fill="#ff9ec0"/><circle cx="560" cy="550" r="12" fill="#ffe08a"/><circle cx="540" cy="566" r="6" fill="#ffe08a"/>'
    o += sparkle(90, 110, 13, "#ffe08a") + sparkle(640, 120, 11, "#ff9ec0") + sparkle(640, 640, 10, "#fffbf4", 0.8)
    return o


SCENES = {f.__name__: f for f in [compatibility, thisorthat, wouldyourather, twentyone, knowme, hottakes, neverhaveiever, redgreen,
                                    lovelanguage, mostlikely, truthordare, fallinlove, deepquestions, firstdate, datenight, flirty,
                                    longdistance, memories, lovetester, twotruths, minddial, fortune, coupleshow, mash, heartstring,
                                    seesaw, duet, drawtogether]}


def build(gid):
    c = C(gid)
    body = SCENES[gid](c)
    svg = f'<defs>{"".join(c.defs)}</defs><g transform="scale(0.5555556)">{body}</g>'
    return svg.replace("`", "").replace("${", "$ {")


def main():
    for gid in SCENES:
        js = (f"/* {gid}: drawn in its Velvet look by velvet.py (generated: edit velvet.py and run it again) */\n"
              f"(window.COUPLE_COVERS = window.COUPLE_COVERS || {{}}).{gid} = function () {{\n  return `{build(gid)}`;\n}};\n")
        (HERE / f"{gid}.js").write_text(js)
    print(len(SCENES), "covers written")


if __name__ == "__main__":
    main()
