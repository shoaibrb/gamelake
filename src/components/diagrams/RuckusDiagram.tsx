import type { RuckusDiagram, RuckusPanel } from "@/content/articles/types";
import { bodyPath, STAGES } from "@/games/stickragdoll/draw";
import { BE, BF, BH, BK, CHARS, FE, FF, FH, FK, FLOOR, Game, HEAD, HIP, NECK, NO_INPUT, STEP, WEAPON, type Fighter, type Input, type V, type WeaponKind } from "@/games/stickragdoll/engine";
import type { Locale } from "@/lib/i18n";
import KEYS from "@/games/stickragdoll/dict/keys";
import ES from "@/games/stickragdoll/dict/es";
import PT from "@/games/stickragdoll/dict/pt";
import TR from "@/games/stickragdoll/dict/tr";
import FR from "@/games/stickragdoll/dict/fr";
import DE from "@/games/stickragdoll/dict/de";
import IT from "@/games/stickragdoll/dict/it";
import PL from "@/games/stickragdoll/dict/pl";
import NL from "@/games/stickragdoll/dict/nl";
import SV from "@/games/stickragdoll/dict/sv";
import JA from "@/games/stickragdoll/dict/ja";
import KO from "@/games/stickragdoll/dict/ko";
import { Svg } from "./Diagram";

/** The game's own words (WHACK!, PARRY! …) in the page's language. */
const LISTS: Partial<Record<Locale, string[]>> = { es: ES, pt: PT, tr: TR, fr: FR, de: DE, it: IT, pl: PL, nl: NL, sv: SV, ja: JA, ko: KO };
const word = (w: string, l: Locale) => {
  const list = LISTS[l];
  if (!list) return w;
  const i = KEYS.indexOf(w);
  return i >= 0 ? list[i] : w;
};

/*
 * Ragdoll Ruckus for the guides. Every pose is played out with the game's own engine (the same moves, the
 * same ragdoll) and drawn with the game's own body shapes (`bodyPath`), recorded as SVG paths instead of
 * canvas paths, over the stage's sky. A panel is a short script: which buttons each fighter holds and for
 * how long; the picture is the moment the script ends, with optional faint after-images on the way.
 */

/** Records canvas path calls as SVG path data, so the game's `bodyPath` can draw into an <svg>. */
class SvgPath {
  d = "";
  private open = false;
  private n = (v: number) => (Math.round(v * 10) / 10).toString();
  moveTo(x: number, y: number) {
    this.d += `M${this.n(x)} ${this.n(y)}`;
    this.open = true;
  }
  lineTo(x: number, y: number) {
    if (!this.open) return this.moveTo(x, y);
    this.d += `L${this.n(x)} ${this.n(y)}`;
  }
  quadraticCurveTo(cx: number, cy: number, x: number, y: number) {
    if (!this.open) this.moveTo(cx, cy);
    this.d += `Q${this.n(cx)} ${this.n(cy)} ${this.n(x)} ${this.n(y)}`;
  }
  bezierCurveTo(c1x: number, c1y: number, c2x: number, c2y: number, x: number, y: number) {
    if (!this.open) this.moveTo(c1x, c1y);
    this.d += `C${this.n(c1x)} ${this.n(c1y)} ${this.n(c2x)} ${this.n(c2y)} ${this.n(x)} ${this.n(y)}`;
  }
  closePath() {
    this.d += "Z";
  }
  arc(x: number, y: number, r: number, a0: number, a1: number, ccw = false) {
    this.ellipse(x, y, r, r, 0, a0, a1, ccw);
  }
  ellipse(x: number, y: number, rx: number, ry: number, rot: number, a0: number, a1: number, ccw = false) {
    const TAU = Math.PI * 2;
    let sweep = ccw ? a0 - a1 : a1 - a0;
    if (sweep >= TAU - 1e-6) sweep = TAU;
    else sweep = ((sweep % TAU) + TAU) % TAU;
    const cr = Math.cos(rot), sr = Math.sin(rot);
    const pt = (a: number): [number, number] => {
      const ex = Math.cos(a) * rx, ey = Math.sin(a) * ry;
      return [x + ex * cr - ey * sr, y + ex * sr + ey * cr];
    };
    const [sx, sy] = pt(a0);
    this.lineTo(sx, sy);
    // split into pieces under 180° so every SVG arc is unambiguous
    const parts = Math.max(1, Math.ceil(sweep / Math.PI));
    const dir = ccw ? -1 : 1;
    for (let i = 1; i <= parts; i++) {
      const [ex, ey] = pt(a0 + dir * (sweep * i) / parts);
      this.d += `A${this.n(rx)} ${this.n(ry)} ${this.n((rot * 180) / Math.PI)} 0 ${ccw ? 0 : 1} ${this.n(ex)} ${this.n(ey)}`;
    }
  }
}

/** The game's body shapes for one pose, as SVG path data. */
function bodyD(f: Fighter, pts: V[]): string {
  const g = globalThis as unknown as { Path2D: unknown };
  const real = g.Path2D;
  g.Path2D = SvgPath;
  try {
    return (bodyPath(f.ch, pts, f.face, f.hair, f.hatOn, f.shrinkK) as unknown as SvgPath[]).map((p) => p.d).join("");
  } finally {
    g.Path2D = real;
  }
}

type Btn = NonNullable<RuckusPanel["steps"][number]["a"]>[number];
/** Buttons → the game's input, with forward and back turned into left/right for the way the fighter faces. */
function input(btns: Btn[] | undefined, face: 1 | -1): Input {
  const i: Input = { ...NO_INPUT };
  for (const b of btns ?? []) {
    if (b === "fwd") face === 1 ? (i.right = true) : (i.left = true);
    else if (b === "back") face === 1 ? (i.left = true) : (i.right = true);
    else if (b === "grab") i.throw = true;
    else i[b] = true;
  }
  return i;
}

type Shot = { d: string; color: string; head: V; face: number; alpha: number; extra?: "tophat" | "headband" | "flower" | "burger"; neck: V; hand: V; elbow: V; weapon?: WeaponKind; pts: V[] };

function snapshot(f: Fighter, alpha = 1): Shot {
  const pts = f.pts.map((p) => ({ x: p.x, y: p.y }));
  const b = f.ch.body;
  return {
    d: bodyD(f, pts),
    color: f.ch.color,
    head: pts[HEAD],
    neck: pts[NECK],
    hand: pts[FH],
    elbow: pts[FE],
    weapon: f.weapon?.kind,
    pts,
    face: f.face,
    alpha,
    extra: f.burger ? "burger" : b.headband ? "headband" : b.tophat && f.hatOn ? "tophat" : b.flower ? "flower" : undefined,
  };
}

function play(p: RuckusPanel): { shots: Shot[]; words: { x: number; y: number; text: string; color: string }[] } {
  const ch = (n: string) => CHARS.find((c) => c.name.toLowerCase() === n.toLowerCase()) ?? CHARS[0];
  const g = new Game(ch(p.a), ch(p.b ?? "Script"), 99);
  g.weaponsOn = false;
  for (let i = 0; i < 2000 && g.phase !== "fight"; i++) g.step(STEP, [NO_INPUT, NO_INPUT]);
  const cx = 850, gap = p.gap ?? 150;
  g.f[0].reset(cx - gap / 2, 1);
  g.f[1].reset(cx + gap / 2, -1);
  g.items = [];
  if (p.weapon) g.f[0].weapon = { kind: p.weapon, uses: 9 };
  if (p.chi) g.f[0].chi = 300;
  for (let i = 0; i < 30; i++) g.step(STEP, [NO_INPUT, NO_INPUT]);
  const ghosts: Shot[] = [];
  for (const st of p.steps) {
    const n = Math.round(st.s / STEP);
    for (let i = 0; i < n; i++) g.step(STEP, [input(st.a, g.f[0].face), input(st.b, g.f[1].face)]);
    if (st.ghost) ghosts.push(snapshot(g.f[0], 0.28));
  }
  const shots = [...ghosts];
  if (p.b !== null) shots.push(snapshot(g.f[1]));
  shots.push(snapshot(g.f[0]));
  const words = p.words
    ? g.fx
        .filter((x) => x.kind === "word" && x.text)
        .sort((a, b) => a.t - b.t)
        .slice(0, 1)
        .map((x) => ({ x: x.x, y: x.y, text: x.text!, color: x.color ?? "#fff3e2" }))
    : [];
  return { shots, words };
}

const W = 380, H = 250;

/** A held weapon, simplified: its length from the game, pointing along the forearm. */
const WCOL: Record<WeaponKind, string> = { bat: "#c98a4b", pan: "#3a3a44", nunchucks: "#7b4a2a", chicken: "#ffd84a", chair: "#9aa3ad", banana: "#ffe066", cone: "#ff7a2c", umbrella: "#e2455c", rake: "#a8763e" };
function Held({ s }: { s: Shot }) {
  if (!s.weapon) return null;
  const k = s.weapon, len = WEAPON[k].len;
  const a = Math.atan2(s.hand.y - s.elbow.y, s.hand.x - s.elbow.x);
  const ex = s.hand.x + Math.cos(a) * len, ey = s.hand.y + Math.sin(a) * len;
  const w = k === "bat" ? 8 : k === "chair" ? 6 : 5;
  return (
    <g>
      <line x1={s.hand.x} y1={s.hand.y} x2={ex} y2={ey} stroke="#07040b" strokeWidth={w + 4} strokeLinecap="round" />
      <line x1={s.hand.x} y1={s.hand.y} x2={ex} y2={ey} stroke={WCOL[k]} strokeWidth={w} strokeLinecap="round" />
      {k === "pan" && <circle cx={ex} cy={ey} r={13} fill={WCOL[k]} stroke="#07040b" strokeWidth={3} />}
      {k === "chair" && <rect x={ex - 14} y={ey - 14} width={28} height={28} rx={3} fill="none" stroke={WCOL[k]} strokeWidth={5} />}
    </g>
  );
}

/** The ragdoll itself: the engine's points and the sticks that join them. */
const BONES: [number, number][] = [[HEAD, NECK], [NECK, HIP], [NECK, BE], [BE, BH], [NECK, FE], [FE, FH], [HIP, BK], [BK, BF], [HIP, FK], [FK, FF]];
function Skeleton({ pts }: { pts: V[] }) {
  return (
    <g>
      {BONES.map(([a, b], i) => (
        <line key={i} x1={pts[a].x} y1={pts[a].y} x2={pts[b].x} y2={pts[b].y} stroke="#C8F53B" strokeWidth={3} strokeLinecap="round" />
      ))}
      {pts.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={5} fill="#07040b" stroke="#C8F53B" strokeWidth={2.5} />
      ))}
    </g>
  );
}

function Panel({ p, stage, x0, y0, locale, fs }: { p: RuckusPanel; stage: keyof typeof STAGES; x0: number; y0: number; locale: Locale; fs: number }) {
  const look = STAGES[stage];
  const { shots, words } = play(p);
  // frame the fighters: centre on them with the floor near the bottom, shrinking only if someone flies high
  let lo = Infinity, hi = -Infinity, top = FLOOR - 200;
  for (const sh of shots)
    for (const q of sh.pts) {
      lo = Math.min(lo, q.x);
      hi = Math.max(hi, q.x);
      top = Math.min(top, q.y - 45);
    }
  for (const w of words) top = Math.min(top, w.y - 24);
  const k = Math.min(1, (H - 40) / (FLOOR - top), (W - 40) / (hi - lo + 60));
  const mid = (lo + hi) / 2;
  const tx = x0 + W / 2 - mid * k, ty = y0 + H - 30 - FLOOR * k;
  const lx = look.light.x * 3, ly = look.light.y * 3;
  const id = `rk${x0}-${y0}`;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1">
          {look.sky.map((c, i) => (
            <stop key={i} offset={i / (look.sky.length - 1)} stopColor={c} />
          ))}
        </linearGradient>
        <clipPath id={`${id}clip`}>
          <rect x={x0} y={y0} width={W} height={H} rx={14} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}clip)`}>
        <rect x={x0} y={y0} width={W} height={H} fill={`url(#${id}sky)`} />
        <circle cx={x0 + W * 0.7} cy={y0 + H * 0.42} r={46} fill={look.orb} opacity={0.55} />
        <rect x={x0} y={y0 + H - 30} width={W} height={30} fill={look.floorTop} />
        <rect x={x0} y={y0 + H - 30} width={W} height={2} fill={look.edge} opacity={0.7} />
        <g transform={`translate(${tx.toFixed(1)} ${ty.toFixed(1)}) scale(${k.toFixed(3)})`}>
          {shots.map((s, i) => (
            <g key={i} opacity={s.alpha}>
              <ellipse cx={s.neck.x} cy={FLOOR + 3} rx={30} ry={5} fill="#000" opacity={0.25} />
              <path d={s.d} fill={s.color} transform={`translate(${lx} ${ly})`} />
              <path d={s.d} fill="#07040b" opacity={p.skeleton && s.alpha === 1 && i === shots.length - 1 ? 0.35 : 1} />
              {s.extra === "headband" && <path d={`M${s.head.x - 17} ${s.head.y - 4}A18 18 0 0 1 ${s.head.x + 17} ${s.head.y - 4}`} stroke={s.color} strokeWidth={4} fill="none" />}
              {s.extra === "flower" && <circle cx={s.head.x - s.face * 12} cy={s.head.y - 14} r={5.5} fill={s.color} />}
              {s.extra === "burger" && <ellipse cx={s.hand.x + s.face * 6} cy={s.hand.y - 4} rx={9} ry={6} fill="#e0a54f" />}
              <Held s={s} />
              {p.skeleton && s.alpha === 1 && i === shots.length - 1 && <Skeleton pts={s.pts} />}
              {s.alpha === 1 && !(p.skeleton && i === shots.length - 1) && (
                <>
                  <circle cx={s.head.x + s.face * 9} cy={s.head.y - 2} r={2.2} fill="#fff6ea" />
                  <circle cx={s.head.x + s.face * 1} cy={s.head.y - 2} r={2.2} fill="#fff6ea" />
                </>
              )}
            </g>
          ))}
        </g>
        {words.map((w, i) => (
          <text key={i} x={w.x * k + tx} y={Math.max(y0 + 24, w.y * k + ty)} textAnchor="middle" fontSize={20} fontWeight={900} fill={w.color} stroke="#07040b" strokeWidth={4} paintOrder="stroke">
            {word(w.text, locale)}
          </text>
        ))}
        {p.tag && (
          <g>
            <rect x={x0 + 10} y={y0 + 10} width={26} height={26} rx={13} fill="#07040b" opacity={0.75} />
            <text x={x0 + 23} y={y0 + 28} textAnchor="middle" fontSize={15} fontWeight={800} fill="#ffd38a">
              {p.tag}
            </text>
          </g>
        )}
      </g>
      {p.label && (
        <text x={x0 + W / 2} y={y0 + H + 6 + fs} textAnchor="middle" fontSize={fs} fontWeight={700} fill="currentColor">
          {p.label}
        </text>
      )}
    </g>
  );
}

export function Ruckus({ d, alt, locale = "en" }: { d: RuckusDiagram; alt: string; locale?: Locale }) {
  const cols = Math.min(d.cols ?? d.panels.length, d.panels.length);
  const rows = Math.ceil(d.panels.length / cols);
  const gap = 16, fs = cols >= 3 ? 24 : 18, labelH = d.panels.some((p) => p.label) ? fs + 16 : 0;
  const vw = cols * W + (cols - 1) * gap, vh = rows * (H + labelH) + (rows - 1) * gap;
  return (
    <Svg alt={alt} viewBox={`0 0 ${vw} ${vh}`} maxWidth={d.maxWidth ?? Math.min(760, cols * 380)}>
      {d.panels.map((p, i) => (
        <Panel key={i} p={p} stage={d.stage ?? "street"} x0={(i % cols) * (W + gap)} y0={Math.floor(i / cols) * (H + labelH + gap)} locale={locale} fs={fs} />
      ))}
    </Svg>
  );
}
