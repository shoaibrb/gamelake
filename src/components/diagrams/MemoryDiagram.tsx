import type { MemoryDiagram } from "@/content/articles/types";
import { ART } from "@/games/memory/art";
import { C, Svg } from "./Diagram";

/*
 * Memory Match cards on the table, drawn with the game's own pictures (src/games/memory/art.ts).
 * `cells` is one string array per row: "?" a face-down card, a number the picture (0–35) face up,
 * "-" an empty place (a pair already found). `ring` (lime) and `warn` (orange) take "r,c".
 */
const W = 84;
const H = 100;
const G = 12;

export function Memory({ d, alt }: { d: MemoryDiagram; alt: string }) {
  const cols = Math.max(...d.cells.map((r) => r.length));
  const w = cols * W + (cols + 1) * G;
  const h = d.cells.length * H + (d.cells.length + 1) * G;
  const ring = new Set(d.ring ?? []);
  const warn = new Set(d.warn ?? []);
  return (
    <Svg alt={alt} viewBox={`0 0 ${w} ${h}`} maxWidth={Math.min(440, cols * 110)}>
      <rect width={w} height={h} rx={18} fill={C.water} />
      {d.cells.map((row, r) =>
        row.map((cell, c) => {
          const x = G + c * (W + G);
          const y = G + r * (H + G);
          const key = `${r},${c}`;
          const mark = ring.has(key) ? C.lime : warn.has(key) ? C.orange : null;
          let face;
          if (cell === "-") {
            face = <rect x={x + 3} y={y + 3} width={W - 6} height={H - 6} rx={12} fill="none" stroke={C.line} strokeWidth={2} strokeDasharray="6 6" />;
          } else if (cell === "?") {
            face = (
              <g>
                <rect x={x} y={y + 5} width={W} height={H} rx={12} fill="#063341" />
                <rect x={x} y={y} width={W} height={H} rx={12} fill={C.deep} />
                <circle cx={x + W / 2} cy={y + H / 2} r={24} fill="none" stroke="#fff" strokeOpacity={0.14} strokeWidth={3} />
                <circle cx={x + W / 2} cy={y + H / 2} r={9} fill={C.ripple} opacity={0.6} />
              </g>
            );
          } else {
            const s = (W * 0.86) / 100;
            face = (
              <g>
                <rect x={x} y={y + 5} width={W} height={H} rx={12} fill="#d9c9a3" />
                <rect x={x} y={y} width={W} height={H} rx={12} fill="#fff8ea" />
                <g
                  transform={`translate(${x + (W - 100 * s) / 2} ${y + (H - 100 * s) / 2}) scale(${s})`}
                  dangerouslySetInnerHTML={{ __html: ART[Number(cell)] ?? "" }}
                />
              </g>
            );
          }
          return (
            <g key={key}>
              {face}
              {mark && <rect x={x - 4} y={y - 4} width={W + 8} height={H + 13} rx={15} fill="none" stroke={mark} strokeWidth={4} />}
            </g>
          );
        }),
      )}
    </Svg>
  );
}
