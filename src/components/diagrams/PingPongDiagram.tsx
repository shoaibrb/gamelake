import type { PingPongDiagram } from "@/content/articles/types";
import {
  H,
  MAX_ANGLE,
  PT,
  R,
  TUNE,
  W,
  hitBall,
  lineY,
  padY,
  stepBall,
  type Ball,
} from "@/games/pingpong/engine";
import { Arrow, C, Svg } from "./Diagram";

/*
 * The Ping Pong table seen from above, in the game's own units (300 × 400, you at the bottom, Hops at the top).
 * A shot is traced with the game's engine (hitBall + stepBall), so its angle, curve and rail bounces are
 * exactly what the game does.
 */
const LIME = "#C8F53B";
const ORANGE = "#FF8A57";

type Trace = {
  path: { x: number; y: number }[];
  rails: { x: number; y: number }[];
  end: Ball;
};

/** The ball off your paddle (centre `you`) where it meets the paddle at `u`, with a swipe, to Hops' end. */
function trace(you: number, u: number, swipe: number, rally: number): Trace {
  const tune = TUNE.medium;
  const w = tune.padW[0];
  const at: Ball = {
    x: you + u * (w / 2 + R),
    y: lineY(0),
    vx: 0,
    vy: 1,
    s: 0,
  };
  const b = hitBall(at, you, swipe, w, 0, rally, tune);
  const path = [{ x: b.x, y: b.y }];
  const rails: { x: number; y: number }[] = [];
  for (let n = 0; n < 2400 && b.y > lineY(1); n++) {
    if (stepBall(b)) rails.push({ x: b.x, y: b.y });
    if (n % 3 === 0) path.push({ x: b.x, y: b.y });
  }
  path.push({ x: b.x, y: b.y });
  return { path, rails, end: b };
}

function Paddle({
  x,
  side,
  color,
  w,
  classic,
}: {
  x: number;
  side: 0 | 1;
  color: string;
  w: number;
  classic?: boolean;
}) {
  const y = padY(side);
  if (classic)
    return (
      <rect x={x - w / 2} y={y - PT / 2} width={w} height={PT} fill="#e8e8e8" />
    );
  return (
    <g>
      <rect
        x={x - 4}
        y={side === 0 ? y : y - 15}
        width={8}
        height={15}
        rx={3}
        fill="#8A5634"
      />
      <rect
        x={x - w / 2 + 2}
        y={y - PT / 2 + 3}
        width={w}
        height={PT}
        rx={PT / 2}
        fill="rgba(4,40,48,0.3)"
      />
      <rect
        x={x - w / 2}
        y={y - PT / 2}
        width={w}
        height={PT}
        rx={PT / 2}
        fill={color}
      />
      <rect
        x={x - w / 2 + 4}
        y={y - PT / 2 + 1.5}
        width={w - 8}
        height={2.4}
        rx={1.2}
        fill="#fff"
        opacity={0.45}
      />
    </g>
  );
}

export function PingPong({ d, alt }: { d: PingPongDiagram; alt: string }) {
  const cls = !!d.classic;
  const w = TUNE.medium.padW[0];
  const you = d.you ?? W / 2;
  const hop = d.hop ?? W / 2;
  const top = d.from ?? -22;
  const bottom = d.to ?? H + 22;
  const t = d.shot
    ? trace(you, d.shot.u, d.shot.swipe ?? 0, d.shot.rally ?? 1)
    : null;
  const line = cls ? "#e8e8e8" : "rgba(255,255,255,0.85)";
  return (
    <Svg
      alt={alt}
      viewBox={`-16 ${top} ${W + 32} ${bottom - top}`}
      maxWidth={d.maxWidth ?? 340}
    >
      <rect
        x={-16}
        y={top}
        width={W + 32}
        height={bottom - top}
        rx={12}
        fill={cls ? "#000" : "#3BBBCB"}
      />
      {!cls && (
        <g>
          <rect
            x={-4}
            y={-4}
            width={W + 8}
            height={H + 8}
            rx={12}
            fill="#F3E3C3"
          />
          <rect x={0} y={0} width={W} height={H} rx={8} fill="#178A88" />
          <rect
            x={5}
            y={5}
            width={W - 10}
            height={H - 10}
            rx={5}
            fill="none"
            stroke={line}
            strokeWidth={2.5}
          />
          <line
            x1={W / 2}
            y1={5}
            x2={W / 2}
            y2={H - 5}
            stroke={line}
            strokeWidth={1.5}
          />
          <rect x={-8} y={H / 2 - 3} width={W + 16} height={5} fill="#FFF8EA" />
        </g>
      )}
      {cls && (
        <g fill="#e8e8e8">
          <rect x={-6} y={top} width={4} height={bottom - top} />
          <rect x={W + 2} y={top} width={4} height={bottom - top} />
          {Array.from({ length: 19 }, (_, i) => (
            <rect key={i} x={2 + i * 16} y={H / 2 - 2} width={8} height={4} />
          ))}
        </g>
      )}
      {d.zones &&
        [-1, -0.5, 0, 0.5, 1].map((u) => {
          const x = you + u * (w / 2 + R);
          const a = u * MAX_ANGLE;
          const len = 92;
          return (
            <Arrow
              key={u}
              x1={x}
              y1={lineY(0) - 4}
              x2={x + Math.sin(a) * len}
              y2={lineY(0) - 4 - Math.cos(a) * len}
              color={u === 0 ? C.cream : LIME}
              width={2.6}
            />
          );
        })}
      {t && (
        <g>
          <polyline
            points={t.path
              .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
              .join(" ")}
            fill="none"
            stroke={cls ? "#e8e8e8" : "#FFF8EA"}
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="0.5 7"
          />
          {t.rails.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r={4.5} fill={LIME} />
          ))}
          {d.land !== false && (
            <circle
              cx={t.end.x}
              cy={t.end.y}
              r={R * 2.2}
              fill="none"
              stroke={cls ? "#e8e8e8" : LIME}
              strokeWidth={2.5}
            />
          )}
        </g>
      )}
      {d.ghost !== undefined && (
        <rect
          x={d.ghost - w / 2}
          y={padY(0) - PT / 2}
          width={w}
          height={PT}
          rx={cls ? 0 : PT / 2}
          fill="none"
          stroke={LIME}
          strokeWidth={2}
          strokeDasharray="4 3"
        />
      )}
      {d.hop !== null && (
        <Paddle
          x={hop}
          side={1}
          color={ORANGE}
          w={TUNE.medium.padW[1]}
          classic={cls}
        />
      )}
      <Paddle x={you} side={0} color={LIME} w={w} classic={cls} />
      {d.ball &&
        (cls ? (
          <rect
            x={d.ball[0] - R}
            y={d.ball[1] - R}
            width={2 * R}
            height={2 * R}
            fill="#fff"
          />
        ) : (
          <g>
            <ellipse
              cx={d.ball[0] + 2}
              cy={d.ball[1] + 3}
              rx={R}
              ry={R * 0.75}
              fill="rgba(4,40,48,0.32)"
            />
            <circle
              cx={d.ball[0]}
              cy={d.ball[1]}
              r={R}
              fill="#FFFDF6"
              stroke="rgba(120,90,50,0.35)"
              strokeWidth={0.8}
            />
          </g>
        ))}
      {d.shot && (
        // where it left your paddle
        <circle
          cx={you + d.shot.u * (w / 2 + R)}
          cy={lineY(0)}
          r={R}
          fill="#FFFDF6"
        />
      )}
    </Svg>
  );
}
