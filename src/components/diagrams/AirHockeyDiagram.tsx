import type { AirHockeyDiagram } from "@/content/articles/types";
import {
  GOAL_W,
  H,
  MALLET_R,
  PUCK_R,
  W,
  newGame,
  step,
} from "@/games/airhockey/engine";
import { Arrow, C, Svg } from "./Diagram";

/*
 * Air hockey table in the game's Midnight Arena look (deep blue table with air holes, glowing teal
 * rail, lime centre line, pink/aqua goal arcs, glossy mallets), in the game's own units (500 × 800,
 * your goal at the bottom). A `shot` is traced with the game's engine (same rails, same posts, Hops'
 * mallet in the way if he's drawn), so every drawn path is one the pearl really takes.
 */
type Pt = [number, number];
const RIM = 22;

/** Run the pearl from `from` towards `aim` and record its path until it scores or stops. */
function trace(from: Pt, aim: Pt, speed: number, hop: Pt | undefined) {
  const st = newGame("hard");
  st.cap = 2000;
  st.puck = { x: from[0], y: from[1], vx: 0, vy: 0, spin: 0, power: 0 };
  const d = Math.hypot(aim[0] - from[0], aim[1] - from[1]) || 1;
  st.puck.vx = ((aim[0] - from[0]) / d) * speed;
  st.puck.vy = ((aim[1] - from[1]) / d) * speed;
  // mallets: Hops where drawn (or parked in a corner), yours parked out of the way
  const park = (seat: 0 | 1, x: number, y: number) => {
    const m = st.m[seat];
    m.x = m.tx = x;
    m.y = m.ty = y;
  };
  park(1, hop ? hop[0] : MALLET_R, hop ? hop[1] : MALLET_R);
  park(0, W - MALLET_R, H - MALLET_R);
  const pts: Pt[] = [[from[0], from[1]]];
  const bounces: Pt[] = [];
  let goal = false;
  for (let t = 0; t < 240 && !goal; t++) {
    step(st);
    for (const e of st.ev) {
      if (e.k === "wall" || e.k === "post" || e.k === "hit")
        bounces.push([st.puck.x, st.puck.y]);
      if (e.k === "goal") goal = true;
    }
    if (goal) {
      pts.push([st.puck.x, st.puck.y < 0 ? -PUCK_R : H + PUCK_R]);
      break;
    }
    pts.push([st.puck.x, st.puck.y]);
    if (Math.hypot(st.puck.vx, st.puck.vy) < 40) break;
  }
  return { pts, bounces, goal };
}

/** Seat colours from the game (draw.ts): you lime, Hops pink. */
const SEAT = [
  { base: "#9ccc1a", dark: "#3d5208", lite: "#efffb0", glow: "#c8f03c" },
  { base: "#e8558a", dark: "#7a1a3a", lite: "#ffd3e3", glow: "#ff7aa8" },
] as const;

/** A glossy round mallet with a knob; Hops' knob has his face. */
function Mallet({ x, y, seat }: { x: number; y: number; seat: 0 | 1 }) {
  const c = SEAT[seat];
  const r = MALLET_R;
  const kr = r * 0.48;
  return (
    <g>
      <ellipse cx={x + 5} cy={y + 8} rx={r} ry={r * 0.92} fill="#000" opacity={0.4} />
      <circle cx={x} cy={y} r={r + 5} fill={c.glow} opacity={0.22} />
      <circle cx={x} cy={y} r={r} fill={c.dark} />
      <circle cx={x - 2} cy={y - 2} r={r - 4} fill={c.base} />
      <circle cx={x} cy={y} r={r * 0.76} fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={2.5} />
      {seat === 0 ? (
        <g>
          <circle cx={x} cy={y - 2} r={kr} fill={c.dark} />
          <circle cx={x - 1} cy={y - 3} r={kr - 3} fill={c.lite} />
          <ellipse
            cx={x - kr * 0.4}
            cy={y - 2 - kr * 0.55}
            rx={kr * 0.5}
            ry={kr * 0.24}
            fill="#fff"
            opacity={0.7}
            transform={`rotate(-28 ${x - kr * 0.4} ${y - 2 - kr * 0.55})`}
          />
        </g>
      ) : (
        <g>
          <circle cx={x} cy={y - 2} r={kr} fill="#6fc653" />
          {[-1, 1].map((s) => (
            <g key={s}>
              <circle cx={x + s * kr * 0.45} cy={y - 4} r={kr * 0.32} fill="#fff" />
              <circle cx={x + s * kr * 0.45} cy={y - 2.5} r={kr * 0.15} fill={C.ink} />
            </g>
          ))}
        </g>
      )}
    </g>
  );
}

/** The pearl-white puck. */
function Pearl({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <ellipse cx={x + 3} cy={y + 5} rx={PUCK_R} ry={PUCK_R * 0.9} fill="#000" opacity={0.35} />
      <circle cx={x} cy={y} r={PUCK_R + 6} fill="#fff" opacity={0.14} />
      <circle cx={x} cy={y} r={PUCK_R} fill="#7f939d" />
      <circle cx={x - 1.5} cy={y - 1.5} r={PUCK_R - 4} fill="#e6eef2" />
      <circle cx={x - 7} cy={y - 7} r={5} fill="#fff" />
    </g>
  );
}

export function AirHockey({ d, alt }: { d: AirHockeyDiagram; alt: string }) {
  const [y0, y1] = d.window ?? [0, H];
  const top = y0 === 0 ? -RIM : y0;
  const bottom = y1 === H ? H + RIM : y1;
  const shot =
    d.shot && d.puck
      ? trace(d.puck, d.shot.aim, d.shot.speed ?? 1300, d.hop)
      : null;
  // aim here and the bounce off the rail lands in the real goal (the puck's centre bounces PUCK_R inside the rail)
  const mirrorX =
    d.mirror === "left"
      ? 2 * PUCK_R - W / 2
      : d.mirror === "right"
        ? 2 * (W - PUCK_R) - W / 2
        : null;
  const left =
    mirrorX !== null && mirrorX < 0 ? mirrorX - GOAL_W / 2 - 20 : -RIM;
  const right =
    mirrorX !== null && mirrorX > W ? mirrorX + GOAL_W / 2 + 20 : W + RIM;
  return (
    <Svg
      alt={alt}
      viewBox={`${left} ${top} ${right - left} ${bottom - top}`}
      maxWidth={d.maxWidth ?? 340}
    >
      <g>
        {/* dark cabinet with a glowing teal rail, goal mouths, the table */}
        <rect
          x={-RIM}
          y={-RIM}
          width={W + 2 * RIM}
          height={H + 2 * RIM}
          rx={40}
          fill="#11242c"
        />
        <rect
          x={-RIM / 2}
          y={-RIM / 2}
          width={W + RIM}
          height={H + RIM}
          rx={32}
          fill="none"
          stroke="#1fd1c1"
          strokeOpacity={0.35}
          strokeWidth={12}
        />
        <rect
          x={-RIM / 2}
          y={-RIM / 2}
          width={W + RIM}
          height={H + RIM}
          rx={32}
          fill="none"
          stroke="#2c5666"
          strokeWidth={6}
        />
        <rect
          x={W / 2 - GOAL_W / 2}
          y={-RIM - 4}
          width={GOAL_W}
          height={RIM + 8}
          rx={8}
          fill="#020a10"
        />
        <rect
          x={W / 2 - GOAL_W / 2}
          y={H - 4}
          width={GOAL_W}
          height={RIM + 8}
          rx={8}
          fill="#020a10"
        />
        <rect x={0} y={0} width={W} height={H} rx={18} fill="#0d3a5a" />
        {/* air holes: each row is a dotted line (round caps on zero-length dashes) */}
        {Array.from({ length: Math.floor((H - 14) / 20) + 1 }, (_, i) => 14 + i * 20).map((y) => (
          <line
            key={y}
            x1={14 + ((y / 20) % 2) * 10}
            y1={y}
            x2={W - 6}
            y2={y}
            stroke="#9fe0ff"
            strokeOpacity={0.16}
            strokeWidth={3.2}
            strokeLinecap="round"
            strokeDasharray="0 20"
          />
        ))}
        <path d={`M0 18 Q0 0 18 0 H260 L0 300Z`} fill="#fff" opacity={0.06} />
        {/* glowing lines: lime centre line and circle, pink arc at Hops' goal, aqua at yours */}
        <line x1={0} y1={H / 2} x2={W} y2={H / 2} stroke="#c8f03c" strokeWidth={9} opacity={0.18} />
        <line x1={0} y1={H / 2} x2={W} y2={H / 2} stroke="#c8f03c" strokeWidth={3} opacity={0.85} />
        <circle cx={W / 2} cy={H / 2} r={62} fill="none" stroke="#c8f03c" strokeWidth={3} opacity={0.85} />
        <circle cx={W / 2} cy={H / 2} r={4} fill="#c8f03c" />
        <path
          d={`M${W / 2 - 110} 0 A110 110 0 0 0 ${W / 2 + 110} 0`}
          fill="none"
          stroke="#ff7aa8"
          strokeWidth={3}
          opacity={0.85}
        />
        <path
          d={`M${W / 2 - 110} ${H} A110 110 0 0 1 ${W / 2 + 110} ${H}`}
          fill="none"
          stroke="#7fe7d6"
          strokeWidth={3}
          opacity={0.85}
        />

        {/* a bank shot's "mirror goal": the real goal reflected across the rail */}
        {mirrorX !== null && (
          <g opacity={0.75}>
            <rect
              x={mirrorX - GOAL_W / 2}
              y={-RIM - 4}
              width={GOAL_W}
              height={RIM + 8}
              rx={8}
              fill="none"
              stroke={C.cream}
              strokeWidth={3}
              strokeDasharray="8 6"
            />
            {d.puck && (
              <line
                x1={d.puck[0]}
                y1={d.puck[1]}
                x2={mirrorX}
                y2={0}
                stroke={C.cream}
                strokeWidth={3}
                strokeDasharray="4 10"
                strokeLinecap="round"
              />
            )}
          </g>
        )}

        {d.guardLine && d.puck && (
          <line
            x1={W / 2}
            y1={H}
            x2={d.puck[0]}
            y2={d.puck[1]}
            stroke={C.cream}
            strokeWidth={3}
            strokeDasharray="4 10"
            strokeLinecap="round"
          />
        )}

        {(d.zones ?? []).map((z, i) => (
          <rect
            key={i}
            x={z[0]}
            y={z[1]}
            width={z[2]}
            height={z[3]}
            rx={18}
            fill={C.lime}
            opacity={0.22}
          />
        ))}

        {shot && (
          <g>
            <polyline
              points={shot.pts.map(([x, y]) => `${x},${y}`).join(" ")}
              fill="none"
              stroke={C.lime}
              strokeWidth={8}
              strokeDasharray="2 16"
              strokeLinecap="round"
            />
            {shot.bounces.map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={8} fill={C.lime} />
            ))}
          </g>
        )}

        {(d.arrows ?? []).map((a, i) => (
          <Arrow
            key={i}
            x1={a.from[0]}
            y1={a.from[1]}
            x2={a.to[0]}
            y2={a.to[1]}
            color={
              a.color === "orange"
                ? C.orange
                : a.color === "cream"
                  ? C.cream
                  : C.lime
            }
            width={5}
          />
        ))}

        {(d.spots ?? []).map((p, i) => (
          <circle
            key={i}
            cx={p[0]}
            cy={p[1]}
            r={MALLET_R + 4}
            fill={C.lime}
            fillOpacity={0.2}
            stroke={C.lime}
            strokeWidth={4}
            strokeDasharray="10 8"
          />
        ))}

        {d.hop && <Mallet x={d.hop[0]} y={d.hop[1]} seat={1} />}
        {d.you && <Mallet x={d.you[0]} y={d.you[1]} seat={0} />}
        {d.puck && <Pearl x={d.puck[0]} y={d.puck[1]} />}
      </g>
    </Svg>
  );
}
