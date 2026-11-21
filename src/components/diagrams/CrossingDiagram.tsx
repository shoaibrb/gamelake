import type { CrossingDiagram } from "@/content/articles/types";
import { ART } from "@/games/rivercrossing/Art";
import { Svg } from "./Diagram";

/*
 * River Crossing guide diagram: one row per crossing. Each bank shows its animals as a small picture and a count,
 * the boat in the middle shows who is aboard and which way it goes. Counts are [chickens, foxes, corn].
 * Pictures are the game's own storybook characters (src/games/rivercrossing/Art.tsx) on meadow and river.
 */
const KINDS = ["chicken", "fox", "corn"] as const;
// size of each character in a row (they are square pictures)
const SW = { chicken: 26, fox: 32, corn: 24 } as const;
const INK = "#3a2616";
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
    const Art = ART[k];
    out.push(
      <g key={k}>
        <svg x={at} y={y - w * (115 / 120)} width={w} height={w} viewBox="0 0 120 120" overflow="visible">
          <g transform={flip ? "translate(120 0) scale(-1 1)" : undefined}>
            <Art />
          </g>
        </svg>
        <text x={at + w + 3} y={y - 4} fill={INK} fontSize={14} fontWeight={800} fontFamily="var(--font-sans), sans-serif">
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
      <Svg alt={alt} viewBox={`0 0 ${W} ${h}`} maxWidth={480}>
        <rect width={W} height={h} rx={16} fill="#efe4c8" stroke={INK} strokeWidth={2} />
        <text x={30} y={17} fill="#6b4a2c" fontSize={11} fontWeight={800} fontFamily="var(--font-sans), sans-serif">
          {d.start.toUpperCase()}
        </text>
        <text x={W - 12} y={17} textAnchor="end" fill="#6b4a2c" fontSize={11} fontWeight={800} fontFamily="var(--font-sans), sans-serif">
          {d.safe.toUpperCase()}
        </text>
        {d.rows.map((r, i) => {
          const y0 = HEAD + i * ROW;
          const base = y0 + 38;
          const loaded = !!r.dir && r.load.some((n) => n > 0);
          const ring = r.ring === "orange" ? "#d6402e" : r.ring === "lime" ? "#3d7a2e" : null;
          const boatX = r.dir === "l" ? 288 : 148;
          return (
            <g key={i}>
              <rect x={22} y={y0 + 2} width={W - 34} height={ROW - 4} rx={10} fill="#a4ca86" stroke={ring ?? INK} strokeWidth={ring ? 3 : 1.5} />
              <circle cx={12} cy={y0 + ROW / 2} r={8} fill="#e9b04a" stroke={INK} strokeWidth={1.5} />
              <text x={12} y={y0 + ROW / 2 + 4} textAnchor="middle" fill={INK} fontSize={10.5} fontWeight={800} fontFamily="var(--font-sans), sans-serif">
                {i === 0 ? "0" : i}
              </text>
              <rect x={150} y={y0 + 4} width={120} height={ROW - 8} fill="#6bb4d2" stroke={INK} strokeWidth={1.5} />
              <Group x={30} y={base - 4} counts={r.l} />
              <Group x={276} y={base - 4} counts={r.r} flip />
              {r.dir && (
                <g>
                  <path d={`M${boatX - 4} ${base - 6} h66 q-5 11 -16 11 h-34 q-11 0 -16 -11Z`} fill="#a8683a" stroke={INK} strokeWidth={1.4} strokeLinejoin="round" />
                  <rect x={boatX - 6} y={base - 9} width={70} height={4} rx={2} fill="#cf9157" stroke={INK} strokeWidth={1.2} />
                  {loaded && <Group x={boatX + 2} y={base - 8} counts={r.load} flip={r.dir === "l"} />}
                  <path
                    d={r.dir === "r" ? `M${boatX + 20} ${y0 + 12} h26 m-6 -5 l6 5 l-6 5` : `M${boatX + 44} ${y0 + 12} h-26 m6 -5 l-6 5 l6 5`}
                    stroke="#fff8e6"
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
