import type { BriscolaDiagram } from "@/content/articles/types";
import { CardArt, Mark } from "@/games/briscola/ItalianCard";
import { pts } from "@/games/briscola/engine";
import { C, Svg } from "./Diagram";

/*
 * A Briscola table in a row: the cards of a trick (or any cards worth showing), optional point badges, and the turned-up
 * trump card lying sideways under a deck at the left. Cards are written like "1d" (Ace of coins), "3c", "10s", "7b":
 * rank 1–10 and the suit letter d coins, c cups, s swords, b clubs.
 */
const SUIT: Record<string, number> = { d: 0, c: 1, s: 2, b: 3 };
const CW = 56;
const CH = 95;

function id(code: string): number {
  const m = /^(\d{1,2})([dcsb])$/.exec(code);
  if (!m) throw new Error(`Bad Briscola card ${code}`);
  const rank = Number(m[1]);
  if (rank < 1 || rank > 10) throw new Error(`Bad Briscola card ${code}`);
  return SUIT[m[2]] * 10 + (rank - 1);
}

function Face({ code, x, y, w = CW, h = CH, ring, rot = 0 }: { code: string; x: number; y: number; w?: number; h?: number; ring?: "lime" | "orange"; rot?: number }) {
  const c = id(code);
  return (
    <g transform={rot ? `rotate(${rot} ${x + w / 2} ${y + h / 2})` : undefined}>
      <rect x={x + 1} y={y + 3} width={w} height={h} rx={6} fill="#8f7646" />
      <svg x={x} y={y} width={w} height={h} viewBox="0 0 100 170">
        <rect width="100" height="170" rx="10" fill="#fff6de" />
        <CardArt c={c} />
      </svg>
      {ring && <rect x={x - 3} y={y - 3} width={w + 6} height={h + 6} rx={8} fill="none" stroke={ring === "lime" ? C.lime : C.orange} strokeWidth={3.2} />}
    </g>
  );
}

function Back({ x, y, w = CW, h = CH }: { x: number; y: number; w?: number; h?: number }) {
  return (
    <g>
      <rect x={x + 1} y={y + 3} width={w} height={h} rx={6} fill="#4c0f1a" />
      <rect x={x} y={y} width={w} height={h} rx={6} fill="#a8283a" />
      <rect x={x + w * 0.1} y={y + w * 0.1} width={w * 0.8} height={h - w * 0.2} rx={4} fill="none" stroke="#f5c842" strokeWidth={1.4} opacity={0.85} />
      <circle cx={x + w / 2} cy={y + h / 2} r={w * 0.2} fill="none" stroke="#f5c842" strokeWidth={1.4} opacity={0.85} />
    </g>
  );
}

export function Briscola({ d, alt }: { d: BriscolaDiagram; alt: string }) {
  const n = d.cards.length;
  const gap = 14;
  const rowW = n * CW + (n - 1) * gap;
  const deckW = d.trump ? CH + 28 : 0;
  const total = rowW + (d.trump ? deckW + 26 : 0);
  const W = Math.max(360, total + 40);
  const x0 = (W - total) / 2;
  const trumpY = 26;
  const H = 26 + CH + 56 + (d.note ? 26 : 0);
  return (
    <Svg alt={alt} viewBox={`0 0 ${W} ${H}`} maxWidth={W}>
      <rect width={W} height={H} rx={18} fill="#0e4a3c" />
      <rect x={3} y={3} width={W - 6} height={H - 6} rx={15} fill="none" stroke="#ffffff" strokeOpacity={0.1} strokeWidth={2} />
      {d.trump && (
        <g>
          <Face code={d.trump} x={x0 + 6 + (CH - CW) / 2 - 0} y={trumpY + 20} rot={90} />
          <Back x={x0 + CH - 6} y={trumpY} />
          <Back x={x0 + CH - 2} y={trumpY - 2} />
          <g transform={`translate(${x0 + 22} ${trumpY + CH + 20}) scale(.17)`}>
            <Mark suit={SUIT[d.trump.slice(-1)]} />
          </g>
        </g>
      )}
      {d.cards.map((c, i) => {
        const x = x0 + (d.trump ? deckW + 26 : 0) + i * (CW + gap);
        const code = id(c.code);
        const p = pts(code);
        return (
          <g key={i}>
            <Face code={c.code} x={x} y={trumpY} ring={c.ring} />
            {c.pts && (
              <g>
                <circle cx={x + CW / 2} cy={trumpY + CH + 18} r={11} fill={p ? C.lime : "#2c5c52"} />
                <text x={x + CW / 2} y={trumpY + CH + 18} textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight={800} fill={p ? "#12310f" : "#cfe6e0"}>
                  {p}
                </text>
              </g>
            )}
            {c.tag && (
              <text x={x + CW / 2} y={trumpY + CH + (c.pts ? 44 : 22)} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.text}>
                {c.tag}
              </text>
            )}
          </g>
        );
      })}
      {d.note && (
        <text x={W / 2} y={H - 12} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.muted}>
          {d.note}
        </text>
      )}
    </Svg>
  );
}
