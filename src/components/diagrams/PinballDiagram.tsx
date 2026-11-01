import type { PinballDiagram, PinballPart } from "@/content/articles/types";
import {
  ARCH_PTS,
  BUMPERS,
  CX,
  DROP_W,
  DROP_Y,
  DROPS,
  FLIP,
  HOP_X,
  HOPS,
  LANE,
  LANES,
  ORBIT_GUIDE,
  PIVOTS,
  R,
  SAUCER,
  SEPARATOR,
  SLING,
  TH,
  TW,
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
  lanes: { at: [184, 34], to: [[184, 70]] },
  bumpers: { at: [184, 290], to: [[184, 262]] },
  hop: { at: [118, 410], to: [[66, 372]] },
  drops: { at: [184, 380], to: [[184, 352]] },
  saucer: { at: [292, 244], to: [[292, 278]] },
  orbits: { at: [80, 172], to: [[30, 250]] },
  slings: {
    at: [184, 470],
    to: [
      [90, 530],
      [278, 530],
    ],
  },
  inlanes: { at: [118, 470], to: [[58, 520]] },
  outlanes: { at: [60, 690], to: [[28, 640]] },
  flippers: {
    at: [184, 590],
    to: [
      [150, 640],
      [218, 640],
    ],
  },
  plunger: { at: [330, 690], to: [[372, 700]] },
  drain: { at: [184, 712], to: [[184, 690]] },
  mult: { at: [184, 548], to: [[184, 530]] },
  kickbacks: { at: [80, 620], to: [[34, 610]] },
};

function Lotus({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g>
      <circle cx={x + 2} cy={y + 3} r={r + 3} fill="#3f8c1e" />
      <circle cx={x} cy={y} r={r + 2} fill="#5fae2c" />
      {Array.from({ length: 8 }, (_, k) => (
        <ellipse
          key={k}
          cx={x}
          cy={y - r * 0.5}
          rx={r * 0.34}
          ry={r * 0.52}
          fill={k % 2 ? "#ffb3cd" : "#ff7aa8"}
          transform={`rotate(${k * 45} ${x} ${y})`}
        />
      ))}
      <circle cx={x} cy={y} r={r * 0.3} fill="#ffc93c" />
    </g>
  );
}

function Flipper({ f, up }: { f: number; up: boolean }) {
  const pv = PIVOTS[f];
  const a = f ? Math.PI - (up ? FLIP.up : FLIP.rest) : up ? FLIP.up : FLIP.rest;
  const { L, r1, r2 } = FLIP;
  const d = `M0 ${-r1} L${L} ${-r2} A${r2} ${r2} 0 0 1 ${L} ${r2} L0 ${r1} A${r1} ${r1} 0 0 1 0 ${-r1}Z`;
  return (
    <g transform={`translate(${pv.x} ${pv.y}) rotate(${(a * 180) / Math.PI})`}>
      <path d={d} fill={C.lime} stroke="#4b8a12" strokeWidth={3} />
      <circle r={3.2} fill={C.ink} />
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
  const y0 = flippersOnly ? 440 : 0;
  const h = TH - y0;
  const rail = (pts: number[][], w = 5) => (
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
        stroke={C.cream}
        strokeWidth={w}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  );
  const sling = (side: number) => {
    const X = (x: number) => (side ? mx(x) : x);
    const pts = [SLING.a, SLING.b, SLING.c].map(([x, y]) => [X(x), y]);
    return (
      <g key={`s${side}`}>
        <path
          d={`${line(pts)}Z`}
          fill={C.cream}
          stroke={C.ink}
          strokeWidth={3}
          strokeLinejoin="round"
        />
        <path
          d={line([pts[0], pts[2]])}
          stroke={C.orange}
          strokeWidth={4}
          strokeLinecap="round"
        />
      </g>
    );
  };
  const flip = d.flippers ?? ["down", "down"];
  return (
    <Svg
      alt={alt}
      viewBox={`0 ${y0} ${TW} ${h}`}
      maxWidth={flippersOnly ? 460 : 340}
    >
      <defs>
        <linearGradient id="pbWater" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#38c6cf" />
          <stop offset="1" stopColor="#0f7383" />
        </linearGradient>
      </defs>
      <rect x={0} y={y0} width={TW} height={h} fill={C.water} rx={16} />
      <path
        d={`M12 ${TH} ${line(ARCH_PTS).replace("M", "L")} L${LANE.x1} ${TH}Z`}
        fill="url(#pbWater)"
      />
      <rect
        x={LANE.x0}
        y={LANE.top}
        width={LANE.x1 - LANE.x0}
        height={TH - LANE.top}
        fill="#0d5f6c"
      />
      {rail(ARCH_PTS, 6)}
      {rail(
        [
          [12, 190],
          [12, TH],
        ],
        6,
      )}
      {rail(
        [
          [LANE.x1, 190],
          [LANE.x1, TH],
        ],
        6,
      )}
      {rail([
        [LANE.x0, LANE.top],
        [LANE.x0, TH],
      ])}
      {[0, 1].map((side) => {
        const X = (x: number) => (side ? mx(x) : x);
        return (
          <g key={side}>
            {rail(
              [
                [X(ORBIT_GUIDE.x), ORBIT_GUIDE.top + (side ? 26 : 0)],
                [X(ORBIT_GUIDE.x), ORBIT_GUIDE.bottom],
              ],
              6,
            )}
            {rail([
              [X(12), 430],
              [X(30), 460],
            ])}
            {rail(SEPARATOR.map(([x, y]) => [X(x), y]))}
            {sling(side)}
            <circle
              cx={X(44)}
              cy={490}
              r={5}
              fill={C.orange}
              stroke={C.ink}
              strokeWidth={2}
            />
          </g>
        );
      })}
      {[124, 164, 204, 244].map((x) => (
        <g key={x}>
          {rail(
            [
              [x, 60],
              [x, 100],
            ],
            6,
          )}
        </g>
      ))}
      {LANES.map((x) => (
        <circle key={x} cx={x} cy={112} r={6.5} fill={C.lime} opacity={0.9} />
      ))}
      {BUMPERS.map((b) => (
        <Lotus key={b.x * 1000 + b.y} x={b.x} y={b.y} r={b.r} />
      ))}
      {DROPS.map((x) => (
        <ellipse
          key={x}
          cx={x}
          cy={DROP_Y - 3}
          rx={DROP_W / 2}
          ry={7}
          fill="#6fd23a"
          stroke={C.ink}
          strokeWidth={1.5}
        />
      ))}
      {HOPS.map((y, i) => (
        <g key={y}>
          <rect
            x={HOP_X - 3}
            y={y - 12}
            width={7}
            height={24}
            rx={2}
            fill="#ff7aa8"
            stroke={C.ink}
            strokeWidth={1.5}
          />
          <circle cx={HOP_X + 22} cy={y} r={9} fill="#ff7aa8" />
          <text
            x={HOP_X + 22}
            y={y + 4}
            textAnchor="middle"
            fontSize={11}
            fontWeight={900}
            fill={C.ink}
          >
            {"HOP"[i]}
          </text>
        </g>
      ))}
      <circle
        cx={SAUCER.x}
        cy={SAUCER.y}
        r={16}
        fill="#8a5a2b"
        stroke="#5b3716"
        strokeWidth={2}
      />
      <circle cx={SAUCER.x} cy={SAUCER.y} r={10} fill="#2b1a0a" />
      {[2, 3, 4, 5].map((n, k) => (
        <g key={n}>
          <circle
            cx={CX - 36 + k * 24}
            cy={520}
            r={9}
            fill="rgba(10,31,43,0.35)"
          />
          <text
            x={CX - 36 + k * 24}
            y={524}
            textAnchor="middle"
            fontSize={10}
            fontWeight={800}
            fill={C.ink}
          >
            ×{n}
          </text>
        </g>
      ))}
      {/* plunger */}
      <rect
        x={LANE.ball - 12}
        y={LANE.rest}
        width={24}
        height={6}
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
              strokeWidth={5}
              strokeLinecap="round"
              strokeDasharray="2 9"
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
          <circle cx={b.x - 3} cy={b.y - 3} r={2.6} fill="#fff" />
        </g>
      ))}
      {(d.labels ?? []).map((part) => {
        const sp = SPOTS[part];
        const text = t[part];
        const w = text.length * 7.4 + 16;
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
                  r={3.5}
                  fill="#fff"
                  stroke={C.ink}
                  strokeWidth={1.5}
                />
              </g>
            ))}
            <rect
              x={sp.at[0] - w / 2}
              y={sp.at[1] - 11}
              width={w}
              height={22}
              rx={11}
              fill={C.ink}
              opacity={0.88}
            />
            <text
              x={sp.at[0]}
              y={sp.at[1] + 4.5}
              textAnchor="middle"
              fontSize={13}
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
