import type {
  ChessDiagram,
  Connect4Diagram,
  DiagramSpec,
  MinesDiagram,
  SolitaireDiagram,
  SudokuDiagram,
  TttDiagram,
} from "@/content/articles/types";

/*
 * Guide diagrams, drawn as inline SVG in the lake style: deep teal water,
 * lily-pad greens, lime and orange accents and cream pieces. Each one is an
 * image with a text alternative (role="img" + aria-label) and is labelled by
 * the caption in ArticleView.
 */

const C = {
  ink: "#0a1f2b",
  water: "#0e2c3a",
  deep: "#1d5470",
  line: "#1e4456",
  muted: "#9db7bf",
  text: "#eef6ee",
  lime: "#c8f53b",
  orange: "#ff6b2c",
  cream: "#f4ecd8",
  ripple: "#1fd1c1",
  padDark: "#4d7a14",
  pad: "#6f9e24",
  padLight: "#8cc53a",
  red: "#c8361a",
};

type SvgProps = {
  alt: string;
  viewBox: string;
  maxWidth: number;
  children: React.ReactNode;
};

function Svg({ alt, viewBox, maxWidth, children }: SvgProps) {
  return (
    <svg
      role="img"
      aria-label={alt}
      viewBox={viewBox}
      style={{
        width: "100%",
        maxWidth,
        height: "auto",
        display: "block",
        margin: "0 auto",
      }}
      fontFamily="Figtree, system-ui, sans-serif"
    >
      {children}
    </svg>
  );
}

/** A straight arrow with a drawn arrowhead (no <marker>, so ids never clash). */
function Arrow({
  x1,
  y1,
  x2,
  y2,
  color,
  width = 4,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  width?: number;
}) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const head = width * 3.2;
  const bx = x2 - Math.cos(a) * head;
  const by = y2 - Math.sin(a) * head;
  const px = Math.cos(a + Math.PI / 2) * head * 0.6;
  const py = Math.sin(a + Math.PI / 2) * head * 0.6;
  return (
    <g opacity={0.92}>
      <line
        x1={x1}
        y1={y1}
        x2={bx}
        y2={by}
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
      />
      <polygon
        points={`${x2},${y2} ${bx + px},${by + py} ${bx - px},${by - py}`}
        fill={color}
      />
    </g>
  );
}

/* ---------------- Tic-tac-toe ---------------- */

function Ttt({ d, alt }: { d: TttDiagram; alt: string }) {
  const S = 96;
  const pad = 12;
  const size = S * 3 + pad * 2;
  return (
    <Svg alt={alt} viewBox={`0 0 ${size} ${size}`} maxWidth={300}>
      <rect width={size} height={size} rx={22} fill={C.deep} />
      {[1, 2].map((i) => (
        <g key={i} stroke={C.padLight} strokeWidth={7} strokeLinecap="round">
          <line
            x1={pad + S * i}
            y1={pad + 8}
            x2={pad + S * i}
            y2={pad + S * 3 - 8}
          />
          <line
            x1={pad + 8}
            y1={pad + S * i}
            x2={pad + S * 3 - 8}
            y2={pad + S * i}
          />
        </g>
      ))}
      {d.cells.map((cell, i) => {
        const x = pad + (i % 3) * S;
        const y = pad + Math.floor(i / 3) * S;
        const cx = x + S / 2;
        const cy = y + S / 2;
        const mark = cell.charAt(0);
        const num = cell.slice(1);
        const ring = d.highlight?.includes(i)
          ? C.lime
          : d.warn?.includes(i)
            ? C.orange
            : null;
        return (
          <g key={i}>
            {ring && (
              <rect
                x={x + 9}
                y={y + 9}
                width={S - 18}
                height={S - 18}
                rx={14}
                fill="none"
                stroke={ring}
                strokeWidth={4}
                strokeDasharray="10 7"
              />
            )}
            {mark === "X" && (
              <g stroke={C.lime} strokeWidth={11} strokeLinecap="round">
                <line x1={cx - 22} y1={cy - 22} x2={cx + 22} y2={cy + 22} />
                <line x1={cx + 22} y1={cy - 22} x2={cx - 22} y2={cy + 22} />
              </g>
            )}
            {mark === "O" && (
              <circle
                cx={cx}
                cy={cy}
                r={24}
                fill="none"
                stroke={C.orange}
                strokeWidth={10}
              />
            )}
            {num && (
              <g>
                <circle cx={x + S - 20} cy={y + 20} r={13} fill={C.cream} />
                <text
                  x={x + S - 20}
                  y={y + 25}
                  textAnchor="middle"
                  fontSize={15}
                  fontWeight={800}
                  fill={C.ink}
                >
                  {num}
                </text>
              </g>
            )}
          </g>
        );
      })}
    </Svg>
  );
}

/* ---------------- Chess ---------------- */

const FILES = "abcdefgh";

function PieceShape({ type, white }: { type: string; white: boolean }) {
  const fill = white ? C.cream : C.ink;
  const stroke = white ? C.ink : C.cream;
  const detail = white ? C.ink : C.cream;
  const common = {
    fill,
    stroke,
    strokeWidth: 1.6,
    strokeLinejoin: "round" as const,
  };
  const base = (
    <rect x={11} y={31} width={18} height={4.5} rx={1.5} {...common} />
  );
  switch (type) {
    case "p":
      return (
        <g>
          <path d="M14 31 Q14.5 22 20 19.5 Q25.5 22 26 31 Z" {...common} />
          <circle cx={20} cy={14} r={5.5} {...common} />
          {base}
        </g>
      );
    case "r":
      return (
        <g>
          <path
            d="M11 35 h18 v-4 h-2 l-1.5 -12 h2.5 v-7 h-3.5 v3 h-3 v-3 h-3 v3 h-3 v-3 h-3 v3 h-3 v-3 h-3.5 v7 h2.5 l-1.5 12 h-2 z"
            {...common}
          />
        </g>
      );
    case "n":
      return (
        <g>
          <path
            d="M12 35 L30 35 L30 31 C30 22 27 13 20 10 L18 6 L16 10.5 C12 13 9 17 8 21 L9.5 24 C11.5 25 13.5 24.5 15 23 L18 21.5 C15 25 13.5 28 14 31 L12 31 Z"
            {...common}
          />
          <circle cx={15} cy={15} r={1.4} fill={detail} />
        </g>
      );
    case "b":
      return (
        <g>
          <path
            d="M14 31 Q12.5 25 17 21.5 Q13 17 20 9.5 Q27 17 23 21.5 Q27.5 25 26 31 Z"
            {...common}
          />
          <circle cx={20} cy={7.5} r={2.6} {...common} />
          <line
            x1={21.5}
            y1={13}
            x2={18.5}
            y2={17.5}
            stroke={detail}
            strokeWidth={1.6}
            strokeLinecap="round"
          />
          {base}
        </g>
      );
    case "q":
      return (
        <g>
          <path
            d="M11.5 31 L9 14 L14 23 L14.5 10 L18 21 L20 8 L22 21 L25.5 10 L26 23 L31 14 L28.5 31 Z"
            {...common}
          />
          {[
            [9, 14],
            [14.5, 10],
            [20, 8],
            [25.5, 10],
            [31, 14],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r={2.2} {...common} />
          ))}
          {base}
        </g>
      );
    case "k":
      return (
        <g>
          <path
            d="M12.5 31 Q9.5 21 15 17.5 Q18.5 16 20 19.5 Q21.5 16 25 17.5 Q30.5 21 27.5 31 Z"
            {...common}
          />
          <path
            d="M18.8 4.5 h2.4 v3 h3 v2.4 h-3 v6.5 h-2.4 v-6.5 h-3 v-2.4 h3 z"
            {...common}
          />
          {base}
        </g>
      );
    default:
      return null;
  }
}

function Chess({ d, alt }: { d: ChessDiagram; alt: string }) {
  const S = 40;
  const files = d.files ?? FILES;
  const ranks = d.ranks ?? [1, 2, 3, 4, 5, 6, 7, 8];
  const top = [...ranks].sort((a, b) => b - a);
  const left = 18;
  const w = left + files.length * S + 4;
  const h = top.length * S + 20;
  const pos = (sq: string) => {
    const fi = files.indexOf(sq[0]);
    const ri = top.indexOf(Number(sq.slice(1)));
    return fi < 0 || ri < 0 ? null : { x: left + fi * S, y: ri * S };
  };
  const center = (sq: string) => {
    const p = pos(sq);
    return p ? { x: p.x + S / 2, y: p.y + S / 2 } : null;
  };
  return (
    <Svg alt={alt} viewBox={`0 0 ${w} ${h}`} maxWidth={Math.min(420, w * 1.25)}>
      {top.map((r, ri) =>
        files.split("").map((f, fi) => {
          // a1 is dark, h1 is light ("light on the right").
          const light = (FILES.indexOf(f) + r) % 2 === 0;
          return (
            <rect
              key={f + r}
              x={left + fi * S}
              y={ri * S}
              width={S}
              height={S}
              fill={light ? "#b7d88c" : "#2f7563"}
            />
          );
        }),
      )}
      {(d.highlight ?? []).map((sq) => {
        const p = pos(sq);
        return (
          p && (
            <rect
              key={sq}
              x={p.x}
              y={p.y}
              width={S}
              height={S}
              fill={C.lime}
              opacity={0.6}
            />
          )
        );
      })}
      {top.map((r, ri) => (
        <text
          key={r}
          x={left / 2}
          y={ri * S + S / 2 + 4}
          textAnchor="middle"
          fontSize={11}
          fontWeight={700}
          fill={C.muted}
        >
          {r}
        </text>
      ))}
      {files.split("").map((f, fi) => (
        <text
          key={f}
          x={left + fi * S + S / 2}
          y={h - 5}
          textAnchor="middle"
          fontSize={11}
          fontWeight={700}
          fill={C.muted}
        >
          {f}
        </text>
      ))}
      {d.position.map((p) => {
        const sq = p.slice(1);
        const at = pos(sq);
        if (!at) return null;
        const white = p[0] === p[0].toUpperCase();
        return (
          <g key={p} transform={`translate(${at.x} ${at.y})`}>
            <PieceShape type={p[0].toLowerCase()} white={white} />
          </g>
        );
      })}
      {(d.dots ?? []).map((sq) => {
        const c = center(sq);
        return (
          c && (
            <circle
              key={sq}
              cx={c.x}
              cy={c.y}
              r={6.5}
              fill={C.lime}
              stroke={C.ink}
              strokeWidth={1.5}
            />
          )
        );
      })}
      {(d.captures ?? []).map((sq) => {
        const c = center(sq);
        return (
          c && (
            <circle
              key={sq}
              cx={c.x}
              cy={c.y}
              r={17}
              fill="none"
              stroke={C.orange}
              strokeWidth={3.5}
            />
          )
        );
      })}
      {(d.arrows ?? []).map(([a, b]) => {
        const p = center(a);
        const q = center(b);
        if (!p || !q) return null;
        const len = Math.hypot(q.x - p.x, q.y - p.y);
        const k = (len - 10) / len;
        return (
          <Arrow
            key={a + b}
            x1={p.x}
            y1={p.y}
            x2={p.x + (q.x - p.x) * k}
            y2={p.y + (q.y - p.y) * k}
            color={C.orange}
          />
        );
      })}
    </Svg>
  );
}

/* ---------------- Solitaire ---------------- */

const CW = 40;
const CH = 56;

function CardBack({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={CW}
        height={CH}
        rx={5}
        fill={C.deep}
        stroke={C.ink}
        strokeWidth={1}
      />
      <rect
        x={x + 4}
        y={y + 4}
        width={CW - 8}
        height={CH - 8}
        rx={3}
        fill="none"
        stroke={C.lime}
        strokeWidth={1.2}
        opacity={0.7}
      />
      <path
        d={`M${x + 10} ${y + 30} q5 -5 10 0 t10 0`}
        fill="none"
        stroke={C.lime}
        strokeWidth={1.4}
        opacity={0.7}
      />
    </g>
  );
}

function CardFace({
  x,
  y,
  card,
  ring,
}: {
  x: number;
  y: number;
  card: string;
  ring?: boolean;
}) {
  const suit = card.slice(-1);
  const rank = card.slice(0, -1);
  const red = suit === "♥" || suit === "♦";
  const color = red ? C.red : C.ink;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={CW}
        height={CH}
        rx={5}
        fill={C.cream}
        stroke={ring ? C.lime : C.ink}
        strokeWidth={ring ? 3 : 1}
      />
      <text x={x + 4} y={y + 14} fontSize={12} fontWeight={800} fill={color}>
        {rank}
      </text>
      <text
        x={x + CW - 4}
        y={y + 14}
        textAnchor="end"
        fontSize={11}
        fill={color}
      >
        {suit + "︎"}
      </text>
      <text
        x={x + CW / 2}
        y={y + 42}
        textAnchor="middle"
        fontSize={20}
        fill={color}
      >
        {suit + "︎"}
      </text>
    </g>
  );
}

function Slot({ x, y, label }: { x: number; y: number; label?: string }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={CW}
        height={CH}
        rx={5}
        fill="none"
        stroke={C.muted}
        strokeWidth={1.4}
        strokeDasharray="4 3"
      />
      {label && (
        <text
          x={x + CW / 2}
          y={y + CH / 2 + 5}
          textAnchor="middle"
          fontSize={14}
          fontWeight={800}
          fill={C.muted}
        >
          {label}
        </text>
      )}
    </g>
  );
}

function Solitaire({ d, alt }: { d: SolitaireDiagram; alt: string }) {
  if (d.layout === "setup") {
    const gap = 8;
    const m = 12;
    const col = (i: number) => m + i * (CW + gap);
    const w = m * 2 + 7 * CW + 6 * gap;
    const tabY = 104;
    const faceUp = ["7♥", "K♠", "3♦", "10♣", "Q♥", "5♠", "9♦"];
    return (
      <Svg alt={alt} viewBox={`0 0 ${w} 262`} maxWidth={440}>
        <rect width={w} height={262} rx={16} fill={C.water} />
        <text x={col(0)} y={22} fontSize={10} fontWeight={700} fill={C.muted}>
          Stock (24)
        </text>
        <text
          x={col(1) + 6}
          y={22}
          fontSize={10}
          fontWeight={700}
          fill={C.muted}
        >
          Waste
        </text>
        <text x={col(3)} y={22} fontSize={10} fontWeight={700} fill={C.muted}>
          Foundations (build A → K)
        </text>
        <CardBack x={col(0) + 3} y={33} />
        <CardBack x={col(0)} y={30} />
        <Slot x={col(1)} y={30} />
        {[3, 4, 5, 6].map((i) => (
          <Slot key={i} x={col(i)} y={30} label="A" />
        ))}
        <text
          x={col(0)}
          y={tabY - 8}
          fontSize={10}
          fontWeight={700}
          fill={C.muted}
        >
          Tableau: 7 columns, 28 cards
        </text>
        {faceUp.map((card, i) => (
          <g key={card}>
            {Array.from({ length: i }, (_, k) => (
              <CardBack key={k} x={col(i)} y={tabY + k * 10} />
            ))}
            <CardFace x={col(i)} y={tabY + i * 10} card={card} />
            <text
              x={col(i) + CW / 2}
              y={254}
              textAnchor="middle"
              fontSize={11}
              fontWeight={800}
              fill={C.lime}
            >
              {i + 1}
            </text>
          </g>
        ))}
      </Svg>
    );
  }
  if (d.layout === "build") {
    const run = ["K♠", "Q♥", "J♣", "10♦"];
    return (
      <Svg alt={alt} viewBox="0 0 220 210" maxWidth={300}>
        <rect width={220} height={210} rx={16} fill={C.water} />
        {[0, 1].map((k) => (
          <CardBack key={k} x={30} y={16 + k * 10} />
        ))}
        {run.map((c, k) => (
          <CardFace key={c} x={30} y={36 + k * 22} card={c} />
        ))}
        <CardFace x={150} y={60} card="9♠" ring />
        <Arrow x1={146} y1={88} x2={78} y2={130} color={C.lime} />
        <text
          x={110}
          y={200}
          textAnchor="middle"
          fontSize={11}
          fontWeight={700}
          fill={C.muted}
        >
          Down one rank, opposite colour
        </text>
      </Svg>
    );
  }
  return (
    <Svg alt={alt} viewBox="0 0 220 180" maxWidth={300}>
      <rect width={220} height={180} rx={16} fill={C.water} />
      <Slot x={30} y={30} />
      <text
        x={50}
        y={104}
        textAnchor="middle"
        fontSize={10}
        fontWeight={700}
        fill={C.muted}
      >
        empty
      </text>
      <CardFace x={150} y={30} card="K♥" ring />
      <CardFace x={150} y={52} card="Q♣" />
      <Arrow x1={146} y1={58} x2={78} y2={58} color={C.lime} />
      <text
        x={110}
        y={160}
        textAnchor="middle"
        fontSize={11}
        fontWeight={700}
        fill={C.muted}
      >
        Only a King (or a run from a King)
      </text>
    </Svg>
  );
}

/* ---------------- Minesweeper ---------------- */

const NUM_COLORS: Record<string, string> = {
  "1": C.ripple,
  "2": C.lime,
  "3": C.orange,
  "4": "#ff9fd0",
  "5": "#ffd166",
  "6": C.cream,
  "7": C.cream,
  "8": C.cream,
};

function Pad({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g>
      <rect
        x={x + 1}
        y={y + 1}
        width={s - 2}
        height={s - 2}
        rx={7}
        fill={C.pad}
      />
      <rect
        x={x + 1}
        y={y + 1}
        width={s - 2}
        height={s / 2}
        rx={7}
        fill={C.padLight}
        opacity={0.35}
      />
    </g>
  );
}

function Mines({ d, alt }: { d: MinesDiagram; alt: string }) {
  const S = 34;
  const cols = Math.max(...d.rows.map((r) => r.length));
  const w = cols * S + 8;
  const h = d.rows.length * S + 8;
  return (
    <Svg alt={alt} viewBox={`0 0 ${w} ${h}`} maxWidth={Math.min(400, w * 1.3)}>
      <rect width={w} height={h} rx={10} fill={C.ink} />
      {d.rows.map((row, r) =>
        row.split("").map((ch, c) => {
          const x = 4 + c * S;
          const y = 4 + r * S;
          const cx = x + S / 2;
          const cy = y + S / 2;
          const open = ch === "." || /[1-8]/.test(ch);
          return (
            <g key={`${r},${c}`}>
              {open ? (
                <rect
                  x={x + 1}
                  y={y + 1}
                  width={S - 2}
                  height={S - 2}
                  rx={5}
                  fill="#123a4b"
                />
              ) : (
                <Pad x={x} y={y} s={S} />
              )}
              {/[1-8]/.test(ch) && (
                <text
                  x={cx}
                  y={cy + 7}
                  textAnchor="middle"
                  fontSize={20}
                  fontWeight={800}
                  fill={NUM_COLORS[ch]}
                >
                  {ch}
                </text>
              )}
              {ch === "F" && (
                <g>
                  <line
                    x1={cx - 4}
                    y1={cy - 10}
                    x2={cx - 4}
                    y2={cy + 10}
                    stroke={C.ink}
                    strokeWidth={2.5}
                    strokeLinecap="round"
                  />
                  <path
                    d={`M${cx - 4} ${cy - 10} L${cx + 9} ${cy - 5} L${cx - 4} ${cy}`}
                    fill={C.orange}
                  />
                </g>
              )}
              {ch === "M" && (
                <g>
                  <circle
                    cx={cx}
                    cy={cy}
                    r={10}
                    fill={C.orange}
                    stroke={C.ink}
                    strokeWidth={2}
                  />
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
                    <line
                      key={a}
                      x1={cx + Math.cos((a * Math.PI) / 180) * 10}
                      y1={cy + Math.sin((a * Math.PI) / 180) * 10}
                      x2={cx + Math.cos((a * Math.PI) / 180) * 14}
                      y2={cy + Math.sin((a * Math.PI) / 180) * 14}
                      stroke={C.ink}
                      strokeWidth={2.4}
                      strokeLinecap="round"
                    />
                  ))}
                </g>
              )}
              {ch === "S" && (
                <path
                  d={`M${cx - 8} ${cy} L${cx - 2} ${cy + 7} L${cx + 9} ${cy - 7}`}
                  fill="none"
                  stroke={C.lime}
                  strokeWidth={4.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
              {d.focus?.includes(`${r},${c}`) && (
                <rect
                  x={x + 2}
                  y={y + 2}
                  width={S - 4}
                  height={S - 4}
                  rx={6}
                  fill="none"
                  stroke={C.lime}
                  strokeWidth={3}
                />
              )}
            </g>
          );
        }),
      )}
    </Svg>
  );
}

/* ---------------- Sudoku ---------------- */

function Sudoku({ d, alt }: { d: SudokuDiagram; alt: string }) {
  const S = 40;
  const win = d.window ?? { r: 0, c: 0, h: 9, w: 9 };
  const w = win.w * S + 6;
  const h = win.h * S + 6;
  const inWin = (r: number, c: number) =>
    r >= win.r && r < win.r + win.h && c >= win.c && c < win.c + win.w;
  const xy = (r: number, c: number) => ({
    x: 3 + (c - win.c) * S,
    y: 3 + (r - win.r) * S,
  });
  const key = (k: string) => k.split(",").map(Number) as [number, number];
  const cells: React.ReactNode[] = [];
  for (let r = win.r; r < win.r + win.h; r++) {
    for (let c = win.c; c < win.c + win.w; c++) {
      const { x, y } = xy(r, c);
      const k = `${r},${c}`;
      const v = d.grid[r * 9 + c];
      const fill = d.highlight?.includes(k)
        ? "rgba(200,245,59,0.32)"
        : d.shade?.includes(k)
          ? "rgba(31,209,193,0.16)"
          : "transparent";
      cells.push(
        <g key={k}>
          <rect x={x} y={y} width={S} height={S} fill={fill} />
          {v && v !== "." && (
            <text
              x={x + S / 2}
              y={y + S / 2 + 8}
              textAnchor="middle"
              fontSize={23}
              fontWeight={700}
              fill={C.text}
            >
              {v}
            </text>
          )}
          {d.answer?.[k] && (
            <text
              x={x + S / 2}
              y={y + S / 2 + 8}
              textAnchor="middle"
              fontSize={23}
              fontWeight={800}
              fill={C.lime}
            >
              {d.answer[k]}
            </text>
          )}
          {d.notes?.[k]?.split("").map((n) => {
            const i = Number(n) - 1;
            const nx = x + 7 + (i % 3) * 13;
            const ny = y + 12 + Math.floor(i / 3) * 12;
            const struck = d.strike?.[k]?.includes(n);
            return (
              <g key={n}>
                <text
                  x={nx}
                  y={ny}
                  textAnchor="middle"
                  fontSize={11}
                  fontWeight={700}
                  fill={struck ? C.orange : "#c3d6db"}
                >
                  {n}
                </text>
                {struck && (
                  <line
                    x1={nx - 4.5}
                    y1={ny + 1.5}
                    x2={nx + 4.5}
                    y2={ny - 9}
                    stroke={C.orange}
                    strokeWidth={1.4}
                    strokeLinecap="round"
                  />
                )}
              </g>
            );
          })}
        </g>,
      );
    }
  }
  const lines: React.ReactNode[] = [];
  for (let i = 0; i <= win.w; i++) {
    const c = win.c + i;
    const x = 3 + i * S;
    const thick = c % 3 === 0;
    lines.push(
      <line
        key={`v${i}`}
        x1={x}
        y1={3}
        x2={x}
        y2={h - 3}
        stroke={thick ? C.muted : C.line}
        strokeWidth={thick ? 2.5 : 1}
      />,
    );
  }
  for (let i = 0; i <= win.h; i++) {
    const r = win.r + i;
    const y = 3 + i * S;
    const thick = r % 3 === 0;
    lines.push(
      <line
        key={`h${i}`}
        x1={3}
        y1={y}
        x2={w - 3}
        y2={y}
        stroke={thick ? C.muted : C.line}
        strokeWidth={thick ? 2.5 : 1}
      />,
    );
  }
  return (
    <Svg alt={alt} viewBox={`0 0 ${w} ${h}`} maxWidth={Math.min(420, w * 1.1)}>
      <rect width={w} height={h} rx={6} fill={C.water} />
      {cells}
      {lines}
      {(d.lines ?? []).map(([a, b]) => {
        const [r1, c1] = key(a);
        const [r2, c2] = key(b);
        if (!inWin(r1, c1) || !inWin(r2, c2)) return null;
        const p = xy(r1, c1);
        const q = xy(r2, c2);
        return (
          <g key={a + b}>
            <line
              x1={p.x + S / 2}
              y1={p.y + S / 2}
              x2={q.x + S / 2}
              y2={q.y + S / 2}
              stroke={C.orange}
              strokeWidth={3}
              strokeDasharray="6 5"
              strokeLinecap="round"
            />
            <circle cx={q.x + S / 2} cy={q.y + S / 2} r={4} fill={C.orange} />
          </g>
        );
      })}
    </Svg>
  );
}

/* ---------------- Connect 4 ---------------- */

function Connect4({ d, alt }: { d: Connect4Diagram; alt: string }) {
  const S = 44;
  const left = 8;
  const right = d.rowNumbers ? 26 : 8;
  const topPad = d.arrows?.length ? 34 : 8;
  const w = left + 7 * S + right;
  const h = topPad + 6 * S + 10;
  return (
    <Svg alt={alt} viewBox={`0 0 ${w} ${h}`} maxWidth={400}>
      <rect
        x={left - 4}
        y={topPad - 4}
        width={7 * S + 8}
        height={6 * S + 8}
        rx={14}
        fill={C.deep}
      />
      {(d.arrows ?? []).map((col) => {
        const x = left + col * S + S / 2;
        return (
          <polygon
            key={col}
            points={`${x - 10},${6} ${x + 10},${6} ${x},${24}`}
            fill={C.lime}
          />
        );
      })}
      {d.rows.map((row, r) =>
        row.split("").map((ch, c) => {
          const cx = left + c * S + S / 2;
          const cy = topPad + r * S + S / 2;
          const k = `${r},${c}`;
          return (
            <g key={k}>
              <circle
                cx={cx}
                cy={cy}
                r={17}
                fill={ch === "G" ? C.padLight : ch === "O" ? C.orange : C.ink}
              />
              {(ch === "G" || ch === "O") && (
                <circle
                  cx={cx}
                  cy={cy}
                  r={11}
                  fill="none"
                  stroke={C.ink}
                  strokeOpacity={0.25}
                  strokeWidth={2}
                />
              )}
              {(ch === "g" || ch === "o") && (
                <g>
                  <circle
                    cx={cx}
                    cy={cy}
                    r={13}
                    fill="none"
                    stroke={ch === "g" ? C.padLight : C.orange}
                    strokeWidth={3}
                    strokeDasharray="5 4"
                  />
                  <text
                    x={cx}
                    y={cy + 5}
                    textAnchor="middle"
                    fontSize={14}
                    fontWeight={800}
                    fill={ch === "g" ? C.padLight : C.orange}
                  >
                    !
                  </text>
                </g>
              )}
              {d.highlight?.includes(k) && (
                <circle
                  cx={cx}
                  cy={cy}
                  r={20}
                  fill="none"
                  stroke={C.lime}
                  strokeWidth={3}
                />
              )}
            </g>
          );
        }),
      )}
      {d.rowNumbers &&
        [0, 1, 2, 3, 4, 5].map((r) => (
          <text
            key={r}
            x={left + 7 * S + 15}
            y={topPad + r * S + S / 2 + 4}
            textAnchor="middle"
            fontSize={12}
            fontWeight={800}
            fill={(6 - r) % 2 ? C.lime : C.muted}
          >
            {6 - r}
          </text>
        ))}
    </Svg>
  );
}

export function Diagram({ spec, alt }: { spec: DiagramSpec; alt: string }) {
  switch (spec.kind) {
    case "ttt":
      return <Ttt d={spec} alt={alt} />;
    case "chess":
      return <Chess d={spec} alt={alt} />;
    case "solitaire":
      return <Solitaire d={spec} alt={alt} />;
    case "mines":
      return <Mines d={spec} alt={alt} />;
    case "sudoku":
      return <Sudoku d={spec} alt={alt} />;
    case "connect4":
      return <Connect4 d={spec} alt={alt} />;
  }
}
