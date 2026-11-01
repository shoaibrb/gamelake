import type { MancalaDiagram } from "@/content/articles/types";
import { isStore, ownerOf, pitNo, sow, storeOf } from "@/games/mancala/engine";
import type { DiagramStrings } from "./strings";
import { C, Svg } from "./Diagram";

/*
 * The Mancala board as the game draws it (you along the bottom, your store on the right), with stones
 * as pearls. A sowing is worked out with the game's own engine, so the numbers, arrows and captures are
 * exactly what the game would do.
 */
const WOOD = "#c9955a";
const WOOD_D = "#8a5a2c";
const BOWL = "#176f7c";
const PEARLS = ["#fff8ee", "#ffd3e2", "#c4f0ec", "#e2d4ff", "#fff0bf"];

const W = 800;
const H = 330;
const COL0 = 116;
const COLW = (W - 2 * COL0) / 6;

function at(i: number): { x: number; y: number; rx: number; ry: number } {
  if (isStore(i))
    return { x: i === 6 ? W - 58 : 58, y: H / 2, rx: 40, ry: 116 };
  const mine = ownerOf(i) === 0;
  const col = mine ? pitNo(i) : 5 - pitNo(i);
  return { x: COL0 + COLW * (col + 0.5), y: mine ? 228 : 102, rx: 41, ry: 46 };
}

function Pearls({ i, n }: { i: number; n: number }) {
  const p = at(i);
  const shown = Math.min(n, isStore(i) ? 30 : 12);
  return (
    <g>
      {Array.from({ length: shown }, (_, k) => {
        const r = (isStore(i) ? 0.13 : 0.24) * Math.sqrt(k);
        const a = k * 2.39996;
        return (
          <circle
            key={k}
            cx={p.x + r * p.rx * 0.8 * Math.cos(a)}
            cy={p.y + r * p.ry * 0.75 * Math.sin(a) - (isStore(i) ? 10 : 6)}
            r={8}
            fill={PEARLS[(i * 7 + k * 3) % PEARLS.length]}
            stroke="#5a6b80"
            strokeOpacity={0.35}
            strokeWidth={1}
          />
        );
      })}
    </g>
  );
}

export function Mancala({
  d,
  alt,
  t,
}: {
  d: MancalaDiagram;
  alt: string;
  t: DiagramStrings["mancala"];
}) {
  const side = d.side ?? 0;
  const st =
    d.sow !== undefined && d.board[d.sow] > 0
      ? sow(d.board, side, d.sow)
      : null;
  const shown = d.after && st ? st.board : d.board;
  // the order each pit got its stone (the last time, if the sowing went all the way round)
  const order = new Map<number, number>();
  st?.path.forEach((p, k) => order.set(p, k + 1));
  const last = st ? st.path[st.path.length - 1] : null;
  const good = new Set(d.good ?? []);
  const bad = new Set(d.bad ?? []);
  if (st?.extra) good.add(storeOf(side));
  return (
    <Svg alt={alt} viewBox={`0 0 ${W} ${H + 40}`} maxWidth={d.maxWidth ?? 640}>
      <rect
        x={6}
        y={14}
        width={W - 12}
        height={H - 18}
        rx={120}
        fill={WOOD_D}
      />
      <rect x={6} y={6} width={W - 12} height={H - 18} rx={120} fill={WOOD} />
      {Array.from({ length: 14 }, (_, i) => {
        const p = at(i);
        const n = shown[i];
        const ring = good.has(i) ? C.lime : bad.has(i) ? C.orange : null;
        const labelY = isStore(i)
          ? p.y + p.ry - 26
          : ownerOf(i) === 0
            ? p.y + p.ry + 22
            : p.y - p.ry - 10;
        return (
          <g key={i}>
            {ring && (
              <ellipse
                cx={p.x}
                cy={p.y}
                rx={p.rx + 7}
                ry={p.ry + 7}
                fill="none"
                stroke={ring}
                strokeWidth={6}
              />
            )}
            <ellipse
              cx={p.x}
              cy={p.y}
              rx={p.rx}
              ry={p.ry}
              fill={BOWL}
              stroke="#5a3414"
              strokeWidth={3}
            />
            <Pearls i={i} n={n} />
            <g>
              <rect
                x={p.x - 19}
                y={labelY - 17}
                width={38}
                height={24}
                rx={12}
                fill={C.cream}
                stroke="#5a3414"
                strokeWidth={2}
              />
              <text
                x={p.x}
                y={labelY + 1}
                textAnchor="middle"
                fontSize={17}
                fontWeight={800}
                fill={C.ink}
              >
                {n}
              </text>
            </g>
            {order.has(i) && (
              <g>
                <circle
                  cx={p.x + p.rx * 0.7}
                  cy={p.y - p.ry * 0.62}
                  r={13}
                  fill={i === last ? C.lime : "#ffffff"}
                  stroke={C.ink}
                  strokeWidth={2}
                />
                <text
                  x={p.x + p.rx * 0.7}
                  y={p.y - p.ry * 0.62 + 5}
                  textAnchor="middle"
                  fontSize={14}
                  fontWeight={800}
                  fill={C.ink}
                >
                  {order.get(i)}
                </text>
              </g>
            )}
            {d.labels?.[i] && (
              <text
                x={p.x}
                y={ownerOf(i) === 0 ? H + 32 : 4}
                textAnchor="middle"
                fontSize={17}
                fontWeight={800}
                fill={C.lime}
                stroke={C.ink}
                strokeWidth={0.6}
                dominantBaseline={ownerOf(i) === 0 ? "auto" : "hanging"}
              >
                {d.labels[i]}
              </text>
            )}
          </g>
        );
      })}
      {d.sow !== undefined && (
        <ellipse
          cx={at(d.sow).x}
          cy={at(d.sow).y}
          rx={at(d.sow).rx + 7}
          ry={at(d.sow).ry + 7}
          fill="none"
          stroke={C.lime}
          strokeWidth={5}
          strokeDasharray="10 7"
        />
      )}
      {st?.capture && (
        <CaptureArrow
          from={st.capture.opp}
          pit={st.capture.pit}
          to={storeOf(side)}
        />
      )}
      <text
        x={W - 58}
        y={H + 30}
        textAnchor="middle"
        fontSize={16}
        fontWeight={700}
        fill={C.muted}
      >
        {t.you}
      </text>
      <text
        x={58}
        y={H + 30}
        textAnchor="middle"
        fontSize={16}
        fontWeight={700}
        fill={C.muted}
      >
        {t.foe}
      </text>
    </Svg>
  );
}

/** Orange arrows: the captured pit and your landing pit both go into your store. */
function CaptureArrow({
  from,
  pit,
  to,
}: {
  from: number;
  pit: number;
  to: number;
}) {
  const a = at(from);
  const b = at(pit);
  const s = at(to);
  const path = (x1: number, y1: number) => {
    const mx = (x1 + s.x) / 2;
    return `M${x1} ${y1} Q${mx} ${H / 2 - 4} ${s.x - (s.x > W / 2 ? 34 : -34)} ${s.y}`;
  };
  return (
    <g
      fill="none"
      stroke={C.orange}
      strokeWidth={5}
      strokeLinecap="round"
      opacity={0.95}
    >
      <path d={path(a.x, a.y + 30)} strokeDasharray="2 10" />
      <path d={path(b.x, b.y - 30)} strokeDasharray="2 10" />
      <circle
        cx={s.x - (s.x > W / 2 ? 34 : -34)}
        cy={s.y}
        r={7}
        fill={C.orange}
        stroke="none"
      />
      <ellipse cx={a.x} cy={a.y} rx={a.rx + 7} ry={a.ry + 7} />
    </g>
  );
}
