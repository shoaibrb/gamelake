/**
 * The "Madang mat" drawings (Shoaib approved the canvas "Yut Nori: start, game, online and chat", 30 Nov 2026): the board is a
 * hanji cloth with a red silk border drawn in ink, the pieces are lacquered 말 in the four colours, the sticks lie on the mat
 * where they fell with the throw stamped in brush, and Throw/Play is a red lacquer button holding the bundle of sticks.
 * All numbers come from the canvas generator (board side S: border 5.5% of S, spots 2.4% / corners 4.3%, pieces 3.3%).
 */

import type { CSSProperties, ReactNode } from "react";
import { CENTRE, spotXY } from "./engine";

export const INK = "#2b2118";
export const HANJI = "#f6eddb";
export const RED = "#b3262b";
export const RED_D = "#7a1418";
export const GOLD = "#d9a441";
/** The players' lacquer: [middle, dark, light]. You blue, then red, gold, jade. */
export const LACQUER: [string, string, string][] = [
  ["#2f5fa8", "#183a72", "#9cc0f0"],
  ["#c0392b", "#7a1a12", "#f6a89c"],
  ["#d99a1e", "#8a5a06", "#ffe08a"],
  ["#2a8a64", "#11543a", "#9fe0c2"],
];
/** The calls written in brush on the stamp and the slips (the sticks' own names). */
export const BRUSH: Record<number, string> = { [-1]: "빽도", 1: "도", 2: "개", 3: "걸", 4: "윷", 5: "모" };

const B = 5.5;
const I = 100 - 2 * B;
/** Where a spot sits on the board, in % of its side. */
export const at = (i: number): [number, number] => {
  const [x, y] = spotXY(i);
  return [B + (x / 100) * I, B + (y / 100) * I];
};
const BIG = new Set([0, 5, 10, 15, CENTRE]);
const LINES: [number, number][] = [
  [0, 5],
  [5, 10],
  [10, 15],
  [15, 0],
  [5, 15],
  [10, 0],
];

/** The cloth: silk border, hanji, ink lines, the 29 spots and the 출발 tag. `path` = the dashed way a piece would go. */
export function BoardCloth({ uid, path, last }: { uid: string; path?: number[] | null; last?: number | null }) {
  const R = 4.3;
  const r = 2.4;
  const lw = 0.45;
  const [sx, sy] = at(0);
  return (
    <svg className="ynCloth" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <pattern id={`${uid}fib`} width="7.7" height="7.7" patternUnits="userSpaceOnUse">
          <path
            d="M.6 1.3q1.2-.6 2.1.2M4.2 3.8q1 .8 2.3.2M1.5 6q.8-.4 1.7.4M5.2 1q.6.6 1.5.4M2.9 2.9q-.4.8.2 1.3M6.3 5.8q-.6.8-.2 1.5"
            stroke="rgba(150,110,60,.2)"
            strokeWidth=".2"
            fill="none"
          />
        </pattern>
        <linearGradient id={`${uid}silk`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#cf3a38" />
          <stop offset=".5" stopColor={RED} />
          <stop offset="1" stopColor={RED_D} />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="100" height="100" rx="1.2" fill={`url(#${uid}silk)`} />
      <rect x={B * 0.35} y={B * 0.35} width={100 - B * 0.7} height={100 - B * 0.7} rx=".6" fill="none" stroke={GOLD} strokeWidth=".3" opacity=".9" />
      <rect x={B} y={B} width={I} height={I} fill={HANJI} />
      <rect x={B} y={B} width={I} height={I} fill={`url(#${uid}fib)`} />
      {LINES.map(([a, b]) => {
        const [x1, y1] = at(a);
        const [x2, y2] = at(b);
        return <line key={`${a}-${b}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth={lw} strokeLinecap="round" opacity=".82" />;
      })}
      {path && path.length > 1 && (
        <path
          d={`M${path.map((i) => at(i).map((v) => v.toFixed(2)).join(" ")).join(" L")}`}
          fill="none"
          stroke={RED}
          strokeWidth={lw * 2.2}
          strokeDasharray=".4 1.6"
          strokeLinecap="round"
        />
      )}
      {Array.from({ length: 29 }, (_, i) => {
        const [x, y] = at(i);
        return BIG.has(i) ? (
          <g key={i}>
            <circle cx={x} cy={y} r={R} fill={i === CENTRE ? "#f3d7a6" : HANJI} stroke={INK} strokeWidth={lw * 1.3} />
            <circle cx={x} cy={y} r={R * 0.68} fill="none" stroke={RED} strokeWidth={lw * 1.1} />
          </g>
        ) : (
          <circle key={i} cx={x} cy={y} r={r} fill={HANJI} stroke={INK} strokeWidth={lw * 1.1} />
        );
      })}
      {last != null && last >= 0 && (
        <circle cx={at(last)[0]} cy={at(last)[1]} r={5.1} fill="none" stroke={INK} strokeWidth=".3" strokeDasharray=".6 .6" opacity=".6" />
      )}
      <g transform={`translate(${(sx - R * 3.2).toFixed(2)} ${(sy - R * 2.3).toFixed(2)}) rotate(-6)`}>
        <rect width={R * 1.9} height={R * 1.25} rx=".6" fill={RED} />
        <text x={R * 0.95} y={R * 0.88} textAnchor="middle" fontFamily="'Nanum Brush Script', cursive" fontSize={R * 1.05} fill="#fff">
          출발
        </text>
      </g>
    </svg>
  );
}

/** One lacquered 말 seen at an angle (and the stack under it when several ride together). */
export function Mal({ seat, n = 1, ghost }: { seat: number; n?: number; ghost?: boolean }) {
  const [m, d, l] = LACQUER[seat] ?? LACQUER[0];
  const id = `ynm${seat}`;
  return (
    <svg className="ynMal" viewBox="-1.3 -1.35 2.6 2.6" aria-hidden="true" style={ghost ? { opacity: 0.45 } : undefined}>
      <defs>
        <radialGradient id={id} cx=".38" cy=".3" r=".8">
          <stop offset="0" stopColor={l} />
          <stop offset=".55" stopColor={m} />
          <stop offset="1" stopColor={d} />
        </radialGradient>
      </defs>
      <ellipse cx="0" cy=".5" rx="1.05" ry=".5" fill="#000" opacity=".3" />
      {n > 1 && <ellipse cx="0" cy=".38" rx="1" ry=".5" fill={d} />}
      <ellipse cx="0" cy=".18" rx="1" ry=".62" fill={d} />
      <ellipse cx="0" cy="0" rx="1" ry=".62" fill={`url(#${id})`} />
      <ellipse cx="0" cy="0" rx=".6" ry=".36" fill="none" stroke="#fff" strokeWidth=".1" opacity=".85" />
      <ellipse cx="-.3" cy="-.22" rx=".3" ry=".12" fill="#fff" opacity=".45" />
      {n > 1 && (
        <g transform="translate(0 -.28)">
          <circle r=".42" fill={d} stroke="#fff" strokeWidth=".07" />
          <text y=".15" textAnchor="middle" fontFamily="Figtree, system-ui, sans-serif" fontWeight="800" fontSize=".44" fill="#fff">
            ×{n}
          </text>
        </g>
      )}
    </svg>
  );
}

/** A yut stick seen from above: the flat side pale with the cut marks (stick 0's carries the red back-do mark), the round
 *  side bark-brown. */
function Stick({ x, y, a, flat, mark }: { x: number; y: number; a: number; flat: boolean; mark: boolean }) {
  const L = 150;
  const T = 26;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      <g className="ynStick">
        <rect x={-L / 2 + 4} y={-T / 2 + 7} width={L} height={T} rx={T / 2} fill="#3a2410" opacity=".28" />
        {flat ? (
          <>
            <rect x={-L / 2} y={-T / 2} width={L} height={T} rx={T / 2} fill="#f2dfb4" stroke="#8a5a26" strokeWidth="2" />
            {[-38, 0, 38].map((dx) => (
              <path key={dx} d={`M${dx - 6} -6 l12 12 M${dx + 6} -6 l-12 12`} stroke="#7a4a1c" strokeWidth="2.2" strokeLinecap="round" />
            ))}
            {mark && <circle cx={L / 2 - 16} cy="0" r="5" fill={RED} />}
          </>
        ) : (
          <>
            <rect x={-L / 2} y={-T / 2} width={L} height={T} rx={T / 2} fill="#9a6532" stroke="#5a3612" strokeWidth="2" />
            <rect x={-L / 2 + 8} y={-T / 2 + 4} width={L - 16} height={T * 0.28} rx="3" fill="#c48b4e" opacity=".75" />
            <path d={`M${-L / 2 + 20} 5 q30 -3 60 1 t50 0`} stroke="#5a3612" strokeWidth="1.4" fill="none" opacity=".6" />
          </>
        )}
      </g>
    </g>
  );
}
const STICKS: [number, number, number][] = [
  [0.28, 0.26, -18],
  [0.66, 0.2, 12],
  [0.32, 0.62, 24],
  [0.72, 0.58, -8],
];

/** The open mat where the sticks lie, with the throw stamped in red brush over them. `call` null = no stamp. */
export function ThrowZone({ flat, call, tumble, back, k }: { flat: boolean[]; call: number | null; tumble: boolean; back: boolean; k: number }) {
  const w = 300;
  const h = 220;
  return (
    <svg className="ynZone" viewBox={`0 0 ${w} ${h}`} data-tumble={tumble || undefined} aria-hidden="true" key={k}>
      {STICKS.map(([px, py, a], i) => (
        <Stick key={i} x={w * px} y={h * py} a={a} flat={!!flat[i]} mark={back && i === 0} />
      ))}
      {call !== null && !tumble && (
        <g className="ynStamp" transform={`translate(${w * 0.5} ${h * 0.43}) rotate(-6)`}>
          <circle r="56" fill={RED} opacity=".93" />
          <circle r="50" fill="none" stroke="#fff" strokeWidth="1.6" opacity=".6" />
          <text y={BRUSH[call].length > 1 ? 18 : 22} textAnchor="middle" fontFamily="'Nanum Brush Script', cursive" fontSize={BRUSH[call].length > 1 ? 56 : 78} fill="#fff">
            {BRUSH[call]}
          </text>
        </g>
      )}
    </svg>
  );
}

/** The bundle of four sticks tied with a gold band (inside the red lacquer Play / Throw button). */
export function Bundle() {
  return (
    <svg viewBox="-40 -40 80 80" aria-hidden="true">
      {[0, 1, 2, 3].map((k) => (
        <rect
          key={k}
          x={-30 + k * 15}
          y="-30"
          width="11"
          height="52"
          rx="5.5"
          fill={k % 2 === 0 ? "#f2dfb4" : "#c48b4e"}
          stroke="#5a3612"
          strokeWidth="1.4"
          transform={`rotate(${(k - 1.5) * 7} ${-24 + k * 15} 0)`}
        />
      ))}
      <rect x="-34" y="-2" width="68" height="9" rx="3" fill={GOLD} stroke="#7a5420" strokeWidth="1.2" />
    </svg>
  );
}

/** The twisted straw rope (geumjul) the players' tags hang from. */
export function Rope() {
  return <div className="ynRope" aria-hidden="true" />;
}

/** A player's slots on their tag: filled = waiting, ring = on the board, gold tick = home. */
export function Slots({ seat, wait, on, home }: { seat: number; wait: number; on: number; home: number }) {
  const [m, d, l] = LACQUER[seat] ?? LACQUER[0];
  const out: ReactNode[] = [];
  for (let k = 0; k < wait; k++)
    out.push(<i key={`w${k}`} data-k="wait" style={{ background: `radial-gradient(circle at 36% 30%, ${l}, ${m} 55%, ${d})` } as CSSProperties} />);
  for (let k = 0; k < on; k++) out.push(<i key={`o${k}`} data-k="on" style={{ borderColor: m } as CSSProperties} />);
  for (let k = 0; k < home; k++)
    out.push(
      <i key={`h${k}`} data-k="home">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#3a2410" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </i>,
    );
  return <span className="ynSlots">{out}</span>;
}
