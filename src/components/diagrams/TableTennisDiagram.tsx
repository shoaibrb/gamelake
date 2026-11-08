import type { TableTennisDiagram } from "@/content/articles/types";
import { HIT_BACK, NET_H, STEP, STYLES, TL, TW, newMatch, stepBall, strike, type Ball } from "@/games/pingpong/tt/engine";
import { proj } from "@/games/pingpong/tt/draw";
import { Svg } from "./Diagram";

/*
 * Ping Pong's realistic table tennis in its Neon Club look, for the guides. "3d" is the game's own view from
 * behind your paddle (the same projection as the game); "side" looks at the table from the side to compare
 * spins. Every shot is traced with the game's engine (strike + stepBall), so the arcs, bounces and landing
 * spots are exactly what the game does.
 */
const CYAN = "#3EE6FF";
const PINK = "#FF3EC8";
const LIME = "#C8F53B";
const ORANGE = "#FF8A3E";
const COL = { lime: LIME, pink: PINK, cyan: CYAN, orange: ORANGE } as const;

type Trace = { pts: { x: number; y: number; z: number }[]; bounces: { x: number; z: number }[]; out: boolean };

/** A shot from side `side`'s paddle at (x, z), traced until it passes the far end or lands off the table. */
function trace(side: 0 | 1, x: number, z: number, u: number, top: number, curve: number, tail?: number): Trace {
  const m = newMatch("medium", STYLES.medium, 1, 0);
  m.phase = "rally";
  m.ball = { x, y: 24, z, vx: 0, vy: 0, vz: 0, top: 0, curve: 0 };
  strike(m, side, u, top, curve, side === 0 ? 0.82 : STYLES.medium.pace, false);
  const b: Ball = m.ball;
  const pts = [{ x: b.x, y: b.y, z: b.z }];
  const bounces: { x: number; z: number }[] = [];
  let out = false;
  let after = -1;
  for (let n = 0; n < 400; n++) {
    const r = stepBall(b, STEP);
    if (n % 3 === 0) pts.push({ x: b.x, y: b.y, z: b.z });
    if (r === "bounce") {
      bounces.push({ x: b.x, z: b.z });
      if (after < 0) after = n;
    }
    // a short way past the bounce is enough to show where it goes
    if (after >= 0 && n - after > (tail ?? 22)) break;
    if (r === "floor" || r === "net") {
      out = true;
      break;
    }
    if (b.y < -10 && (Math.abs(b.x) > TW / 2 || b.z > TL || b.z < 0)) {
      out = true;
      break;
    }
    if (side === 0 ? b.z > TL + 50 : b.z < -50) break;
  }
  pts.push({ x: b.x, y: b.y, z: b.z });
  return { pts, bounces, out };
}

const poly = (pts: [number, number][]) => pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

/** A paddle seen from behind (3D view). */
function Paddle({ x, z, rim, rubber, ghost }: { x: number; z: number; rim: string; rubber: string; ghost?: boolean }) {
  const [px, py, k] = proj(x, 24, z);
  const r = 21 * k;
  if (ghost)
    return <ellipse cx={px} cy={py} rx={r} ry={r * 0.92} fill="none" stroke={LIME} strokeWidth={2} strokeDasharray="5 4" />;
  return (
    <g>
      <rect x={px - r * 0.22} y={py + r * 0.62} width={r * 0.44} height={r * 1.1} rx={r * 0.18} fill="#C8915A" />
      <ellipse cx={px} cy={py} rx={r} ry={r * 0.92} fill="#0A0A14" />
      <ellipse cx={px} cy={py - r * 0.04} rx={r * 0.93} ry={r * 0.85} fill={rubber} stroke={rim} strokeWidth={Math.max(1.5, r * 0.08)} />
      <ellipse cx={px - r * 0.28} cy={py - r * 0.36} rx={r * 0.4} ry={r * 0.2} fill="#fff" opacity={0.22} />
    </g>
  );
}

function Table3d() {
  const c = [proj(-TW / 2, 0, 0), proj(TW / 2, 0, 0), proj(TW / 2, 0, TL), proj(-TW / 2, 0, TL)].map(([x, y]) => [x, y] as [number, number]);
  const m0 = proj(0, 0, 0);
  const m1 = proj(0, 0, TL);
  const na = proj(-TW / 2 - 15, 0, TL / 2);
  const nb = proj(TW / 2 + 15, 0, TL / 2);
  const na2 = proj(-TW / 2 - 15, NET_H, TL / 2);
  const nb2 = proj(TW / 2 + 15, NET_H, TL / 2);
  return (
    <g>
      <polygon points={poly(c)} fill="#211052" />
      <polygon points={poly(c)} fill="none" stroke={CYAN} strokeWidth={7} opacity={0.3} />
      <polygon points={poly(c)} fill="none" stroke={CYAN} strokeWidth={2.5} />
      <line x1={m0[0]} y1={m0[1]} x2={m1[0]} y2={m1[1]} stroke={PINK} strokeWidth={1.4} />
      <polygon points={poly([[na[0], na[1]], [nb[0], nb[1]], [nb2[0], nb2[1]], [na2[0], na2[1]]])} fill={PINK} opacity={0.14} />
      <line x1={na2[0]} y1={na2[1]} x2={nb2[0]} y2={nb2[1]} stroke="#FFE0F6" strokeWidth={2} />
      <rect x={na[0] - 2.5} y={na2[1] - 2} width={5} height={na[1] - na2[1] + 4} fill={PINK} />
      <rect x={nb[0] - 2.5} y={nb2[1] - 2} width={5} height={nb[1] - nb2[1] + 4} fill={PINK} />
    </g>
  );
}

function Path3d({ t, color }: { t: Trace; color: string }) {
  const pts = t.pts.map((p) => proj(p.x, p.y, p.z)).map(([x, y]) => [x, y] as [number, number]);
  const last = t.pts[t.pts.length - 1];
  return (
    <g>
      <polyline points={poly(pts)} fill="none" stroke={color} strokeWidth={6} opacity={0.18} strokeLinecap="round" />
      <polyline points={poly(pts)} fill="none" stroke={color} strokeWidth={2} strokeDasharray="2 4" strokeLinecap="round" />
      {t.bounces.map((b, i) => {
        const [x, y, k] = proj(b.x, 0, b.z);
        return <ellipse key={i} cx={x} cy={y} rx={9 * k * 2} ry={3.4 * k * 2} fill="none" stroke={color} strokeWidth={2.2} />;
      })}
      {t.out && (() => {
        const [x, y] = proj(last.x, Math.max(0, last.y), last.z);
        return <text x={x} y={y - 6} textAnchor="middle" fontSize={11} fontWeight={800} fill={ORANGE}>✕</text>;
      })()}
    </g>
  );
}

export function TableTennis({ d, alt }: { d: TableTennisDiagram; alt: string }) {
  if (d.view === "side") return <Side d={d} alt={alt} />;
  const you = { x: d.you?.x ?? 0, z: d.you?.z ?? -30 };
  const shots = (d.zones ? [-1.15, -0.55, 0, 0.55, 1.15].map((u) => ({ u, top: 0, curve: 0, color: Math.abs(u) > 1 ? "orange" : Math.abs(u) > 0.3 ? "cyan" : "lime" })) : (d.shots ?? [])) as {
    u: number;
    top?: number;
    curve?: number;
    color?: keyof typeof COL;
  }[];
  const incoming = d.incoming ? trace(1, d.incoming.x, TL + HIT_BACK, d.incoming.u, d.incoming.top ?? 0, 0, 200) : null;
  // meeting an incoming ball: your paddle goes where it crosses your paddle's depth after the bounce
  if (incoming && d.incoming?.meet) {
    const hit = incoming.pts.find((p, i) => i > 0 && p.z <= you.z && incoming.bounces.length > 0 && p.z < incoming.bounces[0].z);
    if (hit) you.x = hit.x;
    const cut = incoming.pts.findIndex((p) => p.z <= you.z);
    if (cut > 0) incoming.pts.length = cut + 1;
  }
  const traced = shots.map((s) => trace(0, you.x, you.z, s.u, s.top ?? 0, s.curve ?? 0));
  const all = [...traced, ...(incoming ? [incoming] : [])].flatMap((t) => t.pts.map((p) => proj(p.x, p.y, p.z)[1]));
  // the frame: from the highest point of the shots (or the far paddle) down to just below your paddle
  const top = Math.min(proj(0, 60, TL + HIT_BACK)[1], ...all) - 10;
  const [, py, pk] = proj(you.x, 24, you.z);
  const bottom = Math.max(proj(0, 0, 0)[1] + 12, py + 21 * pk * 1.9);
  const left = proj(-TW / 2 - 12, 0, 0)[0];
  const right = proj(TW / 2 + 12, 0, 0)[0];
  return (
    <Svg alt={alt} viewBox={`${left} ${top} ${right - left} ${bottom - top}`} maxWidth={d.maxWidth ?? 380}>
      <defs>
        <radialGradient id="ttBg" cx="50%" cy="30%" r="80%">
          <stop offset="0" stopColor="#2A0E5A" />
          <stop offset="1" stopColor="#0A0320" />
        </radialGradient>
      </defs>
      <rect x={left} y={top} width={right - left} height={bottom - top} rx={14} fill="url(#ttBg)" />
      <Table3d />
      {d.rival !== null && <Paddle x={d.rival ?? 0} z={TL + HIT_BACK} rim={PINK} rubber="#1A0A24" />}
      {incoming && <Path3d t={incoming} color={PINK} />}
      <Paddle x={you.x} z={you.z} rim={CYAN} rubber="#C21E50" />
      {traced.map((t, i) => (
        <Path3d key={i} t={t} color={COL[shots[i].color ?? "lime"]} />
      ))}
      {d.ghost && <Paddle x={d.ghost.x} z={d.ghost.z} rim={LIME} rubber="none" ghost />}
      {incoming && d.incoming?.meet && <Paddle x={you.x} z={you.z} rim={LIME} rubber="none" ghost />}
    </Svg>
  );
}

/** Side view: the table's length left to right, height up; shots from your paddle traced to the far end. */
function Side({ d, alt }: { d: TableTennisDiagram; alt: string }) {
  const k = 1.25;
  const z0 = -50;
  const z1 = TL + 60;
  const shots0 = (d.shots ?? []) as { u: number; top?: number }[];
  const peak = Math.max(40, ...shots0.flatMap((s) => trace(0, 0, d.you?.z ?? -HIT_BACK, s.u, s.top ?? 0, 0).pts.map((p) => p.y)));
  const H = Math.round(peak * k + 80);
  const X = (z: number) => (z - z0) * k;
  const Y = (y: number) => H - 46 - y * k;
  const you = { x: 0, z: d.you?.z ?? -HIT_BACK };
  const shots = (d.shots ?? []) as { u: number; top?: number; curve?: number; color?: keyof typeof COL; label?: string }[];
  const w = (z1 - z0) * k;
  return (
    <Svg alt={alt} viewBox={`0 0 ${w} ${H}`} maxWidth={d.maxWidth ?? 420}>
      <rect x={0} y={0} width={w} height={H} rx={12} fill="#14062F" />
      <line x1={X(0)} y1={Y(0)} x2={X(TL)} y2={Y(0)} stroke={CYAN} strokeWidth={4} />
      <rect x={X(0)} y={Y(0)} width={X(TL) - X(0)} height={5} fill="#211052" />
      <line x1={X(TL / 2)} y1={Y(0)} x2={X(TL / 2)} y2={Y(NET_H)} stroke={PINK} strokeWidth={3} />
      <line x1={X(14)} y1={Y(0) + 5} x2={X(14)} y2={H} stroke="#2A2E5A" strokeWidth={3} />
      <line x1={X(TL - 14)} y1={Y(0) + 5} x2={X(TL - 14)} y2={H} stroke="#2A2E5A" strokeWidth={3} />
      {shots.map((s, i) => {
        const t = trace(0, you.x, you.z, s.u, s.top ?? 0, 0);
        const pts = t.pts.map((p) => [X(p.z), Y(p.y)] as [number, number]);
        const col = COL[s.color ?? "lime"];
        const first = t.bounces[0];
        return (
          <g key={i}>
            <polyline points={poly(pts)} fill="none" stroke={col} strokeWidth={5} opacity={0.18} strokeLinecap="round" />
            <polyline points={poly(pts)} fill="none" stroke={col} strokeWidth={2} strokeDasharray="2 4" strokeLinecap="round" />
            {first && <circle cx={X(first.z)} cy={Y(0)} r={4} fill={col} />}
            {s.label && first && (
              <text x={X(first.z)} y={Y(0) + 17 + (i % 2) * 13} textAnchor="middle" fontSize={10} fontWeight={800} fill={col}>
                {s.label}
              </text>
            )}
          </g>
        );
      })}
      <rect x={X(you.z) - 3} y={Y(24) - 12} width={6} height={24} rx={3} fill="#C21E50" stroke={CYAN} strokeWidth={1.5} />
    </Svg>
  );
}
