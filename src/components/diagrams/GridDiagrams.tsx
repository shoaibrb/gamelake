import type { DiagramStrings } from "./strings";
import type {
  CrosswordDiagram,
  G2048Diagram,
  SeaBattleDiagram,
  SnakeDiagram,
  WordSearchDiagram,
} from "@/content/articles/types";
import { Arrow, C, SEA, Svg } from "./Diagram";

/*
 * Grid diagrams for 2048, Sea Battle, Snake, Word Search and the Crossword,
 * in the same lake style as the rest of Diagram.tsx.
 */

const rc = (k: string) => k.split(",").map(Number) as [number, number];

/* ---------------- 2048 ---------------- */

/** Tile colours from src/games/g2048/g2048.module.css. */
/* the game's Terrazzo stones (src/games/g2048/g2048.module.css) */
const TILE: Record<number, string> = {
  2: "#ece4d6",
  4: "#e6d3b6",
  8: "#e3a978",
  16: "#d6845d",
  32: "#b8603f",
  64: "#8f9a6a",
  128: "#4f8a83",
  256: "#4d6b94",
  512: "#4a4a8a",
  1024: "#6e4a7e",
  2048: "#d6a54e",
};
const WHITE_TEXT = new Set([16, 32, 64, 128, 256, 512, 1024]);
const SWIPE_ANGLE = { right: 0, down: 90, left: 180, up: 270 };

export function G2048({
  d,
  alt,
  t,
}: {
  d: G2048Diagram;
  alt: string;
  t: DiagramStrings["g2048"];
}) {
  const n = d.rows.length;
  const S = 76;
  const gap = 8;
  const board = n * S + (n + 1) * gap;
  const top = d.swipe ? 56 : 0;
  const label = d.swipe
    ? (d.after ? t.after : t.swipe).replace("{dir}", t.dirs[d.swipe])
    : "";
  const pillW = Math.max(184, Math.round(label.length * 10.4 + 80));
  const pos = (r: number, c: number) => ({
    x: gap + c * (S + gap),
    y: top + gap + r * (S + gap),
  });
  const centre = (k: string) => {
    const [r, c] = rc(k);
    const p = pos(r, c);
    return { x: p.x + S / 2, y: p.y + S / 2 };
  };
  const ring = (k: string, color: string) => {
    const [r, c] = rc(k);
    const p = pos(r, c);
    return (
      <rect
        key={`${color}${k}`}
        x={p.x - 3}
        y={p.y - 3}
        width={S + 6}
        height={S + 6}
        rx={14}
        fill="none"
        stroke={color}
        strokeWidth={5}
      />
    );
  };
  return (
    <Svg alt={alt} viewBox={`0 0 ${board} ${board + top}`} maxWidth={360}>
      {d.swipe && (
        <g>
          <rect
            x={board / 2 - pillW / 2}
            y={6}
            width={pillW}
            height={40}
            rx={20}
            fill={C.deep}
          />
          <text
            x={board / 2 - 22}
            y={33}
            textAnchor="middle"
            fontSize={19}
            fontWeight={700}
            fill={C.text}
          >
            {label}
          </text>
          <g
            transform={`translate(${board / 2 + pillW / 2 - 34} 26) rotate(${SWIPE_ANGLE[d.swipe]})`}
          >
            <Arrow x1={-16} y1={0} x2={16} y2={0} color={C.lime} width={5} />
          </g>
        </g>
      )}
      <rect y={top} width={board} height={board} rx={18} fill="#2b3441" />
      {d.rows.map((row, r) =>
        row.map((v, c) => {
          const p = pos(r, c);
          if (!v)
            return (
              <rect
                key={`${r},${c}`}
                x={p.x}
                y={p.y}
                width={S}
                height={S}
                rx={11}
                fill="rgba(242,236,226,0.06)"
              />
            );
          const fill = TILE[v] ?? "#2f3644";
          const white = WHITE_TEXT.has(v) || v > 2048;
          const digits = String(v).length;
          return (
            <g key={`${r},${c}`}>
              <rect
                x={p.x}
                y={p.y + 3}
                width={S}
                height={S}
                rx={11}
                fill="rgba(0,0,0,0.25)"
              />
              <rect x={p.x} y={p.y} width={S} height={S} rx={11} fill={fill} />
              <text
                x={p.x + S / 2}
                y={p.y + S / 2}
                dy="0.35em"
                textAnchor="middle"
                fontSize={digits <= 2 ? 34 : digits === 3 ? 28 : 22}
                fontWeight={800}
                fill={white ? "#ffffff" : C.ink}
              >
                {v}
              </text>
            </g>
          );
        }),
      )}
      {/* the chain: a short arrow across each border, pointing toward the bigger tile */}
      {(d.chain ?? []).slice(1).map((k, i) => {
        const a = centre(d.chain![i]);
        const b = centre(k);
        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2;
        const ux = Math.sign(b.x - a.x);
        const uy = Math.sign(b.y - a.y);
        const L = 11;
        return (
          <g key={k}>
            <Arrow
              x1={mx - ux * (L + 1)}
              y1={my - uy * (L + 1)}
              x2={mx + ux * (L + 2)}
              y2={my + uy * (L + 2)}
              color={C.ink}
              width={6.5}
            />
            <Arrow
              x1={mx - ux * L}
              y1={my - uy * L}
              x2={mx + ux * L}
              y2={my + uy * L}
              color={C.lime}
              width={4}
            />
          </g>
        );
      })}
      {(d.good ?? []).map((k) => ring(k, C.lime))}
      {(d.bad ?? []).map((k) => ring(k, C.orange))}
    </Svg>
  );
}

/* ---------------- Sea Battle ---------------- */

export function SeaBattle({ d, alt }: { d: SeaBattleDiagram; alt: string }) {
  const rows = d.rows.length;
  const cols = d.rows[0].length;
  const S = 34;
  const off = d.coords ? 22 : 0;
  const pad = 6;
  const W = off + pad * 2 + cols * S;
  const H = off + pad * 2 + rows * S;
  const x0 = off + pad;
  const y0 = off + pad;
  return (
    <Svg alt={alt} viewBox={`0 0 ${W} ${H}`} maxWidth={Math.min(420, W)}>
      <rect
        x={off}
        y={off}
        width={W - off}
        height={H - off}
        rx={14}
        fill={SEA.night}
      />
      <rect
        x={x0}
        y={y0}
        width={cols * S}
        height={rows * S}
        rx={4}
        fill={SEA.paper}
        stroke={SEA.gold}
        strokeWidth={3}
      />
      {d.coords &&
        Array.from({ length: cols }, (_, c) => (
          <text
            key={`cx${c}`}
            x={x0 + c * S + S / 2}
            y={15}
            textAnchor="middle"
            fontSize={13}
            fontWeight={700}
            fill={SEA.label}
          >
            {String.fromCharCode(65 + c)}
          </text>
        ))}
      {d.coords &&
        Array.from({ length: rows }, (_, r) => (
          <text
            key={`ry${r}`}
            x={11}
            y={y0 + r * S + S / 2}
            dy="0.35em"
            textAnchor="middle"
            fontSize={13}
            fontWeight={700}
            fill={SEA.label}
          >
            {r + 1}
          </text>
        ))}
      {Array.from({ length: rows + 1 }, (_, r) => (
        <line
          key={`h${r}`}
          x1={x0}
          x2={x0 + cols * S}
          y1={y0 + r * S}
          y2={y0 + r * S}
          stroke={SEA.line}
          strokeWidth={1.5}
        />
      ))}
      {Array.from({ length: cols + 1 }, (_, c) => (
        <line
          key={`v${c}`}
          y1={y0}
          y2={y0 + rows * S}
          x1={x0 + c * S}
          x2={x0 + c * S}
          stroke={SEA.line}
          strokeWidth={1.5}
        />
      ))}
      {(d.boats ?? []).map((b, i) => {
        const w = (b.vertical ? 1 : b.len) * S - 8;
        const h = (b.vertical ? b.len : 1) * S - 8;
        return (
          <g key={`b${i}`}>
            <rect
              x={x0 + b.c * S + 4}
              y={y0 + b.r * S + 4}
              width={w}
              height={h}
              rx={S / 2 - 4}
              fill={b.sunk ? "#5b4a3a" : "#c08a4e"}
              stroke={b.sunk ? "#3b2f25" : "#7a4a1c"}
              strokeWidth={2.5}
            />
            {Array.from({ length: b.len - 1 }, (_, k) => {
              const cx = x0 + b.c * S + (b.vertical ? S / 2 : (k + 1) * S);
              const cy = y0 + b.r * S + (b.vertical ? (k + 1) * S : S / 2);
              return b.vertical ? (
                <line
                  key={k}
                  x1={cx - 8}
                  x2={cx + 8}
                  y1={cy}
                  y2={cy}
                  stroke={b.sunk ? "#3b2f25" : "#8f5a27"}
                  strokeWidth={2}
                />
              ) : (
                <line
                  key={k}
                  x1={cx}
                  x2={cx}
                  y1={cy - 8}
                  y2={cy + 8}
                  stroke={b.sunk ? "#3b2f25" : "#8f5a27"}
                  strokeWidth={2}
                />
              );
            })}
          </g>
        );
      })}
      {d.rows.map((row, r) =>
        Array.from(row).map((ch, c) => {
          const cx = x0 + c * S + S / 2;
          const cy = y0 + r * S + S / 2;
          const k = `${r},${c}`;
          switch (ch) {
            case "x":
              return (
                <g key={k}>
                  <circle cx={cx} cy={cy} r={10} fill={C.orange} />
                  <circle cx={cx} cy={cy} r={4} fill={C.cream} />
                </g>
              );
            case "o":
              return (
                <circle
                  key={k}
                  cx={cx}
                  cy={cy}
                  r={7}
                  fill="none"
                  stroke={SEA.white}
                  strokeWidth={2.5}
                  style={{ filter: "drop-shadow(0 0 1px #3c505a)" }}
                />
              );
            case "e":
              return (
                <g
                  key={k}
                  stroke={SEA.mark}
                  strokeWidth={2}
                  strokeLinecap="round"
                  opacity={0.6}
                >
                  <line x1={cx - 5} y1={cy - 5} x2={cx + 5} y2={cy + 5} />
                  <line x1={cx - 5} y1={cy + 5} x2={cx + 5} y2={cy - 5} />
                </g>
              );
            case "t":
              return (
                <g key={k}>
                  <circle cx={cx} cy={cy} r={12} fill="none" stroke={SEA.night} strokeWidth={6} />
                  <circle cx={cx} cy={cy} r={12} fill="none" stroke={C.lime} strokeWidth={3.5} />
                </g>
              );
            case "c":
              return <circle key={k} cx={cx} cy={cy} r={4} fill={SEA.teal} />;
            default:
              return null;
          }
        }),
      )}
    </Svg>
  );
}

/* ---------------- Snake ---------------- */

function SnakeFood({
  x,
  y,
  s,
  kind,
}: {
  x: number;
  y: number;
  s: number;
  kind: "apple" | "berry" | "lotus";
}) {
  if (kind === "apple")
    return (
      <g>
        <circle cx={x} cy={y + 1} r={s * 0.3} fill="#e5262f" />
        <circle
          cx={x - s * 0.1}
          cy={y - s * 0.06}
          r={s * 0.08}
          fill="#ff9a9a"
        />
        <ellipse
          cx={x + s * 0.12}
          cy={y - s * 0.3}
          rx={s * 0.12}
          ry={s * 0.06}
          fill="#5fb32a"
          transform={`rotate(-30 ${x + s * 0.12} ${y - s * 0.3})`}
        />
      </g>
    );
  if (kind === "berry")
    return (
      <g fill="#ff9a1f" stroke="#c2560a" strokeWidth={1}>
        {[
          [0, -0.17],
          [-0.16, -0.03],
          [0.16, -0.03],
          [-0.08, 0.14],
          [0.08, 0.14],
          [0, 0],
        ].map(([dx, dy], i) => (
          <circle key={i} cx={x + dx * s} cy={y + dy * s} r={s * 0.11} />
        ))}
      </g>
    );
  return (
    <g>
      {Array.from({ length: 8 }, (_, i) => (
        <ellipse
          key={i}
          cx={x}
          cy={y - s * 0.2}
          rx={s * 0.1}
          ry={s * 0.22}
          fill={i % 2 ? "#ffd75e" : "#ffb52e"}
          transform={`rotate(${i * 45} ${x} ${y})`}
        />
      ))}
      <circle cx={x} cy={y} r={s * 0.11} fill="#fff2b8" />
    </g>
  );
}

export function Snake({ d, alt }: { d: SnakeDiagram; alt: string }) {
  const S = 30;
  const pad = 6;
  const W = d.cols * S + pad * 2;
  const H = d.rows * S + pad * 2;
  const cell = (k: string) => {
    const [x, y] = rc(k);
    return { x: pad + x * S + S / 2, y: pad + y * S + S / 2 };
  };
  // split the body where it wraps around an edge
  const runs: { x: number; y: number }[][] = [];
  d.body.forEach((k, i) => {
    const p = cell(k);
    const prev = i ? rc(d.body[i - 1]) : null;
    const cur = rc(k);
    if (!prev || Math.abs(prev[0] - cur[0]) + Math.abs(prev[1] - cur[1]) !== 1)
      runs.push([p]);
    else runs[runs.length - 1].push(p);
  });
  const head = d.body.length ? rc(d.body[0]) : null;
  const neck = d.body.length > 1 ? rc(d.body[1]) : null;
  let dir = { x: 1, y: 0 };
  if (
    head &&
    neck &&
    Math.abs(head[0] - neck[0]) + Math.abs(head[1] - neck[1]) === 1
  )
    dir = { x: head[0] - neck[0], y: head[1] - neck[1] };
  const hp = d.body.length ? cell(d.body[0]) : null;
  return (
    <Svg alt={alt} viewBox={`0 0 ${W} ${H}`} maxWidth={Math.min(400, W)}>
      <rect
        width={W}
        height={H}
        rx={16}
        fill={"#2a9cab"}
      />
      {Array.from({ length: d.cols + d.rows - 2 }, (_, i) =>
            i < d.cols - 1 ? (
              <line
                key={i}
                x1={pad + (i + 1) * S}
                x2={pad + (i + 1) * S}
                y1={pad}
                y2={H - pad}
                stroke="rgba(255,255,255,0.1)"
              />
            ) : (
              <line
                key={i}
                y1={pad + (i - d.cols + 2) * S}
                y2={pad + (i - d.cols + 2) * S}
                x1={pad}
                x2={W - pad}
                stroke="rgba(255,255,255,0.1)"
              />
            ),
          )}
      {d.walls && (
        <rect
          x={2.5}
          y={2.5}
          width={W - 5}
          height={H - 5}
          rx={14}
          fill="none"
          stroke={C.orange}
          strokeWidth={5}
        />
      )}
      {(d.food ?? []).map((f) => {
        const p = cell(f.at);
        return (
          <g key={f.at}>
            <circle
              cx={p.x}
              cy={p.y + 3}
              r={S * 0.42}
              fill="rgba(4,40,50,0.25)"
            />
            <circle cx={p.x} cy={p.y} r={S * 0.42} fill="#4f9a22" />
            <SnakeFood x={p.x} y={p.y} s={S} kind={f.kind} />
          </g>
        );
      })}
      {runs.map((run, i) =>
            run.length === 1 ? (
              <circle
                key={i}
                cx={run[0].x}
                cy={run[0].y}
                r={S * 0.36}
                fill="#6fd23a"
                stroke="#3a8a14"
                strokeWidth={2}
              />
            ) : (
              <g key={i}>
                <polyline
                  points={run.map((p) => `${p.x},${p.y}`).join(" ")}
                  fill="none"
                  stroke="#3a8a14"
                  strokeWidth={S * 0.74}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <polyline
                  points={run.map((p) => `${p.x},${p.y}`).join(" ")}
                  fill="none"
                  stroke="#6fd23a"
                  strokeWidth={S * 0.6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            ),
          )}
      {d.path && d.path.length > 0 && hp && (
        <polyline
          points={[hp, ...d.path.map(cell)]
            .map((p) => `${p.x},${p.y}`)
            .join(" ")}
          fill="none"
          stroke={C.lime}
          strokeWidth={4}
          strokeDasharray="2 9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {hp &&
        (
          <g>
            <circle
              cx={hp.x}
              cy={hp.y}
              r={S * 0.4}
              fill="#8fe04f"
              stroke="#3a8a14"
              strokeWidth={2}
            />
            {[1, -1].map((side) => {
              const ex = hp.x + dir.x * S * 0.12 + dir.y * side * S * 0.17;
              const ey = hp.y + dir.y * S * 0.12 - dir.x * side * S * 0.17;
              return (
                <g key={side}>
                  <circle cx={ex} cy={ey} r={S * 0.1} fill="#ffffff" />
                  <circle
                    cx={ex + dir.x * 1.5}
                    cy={ey + dir.y * 1.5}
                    r={S * 0.05}
                    fill="#06151e"
                  />
                </g>
              );
            })}
          </g>
        )}
      {(d.danger ?? []).map((k) => {
        const p = cell(k);
        return (
          <circle
            key={`d${k}`}
            cx={p.x}
            cy={p.y}
            r={S * 0.44}
            fill="none"
            stroke={C.orange}
            strokeWidth={4}
          />
        );
      })}
    </Svg>
  );
}

/* ---------------- Word Search ---------------- */

/** Highlighter colours from src/games/wordsearch/WordSearch.tsx. */
/** The game's "Botanical Field Notes" watercolour washes for found words. */
const INKS = ["#8FB996", "#E8A3A8", "#E7C46B", "#B9A6D9", "#9CC6DE", "#F2B38A"];

export function WordSearch({ d, alt }: { d: WordSearchDiagram; alt: string }) {
  const lad = !!d.ladder;
  const rows = d.rows.length;
  const cols = d.rows[0].length;
  const S = 36;
  const pad = 10;
  const W = cols * S + pad * 2;
  const H = rows * S + pad * 2;
  const centre = (k: string) => {
    const [r, c] = rc(k);
    return { x: pad + c * S + S / 2, y: pad + r * S + S / 2 };
  };
  return (
    <Svg alt={alt} viewBox={`0 0 ${W} ${H}`} maxWidth={Math.min(420, W)}>
      <rect width={W} height={H} rx={lad ? 16 : 6} fill={lad ? "#3b2516" : "#f3efe2"} />
      {lad &&
        d.rows.map((row, r) =>
          Array.from(row).map((ch, c) =>
            ch === " " ? null : (
              <g key={`b${r},${c}`}>
                <rect x={pad + c * S + 2} y={pad + r * S + 4} width={S - 4} height={S - 4} rx={6} fill="#b9a37a" />
                <rect x={pad + c * S + 2} y={pad + r * S + 2} width={S - 4} height={S - 4} rx={6} fill="#f3ead6" />
              </g>
            ),
          ),
        )}
      {(d.found ?? []).map(([a, b], i) => {
        const p = centre(a);
        const q = centre(b);
        return (
          <line
            key={`${a}-${b}`}
            x1={p.x}
            y1={p.y}
            x2={q.x}
            y2={q.y}
            stroke={lad ? "#7f9a6a" : INKS[i % INKS.length]}
            strokeOpacity={lad ? 0.55 : 0.6}
            strokeWidth={S * 0.82}
            strokeLinecap="round"
          />
        );
      })}
      {d.compass &&
        (() => {
          const p = centre(d.compass);
          return [0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
            const a = (deg * Math.PI) / 180;
            const len = S * (deg % 90 ? 2.05 : 1.75);
            return (
              <Arrow
                key={deg}
                x1={p.x + Math.cos(a) * S * 0.45}
                y1={p.y + Math.sin(a) * S * 0.45}
                x2={p.x + Math.cos(a) * len}
                y2={p.y + Math.sin(a) * len}
                color={lad ? "#e0b85a" : "#c9963c"}
                width={3}
              />
            );
          });
        })()}
      {d.rows.map((row, r) =>
        Array.from(row).map((ch, c) => (
          <text
            key={`${r},${c}`}
            x={pad + c * S + S / 2}
            y={pad + r * S + S / 2}
            dy="0.36em"
            textAnchor="middle"
            fontSize={20}
            fontWeight={lad ? 700 : 400}
            fontFamily={lad ? undefined : "Marcellus, Georgia, serif"}
            fill={lad ? "#2f2418" : "#2f3a2c"}
            opacity={d.compass && d.compass !== `${r},${c}` ? 0.4 : 1}
          >
            {ch}
          </text>
        )),
      )}
      {(d.focus ?? []).map((k) => {
        const p = centre(k);
        return (
          <circle
            key={`f${k}`}
            cx={p.x}
            cy={p.y}
            r={S * 0.44}
            fill="none"
            stroke={lad ? "#e0b85a" : "#d9a95b"}
            strokeWidth={3}
          />
        );
      })}
    </Svg>
  );
}

/* ---------------- Crossword ---------------- */

/** Clue numbers in reading order: a square starting an across or down run of 2+ letters. */
export function crosswordNumbers(rows: string[]): Record<string, number> {
  const open = (r: number, c: number) =>
    r >= 0 &&
    r < rows.length &&
    c >= 0 &&
    c < rows[r].length &&
    rows[r][c] !== "#";
  const out: Record<string, number> = {};
  let n = 0;
  rows.forEach((row, r) =>
    Array.from(row).forEach((_, c) => {
      if (!open(r, c)) return;
      const across = !open(r, c - 1) && open(r, c + 1);
      const down = !open(r - 1, c) && open(r + 1, c);
      if (across || down) out[`${r},${c}`] = ++n;
    }),
  );
  return out;
}

/** The "Morning Paper" look of the game: newsprint, black squares, the word in pale yellow, the square in marigold, red pencil. */
export function Crossword({ d, alt }: { d: CrosswordDiagram; alt: string }) {
  const rows = d.rows.length;
  const cols = d.rows[0].length;
  const S = 44;
  const pad = 8;
  const W = cols * S + pad * 2;
  const H = rows * S + pad * 2;
  const nums = crosswordNumbers(d.rows);
  const active = new Set(d.active ?? []);
  const wrong = new Set(d.wrong ?? []);
  return (
    <Svg alt={alt} viewBox={`0 0 ${W} ${H}`} maxWidth={Math.min(400, W)}>
      <rect width={W} height={H} rx={14} fill="#e9e2d0" />
      {d.blocks && (
        <rect
          x={pad - 3}
          y={pad - 3}
          width={cols * S + 6}
          height={rows * S + 6}
          fill="#1d1d1b"
          stroke="#1d1d1b"
          strokeWidth={3}
        />
      )}
      {d.rows.map((row, r) =>
        Array.from(row).map((ch, c) => {
          const k = `${r},${c}`;
          const x = pad + c * S;
          const y = pad + r * S;
          if (ch === "#")
            return d.blocks ? (
              <rect
                key={k}
                x={x}
                y={y}
                width={S}
                height={S}
                fill="#1d1d1b"
                stroke="#1d1d1b"
                strokeWidth={2}
              />
            ) : null;
          const fill =
            d.cursor === k ? "#f6c94c" : active.has(k) ? "#fff1a8" : "#fbf8f0";
          return (
            <g key={k}>
              <rect
                x={x + 1}
                y={y + 1}
                width={S - 2}
                height={S - 2}
                rx={d.blocks ? 0 : 5}
                fill={fill}
                stroke="#1d1d1b"
                strokeWidth={2}
              />
              {nums[k] && (
                <text
                  x={x + 5}
                  y={y + 14}
                  fontSize={12}
                  fontWeight={700}
                  fill="#1d1d1b"
                >
                  {nums[k]}
                </text>
              )}
              {ch !== "." && (
                <text
                  x={x + S / 2}
                  y={y + S / 2 + 4}
                  dy="0.35em"
                  textAnchor="middle"
                  fontSize={22}
                  fontWeight={800}
                  fontFamily="Georgia, 'Times New Roman', serif"
                  fill={wrong.has(k) ? "#c8402e" : "#1d1d1b"}
                >
                  {ch}
                </text>
              )}
              {wrong.has(k) && (
                <line
                  x1={x + 9}
                  y1={y + S - 9}
                  x2={x + S - 9}
                  y2={y + 9}
                  stroke="#c8402e"
                  strokeWidth={2.5}
                  strokeLinecap="round"
                />
              )}
            </g>
          );
        }),
      )}
    </Svg>
  );
}
