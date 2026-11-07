import type { CrossingDiagram } from "@/content/articles/types";
import { RcDefs } from "@/games/rivercrossing/Art";
import { C, Svg } from "./Diagram";

/*
 * River Crossing guide diagram: one row per crossing. Each bank shows its animals as a small picture and a count,
 * the boat in the middle shows who is aboard and which way it goes. Counts are [chickens, foxes, corn].
 * Pictures are the game's own sprites (src/games/rivercrossing/Art.tsx).
 */
const KINDS = ["chicken", "fox", "corn"] as const;
// width of each sprite in a row (height follows the sprite's own proportions)
const SW = { chicken: 24, fox: 34, corn: 20 } as const;
const SH = { chicken: 24, fox: 24.5, corn: 21.7 } as const;
const VB = { chicken: [56, 56], fox: [72, 52], corn: [46, 50] } as const;
const ROW = 50;
const HEAD = 26;
const W = 420;

function Group({ x, y, counts, flip }: { x: number; y: number; counts: number[]; flip?: boolean }) {
  let at = x;
  const out: React.ReactNode[] = [];
  counts.forEach((n, i) => {
    if (n <= 0) return;
    const k = KINDS[i];
    const w = SW[k];
    const h = SH[k];
    out.push(
      <g key={k}>
        <svg x={at} y={y - h} width={w} height={h} viewBox={`0 0 ${VB[k][0]} ${VB[k][1]}`} overflow="visible">
          <g transform={flip ? `translate(${VB[k][0]} 0) scale(-1 1)` : undefined}>
            <use href={`#rc-${k}-s`} width={VB[k][0]} height={VB[k][1]} />
          </g>
        </svg>
        <text x={at + w + 3} y={y - 4} fill={C.text} fontSize={14} fontWeight={800} fontFamily="var(--font-sans), sans-serif">
          ×{n}
        </text>
      </g>,
    );
    at += w + 30;
  });
  return <>{out}</>;
}

export function Crossing({ d, alt }: { d: CrossingDiagram; alt: string }) {
  const h = HEAD + d.rows.length * ROW + 6;
  return (
    <>
      <RcDefs />
      <Svg alt={alt} viewBox={`0 0 ${W} ${h}`} maxWidth={480}>
        <rect width={W} height={h} rx={16} fill={C.water} />
        <text x={30} y={17} fill={C.muted} fontSize={11} fontWeight={800} fontFamily="var(--font-sans), sans-serif">
          {d.start.toUpperCase()}
        </text>
        <text x={W - 12} y={17} textAnchor="end" fill={C.muted} fontSize={11} fontWeight={800} fontFamily="var(--font-sans), sans-serif">
          {d.safe.toUpperCase()}
        </text>
        {d.rows.map((r, i) => {
          const y0 = HEAD + i * ROW;
          const base = y0 + 38;
          const loaded = !!r.dir && r.load.some((n) => n > 0);
          const ring = r.ring === "orange" ? C.orange : r.ring === "lime" ? C.lime : null;
          const boatX = r.dir === "l" ? 288 : 148;
          return (
            <g key={i}>
              <rect x={22} y={y0 + 2} width={W - 34} height={ROW - 4} rx={10} fill={C.ink} fillOpacity={0.45} stroke={ring ?? "none"} strokeWidth={ring ? 2.5 : 0} />
              <circle cx={12} cy={y0 + ROW / 2} r={8} fill={C.line} />
              <text x={12} y={y0 + ROW / 2 + 4} textAnchor="middle" fill={C.text} fontSize={10.5} fontWeight={800} fontFamily="var(--font-sans), sans-serif">
                {i === 0 ? "0" : i}
              </text>
              <rect x={150} y={y0 + 6} width={120} height={ROW - 12} rx={8} fill={C.deep} fillOpacity={0.55} />
              <Group x={30} y={base - 4} counts={r.l} />
              <Group x={276} y={base - 4} counts={r.r} flip />
              {r.dir && (
                <g>
                  <path d={`M${boatX - 4} ${base - 6} h66 q-5 11 -16 11 h-34 q-11 0 -16 -11Z`} fill="#b97a44" />
                  <rect x={boatX - 6} y={base - 9} width={70} height={4} rx={2} fill="#cf9258" />
                  {loaded && <Group x={boatX + 2} y={base - 8} counts={r.load} flip={r.dir === "l"} />}
                  <path
                    d={r.dir === "r" ? `M${boatX + 20} ${y0 + 12} h26 m-6 -5 l6 5 l-6 5` : `M${boatX + 44} ${y0 + 12} h-26 m6 -5 l-6 5 l6 5`}
                    stroke={C.lime}
                    strokeWidth={2.4}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </g>
              )}
            </g>
          );
        })}
      </Svg>
    </>
  );
}
