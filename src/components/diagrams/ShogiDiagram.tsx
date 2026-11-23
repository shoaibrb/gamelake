import type { ShogiDiagram } from "@/content/articles/types";
import { Svg } from "./Diagram";

/* A piece of a shogi board in the game's kaya-and-ink look: wood squares with ink lines, pentagon pieces (gote upside down),
   promoted kanji in red, green squares where a piece can go, amber marks, and pieces in hand on a stand underneath. */
const GLYPH: Record<string, string> = {
  P: "歩",
  L: "香",
  N: "桂",
  S: "銀",
  G: "金",
  B: "角",
  R: "飛",
  K: "玉",
  "+P": "と",
  "+L": "杏",
  "+N": "圭",
  "+S": "全",
  "+B": "馬",
  "+R": "龍",
};
const C = 40;
const PAD = 18;
const PIECE = "M20 1.9 L32.6 8.4 L36.1 38.1 L3.9 38.1 L7.4 8.4Z";
const MINCHO =
  '"Hiragino Mincho ProN", "Yu Mincho", YuMincho, "Noto Serif JP", "Noto Serif CJK JP", serif';

function Piece({
  code,
  x,
  y,
  k = 1,
}: {
  code: string;
  x: number;
  y: number;
  k?: number;
}) {
  const up = code === code.toUpperCase();
  const key = code.toUpperCase();
  const glyph = key === "K" && !up ? "王" : GLYPH[key];
  return (
    <g
      transform={`translate(${x} ${y}) scale(${k})${up ? "" : " rotate(180 20 20)"}`}
    >
      <path
        d={PIECE}
        fill="#7a4d1e"
        opacity={0.3}
        transform="translate(0 1.6)"
      />
      <path d={PIECE} fill="#f0cf8e" stroke="#8a5a28" strokeWidth={1} />
      <text
        x={20}
        y={28.5}
        textAnchor="middle"
        fontSize={17}
        fontWeight={700}
        fontFamily={MINCHO}
        fill={key.startsWith("+") ? "#b8302e" : "#2a1a0e"}
      >
        {glyph}
      </text>
    </g>
  );
}

export function ShogiBoard({ d, alt }: { d: ShogiDiagram; alt: string }) {
  const grid = d.rows.map((r) => r.trim().split(/\s+/));
  const rows = grid.length;
  const cols = Math.max(...grid.map((r) => r.length), 1);
  const files =
    d.files ?? (cols === 9 ? [9, 8, 7, 6, 5, 4, 3, 2, 1] : undefined);
  const top = files?.length ? 16 : 0;
  const handH = d.hand?.length ? 52 : 0;
  const w = PAD * 2 + cols * C;
  const h = PAD * 2 + top + rows * C + handH;
  const ox = PAD;
  const oy = PAD + top;
  return (
    <Svg alt={alt} viewBox={`0 0 ${w} ${h}`} maxWidth={Math.min(520, w * 1.3)}>
      <rect width={w} height={h} rx={10} fill="#efe6d4" />
      <rect
        x={ox - 6}
        y={oy - 6}
        width={cols * C + 12}
        height={rows * C + 12}
        rx={4}
        fill="#d9a65a"
      />
      <rect x={ox} y={oy} width={cols * C} height={rows * C} fill="#e9bd73" />
      {(d.move ?? []).map(([r, c]) => (
        <rect
          key={`m${r}-${c}`}
          x={ox + c * C}
          y={oy + r * C}
          width={C}
          height={C}
          fill="rgba(80,180,120,.35)"
        />
      ))}
      {(d.mark ?? []).map(([r, c]) => (
        <rect
          key={`k${r}-${c}`}
          x={ox + c * C}
          y={oy + r * C}
          width={C}
          height={C}
          fill="rgba(240,170,60,.4)"
        />
      ))}
      <g stroke="#6b4416" strokeWidth={1}>
        <rect
          x={ox}
          y={oy}
          width={cols * C}
          height={rows * C}
          fill="none"
          strokeWidth={1.6}
        />
        {Array.from({ length: cols - 1 }, (_, k) => (
          <line
            key={`v${k}`}
            x1={ox + (k + 1) * C}
            y1={oy}
            x2={ox + (k + 1) * C}
            y2={oy + rows * C}
          />
        ))}
        {Array.from({ length: rows - 1 }, (_, k) => (
          <line
            key={`h${k}`}
            x1={ox}
            y1={oy + (k + 1) * C}
            x2={ox + cols * C}
            y2={oy + (k + 1) * C}
          />
        ))}
      </g>
      {files?.map((f, c) => (
        <text
          key={`f${c}`}
          x={ox + c * C + C / 2}
          y={PAD + 4}
          textAnchor="middle"
          fontSize={11}
          fontWeight={700}
          fill="#6b4416"
        >
          {f}
        </text>
      ))}
      {grid.map((row, r) =>
        row.map((code, c) =>
          code === "." ? null : (
            <Piece
              key={`${r}-${c}`}
              code={code}
              x={ox + c * C}
              y={oy + r * C}
            />
          ),
        ),
      )}
      {d.hand?.length ? (
        <g>
          <rect
            x={ox}
            y={oy + rows * C + 12}
            width={Math.max(120, d.hand.length * 40 + 16)}
            height={42}
            rx={6}
            fill="#d9a960"
            stroke="#8a5a28"
          />
          {d.hand.map((code, i) => (
            <Piece
              key={`h${i}`}
              code={code}
              x={ox + 8 + i * 40}
              y={oy + rows * C + 13}
              k={0.95}
            />
          ))}
        </g>
      ) : null}
    </Svg>
  );
}
