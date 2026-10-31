import type {
  BlocksDiagram,
  BubbleDiagram,
  CheckersDiagram,
  ChessDiagram,
  Connect4Diagram,
  DiagramSpec,
  JigsawDiagram,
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

/* ---------------- Checkers ---------------- */

const sqOf = (k: string) => k.split(",").map(Number) as [number, number];

function CheckersPiece({ cx, cy, ch }: { cx: number; cy: number; ch: string }) {
  const green = ch === "g" || ch === "G";
  const king = ch === "G" || ch === "W";
  const rim = green ? "#2f8a3a" : "#3d210c";
  return (
    <g>
      <circle cx={cx} cy={cy + 2.5} r={16} fill={C.ink} opacity={0.35} />
      <circle
        cx={cx}
        cy={cy}
        r={16}
        fill={green ? "#6cc24a" : "#6e3f1d"}
        stroke={rim}
        strokeWidth={2.5}
      />
      <circle
        cx={cx}
        cy={cy}
        r={10.5}
        fill="none"
        stroke={rim}
        strokeOpacity={0.55}
        strokeWidth={1.8}
      />
      {king && (
        <path
          d={`M${cx - 9} ${cy + 5} L${cx - 10} ${cy - 5} L${cx - 4.5} ${cy - 0.5} L${cx} ${cy - 8} L${cx + 4.5} ${cy - 0.5} L${cx + 10} ${cy - 5} L${cx + 9} ${cy + 5} Z`}
          fill="#ffc93c"
          stroke={C.ink}
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
      )}
    </g>
  );
}

function Checkers({ d, alt }: { d: CheckersDiagram; alt: string }) {
  const S = 42;
  const m = 8;
  const top = d.sides ? 26 : m;
  const w = m * 2 + 8 * S;
  const h = top + 8 * S + (d.sides ? 26 : m);
  const ctr = (k: string) => {
    const [r, c] = sqOf(k);
    return { x: m + c * S + S / 2, y: top + r * S + S / 2 };
  };
  return (
    <Svg alt={alt} viewBox={`0 0 ${w} ${h}`} maxWidth={420}>
      <rect
        x={m - 5}
        y={top - 5}
        width={8 * S + 10}
        height={8 * S + 10}
        rx={8}
        fill="#6b4220"
      />
      {Array.from({ length: 64 }, (_, i) => {
        const r = Math.floor(i / 8);
        const c = i % 8;
        return (
          <rect
            key={i}
            x={m + c * S}
            y={top + r * S}
            width={S}
            height={S}
            fill={(r + c) % 2 ? "#17707f" : "#d2a46b"}
          />
        );
      })}
      {(d.highlight ?? []).map((k) => {
        const [r, c] = sqOf(k);
        return (
          <rect
            key={k}
            x={m + c * S + 2}
            y={top + r * S + 2}
            width={S - 4}
            height={S - 4}
            fill="none"
            stroke={C.lime}
            strokeWidth={4}
          />
        );
      })}
      {d.rows.map((row, r) =>
        row
          .split("")
          .map((ch, c) =>
            ch === "." ? null : (
              <CheckersPiece
                key={`${r},${c}`}
                cx={m + c * S + S / 2}
                cy={top + r * S + S / 2}
                ch={ch}
              />
            ),
          ),
      )}
      {(d.must ?? []).map((k) => {
        const p = ctr(k);
        return (
          <circle
            key={k}
            cx={p.x}
            cy={p.y}
            r={19.5}
            fill="none"
            stroke="#ff8a3c"
            strokeWidth={3}
            strokeDasharray="5 4"
          />
        );
      })}
      {(d.captures ?? []).map((k) => {
        const p = ctr(k);
        return (
          <circle
            key={k}
            cx={p.x}
            cy={p.y}
            r={19}
            fill="none"
            stroke={C.orange}
            strokeWidth={4}
          />
        );
      })}
      {(d.dots ?? []).map((k) => {
        const p = ctr(k);
        return (
          <circle
            key={k}
            cx={p.x}
            cy={p.y}
            r={7}
            fill={C.lime}
            stroke={C.ink}
            strokeWidth={1.5}
          />
        );
      })}
      {(d.crosses ?? []).map((k) => {
        const p = ctr(k);
        return (
          <g key={k} stroke={C.orange} strokeWidth={5} strokeLinecap="round">
            <line x1={p.x - 9} y1={p.y - 9} x2={p.x + 9} y2={p.y + 9} />
            <line x1={p.x + 9} y1={p.y - 9} x2={p.x - 9} y2={p.y + 9} />
          </g>
        );
      })}
      {(d.paths ?? []).map((path) =>
        path.slice(1).map((k, i) => {
          const a = ctr(path[i]);
          const b = ctr(k);
          const len = Math.hypot(b.x - a.x, b.y - a.y);
          const s0 = 8 / len;
          const s1 = (len - 6) / len;
          return (
            <Arrow
              key={path.join("-") + i}
              x1={a.x + (b.x - a.x) * s0}
              y1={a.y + (b.y - a.y) * s0}
              x2={a.x + (b.x - a.x) * s1}
              y2={a.y + (b.y - a.y) * s1}
              color={C.lime}
              width={4.5}
            />
          );
        }),
      )}
      {d.sides && (
        <g fontSize={13} fontWeight={800} textAnchor="middle">
          <text x={w / 2} y={16} fill={C.muted}>
            Wood (Hop) moves down the board
          </text>
          <text x={w / 2} y={h - 7} fill={C.padLight}>
            Green (you) moves up and goes first
          </text>
        </g>
      )}
    </Svg>
  );
}

/* ---------------- Bubble Shooter ---------------- */

const BUBBLE = [
  { fill: "#FF7AA8", dark: "#C2275F" },
  { fill: "#FFC93C", dark: "#C98A00" },
  { fill: "#86D94A", dark: "#3E8A17" },
  { fill: "#3D8BFF", dark: "#1546A8" },
  { fill: "#A673FF", dark: "#5A2DB0" },
  { fill: "#FF6B2C", dark: "#B23A06" },
];

function BubbleBall({
  x,
  y,
  r,
  ch,
}: {
  x: number;
  y: number;
  r: number;
  ch: string;
}) {
  const col = BUBBLE["abcdef".indexOf(ch)] ?? BUBBLE[0];
  return (
    <g>
      <circle
        cx={x}
        cy={y}
        r={r * 0.93}
        fill={col.fill}
        stroke={col.dark}
        strokeWidth={r * 0.12}
      />
      <ellipse
        cx={x - r * 0.3}
        cy={y - r * 0.35}
        rx={r * 0.3}
        ry={r * 0.18}
        fill="#ffffff"
        opacity={0.55}
      />
    </g>
  );
}

function Bubble({ d, alt }: { d: BubbleDiagram; alt: string }) {
  const U = 15; // px per bubble radius
  const depth = d.depth ?? 11;
  const RH = Math.sqrt(3);
  const lineY = 1 + (depth - 1) * RH + 1;
  const H = lineY + 4.6;
  const launch = { x: 9, y: H - 2.3 };
  const cell = (k: string) => {
    const [r, c] = sqOf(k);
    return { x: 1 + 2 * c + (r % 2 ? 1 : 0), y: 1 + r * RH };
  };
  const px = (v: number) => v * U;
  let aim: { x: number; y: number }[] = [];
  if (d.target) {
    const t = cell(d.target);
    if (d.bounce) {
      const wall = d.bounce === "left" ? 1 : 17;
      const mx = 2 * wall - t.x;
      const k = (launch.x - wall) / (launch.x - mx);
      aim = [launch, { x: wall, y: launch.y + k * (t.y - launch.y) }, t];
    } else aim = [launch, t];
  }
  return (
    <Svg alt={alt} viewBox={`0 0 ${px(18)} ${px(H)}`} maxWidth={300}>
      <rect width={px(18)} height={px(H)} rx={14} fill={C.water} />
      <rect width={px(18)} height={5} fill="#6b4a22" />
      <line
        x1={0}
        y1={px(lineY)}
        x2={px(18)}
        y2={px(lineY)}
        stroke={C.orange}
        strokeWidth={2.5}
        strokeDasharray="8 6"
        opacity={0.8}
      />
      {d.rows.map((row, r) =>
        row.split("").map((ch, c) => {
          if (ch === ".") return null;
          const p = cell(`${r},${c}`);
          return (
            <BubbleBall
              key={`${r},${c}`}
              x={px(p.x)}
              y={px(p.y)}
              r={U}
              ch={ch}
            />
          );
        }),
      )}
      {aim.length > 1 && (
        <polyline
          points={aim.map((p) => `${px(p.x)},${px(p.y)}`).join(" ")}
          fill="none"
          stroke={C.text}
          strokeWidth={3}
          strokeDasharray="2 7"
          strokeLinecap="round"
        />
      )}
      {d.target && (
        <BubbleBall
          x={px(cell(d.target).x)}
          y={px(cell(d.target).y)}
          r={U}
          ch={d.shooter}
        />
      )}
      {d.target && (
        <circle
          cx={px(cell(d.target).x)}
          cy={px(cell(d.target).y)}
          r={U * 1.05}
          fill="none"
          stroke={C.text}
          strokeWidth={2.5}
          strokeDasharray="4 4"
        />
      )}
      {(d.pop ?? []).map((k) => {
        const p = cell(k);
        return (
          <circle
            key={k}
            cx={px(p.x)}
            cy={px(p.y)}
            r={U * 1.02}
            fill="none"
            stroke={C.lime}
            strokeWidth={3.5}
          />
        );
      })}
      {(d.fall ?? []).map((k) => {
        const p = cell(k);
        return (
          <circle
            key={k}
            cx={px(p.x)}
            cy={px(p.y)}
            r={U * 1.02}
            fill="none"
            stroke={C.orange}
            strokeWidth={3}
            strokeDasharray="5 4"
          />
        );
      })}
      <ellipse
        cx={px(launch.x)}
        cy={px(launch.y + 1.1)}
        rx={px(2.2)}
        ry={px(0.7)}
        fill="#3f8c1e"
      />
      <BubbleBall x={px(launch.x)} y={px(launch.y)} r={U} ch={d.shooter} />
      {d.next && (
        <BubbleBall
          x={px(launch.x + 3.9)}
          y={px(launch.y + 0.7)}
          r={U * 0.7}
          ch={d.next}
        />
      )}
    </Svg>
  );
}

/* ---------------- Block Puzzle ---------------- */

const BLOCK = [
  "#9bd43a",
  "#1fc2b1",
  "#ff8a3d",
  "#ffc93c",
  "#ff7aa8",
  "#8c7bff",
];

function Block({
  x,
  y,
  s,
  fill,
}: {
  x: number;
  y: number;
  s: number;
  fill: string;
}) {
  return (
    <g>
      <rect
        x={x + 1.5}
        y={y + 1.5}
        width={s - 3}
        height={s - 3}
        rx={s * 0.16}
        fill={fill}
        stroke={C.ink}
        strokeOpacity={0.3}
        strokeWidth={1.5}
      />
      <rect
        x={x + s * 0.22}
        y={y + s * 0.18}
        width={s * 0.4}
        height={s * 0.12}
        rx={s * 0.06}
        fill="#ffffff"
        opacity={0.35}
      />
    </g>
  );
}

function Blocks({ d, alt }: { d: BlocksDiagram; alt: string }) {
  const S = 34;
  const m = 8;
  const board = 9 * S;
  const tray = d.tray ?? [];
  const TS = 16;
  const trayH = tray.length
    ? Math.max(...tray.map((p) => p.length)) * TS + 24
    : 0;
  const w = board + m * 2;
  const h = board + m * 2 + trayH;
  return (
    <Svg alt={alt} viewBox={`0 0 ${w} ${h}`} maxWidth={360}>
      <rect
        x={m - 5}
        y={m - 5}
        width={board + 10}
        height={board + 10}
        rx={10}
        fill={C.deep}
      />
      {d.rows.map((row, r) =>
        row.split("").map((ch, c) => {
          const x = m + c * S;
          const y = m + r * S;
          const k = `${r},${c}`;
          if (ch === "." || ch === "h" || ch === "o")
            return (
              <g key={k}>
                <rect
                  x={x + 1.5}
                  y={y + 1.5}
                  width={S - 3}
                  height={S - 3}
                  rx={5}
                  fill={ch === "o" ? "#2a8f99" : C.ink}
                  opacity={ch === "o" ? 0.75 : 0.55}
                />
                {ch === "h" && (
                  <rect
                    x={x + 3.5}
                    y={y + 3.5}
                    width={S - 7}
                    height={S - 7}
                    rx={5}
                    fill="none"
                    stroke={C.orange}
                    strokeWidth={3.5}
                  />
                )}
              </g>
            );
          const n = Number(ch);
          const fill =
            ch === "p"
              ? C.lime
              : ch === "c"
                ? C.cream
                : BLOCK[(n >= 1 && n <= 6 ? n : 2) - 1];
          return (
            <g key={k}>
              <Block x={x} y={y} s={S} fill={fill} />
              {ch === "p" && (
                <rect
                  x={x + 4}
                  y={y + 4}
                  width={S - 8}
                  height={S - 8}
                  rx={4}
                  fill="none"
                  stroke={C.ink}
                  strokeWidth={2.5}
                  strokeDasharray="4 3"
                />
              )}
            </g>
          );
        }),
      )}
      {[3, 6].map((i) => (
        <g key={i} stroke={C.water} strokeWidth={3}>
          <line x1={m + i * S} y1={m} x2={m + i * S} y2={m + board} />
          <line x1={m} y1={m + i * S} x2={m + board} y2={m + i * S} />
        </g>
      ))}
      {tray.map((piece, k) => {
        const cx = m + (board / tray.length) * (k + 0.5);
        const pw = Math.max(...piece.map((r) => r.length)) * TS;
        const x0 = cx - pw / 2;
        const y0 = m * 2 + board + 14;
        return (
          <g key={k}>
            {piece.map((row, r) =>
              row
                .split("")
                .map((ch, c) =>
                  ch === "#" ? (
                    <Block
                      key={`${r},${c}`}
                      x={x0 + c * TS}
                      y={y0 + r * TS}
                      s={TS}
                      fill={BLOCK[(k * 2 + 2) % 6]}
                    />
                  ) : null,
                ),
            )}
          </g>
        );
      })}
    </Svg>
  );
}

/* ---------------- Jigsaw ---------------- */

/** One side of a piece from (x1,y1) to (x2,y2), with a tab (v > 0) or blank (v < 0) in the middle. */
function jigSide(x1: number, y1: number, x2: number, y2: number, v: number) {
  if (v === 0) return `L${x2} ${y2}`;
  const tx = x2 - x1;
  const ty = y2 - y1;
  const len = Math.hypot(tx, ty);
  // outward normal for a clockwise outline (y pointing down)
  const nx = ty / len;
  const ny = -tx / len;
  const P = (u: number, hh: number) =>
    `${(x1 + tx * u + nx * hh * len * v).toFixed(1)} ${(y1 + ty * u + ny * hh * len * v).toFixed(1)}`;
  return [
    `L${P(0.36, 0)}`,
    `C${P(0.4, 0.05)} ${P(0.3, 0.24)} ${P(0.5, 0.25)}`,
    `C${P(0.7, 0.24)} ${P(0.6, 0.05)} ${P(0.64, 0)}`,
    `L${x2} ${y2}`,
  ].join(" ");
}

/** Clockwise outline of a square piece; t, r, b, l = 1 tab, -1 blank, 0 straight side. */
function jigPath(x: number, y: number, s: number, [t, r, b, l]: number[]) {
  return [
    `M${x} ${y}`,
    jigSide(x, y, x + s, y, t),
    jigSide(x + s, y, x + s, y + s, r),
    jigSide(x + s, y + s, x, y + s, b),
    jigSide(x, y + s, x, y, l),
    "Z",
  ].join(" ");
}

/** Sky at the top, water in the middle, grass at the bottom. */
function jigColour(row: number, rows: number) {
  const f = row / Math.max(1, rows - 1);
  if (f < 0.34) return row % 2 ? "#8fd0ea" : "#a8dcef";
  if (f < 0.7) return row % 2 ? "#1f9fb0" : "#28b3c0";
  return row % 2 ? "#5f8f1e" : "#6f9e24";
}

function Jigsaw({ d, alt }: { d: JigsawDiagram; alt: string }) {
  if (d.layout === "kinds") {
    const s = 66;
    const gap = 130;
    const items = [
      {
        label: "Corner",
        sub: "2 straight sides",
        sides: [0, 1, -1, 0],
        fill: "#a8dcef",
      },
      {
        label: "Edge",
        sub: "1 straight side",
        sides: [0, -1, 1, 1],
        fill: "#28b3c0",
      },
      {
        label: "Middle",
        sub: "no straight side",
        sides: [1, -1, 1, -1],
        fill: "#6f9e24",
      },
    ];
    const w = gap * 3;
    const h = 176;
    return (
      <Svg alt={alt} viewBox={`0 0 ${w} ${h}`} maxWidth={420}>
        <rect width={w} height={h} rx={16} fill={C.water} />
        {items.map((it, i) => {
          const x = gap * i + (gap - s) / 2;
          const y = 34;
          const [t, r, b, l] = it.sides;
          const straight: [number, number, number, number][] = [];
          if (t === 0) straight.push([x, y, x + s, y]);
          if (r === 0) straight.push([x + s, y, x + s, y + s]);
          if (b === 0) straight.push([x, y + s, x + s, y + s]);
          if (l === 0) straight.push([x, y, x, y + s]);
          return (
            <g key={it.label}>
              <path
                d={jigPath(x, y, s, it.sides)}
                fill={it.fill}
                stroke={C.ink}
                strokeWidth={2.5}
                strokeLinejoin="round"
              />
              {straight.map(([x1, y1, x2, y2], k) => (
                <line
                  key={k}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={C.lime}
                  strokeWidth={5}
                  strokeLinecap="round"
                />
              ))}
              <text
                x={gap * i + gap / 2}
                y={y + s + 40}
                textAnchor="middle"
                fontSize={15}
                fontWeight={800}
                fill={C.text}
              >
                {it.label}
              </text>
              <text
                x={gap * i + gap / 2}
                y={y + s + 58}
                textAnchor="middle"
                fontSize={12}
                fontWeight={600}
                fill={C.muted}
              >
                {it.sub}
              </text>
            </g>
          );
        })}
      </Svg>
    );
  }
  const cols = d.cols ?? 6;
  const rows = d.rows ?? 4;
  const s = 52;
  const m = 18;
  const w = cols * s + m * 2;
  const h = rows * s + m * 2;
  // A fixed cut, so the picture is the same on every render.
  const hEdge = (r: number, c: number) => ((r * 3 + c * 5) % 4 < 2 ? 1 : -1); // edge above row r
  const vEdge = (r: number, c: number) => ((r * 5 + c * 3) % 4 < 2 ? 1 : -1); // edge left of column c
  const onFrame = (r: number, c: number) =>
    r === 0 || c === 0 || r === rows - 1 || c === cols - 1;
  const pieces = Array.from({ length: cols * rows }, (_, i) => {
    const r = Math.floor(i / cols);
    const c = i % cols;
    const sides = [
      r === 0 ? 0 : -hEdge(r, c),
      c === cols - 1 ? 0 : vEdge(r, c + 1),
      r === rows - 1 ? 0 : hEdge(r + 1, c),
      c === 0 ? 0 : -vEdge(r, c),
    ];
    const placed =
      d.placed === "frame" ? onFrame(r, c) : (d.placed ?? []).includes(i);
    return { i, r, c, placed, d: jigPath(m + c * s, m + r * s, s, sides) };
  });
  return (
    <Svg alt={alt} viewBox={`0 0 ${w} ${h}`} maxWidth={420}>
      <rect width={w} height={h} rx={16} fill={C.water} />
      <rect
        x={m}
        y={m}
        width={cols * s}
        height={rows * s}
        fill={C.ink}
        opacity={0.6}
      />
      {pieces
        .filter((p) => !p.placed)
        .map((p) => (
          <path
            key={p.i}
            d={p.d}
            fill="none"
            stroke={C.deep}
            strokeWidth={1.4}
            strokeDasharray="3 4"
          />
        ))}
      {pieces
        .filter((p) => p.placed)
        .map((p) => (
          <path
            key={p.i}
            d={p.d}
            fill={jigColour(p.r, rows)}
            stroke={C.ink}
            strokeOpacity={0.55}
            strokeWidth={1.6}
            strokeLinejoin="round"
          />
        ))}
      {(d.highlight ?? []).map((i) => (
        <path
          key={i}
          d={pieces[i].d}
          fill={jigColour(pieces[i].r, rows)}
          fillOpacity={0.4}
          stroke={C.lime}
          strokeWidth={3.5}
          strokeLinejoin="round"
        />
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
    case "checkers":
      return <Checkers d={spec} alt={alt} />;
    case "bubble":
      return <Bubble d={spec} alt={alt} />;
    case "blocks":
      return <Blocks d={spec} alt={alt} />;
    case "jigsaw":
      return <Jigsaw d={spec} alt={alt} />;
  }
}
