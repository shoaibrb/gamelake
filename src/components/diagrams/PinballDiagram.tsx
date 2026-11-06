import type { PinballDiagram, PinballPart } from "@/content/articles/types";
import {
  ARCH_PTS,
  BAY_BUMPERS,
  BAY_FLOOR,
  BAY_WALL,
  BUBBLE,
  BUMPERS,
  CX,
  DROP_W,
  DROP_Y,
  DROPS,
  FLIP,
  INNER_PTS,
  LANE,
  LANE_POSTS,
  LANES,
  MOON_X,
  MOONS,
  PIVOTS,
  R,
  RAMP_MOUTHS,
  RAMPS,
  RORBIT,
  SEPARATOR,
  SLING,
  TH,
  TW,
  WHIRL,
} from "@/games/pinball/engine";
import type { DiagramStrings } from "./strings";
import { Arrow, C, Svg } from "./Diagram";

/*
 * GameLake's pinball table for the guides, drawn from the game engine's own geometry (walls,
 * bumpers, targets and flipper angles), so a diagram can't drift from the real table.
 */

const mx = (x: number) => 2 * CX - x;
const line = (pts: number[][]) =>
  pts
    .map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`)
    .join(" ");

/** Where each label sits (text centre) and the point its leader line touches. */
const SPOTS: Record<
  PinballPart,
  { at: [number, number]; to: [number, number][] }
> = {
  lanes: { at: [274, 236], to: [[274, 204]] },
  bumpers: { at: [300, 410], to: [[290, 380]] },
  moon: { at: [380, 600], to: [[444, 520]] },
  drops: { at: [262, 676], to: [[262, 632]] },
  whirlpool: { at: [262, 456], to: [[262, 498]] },
  bay: { at: [110, 660], to: [[90, 520]] },
  ramps: {
    at: [290, 560],
    to: [
      [197, 490],
      [374, 500],
    ],
  },
  orbits: { at: [150, 74], to: [[58, 300]] },
  slings: {
    at: [259, 800],
    to: [
      [134, 800],
      [384, 800],
    ],
  },
  inlanes: { at: [140, 700], to: [[74, 760]] },
  outlanes: { at: [420, 690], to: [[485, 760]] },
  flippers: {
    at: [259, 860],
    to: [
      [205, 922],
      [313, 922],
    ],
  },
  plunger: { at: [440, 965], to: [[515, 941]] },
  drain: { at: [259, 985], to: [[259, 955]] },
  mult: { at: [259, 724], to: [[259, 748]] },
  kickbacks: { at: [440, 860], to: [[485, 900]] },
};

function Flipper({ f, up }: { f: number; up: boolean }) {
  const pv = PIVOTS[f];
  const a = f ? Math.PI - (up ? FLIP.up : FLIP.rest) : up ? FLIP.up : FLIP.rest;
  const { L, r1, r2 } = FLIP;
  const d = `M0 ${-r1} L${L} ${-r2} A${r2} ${r2} 0 0 1 ${L} ${r2} L0 ${r1} A${r1} ${r1} 0 0 1 0 ${-r1}Z`;
  return (
    <g transform={`translate(${pv.x} ${pv.y}) rotate(${(a * 180) / Math.PI})`}>
      <path d={d} fill={C.lime} stroke={C.cream} strokeWidth={3} />
      <circle r={5} fill={C.ink} />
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
  const rail = (pts: number[][], w = 6, color: string = C.cream) => (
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
  const lantern = (x: number, y: number, r: number, key: string) => (
    <g key={key}>
      <circle cx={x} cy={y} r={r + 2} fill="#0a1a2a" stroke="#2bb5b0" strokeWidth={4} />
      <circle cx={x} cy={y} r={r - 6} fill="#ffd76a" />
      <circle cx={x - (r - 6) * 0.3} cy={y - (r - 6) * 0.32} r={(r - 6) * 0.22} fill="#fff" />
    </g>
  );
  return (
    <Svg
      alt={alt}
      viewBox={`0 ${y0} ${TW} ${h}`}
      maxWidth={flippersOnly ? 460 : 380}
    >
      <defs>
        <linearGradient id="pbLake" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#081631" />
          <stop offset="0.42" stopColor="#10305a" />
          <stop offset="0.78" stopColor="#11566a" />
          <stop offset="1" stopColor="#167a76" />
        </linearGradient>
      </defs>
      <rect x={0} y={y0} width={TW} height={h} fill="#0b161c" rx={24} />
      <path
        d={`M24 ${TH} ${line(ARCH_PTS).replace("M", "L")} L536 ${TH}Z`}
        fill="url(#pbLake)"
      />
      <rect
        x={LANE.x0}
        y={LANE.top}
        width={LANE.x1 - LANE.x0}
        height={TH - LANE.top}
        fill="rgba(6,18,26,0.55)"
      />
      <path
        d={`${line([[24, 404], ...BAY_WALL.slice(0, -1), ...BAY_FLOOR.slice().reverse()])}Z`}
        fill="rgba(10,42,74,0.7)"
      />
      {rail(ARCH_PTS)}
      {rail([
        [24, 300],
        [24, TH],
      ])}
      {rail([
        [536, 300],
        [536, TH],
      ])}
      {rail([
        [LANE.x0, LANE.top],
        [LANE.x0, TH],
      ])}
      {rail(INNER_PTS)}
      {rail([
        [RORBIT.x, RORBIT.top],
        [RORBIT.x, RORBIT.bottom],
      ])}
      {rail(BAY_WALL.slice(0, -1), 5, "#9fe0ff")}
      {rail(BAY_FLOOR, 5, "#9fe0ff")}
      {[0, 1].map((side) => {
        const X = (x: number) => (side ? mx(x) : x);
        const sl = [SLING.a, SLING.b, SLING.c].map(([x, y]) => [X(x), y]);
        return (
          <g key={side}>
            {rail(SEPARATOR.map(([x, y]) => [X(x), y]))}
            {rail([
              [X(92), 640],
              [X(92), 812],
            ])}
            <path
              d={`${line(sl)}Z`}
              fill={C.orange}
              stroke={C.cream}
              strokeWidth={4}
              strokeLinejoin="round"
            />
          </g>
        );
      })}
      {RAMP_MOUTHS.map((m, k) => (
        <g key={`m${k}`}>
          {rail([m[0], m[1]])}
          {rail([m[2], m[3]])}
        </g>
      ))}
      {LANE_POSTS.map((x) => (
        <g key={`p${x}`}>
          {rail([
            [x, 116],
            [x, 156],
          ])}
        </g>
      ))}
      {LANES.map((x, i) => (
        <g key={`l${x}`}>
          <circle cx={x} cy={186} r={13} fill={C.lime} stroke={C.ink} strokeWidth={2} />
          <text x={x} y={191} textAnchor="middle" fontSize={14} fontWeight={800} fill={C.ink}>
            {"LAKE"[i]}
          </text>
        </g>
      ))}
      <circle
        cx={WHIRL.x}
        cy={WHIRL.y}
        r={40}
        fill="none"
        stroke="#7fe7d6"
        strokeWidth={2}
        strokeDasharray="16 10"
      />
      <circle cx={WHIRL.x} cy={WHIRL.y} r={WHIRL.r} fill="#020b14" stroke={C.lime} strokeWidth={3} />
      {DROPS.map((x) => (
        <rect
          key={`d${x}`}
          x={x - DROP_W / 2}
          y={DROP_Y - 6}
          width={DROP_W}
          height={12}
          fill={C.cream}
          stroke={C.ink}
          strokeWidth={2}
        />
      ))}
      {MOONS.map((y, i) => (
        <g key={`mo${y}`}>
          <rect
            x={MOON_X - 4}
            y={y - 12}
            width={9}
            height={24}
            rx={3}
            fill={C.orange}
            stroke={C.ink}
            strokeWidth={2}
          />
          <circle cx={MOON_X - 24} cy={y} r={9} fill="#3a2f12" />
          <text x={MOON_X - 24} y={y + 4} textAnchor="middle" fontSize={11} fontWeight={900} fill="#ffd76a">
            {"MOON"[i]}
          </text>
        </g>
      ))}
      {BUMPERS.map((b, k) => lantern(b.x, b.y, b.r, `b${k}`))}
      {BAY_BUMPERS.map((b, k) => (
        <circle
          key={`bb${k}`}
          cx={b.x}
          cy={b.y}
          r={b.r}
          fill="#d9f86a"
          stroke="#56c8ff"
          strokeWidth={3}
        />
      ))}
      {lantern(BUBBLE.x, BUBBLE.y, BUBBLE.r, "bubble")}
      {[2, 3, 4, 5].map((n, k) => (
        <g key={`x${n}`}>
          <circle cx={208 + k * 34} cy={762} r={14} fill="#173a4a" stroke={C.ink} strokeWidth={2} />
          <text x={208 + k * 34} y={767} textAnchor="middle" fontSize={12} fontWeight={800} fill="#9fc3cd">
            {n}×
          </text>
        </g>
      ))}
      {RAMPS.map((rp, k) => (
        <path
          key={`r${k}`}
          d={line(rp.pts)}
          fill="none"
          stroke={k ? "rgba(191,246,238,0.6)" : "rgba(159,224,255,0.6)"}
          strokeWidth={26}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
      <circle cx={RAMPS[1].pts[11][0]} cy={RAMPS[1].pts[11][1]} r={16} fill="#ffd76a" stroke={C.ink} strokeWidth={3} />
      {/* plunger */}
      <rect
        x={LANE.ball - 15}
        y={LANE.rest}
        width={30}
        height={8}
        rx={2}
        fill={C.orange}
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
              stroke={s.bad ? C.orange : C.lime}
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
              color={s.bad ? C.orange : C.lime}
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
