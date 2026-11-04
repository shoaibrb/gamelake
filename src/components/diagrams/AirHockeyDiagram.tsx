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
 * Air hockey table in the game's lake look, in the game's own units (500 × 800, your goal at the
 * bottom). A `shot` is traced with the game's engine (same rails, same posts, Hops' lily pad in the
 * way if he's drawn), so every drawn path is one the pearl really takes.
 */
type Pt = [number, number];
const RIM = 22;

/** Run the pearl from `from` towards `aim` and record its path until it scores or stops. */
function trace(from: Pt, aim: Pt, speed: number, hop: Pt | undefined) {
  const st = newGame("hard");
  st.cap = 2000;
  st.puck = { x: from[0], y: from[1], vx: 0, vy: 0 };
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

function Pad({ x, y, seat }: { x: number; y: number; seat: 0 | 1 }) {
  const notch = seat === 0 ? Math.PI / 2 : -Math.PI / 2;
  const a1 = notch - 0.3;
  const a2 = notch + 0.3;
  const r = MALLET_R;
  const path = (ox: number, oy: number) =>
    `M${x + ox} ${y + oy} L${x + ox + Math.cos(a2) * r} ${y + oy + Math.sin(a2) * r} A${r} ${r} 0 1 1 ${x + ox + Math.cos(a1) * r} ${y + oy + Math.sin(a1) * r}Z`;
  return (
    <g>
      <ellipse
        cx={x + 5}
        cy={y + 7}
        rx={r}
        ry={r * 0.92}
        fill="#03161d"
        opacity={0.25}
      />
      <path d={path(0, 4)} fill={seat === 0 ? "#4f9e2c" : "#2f7f45"} />
      <path d={path(0, 0)} fill={seat === 0 ? "#b6ef5a" : "#7ed06a"} />
      <circle
        cx={x}
        cy={y}
        r={r + 1}
        fill="none"
        stroke={seat === 0 ? C.lime : "#ff8a57"}
        strokeWidth={4}
      />
      {seat === 0 ? (
        <g>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const a = (i / 6) * Math.PI * 2;
            const ex = x + Math.cos(a) * 10;
            const ey = y + Math.sin(a) * 10;
            return (
              <ellipse
                key={i}
                cx={ex}
                cy={ey}
                rx={10}
                ry={6}
                fill="#ff8fb4"
                transform={`rotate(${(a * 180) / Math.PI} ${ex} ${ey})`}
              />
            );
          })}
          <circle cx={x} cy={y} r={6} fill="#ffe36b" />
        </g>
      ) : (
        <g>
          <circle cx={x} cy={y} r={16} fill="#6fc653" />
          {[-1, 1].map((s) => (
            <g key={s}>
              <circle cx={x + s * 9} cy={y - 2} r={6.5} fill="#fff" />
              <circle cx={x + s * 9} cy={y + 1} r={3} fill={C.ink} />
            </g>
          ))}
        </g>
      )}
    </g>
  );
}

function Pearl({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <ellipse
        cx={x + 3}
        cy={y + 5}
        rx={PUCK_R}
        ry={PUCK_R * 0.9}
        fill="#03161d"
        opacity={0.25}
      />
      <circle cx={x} cy={y} r={PUCK_R} fill="#d9cfc0" />
      <circle cx={x - 1} cy={y - 1} r={PUCK_R - 3} fill="#fff8ea" />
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
        {/* wooden rim, goal mouths, the ice */}
        <rect
          x={-RIM}
          y={-RIM}
          width={W + 2 * RIM}
          height={H + 2 * RIM}
          rx={40}
          fill="#8a5a32"
        />
        <rect
          x={W / 2 - GOAL_W / 2}
          y={-RIM - 4}
          width={GOAL_W}
          height={RIM + 8}
          rx={8}
          fill="#06303c"
        />
        <rect
          x={W / 2 - GOAL_W / 2}
          y={H - 4}
          width={GOAL_W}
          height={RIM + 8}
          rx={8}
          fill="#06303c"
        />
        <rect x={0} y={0} width={W} height={H} rx={24} fill="#bdefea" />
        <path d={`M0 24 Q0 0 24 0 H260 L0 300Z`} fill="#fff" opacity={0.22} />
        <line
          x1={0}
          y1={H / 2}
          x2={W}
          y2={H / 2}
          stroke="#2b8c96"
          strokeWidth={4}
          strokeDasharray="14 12"
          opacity={0.5}
        />
        <circle
          cx={W / 2}
          cy={H / 2}
          r={72}
          fill="none"
          stroke="#2b8c96"
          strokeWidth={4}
          opacity={0.45}
        />
        <path
          d={`M${W / 2 - GOAL_W / 2 - 14} 0 A${GOAL_W / 2 + 14} ${GOAL_W / 2 + 14} 0 0 0 ${W / 2 + GOAL_W / 2 + 14} 0`}
          fill="none"
          stroke="#ff8a57"
          strokeWidth={5}
          opacity={0.6}
        />
        <path
          d={`M${W / 2 - GOAL_W / 2 - 14} ${H} A${GOAL_W / 2 + 14} ${GOAL_W / 2 + 14} 0 0 1 ${W / 2 + GOAL_W / 2 + 14} ${H}`}
          fill="none"
          stroke="#7cc63c"
          strokeWidth={5}
          opacity={0.7}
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

        {d.hop && <Pad x={d.hop[0]} y={d.hop[1]} seat={1} />}
        {d.you && <Pad x={d.you[0]} y={d.you[1]} seat={0} />}
        {d.puck && <Pearl x={d.puck[0]} y={d.puck[1]} />}
      </g>
    </Svg>
  );
}
