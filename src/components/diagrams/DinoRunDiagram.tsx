import type { DinoRunDiagram } from "@/content/articles/types";
import {
  DINO,
  DINO_X,
  GRAVITY,
  GRAVITY_HOLD,
  GROUND_Y,
  HOLD_TICKS,
  JUMP_V,
} from "@/games/dinorun/engine";
import { Arrow, C, Svg } from "./Diagram";

/*
 * Dino Run diagrams: a side view of the lakeshore in the game's own units (x right, heights up
 * from the ground), with the coral dino, reeds, rocks, logs and dragonflies drawn as in the game,
 * and jump arcs worked out with the game's real jump physics.
 */

type Pose = "run" | "duck" | "air";
const TOP = 170;
const BELOW = 46;

/** Screen y for a height above the ground. */
const Y = (h: number) => GROUND_Y - h;

/** The feet's path through one jump: taking off at x, moving v units a tick, holding for `hold` ticks. */
export function jumpPath(x: number, v: number, hold = 0): [number, number][] {
  let h = 0;
  let vy = JUMP_V;
  let held = 0;
  let cx = x;
  const pts: [number, number][] = [[cx, 0]];
  for (let t = 0; t < 200; t++) {
    let g = GRAVITY;
    if (held < Math.min(hold, HOLD_TICKS) && vy > 0) {
      g = GRAVITY_HOLD;
      held++;
    }
    vy -= g;
    h += vy;
    cx += v;
    if (h <= 0) {
      pts.push([cx, 0]);
      break;
    }
    pts.push([cx, h]);
  }
  return pts;
}

function Dino({
  x,
  h,
  pose,
  classic,
  faded,
}: {
  x: number;
  h: number;
  pose: Pose;
  classic: boolean;
  faded?: boolean;
}) {
  const ink = classic ? "#535353" : C.ink;
  const body = classic ? "#535353" : "#FF8A57";
  const belly = classic ? "#535353" : "#FFE3B8";
  const spike = classic ? "#535353" : "#FFC94D";
  const stroke = classic ? "none" : ink;
  const sw = 2.2;
  const y = Y(h);
  if (pose === "duck")
    return (
      <g
        transform={`translate(${x} ${y})`}
        opacity={faded ? 0.35 : 1}
        strokeLinejoin="round"
      >
        <path
          d="M8 -14 Q-8 -10 -12 -5 Q-2 -6 10 -6Z"
          fill={body}
          stroke={stroke}
          strokeWidth={sw}
        />
        <rect
          x={14}
          y={-9}
          width={8}
          height={9}
          rx={3}
          fill={body}
          stroke={stroke}
          strokeWidth={sw}
        />
        <rect
          x={28}
          y={-9}
          width={8}
          height={9}
          rx={3}
          fill={body}
          stroke={stroke}
          strokeWidth={sw}
        />
        {[14, 22, 30].map((sx) => (
          <path
            key={sx}
            d={`M${sx - 4} -23.5 L${sx} -30 L${sx + 4} -24Z`}
            fill={spike}
            stroke={stroke}
            strokeWidth={sw}
          />
        ))}
        <ellipse
          cx={24}
          cy={-15}
          rx={20}
          ry={10}
          fill={body}
          stroke={stroke}
          strokeWidth={sw}
        />
        <ellipse cx={26} cy={-11} rx={12} ry={4} fill={belly} />
        <ellipse
          cx={48}
          cy={-17}
          rx={12}
          ry={10}
          fill={body}
          stroke={stroke}
          strokeWidth={sw}
        />
        <circle
          cx={51}
          cy={-20}
          r={4.6}
          fill="#fff"
          stroke={stroke}
          strokeWidth={classic ? 0 : 2}
        />
        <circle cx={52.4} cy={-19.6} r={2.4} fill={classic ? "#535353" : ink} />
      </g>
    );
  const len = pose === "air" ? 8 : 12;
  return (
    <g
      transform={`translate(${x} ${y})`}
      opacity={faded ? 0.35 : 1}
      strokeLinejoin="round"
    >
      <rect
        x={10}
        y={-len}
        width={8}
        height={len}
        rx={3}
        fill={body}
        stroke={stroke}
        strokeWidth={sw}
      />
      <rect
        x={22}
        y={-len}
        width={8}
        height={len}
        rx={3}
        fill={body}
        stroke={stroke}
        strokeWidth={sw}
      />
      <path
        d="M8 -26 Q-6 -22 -10 -12 Q-1 -15 10 -13Z"
        fill={body}
        stroke={stroke}
        strokeWidth={sw}
      />
      <ellipse
        cx={19}
        cy={-22}
        rx={15}
        ry={13}
        fill={body}
        stroke={stroke}
        strokeWidth={sw}
      />
      <ellipse cx={22} cy={-17} rx={9} ry={6.5} fill={belly} />
      {(
        [
          [6, -28],
          [12, -34],
          [20, -36],
        ] as const
      ).map(([sx, sy]) => (
        <path
          key={sx}
          d={`M${sx - 4} ${sy + 3} L${sx} ${sy - 4} L${sx + 4} ${sy + 2}Z`}
          fill={spike}
          stroke={stroke}
          strokeWidth={sw}
        />
      ))}
      <rect
        x={27}
        y={-22}
        width={8}
        height={5}
        rx={2.5}
        fill={body}
        stroke={stroke}
        strokeWidth={sw}
      />
      <ellipse
        cx={33}
        cy={-38}
        rx={13.5}
        ry={12}
        fill={body}
        stroke={stroke}
        strokeWidth={sw}
      />
      <circle
        cx={36}
        cy={-41}
        r={4.8}
        fill="#fff"
        stroke={stroke}
        strokeWidth={classic ? 0 : 2}
      />
      <circle cx={37.4} cy={-40.6} r={2.5} fill={classic ? "#535353" : ink} />
      {!classic && (
        <path
          d="M36.2 -32.6 A4 4 0 0 0 43.6 -33.4"
          fill="none"
          stroke={ink}
          strokeWidth={1.8}
          strokeLinecap="round"
        />
      )}
    </g>
  );
}

type Ob = NonNullable<DinoRunDiagram["obstacles"]>[number];

function Obstacle({ o, classic }: { o: Ob; classic: boolean }) {
  const ink = classic ? "none" : C.ink;
  const g = classic ? "#535353" : null;
  if (o.kind === "reed") {
    const n = o.n ?? 2;
    const w = o.w ?? (n === 1 ? 16 : n === 2 ? 32 : 46);
    const h = o.h ?? 40;
    return (
      <g>
        {Array.from({ length: n }, (_, i) => {
          const cx =
            o.x + (n === 1 ? w / 2 : 7 + (i * (w - 14)) / Math.max(1, n - 1));
          const hh = h - (i % 2) * 5;
          return (
            <g key={i}>
              <path
                d={`M${cx - 1} ${GROUND_Y} Q${cx - 9} ${Y(hh * 0.4)} ${cx - 11 + i * 2} ${Y(hh * 0.7)} Q${cx - 3} ${Y(hh * 0.4)} ${cx + 2} ${GROUND_Y}Z`}
                fill={g ?? "#4FAE3E"}
                stroke={ink}
                strokeWidth={2}
              />
              <line
                x1={cx}
                y1={GROUND_Y}
                x2={cx}
                y2={Y(hh - 2)}
                stroke={g ?? C.ink}
                strokeWidth={5}
              />
              {!classic && (
                <line
                  x1={cx}
                  y1={GROUND_Y}
                  x2={cx}
                  y2={Y(hh - 2)}
                  stroke="#6FC653"
                  strokeWidth={2.4}
                />
              )}
              <rect
                x={cx - 4.5}
                y={Y(hh) + 4}
                width={9}
                height={17}
                rx={4.5}
                fill={g ?? "#9A5B2C"}
                stroke={ink}
                strokeWidth={2}
              />
            </g>
          );
        })}
      </g>
    );
  }
  if (o.kind === "rock") {
    const w = o.w ?? 30;
    const h = o.h ?? 22;
    return (
      <path
        d={`M${o.x} ${GROUND_Y} Q${o.x - 1} ${Y(h * 0.75)} ${o.x + w * 0.35} ${Y(h)} Q${o.x + w * 0.8} ${Y(h + 2)} ${o.x + w} ${Y(h * 0.35)} Q${o.x + w + 2} ${Y(2)} ${o.x + w} ${GROUND_Y}Z`}
        fill={g ?? "#93A8B5"}
        stroke={ink}
        strokeWidth={2}
      />
    );
  }
  if (o.kind === "log") {
    const w = o.w ?? 80;
    const h = o.h ?? 22;
    return (
      <g>
        <rect
          x={o.x}
          y={Y(h)}
          width={w}
          height={h}
          rx={h / 2}
          fill={g ?? "#B3753A"}
          stroke={ink}
          strokeWidth={2}
        />
        <ellipse
          cx={o.x + w - h * 0.32}
          cy={Y(h / 2)}
          rx={h * 0.32}
          ry={h / 2 - 1}
          fill={classic ? "#f7f7f7" : "#F2C27F"}
          stroke={classic ? "#535353" : C.ink}
          strokeWidth={2}
        />
      </g>
    );
  }
  // dragonfly
  const y = o.y ?? 34;
  const h = o.h ?? 22;
  const cy = Y(y + h / 2);
  return (
    <g>
      <ellipse
        cx={o.x + 18}
        cy={cy - 9}
        rx={5}
        ry={10}
        fill={classic ? "#bdbdbd" : "#DCF5FF"}
        stroke={classic ? "none" : "rgba(10,31,43,0.6)"}
        strokeWidth={1.2}
        transform={`rotate(20 ${o.x + 18} ${cy - 9})`}
      />
      <ellipse
        cx={o.x + 27}
        cy={cy - 8}
        rx={4.5}
        ry={8.5}
        fill={classic ? "#bdbdbd" : "#DCF5FF"}
        stroke={classic ? "none" : "rgba(10,31,43,0.6)"}
        strokeWidth={1.2}
        transform={`rotate(25 ${o.x + 27} ${cy - 8})`}
      />
      <rect
        x={o.x + 12}
        y={cy - 3}
        width={(o.w ?? 42) - 12}
        height={7}
        rx={3.5}
        fill={g ?? "#7B61FF"}
        stroke={ink}
        strokeWidth={2}
      />
      <circle
        cx={o.x + 8}
        cy={cy}
        r={7.5}
        fill={g ?? "#7B61FF"}
        stroke={ink}
        strokeWidth={2}
      />
      <circle cx={o.x + 5.5} cy={cy - 2.5} r={3.2} fill="#fff" />
    </g>
  );
}

function bbox(o: Ob): [number, number, number, number] {
  const w =
    o.w ??
    (o.kind === "reed"
      ? (o.n ?? 2) === 1
        ? 16
        : (o.n ?? 2) === 2
          ? 32
          : 46
      : o.kind === "rock"
        ? 30
        : o.kind === "log"
          ? 80
          : 42);
  const h = o.h ?? (o.kind === "reed" ? 40 : o.kind === "fly" ? 22 : 22);
  const y = o.kind === "fly" ? (o.y ?? 34) : 0;
  return [o.x, y, w, h];
}

export function DinoRun({ d, alt }: { d: DinoRunDiagram; alt: string }) {
  const classic = !!d.classic;
  const night = !!d.night && !classic;
  const [x0, x1] = d.window ?? [0, 560];
  const w = x1 - x0;
  const top = GROUND_Y - TOP;
  const H = TOP + BELOW;
  const id = `dr${x0}${x1}${(d.obstacles ?? []).length}${(d.jumps ?? []).length}${classic ? "c" : ""}${night ? "n" : ""}`;
  const dino = d.dino ?? {};
  return (
    <Svg
      alt={alt}
      viewBox={`${x0} ${top} ${w} ${H}`}
      maxWidth={Math.min(720, w * 1.4)}
    >
      <defs>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1">
          <stop
            offset="0"
            stopColor={classic ? "#f7f7f7" : night ? "#0b1d3c" : "#7fd6e6"}
          />
          <stop
            offset="1"
            stopColor={classic ? "#f7f7f7" : night ? "#24466f" : "#dcf6ea"}
          />
        </linearGradient>
      </defs>
      <rect x={x0} y={top} width={w} height={H} fill={`url(#${id}s)`} />
      {classic ? (
        <rect x={x0} y={GROUND_Y - 1} width={w} height={2} fill="#535353" />
      ) : (
        <>
          <rect
            x={x0}
            y={GROUND_Y - 80}
            width={w}
            height={44}
            fill={night ? "#1c4a6a" : "#38BFC1"}
          />
          <rect
            x={x0}
            y={GROUND_Y - 38}
            width={w}
            height={20}
            fill={night ? "#2c5b3a" : "#6FC653"}
          />
          <rect
            x={x0}
            y={GROUND_Y - 20}
            width={w}
            height={BELOW + 20}
            fill={night ? "#6b6a7a" : "#F4DDA6"}
          />
          <rect
            x={x0}
            y={GROUND_Y - 20}
            width={w}
            height={4}
            fill={night ? "#5d5c6c" : "#E3C27F"}
          />
          {night && <circle cx={x1 - 40} cy={top + 34} r={16} fill="#FFF3C4" />}
        </>
      )}
      {(d.berries ?? []).map((b, i) => (
        <g key={i}>
          {[
            [-3.5, 1.5],
            [3.5, 1.5],
            [0, -4],
          ].map(([dx, dy], k) => (
            <circle
              key={k}
              cx={b.x + dx}
              cy={Y(b.y) + dy}
              r={4.4}
              fill={classic ? "#535353" : i % 2 ? "#FF4F8B" : "#5B6CFF"}
              stroke={classic ? "none" : C.ink}
              strokeWidth={1.5}
            />
          ))}
        </g>
      ))}
      {(d.obstacles ?? []).map((o, i) => (
        <Obstacle key={i} o={o} classic={classic} />
      ))}
      {(d.obstacles ?? []).map((o, i) => {
        if (!o.ring) return null;
        const [bx, by, bw, bh] = bbox(o);
        return (
          <rect
            key={`r${i}`}
            x={bx - 6}
            y={Y(by + bh) - 6}
            width={bw + 12}
            height={bh + 12}
            rx={8}
            fill="none"
            stroke={
              o.ring === "lime"
                ? classic
                  ? "#2f9e44"
                  : C.lime
                : classic
                  ? "#e8590c"
                  : C.orange
            }
            strokeWidth={3.5}
            strokeDasharray={o.ring === "orange" ? "6 5" : undefined}
          />
        );
      })}
      {(d.jumps ?? []).map((j, i) => {
        const pts = jumpPath(j.x, j.v, j.hold ?? 0);
        const color =
          j.color === "orange"
            ? classic
              ? "#e8590c"
              : C.orange
            : classic
              ? "#2f9e44"
              : night
                ? C.lime
                : "#fff";
        // the path of the middle of the dino's feet
        const mid = DINO.w / 2;
        return (
          <polyline
            key={i}
            points={pts
              .map(([x, h]) => `${(x + mid).toFixed(1)},${Y(h).toFixed(1)}`)
              .join(" ")}
            fill="none"
            stroke={color}
            strokeWidth={4}
            strokeLinecap="round"
            strokeDasharray="0.5 9"
          />
        );
      })}
      {(d.ghosts ?? []).map((gd, i) => (
        <Dino
          key={i}
          x={gd.x}
          h={gd.h}
          pose={gd.pose ?? "air"}
          classic={classic}
          faded
        />
      ))}
      {d.dino !== undefined && (
        <Dino
          x={dino.x ?? DINO_X}
          h={dino.h ?? 0}
          pose={dino.pose ?? "run"}
          classic={classic}
        />
      )}
      {(d.arrows ?? []).map((a, i) => (
        <Arrow
          key={i}
          x1={a.from[0]}
          y1={Y(a.from[1])}
          x2={a.to[0]}
          y2={Y(a.to[1])}
          color={
            classic
              ? "#535353"
              : a.color === "orange"
                ? C.orange
                : a.color === "cream"
                  ? C.cream
                  : night
                    ? C.lime
                    : C.ink
          }
          width={3}
        />
      ))}
      {(d.labels ?? []).map((l, i) => (
        <text
          key={i}
          x={l.x}
          y={Y(l.h)}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={14}
          fontWeight={800}
          fill={classic ? "#535353" : night ? C.text : C.ink}
        >
          {l.text}
        </text>
      ))}
    </Svg>
  );
}
