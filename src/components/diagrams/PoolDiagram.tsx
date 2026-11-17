import type { PoolDiagram } from "@/content/articles/types";
import { Svg } from "./Diagram";

/*
 * The Pool table in the game's own look (walnut rails, green cloth, brass diamonds and accents), drawn on a
 * 100 × 50 playing area. Ball colours follow the game's set.
 */
const K = 6; // px per unit
const RAIL = 22;
const R = 1.45; // ball radius in units (a little larger than true scale so numbers read)
const BRASS = "#e2b464";
const COLORS: Record<number, string> = {
  1: "#f2c230", 2: "#1f4fbf", 3: "#d23a2a", 4: "#5b2d8c", 5: "#f07a1a", 6: "#127a3e", 7: "#7a1f1f", 8: "#141414",
};
const colorOf = (n: number) => COLORS[n > 8 ? n - 8 : n] ?? "#fff";

/** The 15 rack positions round the foot spot: apex at the spot, rows going away from the head. */
export function rackSpots(cx = 75, cy = 25): [number, number][] {
  const out: [number, number][] = [];
  const dx = R * 2 * Math.sqrt(3) / 2;
  for (let row = 0; row < 5; row++)
    for (let i = 0; i <= row; i++) out.push([cx + row * dx, cy + (i - row / 2) * R * 2]);
  return out;
}

/** The coloured band of a striped ball: the circle between y ± h (no clip paths, so ids never clash on a page). */
function band(cx: number, cy: number, r: number, h: number) {
  const w = Math.sqrt(r * r - h * h);
  return `M ${cx - w} ${cy - h} L ${cx + w} ${cy - h} A ${r} ${r} 0 0 1 ${cx + w} ${cy + h} L ${cx - w} ${cy + h} A ${r} ${r} 0 0 1 ${cx - w} ${cy - h} Z`;
}

function Ball({ n, x, y }: { n: number; x: number; y: number }) {
  const cx = RAIL + x * K;
  const cy = RAIL + y * K;
  const r = R * K;
  const stripe = n > 8;
  return (
    <g>
      <circle cx={cx + 1.5} cy={cy + 2.5} r={r} fill="#000" opacity={0.28} />
      <circle cx={cx} cy={cy} r={r} fill={n === 0 || stripe ? "#f6f1e6" : colorOf(n)} />
      {stripe && <path d={band(cx, cy, r, r * 0.55)} fill={colorOf(n)} />}
      {n > 0 && (
        <>
          <circle cx={cx} cy={cy} r={r * 0.48} fill="#fbf7ee" />
          <text x={cx} y={cy + r * 0.25} textAnchor="middle" fontSize={r * 0.72} fontWeight={800} fill="#16181d">
            {n}
          </text>
        </>
      )}
      {n === 0 && <circle cx={cx + r * 0.25} cy={cy + r * 0.2} r={r * 0.12} fill="#c2352b" />}
      <ellipse cx={cx - r * 0.35} cy={cy - r * 0.42} rx={r * 0.32} ry={r * 0.18} fill="#fff" opacity={0.55} transform={`rotate(-30 ${cx - r * 0.35} ${cy - r * 0.42})`} />
    </g>
  );
}

const POCKETS: [number, number][] = [[0, 0], [50, 0], [100, 0], [0, 50], [50, 50], [100, 50]];

export function Pool({ d, alt }: { d: PoolDiagram; alt: string }) {
  const W = 100 * K + RAIL * 2;
  const H = 50 * K + RAIL * 2;
  const px = (x: number) => RAIL + x * K;
  const balls: [number, number, number][] = [...(d.balls ?? [])];
  if (d.rack) rackSpots().forEach(([x, y], i) => d.rack![i] !== undefined && balls.push([d.rack![i], x, y]));
  const zoom = d.view === "rack";
  const vb = zoom ? `${px(64)} ${px(13)} ${36 * K} ${24 * K}` : `0 0 ${W} ${H}`;
  const tri = rackSpots();
  return (
    <Svg alt={alt} viewBox={vb} maxWidth={zoom ? 460 : 620}>
      <defs>
        <linearGradient id="plWood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6b3a20" />
          <stop offset=".5" stopColor="#4c2714" />
          <stop offset="1" stopColor="#36190c" />
        </linearGradient>
        <radialGradient id="plCloth" cx=".5" cy=".5" r=".7">
          <stop offset="0" stopColor="#2c8a52" />
          <stop offset="1" stopColor="#1a5e36" />
        </radialGradient>
        <marker id="plArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill={BRASS} />
        </marker>
      </defs>
      <rect x={0} y={0} width={W} height={H} rx={18} fill="url(#plWood)" />
      <rect x={RAIL} y={RAIL} width={100 * K} height={50 * K} fill="url(#plCloth)" />
      <rect x={RAIL} y={RAIL} width={100 * K} height={50 * K} fill="none" stroke="#123f25" strokeWidth={5} opacity={0.6} />
      {[12.5, 25, 37.5, 62.5, 75, 87.5].map((x) => (
        <g key={`d${x}`} fill="#f3e6c8">
          <circle cx={px(x)} cy={RAIL / 2} r={2.2} />
          <circle cx={px(x)} cy={H - RAIL / 2} r={2.2} />
        </g>
      ))}
      {[12.5, 25, 37.5].map((y) => (
        <g key={`e${y}`} fill="#f3e6c8">
          <circle cx={RAIL / 2} cy={px(y)} r={2.2} />
          <circle cx={W - RAIL / 2} cy={px(y)} r={2.2} />
        </g>
      ))}
      {d.kitchen && (
        <>
          <rect x={RAIL} y={RAIL} width={25 * K} height={50 * K} fill="#fff" opacity={0.07} />
          <line x1={px(25)} y1={RAIL} x2={px(25)} y2={RAIL + 50 * K} stroke="#f3e6c8" strokeWidth={2} strokeDasharray="7 6" opacity={0.8} />
        </>
      )}
      {d.spots && (
        <g fill="#f3e6c8" opacity={0.85}>
          <circle cx={px(25)} cy={px(25)} r={3} />
          <circle cx={px(75)} cy={px(25)} r={3} />
        </g>
      )}
      {POCKETS.map(([x, y], i) => (
        <g key={`p${i}`}>
          <circle cx={px(x)} cy={px(y)} r={i === 1 || i === 4 ? 15 : 17} fill="#050505" />
          {d.pocket === i && <circle cx={px(x)} cy={px(y)} r={25} fill="none" stroke={BRASS} strokeWidth={3} strokeDasharray="6 5" />}
        </g>
      ))}
      {d.triangle && (
        <path
          d={`M ${px(tri[0][0] - 2.1)} ${px(25)} L ${px(tri[14][0] + 1.9)} ${px(tri[10][1] - 2.6)} L ${px(tri[14][0] + 1.9)} ${px(tri[14][1] + 2.6)} Z`}
          fill="none"
          stroke="#c99a52"
          strokeWidth={5}
          strokeLinejoin="round"
          opacity={0.9}
        />
      )}
      {(d.lines ?? []).map((l, i) => (
        <line
          key={`l${i}`}
          x1={px(l.from[0])}
          y1={px(l.from[1])}
          x2={px(l.to[0])}
          y2={px(l.to[1])}
          stroke={BRASS}
          strokeWidth={3}
          strokeDasharray={l.ghost ? "6 6" : undefined}
          markerEnd="url(#plArrow)"
        />
      ))}
      {balls.map(([n, x, y]) => (
        <Ball key={`b${n}-${x}-${y}`} n={n} x={x} y={y} />
      ))}
      {(d.labels ?? []).map((l, i) => (
        <text key={`t${i}`} x={px(l.x)} y={px(l.y)} textAnchor="middle" fontSize={zoom ? 11 : 15} fontWeight={800} fill="#fbf3dd" stroke="#0d1420" strokeWidth={3} paintOrder="stroke">
          {l.text}
        </text>
      ))}
    </Svg>
  );
}
