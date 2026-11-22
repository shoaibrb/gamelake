import type { PenaltyDiagram } from "@/content/articles/types";
import { Svg } from "./Diagram";

/*
 * Penalty Shootout's goal in the game's own "Floodlit Final" look: navy night, a floodlight glow, turf in mown bands,
 * white posts and net, amber swipes and targets (the game's #ffb547). Field 100 × 70 units, K px a unit.
 */
const K = 7;
const AMBER = "#ffb547";
const INK = "#f4f6fb";
const GL = 14, GR = 86, BAR = 12, LINE = 48;
const u = (v: number) => v * K;

/** A bowed path from a to b: the middle pushed `bend` units sideways (positive = to the right of travel). */
function bow(a: [number, number], b: [number, number], bend = 0): string {
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const l = Math.hypot(dx, dy) || 1;
  const cx = mx + (-dy / l) * bend, cy = my + (dx / l) * bend;
  return `M ${u(a[0])} ${u(a[1])} Q ${u(cx)} ${u(cy)} ${u(b[0])} ${u(b[1])}`;
}

function Keeper({ x, dive, early }: { x: number; dive?: "left" | "right"; early?: boolean }) {
  // a simple figure in the keeper's yellow kit: standing, or stretched out low to one side
  const s = dive === "left" ? -1 : dive === "right" ? 1 : 0;
  const cx = u(x), base = u(LINE);
  if (!s)
    return (
      <g opacity={early ? 0.55 : 1}>
        <rect x={cx - 11} y={base - 74} width={22} height={34} rx={8} fill="#ffd23f" />
        <circle cx={cx} cy={base - 84} r={9} fill="#e9b48a" />
        <path d={`M ${cx - 10} ${base - 66} L ${cx - 30} ${base - 82} M ${cx + 10} ${base - 66} L ${cx + 30} ${base - 82}`} stroke="#ffd23f" strokeWidth={8} strokeLinecap="round" />
        <path d={`M ${cx - 6} ${base - 42} L ${cx - 12} ${base} M ${cx + 6} ${base - 42} L ${cx + 12} ${base}`} stroke="#151a24" strokeWidth={9} strokeLinecap="round" />
      </g>
    );
  return (
    <g transform={`translate(${cx} ${base - 46}) rotate(${s * 62})`} opacity={early ? 0.55 : 1}>
      <rect x={-11} y={-28} width={22} height={34} rx={8} fill="#ffd23f" />
      <circle cx={0} cy={-38} r={9} fill="#e9b48a" />
      <path d="M -8 -22 L -10 -58 M 8 -22 L 10 -58" stroke="#ffd23f" strokeWidth={8} strokeLinecap="round" />
      <path d="M -6 4 L -10 40 M 6 4 L 12 38" stroke="#151a24" strokeWidth={9} strokeLinecap="round" />
    </g>
  );
}

export function Penalty({ d, alt }: { d: PenaltyDiagram; alt: string }) {
  const W = u(100), H = u(70);
  return (
    <Svg alt={alt} viewBox={`0 0 ${W} ${H}`} maxWidth={620}>
      <defs>
        <linearGradient id="pkSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#050912" />
          <stop offset="1" stopColor="#0b1735" />
        </linearGradient>
        <radialGradient id="pkGlow" cx=".5" cy="0" r=".8">
          <stop offset="0" stopColor="#fff6e6" stopOpacity=".22" />
          <stop offset="1" stopColor="#fff6e6" stopOpacity="0" />
        </radialGradient>
        <pattern id="pkNet" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M 0 0 L 10 10 M 10 0 L 0 10" stroke={INK} strokeOpacity=".28" strokeWidth="1" />
        </pattern>
        <marker id="pkArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill={AMBER} />
        </marker>
      </defs>
      <rect width={W} height={H} fill="url(#pkSky)" />
      <rect width={W} height={H} fill="url(#pkGlow)" />
      {/* LED boards behind the goal */}
      <rect x={0} y={u(LINE - 7)} width={W} height={u(4)} fill="#0b1326" />
      {/* turf in mown bands */}
      {Array.from({ length: 6 }, (_, i) => (
        <rect key={i} x={0} y={u(LINE + (i * 22) / 6)} width={W} height={u(22 / 6) + 1} fill={i % 2 ? "#2d7a3e" : "#348a47"} />
      ))}
      <line x1={0} y1={u(LINE)} x2={W} y2={u(LINE)} stroke={INK} strokeWidth={3} opacity={0.9} />
      {/* the goal: net, then the frame */}
      <rect x={u(GL)} y={u(BAR)} width={u(GR - GL)} height={u(LINE - BAR)} fill="#0a1426" opacity={0.6} />
      <rect x={u(GL)} y={u(BAR)} width={u(GR - GL)} height={u(LINE - BAR)} fill="url(#pkNet)" />
      {d.zones &&
        [0, 1].map((r) =>
          [0, 1, 2].map((c) => (
            <rect
              key={`${r}${c}`}
              x={u(GL + (c * (GR - GL)) / 3)}
              y={u(BAR + (r * (LINE - BAR)) / 2)}
              width={u((GR - GL) / 3)}
              height={u((LINE - BAR) / 2)}
              fill="none"
              stroke={INK}
              strokeOpacity={0.4}
              strokeDasharray="6 6"
            />
          )),
        )}
      {d.corners &&
        [GL, GR - 14].map((x) => <rect key={x} x={u(x)} y={u(BAR)} width={u(14)} height={u(12)} fill={AMBER} opacity={0.28} />)}
      <path d={`M ${u(GL)} ${u(LINE)} V ${u(BAR)} H ${u(GR)} V ${u(LINE)}`} fill="none" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      {d.keeper && <Keeper {...d.keeper} />}
      {d.kicker && (
        <path d={`M ${u(d.kicker.x)} ${u(69)} L ${u(49)} ${u(63)}`} stroke={INK} strokeOpacity={0.6} strokeWidth={4} strokeDasharray="3 8" strokeLinecap="round" />
      )}
      {(d.flights ?? []).map((f, i) => (
        <path key={`f${i}`} d={bow(f.from, f.to, f.bend ?? (f.lob ? -8 : 0))} fill="none" stroke={INK} strokeWidth={3} strokeDasharray="8 7" opacity={0.85} />
      ))}
      {(d.rings ?? []).map(([x, y], i) => (
        <circle key={`r${i}`} cx={u(x)} cy={u(y)} r={20} fill="none" stroke={AMBER} strokeWidth={5} />
      ))}
      {/* the ball on the spot */}
      <circle cx={u(50)} cy={u(62)} r={13} fill="#f4f6fb" stroke="#0b1326" strokeWidth={2} />
      <path d={`M ${u(50)} ${u(62) - 5} l 5 3.5 l -2 6 h -6 l -2 -6 z`} fill="#0b1326" />
      {(d.swipes ?? []).map((sw, i) => (
        <g key={`s${i}`}>
          <path d={bow(sw.from, sw.to, sw.bend ?? 0)} fill="none" stroke={AMBER} strokeWidth={9} strokeLinecap="round" markerEnd="url(#pkArrow)" opacity={0.95} />
          {sw.label && (
            <text x={u(sw.to[0])} y={u(sw.to[1]) - 16} textAnchor="middle" fontSize={20} fontWeight={800} fill={AMBER}>
              {sw.label}
            </text>
          )}
        </g>
      ))}
      {(d.labels ?? []).map((l, i) => (
        <text key={`l${i}`} x={u(l.x)} y={u(l.y)} textAnchor="middle" fontSize={l.small ? 17 : 22} fontWeight={800} fill={INK} stroke="#050912" strokeWidth={4} paintOrder="stroke">
          {l.text}
        </text>
      ))}
    </Svg>
  );
}
