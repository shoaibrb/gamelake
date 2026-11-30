/**
 * Sea Battle's art for the "Chart Room" look (the approved canvas, 30 Nov 2026): a parchment sea chart with its margin
 * of A–J / 1–10, faint rhumb lines and a compass ring, and the five boats seen from above (Shoaib: real top-down ships, not
 * "biscuit sticks"): ferry 5, tugboat 4, rowboat 3, sailboat 3, canoe 2. Everything is drawn in cell units, bow to the
 * right; a vertical boat is the same drawing turned a quarter. Hits are a red burst, misses a blue splash ring.
 */
import { memo, type ReactNode } from "react";
import { N, type Boat } from "./engine";

export const ROWS = "ABCDEFGHIJ";
export const cellName = (cell: number) => `${ROWS[Math.floor(cell / N)]}${(cell % N) + 1}`;
/** The chart's margin (cell units) round the grid, with and without the coordinates. */
export const MARGIN = 0.62;
export const MARGIN_BARE = 0.18;

const INK_S = "#6e5838";
const HIT = "#d8452b";
const SEA = "#2c6f8e";

type HullOpts = { w?: number; bow?: number; stern?: number; both?: boolean };
/** A real hull from above: a transom, straight sides and a long curved bow to a point (canoes: pointed both ends). */
function hull(L: number, o: HullOpts = {}) {
  const w = o.w ?? 0.72;
  const bow = o.bow ?? 0.95;
  const stern = o.stern ?? 0.12;
  const y0 = 0.5 - w / 2;
  const y1 = 0.5 + w / 2;
  if (o.both) {
    const b = Math.min(bow, L / 2);
    return `M.05 .5 Q.35 ${y0} ${b} ${y0} L${L - b} ${y0} Q${L - 0.35} ${y0} ${L - 0.05} .5 Q${L - 0.35} ${y1} ${L - b} ${y1} L${b} ${y1} Q.35 ${y1} .05 .5Z`;
  }
  return `M${0.08 + stern} ${y0} L${L - bow} ${y0} Q${L - 0.28} ${y0 + 0.02} ${L - 0.04} .5 Q${L - 0.28} ${y1 - 0.02} ${L - bow} ${y1} L${0.08 + stern} ${y1} Q.08 ${y1} .08 ${y1 - stern} L.08 ${y0 + stern} Q.08 ${y0} ${0.08 + stern} ${y0}Z`;
}
/** The deck: the same hull drawn `d` smaller all round. */
function Inset({ L, d, o, fill }: { L: number; d: number; o: HullOpts; fill: string }) {
  const p = hull(L - 2 * d, { w: (o.w ?? 0.72) - 2 * d, bow: (o.bow ?? 0.95) - d * 0.6, stern: Math.max(0.02, (o.stern ?? 0.12) - d * 0.5), both: o.both });
  return <path d={p} transform={`translate(${d} 0)`} fill={fill} />;
}

function Ferry() {
  const o = { w: 0.78, bow: 1.1 };
  return (
    <>
      <path d={hull(5, o)} fill="#20384f" stroke="#0e1d2b" strokeWidth=".025" />
      <Inset L={5} d={0.06} o={o} fill="#c9ced3" />
      <rect x=".55" y=".24" width="3.05" height=".52" rx=".1" fill="#f7f6f1" stroke="#b9bcc0" strokeWidth=".015" />
      <rect x=".65" y=".31" width="2.85" height=".38" rx=".07" fill="#e8e7e1" />
      <rect x=".62" y=".26" width="2.9" height=".07" rx=".02" fill="#2b5d7d" />
      <rect x=".62" y=".67" width="2.9" height=".07" rx=".02" fill="#2b5d7d" />
      {Array.from({ length: 13 }, (_, k) => {
        const x = 0.8 + k * 0.22;
        return (
          <g key={k} stroke="#f7f6f1" strokeWidth=".025">
            <line x1={x} y1=".26" x2={x} y2=".33" />
            <line x1={x} y1=".67" x2={x} y2=".74" />
          </g>
        );
      })}
      <rect x="2.0" y=".42" width="1.3" height=".16" rx=".04" fill="#2f9c9a" />
      <circle cx="2.2" cy=".5" r=".04" fill="#f7f6f1" />
      <circle cx="2.45" cy=".5" r=".04" fill="#f7f6f1" />
      <path d="M3.6 .24 L3.92 .3 Q4.02 .5 3.92 .7 L3.6 .76Z" fill="#f7f6f1" stroke="#b9bcc0" strokeWidth=".015" />
      <path d="M3.66 .3 L3.88 .34 Q3.95 .5 3.88 .66 L3.66 .7Z" fill="#2b4f69" />
      <ellipse cx="1.35" cy=".5" rx=".2" ry=".13" fill="#d8b02a" stroke="#7a5d10" strokeWidth=".02" />
      <ellipse cx="1.35" cy=".5" rx=".2" ry=".045" fill="#c8382e" />
      <ellipse cx="1.35" cy=".5" rx=".09" ry=".06" fill="#2a2a2a" />
      {[1.85, 2.55].flatMap((x) =>
        [0.15, 0.76].map((y) => <rect key={`${x}${y}`} x={x} y={y} width=".32" height=".09" rx=".045" fill="#f08a24" stroke="#9a4c0c" strokeWidth=".012" />),
      )}
      <circle cx="4.25" cy=".42" r=".035" fill="#555" />
      <circle cx="4.25" cy=".58" r=".035" fill="#555" />
      <line x1=".2" y1=".3" x2=".2" y2=".7" stroke="#8b9096" strokeWidth=".03" />
      <line x1=".32" y1=".3" x2=".32" y2=".7" stroke="#8b9096" strokeWidth=".03" />
    </>
  );
}
function Tug() {
  const o = { w: 0.8, bow: 0.9, stern: 0.28 };
  return (
    <>
      <path d={hull(4, o)} fill="#1d1d1f" />
      <Inset L={4} d={0.05} o={o} fill="#b8372a" />
      <Inset L={4} d={0.11} o={o} fill="#7d8a80" />
      {[0.7, 1.3, 1.9, 2.5].flatMap((x) => [0.08, 0.85].map((y) => <rect key={`${x}${y}`} x={x} y={y} width=".16" height=".07" rx=".035" fill="#111" />))}
      <rect x="1.65" y=".22" width="1.2" height=".56" rx=".1" fill="#f4f2ec" stroke="#b9b6ad" strokeWidth=".015" />
      <rect x="2.42" y=".3" width=".34" height=".4" rx=".06" fill="#e6e3da" />
      <path d="M2.55 .27 L2.8 .32 L2.8 .68 L2.55 .73Z" fill="#2b4f69" />
      <rect x="1.8" y=".34" width=".55" height=".32" rx=".05" fill="#e6e3da" />
      <circle cx="2.2" cy=".5" r=".035" fill="#c8382e" />
      <ellipse cx="1.3" cy=".5" rx=".18" ry=".17" fill="#e0b42a" stroke="#6a5010" strokeWidth=".02" />
      <ellipse cx="1.3" cy=".5" rx=".18" ry=".06" fill="#111" />
      <circle cx=".55" cy=".5" r=".08" fill="#d8d8d8" stroke="#555" strokeWidth=".02" />
      <line x1=".55" y1=".5" x2=".25" y2=".5" stroke="#d8d8d8" strokeWidth=".035" />
      <circle cx="3.4" cy=".4" r=".045" fill="#ccc" />
      <circle cx="3.4" cy=".6" r=".045" fill="#ccc" />
    </>
  );
}
function Rowboat() {
  const o = { w: 0.7, bow: 1.0, stern: 0.18 };
  return (
    <>
      <path d="M1.1 .5 L.75 -.08 M1.1 .5 L.75 1.08" stroke="#d9c49a" strokeWidth=".045" strokeLinecap="round" />
      <ellipse cx=".72" cy="-.12" rx=".12" ry=".05" fill="#d9c49a" transform="rotate(30 .72 -.12)" />
      <ellipse cx=".72" cy="1.12" rx=".12" ry=".05" fill="#d9c49a" transform="rotate(-30 .72 1.12)" />
      <path d={hull(3, o)} fill="#7a4520" stroke="#4a2810" strokeWidth=".025" />
      <Inset L={3} d={0.06} o={o} fill="#c98a4b" />
      {[0.45, 0.75, 1.05, 1.35, 1.65, 1.95, 2.25].map((x) => (
        <line key={x} x1={x} y1=".22" x2={x} y2=".78" stroke="#9a5f2c" strokeWidth=".018" />
      ))}
      {[0.5, 1.25, 2.0].map((x) => (
        <rect key={x} x={x} y=".2" width=".13" height=".6" rx=".03" fill="#8a5428" />
      ))}
      <line x1="2.35" y1=".5" x2="2.85" y2=".5" stroke="#4a2810" strokeWidth=".02" />
    </>
  );
}
function Sailboat() {
  const o = { w: 0.74, bow: 1.05, stern: 0.2 };
  return (
    <>
      <path d={hull(3, o)} fill="#f4f3ee" stroke="#9aa2a8" strokeWidth=".025" />
      <Inset L={3} d={0.07} o={o} fill="#c79a5f" />
      {[0.32, 0.41, 0.5, 0.59, 0.68].map((y) => (
        <line key={y} x1=".25" y1={y} x2="2.4" y2={y} stroke="#a87b45" strokeWidth=".012" />
      ))}
      <rect x=".22" y=".32" width=".62" height=".36" rx=".08" fill="#eceae2" stroke="#9aa2a8" strokeWidth=".015" />
      <rect x="1.0" y=".33" width=".7" height=".34" rx=".1" fill="#f4f3ee" stroke="#9aa2a8" strokeWidth=".015" />
      <path d="M1.85 .5 Q1.1 1.02 .4 .66 L1.85 .5Z" fill="#ffffff" stroke="#b0ada2" strokeWidth=".02" />
      <path d="M1.6 .55 Q1.1 .85 .6 .64" fill="none" stroke="#d9d6cc" strokeWidth=".015" />
      <line x1="1.85" y1=".5" x2=".45" y2=".62" stroke="#5a5a5a" strokeWidth=".03" />
      <path d="M1.88 .5 Q2.3 .82 2.85 .5Z" fill="#ffffff" stroke="#b0ada2" strokeWidth=".02" />
      <circle cx="1.85" cy=".5" r=".05" fill="#444" />
    </>
  );
}
function Canoe() {
  const o = { w: 0.56, bow: 0.7, both: true };
  return (
    <>
      <path d={hull(2, o)} fill="#2f6b4a" stroke="#183a28" strokeWidth=".025" />
      <Inset L={2} d={0.05} o={o} fill="#d6b27a" />
      <rect x=".5" y=".29" width=".1" height=".42" rx=".03" fill="#8a5428" />
      <rect x="1.38" y=".29" width=".1" height=".42" rx=".03" fill="#8a5428" />
      <line x1=".85" y1=".1" x2="1.15" y2=".95" stroke="#e7d3a8" strokeWidth=".04" strokeLinecap="round" />
      <ellipse cx="1.17" cy="1.0" rx=".1" ry=".045" fill="#e7d3a8" transform="rotate(70 1.17 1.0)" />
    </>
  );
}

/** Which drawing a boat gets: by length, and the first of the two threes is the rowboat. */
export const kindOf = (boats: Boat[], i: number) => boats.slice(0, i).filter((o) => o.len === boats[i].len).length;
export const shipIndex = (len: number, kind: number) => (len === 5 ? 0 : len === 4 ? 1 : len === 3 ? (kind === 0 ? 2 : 3) : 4);

/** One boat, in chart cell units, at its place on the grid. */
export function Ship({ b, kind, sunk, ghost, bad }: { b: Boat; kind: number; sunk?: boolean; ghost?: boolean; bad?: boolean }) {
  const L = b.len;
  const art = L === 5 ? <Ferry /> : L === 4 ? <Tug /> : L === 3 ? kind === 0 ? <Rowboat /> : <Sailboat /> : <Canoe />;
  const shadow = hull(L, { w: L > 2 ? 0.8 : 0.6, bow: 1, both: L === 2 });
  const tr = b.vertical ? `translate(${b.c + 1} ${b.r}) rotate(90)` : `translate(${b.c} ${b.r})`;
  return (
    <g transform={tr} opacity={ghost ? 0.55 : undefined}>
      <path d={shadow} fill="#0b1c2a" opacity=".22" transform="translate(.06 .09)" />
      {!sunk && L > 2 && <path d="M.08 .3 Q-.15 .5 .08 .7" fill="none" stroke="#fff" strokeWidth=".05" opacity=".55" />}
      <g style={sunk ? { filter: "saturate(.1) brightness(.85)" } : undefined}>{art}</g>
      {sunk && <path d={shadow} fill="#1c140c" opacity=".5" />}
      {bad && <path d={shadow} fill="none" stroke={HIT} strokeWidth=".07" strokeDasharray=".14 .08" />}
    </g>
  );
}

/** A small top-down boat for the fleet log and the placement tray: the same drawing at its own size. */
export function ShipIcon({ len, kind, h = 14, sunk }: { len: number; kind: number; h?: number; sunk?: boolean }) {
  return (
    <svg viewBox={`-0.1 -0.2 ${len + 0.2} 1.4`} height={h} width={(h * (len + 0.2)) / 1.4} aria-hidden="true" style={{ display: "block", flex: "none" }}>
      <Ship b={{ r: 0, c: 0, len, vertical: false }} kind={kind} sunk={sunk} />
    </svg>
  );
}

function Burst({ cell, last }: { cell: number; last: boolean }) {
  const x = (cell % N) + 0.5;
  const y = Math.floor(cell / N) + 0.5;
  return (
    <g>
      {last && <circle cx={x} cy={y} r=".47" fill="none" stroke="#ecd49a" strokeWidth=".05" strokeDasharray=".12 .08" />}
      <g transform={`translate(${x} ${y})`}>
        <circle r=".34" fill="#ffb347" opacity=".35" />
        <path d="M0 -.3 L.08 -.1 L.28 -.16 L.14 0 L.3 .12 L.08 .1 L.04 .3 L-.06 .1 L-.26 .2 L-.12 0 L-.3 -.14 L-.08 -.1Z" fill={HIT} stroke="#7a1a0c" strokeWidth=".02" />
        <circle r=".1" fill="#ffd36b" />
      </g>
    </g>
  );
}
function Splash({ cell, last }: { cell: number; last: boolean }) {
  const x = (cell % N) + 0.5;
  const y = Math.floor(cell / N) + 0.5;
  return (
    <g>
      {last && <circle cx={x} cy={y} r=".47" fill="none" stroke={SEA} strokeWidth=".05" strokeDasharray=".12 .08" />}
      <circle cx={x} cy={y} r=".19" fill="none" stroke={SEA} strokeWidth=".05" opacity=".85" />
      <circle cx={x} cy={y} r=".07" fill={SEA} opacity=".85" />
    </g>
  );
}

const COMPASS = Array.from({ length: 16 }, (_, a) => [7.4 + 1.55 * Math.cos((a * Math.PI) / 8), 7.3 + 1.55 * Math.sin((a * Math.PI) / 8)]);

/** The parchment itself: margin, coordinates, rhumb lines, compass ring and the grid. Memoised: it never changes. */
const Paper = memo(function Paper({ labels, uid }: { labels: boolean; uid: string }) {
  const m = labels ? MARGIN : MARGIN_BARE;
  const T = N + 2 * m;
  return (
    <>
      <defs>
        <radialGradient id={`${uid}p`} cx=".42" cy=".38" r=".8">
          <stop offset="0" stopColor="#f7eed6" />
          <stop offset=".7" stopColor="#f1e6c8" />
          <stop offset="1" stopColor="#e2d2a8" />
        </radialGradient>
      </defs>
      <rect x={-m} y={-m} width={T} height={T} rx=".14" fill={`url(#${uid}p)`} />
      <rect x={-m + 0.08} y={-m + 0.08} width={T - 0.16} height={T - 0.16} fill="none" stroke={INK_S} strokeWidth=".025" opacity=".7" />
      {labels &&
        Array.from({ length: N }, (_, i) => (
          <g key={i} fontFamily="Figtree, system-ui, sans-serif" fontWeight="700" fontSize=".34" fill={INK_S} textAnchor="middle">
            <text x={i + 0.5} y={-0.2}>
              {i + 1}
            </text>
            <text x={-0.31} y={i + 0.62}>
              {ROWS[i]}
            </text>
          </g>
        ))}
      <g opacity=".22" stroke="#9a7a46" fill="none">
        <path d="M0 7.3 Q5 7 10 7.6" strokeWidth=".28" />
        <path d="M7.9 0 Q7.6 5 8.2 10" strokeWidth=".24" />
        <circle cx="7.4" cy="7.3" r="1.55" strokeWidth=".04" />
        <circle cx="7.4" cy="7.3" r="1.25" strokeWidth=".02" />
        {COMPASS.map(([x, y], k) => (
          <line key={k} x1="7.4" y1="7.3" x2={x} y2={y} strokeWidth=".02" />
        ))}
      </g>
      <path d="M7.4 6.15 L7.52 7.3 L7.4 8.45 L7.28 7.3Z" fill="#9a7a46" opacity=".3" />
      <g stroke="#a3875a" strokeWidth=".018" opacity=".75">
        {Array.from({ length: N + 1 }, (_, i) => (
          <g key={i}>
            <line x1={i} y1="0" x2={i} y2={N} />
            <line x1="0" y1={i} x2={N} y2={i} />
          </g>
        ))}
      </g>
      <rect x="0" y="0" width={N} height={N} fill="none" stroke={INK_S} strokeWidth=".04" />
    </>
  );
});

export type ChartProps = {
  uid: string;
  labels?: boolean;
  boats?: { b: Boat; kind: number; sunk?: boolean; ghost?: boolean; bad?: boolean }[];
  hits?: number[];
  misses?: number[];
  last?: number | null;
  /** Their boats you sank: drawn charred with a red stroke through. */
  sunk?: { b: Boat; kind: number }[];
  /** The square under the pointer (or tapped once on a phone): crosshair and its name. */
  aim?: number | null;
  stamp?: { text: string; color: string; rot: number } | null;
  sweep?: boolean;
  children?: ReactNode;
};

/** A whole chart: the paper, the boats, the shots, the crosshair. The page lays buttons over the grid for the taps. */
export function Chart({ uid, labels = true, boats = [], hits = [], misses = [], last = null, sunk = [], aim = null, stamp = null, sweep, children }: ChartProps) {
  const m = labels ? MARGIN : MARGIN_BARE;
  const T = N + 2 * m;
  return (
    <svg viewBox={`${-m} ${-m} ${T} ${T}`} aria-hidden="true" style={{ display: "block", width: "100%", height: "100%", overflow: "visible" }}>
      <Paper labels={labels} uid={uid} />
      {boats.map((x, i) => (
        <Ship key={`b${i}`} b={x.b} kind={x.kind} sunk={x.sunk} ghost={x.ghost} bad={x.bad} />
      ))}
      {sunk.map((x, i) => (
        <Ship key={`s${i}`} b={x.b} kind={x.kind} sunk />
      ))}
      {misses.map((c) => (
        <Splash key={`m${c}`} cell={c} last={c === last} />
      ))}
      {hits.map((c) => (
        <Burst key={`h${c}`} cell={c} last={c === last} />
      ))}
      {sunk.map(({ b }, i) => {
        const x2 = b.vertical ? b.c + 1 : b.c + b.len;
        const y2 = b.vertical ? b.r + b.len : b.r + 1;
        return <line key={`x${i}`} x1={b.c + 0.15} y1={b.r + 0.15} x2={x2 - 0.15} y2={y2 - 0.15} stroke={HIT} strokeWidth=".07" strokeLinecap="round" opacity=".85" />;
      })}
      {aim !== null && aim >= 0 && (
        <g pointerEvents="none">
          <rect x={aim % N} y="0" width="1" height={N} fill={HIT} opacity=".07" />
          <rect x="0" y={Math.floor(aim / N)} width={N} height="1" fill={HIT} opacity=".07" />
          <g transform={`translate(${(aim % N) + 0.5} ${Math.floor(aim / N) + 0.5})`} stroke={HIT} fill="none" strokeWidth=".06">
            <circle r=".33" />
            <line x1="-.48" y1="0" x2="-.18" y2="0" />
            <line x1=".18" y1="0" x2=".48" y2="0" />
            <line x1="0" y1="-.48" x2="0" y2="-.18" />
            <line x1="0" y1=".18" x2="0" y2=".48" />
          </g>
          <g transform={`translate(${(aim % N) + 0.5} ${Math.floor(aim / N) - 0.42})`}>
            <rect x="-.42" y="-.26" width=".84" height=".4" rx=".08" fill="#3b2a14" />
            <text y=".05" textAnchor="middle" fontFamily="Figtree, system-ui, sans-serif" fontWeight="800" fontSize=".27" fill="#fff">
              {cellName(aim)}
            </text>
          </g>
        </g>
      )}
      {sweep && (
        <g opacity=".9" pointerEvents="none">
          <circle cx="5" cy="5" r="1.6" fill="none" stroke={SEA} strokeWidth=".04" opacity=".5" />
          <circle cx="5" cy="5" r="3.2" fill="none" stroke={SEA} strokeWidth=".04" opacity=".35" />
          <circle cx="5" cy="5" r="4.8" fill="none" stroke={SEA} strokeWidth=".04" opacity=".25" />
        </g>
      )}
      {stamp && (
        <g transform={`translate(5 4.6) rotate(${stamp.rot})`} opacity=".9" pointerEvents="none">
          <rect x="-2.6" y="-.75" width="5.2" height="1.5" rx=".14" fill="none" stroke={stamp.color} strokeWidth=".13" />
          <rect x="-2.42" y="-.57" width="4.84" height="1.14" rx=".08" fill="none" stroke={stamp.color} strokeWidth=".04" />
          <text y=".33" textAnchor="middle" fontFamily="'Bebas Neue', Impact, sans-serif" fontSize=".95" letterSpacing=".08" fill={stamp.color}>
            {stamp.text}
          </text>
        </g>
      )}
      {children}
    </svg>
  );
}

/** Where the grid sits inside a chart, as a share of its width (the margin on each side). */
export const gridInset = (labels: boolean) => {
  const m = labels ? MARGIN : MARGIN_BARE;
  return m / (N + 2 * m);
};
