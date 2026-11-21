import type { GoDiagram } from "@/content/articles/types";
import { Svg } from "./Diagram";

/* A piece of a Go board in the game's 「白磁と青磁」 look: a pale paulownia board with soft brown lines, flat matte stones, celadon
   rings for points to play, small squares for territory and faded stones for dead ones. */
const C = 36;
const PAD = 22;
const LINE = "#7a6142";
const ACCENT = "#3f8f73";

export function GoBoard({ d, alt }: { d: GoDiagram; alt: string }) {
  const grid = d.rows.map((r) => r.trim().split(/\s+/));
  const rows = grid.length;
  const cols = Math.max(...grid.map((r) => r.length), 1);
  const w = PAD * 2 + (cols - 1) * C;
  const h = PAD * 2 + (rows - 1) * C;
  const x = (c: number) => PAD + c * C;
  const y = (r: number) => PAD + r * C;
  const edge = { top: true, bottom: true, left: true, right: true, ...d.edges };
  const label = (r: number, c: number) => d.labels?.find((l) => l[0] === r && l[1] === c)?.[2];
  return (
    <Svg alt={alt} viewBox={`0 0 ${w} ${h}`} maxWidth={Math.min(460, w * 1.25)}>
      <defs>
        <radialGradient id="gd-b" cx="35%" cy="30%" r="70%">
          <stop offset="0" stopColor="#3a3d3f" />
          <stop offset="1" stopColor="#1c1f20" />
        </radialGradient>
        <radialGradient id="gd-w" cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#fdfdfb" />
          <stop offset="1" stopColor="#e9e8e2" />
        </radialGradient>
      </defs>
      <rect width={w} height={h} rx={12} fill="#efdab0" />
      <g stroke={LINE} strokeWidth={1.2}>
        {Array.from({ length: rows }, (_, r) => (
          <line key={`r${r}`} x1={edge.left ? x(0) : 0} y1={y(r)} x2={edge.right ? x(cols - 1) : w} y2={y(r)} />
        ))}
        {Array.from({ length: cols }, (_, c) => (
          <line key={`c${c}`} x1={x(c)} y1={edge.top ? y(0) : 0} x2={x(c)} y2={edge.bottom ? y(rows - 1) : h} />
        ))}
      </g>
      {(d.stars ?? []).map(([r, c]) => (
        <circle key={`s${r}${c}`} cx={x(c)} cy={y(r)} r={3.4} fill={LINE} />
      ))}
      {grid.map((row, r) =>
        row.map((v, c) => {
          const cx = x(c),
            cy = y(r);
          const t = label(r, c);
          if (v === "X" || v === "O" || v === "b" || v === "w") {
            const black = v === "X" || v === "b";
            const dead = v === "b" || v === "w";
            return (
              <g key={`${r}-${c}`} opacity={dead ? 0.38 : 1}>
                <circle cx={cx + 2} cy={cy + 2.6} r={16.4} fill="#000" opacity={0.22} />
                <circle cx={cx} cy={cy} r={16.4} fill={black ? "url(#gd-b)" : "url(#gd-w)"} stroke={black ? "#111" : "#c3c2bb"} strokeWidth={0.8} />
                {t && (
                  <text x={cx} y={cy + 5.5} textAnchor="middle" fontSize={15} fontWeight={700} fill={black ? "#fff" : "#1d2a24"}>
                    {t}
                  </text>
                )}
              </g>
            );
          }
          if (v === "x" || v === "o")
            return <rect key={`${r}-${c}`} x={cx - 5} y={cy - 5} width={10} height={10} rx={1.6} fill={v === "x" ? "#1c1f20" : "#fdfdfb"} stroke={v === "o" ? "#9a998f" : "none"} />;
          if (v === "*")
            return (
              <g key={`${r}-${c}`}>
                <circle cx={cx} cy={cy} r={15} fill={t ? "#efdab0" : "none"} stroke={ACCENT} strokeWidth={3} strokeDasharray="5 3.5" />
                {t && (
                  <text x={cx} y={cy + 6} textAnchor="middle" fontSize={17} fontWeight={800} fill="#2f6f58">
                    {t}
                  </text>
                )}
              </g>
            );
          if (v === "!")
            return (
              <g key={`${r}-${c}`} stroke="#b5473a" strokeWidth={3} strokeLinecap="round">
                <line x1={cx - 7} y1={cy - 7} x2={cx + 7} y2={cy + 7} />
                <line x1={cx + 7} y1={cy - 7} x2={cx - 7} y2={cy + 7} />
              </g>
            );
          if (t)
            return (
              <g key={`${r}-${c}`}>
                <circle cx={cx} cy={cy} r={10} fill="#efdab0" />
                <text x={cx} y={cy + 5} textAnchor="middle" fontSize={14} fontWeight={800} fill={ACCENT}>
                  {t}
                </text>
              </g>
            );
          return null;
        }),
      )}
      {d.last && <circle cx={x(d.last[1])} cy={y(d.last[0])} r={6.5} fill="none" stroke={ACCENT} strokeWidth={2.6} />}
    </Svg>
  );
}
