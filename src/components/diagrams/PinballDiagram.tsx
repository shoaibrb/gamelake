import type { PinballDiagram, PinballPart } from "@/content/articles/types";
import {
  ARCH_PTS,
  BAY_BUMPERS,
  BAY_FLOOR,
  BAY_MOUTH,
  BAY_WALL,
  BUMPERS,
  CX,
  DROP_W,
  DROP_Y,
  DROPS,
  FLIP,
  GATE,
  GUIDE,
  KICK,
  LANE,
  LANE_POSTS,
  LANE_Y,
  LANES,
  LEFT_ISLAND,
  LEFT_ORBIT,
  MOON_X,
  MOONS,
  PIVOTS,
  POST_BOTTOM,
  POST_TOP,
  R,
  RETURN,
  RIGHT_ISLAND,
  SCOOPS,
  RIGHT_ORBIT,
  SLING,
  T,
  TH,
  TW,
  WHIRL,
} from "@/games/pinball/engine";
import type { DiagramStrings } from "./strings";
import { Arrow, C, Svg } from "./Diagram";

/*
 * GameLake's pinball table for the guides, drawn from the game engine's own geometry (walls with
 * their real thickness, bumpers, targets and flipper angles), so a diagram can't drift from the table.
 */

const mx = (x: number) => 2 * CX - x;
const mirror = (pts: number[][]) => pts.map(([x, y]) => [mx(x), y]);
const line = (pts: number[][]) =>
  pts
    .map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`)
    .join(" ");

/** Where each label sits (text centre) and the point its leader line touches. */
const SPOTS: Record<
  PinballPart,
  { at: [number, number]; to: [number, number][] }
> = {
  lanes: { at: [272, 66], to: [[272, 112]] },
  bumpers: { at: [330, 200], to: [[300, 232]] },
  moon: { at: [330, 470], to: [[426, 460]] },
  drops: { at: [285, 620], to: [[303, 546]] },
  whirlpool: { at: [380, 330], to: [[380, 380]] },
  bay: { at: [160, 300], to: [[160, 420]] },
  light: { at: [440, 664], to: [[477, 560]] },
  orbits: { at: [150, 640], to: [[47, 560]] },
  scoops: {
    at: [CX, 690],
    to: [
      [64, 620],
      [460, 622],
    ],
  },
  slings: {
    at: [CX, 820],
    to: [
      [130, 815],
      [mx(130), 815],
    ],
  },
  inlanes: { at: [150, 740], to: [[89, 790]] },
  outlanes: { at: [400, 740], to: [[482, 820]] },
  flippers: {
    at: [CX, 890],
    to: [
      [205, 940],
      [mx(205), 940],
    ],
  },
  plunger: { at: [440, 965], to: [[518, 941]] },
  drain: { at: [CX, 985], to: [[CX, 965]] },
  mult: { at: [CX, 730], to: [[CX, 760]] },
  kickbacks: { at: [400, 860], to: [[482, 900]] },
};

function Flipper({ f, up }: { f: number; up: boolean }) {
  const pv = PIVOTS[f];
  const a = f ? Math.PI - (up ? FLIP.up : FLIP.rest) : up ? FLIP.up : FLIP.rest;
  const { L, r1, r2 } = FLIP;
  const d = `M0 ${-r1} L${L} ${-r2} A${r2} ${r2} 0 0 1 ${L} ${r2} L0 ${r1} A${r1} ${r1} 0 0 1 0 ${-r1}Z`;
  return (
    <g transform={`translate(${pv.x} ${pv.y}) rotate(${(a * 180) / Math.PI})`}>
      <path d={d} fill="#efe4c8" stroke="#8a6a35" strokeWidth={2.5} />
      <circle r={5} fill="#a8843f" />
    </g>
  );
}

export function Pinball({
  d,
  alt,
  t,
}: {
  d: PinballDiagram;
  alt: string;
  t: DiagramStrings["pinball"];
}) {
  const flippersOnly = d.view === "flippers";
  const y0 = flippersOnly ? 640 : 0;
  const h = TH - y0;
  const rail = (pts: number[][], w = 6, color = "#d9b36a") => (
    <>
      <path
        d={line(pts)}
        fill="none"
        stroke={C.ink}
        strokeWidth={w + 3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={line(pts)}
        fill="none"
        stroke={color}
        strokeWidth={w}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  );
  const flip = d.flippers ?? ["down", "down"];
  return (
    <Svg
      alt={alt}
      viewBox={`0 ${y0} ${TW} ${h}`}
      maxWidth={flippersOnly ? 460 : 380}
    >
      <defs>
        <linearGradient id="pbLake" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1d2547" />
          <stop offset="0.4" stopColor="#181e3c" />
          <stop offset="0.8" stopColor="#151b36" />
          <stop offset="1" stopColor="#10152a" />
        </linearGradient>
      </defs>
      <rect x={0} y={y0} width={TW} height={h} fill="#0b0f1f" rx={24} />
      <path
        d={`M24 ${TH} ${line(ARCH_PTS).replace("M", "L")} L536 ${TH}Z`}
        fill="url(#pbLake)"
      />
      <path d={`${line(LEFT_ORBIT)}Z`} fill="rgba(6,8,22,0.6)" />
      <path d={`${line(RIGHT_ORBIT)}Z`} fill="rgba(6,8,22,0.6)" />
      <rect
        x={LANE.x0}
        y={LANE.top}
        width={LANE.x1 - LANE.x0}
        height={TH - LANE.top}
        fill="rgba(6,8,22,0.6)"
      />
      <path
        d={`${line([[90, BAY_WALL[0][1]], ...BAY_WALL, BAY_MOUTH.a, BAY_FLOOR[0]])}Z`}
        fill="#3a2f6e"
      />
      {rail([[24, TH], ...ARCH_PTS, [536, TH]], 2 * T.cabinet)}
      {rail(
        [
          [LANE.x0, LANE.top],
          [LANE.x0, TH],
        ],
        2 * T.cabinet,
      )}
      {rail([GATE.a, GATE.b], 2 * T.gate + 2)}
      {[LEFT_ISLAND, RIGHT_ISLAND].map((isl, k) => (
        <path
          key={`i${k}`}
          d={`${line(isl)}Z`}
          fill="#2a3566"
          stroke={C.cream}
          strokeWidth={2 * T.island}
          strokeLinejoin="round"
        />
      ))}
      {rail(BAY_WALL, 2 * T.bay, "#c9b6f0")}
      {rail(BAY_FLOOR, 2 * T.bay, "#c9b6f0")}
      {[0, 1].map((side) => {
        const X = (x: number) => (side ? mx(x) : x);
        const m = (pts: number[][]) => (side ? mirror(pts) : pts);
        const sl = [SLING.a, SLING.b, SLING.c].map(([x, y]) => [X(x), y]);
        return (
          <g key={side}>
            {rail(m(GUIDE), 2 * T.guide, "#e9c77f")}
            {rail(m(RETURN), 2 * T.ret, "#e9c77f")}
            <path
              d={`${line(sl)}Z`}
              fill="#3c4a8a"
              stroke={C.cream}
              strokeWidth={2 * T.sling}
              strokeLinejoin="round"
            />
            <circle cx={X(KICK.x)} cy={KICK.y} r={9} fill="#7a2020" />
          </g>
        );
      })}
      {LANE_POSTS.map((x) => (
        <g key={`p${x}`}>
          {rail(
            [
              [x, POST_TOP],
              [x, POST_BOTTOM],
            ],
            2 * T.post,
          )}
        </g>
      ))}
      {LANES.map((x, i) => (
        <g key={`l${x}`}>
          <circle cx={x} cy={LANE_Y} r={13} fill="#ffd27a" stroke={C.ink} strokeWidth={2} />
          <text x={x} y={LANE_Y + 5} textAnchor="middle" fontSize={14} fontWeight={800} fill={C.ink}>
            {"STAR"[i]}
          </text>
        </g>
      ))}
      {SCOOPS.map((sc, k) => (
        <g key={`s${k}`}>
          <rect
            x={Math.max(sc.zone.x0, 28) + 3}
            y={sc.zone.y0 - 4}
            width={Math.min(sc.zone.x1, LANE.x0 - 4) - Math.max(sc.zone.x0, 28) - 6}
            height={sc.zone.y1 - sc.zone.y0 + 8}
            rx={10}
            fill="none"
            stroke={k ? "#ffd27a" : "#ffb46b"}
            strokeWidth={2}
            strokeDasharray="6 5"
          />
          <circle cx={sc.x} cy={sc.y} r={16} fill="#020b14" stroke={k ? "#ffd27a" : "#ffb46b"} strokeWidth={3.5} />
          <path
            d={`M${sc.x - 7} ${sc.y + 3} L${sc.x} ${sc.y - 5} L${sc.x + 7} ${sc.y + 3}`}
            fill="none"
            stroke={k ? "#ffd27a" : "#ffb46b"}
            strokeWidth={3}
            strokeLinecap="round"
          />
        </g>
      ))}
      <circle cx={WHIRL.x} cy={WHIRL.y} r={WHIRL.r + 12} fill="#020b14" stroke="#c9a7ff" strokeWidth={4} />
      {DROPS.map((x) => (
        <rect
          key={`d${x}`}
          x={x - DROP_W / 2}
          y={DROP_Y - 6}
          width={DROP_W}
          height={12}
          fill="#ffb46b"
          stroke={C.ink}
          strokeWidth={2}
        />
      ))}
      {MOONS.map((y, i) => (
        <g key={`mo${y}`}>
          <rect
            x={MOON_X - 4}
            y={y - 11}
            width={8}
            height={22}
            rx={2}
            fill={C.orange}
            stroke={C.ink}
            strokeWidth={1.5}
          />
          <circle cx={413} cy={y} r={8} fill="#3a2f12" />
          <text x={413} y={y + 4} textAnchor="middle" fontSize={10} fontWeight={900} fill="#ffd76a">
            {"MOON"[i]}
          </text>
        </g>
      ))}
      {BUMPERS.map((b, k) => (
        <g key={`b${k}`}>
          <circle cx={b.x} cy={b.y} r={b.r} fill={["#e0b45f", "#7fa8c2", "#d48b80"][k]} stroke="#e9c77f" strokeWidth={3} />
          <circle cx={b.x} cy={b.y} r={b.r * 0.6} fill="#fff" />
          <text x={b.x} y={b.y + 5} textAnchor="middle" fontSize={14} fontWeight={900} fill={C.ink}>
            {b.pts}
          </text>
        </g>
      ))}
      {BAY_BUMPERS.map((b, k) => (
        <circle key={`bb${k}`} cx={b.x} cy={b.y} r={b.r} fill="#b49be0" stroke="#e9c77f" strokeWidth={2.5} />
      ))}
      {[2, 3, 4, 5].map((n, k) => (
        <g key={`x${n}`}>
          <circle cx={205 + k * 38} cy={772} r={12} fill="#232a52" stroke={C.ink} strokeWidth={2} />
          <text x={205 + k * 38} y={776} textAnchor="middle" fontSize={11} fontWeight={800} fill="#b9c0e0">
            {n}×
          </text>
        </g>
      ))}
      {/* plunger */}
      <rect
        x={LANE.ball - 12}
        y={LANE.rest}
        width={24}
        height={8}
        rx={2}
        fill={"#ffd27a"}
      />
      <Flipper f={0} up={flip[0] === "up"} />
      <Flipper f={1} up={flip[1] === "up"} />
      {(d.shots ?? []).map((s, k) => (
        <g key={k}>
          {s.pts.slice(0, -2).map((p, j) => (
            <line
              key={j}
              x1={p[0]}
              y1={p[1]}
              x2={s.pts[j + 1][0]}
              y2={s.pts[j + 1][1]}
              stroke={s.bad ? C.orange : "#ffd27a"}
              strokeWidth={7}
              strokeLinecap="round"
              strokeDasharray="2 12"
            />
          ))}
          {s.pts.length > 1 && (
            <Arrow
              x1={s.pts[s.pts.length - 2][0]}
              y1={s.pts[s.pts.length - 2][1]}
              x2={s.pts[s.pts.length - 1][0]}
              y2={s.pts[s.pts.length - 1][1]}
              color={s.bad ? C.orange : "#ffd27a"}
              width={5}
            />
          )}
        </g>
      ))}
      {(d.balls ?? []).map((b, k) => (
        <g key={k}>
          <circle cx={b.x + 2} cy={b.y + 3} r={R} fill="rgba(0,0,0,0.3)" />
          <circle
            cx={b.x}
            cy={b.y}
            r={R}
            fill="#eef4f5"
            stroke={C.ink}
            strokeWidth={1}
          />
          <circle cx={b.x - 3.5} cy={b.y - 3.5} r={3} fill="#fff" />
        </g>
      ))}
      {(d.labels ?? []).map((part) => {
        const sp = SPOTS[part];
        const text = t[part];
        const w = text.length * 9.6 + 20;
        return (
          <g key={part}>
            {sp.to.map(([x, y], j) => (
              <line
                key={j}
                x1={sp.at[0]}
                y1={sp.at[1]}
                x2={x}
                y2={y}
                stroke={C.ink}
                strokeWidth={4}
                strokeLinecap="round"
              />
            ))}
            {sp.to.map(([x, y], j) => (
              <g key={`d${j}`}>
                <line
                  x1={sp.at[0]}
                  y1={sp.at[1]}
                  x2={x}
                  y2={y}
                  stroke="#fff"
                  strokeWidth={1.6}
                  strokeLinecap="round"
                />
                <circle
                  cx={x}
                  cy={y}
                  r={4.5}
                  fill="#fff"
                  stroke={C.ink}
                  strokeWidth={1.5}
                />
              </g>
            ))}
            <rect
              x={sp.at[0] - w / 2}
              y={sp.at[1] - 14}
              width={w}
              height={28}
              rx={14}
              fill={C.ink}
              opacity={0.88}
            />
            <text
              x={sp.at[0]}
              y={sp.at[1] + 6}
              textAnchor="middle"
              fontSize={17}
              fontWeight={800}
              fill={C.text}
            >
              {text}
            </text>
          </g>
        );
      })}
    </Svg>
  );
}
