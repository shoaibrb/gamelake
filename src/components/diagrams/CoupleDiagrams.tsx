import type { DuetDiagram, EscapeDiagram, SeesawDiagram, TwoTruthsDiagram } from "@/content/articles/types";
import { Arrow, Svg } from "./Diagram";

/*
 * Guide pictures for two couples games, in each game's own look.
 * Seesaw: the Ice Floes world (night sky, sea, a plank on an ice peak) with the two penguins, pink scarf and blue scarf;
 * a panel is one moment: the plank's tilt, who stands where, a launch arc, a slam arrow.
 * Duet Rhythm: the night stage's two mirrored highways with tile notes and square pads, or the timing window round the line.
 */

const PINK = "#ff6fa3";
const BLUE = "#4fb0ff";
const GOLD = "#ffd36b";

function Penguin({ x, y, scarf, face = 1, s = 1 }: { x: number; y: number; scarf: string; face?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s * face} ${s})`}>
      <ellipse cx={0} cy={34} rx={20} ry={4} fill="rgba(0,20,50,.25)" />
      <path d="M-12 30 q-8 4 -2 6 h10z M12 30 q8 4 2 6 h-10z" fill="#ff9a3c" />
      <ellipse cx={0} cy={4} rx={24} ry={30} fill="#1d2433" />
      <ellipse cx={3} cy={10} rx={16} ry={22} fill="#fbfdff" />
      <path d="M-21 -4 q-14 14 -8 28 q8 -10 10 -24z M21 -4 q10 14 6 26 q-8 -8 -8 -22z" fill="#1d2433" />
      <ellipse cx={2} cy={-10} rx={4.2} ry={5} fill="#fff" />
      <ellipse cx={14} cy={-10} rx={4.2} ry={5} fill="#fff" />
      <circle cx={4} cy={-9} r={2.4} fill="#1d2433" />
      <circle cx={16} cy={-9} r={2.4} fill="#1d2433" />
      <path d="M6 -4 l10 2 l-10 4z" fill="#ff9a3c" />
      <path d="M-20 -2 q20 10 40 0 v7 q-20 9 -40 0z" fill={scarf} />
      <path d="M-14 4 l-6 16 l8 -2 l2 -12z" fill={scarf} />
    </g>
  );
}

export function Seesaw({ d, alt }: { d: SeesawDiagram; alt: string }) {
  const W = 360;
  const H = 270;
  const n = d.panels.length;
  const gap = 12;
  const total = n * W + (n - 1) * gap;
  return (
    <Svg alt={alt} viewBox={`0 0 ${total} ${H}`} maxWidth={d.maxWidth ?? Math.min(720, n * 380)}>
      <defs>
        <linearGradient id="ss-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#14204a" />
          <stop offset=".6" stopColor="#3a5a9a" />
          <stop offset="1" stopColor="#9fc4e8" />
        </linearGradient>
        <linearGradient id="ss-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a6aa8" />
          <stop offset="1" stopColor="#103a6a" />
        </linearGradient>
      </defs>
      {d.panels.map((p, i) => {
        const ox = i * (W + gap);
        const cx = W / 2;
        const py = 190; // pivot top
        const L = 140; // half plank
        const ang = Math.max(-0.3, Math.min(0.3, p.tilt * 0.25)); // + = right end down
        const end = (side: number, along = 1) => ({ x: cx + side * L * along * Math.cos(ang), y: py + side * L * along * Math.sin(ang) });
        return (
          <g key={i} transform={`translate(${ox} 0)`}>
            <rect width={W} height={H} rx={18} fill="url(#ss-sky)" />
            {[...Array(14)].map((_, k) => (
              <circle key={k} cx={(k * 97) % W} cy={(k * 37) % 70 + 8} r={1.2} fill="#fff" opacity={0.7} />
            ))}
            <rect y={210} width={W} height={H - 210} fill="url(#ss-sea)" />
            <path d={`M0 212 ${[...Array(9)].map((_, k) => `q20 -6 40 0`).join(" ")}`} stroke="rgba(255,255,255,.35)" strokeWidth={2.5} fill="none" />
            {/* the floe and its ice peak */}
            <path d={`M${cx - 70} 216 h140 l-12 26 h-116z`} fill="#e2f2ff" />
            <rect x={cx - 70} y={210} width={140} height={9} rx={4.5} fill="#fff" />
            <path d={`M${cx - 18} 212 L${cx} ${py + 4} L${cx + 18} 212Z`} fill="#e2f2ff" stroke="#9fc4e8" strokeWidth={2} />
            {/* the plank */}
            <g transform={`translate(${cx} ${py}) rotate(${(ang * 180) / Math.PI})`}>
              <rect x={-L} y={-9} width={L * 2} height={14} rx={6} fill="#c98b4f" />
              <rect x={-L} y={-9} width={L * 2} height={4} rx={2} fill="#e8b47a" />
              <rect x={-L} y={-11} width={L * 2} height={3} rx={1.5} fill="#fff" opacity={0.85} />
            </g>
            {p.arc && (() => {
              const a = end(p.arc.side === "l" ? -1 : 1, 0.85);
              const x0 = a.x;
              const y0 = a.y - 80;
              const top = Math.max(30, y0 - p.arc.h * 120);
              const tx = a.x + (p.arc.to ?? 0) * W;
              return <path d={`M${x0} ${y0} Q${x0} ${top} ${tx} ${top}`} stroke={GOLD} strokeWidth={4} strokeDasharray="8 7" fill="none" strokeLinecap="round" />;
            })()}
            {p.riders.map((r, k) => {
              const sd = r.side === "l" ? -1 : 1;
              const at = end(sd, r.at ?? 0.8);
              const up = (r.air ?? 0) * 90;
              return <Penguin key={k} x={at.x} y={at.y - 42 - up} scarf={r.p ? BLUE : PINK} face={r.p ? -1 : 1} s={0.95} />;
            })}
            {p.slam && (() => {
              const r = p.riders.find((q) => (q.air ?? 0) > 0) ?? p.riders[0];
              const sd = r.side === "l" ? -1 : 1;
              const at = end(sd, r.at ?? 0.8);
              const up = (r.air ?? 0) * 90;
              return <Arrow x1={at.x + sd * 40} y1={at.y - 70 - up} x2={at.x + sd * 40} y2={at.y - 20} color={GOLD} width={5} />;
            })()}
            {p.fish?.map((f, k) => (
              <g key={k} transform={`translate(${f.x * W} ${f.y * H})`}>
                <circle r={16} fill="rgba(255,226,140,.25)" />
                <path d="M-12 0 q7 -9 15 0 q-8 9 -15 0z M3 0 l7 -6 v12z" fill="#ffcf5a" stroke="#d99a2a" strokeWidth={1.5} />
              </g>
            ))}
            {p.label && (
              <g>
                <rect x={12} y={12} width={Math.max(40, p.label.length * 9 + 20)} height={28} rx={14} fill="rgba(10,30,60,.6)" />
                <text x={22} y={31} fontSize={15} fontWeight={800} fill="#fff">
                  {p.label}
                </text>
              </g>
            )}
          </g>
        );
      })}
    </Svg>
  );
}

/* ---------------------------------------------------------------- Duet Rhythm */

export function Duet({ d, alt }: { d: DuetDiagram; alt: string }) {
  if (d.view === "timing") return <Timing d={d} alt={alt} />;
  const W = 620;
  const H = 360;
  const top = 30;
  const hit = 300;
  const half = 118;
  const cxs = [W / 2 - 165, W / 2 + 165];
  const ease = (f: number) => f * f * 0.35 + f * 0.65;
  const at = (k: number, u: number, f: number) => {
    const e = ease(f);
    const y = top + (hit - top) * e;
    const hw = half * 0.55 + half * 0.45 * e;
    return { x: cxs[k] - hw + (u / 3) * hw * 2, y };
  };
  const quad = (k: number, lane: number, f0: number, f1: number, inset: number) => {
    const p = [at(k, lane + inset, f0), at(k, lane + 1 - inset, f0), at(k, lane + 1 - inset, f1), at(k, lane + inset, f1)];
    return p.map((q) => `${q.x.toFixed(1)},${q.y.toFixed(1)}`).join(" ");
  };
  const keys = [["A", "S", "D"], ["J", "K", "L"]];
  const TILE = 0.07;
  return (
    <Svg alt={alt} viewBox={`0 0 ${W} ${H}`} maxWidth={d.maxWidth ?? 620}>
      <defs>
        <linearGradient id="du-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0e0820" />
          <stop offset=".55" stopColor="#1d0d38" />
          <stop offset="1" stopColor="#0b0619" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} rx={20} fill="url(#du-bg)" />
      {[0, 1].map((k) => {
        const col = k ? BLUE : PINK;
        return (
          <g key={k}>
            <polygon points={[at(k, 0, 0), at(k, 3, 0), at(k, 3, 1.1), at(k, 0, 1.1)].map((q) => `${q.x},${q.y}`).join(" ")} fill="rgba(12,6,28,.8)" />
            {[0, 1, 2, 3].map((u) => {
              const a = at(k, u, 0);
              const b = at(k, u, 1.1);
              const edge = u === 0 || u === 3;
              return <line key={u} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={edge ? col : "rgba(255,255,255,.2)"} strokeWidth={edge ? 3 : 1.2} />;
            })}
            {[0.25, 0.5, 0.75].map((f) => {
              const a = at(k, 0, f);
              const b = at(k, 3, f);
              return <line key={f} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="rgba(255,255,255,.1)" />;
            })}
            {[0, 1, 2].map((lane) => {
              const on = d.held?.some(([p, l]) => p === k && l === lane);
              const m = at(k, lane + 0.5, 1 + TILE * 0.5);
              return (
                <g key={lane}>
                  <polygon points={quad(k, lane, 1 - TILE * 0.5, 1 + TILE * 1.5, 0.09)} fill={on ? col : "rgba(8,4,20,.7)"} stroke={on ? "#fff" : col} strokeWidth={3} strokeLinejoin="round" />
                  {d.keys !== false && (
                    <text x={m.x} y={m.y + 5} textAnchor="middle" fontSize={15} fontWeight={800} fill={on ? "#1a0b2e" : "#fff"}>
                      {keys[k][lane]}
                    </text>
                  )}
                </g>
              );
            })}
          </g>
        );
      })}
      {d.notes
        ?.filter((n) => n.duet && n.p === 0)
        .map((n, i) => {
          const a = at(0, 2.9, n.f - TILE / 2);
          const b = at(1, 0.1, n.f - TILE / 2);
          return <rect key={`tie${i}`} x={a.x} y={a.y - 2} width={b.x - a.x} height={4} fill={GOLD} opacity={0.85} />;
        })}
      {d.notes?.map((n, i) => {
        const col = n.duet ? GOLD : n.p ? BLUE : PINK;
        const deep = n.duet ? "#b9801f" : n.p ? "#1565c0" : "#c2185b";
        const mid = at(n.p, n.lane + 0.5, n.f - TILE / 2);
        return (
          <g key={i}>
            <polygon points={quad(n.p, n.lane, n.f - TILE, n.f, 0.09)} fill={col} stroke={deep} strokeWidth={2} strokeLinejoin="round" />
            {n.duet && (
              <text x={mid.x} y={mid.y + 5} textAnchor="middle" fontSize={13} fill="#fff">
                ♥
              </text>
            )}
          </g>
        );
      })}
      {d.tags?.map((t, i) => {
        const p = at(t.p, t.lane + 0.5, t.f);
        return (
          <text key={i} x={p.x} y={p.y} textAnchor="middle" fontSize={18} fontWeight={900} fill={t.gold ? GOLD : "#fff"} stroke="#0e0820" strokeWidth={4} paintOrder="stroke">
            {t.text}
          </text>
        );
      })}
    </Svg>
  );
}

/** The timing window round the hit line: Perfect ±50 ms, Great ±95, Good ±140, anything later a Miss. */
function Timing({ d, alt }: { d: DuetDiagram; alt: string }) {
  const W = 620;
  const H = 170;
  const cx = W / 2;
  const px = 1.6; // pixels a millisecond
  const words = d.words ?? ["Perfect", "Great", "Good", "Miss"];
  const bands: [number, string, string][] = [
    [140, "#5e4a8a", words[2]],
    [95, BLUE, words[1]],
    [50, GOLD, words[0]],
  ];
  return (
    <Svg alt={alt} viewBox={`0 0 ${W} ${H}`} maxWidth={d.maxWidth ?? 620}>
      <rect width={W} height={H} rx={20} fill="#140a2c" />
      <rect x={20} y={58} width={W - 40} height={46} rx={12} fill="rgba(255,255,255,.06)" />
      {bands.map(([ms, col]) => (
        <rect key={ms} x={cx - ms * px} y={58} width={ms * px * 2} height={46} rx={10} fill={col} opacity={ms === 140 ? 0.9 : 1} />
      ))}
      <line x1={cx} y1={44} x2={cx} y2={118} stroke="#fff" strokeWidth={3} />
      {bands.map(([ms, col, w]) => (
        <g key={`l${ms}`}>
          <text x={cx - ms * px} y={136} textAnchor="middle" fontSize={12} fontWeight={700} fill="rgba(255,255,255,.7)">
            −{ms} ms
          </text>
          <text x={cx + ms * px} y={136} textAnchor="middle" fontSize={12} fontWeight={700} fill="rgba(255,255,255,.7)">
            +{ms} ms
          </text>
          {ms !== 50 && (
            <text x={cx - ((ms === 140 ? 117 : 72) * px)} y={86} textAnchor="middle" fontSize={13} fontWeight={800} fill={ms === 140 ? "#fff" : "#0e0820"}>
              {w}
            </text>
          )}
          {void col}
        </g>
      ))}
      <text x={cx} y={86} textAnchor="middle" fontSize={14} fontWeight={900} fill="#2a1030">
        {words[0]}
      </text>
      <text x={44} y={86} textAnchor="middle" fontSize={13} fontWeight={800} fill="rgba(255,255,255,.55)">
        {words[3]}
      </text>
      <text x={W - 44} y={86} textAnchor="middle" fontSize={13} fontWeight={800} fill="rgba(255,255,255,.55)">
        {words[3]}
      </text>
      <text x={cx} y={34} textAnchor="middle" fontSize={13} fontWeight={800} fill="#fff">
        {d.line ?? "▼"}
      </text>
      <text x={40} y={160} fontSize={12} fill="rgba(255,255,255,.5)">
        {d.early ?? "early"}
      </text>
      <text x={W - 40} y={160} textAnchor="end" fontSize={12} fill="rgba(255,255,255,.5)">
        {d.late ?? "late"}
      </text>
    </Svg>
  );
}

/* ---------------------------------------------------------------- Two Truths and a Lie */

/** Wraps a line to at most `max` characters per row (for SVG text). */
function wrap(text: string, max: number): string[] {
  const out: string[] = [];
  let cur = "";
  for (const w of text.split(" ")) {
    if ((cur + " " + w).trim().length > max && cur) {
      out.push(cur);
      cur = w;
    } else cur = (cur + " " + w).trim();
  }
  if (cur) out.push(cur);
  return out;
}

export function TwoTruths({ d, alt }: { d: TwoTruthsDiagram; alt: string }) {
  const W = 620;
  const top = d.title ? 58 : 24;
  const cardW = 572;
  const rows = d.lines.map((l) => wrap(l, 34));
  const hs = rows.map((r) => Math.max(64, 30 + r.length * 26));
  const H = top + hs.reduce((a, b) => a + b + 14, 0) + 12;
  let y = top;
  const words = d.words ?? ["Lie", "True"];
  return (
    <Svg alt={alt} viewBox={`0 0 ${W} ${H}`} maxWidth={d.maxWidth ?? 620}>
      <defs>
        <radialGradient id="tt-bg" cx="50%" cy="0%" r="90%">
          <stop offset="0" stopColor="#2a2f4a" />
          <stop offset="0.6" stopColor="#151827" />
          <stop offset="1" stopColor="#0d0f1a" />
        </radialGradient>
      </defs>
      <rect width={W} height={H} rx={18} fill="url(#tt-bg)" />
      {d.title && (
        <text x={24} y={38} fontSize={15} fontWeight={800} letterSpacing="2.4" fill="#ffb547">
          {d.title.toUpperCase()}
        </text>
      )}
      {d.lines.map((_, k) => {
        const h = hs[k];
        const cy = y;
        y += h + 14;
        const isLie = d.lie === k;
        const shown = d.lie !== null && d.lie !== undefined;
        const picked = d.picked === k;
        return (
          <g key={k} opacity={shown && !isLie ? 0.7 : 1}>
            {picked && <rect x={20} y={cy - 4} width={cardW + 8} height={h + 8} rx={9} fill="none" stroke="#ffb547" strokeWidth={4} />}
            <rect x={24} y={cy + 4} width={cardW} height={h} rx={6} fill="#000" opacity={0.3} />
            <rect x={24} y={cy} width={cardW} height={h} rx={6} fill="#f3ead7" />
            <circle cx={58} cy={cy + 32} r={15} fill="#1b1a22" />
            <text x={58} y={cy + 37} textAnchor="middle" fontSize={15} fontWeight={900} fill="#f3ead7">
              {k + 1}
            </text>
            {rows[k].map((r, i) => (
              <text key={i} x={88} y={cy + 38 + i * 26} fontSize={18} fill="#1b1a22" fontFamily="'Courier Prime', ui-monospace, monospace">
                {r}
              </text>
            ))}
            {shown && (
              <g transform={`translate(${24 + cardW - 74} ${cy + h / 2}) rotate(-9)`}>
                <rect x={-50} y={-18} width={100} height={36} rx={7} fill="none" stroke={isLie ? "#e2433b" : "#22966c"} strokeWidth={isLie ? 4 : 3} />
                <text x={0} y={7} textAnchor="middle" fontSize={isLie ? 20 : 16} fontWeight={900} letterSpacing="2" fill={isLie ? "#e2433b" : "#22966c"}>
                  {(isLie ? words[0] : words[1]).toUpperCase()}
                </text>
              </g>
            )}
          </g>
        );
      })}
    </Svg>
  );
}

/* ---------------- Escape room puzzles (the Clockmaker look) ---------------- */
const ER = { bg0: "#16261d", bg1: "#08100c", paper: "#efe2c2", ink: "#1c140a", brass: "#d6a94e", brass2: "#b8862f", soft: "#bfb391", red: "#9b2c21", glow: "#ffd98a" };
const ARR: Record<string, number> = { N: 0, E: 90, S: 180, W: 270 };
const SYMS: Record<string, string> = { moon: "☾", star: "★", club: "♣", diamond: "♦" };
function ErFrame({ W, H, title, alt, maxWidth, children }: { W: number; H: number; title?: string; alt: string; maxWidth?: number; children: React.ReactNode }) {
  return (
    <Svg alt={alt} viewBox={`0 0 ${W} ${H}`} maxWidth={maxWidth ?? W}>
      <defs>
        <radialGradient id="er-bg" cx="50%" cy="0%" r="95%">
          <stop offset="0" stopColor="#1d3326" />
          <stop offset="0.6" stopColor={ER.bg0} />
          <stop offset="1" stopColor={ER.bg1} />
        </radialGradient>
        <linearGradient id="er-brass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e8c375" />
          <stop offset="1" stopColor={ER.brass2} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} rx={18} fill="url(#er-bg)" />
      {title && (
        <text x={24} y={36} fontSize={14} fontWeight={800} letterSpacing="2.4" fill={ER.brass}>
          {title.toUpperCase()}
        </text>
      )}
      {children}
    </Svg>
  );
}
function ErArrow({ x, y, deg, s = 1, fill = ER.ink }: { x: number; y: number; deg: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${deg}) scale(${s})`}>
      <path d="M0 -18 L12 -2 L4 -2 L4 16 L-4 16 L-4 -2 L-12 -2 Z" fill={fill} />
    </g>
  );
}
export function Escape({ d, alt }: { d: EscapeDiagram; alt: string }) {
  const top = d.title ? 54 : 20;
  if (d.view === "split") {
    const W = 640;
    const H = top + 250;
    const [a, b] = d.labels ?? ["Room 1", "Room 2"];
    const [clue, lock, hatch] = d.words ?? ["Clue", "Lock", "Hatch"];
    const room = (x: number, label: string, clueY: number, lockY: number) => (
      <g>
        <rect x={x} y={top} width={270} height={226} rx={12} fill={ER.paper} />
        <text x={x + 135} y={top + 30} textAnchor="middle" fontSize={20} fontWeight={700} fontFamily="Georgia, serif" fill={ER.ink}>
          {label}
        </text>
        <rect x={x + 22} y={top + clueY} width={110} height={42} rx={8} fill="#fff8e6" stroke={ER.brass2} strokeWidth={2} />
        <text x={x + 77} y={top + clueY + 27} textAnchor="middle" fontSize={15} fontWeight={800} fill={ER.ink}>
          {clue}
        </text>
        <rect x={x + 140} y={top + lockY} width={110} height={42} rx={8} fill={ER.ink} />
        <text x={x + 195} y={top + lockY + 27} textAnchor="middle" fontSize={15} fontWeight={800} fill={ER.glow}>
          🔒 {lock}
        </text>
      </g>
    );
    return (
      <ErFrame W={W} H={H} title={d.title} alt={alt} maxWidth={d.maxWidth}>
        {room(24, a, 60, 140)}
        {room(346, b, 140, 60)}
        <rect x={300} y={top + 92} width={40} height={52} rx={6} fill="url(#er-brass)" />
        <text x={320} y={top + 168} textAnchor="middle" fontSize={13} fontWeight={800} fill={ER.brass}>
          {hatch}
        </text>
        <path d={`M ${24 + 132} ${top + 81} C 300 ${top + 40}, 430 ${top + 40}, ${346 + 140} ${top + 75}`} fill="none" stroke={ER.red} strokeWidth={3} strokeDasharray="7 6" />
        <path d={`M ${346 + 22} ${top + 161} C 330 ${top + 216}, 230 ${top + 216}, ${24 + 250} ${top + 161}`} fill="none" stroke={ER.red} strokeWidth={3} strokeDasharray="7 6" />
        <Arrow x1={470} y1={top + 66} x2={486} y2={top + 76} color={ER.red} />
        <Arrow x1={290} y1={top + 175} x2={274} y2={top + 163} color={ER.red} />
      </ErFrame>
    );
  }
  if (d.view === "dials" || d.view === "order") {
    const digits = (d.digits ?? "0000").split("");
    const n = digits.length;
    const W = 120 + n * 96;
    const H = top + (d.view === "order" ? 190 : d.marks ? 200 : 160);
    return (
      <ErFrame W={W} H={H} title={d.title} alt={alt} maxWidth={d.maxWidth ?? 520}>
        {digits.map((g, k) => {
          const x = 60 + k * 96;
          if (d.view === "order") {
            const r = 46 - k * 9;
            return (
              <g key={k}>
                <circle cx={x + 40} cy={top + 76} r={r + 6} fill="#6b4423" />
                <circle cx={x + 40} cy={top + 76} r={r} fill={ER.paper} stroke={ER.brass} strokeWidth={3} />
                <text x={x + 40} y={top + 76 + r * 0.32} textAnchor="middle" fontSize={r * 0.9} fontWeight={700} fontFamily="Georgia, serif" fill={ER.ink}>
                  {g}
                </text>
                <text x={x + 40} y={top + 168} textAnchor="middle" fontSize={14} fontWeight={800} fill={ER.brass}>
                  {k + 1}
                </text>
              </g>
            );
          }
          const m = d.marks?.[k];
          const y0 = top + (m ? 44 : 10);
          return (
            <g key={k}>
              {m && (
                <text x={x + 40} y={top + 32} textAnchor="middle" fontSize={30} fill={ER.glow}>
                  {SYMS[m] ?? m}
                </text>
              )}
              <rect x={x + 6} y={y0} width={68} height={130} rx={12} fill="url(#er-brass)" />
              <rect x={x + 16} y={y0 + 34} width={48} height={62} rx={6} fill="#15110b" />
              <text x={x + 40} y={y0 + 80} textAnchor="middle" fontSize={38} fontWeight={700} fontFamily="Georgia, serif" fill="#f6e2a8">
                {g}
              </text>
              <path d={`M ${x + 30} ${y0 + 24} L ${x + 40} ${y0 + 12} L ${x + 50} ${y0 + 24} Z`} fill={ER.ink} opacity={0.6} />
              <path d={`M ${x + 30} ${y0 + 106} L ${x + 40} ${y0 + 118} L ${x + 50} ${y0 + 106} Z`} fill={ER.ink} opacity={0.6} />
            </g>
          );
        })}
      </ErFrame>
    );
  }
  if (d.view === "clock") {
    const W = 300;
    const H = top + 270;
    const [h, m] = (d.time ?? "8:20").split(":").map(Number);
    const cx = 150;
    const cy = top + 130;
    const ha = (((h % 12) + m / 60) * 30 * Math.PI) / 180;
    const ma = (m * 6 * Math.PI) / 180;
    const num = ["XII", "I", "II", "III", "IIII", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
    return (
      <ErFrame W={W} H={H} title={d.title} alt={alt} maxWidth={d.maxWidth ?? 320}>
        <circle cx={cx} cy={cy} r={118} fill="#6b4423" stroke={ER.brass} strokeWidth={5} />
        <circle cx={cx} cy={cy} r={104} fill={ER.paper} />
        {num.map((t, i) => {
          const a = (i * 30 * Math.PI) / 180;
          return (
            <text key={i} x={cx + Math.sin(a) * 82} y={cy - Math.cos(a) * 82 + 7} textAnchor="middle" fontSize={18} fontWeight={700} fontFamily="Georgia, serif" fill={ER.ink}>
              {t}
            </text>
          );
        })}
        <line x1={cx} y1={cy} x2={cx + Math.sin(ha) * 52} y2={cy - Math.cos(ha) * 52} stroke="#15110b" strokeWidth={8} strokeLinecap="round" />
        <line x1={cx} y1={cy} x2={cx + Math.sin(ma) * 80} y2={cy - Math.cos(ma) * 80} stroke="#15110b" strokeWidth={4.5} strokeLinecap="round" />
        <circle cx={cx} cy={cy} r={7} fill={ER.brass} />
      </ErFrame>
    );
  }
  if (d.view === "arrows") {
    const seq = (d.seq ?? "NEESW").split("");
    const W = 80 + seq.length * 76;
    const H = top + 130;
    return (
      <ErFrame W={W} H={H} title={d.title} alt={alt} maxWidth={d.maxWidth ?? 520}>
        {seq.map((c, k) => (
          <g key={k}>
            <rect x={40 + k * 76} y={top + 10} width={64} height={84} rx={10} fill={ER.paper} />
            <ErArrow x={72 + k * 76} y={top + 52} deg={ARR[c] ?? 0} s={1.3} />
            <text x={72 + k * 76} y={top + 116} textAnchor="middle" fontSize={14} fontWeight={800} fill={ER.brass}>
              {d.words?.[k] ?? c}
            </text>
          </g>
        ))}
      </ErFrame>
    );
  }
  // lamps over levers
  const seq = (d.seq ?? "UDU").split("");
  const W = 80 + seq.length * 110;
  const H = top + 300;
  return (
    <ErFrame W={W} H={H} title={d.title} alt={alt} maxWidth={d.maxWidth ?? 420}>
      {seq.map((c, k) => {
        const x = 70 + k * 110;
        const lit = c === "U";
        return (
          <g key={k}>
            {lit && <circle cx={x + 25} cy={top + 46} r={38} fill={ER.glow} opacity={0.22} />}
            <path d={`M ${x + 12} ${top + 70} Q ${x + 25} ${top + 10} ${x + 38} ${top + 70} Z`} fill={lit ? "#ffe3a3" : "#3a3a34"} stroke={ER.brass} strokeWidth={2} />
            {lit && <ellipse cx={x + 25} cy={top + 52} rx={5} ry={10} fill="#ff9a3c" />}
            <rect x={x + 6} y={top + 70} width={38} height={14} rx={4} fill="url(#er-brass)" />
            <rect x={x + 10} y={top + 120} width={30} height={150} rx={8} fill="#1d1d1d" stroke="#3a3a34" strokeWidth={2} />
            <circle cx={x + 25} cy={top + (lit ? 140 : 250)} r={17} fill="#a65f2a" stroke="#6b3a14" strokeWidth={3} />
            <text x={x + 25} y={top + 295} textAnchor="middle" fontSize={14} fontWeight={800} fill={ER.brass}>
              {d.words?.[k] ?? (lit ? "Up" : "Down")}
            </text>
          </g>
        );
      })}
    </ErFrame>
  );
}
