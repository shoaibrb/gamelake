import type { GomokuDiagram } from "@/content/articles/types";
import { Svg } from "./Diagram";

/*
 * A corner of the Gomoku board in the game's Sumi Ink look: washi paper, brush-ink grid,
 * ink (Black) and vermilion (White) stones, red rings where to play and a dotted seal line through a five.
 */
const S = 34;
const PAD = 26;
const INK = "#1d1a16";
const RED = "#c2352b";

export function Gomoku({ d, alt }: { d: GomokuDiagram; alt: string }) {
  const rows = d.rows.length;
  const cols = d.rows[0]?.length ?? 0;
  const w = PAD * 2 + (cols - 1) * S;
  const h = PAD * 2 + (rows - 1) * S;
  const at = (rc: string) => {
    const [r, c] = rc.split(",").map(Number);
    return { x: PAD + c * S, y: PAD + r * S };
  };
  return (
    <Svg alt={alt} viewBox={`0 0 ${w} ${h}`} maxWidth={Math.min(420, w * 1.1)}>
      <defs>
        <radialGradient id="gmInk" cx=".36" cy=".3" r=".75">
          <stop offset="0" stopColor="#4a443d" />
          <stop offset=".42" stopColor={INK} />
          <stop offset="1" stopColor="#0d0b09" />
        </radialGradient>
        <radialGradient id="gmRed" cx=".36" cy=".3" r=".75">
          <stop offset="0" stopColor="#e2604f" />
          <stop offset=".45" stopColor={RED} />
          <stop offset="1" stopColor="#8f2a22" />
        </radialGradient>
      </defs>
      <rect x={0} y={0} width={w} height={h} rx={6} fill="#f4eddd" stroke="#d6cbb6" />
      {Array.from({ length: rows }, (_, r) => (
        <line key={`r${r}`} x1={PAD} y1={PAD + r * S} x2={w - PAD} y2={PAD + r * S} stroke="#2b2722" strokeWidth={1.4} opacity={0.85} />
      ))}
      {Array.from({ length: cols }, (_, c) => (
        <line key={`c${c}`} x1={PAD + c * S} y1={PAD} x2={PAD + c * S} y2={h - PAD} stroke="#2b2722" strokeWidth={1.4} opacity={0.85} />
      ))}
      {d.line && (
        <line
          x1={at(d.line[0]).x}
          y1={at(d.line[0]).y}
          x2={at(d.line[1]).x}
          y2={at(d.line[1]).y}
          stroke={RED}
          strokeWidth={22}
          strokeLinecap="round"
          opacity={0.16}
        />
      )}
      {d.rows.map((row, r) =>
        row.split("").map((ch, c) => {
          const x = PAD + c * S;
          const y = PAD + r * S;
          if (ch !== "X" && ch !== "O") return null;
          return (
            <g key={`${r},${c}`}>
              <circle cx={x + 1} cy={y + 2.5} r={14.5} fill="#2b1d10" opacity={0.22} />
              <circle cx={x} cy={y} r={14.5} fill={ch === "X" ? "url(#gmInk)" : "url(#gmRed)"} />
              <ellipse cx={x - 4.5} cy={y - 5.5} rx={4.6} ry={2.6} fill="#fff" opacity={ch === "X" ? 0.2 : 0.28} transform={`rotate(-30 ${x - 4.5} ${y - 5.5})`} />
            </g>
          );
        }),
      )}
      {d.line && (
        <line
          x1={at(d.line[0]).x}
          y1={at(d.line[0]).y}
          x2={at(d.line[1]).x}
          y2={at(d.line[1]).y}
          stroke={RED}
          strokeWidth={4}
          strokeLinecap="round"
          strokeDasharray="0.1 9"
        />
      )}
      {(d.play ?? []).map((rc) => (
        <circle key={`p${rc}`} cx={at(rc).x} cy={at(rc).y} r={13} fill="rgba(194,53,43,0.12)" stroke={RED} strokeWidth={2.4} strokeDasharray="5 4" />
      ))}
      {(d.block ?? []).map((rc) => (
        <g key={`b${rc}`} stroke={INK} strokeWidth={2.6} strokeLinecap="round">
          <line x1={at(rc).x - 8} y1={at(rc).y - 8} x2={at(rc).x + 8} y2={at(rc).y + 8} />
          <line x1={at(rc).x + 8} y1={at(rc).y - 8} x2={at(rc).x - 8} y2={at(rc).y + 8} />
        </g>
      ))}
      {Object.entries(d.labels ?? {}).map(([rc, text]) => (
        <text key={`l${rc}`} x={at(rc).x} y={at(rc).y + 5} textAnchor="middle" fontSize={15} fontWeight={800} fill={d.rows[+rc.split(",")[0]]?.[+rc.split(",")[1]] === "X" ? "#f4eddd" : RED}>
          {text}
        </text>
      ))}
    </Svg>
  );
}
