import type { DotsBoxesDiagram } from "@/content/articles/types";
import { C, Svg } from "./Diagram";

/*
 * Dots and Boxes as the game draws it: cream dots on dark water, drawn lines in cream, claimed boxes tinted
 * in the player's colour (pink you, lime Hops). Lines are given row by row:
 * `h` has rows + 1 strings of `cols` characters (the horizontal lines), `v` has `rows` strings of
 * `cols + 1` characters (the vertical lines). In both: "." no line, "-" or "|" a drawn line,
 * "g" a line to draw now (lime, dashed), "x" a line that gives boxes away (orange, dashed).
 * `boxes` has `rows` strings of `cols` characters: "." open, "Y" yours, "H" Hops', "c" part of a chain
 * (teal tint), "!" a box about to be taken (orange tint).
 */
const S = 64;
const M = 26;
const YOU = "#FF5E7E";
const HOPS = "#B6EE2E";

export function DotsBoxes({ d, alt }: { d: DotsBoxesDiagram; alt: string }) {
  const w = M * 2 + d.cols * S;
  const h = M * 2 + d.rows * S;
  const x = (c: number) => M + c * S;
  const y = (r: number) => M + r * S;
  const line = (x1: number, y1: number, x2: number, y2: number, ch: string, key: string) => {
    if (ch === ".") return null;
    const col = ch === "g" ? C.lime : ch === "x" ? C.orange : C.cream;
    return (
      <line
        key={key}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={col}
        strokeWidth={ch === "g" || ch === "x" ? 6 : 5}
        strokeLinecap="round"
        strokeDasharray={ch === "g" || ch === "x" ? "10 8" : undefined}
      />
    );
  };
  return (
    <Svg alt={alt} viewBox={`0 0 ${w} ${h}`} maxWidth={Math.min(420, 90 + d.cols * 80)}>
      <rect width={w} height={h} rx={18} fill={C.water} />
      {(d.boxes ?? []).map((row, r) =>
        row.split("").map((ch, c) => {
          if (ch === ".") return null;
          const fill = ch === "Y" ? YOU : ch === "H" ? HOPS : ch === "!" ? C.orange : C.ripple;
          return (
            <rect
              key={`b${r}-${c}`}
              x={x(c) + 6}
              y={y(r) + 6}
              width={S - 12}
              height={S - 12}
              rx={8}
              fill={fill}
              opacity={ch === "Y" || ch === "H" ? 0.55 : 0.32}
            />
          );
        }),
      )}
      {d.h.map((row, r) => row.split("").map((ch, c) => line(x(c), y(r), x(c + 1), y(r), ch, `h${r}-${c}`)))}
      {d.v.map((row, r) => row.split("").map((ch, c) => line(x(c), y(r), x(c), y(r + 1), ch, `v${r}-${c}`)))}
      {Array.from({ length: (d.rows + 1) * (d.cols + 1) }, (_, i) => {
        const r = Math.floor(i / (d.cols + 1));
        const c = i % (d.cols + 1);
        return <circle key={`d${i}`} cx={x(c)} cy={y(r)} r={7} fill="#fff8ee" stroke={C.ink} strokeWidth={2} />;
      })}
    </Svg>
  );
}
