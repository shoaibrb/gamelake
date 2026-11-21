import type { MemoryDiagram } from "@/content/articles/types";
import { ART, BACKS } from "@/games/memory/art";
import { Svg } from "./Diagram";

/*
 * Memory Match cards on the table in the game's Zellige Tiles look (src/games/memory/art.ts): teal star-tile backs,
 * cream faces. `cells` is one string array per row: "?" a face-down card, a number the picture (0–17) face up,
 * "-" an empty place (a pair already found). `ring` (gold) and `warn` (terracotta) take "r,c".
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
      <rect width={w} height={h} rx={18} fill="#0f4c4a" />
      {d.cells.map((row, r) =>
        row.map((cell, c) => {
          const x = G + c * (W + G);
          const y = G + r * (H + G);
          const key = `${r},${c}`;
          const mark = ring.has(key) ? "#f2c94c" : warn.has(key) ? "#e07a4f" : null;
          let face;
          if (cell === "-") {
            face = <rect x={x + 3} y={y + 3} width={W - 6} height={H - 6} rx={12} fill="none" stroke="#f6efe2" strokeOpacity={0.35} strokeWidth={2} strokeDasharray="6 6" />;
          } else if (cell === "?") {
            face = (
              <g>
                <rect x={x} y={y + 5} width={W} height={H} rx={12} fill="#0a3f3c" />
                <rect x={x} y={y} width={W} height={H} rx={12} fill="#14706b" />
                <svg x={x} y={y} width={W} height={H} viewBox="0 0 100 115" preserveAspectRatio="xMidYMid slice" dangerouslySetInnerHTML={{ __html: BACKS.zellige }} />
              </g>
            );
          } else {
            const s = (W * 0.86) / 100;
            face = (
              <g>
                <rect x={x} y={y + 5} width={W} height={H} rx={12} fill="#d9c8a8" />
                <rect x={x} y={y} width={W} height={H} rx={12} fill="#fbf4e6" />
                <g
                  transform={`translate(${x + (W - 100 * s) / 2} ${y + (H - 100 * s) / 2}) scale(${s})`}
                  dangerouslySetInnerHTML={{ __html: ART.zellige[Number(cell)] ?? "" }}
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
