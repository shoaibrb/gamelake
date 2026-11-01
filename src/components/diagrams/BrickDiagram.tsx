import type { BrickBreakerDiagram } from "@/content/articles/types";
import {
  BALL_R,
  BH,
  BW,
  H,
  PADDLE_Y,
  W,
  WATER_Y,
  parseLevel,
  traceShot,
  type Power,
} from "@/games/brickbreaker/engine";
import { Arrow, C, Svg } from "./Diagram";

/*
 * Brick Breaker field in the game's lake look, in the game's own units (240 wide). Bricks use the level
 * legend; a shot is traced with the game's engine (the same bounces, the same bricks breaking), so the
 * drawing always matches what the game does.
 */
const SHELL = [
  ["#FF9DBE", "#E0457B"],
  ["#FFE08A", "#F5B523"],
  ["#C8F07A", "#7CC63C"],
  ["#9BEBFA", "#33B9DD"],
  ["#D6C6FF", "#9A7BF0"],
  ["#FFB48A", "#FF7A3D"],
];
const POWER_COL: Record<Power, string> = {
  wide: "#FFC93C",
  multi: "#FF7AA8",
  slow: "#5FD8F0",
  sticky: "#C8F53B",
  laser: "#7CFF6B",
};

function Brick({
  x,
  y,
  ch,
  faded,
}: {
  x: number;
  y: number;
  ch: string;
  faded?: boolean;
}) {
  const w = BW - 1.2;
  const h = BH - 1.2;
  const o = faded ? 0.28 : 1;
  if (ch === "#")
    return (
      <g opacity={o}>
        <rect
          x={x + 0.6}
          y={y + 1.2}
          width={w}
          height={h}
          rx={3}
          fill="#33413D"
        />
        <rect
          x={x + 0.6}
          y={y + 0.6}
          width={w}
          height={h - 0.8}
          rx={3}
          fill="#56645F"
        />
        <rect
          x={x + 1.6}
          y={y + 0.6}
          width={w - 2}
          height={2.6}
          rx={1.3}
          fill="#7DB24F"
        />
      </g>
    );
  if (ch === "S")
    return (
      <g opacity={o}>
        <rect
          x={x + 0.6}
          y={y + 1.3}
          width={w}
          height={h}
          rx={4}
          fill="#5F6F75"
        />
        <rect
          x={x + 0.6}
          y={y + 0.6}
          width={w}
          height={h - 0.8}
          rx={4}
          fill="#B9C6CA"
        />
      </g>
    );
  if (ch === "I")
    return (
      <g opacity={o}>
        <rect
          x={x + 0.6}
          y={y + 1.3}
          width={w}
          height={h}
          rx={2}
          fill="#7FCBE0"
        />
        <rect
          x={x + 0.6}
          y={y + 0.6}
          width={w}
          height={h - 0.8}
          rx={2}
          fill="#E6FAFF"
        />
        <path
          d={`M${x + 3} ${y + 7} L${x + 6.5} ${y + 2.6}`}
          stroke="#fff"
          strokeWidth={1.2}
          strokeLinecap="round"
        />
      </g>
    );
  const [light, mid] =
    ch === "G"
      ? ["#FFF3B0", "#FFCC3A"]
      : (SHELL[(ch.charCodeAt(0) - 97) % 6] ?? SHELL[0]);
  return (
    <g opacity={o}>
      <rect
        x={x + 0.6}
        y={y + 1.4}
        width={w}
        height={h}
        rx={3.5}
        fill={mid}
        opacity={0.7}
      />
      <rect
        x={x + 0.6}
        y={y + 0.6}
        width={w}
        height={h - 0.9}
        rx={3.5}
        fill={mid}
      />
      <rect
        x={x + 0.6}
        y={y + 0.6}
        width={w}
        height={(h - 0.9) / 2}
        rx={3}
        fill={light}
        opacity={0.8}
      />
      {ch === "G" && (
        <circle cx={x + BW / 2} cy={y + BH / 2} r={2.2} fill="#fff" />
      )}
    </g>
  );
}

function Bubble({
  k,
  x,
  y,
  s = 1,
}: {
  k: Power;
  x: number;
  y: number;
  s?: number;
}) {
  return (
    <g
      transform={
        s === 1
          ? undefined
          : `translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`
      }
    >
      <circle cx={x} cy={y} r={7} fill={POWER_COL[k]} />
      <circle cx={x} cy={y - 0.6} r={6} fill="#fff" opacity={0.55} />
      {k === "wide" && (
        <path
          d={`M${x - 3.6} ${y} H${x + 3.6} M${x - 2} ${y - 1.6} L${x - 3.6} ${y} L${x - 2} ${y + 1.6} M${x + 2} ${y - 1.6} L${x + 3.6} ${y} L${x + 2} ${y + 1.6}`}
          stroke={C.ink}
          strokeWidth={1.1}
          fill="none"
          strokeLinecap="round"
        />
      )}
      {k === "multi" &&
        [
          [-2.2, 1.2],
          [2.2, 1.2],
          [0, -2],
        ].map(([dx, dy], i) => (
          <circle key={i} cx={x + dx} cy={y + dy} r={1.4} fill={C.ink} />
        ))}
      {k === "slow" && (
        <path
          d={`M${x} ${y} m-0.5 0 a0.5 0.5 0 1 1 1 0 a1.5 1.5 0 1 1 -3 0 a2.6 2.6 0 1 1 5.2 0`}
          stroke={C.ink}
          strokeWidth={1}
          fill="none"
        />
      )}
      {k === "sticky" && (
        <path
          d={`M${x - 3} ${y - 2.6} V${y + 1} Q${x - 3} ${y + 3} ${x} ${y + 3} Q${x + 3} ${y + 3} ${x + 3} ${y + 1} V${y - 2.6}`}
          stroke={C.ink}
          strokeWidth={1.1}
          fill="none"
        />
      )}
      {k === "laser" && (
        <g>
          <ellipse cx={x} cy={y + 1} rx={3.6} ry={2.4} fill="#3E9A3A" />
          <circle cx={x - 1.7} cy={y - 1.3} r={1.2} fill="#fff" />
          <circle cx={x + 1.7} cy={y - 1.3} r={1.2} fill="#fff" />
        </g>
      )}
    </g>
  );
}

function Log({ x, w }: { x: number; w: number }) {
  const y = PADDLE_Y;
  return (
    <g>
      <rect
        x={x - w / 2}
        y={y + 1}
        width={w}
        height={8}
        rx={4}
        fill="#6B3F18"
      />
      <rect
        x={x - w / 2}
        y={y}
        width={w}
        height={7.4}
        rx={3.7}
        fill="#A86A33"
      />
      <ellipse
        cx={x - w / 2 + 3.7}
        cy={y + 3.7}
        rx={2.4}
        ry={3.4}
        fill="#E8B97E"
      />
      <ellipse
        cx={x + w / 2 - 3.7}
        cy={y + 3.7}
        rx={2.4}
        ry={3.4}
        fill="#E8B97E"
      />
    </g>
  );
}

export function BrickBreaker({
  d,
  alt,
}: {
  d: BrickBreakerDiagram;
  alt: string;
}) {
  const rows = d.rows;
  const bricks = parseLevel({ rows });
  const paddle = d.paddle ?? W / 2;
  const pw = d.paddleWidth ?? 46;
  const shot = d.shot
    ? traceShot(rows, paddle, d.shot.u, d.shot.seconds)
    : null;
  const top = d.from ?? 0;
  const vh = (d.to ?? H) - top;
  const good = new Set(d.good ?? []);
  return (
    <Svg alt={alt} viewBox={`0 ${top} ${W} ${vh}`} maxWidth={d.maxWidth ?? 360}>
      <defs>
        <linearGradient id="bbWater" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#9AEAEC" />
          <stop offset="0.6" stopColor="#46C6D2" />
          <stop offset="1" stopColor="#1F9DB4" />
        </linearGradient>
      </defs>
      <rect x={0} y={top} width={W} height={vh} rx={10} fill="url(#bbWater)" />
      {WATER_Y < top + vh && (
        <rect x={0} y={WATER_Y} width={W} height={H - WATER_Y} fill="#1786A3" />
      )}
      {bricks.map((b) => (
        <Brick
          key={b.i}
          x={b.x}
          y={b.y}
          ch={rows[b.row][b.col]}
          faded={shot?.broken.has(b.i)}
        />
      ))}
      {bricks
        .filter((b) => good.has(`${b.row},${b.col}`))
        .map((b) => (
          <rect
            key={`g${b.i}`}
            x={b.x - 0.5}
            y={b.y - 0.5}
            width={BW + 1}
            height={BH + 1}
            rx={3}
            fill="none"
            stroke={C.lime}
            strokeWidth={1.6}
          />
        ))}
      {d.zones && (
        // the angle each part of the log gives the pearl: up to about 62° from straight up at the ends
        <g>
          {[-1, -0.5, 0, 0.5, 1].map((u) => {
            const a = u * 1.08;
            const x0 = paddle + u * (pw / 2);
            const len = 70;
            return (
              <Arrow
                key={u}
                x1={x0}
                y1={PADDLE_Y - 2}
                x2={x0 + Math.sin(a) * len}
                y2={PADDLE_Y - 2 - Math.cos(a) * len}
                color={
                  u === 0 ? C.cream : Math.abs(u) === 1 ? C.orange : C.lime
                }
                width={1.6}
              />
            );
          })}
        </g>
      )}
      {shot && (
        <g>
          <polyline
            points={shot.pts.map(([x, y]) => `${x},${y}`).join(" ")}
            fill="none"
            stroke="#fff"
            strokeWidth={1.6}
            strokeDasharray="1 4"
            strokeLinecap="round"
          />
          {shot.pts.slice(1, -1).map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={1.6} fill={C.lime} />
          ))}
        </g>
      )}
      {(d.drops ?? []).map((p, i) => (
        <Bubble key={i} k={p.kind} x={p.x} y={p.y} s={d.dropScale} />
      ))}
      {d.ball && (
        <g>
          <circle cx={d.ball[0]} cy={d.ball[1]} r={BALL_R} fill="#fff" />
          <circle
            cx={d.ball[0] - 1}
            cy={d.ball[1] - 1.2}
            r={1}
            fill="#E9DDF7"
          />
        </g>
      )}
      {PADDLE_Y < top + vh && <Log x={paddle} w={pw} />}
    </Svg>
  );
}
