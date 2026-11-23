import type { KiteDiagram } from "@/content/articles/types";
import { Svg } from "./Diagram";

/*
 * Kite Fight's guide pictures in the game's own look: a golden-hour sky with soft cloud banks, strings as fine cotton lines
 * whose last part (the neck) is gold, kites with two-tone sails and dark spars, spools, snip marks and arrows.
 */
const PAINT = [
  ["#ef6a4a", "#b83a2a", "#2f3a6b"],
  ["#3b8fd9", "#1f5ea3", "#f2b632"],
  ["#f2b632", "#c47f14", "#b8322f"],
  ["#8a5cd6", "#5a3399", "#ffd37a"],
  ["#22a58f", "#11705f", "#ef6a4a"],
  ["#e2578f", "#a52c5f", "#2b2d55"],
  ["#f4efe4", "#c9bfa9", "#d23f35"],
  ["#2c3352", "#171b30", "#e8b04a"],
];
const SHAPES: [number, number][][] = [
  [[0, -0.5], [0.4, -0.13], [0, 0.5], [-0.4, -0.13]],
  [[0, -0.5], [0.47, 0], [0, 0.5], [-0.47, 0]],
  [[0, -0.5], [0.4, -0.25], [0.4, 0.25], [0, 0.5], [-0.4, 0.25], [-0.4, -0.25]],
];
const K = 30;

function splitNeck(path: [number, number][], neck: number): [[number, number][], [number, number][]] {
  let run = 0;
  for (let i = path.length - 1; i > 0; i--) {
    const sl = Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]);
    if (run + sl >= neck) {
      const t = (neck - run) / sl;
      const p: [number, number] = [path[i][0] + (path[i - 1][0] - path[i][0]) * t, path[i][1] + (path[i - 1][1] - path[i][1]) * t];
      return [[...path.slice(0, i), p], [p, ...path.slice(i)]];
    }
    run += sl;
  }
  return [[], path];
}

export function Kites({ d, alt }: { d: KiteDiagram; alt: string }) {
  const w = d.w ?? 400;
  const h = d.h ?? 240;
  const neck = d.neck ?? 70;
  const uid = `kt${w}x${h}${d.kites.length}${d.kites[0]?.x ?? 0}`;
  const pts = (p: [number, number][]) => p.map((q) => q.join(",")).join(" ");
  return (
    <Svg alt={alt} viewBox={`0 0 ${w} ${h}`} maxWidth={Math.min(640, w * 1.5)}>
      <defs>
        <linearGradient id={`${uid}a`} x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor="#fad5a2" />
          <stop offset="0.55" stopColor="#f4b48a" />
          <stop offset="1" stopColor="#e3988a" />
        </linearGradient>
        <radialGradient id={`${uid}s`} cx="0.06" cy="0.02" r="0.9">
          <stop offset="0" stopColor="#fff6dc" stopOpacity="0.85" />
          <stop offset="0.45" stopColor="#ffe2aa" stopOpacity="0.2" />
          <stop offset="1" stopColor="#ffd6a0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}c`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fffaf0" />
          <stop offset="0.5" stopColor="#fbe9dc" />
          <stop offset="1" stopColor="#e2b9c2" />
        </linearGradient>
        <filter id={`${uid}b`} x="-20%" y="-40%" width="140%" height="180%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
      <rect width={w} height={h} rx={14} fill={`url(#${uid}a)`} />
      <rect width={w} height={h} rx={14} fill={`url(#${uid}s)`} />
      {[
        [w * 0.22, h * 0.78, 90],
        [w * 0.74, h * 0.3, 110],
        [w * 0.6, h * 0.9, 70],
      ].map(([cx, cy, rx], i) => (
        <g key={i}>
          <ellipse cx={cx + 10} cy={cy + 12} rx={rx} ry={rx * 0.24} fill="#965c78" opacity="0.18" filter={`url(#${uid}b)`} />
          <ellipse cx={cx} cy={cy} rx={rx} ry={rx * 0.26} fill={`url(#${uid}c)`} filter={`url(#${uid}b)`} />
        </g>
      ))}
      {(d.spools ?? []).map(([x, y, gold], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <rect x={-5} y={-5} width={10} height={10} rx={1.5} fill={gold ? "#ffd56a" : "#fffaf2"} stroke={gold ? "#b97716" : "#c4aea8"} strokeWidth="0.8" />
          <ellipse cx={0} cy={-5} rx={7} ry={2.4} fill="#d9a86a" />
          <ellipse cx={0} cy={5} rx={7} ry={2.4} fill="#b17a43" />
        </g>
      ))}
      {d.kites.map((k, i) => {
        if (!k.path || k.path.length < 2) return null;
        const [body, nk] = splitNeck(k.path, neck);
        return (
          <g key={i} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={k.cut ? 0.55 : 1}>
            <polyline points={pts(k.path)} stroke="#6a3c52" strokeOpacity="0.14" strokeWidth="2.6" transform="translate(5 7)" />
            {body.length > 1 && <polyline points={pts(body)} stroke="#fffaf0" strokeOpacity="0.55" strokeWidth="4" />}
            {body.length > 1 && <polyline points={pts(body)} stroke={PAINT[k.paint % 8][0]} strokeWidth="1.5" />}
            {!k.cut && <polyline points={pts(nk)} stroke="#ffe7a8" strokeOpacity="0.7" strokeWidth="6" />}
            {!k.cut && <polyline points={pts(nk)} stroke="#d49a2c" strokeWidth="2" />}
          </g>
        );
      })}
      {(d.arrows ?? []).map(([a, b], i) => {
        const an = Math.atan2(b[1] - a[1], b[0] - a[0]);
        const hx = b[0] - Math.cos(an) * 9;
        const hy = b[1] - Math.sin(an) * 9;
        return (
          <g key={i} stroke="#4a2e3a" strokeWidth="2" fill="#4a2e3a" strokeLinecap="round">
            <line x1={a[0]} y1={a[1]} x2={hx} y2={hy} strokeDasharray="5 5" />
            <polygon points={`${b[0]},${b[1]} ${hx - Math.sin(an) * 5},${hy + Math.cos(an) * 5} ${hx + Math.sin(an) * 5},${hy - Math.cos(an) * 5}`} stroke="none" />
          </g>
        );
      })}
      {d.kites.map((k, i) => {
        const shp = SHAPES[k.shape ?? 0];
        const [base, deep, acc] = PAINT[k.paint % 8];
        const poly = shp.map(([x, y]) => `${x * K},${y * K}`).join(" ");
        return (
          <g key={i} transform={`translate(${k.x} ${k.y}) rotate(${k.ang + (k.cut ? 40 : 0)}) scale(${k.cut ? 0.8 : 1})`} opacity={k.cut ? 0.7 : 1}>
            <polygon points={poly} fill="#5a3428" opacity="0.18" transform="translate(6 8)" />
            <polygon points={poly} fill={base} stroke={deep} strokeWidth="1.4" strokeLinejoin="round" />
            <polygon points={`0,${-0.5 * K} ${0.17 * K},${-0.34 * K} 0,${-0.28 * K} ${-0.17 * K},${-0.34 * K}`} fill={acc} />
            <polygon points={`${shp[1][0] * K},${shp[1][1] * K} 0,${0.5 * K} ${-shp[1][0] * K},${shp[1][1] * K} 0,0`} fill={deep} opacity="0.35" />
            <line x1={0} y1={-0.5 * K} x2={0} y2={0.5 * K} stroke="#2a2730" strokeWidth="1.6" />
            <line x1={shp[shp.length - 1][0] * K} y1={shp[1][1] * K} x2={shp[1][0] * K} y2={shp[1][1] * K} stroke="#2a2730" strokeWidth="1.6" />
            {k.label && (
              <g transform={`rotate(${-(k.ang + (k.cut ? 40 : 0))})`}>
                <rect x={-k.label.length * 3.3 - 8} y={-K * 0.9 - 14} width={k.label.length * 6.6 + 16} height={16} rx={8} fill={k.label === "You" ? "#4a2e3a" : "#fff8f0"} />
                <text x={0} y={-K * 0.9 - 2.5} textAnchor="middle" fontSize={10.5} fontWeight={800} fill={k.label === "You" ? "#fff4e0" : "#4a2e3a"}>
                  {k.label}
                </text>
              </g>
            )}
          </g>
        );
      })}
      {(d.marks ?? []).map((m, i) => (
        <g key={i} transform={`translate(${m.x} ${m.y})`}>
          <circle r={m.kind === "cut" ? 11 : 8} fill="#fff8f0" stroke={m.kind === "cut" ? "#c0392b" : "#7a4a2a"} strokeWidth="2" />
          <path d="M-4 -4 L4 4 M4 -4 L-4 4" stroke={m.kind === "cut" ? "#c0392b" : "#7a4a2a"} strokeWidth="2.2" strokeLinecap="round" />
        </g>
      ))}
    </Svg>
  );
}
