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
import { Arrow, Svg } from "./Diagram";

/*
 * Brick Breaker field in the game's Corner Café look, in the game's own units (240 wide). Bricks use
 * the level legend; a shot is traced with the game's engine (the same bounces, the same bricks breaking),
 * so the drawing always matches what the game does. Colours copy src/games/brickbreaker/draw.ts.
 */
const COLS = [
  ["#FBE4E0", "#F1BDB6", "#B9756E"],
  ["#EAF1E2", "#CADBBA", "#80996C"],
  ["#FCF1D6", "#F5DEA6", "#B8975A"],
  ["#EEE8F6", "#D3C8E6", "#8C7CA8"],
  ["#E6F2F5", "#C2DDE4", "#6E97A4"],
  ["#FCE8DC", "#F6CDB4", "#BC8464"],
];
const INK = "#5B4638";
const POWER_COL: Record<Power, string> = {
  wide: "#E7B35A",
  multi: "#B49CD0",
  slow: "#8FBCCB",
  sticky: "#A3C08C",
  laser: "#E09A8C",
  fire: "#EBA27E",
  shield: "#9CCFC2",
  magnet: "#E5A0B6",
  shrink: "#8A4E4A",
  fast: "#8A4E4A",
};

/** A soft rounded tile: an edge colour under a light top. */
function Tile({ x, y, col, o }: { x: number; y: number; col: string[]; o: number }) {
  const w = BW - 0.8;
  const h = BH - 0.8;
  return (
    <g opacity={o}>
      <rect x={x + 0.4} y={y + 1.1} width={w} height={h - 0.7} rx={2.2} fill={col[2]} opacity={0.55} />
      <rect x={x + 0.4} y={y + 0.4} width={w} height={h - 0.9} rx={2.2} fill={col[1]} />
      <rect x={x + 1.4} y={y + 1} width={w - 2} height={(h - 0.9) * 0.4} rx={1.4} fill={col[0]} opacity={0.8} />
    </g>
  );
}

/** The small white shape on each colour (circle, triangle, square, diamond, plus, heart). */
function Mark({ shape, x, y }: { shape: number; x: number; y: number }) {
  const r = 1.5;
  const f = "#fff";
  switch (shape % 6) {
    case 0:
      return <circle cx={x} cy={y} r={r} fill={f} />;
    case 1:
      return <path d={`M${x} ${y - r * 1.1} L${x + r * 1.2} ${y + r} L${x - r * 1.2} ${y + r}Z`} fill={f} />;
    case 2:
      return <rect x={x - r} y={y - r} width={r * 2} height={r * 2} rx={0.4} fill={f} />;
    case 3:
      return <path d={`M${x} ${y - r * 1.3} L${x + r * 1.2} ${y} L${x} ${y + r * 1.3} L${x - r * 1.2} ${y}Z`} fill={f} />;
    case 4:
      return <path d={`M${x - r * 1.2} ${y} H${x + r * 1.2} M${x} ${y - r * 1.2} V${y + r * 1.2}`} stroke={f} strokeWidth={1.1} strokeLinecap="round" />;
    default:
      return <path d={`M${x} ${y + r * 1.1} C${x - r * 2} ${y - r * 0.3} ${x - r * 0.7} ${y - r * 1.6} ${x} ${y - r * 0.5} C${x + r * 0.7} ${y - r * 1.6} ${x + r * 2} ${y - r * 0.3} ${x} ${y + r * 1.1}Z`} fill={f} />;
  }
}

function Hits({ n, x, y }: { n: number; x: number; y: number }) {
  return (
    <text x={x} y={y} textAnchor="middle" fontSize={5} fontWeight={800} fill={INK} opacity={0.75}>
      {n}
    </text>
  );
}

function Brick({ x, y, ch, faded }: { x: number; y: number; ch: string; faded?: boolean }) {
  const w = BW - 0.8;
  const h = BH - 0.8;
  const o = faded ? 0.28 : 1;
  const cx = x + BW / 2;
  const cy = y + BH / 2;
  if (ch === "#")
    return (
      <g opacity={o}>
        <rect x={x + 0.4} y={y + 0.4} width={w} height={h} rx={1.6} fill="#6E5444" />
        <rect x={x + 1.2} y={y + 1.1} width={w - 1.6} height={h * 0.35} rx={1} fill="#8A6E5C" />
      </g>
    );
  if (ch === "S")
    return (
      <g opacity={o}>
        <Tile x={x} y={y} col={["#F6F2EC", "#DCD5CB", "#ADA397"]} o={1} />
        <Hits n={2} x={cx} y={cy + 1.8} />
      </g>
    );
  if (ch === "I")
    return (
      <g opacity={o}>
        <Tile x={x} y={y} col={["#FFFFFF", "#DDEFF2", "#B5D3D8"]} o={1} />
        <path d={`M${x + 2.4} ${y + 1.2} L${x + 5.4} ${y + 1.2} L${x + 3.6} ${y + h * 0.6}Z`} fill="#fff" opacity={0.9} />
        <Hits n={3} x={cx} y={cy + 1.8} />
      </g>
    );
  if (ch === "T")
    return (
      <g opacity={o}>
        <Tile x={x} y={y} col={["#FCE3D9", "#E5A08A", "#C47A64"]} o={1} />
        <text x={cx} y={cy + 1.7} textAnchor="middle" fontSize={5} fontWeight={900} fill="#fff">
          TNT
        </text>
      </g>
    );
  if (ch === "C")
    return (
      <g opacity={o}>
        <Tile x={x} y={y} col={["#F4EADB", "#D9BF9B", "#B69472"]} o={1} />
        {[0, 1, 2].map((k) => (
          <path key={k} d={`M${x + 2} ${y + 2.4 + k * 2.2} H${x + w - 1.2}`} stroke="#B69472" strokeWidth={0.5} />
        ))}
        <circle cx={cx} cy={cy - 0.4} r={2.6} fill="#F3D9B8" stroke={INK} strokeWidth={0.35} />
        <path d={`M${cx - 2.4} ${cy - 1.8} l0.6 -1.9 l1.2 1.2 M${cx + 2.4} ${cy - 1.8} l-0.6 -1.9 l-1.2 1.2`} fill="#F3D9B8" stroke={INK} strokeWidth={0.35} />
        <path d={`M${cx - 1.3} ${cy - 0.3} q0.5 0.4 1 0 M${cx + 0.3} ${cy - 0.3} q0.5 0.4 1 0`} stroke={INK} strokeWidth={0.35} fill="none" />
      </g>
    );
  if (ch === "G")
    return (
      <g opacity={o}>
        <Tile x={x} y={y} col={["#FBEFCF", "#E7C27A", "#C79A45"]} o={1} />
        <circle cx={cx} cy={cy - 0.3} r={2.7} fill="#FFF6DE" stroke="#C79A45" strokeWidth={0.6} />
      </g>
    );
  const mover = ch >= "1" && ch <= "6";
  const d = mover ? ch.charCodeAt(0) - 49 : ch.charCodeAt(0) - 97;
  const col = COLS[d % 6] ?? COLS[0];
  return (
    <g opacity={o}>
      <Tile x={x} y={y} col={col} o={1} />
      <Mark shape={d} x={cx} y={cy - 0.2} />
      {mover && <path d={`M${x - 2} ${cy} l3.5 -3 v6Z M${x + BW + 2} ${cy} l-3.5 -3 v6Z`} fill={INK} opacity={0.7} />}
    </g>
  );
}

/** A capsule with the power's mark. */
function Bubble({ k, x, y, s = 1 }: { k: Power; x: number; y: number; s?: number }) {
  const w = 13;
  const h = 6.4;
  const ink = INK;
  return (
    <g transform={s === 1 ? undefined : `translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`}>
      <rect x={x - w / 2} y={y - h / 2 + 0.7} width={w} height={h} rx={h / 2} fill="#000" opacity={0.12} />
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={h / 2} fill="#FFFAF4" stroke={POWER_COL[k]} strokeWidth={1.2} />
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

/** The paddle: a cocoa wooden tray with a cream rim. */
function Log({ x, w }: { x: number; w: number }) {
  const y = PADDLE_Y;
  return (
    <g>
      <rect x={x - w / 2} y={y + 1.2} width={w} height={7.4} rx={3.7} fill="#000" opacity={0.12} />
      <rect x={x - w / 2} y={y} width={w} height={7.4} rx={3.7} fill="#8F6D57" />
      <rect x={x - w / 2 + 1.2} y={y + 1} width={w - 2.4} height={2} rx={1} fill="#F5EBE0" opacity={0.8} />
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
          <stop offset="0" stopColor="#F8F0E6" />
          <stop offset="1" stopColor="#EFE2D2" />
        </linearGradient>
      </defs>
      <rect x={0} y={top} width={W} height={vh} rx={10} fill="url(#bbWater)" />
      {WATER_Y < top + vh && (
        <rect x={0} y={WATER_Y} width={W} height={H - WATER_Y} fill="#B9967A" />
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
            stroke="#C9884E"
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
                  u === 0 ? INK : Math.abs(u) === 1 ? "#C47A64" : "#80996C"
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
            stroke={INK}
            strokeWidth={1.4}
            strokeDasharray="1 4"
            strokeLinecap="round"
          />
          {shot.pts.slice(1, -1).map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={1.6} fill="#C9884E" />
          ))}
        </g>
      )}
      {(d.drops ?? []).map((p, i) => (
        <Bubble key={i} k={p.kind} x={p.x} y={p.y} s={d.dropScale} />
      ))}
      {d.ball && (
        <g>
          <circle cx={d.ball[0] + 0.6} cy={d.ball[1] + 0.8} r={BALL_R} fill="#000" opacity={0.15} />
          <circle cx={d.ball[0]} cy={d.ball[1]} r={BALL_R} fill="#FFFAF0" stroke="#C9A688" strokeWidth={0.6} />
        </g>
      )}
      {PADDLE_Y < top + vh && <Log x={paddle} w={pw} />}
    </Svg>
  );
}
