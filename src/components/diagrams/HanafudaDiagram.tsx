import type { HanafudaDiagram } from "@/content/articles/types";
import { HCard } from "@/games/koikoi/Card";
import { Svg } from "./Diagram";

/*
 * Hanafuda cards on black lacquer with a gold rule, as in Koi-Koi's 「漆と金」 look. The cards are the game's own drawings
 * (July's animal card is a bush-clover spray, GameLake's content rule).
 */
const CW = 48;
const CH = CW * 1.6;
const GAP = 8;
const PAD = 14;

export function Hanafuda({ d, alt }: { d: HanafudaDiagram; alt: string }) {
  // label column as wide as the longest label (CJK characters about twice as wide as Latin ones)
  const textW = (t: string) => [...t].reduce((a, ch) => a + (ch.charCodeAt(0) > 0x2e80 ? 14 : 7.6), 0);
  const lab = d.labels?.some(Boolean) ? Math.ceil(Math.max(...d.labels.map((l) => textW(l ?? "")))) + 14 : 0;
  const cols = Math.max(...d.rows.map((r) => r.length), 1);
  const w = PAD * 2 + lab + cols * CW + (cols - 1) * GAP;
  const h = PAD * 2 + d.rows.length * CH + (d.rows.length - 1) * GAP;
  const ring = new Set(d.ring ?? []);
  return (
    <Svg alt={alt} viewBox={`0 0 ${w} ${h}`} maxWidth={Math.min(560, w * 1.15)}>
      <rect width={w} height={h} rx={10} fill="#140a08" stroke="#e3bb63" strokeOpacity={0.45} />
      {d.rows.map((row, r) => {
        const y = PAD + r * (CH + GAP);
        return (
          <g key={r}>
            {lab > 0 && d.labels?.[r] && (
              <text x={PAD} y={y + CH / 2 + 5} fill="#f1e4c4" fontSize={14} fontFamily="Hiragino Mincho ProN, Yu Mincho, Noto Serif JP, Georgia, serif">
                {d.labels[r]}
              </text>
            )}
            {row.map((id, c) => {
              const x = PAD + lab + c * (CW + GAP);
              return (
                <g key={c} transform={`translate(${x} ${y})`}>
                  {ring.has(id) && <rect x={-3} y={-3} width={CW + 6} height={CH + 6} rx={7} fill="none" stroke="#e3bb63" strokeWidth={2.5} />}
                  <HCard id={id} w={CW} />
                </g>
              );
            })}
          </g>
        );
      })}
    </Svg>
  );
}
