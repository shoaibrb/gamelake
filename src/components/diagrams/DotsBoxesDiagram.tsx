import type { DotsBoxesDiagram } from "@/content/articles/types";
import { C, Svg } from "./Diagram";

/*
 * Dots and Boxes as the game draws it ("Notebook"): ink dots on graph paper, drawn lines in ink, claimed boxes tinted
 * in the player's colour (blue ink you, red pencil Hops). Lines are given row by row:
 * `h` has rows + 1 strings of `cols` characters (the horizontal lines), `v` has `rows` strings of
 * `cols + 1` characters (the vertical lines). In both: "." no line, "-" or "|" a drawn line,
 * "g" a line to draw now (lime, dashed), "x" a line that gives boxes away (orange, dashed).
 * `boxes` has `rows` strings of `cols` characters: "." open, "Y" yours, "H" Hops', "c" part of a chain
 * (teal tint), "!" a box about to be taken (orange tint).
 */
const S = 64;
const M = 26;
const YOU = "#2c4fb8";
const HOPS = "#c8382e";
const INK = "#1f2a44";

export function DotsBoxes({ d, alt }: { d: DotsBoxesDiagram; alt: string }) {
  const w = M * 2 + d.cols * S;
  const h = M * 2 + d.rows * S;
  const x = (c: number) => M + c * S;
  const y = (r: number) => M + r * S;
  const line = (x1: number, y1: number, x2: number, y2: number, ch: string, key: string) => {
    if (ch === ".") return null;
    const col = ch === "g" ? C.lime : ch === "x" ? C.orange : INK;
    const mark = ch === "g" || ch === "x";
    return (
      <g key={key}>
        {/* the lime and orange marks get an ink edge so they read on white paper */}
        {mark && <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth={9} strokeLinecap="round" strokeDasharray="10 8" />}
        <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={col}
        strokeWidth={ch === "g" || ch === "x" ? 6 : 5}
        strokeLinecap="round"
        strokeDasharray={ch === "g" || ch === "x" ? "10 8" : undefined}
      />
      </g>
    );
  };
  return (
    <Svg alt={alt} viewBox={`0 0 ${w} ${h}`} maxWidth={Math.min(420, 90 + d.cols * 80)}>
      <rect width={w} height={h} rx={10} fill="#fbf7ec" />
      {Array.from({ length: Math.floor(w / 16) }, (_, k) => (
        <line key={`gx${k}`} x1={k * 16} y1={0} x2={k * 16} y2={h} stroke="#a9c3df" strokeOpacity={0.45} />
      ))}
      {Array.from({ length: Math.floor(h / 16) }, (_, k) => (
        <line key={`gy${k}`} x1={0} y1={k * 16} x2={w} y2={k * 16} stroke="#a9c3df" strokeOpacity={0.45} />
      ))}
      {(d.boxes ?? []).map((row, r) =>
        row.split("").map((ch, c) => {
          if (ch === ".") return null;
          const fill = ch === "Y" ? YOU : ch === "H" ? HOPS : ch === "!" ? C.orange : "#2f8f8a";
          return (
            <rect
              key={`b${r}-${c}`}
              x={x(c) + 6}
              y={y(r) + 6}
              width={S - 12}
              height={S - 12}
              rx={8}
              fill={fill}
              opacity={ch === "Y" || ch === "H" ? 0.35 : 0.3}
            />
          );
        }),
      )}
      {d.h.map((row, r) => row.split("").map((ch, c) => line(x(c), y(r), x(c + 1), y(r), ch, `h${r}-${c}`)))}
      {d.v.map((row, r) => row.split("").map((ch, c) => line(x(c), y(r), x(c), y(r + 1), ch, `v${r}-${c}`)))}
      {Array.from({ length: (d.rows + 1) * (d.cols + 1) }, (_, i) => {
        const r = Math.floor(i / (d.cols + 1));
        const c = i % (d.cols + 1);
        return <circle key={`d${i}`} cx={x(c)} cy={y(r)} r={6} fill={INK} />;
      })}
    </Svg>
  );
}
