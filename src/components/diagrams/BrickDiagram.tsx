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
 * Brick Breaker field in the game's Sunset Arcade look, in the game's own units (240 wide). Bricks use
 * the level legend; a shot is traced with the game's engine (the same bounces, the same bricks breaking),
 * so the drawing always matches what the game does.
 */
const COLS = [
  ["#FFE3F0", "#FF4FA3", "#8A0E52"],
  ["#FFF6D0", "#FFB020", "#8A5200"],
  ["#F0FFD0", "#9BE22A", "#3A6A06"],
  ["#E0FCFF", "#22D3EE", "#0A5A6A"],
  ["#EFE3FF", "#9B6BFF", "#3A1580"],
  ["#FFE6D6", "#FF7A3D", "#8A2A06"],
];
const POWER_COL: Record<Power, string> = {
  wide: "#FFB020",
  multi: "#9B6BFF",
  slow: "#22D3EE",
  sticky: "#9BE22A",
  laser: "#FF5A6A",
  fire: "#FF7A3D",
  shield: "#7CF2E0",
  magnet: "#FF4FA3",
  shrink: "#C2283E",
  fast: "#C2283E",
};

/** A glossy chrome brick: a dark base, a light-to-dark face and a white shine. */
function Chrome({ x, y, col, o }: { x: number; y: number; col: string[]; o: number }) {
  const w = BW - 0.8;
  const h = BH - 0.8;
  return (
    <g opacity={o}>
      <rect x={x + 0.4} y={y + 1.3} width={w} height={h - 0.9} rx={1.6} fill={col[2]} />
      <rect x={x + 0.4} y={y + 0.4} width={w} height={h - 0.9} rx={1.6} fill={col[1]} />
      <rect x={x + 0.4} y={y + 0.4} width={w} height={(h - 0.9) * 0.45} rx={1.4} fill={col[0]} opacity={0.75} />
      <rect x={x + 2} y={y + 1.5} width={w * 0.42} height={0.9} rx={0.45} fill="#fff" opacity={0.8} />
    </g>
  );
}

function Brick({ x, y, ch, faded }: { x: number; y: number; ch: string; faded?: boolean }) {
  const w = BW - 0.8;
  const h = BH - 0.8;
  const o = faded ? 0.28 : 1;
  if (ch === "#")
    return (
      <g opacity={o}>
        <rect x={x + 0.4} y={y + 0.4} width={w} height={h} rx={1.4} fill="#1E0F38" />
        <rect x={x + 0.9} y={y + 0.9} width={w - 1} height={h - 1} rx={1.1} fill="none" stroke="#FF5AC8" strokeOpacity={0.75} strokeWidth={0.6} />
      </g>
    );
  if (ch === "S") return <Chrome x={x} y={y} col={["#FFFFFF", "#C9CEE6", "#5E6280"]} o={o} />;
  if (ch === "I")
    return (
      <g opacity={o}>
        <rect x={x + 0.4} y={y + 1.2} width={w} height={h - 0.8} rx={1.2} fill="#3CAAD2" />
        <rect x={x + 0.4} y={y + 0.4} width={w} height={h - 0.8} rx={1.2} fill="#A6EEFF" />
        <path d={`M${x + 2} ${y + 0.6} L${x + 6} ${y + 0.6} L${x + 4} ${y + h * 0.55}Z`} fill="#fff" opacity={0.8} />
      </g>
    );
  if (ch === "T")
    return (
      <g opacity={o}>
        <Chrome x={x} y={y} col={["#FFD0C0", "#E0322A", "#6E0E0A"]} o={1} />
        <text x={x + BW / 2} y={y + BH / 2 + 1.6} textAnchor="middle" fontSize={5.4} fontWeight={900} fill="#FFF2E0">
          TNT
        </text>
      </g>
    );
  if (ch === "C")
    return (
      <g opacity={o}>
        <rect x={x + 0.4} y={y + 0.4} width={w} height={h} rx={1.4} fill="#1E284E" />
        <ellipse cx={x + BW / 2} cy={y + BH / 2 + 0.6} rx={3.1} ry={2.6} fill="#1FB8AE" />
        <circle cx={x + BW / 2} cy={y + BH / 2 - 2.4} r={1.4} fill="#9BE22A" />
        {[0, 1, 2, 3, 4].map((k) => (
          <path key={k} d={`M${x + 2 + k * ((w - 3.2) / 4)} ${y + 0.6} V${y + h}`} stroke="#D8DCE8" strokeWidth={0.8} />
        ))}
      </g>
    );
  if (ch === "G")
    return (
      <g opacity={o}>
        <Chrome x={x} y={y} col={["#FFFBE0", "#FFC52E", "#8A5A00"]} o={1} />
        <circle cx={x + BW / 2} cy={y + BH / 2 - 0.3} r={2.7} fill="#FFF8DD" stroke="#B87400" strokeWidth={0.7} />
      </g>
    );
  const mover = ch >= "1" && ch <= "6";
  const d = mover ? ch.charCodeAt(0) - 49 : ch.charCodeAt(0) - 97;
  if (mover)
    // a moving brick: arrows each side show it slides
    return (
      <g opacity={o}>
        <Chrome x={x} y={y} col={COLS[d % 6] ?? COLS[0]} o={1} />
        <path d={`M${x - 2} ${y + BH / 2} l3.5 -3 v6Z M${x + BW + 2} ${y + BH / 2} l-3.5 -3 v6Z`} fill="#fff" opacity={0.85} />
      </g>
    );
  return <Chrome x={x} y={y} col={COLS[d % 6] ?? COLS[0]} o={o} />;
}

/** A capsule with the power's mark. */
function Bubble({ k, x, y, s = 1 }: { k: Power; x: number; y: number; s?: number }) {
  const w = 13;
  const h = 6.4;
  const ink = "#fff";
  return (
    <g transform={s === 1 ? undefined : `translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`}>
      <rect x={x - w / 2} y={y - h / 2 + 0.8} width={w} height={h} rx={h / 2} fill="#1A0A30" />
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={h / 2} fill={POWER_COL[k]} />
      <rect x={x - w / 2 + 1.5} y={y - h / 2 + 0.6} width={w - 3} height={1.6} rx={0.8} fill="#fff" opacity={0.55} />
      {(k === "wide" || k === "shrink") && (
        <path
          d={
            k === "wide"
              ? `M${x - 3.6} ${y} H${x + 3.6} M${x - 2.2} ${y - 1.4} L${x - 3.6} ${y} L${x - 2.2} ${y + 1.4} M${x + 2.2} ${y - 1.4} L${x + 3.6} ${y} L${x + 2.2} ${y + 1.4}`
              : `M${x - 3.8} ${y} H${x - 1} M${x - 2.4} ${y - 1.4} L${x - 1} ${y} L${x - 2.4} ${y + 1.4} M${x + 3.8} ${y} H${x + 1} M${x + 2.4} ${y - 1.4} L${x + 1} ${y} L${x + 2.4} ${y + 1.4}`
          }
          stroke={ink}
          strokeWidth={0.8}
          fill="none"
          strokeLinecap="round"
        />
      )}
      {k === "multi" && [-2.4, 0, 2.4].map((dx, i) => <circle key={i} cx={x + dx} cy={y} r={1.05} fill={ink} />)}
      {k === "slow" && <path d={`M${x} ${y} m-0.5 0 a0.5 0.5 0 1 1 1 0 a1.4 1.4 0 1 1 -2.8 0 a2.2 2.2 0 1 1 4.4 0`} stroke={ink} strokeWidth={0.8} fill="none" />}
      {k === "fast" && <path d={`M${x - 2.2} ${y - 1.8} L${x - 0.4} ${y} L${x - 2.2} ${y + 1.8} M${x + 0.4} ${y - 1.8} L${x + 2.2} ${y} L${x + 0.4} ${y + 1.8}`} stroke={ink} strokeWidth={0.8} fill="none" />}
      {k === "sticky" && <path d={`M${x - 2.6} ${y - 1.8} V${y + 0.4} Q${x - 2.6} ${y + 2} ${x} ${y + 2} Q${x + 2.6} ${y + 2} ${x + 2.6} ${y + 0.4} V${y - 1.8}`} stroke={ink} strokeWidth={0.8} fill="none" />}
      {k === "laser" && <path d={`M${x - 1.6} ${y + 2} V${y - 2} M${x + 1.6} ${y + 2} V${y - 2}`} stroke={ink} strokeWidth={0.8} />}
      {k === "fire" && <path d={`M${x} ${y - 2.4} Q${x + 2.4} ${y} ${x + 1.4} ${y + 1.6} Q${x} ${y + 2.6} ${x - 1.4} ${y + 1.6} Q${x - 2.2} ${y + 0.2} ${x} ${y - 2.4}Z`} fill={ink} />}
      {k === "shield" && <path d={`M${x} ${y - 2.2} L${x + 2} ${y - 1.4} L${x + 1.6} ${y + 1} L${x} ${y + 2.2} L${x - 1.6} ${y + 1} L${x - 2} ${y - 1.4}Z`} fill={ink} />}
      {k === "magnet" && <path d={`M${x - 2} ${y - 2} V${y + 0.4} A2 2 0 0 0 ${x + 2} ${y + 0.4} V${y - 2}`} stroke={ink} strokeWidth={1.1} fill="none" />}
    </g>
  );
}

/** The chrome paddle with its neon stripe and orange end caps. */
function Log({ x, w }: { x: number; w: number }) {
  const y = PADDLE_Y;
  return (
    <g>
      <rect x={x - w / 2} y={y + 1} width={w} height={8} rx={4} fill="#5A5E80" />
      <rect x={x - w / 2} y={y} width={w} height={8} rx={4} fill="#E8ECF8" />
      <rect x={x - w / 2} y={y + 4} width={w} height={4} rx={2} fill="#A9AECB" />
      <rect x={x - w * 0.34} y={y + 2} width={w * 0.68} height={1.9} rx={0.95} fill="#FF4FA3" />
      <rect x={x - w / 2 - 1.2} y={y - 0.8} width={3.4} height={9.6} rx={1.4} fill="#FF7A3D" />
      <rect x={x + w / 2 - 2.2} y={y - 0.8} width={3.4} height={9.6} rx={1.4} fill="#FF7A3D" />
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
          <stop offset="0" stopColor="#1E0B42" />
          <stop offset="0.55" stopColor="#3A1258" />
          <stop offset="1" stopColor="#7A2470" />
        </linearGradient>
      </defs>
      <rect x={0} y={top} width={W} height={vh} rx={10} fill="url(#bbWater)" />
      {WATER_Y < top + vh && (
        <rect x={0} y={WATER_Y} width={W} height={H - WATER_Y} fill="#1A0830" />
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
            rx={1.6}
            fill="none"
            stroke={C.lime}
            strokeWidth={1.6}
          />
        ))}
      {d.zones && (
        // the angle each part of the paddle gives the ball: up to about 62° from straight up at the ends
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
          <circle cx={d.ball[0]} cy={d.ball[1]} r={BALL_R * 2.6} fill="#FFD36A" opacity={0.3} />
          <circle cx={d.ball[0]} cy={d.ball[1]} r={BALL_R} fill="#FFF6D6" />
          <circle cx={d.ball[0] - 1} cy={d.ball[1] - 1.2} r={1} fill="#fff" />
        </g>
      )}
      {PADDLE_Y < top + vh && <Log x={paddle} w={pw} />}
    </Svg>
  );
}
