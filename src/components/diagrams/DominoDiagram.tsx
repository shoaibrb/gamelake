import type { DominoDiagram } from "@/content/articles/types";
import { Svg } from "./Diagram";

/*
 * Domino Rush's guide pictures in the game's own look (Bauhaus Blocks): warm paper with a ruled grid and a big faint poster shape,
 * lines of standing dominoes in their runner's colour with a hard black shadow, fallen ones lying flat with their pips up edged in
 * the colour of whoever knocked them over, packs as little stacks, runners as circles with a white wedge for the way they run.
 * The same sizes as the game (a domino every 16, 6 × 18 standing).
 */
const LOOKS = ["#d62828", "#1d4e9e", "#f2b705", "#2a9d5c", "#ef7b2d", "#7b5ea7", "#111111", "#e85fa0"];
const INK = "#111111";
const PAPER = "#f1ece1";
const PIPS: number[][][] = [[], [[0, 0]], [[-1, -1], [1, 1]], [[-1, -1], [0, 0], [1, 1]], [[-1, -1], [1, -1], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]];

/** Points every 16 along a polyline, with the direction there. */
function along(pts: [number, number][]) {
  const out: [number, number, number][] = [];
  let carry = 0;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const L = Math.hypot(x1 - x0, y1 - y0);
    const a = Math.atan2(y1 - y0, x1 - x0);
    for (let d = carry; d <= L; d += 16) out.push([x0 + Math.cos(a) * d, y0 + Math.sin(a) * d, a]);
    carry = 16 - ((L - carry) % 16);
    if (carry >= 16) carry = 0;
  }
  return out;
}

export function Dominoes({ d, alt }: { d: DominoDiagram; alt: string }) {
  const w = d.w ?? 400;
  const h = d.h ?? 240;
  const uid = `dr${w}x${h}${d.lines.length}${d.runners[0]?.x ?? 0}`;
  const grid: number[] = [];
  for (let g = 20; g < Math.max(w, h); g += 40) grid.push(g);
  return (
    <Svg alt={alt} viewBox={`0 0 ${w} ${h}`} maxWidth={Math.min(640, w * 1.5)}>
      <defs>
        <marker id={`${uid}m`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M0 0 L10 5 L0 10 Z" fill={INK} />
        </marker>
      </defs>
      <rect width={w} height={h} fill={PAPER} />
      {grid.map((g) => (
        <g key={g} stroke="rgba(17,17,17,0.1)" strokeWidth="1">
          {g < w && <line x1={g} y1={0} x2={g} y2={h} />}
          {g < h && <line x1={0} y1={g} x2={w} y2={g} />}
        </g>
      ))}
      <circle cx={w * 0.84} cy={h * 0.2} r={h * 0.42} fill="#f2b705" opacity="0.2" />
      <rect x={-20} y={h * 0.72} width={w * 0.32} height={h * 0.4} fill="#1d4e9e" opacity="0.12" />
      {(d.packs ?? []).map(([x, y], i) => (
        <g key={`p${i}`} transform={`translate(${x} ${y})`}>
          {[0, 1, 2].map((j) => (
            <g key={j} transform={`translate(${-j * 1.5} ${-j * 3})`}>
              <rect x={-9 + 2} y={-5 + 2} width="18" height="10" fill={INK} />
              <rect x="-9" y="-5" width="18" height="10" fill="#fff" stroke={INK} strokeWidth="1.4" />
              <rect x="-0.6" y="-4" width="1.2" height="8" fill={INK} />
            </g>
          ))}
        </g>
      ))}
      {d.lines.map((ln, li) => {
        const col = LOOKS[ln.look % 8];
        const byCol = LOOKS[(ln.by ?? ln.look) % 8];
        const fell = ln.fell ?? 0;
        return (
          <g key={`l${li}`}>
            {along(ln.pts).map(([x, y, a], i) => {
              const deg = (a * 180) / Math.PI;
              if (i < fell) {
                const p1 = (i * 3 + li) % 7;
                const p2 = (i * 5 + 3) % 7;
                return (
                  <g key={i} transform={`translate(${x} ${y}) rotate(${deg})`}>
                    <rect x="-4.5" y="-6.5" width="25" height="13" fill={byCol} />
                    <rect x="-3" y="-5" width="22" height="10" fill="#fff" />
                    <rect x="7.4" y="-4.2" width="1.2" height="8.4" fill={INK} />
                    {[
                      [2.5, p1],
                      [13.5, p2],
                    ].map(([hx, n]) => PIPS[n].map(([u, v], k) => <rect key={`${hx}${k}`} x={hx + u * 2.6 - 0.8} y={v * 2.6 - 0.8} width="1.6" height="1.6" fill={INK} />))}
                  </g>
                );
              }
              if (i === fell && ln.tip) {
                return (
                  <g key={i} transform={`translate(${x} ${y}) rotate(${deg})`}>
                    <rect x="-1.5" y="-6" width="14" height="14" fill={INK} />
                    <rect x="-3" y="-7" width="14" height="14" fill={col} stroke={INK} strokeWidth="1.4" />
                  </g>
                );
              }
              return (
                <g key={i} transform={`translate(${x} ${y}) rotate(${deg})`}>
                  <rect x="0" y="-6" width="6" height="18" fill={INK} />
                  <rect x="-3" y="-9" width="6" height="18" fill={col} stroke={INK} strokeWidth="1.4" />
                  <rect x="-1" y="-6" width="2" height="12" fill="#fff" opacity="0.85" />
                </g>
              );
            })}
          </g>
        );
      })}
      {(d.arrows ?? []).map(([[x0, y0], [x1, y1]], i) => (
        <line key={`a${i}`} x1={x0} y1={y0} x2={x1} y2={y1} stroke={INK} strokeWidth="2.5" strokeDasharray="6 4" markerEnd={`url(#${uid}m)`} />
      ))}
      {d.runners.map((r, i) => {
        const col = LOOKS[r.look % 8];
        const deg = (r.ang * 180) / Math.PI;
        return (
          <g key={`r${i}`}>
            {r.danger && <circle cx={r.x} cy={r.y} r="23" fill="none" stroke="#d62828" strokeWidth="4" />}
            <circle cx={r.x + 3} cy={r.y + 3} r="14" fill={INK} />
            <circle cx={r.x} cy={r.y} r="14" fill={col} stroke={INK} strokeWidth="3" />
            <path d="M10 0 L-3.5 -6.3 L-3.5 6.3 Z" transform={`translate(${r.x} ${r.y}) rotate(${deg})`} fill={col === INK ? "#f2b705" : "#fff"} />
            {r.you && <circle cx={r.x} cy={r.y} r="20" fill="none" stroke={INK} strokeWidth="2" strokeDasharray="5 4" />}
            {r.label && (
              <text x={r.x} y={r.y - 26} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK} fontFamily="system-ui, sans-serif">
                {r.label}
              </text>
            )}
          </g>
        );
      })}
      <rect x="1.5" y="1.5" width={w - 3} height={h - 3} fill="none" stroke={INK} strokeWidth="3" />
    </Svg>
  );
}
