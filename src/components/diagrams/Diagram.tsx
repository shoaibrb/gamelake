import type {
  BlocksDiagram,
  BubbleDiagram,
  CheckersDiagram,
  ChessDiagram,
  Connect4Diagram,
  DiagramSpec,
  DominoesDiagram,
  JigsawDiagram,
  MinesDiagram,
  SolitaireDiagram,
  SudokuDiagram,
  TttDiagram,
  TrainsDiagram,
  LudoDiagram,
  NonogramDiagram,
  ReversiDiagram,
  WaterSortDiagram,
  WordGuessDiagram,
} from "@/content/articles/types";
import { Board as LudoBoard, TokenArt as LudoToken } from "@/games/ludo/Board";
import {
  START as LUDO_START,
  STARS as LUDO_STARS,
  loopCell as ludoLoopCell,
  tokenXY as ludoTokenXY,
} from "@/games/ludo/engine";
import { score as wgScore } from "@/games/wordguess/engine";
import type { Locale } from "@/lib/i18n";
import { diagramStrings, type DiagramStrings } from "./strings";
import { Crossword, G2048, SeaBattle, Snake, WordSearch } from "./GridDiagrams";
import { SpaceRocks } from "./SpaceRocksDiagram";
import { LakeGolf } from "./LakeGolfDiagram";
import { MapQuiz } from "./MapQuizDiagram";
import { BrickBreaker } from "./BrickDiagram";
import { Pinball } from "./PinballDiagram";
import { WhackAMole } from "./WhackDiagram";
import { AirHockey } from "./AirHockeyDiagram";
import { DinoRun } from "./DinoRunDiagram";
import { PingPong } from "./PingPongDiagram";
import { TableTennis } from "./TableTennisDiagram";
import { Drift } from "./DriftDiagram";
import { Rooftop } from "./RooftopDiagram";
import { Ruckus } from "./RuckusDiagram";
import { Mancala } from "./MancalaDiagram";
import { Gomoku } from "./GomokuDiagram";
import { Hanafuda } from "./HanafudaDiagram";
import { DaifugoCards } from "./DaifugoDiagram";
import { TarotCards } from "./TarotDiagram";
import { ShogiBoard } from "./ShogiDiagram";
import { GoBoard } from "./GoDiagram";
import { FruitMerge, StarBattle, Tangram, WordHive } from "./PuzzleDiagrams";
import { Pool } from "./PoolDiagram";
import { Penalty } from "./PenaltyDiagram";
import { DotsBoxes } from "./DotsBoxesDiagram";
import { Memory } from "./MemoryDiagram";
import { Crossing } from "./CrossingDiagram";
import { Hearts } from "./HeartsDiagram";
import { Briscola } from "./BriscolaDiagram";
import { Duet, Seesaw, TwoTruths, Escape } from "./CoupleDiagrams";
import { Dash, Huddle } from "./CoopDiagrams";
import { Goo } from "./GooDiagram";
import { Hardest } from "./HardestDiagram";
import { Kites } from "./KiteDiagram";
import { Fireflies } from "./FireflyDiagram";
import { Shadows } from "./ShadowDiagram";
import { Dominoes as DominoRushPic } from "./DominoDiagram";
import { SpotDiff } from "./SpotDiffDiagram";
import { Hidden } from "./HiddenDiagram";
import { Flags } from "./FlagsDiagram";
import { Backgammon, Dice, Groups, Letters, Okey, Pyramid, Star } from "./WordCardDiagrams";
import type {
  CardsDiagram,
  ThisOrThatDiagram,
  MahjongDiagram,
  SeaGridDiagram,
} from "@/content/articles/types";
import { BoatArt } from "@/games/battleship/BoatArt";
import { FLEET as BS_FLEET } from "@/games/battleship/engine";
import {
  freeMask as mjFreeMask,
  type Slot as MjSlot,
} from "@/games/mahjong/engine";
import { TileFace } from "@/games/mahjong/Tile";

/*
 * Guide diagrams, drawn as inline SVG in the lake style: deep teal water,
 * lily-pad greens, lime and orange accents and cream pieces. Each one is an
 * image with a text alternative (role="img" + aria-label) and is labelled by
 * the caption in ArticleView.
 *
 * Text drawn inside a diagram comes from the spec (article data) or, for fixed
 * words, from ./strings.ts in the page's language. Never hard-code English here.
 */

export const C = {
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

export function Svg({ alt, viewBox, maxWidth, children }: SvgProps) {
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
export function Arrow({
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

/* ---------------- Tic-tac-toe (the chalkboard: white X, yellow O) ---------------- */

function Ttt({ d, alt }: { d: TttDiagram; alt: string }) {
  const S = 96;
  const pad = 12;
  const size = S * 3 + pad * 2;
  return (
    <Svg alt={alt} viewBox={`0 0 ${size} ${size}`} maxWidth={300}>
      <rect width={size} height={size} rx={18} fill="#8a5f36" />
      <rect x={6} y={6} width={size - 12} height={size - 12} rx={12} fill="#2f4a3b" />
      {[1, 2].map((i) => (
        <g key={i} stroke="#f3f0e6" strokeOpacity={0.9} strokeWidth={6} strokeLinecap="round">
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
        // green = holds, orange = loses (the guides name these two colours)
        const ring = d.highlight?.includes(i)
          ? "#a6e36b"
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
              <g stroke="#fbfaf4" strokeWidth={10} strokeLinecap="round">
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
                stroke="#f6d36b"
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

function Solitaire({
  d,
  alt,
  t,
}: {
  d: SolitaireDiagram;
  alt: string;
  t: DiagramStrings["solitaire"];
}) {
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
          {t.stock}
        </text>
        <text
          x={col(1) + 6}
          y={22}
          fontSize={10}
          fontWeight={700}
          fill={C.muted}
        >
          {t.waste}
        </text>
        <text x={col(3)} y={22} fontSize={10} fontWeight={700} fill={C.muted}>
          {t.foundations}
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
          {t.tableau}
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
          {t.buildDown}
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
        {t.empty}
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
        {t.kingOnly}
      </text>
    </Svg>
  );
}

/* ---------------- Minesweeper ---------------- */

/** Minesweeper's number colours, as in the game (arcade.module.css). */
const MINE_NUM: Record<string, string> = { "1": "#1747b5", "2": "#17661f", "3": "#b3201e", "4": "#4a1a8f", "5": "#8a2a00", "6": "#0b6670", "7": "#111111", "8": "#444444" };

function Mines({ d, alt }: { d: MinesDiagram; alt: string }) {
  const S = 34;
  const cols = Math.max(...d.rows.map((r) => r.length));
  const w = cols * S + 8;
  const h = d.rows.length * S + 8;
  // the game's "Arcade Classic" look: raised grey squares in a slate frame, opened squares flat, red flags
  return (
    <Svg alt={alt} viewBox={`0 0 ${w} ${h}`} maxWidth={Math.min(400, w * 1.3)}>
      <rect width={w} height={h} rx={10} fill="#1c2431" />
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
                <rect x={x} y={y} width={S} height={S} fill="#c4cdd8" stroke="#a2aebd" strokeWidth={1} />
              ) : (
                <g>
                  <rect x={x} y={y} width={S} height={S} fill="#dde3ea" />
                  <path d={`M${x} ${y + S} V${y} H${x + S}`} fill="none" stroke="#ffffff" strokeWidth={3} />
                  <path d={`M${x + S} ${y} V${y + S} H${x}`} fill="none" stroke="#8794a6" strokeWidth={3} />
                  <circle cx={cx} cy={cy} r={1.6} fill="#6e7c91" />
                </g>
              )}
              {/[1-8]/.test(ch) && (
                <text
                  x={cx}
                  y={cy + 7}
                  textAnchor="middle"
                  fontSize={20}
                  fontWeight={800}
                  fill={MINE_NUM[ch]}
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
                    stroke="#2a2f38"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                  />
                  <path
                    d={`M${cx - 4} ${cy - 10} L${cx + 9} ${cy - 5} L${cx - 4} ${cy}`}
                    fill="#e0352b"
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
                    stroke="#2a2a30"
                    strokeWidth={2}
                  />
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
                    <line
                      key={a}
                      x1={cx + Math.cos((a * Math.PI) / 180) * 10}
                      y1={cy + Math.sin((a * Math.PI) / 180) * 10}
                      x2={cx + Math.cos((a * Math.PI) / 180) * 14}
                      y2={cy + Math.sin((a * Math.PI) / 180) * 14}
                      stroke="#2a2a30"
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
                  stroke="#2e8b3e"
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
                  stroke="#f2c94c"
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
        ? "rgba(242,201,76,0.45)"
        : d.shade?.includes(k)
          ? "rgba(31,43,69,0.08)"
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
              fontWeight={600}
              fontFamily="Fraunces, Georgia, serif"
              fill="#1f2b45"
            >
              {v}
            </text>
          )}
          {d.answer?.[k] && (
            <text
              x={x + S / 2}
              y={y + S / 2 + 8}
              textAnchor="middle"
              fontSize={26}
              fontWeight={700}
              fontFamily="Caveat, 'Patrick Hand', cursive"
              fill="#2a5bd7"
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
                  fill={struck ? C.orange : "#7a7466"}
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
        stroke={thick ? "#3a2a1c" : "#cbbf9f"}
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
        stroke={thick ? "#3a2a1c" : "#cbbf9f"}
        strokeWidth={thick ? 2.5 : 1}
      />,
    );
  }
  return (
    <Svg alt={alt} viewBox={`0 0 ${w} ${h}`} maxWidth={Math.min(420, w * 1.1)}>
      {/* the game's "Puzzle Book" look: a printed grid on cream paper, your numbers in blue ink */}
      <rect width={w} height={h} rx={3} fill="#fbf6ea" />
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
  // the game's "Bright Drop" look: a blue moulded board, red discs (you), yellow discs (Hops), gold marks
  const S = 44;
  const left = 8;
  const right = d.rowNumbers ? 26 : 8;
  const topPad = d.arrows?.length ? 34 : 8;
  const w = left + 7 * S + right;
  const h = topPad + 6 * S + 10;
  const GOLD = "#ffc533";
  const DISC = { G: ["#e2392b", "#7a1209"], O: ["#f4b526", "#8a5604"] } as const;
  return (
    <Svg alt={alt} viewBox={`0 0 ${w} ${h}`} maxWidth={400}>
      <defs>
        <linearGradient id="c4dBoard" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4f86f0" />
          <stop offset="0.12" stopColor="#2f62d0" />
          <stop offset="1" stopColor="#17378a" />
        </linearGradient>
        <linearGradient id="c4dRim" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0c1f55" />
          <stop offset="0.55" stopColor="#1b3f9a" />
          <stop offset="1" stopColor="#8fb4ff" />
        </linearGradient>
      </defs>
      <rect x={left - 4} y={topPad - 4} width={7 * S + 8} height={6 * S + 8} rx={14} fill="url(#c4dBoard)" />
      {(d.arrows ?? []).map((col) => {
        const x = left + col * S + S / 2;
        return <polygon key={col} points={`${x - 10},${6} ${x + 10},${6} ${x},${24}`} fill={GOLD} />;
      })}
      {d.rows.map((row, r) =>
        row.split("").map((ch, c) => {
          const cx = left + c * S + S / 2;
          const cy = topPad + r * S + S / 2;
          const k = `${r},${c}`;
          const disc = ch === "G" || ch === "O" ? DISC[ch] : null;
          const warn = ch === "g" ? "#ff6a5a" : GOLD;
          return (
            <g key={k}>
              <circle cx={cx} cy={cy} r={17} fill="#0a1634" />
              {disc && (
                <g>
                  <circle cx={cx} cy={cy + 1.5} r={16} fill={disc[1]} />
                  <circle cx={cx} cy={cy} r={16} fill={disc[0]} />
                  <circle cx={cx} cy={cy} r={12} fill="none" stroke={disc[1]} strokeOpacity={0.4} strokeWidth={1.5} />
                  <circle cx={cx} cy={cy} r={8} fill="none" stroke={disc[1]} strokeOpacity={0.3} strokeWidth={1.5} />
                  <path d={`M${cx - 13} ${cy - 2} A13 13 0 0 1 ${cx + 2} ${cy - 13}`} fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={2} strokeLinecap="round" />
                </g>
              )}
              <circle cx={cx} cy={cy} r={17.5} fill="none" stroke="url(#c4dRim)" strokeWidth={2.5} />
              {(ch === "g" || ch === "o") && (
                <g>
                  <circle cx={cx} cy={cy} r={13} fill="none" stroke={warn} strokeWidth={3} strokeDasharray="5 4" />
                  <text x={cx} y={cy + 5} textAnchor="middle" fontSize={14} fontWeight={800} fill={warn}>
                    !
                  </text>
                </g>
              )}
              {d.highlight?.includes(k) && <circle cx={cx} cy={cy} r={20} fill="none" stroke="#fff6d6" strokeWidth={3} />}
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

/** A checker as in the game: ridged teal ("g", you) or ivory ("w", Hops), a gold crown for kings. */
function CheckersPiece({ cx, cy, ch }: { cx: number; cy: number; ch: string }) {
  // "g" is the player's black checker (the letter is older than the colour), "w" Hops' ivory one
  const black = ch === "g" || ch === "G";
  const king = ch === "G" || ch === "W";
  const [face, edge, ridge] = black ? ["#2c2c30", "#050506", "#3c3c42"] : ["#F4EBD6", "#B9A57E", "#D9C9A3"];
  return (
    <g>
      <circle cx={cx + 1} cy={cy + 4} r={16} fill="#1b0f2e" opacity={0.35} />
      <circle cx={cx} cy={cy + 3} r={16} fill={edge} />
      <circle cx={cx} cy={cy} r={16} fill={face} />
      <circle cx={cx} cy={cy} r={11.5} fill="none" stroke={ridge} strokeWidth={1.8} />
      <circle cx={cx} cy={cy} r={7.5} fill="none" stroke={ridge} strokeWidth={1.3} strokeOpacity={0.7} />
      <path
        d={`M${cx - 11} ${cy - 5} A12 12 0 0 1 ${cx - 3} ${cy - 12}`}
        stroke="#fff"
        strokeWidth={2.2}
        strokeLinecap="round"
        fill="none"
        opacity={black ? 0.4 : 0.9}
      />
      {king && (
        <path
          d={`M${cx - 9} ${cy + 5} L${cx - 10} ${cy - 5} L${cx - 4.5} ${cy - 0.5} L${cx} ${cy - 8} L${cx + 4.5} ${cy - 0.5} L${cx + 10} ${cy - 5} L${cx + 9} ${cy + 5} Z`}
          fill="#ffc93c"
          stroke="#8a5300"
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
      )}
    </g>
  );
}

function Checkers({
  d,
  alt,
  t,
}: {
  d: CheckersDiagram;
  alt: string;
  t: DiagramStrings["checkers"];
}) {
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
        fill="#2a1712"
        stroke="#c9a24a"
        strokeWidth={2}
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
            fill={(r + c) % 2 ? "#962a23" : "#f2e4c4"}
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
            {t.top}
          </text>
          <text x={w / 2} y={h - 7} fill={C.text}>
            {t.bottom}
          </text>
        </g>
      )}
    </Svg>
  );
}

/* ---------------- Bubble Shooter ---------------- */

// the game's Soft Midnight colours (light, mid, dark), each with its symbol: glass balls since 21 Nov 2026
const BUBBLE = [
  { l: "#FFB3C2", fill: "#FF5D7A", dark: "#8A1F38", sym: "heart" },
  { l: "#FFE6A3", fill: "#FFC53D", dark: "#8A5A08", sym: "star" },
  { l: "#B5F2CE", fill: "#3FCF7A", dark: "#145C34", sym: "leaf" },
  { l: "#BFD6FF", fill: "#4F8DFF", dark: "#173E8A", sym: "drop" },
  { l: "#DECBFF", fill: "#A96BFF", dark: "#4A2390", sym: "moon" },
  { l: "#FFCFAE", fill: "#FF8A3D", dark: "#8A3A0A", sym: "flower" },
];

function bubbleSymbol(sym: string, x: number, y: number, s: number): string {
  const f = (n: number) => n.toFixed(1);
  if (sym === "heart")
    return `M${f(x)} ${f(y + s * 0.42)} C${f(x - s * 0.9)} ${f(y - s * 0.15)} ${f(x - s * 0.45)} ${f(y - s * 0.75)} ${f(x)} ${f(y - s * 0.28)} C${f(x + s * 0.45)} ${f(y - s * 0.75)} ${f(x + s * 0.9)} ${f(y - s * 0.15)} ${f(x)} ${f(y + s * 0.42)}Z`;
  if (sym === "leaf")
    return `M${f(x - s * 0.5)} ${f(y + s * 0.4)} C${f(x - s * 0.5)} ${f(y - s * 0.3)} ${f(x + s * 0.1)} ${f(y - s * 0.6)} ${f(x + s * 0.55)} ${f(y - s * 0.5)} C${f(x + s * 0.5)} ${f(y + s * 0.1)} ${f(x)} ${f(y + s * 0.5)} ${f(x - s * 0.5)} ${f(y + s * 0.4)}Z`;
  if (sym === "drop")
    return `M${f(x)} ${f(y - s * 0.6)} C${f(x + s * 0.5)} ${f(y - s * 0.05)} ${f(x + s * 0.45)} ${f(y + s * 0.5)} ${f(x)} ${f(y + s * 0.5)} C${f(x - s * 0.45)} ${f(y + s * 0.5)} ${f(x - s * 0.5)} ${f(y - s * 0.05)} ${f(x)} ${f(y - s * 0.6)}Z`;
  if (sym === "moon")
    return `M${f(x + s * 0.15)} ${f(y - s * 0.55)} A${f(s * 0.55)} ${f(s * 0.55)} 0 1 0 ${f(x + s * 0.5)} ${f(y + s * 0.3)} A${f(s * 0.42)} ${f(s * 0.42)} 0 1 1 ${f(x + s * 0.15)} ${f(y - s * 0.55)}Z`;
  if (sym === "star") {
    let d = "";
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const r = i % 2 ? s * 0.24 : s * 0.56;
      d += `${i ? "L" : "M"}${f(x + Math.cos(a) * r)} ${f(y + Math.sin(a) * r)}`;
    }
    return d + "Z";
  }
  let d = "";
  for (let i = 0; i < 5; i++) {
    const a = (i * Math.PI * 2) / 5 - Math.PI / 2;
    const cx = x + Math.cos(a) * s * 0.3;
    const cy = y + Math.sin(a) * s * 0.3;
    const r = s * 0.22;
    d += `M${f(cx - r)} ${f(cy)} a${f(r)} ${f(r)} 0 1 0 ${f(2 * r)} 0 a${f(r)} ${f(r)} 0 1 0 ${f(-2 * r)} 0`;
  }
  return d;
}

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
  const i = Math.max(0, "abcdef".indexOf(ch));
  const col = BUBBLE[i];
  return (
    <g>
      <circle cx={x + r * 0.12} cy={y + r * 0.22} r={r * 1.02} fill="url(#bsShadow)" />
      <circle cx={x} cy={y} r={r * 0.96} fill={`url(#bsBall${i})`} />
      <path d={bubbleSymbol(col.sym, x, y + r * 0.04, r * 0.9)} fill="#ffffff" opacity={0.62} />
      <ellipse cx={x} cy={y + r * 0.42} rx={r * 0.6} ry={r * 0.4} fill={col.l} opacity={0.35} />
      <ellipse
        cx={x - r * 0.33}
        cy={y - r * 0.42}
        rx={r * 0.36}
        ry={r * 0.22}
        fill="#ffffff"
        opacity={0.75}
        transform={`rotate(-32 ${x - r * 0.33} ${y - r * 0.42})`}
      />
      <circle cx={x - r * 0.47} cy={y - r * 0.5} r={r * 0.085} fill="#ffffff" />
    </g>
  );
}

/** The glass-ball gradients the bubbles share (one per colour) and their soft shadow. */
function BubbleDefs() {
  return (
    <defs>
      {BUBBLE.map((c, i) => (
        <radialGradient key={i} id={`bsBall${i}`} cx="36%" cy="30%" r="74%" fx="34%" fy="26%">
          <stop offset="0" stopColor={c.l} />
          <stop offset="0.38" stopColor={c.fill} />
          <stop offset="1" stopColor={c.dark} />
        </radialGradient>
      ))}
      <radialGradient id="bsShadow">
        <stop offset="0.3" stopColor="#04031a" stopOpacity={0.5} />
        <stop offset="1" stopColor="#04031a" stopOpacity={0} />
      </radialGradient>
    </defs>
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
      <BubbleDefs />
      <rect width={px(18)} height={px(H)} rx={14} fill="#141A3A" />
      <rect width={px(18)} height={px(H) * 0.45} rx={14} fill="#1B2550" opacity={0.8} />
      <rect width={px(18)} height={6} fill="#C9A14A" />
      <line
        x1={0}
        y1={px(lineY)}
        x2={px(18)}
        y2={px(lineY)}
        stroke="#DDE6FF"
        strokeWidth={2}
        strokeDasharray="8 6"
        opacity={0.35}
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
        fill="#1E2A5A"
        stroke="#5EC8E8"
        strokeWidth={2}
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

/* Block Puzzle "Stained Glass": jewel panes in lead came, gold every third line, a gilt frame */
const BLOCK = ["#c2304a", "#2f6fd6", "#2e9e5b", "#e0a72e", "#7b3fb8", "#1fa2a8"];
const LEAD = "#0c0a10";
const GILT = "#c9a14a";

function Block({ x, y, s, fill }: { x: number; y: number; s: number; fill: string }) {
  const i = s * 0.07;
  return (
    <g>
      <rect x={x + i} y={y + i} width={s - 2 * i} height={s - 2 * i} rx={1.5} fill={fill} />
      <rect x={x + i} y={y + i} width={s - 2 * i} height={s - 2 * i} rx={1.5} fill="url(#bpSheen)" />
      <path d={`M${x + s * 0.16} ${y + s * 0.16}h${s * 0.3}l${-s * 0.3} ${s * 0.3}z`} fill="#fff" opacity={0.5} />
    </g>
  );
}

function Blocks({ d, alt }: { d: BlocksDiagram; alt: string }) {
  const S = 34;
  const m = 10;
  const board = 9 * S;
  const tray = d.tray ?? [];
  const TS = 16;
  const trayH = tray.length ? Math.max(...tray.map((p) => p.length)) * TS + 24 : 0;
  const w = board + m * 2;
  const h = board + m * 2 + trayH;
  return (
    <Svg alt={alt} viewBox={`0 0 ${w} ${h}`} maxWidth={360}>
      <defs>
        <linearGradient id="bpGilt" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e6c277" />
          <stop offset="0.35" stopColor="#d4a84a" />
          <stop offset="0.75" stopColor="#8a6420" />
          <stop offset="1" stopColor="#c79a3e" />
        </linearGradient>
        <linearGradient id="bpSheen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity={0.3} />
          <stop offset="0.45" stopColor="#fff" stopOpacity={0} />
          <stop offset="1" stopColor="#000" stopOpacity={0.25} />
        </linearGradient>
      </defs>
      <rect x={2} y={2} width={board + m * 2 - 4} height={board + m * 2 - 4} rx={8} fill="url(#bpGilt)" />
      <rect x={m} y={m} width={board} height={board} fill={LEAD} />
      {d.rows.map((row, r) =>
        row.split("").map((ch, c) => {
          const x = m + c * S;
          const y = m + r * S;
          const k = `${r},${c}`;
          if (ch === "." || ch === "h" || ch === "o") {
            const dark = (Math.floor(r / 3) + Math.floor(c / 3)) % 2 === 1;
            return (
              <g key={k}>
                <rect x={x + 2} y={y + 2} width={S - 4} height={S - 4} rx={1.5} fill={ch === "o" ? "#8a7a3a" : dark ? "#24202d" : "#2a2634"} opacity={ch === "o" ? 0.85 : 1} />
                {ch === "h" && <rect x={x + 3.5} y={y + 3.5} width={S - 7} height={S - 7} rx={4} fill="none" stroke={C.orange} strokeWidth={3.5} />}
              </g>
            );
          }
          const n = Number(ch);
          // p = the piece just placed (light emerald), c = a pane about to clear (pale gold)
          const fill = ch === "p" ? "#5ccf86" : ch === "c" ? "#f1dc9a" : BLOCK[(n >= 1 && n <= 6 ? n : 2) - 1];
          return (
            <g key={k}>
              <Block x={x} y={y} s={S} fill={fill} />
              {ch === "p" && (
                <rect x={x + 5} y={y + 5} width={S - 10} height={S - 10} rx={2} fill="none" stroke="#f6efe0" strokeWidth={2} strokeDasharray="4 3" />
              )}
            </g>
          );
        }),
      )}
      {[3, 6].map((i) => (
        <g key={i} stroke={GILT} strokeWidth={3}>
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
                  ch === "#" ? <Block key={`${r},${c}`} x={x0 + c * TS} y={y0 + r * TS} s={TS} fill={BLOCK[(k * 2 + 1) % 6]} /> : null,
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

function Jigsaw({
  d,
  alt,
  t,
}: {
  d: JigsawDiagram;
  alt: string;
  t: DiagramStrings["jigsaw"];
}) {
  if (d.layout === "kinds") {
    const s = 66;
    const gap = 130;
    const items = [
      {
        label: t.corner,
        sub: t.cornerSub,
        sides: [0, 1, -1, 0],
        fill: "#a8dcef",
      },
      {
        label: t.edge,
        sub: t.edgeSub,
        sides: [0, -1, 1, 1],
        fill: "#28b3c0",
      },
      {
        label: t.middle,
        sub: t.middleSub,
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

/* ---------------- Word Guess ---------------- */

/** Word Quad's "Type Case" (21 Nov 2026): sage / mustard / slate wood type in a walnut drawer, as the game draws them. */
const WG = { correct: "#5f8f5a", present: "#d9a441", absent: "#6b6560" };
/** Word Guess's Letterpress Café (same colours as the game's `.cafe` tiles). */
const WG_CAFE = { correct: "#6f8c62", present: "#d29a3c", absent: "#c9bdab" };

function WordGuess({ d, alt }: { d: WordGuessDiagram; alt: string }) {
  const S = 52;
  const g = 6;
  const pad = 10;
  const cafe = !!d.cafe;
  const col = cafe ? WG_CAFE : WG;
  const n = d.guesses.length + (d.blank ?? 0);
  const w = pad * 2 + 5 * S + 4 * g;
  const h = pad * 2 + n * S + (n - 1) * g;
  return (
    <Svg alt={alt} viewBox={`0 0 ${w} ${h}`} maxWidth={320}>
      <rect width={w} height={h} rx={16} fill={cafe ? "#f6efe3" : "#5a3a22"} />
      {!cafe && <rect x={3} y={3} width={w - 6} height={h - 6} rx={13} fill="#3b2516" />}
      {Array.from({ length: n }, (_, r) => {
        const word = d.guesses[r];
        const marks = word ? wgScore(word, d.answer) : null;
        return Array.from({ length: 5 }, (_, c) => {
          const x = pad + c * (S + g);
          const y = pad + r * (S + g);
          const m = marks?.[c];
          const ink = cafe ? (m === "absent" ? "#6f6457" : m ? "#fffaf2" : "#2d2a26") : m ? "#fbf3e2" : "#3b2a1c";
          return (
            <g key={`${r},${c}`}>
              <rect
                x={x}
                y={y}
                width={S}
                height={S}
                rx={cafe ? 8 : 9}
                fill={m ? col[m] : cafe ? "#fffaf2" : "#efe4cf"}
                fillOpacity={1}
                stroke={m ? "none" : cafe ? "rgba(45,42,38,0.2)" : "rgba(59,37,22,0.35)"}
                strokeWidth={cafe ? 1.5 : 2}
              />
              {m && !cafe && <rect x={x} y={y + S - 5} width={S} height={5} rx={2} fill="#000000" opacity={0.18} />}
              {word && (
                <text
                  x={x + S / 2}
                  y={y + S / 2 + 10}
                  textAnchor="middle"
                  fontSize={28}
                  fontWeight={cafe ? 700 : 400}
                  fontFamily={cafe ? "Fraunces, Georgia, 'Times New Roman', serif" : "'Archivo Black', Impact, sans-serif"}
                  fill={ink}
                >
                  {word[c]}
                </text>
              )}
              {m === "present" && (
                <circle cx={x + S - 9} cy={y + S - 9} r={3.6} fill={cafe ? "#6b4410" : "#3b2516"} opacity={cafe ? 0.45 : 0.6} />
              )}
            </g>
          );
        });
      })}
    </Svg>
  );
}

/* ---------------- Ludo ---------------- */

const LUDO_PLAYERS = [0, 1, 2, 3].map((seat) => ({
  seat,
  kind: "human" as const,
  char: seat,
}));

function Ludo({ d, alt }: { d: LudoDiagram; alt: string }) {
  const win = d.window ?? { c: 0, r: 0, w: 15, h: 15 };
  const xy = (seat: number, p: number, token = 0) =>
    ludoTokenXY(seat, token, p);
  const tokens = d.tokens ?? [];
  // tokens sharing a square sit side by side
  const placed = tokens.map((t, i) => {
    const yardIndex = tokens
      .slice(0, i)
      .filter((o) => o.seat === t.seat && o.p < 0).length;
    const [x, y] = xy(t.seat, t.p, t.p < 0 ? yardIndex : 0);
    const same = tokens.filter(
      (o, j) =>
        j < i &&
        o.p >= 0 &&
        t.p >= 0 &&
        xy(o.seat, o.p).join() === [x, y].join(),
    ).length;
    return { ...t, x: x + same * 0.32, y: y - same * 0.14 };
  });
  const safe = [...LUDO_START, ...LUDO_STARS].map((i) => {
    const [c, r] = ludoLoopCell(i);
    return [c + 0.5, r + 0.5];
  });
  const route: [number, number][] = [];
  if (d.route)
    for (let k = d.route.from + 1; k <= d.route.to; k++)
      route.push(xy(d.route.seat, k, 1.5));
  return (
    <Svg
      alt={alt}
      viewBox={`${win.c} ${win.r} ${win.w} ${win.h}`}
      maxWidth={win.w === 15 ? 420 : 360}
    >
      <svg x={0} y={0} width={15} height={15} viewBox="0 0 15 15">
        <LudoBoard players={LUDO_PLAYERS} />
      </svg>
      {d.showSafe &&
        safe.map(([x, y]) => (
          // an ink edge under the lime ring keeps it readable on the cream board
          <g key={`s${x},${y}`}>
            <circle cx={x} cy={y} r={0.47} fill="none" stroke={C.ink} strokeWidth={0.18} />
            <circle cx={x} cy={y} r={0.47} fill="none" stroke={C.lime} strokeWidth={0.1} />
          </g>
        ))}
      {d.danger?.p.map((p) => {
        const [x, y] = xy(d.danger!.seat, p);
        return (
          <circle
            key={`d${p}`}
            cx={x}
            cy={y}
            r={0.45}
            fill={C.orange}
            fillOpacity={0.25}
            stroke={C.orange}
            strokeWidth={0.09}
            strokeDasharray="0.18 0.12"
          />
        );
      })}
      {route.map(([x, y], k) =>
        k === route.length - 1 ? (
          <g key={`r${k}`}>
            <circle cx={x} cy={y} r={0.42} fill="none" stroke={C.ink} strokeWidth={0.2} />
            <circle cx={x} cy={y} r={0.42} fill="none" stroke={C.lime} strokeWidth={0.12} />
          </g>
        ) : (
          <circle
            key={`r${k}`}
            cx={x}
            cy={y}
            r={0.14}
            fill={C.lime}
            stroke={C.ink}
            strokeWidth={0.05}
          />
        ),
      )}
      {placed.map((t, i) => (
        <svg
          key={`t${i}`}
          x={t.x - 0.55}
          y={t.y - 0.6}
          width={1.1}
          height={1.1}
          overflow="visible"
        >
          <LudoToken char={t.seat} />
        </svg>
      ))}
    </Svg>
  );
}

/* ---------------- Reversi ---------------- */

const RV_FILES = "abcdefgh";
const rvSq = (s: string): [number, number] => [
  Number(s.slice(1)) - 1,
  RV_FILES.indexOf(s[0]),
];

/** A Reversi disc as in the game: glossy black (moves first, "G" in the data) or white ("P"). */
function ReversiDisc({
  cx,
  cy,
  green,
}: {
  cx: number;
  cy: number;
  green: boolean;
}) {
  const black = green;
  return (
    <g>
      <circle cx={cx} cy={cy + 2.5} r={15} fill={black ? "#05080A" : "#A9B2B9"} />
      <circle cx={cx} cy={cy} r={15} fill={black ? "#222B33" : "#F4F6F7"} />
      <path
        d={`M${cx - 9} ${cy - 6} A11 10 0 0 1 ${cx - 1} ${cy - 11}`}
        stroke="#fff"
        strokeWidth={2.6}
        strokeLinecap="round"
        fill="none"
        opacity={black ? 0.35 : 0.9}
      />
    </g>
  );
}

function Reversi({ d, alt }: { d: ReversiDiagram; alt: string }) {
  const S = 40;
  const m = 22;
  const size = m + 8 * S + 6;
  const at = (sq: string) => {
    const [r, c] = rvSq(sq);
    return { x: m + c * S, y: m + r * S };
  };
  return (
    <Svg alt={alt} viewBox={`0 0 ${size} ${size}`} maxWidth={380}>
      <rect
        x={m - 5}
        y={m - 5}
        width={8 * S + 10}
        height={8 * S + 10}
        rx={10}
        fill="#0b4a33"
      />
      {Array.from({ length: 8 }, (_, r) => (
        <g key={`lab${r}`}>
          <text
            x={m - 13}
            y={m + r * S + S / 2 + 5}
            textAnchor="middle"
            fontSize={13}
            fontWeight={700}
            fill={C.muted}
          >
            {r + 1}
          </text>
          <text
            x={m + r * S + S / 2}
            y={m - 9}
            textAnchor="middle"
            fontSize={13}
            fontWeight={700}
            fill={C.muted}
          >
            {RV_FILES[r]}
          </text>
        </g>
      ))}
      {d.rows.map((row, r) =>
        row.split("").map((ch, c) => {
          const x = m + c * S;
          const y = m + r * S;
          const sq = `${RV_FILES[c]}${r + 1}`;
          const label = d.labels?.[sq];
          return (
            <g key={sq}>
              <rect
                x={x + 1}
                y={y + 1}
                width={S - 2}
                height={S - 2}
                rx={2}
                fill="#1f8a5a"
              />
              {ch !== "." && (
                <ReversiDisc cx={x + S / 2} cy={y + S / 2} green={ch === "G"} />
              )}
              {label && ch === "." && (
                <text
                  x={x + S / 2}
                  y={y + S / 2 + 6}
                  textAnchor="middle"
                  fontSize={label.length > 1 ? 12 : 17}
                  fontWeight={800}
                  fill={C.ink}
                >
                  {label}
                </text>
              )}
            </g>
          );
        }),
      )}
      {d.dots?.map((sq) => {
        const { x, y } = at(sq);
        return (
          <circle
            key={`dot${sq}`}
            cx={x + S / 2}
            cy={y + S / 2}
            r={6}
            fill={C.lime}
            stroke={C.ink}
            strokeWidth={1.5}
          />
        );
      })}
      {d.flips?.map((sq) => {
        const { x, y } = at(sq);
        return (
          <circle
            key={`f${sq}`}
            cx={x + S / 2}
            cy={y + S / 2}
            r={17.5}
            fill="none"
            stroke={C.lime}
            strokeWidth={3}
            strokeDasharray="5 3"
          />
        );
      })}
      {[
        ...(d.good ?? []).map((sq) => [sq, C.lime] as const),
        ...(d.bad ?? []).map((sq) => [sq, C.orange] as const),
      ].map(([sq, col]) => {
        const { x, y } = at(sq);
        return (
          <rect
            key={`ring${sq}`}
            x={x + 3}
            y={y + 3}
            width={S - 6}
            height={S - 6}
            rx={7}
            fill="none"
            stroke={col}
            strokeWidth={3.5}
          />
        );
      })}
    </Svg>
  );
}

/* ---------------- Water Sort ---------------- */

/** The first six scents and their symbols, as in the game (Perfume Atelier look). */
const WS = [
  {
    fill: "#e895ad",
    ink: "rgba(199,106,136,.75)",
    sym: (
      <path d="M12 21 C5 15.5 2 12.5 2 8.6 A4.6 4.6 0 0 1 12 6.4 A4.6 4.6 0 0 1 22 8.6 C22 12.5 19 15.5 12 21 Z" />
    ),
  },
  {
    fill: "#e7cf86",
    ink: "rgba(196,166,86,.8)",
    sym: (
      <path d="M12 2 l2.9 6.3 6.9 .7 -5.2 4.6 1.5 6.8 -6.1 -3.5 -6.1 3.5 1.5 -6.8 -5.2 -4.6 6.9 -.7 z" />
    ),
  },
  {
    fill: "#8fa8e6",
    ink: "rgba(95,124,200,.8)",
    sym: (
      <path d="M12 2 C8 8 5 11.5 5 15 a7 7 0 0 0 14 0 C19 11.5 16 8 12 2 Z" />
    ),
  },
  {
    fill: "#9cc6a0",
    ink: "rgba(111,159,119,.8)",
    sym: <path d="M4 20 C4 10 10 4 20 4 C20 14 14 20 4 20 Z" />,
  },
  {
    fill: "#b6a0e2",
    ink: "rgba(141,116,196,.8)",
    sym: <path d="M15 3 A9 9 0 1 0 21 15 A7 7 0 1 1 15 3 Z" />,
  },
  {
    fill: "#f3ad80",
    ink: "rgba(217,134,86,.8)",
    sym: <path d="M12 3 L22 20 H2 Z" />,
  },
];

function WaterSort({ d, alt }: { d: WaterSortDiagram; alt: string }) {
  const JW = 46;
  const LH = 30;
  const gap = 16;
  const top = d.pour ? 58 : 14;
  const jarH = LH * 4 + 14;
  const n = d.jars.length;
  const w = 16 + n * JW + (n - 1) * gap;
  const h = top + jarH + 14;
  const jx = (i: number) => 8 + i * (JW + gap);
  return (
    <Svg alt={alt} viewBox={`0 0 ${w} ${h}`} maxWidth={Math.min(440, w * 1.4)}>
      <rect width={w} height={h} rx={14} fill="#f6e7e2" />
      {d.jars.map((jar, i) => {
        const x = jx(i);
        const full = jar.length === 4 && jar.every((c) => c === jar[0]);
        const ring = d.good?.includes(i)
          ? C.lime
          : d.bad?.includes(i)
            ? C.orange
            : null;
        return (
          <g key={i}>
            <rect
              x={x}
              y={top}
              width={JW}
              height={jarH}
              rx={12}
              fill="#ffffff"
              fillOpacity={0.6}
            />
            {jar.map((c, k) => {
              const y = top + jarH - 6 - (k + 1) * LH;
              const col = WS[c] ?? WS[0];
              const bottom = k === 0;
              return (
                <g key={k}>
                  <rect
                    x={x + 5}
                    y={y}
                    width={JW - 10}
                    height={LH}
                    rx={bottom ? 9 : 2}
                    fill={col.fill}
                  />
                  {bottom && (
                    <rect
                      x={x + 5}
                      y={y}
                      width={JW - 10}
                      height={LH / 2}
                      fill={col.fill}
                    />
                  )}
                  <svg
                    x={x + JW / 2 - 9}
                    y={y + LH / 2 - 9}
                    width={18}
                    height={18}
                    viewBox="0 0 24 24"
                    fill={col.ink}
                  >
                    {col.sym}
                  </svg>
                </g>
              );
            })}
            <rect
              x={x}
              y={top}
              width={JW}
              height={jarH}
              rx={12}
              fill="none"
              stroke="#c9a46a"
              strokeOpacity={0.55}
              strokeWidth={2}
            />
            {full && (
              <rect
                x={x + 9}
                y={top - 8}
                width={JW - 18}
                height={12}
                rx={5}
                fill="#e7cf86"
                stroke="#a8834d"
                strokeWidth={1.5}
              />
            )}
            {ring && (
              <rect
                x={x - 4}
                y={top - 4}
                width={JW + 8}
                height={jarH + 8}
                rx={15}
                fill="none"
                stroke="#3b2a33"
                strokeWidth={5}
                strokeDasharray="8 5"
              />
            )}
            {ring && (
              <rect
                x={x - 4}
                y={top - 4}
                width={JW + 8}
                height={jarH + 8}
                rx={15}
                fill="none"
                stroke={ring}
                strokeWidth={3}
                strokeDasharray="8 5"
              />
            )}
          </g>
        );
      })}
      {d.pour && (
        <g>
          <path
            d={`M${jx(d.pour[0]) + JW / 2} ${top - 8} C${jx(d.pour[0]) + JW / 2} ${12}, ${jx(d.pour[1]) + JW / 2} ${12}, ${jx(d.pour[1]) + JW / 2} ${top - 14}`}
            fill="none"
            stroke="#8a4f66"
            strokeWidth={4}
            strokeLinecap="round"
          />
          <polygon
            points={`${jx(d.pour[1]) + JW / 2},${top - 4} ${jx(d.pour[1]) + JW / 2 - 8},${top - 17} ${jx(d.pour[1]) + JW / 2 + 8},${top - 17}`}
            fill="#8a4f66"
          />
        </g>
      )}
    </Svg>
  );
}

/* ---------------- Nonogram ---------------- */

function Nonogram({ d, alt }: { d: NonogramDiagram; alt: string }) {
  const S = 30;
  const cols = Math.max(...d.rows.map((r) => r.length));
  const clueW = Math.max(26, ...d.rowClues.map((c) => c.length * 10 + 14));
  const colClueLines = d.colClues
    ? Math.max(...d.colClues.map((c) => c.split(" ").length))
    : 0;
  const clueH = d.colClues ? colClueLines * 15 + 8 : 0;
  const x0 = 6 + clueW;
  const y0 = 6 + clueH;
  const w = x0 + cols * S + 6;
  const h = y0 + d.rows.length * S + 6;
  const cross = (
    cx: number,
    cy: number,
    col: string,
    k: number,
    sw: number,
  ) => (
    <g stroke={col} strokeWidth={sw} strokeLinecap="round">
      <line x1={cx - k} y1={cy - k} x2={cx + k} y2={cy + k} />
      <line x1={cx + k} y1={cy - k} x2={cx - k} y2={cy + k} />
    </g>
  );
  return (
    <Svg alt={alt} viewBox={`0 0 ${w} ${h}`} maxWidth={Math.min(460, w * 1.25)}>
      {/* the game's "Cross-Stitch" room: plum around the grid (the legend colours stay as the guides describe them) */}
      <rect width={w} height={h} rx={10} fill="#4a2c4f" />
      {d.colClues?.map((cl, c) => {
        const nums = cl.split(" ");
        return nums.map((num, k) => (
          <text
            key={`cc${c},${k}`}
            x={x0 + c * S + S / 2}
            y={y0 - 8 - (nums.length - 1 - k) * 15}
            textAnchor="middle"
            fontSize={13}
            fontWeight={800}
            fill={d.focusCols?.includes(c) ? C.lime : C.text}
          >
            {num}
          </text>
        ));
      })}
      {d.rowClues.map((cl, r) => (
        <text
          key={`rc${r}`}
          x={x0 - 8}
          y={y0 + r * S + S / 2 + 5}
          textAnchor="end"
          fontSize={14}
          fontWeight={800}
          fill={d.focusRows?.includes(r) ? C.lime : C.text}
        >
          {/* en spaces, so "1 1" never reads as 11 */}
          {cl.split(" ").join("\u2002")}
        </text>
      ))}
      {d.rows.map((row, r) =>
        row.split("").map((ch, c) => {
          const x = x0 + c * S;
          const y = y0 + r * S;
          const cx = x + S / 2;
          const cy = y + S / 2;
          return (
            <g key={`${r},${c}`}>
              <rect
                x={x + 1}
                y={y + 1}
                width={S - 2}
                height={S - 2}
                rx={4}
                fill={
                  ch === "#"
                    ? C.cream
                    : ch === "+"
                      ? C.lime
                      : ch === "a"
                        ? C.ripple
                        : "#5e3c63"
                }
                fillOpacity={ch === "a" ? 0.55 : 1}
              />
              {ch === "x" && cross(cx, cy, C.muted, 5, 2.5)}
              {ch === "*" && cross(cx, cy, C.orange, 6, 3.5)}
            </g>
          );
        }),
      )}
      {cols > 5 &&
        Array.from({ length: Math.floor((cols - 1) / 5) }, (_, k) => (
          <line
            key={`v${k}`}
            x1={x0 + (k + 1) * 5 * S}
            y1={y0}
            x2={x0 + (k + 1) * 5 * S}
            y2={y0 + d.rows.length * S}
            stroke={C.ink}
            strokeWidth={2.5}
          />
        ))}
      {d.focusRows?.map((r) => (
        <rect
          key={`fr${r}`}
          x={x0 - 1}
          y={y0 + r * S - 1}
          width={cols * S + 2}
          height={S + 2}
          rx={6}
          fill="none"
          stroke={C.lime}
          strokeWidth={3}
        />
      ))}
      {d.focusCols?.map((c) => (
        <rect
          key={`fc${c}`}
          x={x0 + c * S - 1}
          y={y0 - 1}
          width={S + 2}
          height={d.rows.length * S + 2}
          rx={6}
          fill="none"
          stroke={C.lime}
          strokeWidth={3}
        />
      ))}
    </Svg>
  );
}

/* ---------------- Dominoes ---------------- */

/** Pip spots on a 50×50 half, as in the game. */
const DM_SPOTS: Record<number, [number, number][]> = {
  0: [],
  1: [[25, 25]],
  2: [
    [14, 14],
    [36, 36],
  ],
  3: [
    [13, 13],
    [25, 25],
    [37, 37],
  ],
  4: [
    [14, 14],
    [36, 14],
    [14, 36],
    [36, 36],
  ],
  5: [
    [13, 13],
    [37, 13],
    [25, 25],
    [13, 37],
    [37, 37],
  ],
  6: [
    [14, 12],
    [36, 12],
    [14, 25],
    [36, 25],
    [14, 38],
    [36, 38],
  ],
};

/** One ivory tile with teal pips, `a` on the left (or top) half. Drawn in game units (100×50), scaled by `k`. */
function DominoTile({
  x,
  y,
  k,
  a,
  b,
  vert,
}: {
  x: number;
  y: number;
  k: number;
  a: number;
  b: number;
  vert: boolean;
}) {
  const W = vert ? 50 : 100;
  const H = vert ? 100 : 50;
  const pips = (n: number, ox: number, oy: number) =>
    DM_SPOTS[n].map(([px, py], i) => {
      // horizontal tiles turn the pattern a quarter, as in the game
      const cx = ox + (vert ? px : py);
      const cy = oy + (vert ? py : px);
      return (
        <g key={`${ox},${oy},${i}`}>
          <circle cx={cx} cy={cy + 0.8} r={5} fill="#fff" opacity={0.7} />
          <circle cx={cx} cy={cy} r={5} fill="#13798a" />
          <circle cx={cx - 1.4} cy={cy - 1.4} r={1.8} fill="#3fc4cf" />
        </g>
      );
    });
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <rect x={0} y={2.5} width={W} height={H} rx={8} fill="#5e3518" />
      <rect
        x={0}
        y={0}
        width={W}
        height={H}
        rx={8}
        fill="#f6ead0"
        stroke="#b08a5a"
        strokeWidth={1.5}
      />
      <path
        d={vert ? "M7 50 H43" : "M50 7 V43"}
        stroke="#a88457"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <circle
        cx={W / 2}
        cy={H / 2}
        r={2.6}
        fill="#c9a24a"
        stroke="#8a6a26"
        strokeWidth={0.8}
      />
      {pips(a, 0, 0)}
      {pips(b, vert ? 0 : 50, vert ? 50 : 0)}
      <path
        d={`M6 4 H${W - 6}`}
        stroke="#fff"
        strokeOpacity={0.8}
        strokeWidth={1.5}
        strokeLinecap="round"
      />
    </g>
  );
}

function Dominoes({ d, alt }: { d: DominoesDiagram; alt: string }) {
  const line = d.line ?? [];
  const hand = d.hand ?? [];
  for (let i = 1; i < line.length; i++)
    if (line[i - 1][1] !== line[i][0])
      throw new Error(
        `Dominoes diagram: ${line[i - 1].join("-")} can't touch ${line[i].join("-")}`,
      );
  const U = 34; // one half of a tile
  const k = U / 50;
  const gap = 3;
  const isDbl = (t: [number, number]) => t[0] === t[1];
  const lineW = line.reduce(
    (s, t, i) => s + (isDbl(t) ? U : 2 * U) + (i ? gap : 0),
    0,
  );
  const endPad = d.ends ? 44 : 14;
  const handGap = 12;
  const handW = hand.length ? hand.length * U + (hand.length - 1) * handGap : 0;
  const labelW = hand.length && d.handLabel ? d.handLabel.length * 8 + 28 : 0;
  const w = Math.max(lineW + endPad * 2, handW + 28, labelW);
  const lineTop = 14;
  const lineH = line.length ? 2 * U : 0;
  const midY = lineTop + U;
  const handTop = line.length
    ? lineTop + lineH + (d.handLabel ? 46 : 26)
    : d.handLabel
      ? 40
      : 14;
  const h = hand.length ? handTop + 2 * U + 16 : lineTop + lineH + 16;
  let cur = (w - lineW) / 2;
  const boxes = line.map((t, i) => {
    const dbl = isDbl(t);
    const bw = dbl ? U : 2 * U;
    const bh = dbl ? 2 * U : U;
    const box = { t, x: cur, y: midY - bh / 2, w: bw, h: bh, dbl, i };
    cur += bw + gap;
    return box;
  });
  const first = boxes[0];
  const last = boxes[boxes.length - 1];
  const endLabel = (cx: number, n: number) => (
    <g>
      <circle cx={cx} cy={midY} r={14} fill={C.lime} />
      <text
        x={cx}
        y={midY + 5.5}
        textAnchor="middle"
        fontSize={16}
        fontWeight={800}
        fill={C.ink}
      >
        {n}
      </text>
    </g>
  );
  const hx0 = (w - handW) / 2;
  return (
    <Svg alt={alt} viewBox={`0 0 ${w} ${h}`} maxWidth={Math.min(560, w * 1.1)}>
      <rect width={w} height={h} rx={14} fill={C.deep} />
      {line.length > 0 && (
        <rect
          x={8}
          y={lineTop - 6}
          width={w - 16}
          height={lineH + 12}
          rx={12}
          fill={C.water}
          fillOpacity={0.7}
        />
      )}
      {boxes.map((b) => (
        <g key={b.i}>
          <DominoTile
            x={b.x}
            y={b.y}
            k={k}
            a={b.t[0]}
            b={b.t[1]}
            vert={b.dbl}
          />
          {d.highlight?.includes(b.i) && (
            <rect
              x={b.x - 4}
              y={b.y - 4}
              width={b.w + 8}
              height={b.h + 10}
              rx={9}
              fill="none"
              stroke={C.lime}
              strokeWidth={3}
              strokeDasharray="7 4"
            />
          )}
        </g>
      ))}
      {d.ends && first && endLabel(first.x - 24, first.t[0])}
      {d.ends && last && endLabel(last.x + last.w + 24, last.t[1])}
      {hand.length > 0 && d.handLabel && (
        <text
          x={w / 2}
          y={handTop - 12}
          textAnchor="middle"
          fontSize={14}
          fontWeight={800}
          fill={C.text}
        >
          {d.handLabel}
        </text>
      )}
      {hand.map((t, i) => {
        const x = hx0 + i * (U + handGap);
        return (
          <g key={`h${i}`}>
            <DominoTile x={x} y={handTop} k={k} a={t[0]} b={t[1]} vert />
            {d.fits?.includes(i) && (
              <rect
                x={x - 5}
                y={handTop - 5}
                width={U + 10}
                height={2 * U + 12}
                rx={9}
                fill="none"
                stroke={C.lime}
                strokeWidth={3}
              />
            )}
          </g>
        );
      })}
    </Svg>
  );
}

/* ---------------- Card tables (Klondike, Spider, FreeCell) ---------------- */

const CARD_GAP = 6;
const DOWN_STEP = 8;
const UP_STEP = 18;

type CardRef = {
  top: boolean;
  i: number;
  j: number | null;
  land: boolean;
  run: boolean;
};

function cardRef(ref: string): CardRef {
  const m = /^([ct])(\d+)(?:\.(\d+))?([+-])?$/.exec(ref);
  if (!m) throw new Error(`Bad card ref ${ref}`);
  return {
    top: m[1] === "t",
    i: Number(m[2]),
    j: m[3] === undefined ? null : Number(m[3]),
    land: m[4] === "+",
    run: m[4] === "-",
  };
}

function ThisOrThat({ d, alt }: { d: ThisOrThatDiagram; alt: string }) {
  const W = 140;
  const H = 168;
  const gap = 44;
  const m = 14;
  const chips = d.chips;
  const chipRows = chips ? Math.max(chips[0].length, chips[1].length) : 0;
  const cardsH = H + chipRows * 26;
  const h = m + cardsH + (d.note ? 34 : 14) + 8;
  const w = m * 2 + W * 2 + gap;
  const side = (k: 0 | 1) => {
    const c = k === 0 ? d.a : d.b;
    const x = m + k * (W + gap);
    const y = m + 6;
    const ring = d.ring?.includes(k === 0 ? "a" : "b");
    const lines = c.text.length > 13 && c.text.includes(" ") ? splitHalf(c.text) : [c.text];
    return (
      <g key={k} transform={`rotate(${k === 0 ? -2 : 2} ${x + W / 2} ${y + H / 2})`}>
        <rect x={x} y={y + 6} width={W} height={H} rx={20} fill={k === 0 ? "#d9c6a6" : "#7fd6cc"} />
        <rect x={x} y={y} width={W} height={H} rx={20} fill={k === 0 ? "#fff6e8" : "#bff3ee"} stroke={ring ? C.lime : "none"} strokeWidth={4} />
        <image href={`/tot/${c.pic}.svg`} x={x + W / 2 - 40} y={y + 14} width={80} height={80} />
        {lines.map((l, i) => (
          <text key={i} x={x + W / 2} y={y + 116 + i * 17} textAnchor="middle" fontSize={15} fontWeight={800} fill={C.ink}>
            {l}
          </text>
        ))}
        {chips?.[k].map((t, i) => (
          <g key={i}>
            <rect x={x + W / 2 - 46} y={y + H + 12 + i * 26} width={92} height={22} rx={11} fill={C.ink} />
            <text x={x + W / 2} y={y + H + 27 + i * 26} textAnchor="middle" fontSize={12} fontWeight={800} fill={C.lime}>
              {t}
            </text>
          </g>
        ))}
      </g>
    );
  };
  return (
    <Svg alt={alt} viewBox={`0 0 ${w} ${h}`} maxWidth={360}>
      <rect width={w} height={h} rx={22} fill={C.deep} />
      {side(0)}
      {side(1)}
      <circle cx={w / 2} cy={m + 6 + H / 2} r={19} fill="#ff7aa2" stroke={C.ink} strokeWidth={3} />
      <text x={w / 2} y={m + 6 + H / 2 + 5} textAnchor="middle" fontSize={14} fontWeight={800} fill="#fff">
        {d.or ?? "or"}
      </text>
      {d.note && (
        <text x={w / 2} y={h - 14} textAnchor="middle" fontSize={12} fill={C.muted}>
          {d.note}
        </text>
      )}
    </Svg>
  );
}

function splitHalf(t: string): string[] {
  const words = t.split(" ");
  let best = 1;
  let diff = Infinity;
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(" ").length;
    const b = words.slice(i).join(" ").length;
    if (Math.abs(a - b) < diff) {
      diff = Math.abs(a - b);
      best = i;
    }
  }
  return [words.slice(0, best).join(" "), words.slice(best).join(" ")];
}

function Cards({ d, alt }: { d: CardsDiagram; alt: string }) {
  const m = 12;
  const n = Math.max(d.columns.length, d.top?.length ?? 0);
  // a few columns get more room between them, so arrows have space to point
  const gap = n <= 3 ? 34 : CARD_GAP;
  const inner = n * CW + (n - 1) * gap;
  // wide enough for the note under the table, with the cards centred
  const w = Math.max(m * 2 + inner, d.note ? d.note.length * 6.4 + 24 : 0);
  const left = (w - inner) / 2;
  const x = (i: number) => left + i * (CW + gap);
  const labelH = d.topLabels?.length ? 16 : 0;
  const topY = m + labelH;
  const tabY = d.top ? topY + CH + 18 : m;
  const refs = [
    ...(d.ring ?? []),
    ...(d.warn ?? []),
    ...(d.arrows ?? []).flat(),
  ].map(cardRef);
  const colInfo = d.columns.map((c, i) => {
    const down = c.down ?? 0;
    const up = c.up ?? [];
    // y of the k-th card from the back (face-down ones first)
    const yOf = (k: number) =>
      tabY + Math.min(k, down) * DOWN_STEP + Math.max(0, k - down) * UP_STEP;
    const count = down + up.length;
    const landY = count
      ? yOf(count - 1) + (up.length ? UP_STEP : DOWN_STEP)
      : tabY;
    const needsLand = refs.some((r) => !r.top && r.i === i && r.land);
    const bottom = Math.max(
      count ? yOf(count - 1) + CH : tabY,
      needsLand ? landY + CH : 0,
    );
    return { down, up, yOf, count, landY, bottom };
  });
  const tabBottom = Math.max(tabY + CH, ...colInfo.map((c) => c.bottom));
  const numY = tabBottom + 16;
  const noteY = (d.numbers ? numY : tabBottom) + 20;
  const h = (d.note ? noteY : d.numbers ? numY : tabBottom) + 12;

  /** The box of a ref: x, y, width, height (the visible part of the card). */
  const box = (r: CardRef) => {
    if (r.top) return { x: x(r.i), y: topY, w: CW, h: CH };
    const c = colInfo[r.i];
    if (r.land) return { x: x(r.i), y: c.landY, w: CW, h: CH };
    const k = r.j === null ? c.count - 1 : c.down + r.j;
    const y = c.yOf(k);
    const last = k === c.count - 1;
    if (r.run) return { x: x(r.i), y, w: CW, h: c.yOf(c.count - 1) + CH - y };
    return { x: x(r.i), y, w: CW, h: last ? CH : UP_STEP };
  };
  const outline = (ref: string, color: string, key: string) => {
    const r = cardRef(ref);
    const b = box(r);
    return (
      <rect
        key={key}
        x={b.x - 2}
        y={b.y - 2}
        width={b.w + 4}
        height={b.h + 4}
        rx={6}
        fill="none"
        stroke={color}
        strokeWidth={3}
        strokeDasharray={r.land ? "5 4" : undefined}
      />
    );
  };
  const point = (ref: string, end: boolean) => {
    const r = cardRef(ref);
    const b = box(r);
    if (r.top) return { x: b.x + CW / 2, y: b.y + (end ? CH - 12 : CH / 2) };
    if (r.land) return { x: b.x + CW / 2, y: b.y + (end ? 14 : CH / 2) };
    return { x: b.x + CW / 2, y: b.y + Math.min(b.h, CH) / 2 };
  };

  return (
    <Svg
      alt={alt}
      viewBox={`0 0 ${w} ${h}`}
      maxWidth={Math.min(560, Math.round(w * 1.25))}
    >
      <rect width={w} height={h} rx={16} fill={C.water} />
      {d.topLabels?.map((l) => (
        <text
          key={l.text}
          x={(x(l.from) + x(l.to) + CW) / 2}
          y={m + 9}
          textAnchor="middle"
          fontSize={10}
          fontWeight={700}
          fill={C.muted}
        >
          {l.text}
        </text>
      ))}
      {d.top?.map((s, i) => {
        if (!s) return null;
        if (s.card) return <CardFace key={i} x={x(i)} y={topY} card={s.card} />;
        if (s.backs) {
          const depth = Math.min(3, s.backs);
          return (
            <g key={i}>
              {Array.from({ length: depth }, (_, k) => (
                <CardBack
                  key={k}
                  x={x(i) + (depth - 1 - k) * 2}
                  y={topY + (depth - 1 - k) * 2}
                />
              ))}
            </g>
          );
        }
        return <Slot key={i} x={x(i)} y={topY} label={s.text} />;
      })}
      {colInfo.map((c, i) => (
        <g key={i}>
          {!c.count && <Slot x={x(i)} y={tabY} />}
          {Array.from({ length: c.down }, (_, k) => (
            <CardBack key={k} x={x(i)} y={c.yOf(k)} />
          ))}
          {c.up.map((card, k) => (
            <CardFace key={k} x={x(i)} y={c.yOf(c.down + k)} card={card} />
          ))}
          {d.numbers && (
            <text
              x={x(i) + CW / 2}
              y={numY}
              textAnchor="middle"
              fontSize={11}
              fontWeight={800}
              fill={C.lime}
            >
              {i + 1}
            </text>
          )}
        </g>
      ))}
      {d.ring?.map((r, k) => outline(r, C.lime, `r${k}`))}
      {d.warn?.map((r, k) => outline(r, C.orange, `w${k}`))}
      {d.arrows?.map(([a, b], k) => {
        const p = point(a, false);
        const q = point(b, true);
        return (
          <Arrow
            key={k}
            x1={p.x}
            y1={p.y}
            x2={q.x}
            y2={q.y}
            color={C.lime}
            width={3}
          />
        );
      })}
      {d.note && (
        <text
          x={w / 2}
          y={noteY}
          textAnchor="middle"
          fontSize={11}
          fontWeight={700}
          fill={C.muted}
        >
          {d.note}
        </text>
      )}
    </Svg>
  );
}

/* ---------------- Mahjong Solitaire ---------------- */

const MJ_W = 40;
const MJ_H = 52;
/** Layer lift: a bit more than in the game, so tiles underneath stay visible. */
const MJ_DZ = 10;

/** Tile code ("L5", "WN", "F2"…) to the game's tile kind. */
function mjKind(code: string): number {
  const n = Number(code.slice(1));
  const suit = "LPK".indexOf(code[0]);
  if (suit >= 0 && n >= 1 && n <= 9) return suit * 9 + n - 1;
  if (code[0] === "W") return 27 + "NESW".indexOf(code[1]);
  if (code[0] === "G" && n >= 1 && n <= 3) return 31 + n - 1;
  if (code[0] === "F" && n >= 1 && n <= 4) return 34 + n - 1;
  if (code[0] === "S" && n >= 1 && n <= 4) return 38 + n - 1;
  throw new Error(`Bad mahjong tile ${code}`);
}

function Mahjong({ d, alt }: { d: MahjongDiagram; alt: string }) {
  const slots: MjSlot[] = [];
  const kinds: number[] = [];
  d.layers.forEach((rows, z) =>
    rows.forEach((row, y) =>
      row
        .trim()
        .split(/\s+/)
        .forEach((code, x) => {
          if (code === ".") return;
          slots.push({ x, y, z });
          kinds.push(mjKind(code));
        }),
    ),
  );
  const free = mjFreeMask(
    slots,
    slots.map(() => true),
  );
  const layers = d.layers.length;
  const cols = Math.max(...slots.map((s) => s.x)) + 1;
  const rows = Math.max(...slots.map((s) => s.y)) + 1;
  const pad = 14;
  const w = pad * 2 + cols * MJ_W + (layers - 1) * MJ_DZ + 6;
  const h = pad * 2 + rows * MJ_H + (layers - 1) * MJ_DZ + 6;
  const px = (s: MjSlot) =>
    pad + (layers - 1) * MJ_DZ + s.x * MJ_W - s.z * MJ_DZ;
  const py = (s: MjSlot) =>
    pad + (layers - 1) * MJ_DZ + s.y * MJ_H - s.z * MJ_DZ;
  const order = slots
    .map((s, i) => i)
    .sort(
      (a, b) =>
        slots[a].z - slots[b].z ||
        slots[b].y - slots[a].y ||
        slots[b].x - slots[a].x,
    );
  const ring = (key: string) =>
    d.pick?.includes(key) ? C.lime : d.warn?.includes(key) ? C.orange : null;
  return (
    <Svg
      alt={alt}
      viewBox={`0 0 ${w} ${h}`}
      maxWidth={Math.min(520, Math.round(w * 1.25))}
    >
      {/* the game's Porcelain & Peony look: a blush tea-house wall, ivory tiles with bone-white sides */}
      <rect width={w} height={h} rx={16} fill="#efe2db" />
      {order.map((i) => {
        const s = slots[i];
        const x = px(s);
        const y = py(s);
        const r = ring(`${s.x},${s.y},${s.z}`);
        return (
          <g key={i}>
            <rect
              x={x + 5}
              y={y + 5}
              width={MJ_W - 2}
              height={MJ_H - 2}
              rx={5}
              fill="#b9a68a"
            />
            <rect
              x={x + 4}
              y={y + 4}
              width={MJ_W - 2}
              height={MJ_H - 2}
              rx={5}
              fill="#d9cab2"
            />
            <rect
              x={x + 2}
              y={y + 2}
              width={MJ_W - 2}
              height={MJ_H - 2}
              rx={5}
              fill="#ece2d1"
            />
            <rect
              x={x}
              y={y}
              width={MJ_W - 2}
              height={MJ_H - 2}
              rx={5}
              fill="#fffdf8"
              stroke="rgba(47,79,143,0.25)"
              strokeWidth={1}
            />
            <svg x={x + 2} y={y + 2} width={MJ_W - 6} height={MJ_H - 6}>
              <TileFace k={kinds[i]} />
            </svg>
            {d.dim !== false && !free[i] && (
              <rect
                x={x}
                y={y}
                width={MJ_W - 2}
                height={MJ_H - 2}
                rx={5}
                fill="rgba(59,42,51,0.34)"
              />
            )}
            {r && (
              <rect
                x={x - 1.5}
                y={y - 1.5}
                width={MJ_W + 1}
                height={MJ_H + 1}
                rx={6}
                fill="none"
                stroke="#3b2a33"
                strokeWidth={5.5}
              />
            )}
            {r && (
              <rect
                x={x - 1.5}
                y={y - 1.5}
                width={MJ_W + 1}
                height={MJ_H + 1}
                rx={6}
                fill="none"
                stroke={r}
                strokeWidth={3}
              />
            )}
          </g>
        );
      })}
    </Svg>
  );
}

/* ---------------- Sea Battle ---------------- */

/** Sea Battle's "Night Watch" chart (21 Nov 2026): parchment with a gold rim on the night frame, as in the game. */
export const SEA = {
  night: "#22313f",
  paper: "#ece0c2",
  gold: "#c9a45a",
  label: "#e6d6b2",
  line: "rgba(74,96,100,0.38)",
  mark: "#3c505a",
  white: "#fffdf6",
  teal: "#2f8f8a",
};

function SeaGrid({ d, alt }: { d: SeaGridDiagram; alt: string }) {
  const R = d.rows.length;
  const K = d.rows[0].length;
  const S = 32;
  const lab = 18;
  const pad = 10;
  const w = pad * 2 + lab + K * S;
  const h = pad * 2 + lab + R * S;
  const gx = pad + lab;
  const gy = pad + lab;
  const at = (r: number, c: number) => d.rows[r][c];

  let heat: number[][] | null = null;
  let hMin = 0;
  let hMax = 1;
  if (d.heat) {
    heat = d.rows.map((row) => [...row].map(() => 0));
    const blocked = (r: number, c: number) => "ox-".includes(at(r, c));
    for (const len of d.fleet ?? BS_FLEET)
      for (let r = 0; r < R; r++)
        for (let c = 0; c < K; c++)
          for (const v of [false, true]) {
            if (v ? r + len > R : c + len > K) continue;
            const cells = Array.from({ length: len }, (_, k) => [
              r + (v ? k : 0),
              c + (v ? 0 : k),
            ]);
            if (cells.some(([a, b]) => blocked(a, b))) continue;
            for (const [a, b] of cells) heat[a][b]++;
          }
    const vals = heat
      .flat()
      .filter((_, k) => !blocked(Math.floor(k / K), k % K));
    hMin = Math.min(...vals);
    hMax = Math.max(...vals);
  }

  return (
    <Svg
      alt={alt}
      viewBox={`0 0 ${w} ${h}`}
      maxWidth={Math.min(440, Math.round(w * 1.2))}
    >
      <rect width={w} height={h} rx={16} fill={SEA.night} />
      <rect x={gx} y={gy} width={K * S} height={R * S} rx={6} fill={SEA.paper} stroke={SEA.gold} strokeWidth={3} />
      {Array.from({ length: K }, (_, c) => (
        <text
          key={`c${c}`}
          x={gx + c * S + S / 2}
          y={pad + 12}
          textAnchor="middle"
          fontSize={10}
          fontWeight={700}
          fill={SEA.label}
        >
          {c + 1}
        </text>
      ))}
      {Array.from({ length: R }, (_, r) => (
        <text
          key={`r${r}`}
          x={pad + lab / 2 - 1}
          y={gy + r * S + S / 2 + 4}
          textAnchor="middle"
          fontSize={10}
          fontWeight={700}
          fill={SEA.label}
        >
          {String.fromCharCode(65 + r)}
        </text>
      ))}
      {d.rows.map((row, r) =>
        [...row].map((ch, c) => {
          const x = gx + c * S;
          const y = gy + r * S;
          const v = heat && !"ox-".includes(ch) ? heat[r][c] : null;
          return (
            <g key={`${r},${c}`}>
              {v !== null && (
                <rect
                  x={x}
                  y={y}
                  width={S}
                  height={S}
                  fill={C.orange}
                  opacity={0.06 + (0.6 * (v - hMin)) / Math.max(1, hMax - hMin)}
                />
              )}
              {ch === "+" && (
                <rect
                  x={x}
                  y={y}
                  width={S}
                  height={S}
                  fill={SEA.teal}
                  opacity={0.35}
                />
              )}
              {ch === "-" && (
                <g
                  stroke={SEA.mark}
                  strokeWidth={1.5}
                  opacity={0.6}
                  strokeLinecap="round"
                >
                  <line
                    x1={x + 11}
                    y1={y + 11}
                    x2={x + S - 11}
                    y2={y + S - 11}
                  />
                  <line
                    x1={x + S - 11}
                    y1={y + 11}
                    x2={x + 11}
                    y2={y + S - 11}
                  />
                </g>
              )}
            </g>
          );
        }),
      )}
      {Array.from({ length: K - 1 }, (_, c) => (
        <line
          key={`vl${c}`}
          x1={gx + (c + 1) * S}
          y1={gy}
          x2={gx + (c + 1) * S}
          y2={gy + R * S}
          stroke={SEA.line}
        />
      ))}
      {Array.from({ length: R - 1 }, (_, r) => (
        <line
          key={`hl${r}`}
          x1={gx}
          y1={gy + (r + 1) * S}
          x2={gx + K * S}
          y2={gy + (r + 1) * S}
          stroke={SEA.line}
        />
      ))}
      {d.boats?.map((b, i) => {
        const v = !!b.vertical;
        return (
          <svg
            key={`b${i}`}
            x={gx + b.c * S + 1}
            y={gy + b.r * S + 1}
            width={(v ? 1 : b.len) * S - 2}
            height={(v ? b.len : 1) * S - 2}
          >
            <BoatArt
              len={b.len}
              kind={d.boats!.slice(0, i).filter((o) => o.len === b.len).length}
              vertical={v}
              sunk={false}
            />
          </svg>
        );
      })}
      {d.rows.map((row, r) =>
        [...row].map((ch, c) => {
          const cx = gx + c * S + S / 2;
          const cy = gy + r * S + S / 2;
          const k = `m${r},${c}`;
          if (ch === "o")
            return (
              <circle
                key={k}
                cx={cx}
                cy={cy}
                r={S * 0.2}
                fill="none"
                stroke={SEA.white}
                strokeWidth={2}
                style={{ filter: "drop-shadow(0 0 1px #3c505a)" }}
              />
            );
          if (ch === "x")
            return (
              <g key={k}>
                <circle cx={cx} cy={cy} r={S * 0.28} fill={C.orange} />
                <circle cx={cx - 3} cy={cy - 3} r={S * 0.08} fill="#ffd2b0" />
              </g>
            );
          if (ch === "*")
            return (
              <g key={k}>
                <circle cx={cx} cy={cy} r={S * 0.36} fill="none" stroke={SEA.night} strokeWidth={5} />
                <circle
                  cx={cx}
                  cy={cy}
                  r={S * 0.36}
                  fill="none"
                  stroke={C.lime}
                  strokeWidth={3}
                />
                <circle cx={cx} cy={cy} r={3} fill={C.lime} />
              </g>
            );
          if (heat && d.numbers && !"ox-".includes(ch))
            return (
              <text
                key={k}
                x={cx}
                y={cy + 4}
                textAnchor="middle"
                fontSize={11}
                fontWeight={700}
                fill={SEA.night}
              >
                {heat[r][c]}
              </text>
            );
          return null;
        }),
      )}
    </Svg>
  );
}

/* ---------------- Mexican Train ---------------- */

/** An ivory tile with numbers instead of pips (for sets above double-six). */
function NumberTile({
  x,
  y,
  u,
  a,
  b,
  vert,
}: {
  x: number;
  y: number;
  u: number;
  a: number;
  b: number;
  vert: boolean;
}) {
  const w = vert ? u : 2 * u;
  const h = vert ? 2 * u : u;
  const num = (n: number, cx: number, cy: number) => (
    <text
      x={cx}
      y={cy + u * 0.2}
      textAnchor="middle"
      fontSize={u * 0.58}
      fontWeight={800}
      fill="#13798a"
    >
      {n}
    </text>
  );
  return (
    <g>
      <rect x={x} y={y + 2} width={w} height={h} rx={6} fill="#5e3518" />
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={6}
        fill="#f6ead0"
        stroke="#b08a5a"
        strokeWidth={1.2}
      />
      {vert ? (
        <line
          x1={x + 5}
          y1={y + u}
          x2={x + u - 5}
          y2={y + u}
          stroke="#a88457"
          strokeWidth={1.5}
          strokeLinecap="round"
        />
      ) : (
        <line
          x1={x + u}
          y1={y + 5}
          x2={x + u}
          y2={y + u - 5}
          stroke="#a88457"
          strokeWidth={1.5}
          strokeLinecap="round"
        />
      )}
      {vert
        ? [num(a, x + u / 2, y + u / 2), num(b, x + u / 2, y + 1.5 * u)]
        : [num(a, x + u / 2, y + u / 2), num(b, x + 1.5 * u, y + u / 2)]}
    </g>
  );
}

function Trains({ d, alt }: { d: TrainsDiagram; alt: string }) {
  for (const t of d.trains) {
    t.tiles.forEach((tile, i) => {
      const need = i ? t.tiles[i - 1][1] : d.engine;
      if (tile[0] !== need)
        throw new Error(
          `Trains diagram: ${tile.join("-")} can't follow ${need} in ${t.label}`,
        );
    });
  }
  const U = 26;
  const gap = 3;
  const labelH = 22;
  const rowH = labelH + 2 * U + 12;
  const top = 12;
  const stationX = 14;
  const x0 = stationX + U + 30;
  const tileW = (t: [number, number]) => (t[0] === t[1] ? U : 2 * U);
  const rowW = (tiles: [number, number][]) =>
    tiles.reduce((s, t, i) => s + tileW(t) + (i ? gap : 0), 0);
  const maxRow = Math.max(0, ...d.trains.map((t) => rowW(t.tiles)));
  const maxLabel = Math.max(0, ...d.trains.map((t) => t.label.length));
  const w = Math.max(x0 + maxRow + 44, x0 + maxLabel * 7.6 + 16);
  const h = top + d.trains.length * rowH + 4;
  const midOf = (i: number) => top + i * rowH + labelH + U;
  const stationY = h / 2 - U;
  return (
    <Svg alt={alt} viewBox={`0 0 ${w} ${h}`} maxWidth={Math.min(560, w * 1.15)}>
      <rect width={w} height={h} rx={14} fill={C.deep} />
      {d.trains.map((t, i) => (
        <path
          key={`rail${i}`}
          d={`M${stationX + U} ${stationY + U} C ${stationX + U + 18} ${stationY + U}, ${x0 - 18} ${midOf(i)}, ${x0 - 2} ${midOf(i)}`}
          fill="none"
          stroke={C.water}
          strokeWidth={7}
          strokeLinecap="round"
        />
      ))}
      <rect
        x={stationX - 6}
        y={stationY - 6}
        width={U + 12}
        height={2 * U + 12}
        rx={10}
        fill={C.water}
        stroke={C.ripple}
        strokeWidth={2}
      />
      <NumberTile
        x={stationX}
        y={stationY}
        u={U}
        a={d.engine}
        b={d.engine}
        vert
      />
      {d.trains.map((t, i) => {
        const mid = midOf(i);
        let cur = x0;
        const boxes = t.tiles.map((tile) => {
          const tw = tileW(tile);
          const dbl = tile[0] === tile[1];
          const box = {
            x: cur,
            y: dbl ? mid - U : mid - U / 2,
            w: tw,
            h: dbl ? 2 * U : U,
            tile,
            dbl,
          };
          cur += tw + gap;
          return box;
        });
        const last = boxes[boxes.length - 1];
        const endX = last ? last.x + last.w : x0 - gap;
        return (
          <g key={`t${i}`}>
            <text
              x={x0}
              y={top + i * rowH + 14}
              fontSize={13}
              fontWeight={800}
              fill={C.text}
            >
              {t.label}
            </text>
            {boxes.map((b, j) => (
              <NumberTile
                key={j}
                x={b.x}
                y={b.y}
                u={U}
                a={b.tile[0]}
                b={b.tile[1]}
                vert={b.dbl}
              />
            ))}
            {t.highlight && last && (
              <rect
                x={last.x - 4}
                y={last.y - 4}
                width={last.w + 8}
                height={last.h + 10}
                rx={8}
                fill="none"
                stroke={C.lime}
                strokeWidth={3}
                strokeDasharray="7 4"
              />
            )}
            {t.marker && (
              <g transform={`translate(${endX + 20} ${mid})`}>
                <circle
                  r={13}
                  fill={C.orange}
                  stroke={C.cream}
                  strokeWidth={2}
                />
                <rect
                  x={-7}
                  y={-5}
                  width={9}
                  height={7}
                  rx={1.5}
                  fill={C.cream}
                />
                <rect
                  x={1}
                  y={-8}
                  width={6}
                  height={10}
                  rx={1.5}
                  fill={C.cream}
                />
                <circle cx={-4} cy={4.5} r={2.4} fill={C.cream} />
                <circle cx={4} cy={4.5} r={2.4} fill={C.cream} />
              </g>
            )}
          </g>
        );
      })}
    </Svg>
  );
}

/** A guide diagram. `locale` picks the language of any fixed words drawn in it (default English). */
export function Diagram({
  spec,
  alt,
  locale = "en",
}: {
  spec: DiagramSpec;
  alt: string;
  locale?: Locale;
}) {
  const t = diagramStrings[locale];
  switch (spec.kind) {
    case "pinball":
      return <Pinball d={spec} alt={alt} t={t.pinball} />;
    case "g2048":
      return <G2048 d={spec} alt={alt} t={t.g2048} />;
    case "seabattle":
      return <SeaBattle d={spec} alt={alt} />;
    case "snake":
      return <Snake d={spec} alt={alt} />;
    case "wordsearch":
      return <WordSearch d={spec} alt={alt} />;
    case "crossword":
      return <Crossword d={spec} alt={alt} />;
    case "cards":
      return <Cards d={spec} alt={alt} />;
    case "thisorthat":
      return <ThisOrThat d={spec} alt={alt} />;
    case "mahjong":
      return <Mahjong d={spec} alt={alt} />;
    case "seagrid":
      return <SeaGrid d={spec} alt={alt} />;
    case "trains":
      return <Trains d={spec} alt={alt} />;
    case "dominoes":
      return <Dominoes d={spec} alt={alt} />;
    case "wordguess":
      return <WordGuess d={spec} alt={alt} />;
    case "ludo":
      return <Ludo d={spec} alt={alt} />;
    case "reversi":
      return <Reversi d={spec} alt={alt} />;
    case "watersort":
      return <WaterSort d={spec} alt={alt} />;
    case "nonogram":
      return <Nonogram d={spec} alt={alt} />;
    case "ttt":
      return <Ttt d={spec} alt={alt} />;
    case "chess":
      return <Chess d={spec} alt={alt} />;
    case "solitaire":
      return <Solitaire d={spec} alt={alt} t={t.solitaire} />;
    case "mines":
      return <Mines d={spec} alt={alt} />;
    case "sudoku":
      return <Sudoku d={spec} alt={alt} />;
    case "connect4":
      return <Connect4 d={spec} alt={alt} />;
    case "gomoku":
      return <Gomoku d={spec} alt={alt} />;
    case "hanafuda":
      return <Hanafuda d={spec} alt={alt} />;
    case "daifugo":
      return <DaifugoCards d={spec} alt={alt} />;
    case "tarot":
      return <TarotCards d={spec} alt={alt} />;
    case "shogi":
      return <ShogiBoard d={spec} alt={alt} />;
    case "go":
      return <GoBoard d={spec} alt={alt} />;
    case "dash":
      return <Dash d={spec} alt={alt} />;
    case "huddle":
      return <Huddle d={spec} alt={alt} />;
    case "goo":
      return <Goo d={spec} alt={alt} />;
    case "hardest":
      return <Hardest d={spec} alt={alt} />;
    case "kite":
      return <Kites d={spec} alt={alt} />;
    case "firefly":
      return <Fireflies d={spec} alt={alt} />;
    case "shadow":
      return <Shadows d={spec} alt={alt} />;
    case "domino":
      return <DominoRushPic d={spec} alt={alt} />;
    case "spotdiff":
      return <SpotDiff d={spec} alt={alt} />;
    case "hidden":
      return <Hidden d={spec} alt={alt} />;
    case "starbattle":
      return <StarBattle d={spec} alt={alt} />;
    case "tangram":
      return <Tangram d={spec} alt={alt} />;
    case "wordhive":
      return <WordHive d={spec} alt={alt} />;
    case "fruitmerge":
      return <FruitMerge d={spec} alt={alt} />;
    case "pool":
      return <Pool d={spec} alt={alt} />;
    case "penalty":
      return <Penalty d={spec} alt={alt} />;
    case "checkers":
      return <Checkers d={spec} alt={alt} t={t.checkers} />;
    case "bubble":
      return <Bubble d={spec} alt={alt} />;
    case "blocks":
      return <Blocks d={spec} alt={alt} />;
    case "jigsaw":
      return <Jigsaw d={spec} alt={alt} t={t.jigsaw} />;
    case "spacerocks":
      return <SpaceRocks d={spec} alt={alt} />;
    case "lakegolf":
      return <LakeGolf d={spec} alt={alt} />;
    case "mapquiz":
      return <MapQuiz d={spec} alt={alt} />;
    case "brickbreaker":
      return <BrickBreaker d={spec} alt={alt} />;
    case "whackamole":
      return <WhackAMole d={spec} alt={alt} />;
    case "airhockey":
      return <AirHockey d={spec} alt={alt} />;
    case "dinorun":
      return <DinoRun d={spec} alt={alt} />;
    case "pingpong":
      return <PingPong d={spec} alt={alt} />;
    case "drift":
      return <Drift d={spec} alt={alt} />;
    case "rooftop":
      return <Rooftop d={spec} alt={alt} />;
    case "seesaw":
      return <Seesaw d={spec} alt={alt} />;
    case "duet":
      return <Duet d={spec} alt={alt} />;
    case "twotruths":
      return <TwoTruths d={spec} alt={alt} />;
    case "escape":
      return <Escape d={spec} alt={alt} />;
    case "ruckus":
      return <Ruckus d={spec} alt={alt} locale={locale} />;
    case "tabletennis":
      return <TableTennis d={spec} alt={alt} />;
    case "dotsboxes":
      return <DotsBoxes d={spec} alt={alt} />;
    case "memory":
      return <Memory d={spec} alt={alt} />;
    case "crossing":
      return <Crossing d={spec} alt={alt} />;
    case "mancala":
      return <Mancala d={spec} alt={alt} t={t.mancala} />;
    case "briscola":
      return <Briscola d={spec} alt={alt} />;
    case "flags":
      return <Flags d={spec} alt={alt} />;
    case "hearts":
      return <Hearts d={spec} alt={alt} you={t.hearts.you} />;
    case "pyramid":
      return <Pyramid d={spec} alt={alt} />;
    case "letters":
      return <Letters d={spec} alt={alt} />;
    case "groups":
      return <Groups d={spec} alt={alt} />;
    case "dice":
      return <Dice d={spec} alt={alt} />;
    case "okey":
      return <Okey d={spec} alt={alt} t={t.okey} />;
    case "star":
      return <Star d={spec} alt={alt} />;
    case "backgammon":
      return <Backgammon d={spec} alt={alt} />;
  }
}
