import { coverUrl, type GameArt as Art } from "@/lib/gameCovers";

/**
 * Cover art for every game. Games with a drawn cover in
 * /public/covers show the picture; the rest fall back to the drawn SVG.
 */
/** `alt`: the game's name in words (coverAlt); leave empty only where the picture is purely decorative. */
export function GameArt({ art, priority, alt = "" }: { art: Art; priority?: boolean; alt?: string }) {
  const cover = coverUrl(art);
  if (cover) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- static export, no image optimizer
      <img
        src={cover}
        alt={alt}
        width={720}
        height={720}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        style={{
          display: "block",
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
    );
  }
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      style={{ display: "block", width: "100%", height: "100%" }}
    >
      {art === "crossword" && <Crossword />}
      {art === "sudoku" && <Sudoku />}
      {art === "minesweeper" && <Minesweeper />}
      {art === "chess" && <Chess />}
      {art === "snake" && <Snake />}
      {art === "tictactoe" && <TicTacToe />}
      {art === "wordsearch" && <WordSearch />}
      {art === "connect4" && <Connect4 />}
      {art === "bubbleshooter" && <BubbleShooter />}
      {art === "blockpuzzle" && <BlockPuzzleArt />}
      {art === "checkers" && <Checkers />}
      {art === "jigsaw" && <Jigsaw />}
      {art === "wordguess" && <WordGuess />}
      {art === "reversi" && <Reversi />}
      {art === "ludo" && <Ludo />}
      {art === "watersort" && <WaterSortArt />}
      {art === "nonograms" && <NonogramsArt />}
      {art === "dominoes" && <Dominoes />}
    </svg>
  );
}

const N = "#0A1F2B";
const L = "#C8F53B";
const T = "#1FD1C1";
const O = "#FF6B2C";
const Y = "#FFC93C";
const P = "#FF7AA8";
const W = "#EEF6EE";
const D = "#1D5470";

function Crossword() {
  const filled = [
    [0, 0],
    [1, 0],
    [2, 0],
    [3, 0],
    [1, 1],
    [1, 2],
    [0, 2],
    [2, 2],
    [3, 2],
    [3, 3],
    [3, 1],
  ];
  const letters: Record<string, string> = {
    "0,0": "L",
    "1,0": "A",
    "2,0": "K",
    "3,0": "E",
    "1,1": "R",
    "1,2": "T",
    "3,1": "A",
    "3,2": "S",
    "3,3": "Y",
  };
  return (
    <>
      <rect width="100" height="100" fill={L} />
      {Array.from({ length: 16 }, (_, i) => {
        const c = i % 4;
        const r = Math.floor(i / 4);
        const on = filled.some(([x, y]) => x === c && y === r);
        const ch = letters[`${c},${r}`];
        return (
          <g key={i}>
            <rect
              x={12 + c * 19}
              y={12 + r * 19}
              width="17"
              height="17"
              rx="3"
              fill={on ? W : N}
            />
            {ch && (
              <text
                x={12 + c * 19 + 8.5}
                y={12 + r * 19 + 13}
                textAnchor="middle"
                fontSize="11"
                fontWeight="800"
                fontFamily="var(--font-display)"
                fill={N}
              >
                {ch}
              </text>
            )}
          </g>
        );
      })}
    </>
  );
}

function Sudoku() {
  const nums = [
    "5",
    "",
    "3",
    "",
    "7",
    "",
    "",
    "9",
    "",
    "6",
    "1",
    "",
    "",
    "",
    "8",
    "4",
  ];
  return (
    <>
      <rect width="100" height="100" fill={T} />
      <rect x="10" y="10" width="80" height="80" rx="8" fill={W} />
      {nums.map((n, i) => {
        const c = i % 4;
        const r = Math.floor(i / 4);
        const hot = i === 6;
        return (
          <g key={i}>
            {hot && (
              <rect
                x={10 + c * 20 + 2}
                y={10 + r * 20 + 2}
                width="16"
                height="16"
                rx="3"
                fill={L}
              />
            )}
            {n && (
              <text
                x={10 + c * 20 + 10}
                y={10 + r * 20 + 15}
                textAnchor="middle"
                fontSize="12"
                fontWeight="800"
                fontFamily="var(--font-display)"
                fill={i % 3 === 0 ? D : N}
              >
                {n}
              </text>
            )}
          </g>
        );
      })}
      <path d="M50 10 V90 M10 50 H90" stroke={N} strokeWidth="2.5" />
      <path
        d="M30 10 V90 M70 10 V90 M10 30 H90 M10 70 H90"
        stroke={N}
        strokeWidth="0.8"
        opacity=".4"
      />
    </>
  );
}

function Minesweeper() {
  const cells = [
    "1",
    "1",
    "",
    "",
    "f",
    "2",
    "1",
    "",
    "",
    "3",
    "m",
    "1",
    "",
    "1",
    "1",
    "1",
  ];
  return (
    <>
      <rect width="100" height="100" fill={D} />
      {cells.map((v, i) => {
        const c = i % 4;
        const r = Math.floor(i / 4);
        const x = 12 + c * 19;
        const y = 12 + r * 19;
        const open = v !== "" && v !== "f";
        return (
          <g key={i}>
            <rect
              x={x}
              y={y}
              width="17"
              height="17"
              rx="3"
              fill={open ? "#11303F" : T}
            />
            {v === "f" && (
              <path
                d={`M${x + 6} ${y + 13} V${y + 4} L${x + 13} ${y + 7} L${x + 6} ${y + 10}`}
                fill={O}
                stroke={N}
                strokeWidth="1.2"
              />
            )}
            {v === "m" && (
              <>
                <circle cx={x + 8.5} cy={y + 8.5} r="5" fill={N} />
                <circle cx={x + 7} cy={y + 7} r="1.4" fill={W} />
              </>
            )}
            {open && v !== "m" && (
              <text
                x={x + 8.5}
                y={y + 13}
                textAnchor="middle"
                fontSize="11"
                fontWeight="800"
                fontFamily="var(--font-display)"
                fill={v === "1" ? L : v === "2" ? Y : O}
              >
                {v}
              </text>
            )}
          </g>
        );
      })}
    </>
  );
}

function Chess() {
  return (
    <>
      <rect width="100" height="100" fill={T} />
      {[0, 1, 2, 3, 4].map((c) => (
        <g key={c}>
          <rect
            x={c * 20}
            y="72"
            width="20"
            height="14"
            fill={c % 2 ? "#0E8A80" : W}
          />
          <rect
            x={c * 20}
            y="86"
            width="20"
            height="14"
            fill={c % 2 ? W : "#0E8A80"}
          />
        </g>
      ))}
      <rect x="48.5" y="10" width="3" height="12" rx="1" fill={N} />
      <rect x="45" y="13.5" width="10" height="3" rx="1" fill={N} />
      <circle cx="50" cy="28" r="7" fill={N} />
      <path d="M42 66 L45 34 H55 L58 66 Z" fill={N} />
      <rect x="36" y="64" width="28" height="8" rx="3" fill={N} />
      <path
        d="M22 72 V60 q0 -6 5 -8 l-2 -4 q6 -2 9 4 q2 6 -2 8 V72 Z"
        fill={W}
        stroke={N}
        strokeWidth="1.5"
      />
      <circle cx="78" cy="56" r="5" fill={W} stroke={N} strokeWidth="1.5" />
      <path
        d="M73 72 L75 60 H81 L83 72 Z"
        fill={W}
        stroke={N}
        strokeWidth="1.5"
      />
    </>
  );
}

function Snake() {
  return (
    <>
      <rect width="100" height="100" fill={N} />
      <path
        d="M0 25H100M0 50H100M0 75H100M25 0V100M50 0V100M75 0V100"
        stroke="#1E4456"
        strokeWidth="1"
      />
      <path
        d="M14 80 H40 V56 H70 V30 H52"
        fill="none"
        stroke={L}
        strokeWidth="11"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="52" cy="30" r="8" fill={L} />
      <circle cx="49" cy="27" r="1.8" fill={N} />
      <circle cx="49" cy="33" r="1.8" fill={N} />
      <path
        d="M44 30 h-5 m0 0 l-3 -2 m3 2 l-3 2"
        stroke={O}
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="26" cy="24" r="6" fill={O} />
      <path
        d="M26 18 q2 -5 6 -5"
        stroke={L}
        strokeWidth="1.8"
        fill="none"
        strokeLinecap="round"
      />
    </>
  );
}

function TicTacToe() {
  return (
    <>
      <rect width="100" height="100" fill={P} />
      <path
        d="M38 14 V86 M62 14 V86 M14 38 H86 M14 62 H86"
        stroke={N}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M19 19 L31 31 M31 19 L19 31 M69 69 L81 81 M81 69 L69 81 M44 44 L56 56 M56 44 L44 56"
        stroke={W}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx="75" cy="25" r="7" fill="none" stroke={L} strokeWidth="5" />
      <circle cx="25" cy="75" r="7" fill="none" stroke={L} strokeWidth="5" />
      <path
        d="M14 14 L86 86"
        stroke={Y}
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="4 5"
      />
    </>
  );
}

function WordSearch() {
  const grid = ["GAME", "LAKE", "PLAY", "DIVE"];
  return (
    <>
      <rect width="100" height="100" fill={Y} />
      <rect
        x="12"
        y="31"
        width="76"
        height="18"
        rx="9"
        fill={T}
        opacity=".85"
      />
      <rect
        x="19"
        y="10"
        width="13"
        height="80"
        rx="6.5"
        fill={P}
        opacity=".7"
      />
      {grid.map((row, r) =>
        row.split("").map((ch, c) => (
          <text
            key={`${r}-${c}`}
            x={25 + c * 17}
            y={24 + r * 19}
            textAnchor="middle"
            fontSize="13"
            fontWeight="800"
            fontFamily="var(--font-display)"
            fill={N}
          >
            {ch}
          </text>
        )),
      )}
    </>
  );
}

function Connect4() {
  const pieces = [
    ["", "", "", ""],
    ["", L, O, ""],
    [L, O, L, O],
  ];
  return (
    <>
      <rect width="100" height="100" fill={Y} />
      <path
        d="M36 4 v8 M42 2 v10 M48 4 v8"
        stroke={N}
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity=".5"
      />
      <circle cx="42" cy="20" r="7" fill={L} stroke={N} strokeWidth="1.5" />
      <rect x="12" y="32" width="76" height="58" rx="8" fill={D} />
      <rect x="8" y="88" width="84" height="6" rx="3" fill={N} />
      {pieces.map((row, r) =>
        row.map((col, c) => (
          <circle
            key={`${r}-${c}`}
            cx={26 + c * 16}
            cy={46 + r * 15}
            r="6.5"
            fill={col || N}
          />
        )),
      )}
    </>
  );
}

function BubbleShooter() {
  const bubbles: [number, number, string][] = [
    [14, 12, P],
    [30, 12, Y],
    [46, 12, P],
    [62, 12, L],
    [78, 12, Y],
    [94, 12, T],
    [22, 26, Y],
    [38, 26, P],
    [54, 26, L],
    [70, 26, L],
    [86, 26, O],
    [30, 40, T],
    [46, 40, O],
    [62, 40, L],
  ];
  return (
    <>
      <rect width="100" height="100" fill={D} />
      <rect width="100" height="4" fill="#8a5a2b" />
      {bubbles.map(([x, y, c]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="7.6" fill={c} />
          <ellipse
            cx={x - 2.6}
            cy={y - 3}
            rx="2.6"
            ry="1.4"
            fill={W}
            opacity="0.75"
            transform={`rotate(-30 ${x - 2.6} ${y - 3})`}
          />
        </g>
      ))}
      <path
        d="M50 82 L37 62"
        stroke={W}
        strokeWidth="1.6"
        strokeDasharray="1.6 2.6"
        strokeLinecap="round"
      />
      <path
        d="M37 62 L30 52"
        stroke={W}
        strokeWidth="1.6"
        strokeDasharray="1.6 2.6"
        strokeLinecap="round"
        opacity="0.5"
      />
      <ellipse cx="50" cy="91" rx="20" ry="7" fill="#4f9c2a" />
      <circle cx="50" cy="82" r="7.6" fill={O} />
      <ellipse
        cx="47.4"
        cy="79"
        rx="2.6"
        ry="1.4"
        fill={W}
        opacity="0.75"
        transform="rotate(-30 47.4 79)"
      />
      <circle cx="74" cy="88" r="5" fill={P} />
    </>
  );
}

function BlockPuzzleArt() {
  // a corner of the pond with wooden blocks, one row about to clear, and a piece hovering above
  const filled: Record<string, string> = {
    "0,3": O,
    "0,4": O,
    "1,0": T,
    "1,4": O,
    "2,0": L,
    "2,1": L,
    "2,2": L,
    "2,3": L,
    "2,4": L,
    "3,0": T,
    "3,3": P,
    "4,0": T,
    "4,1": Y,
    "4,3": P,
    "4,4": P,
  };
  return (
    <>
      <rect width="100" height="100" fill={T} />
      <path d="M0 78 Q25 72 50 78 T100 78 V100 H0 Z" fill={D} opacity=".35" />
      <rect x="14" y="26" width="72" height="72" rx="8" fill={N} />
      {Array.from({ length: 25 }, (_, i) => {
        const r = Math.floor(i / 5);
        const c = i % 5;
        const col = filled[`${r},${c}`];
        return (
          <rect
            key={i}
            x={18 + c * 13.2}
            y={30 + r * 13.2}
            width="11.6"
            height="11.6"
            rx="3"
            fill={col ?? W}
            opacity={col ? 1 : 0.12}
            stroke={col ? N : "none"}
            strokeWidth=".8"
          />
        );
      })}
      <rect
        x="16"
        y="56"
        width="68"
        height="15.6"
        rx="4"
        fill="none"
        stroke={W}
        strokeWidth="1.6"
        strokeDasharray="3 2"
      />
      <g transform="translate(40 3) rotate(-8)">
        {[
          [0, 0],
          [1, 0],
          [1, 1],
        ].map(([x, y]) => (
          <rect
            key={`${x}${y}`}
            x={x * 12}
            y={y * 12}
            width="11"
            height="11"
            rx="3"
            fill={Y}
            stroke={N}
            strokeWidth="1.2"
          />
        ))}
      </g>
    </>
  );
}

function Checkers() {
  return (
    <>
      <rect width="100" height="100" fill={T} />
      {[0, 1, 2, 3, 4].map((c) =>
        [0, 1].map((r) => (
          <rect
            key={`${c}-${r}`}
            x={c * 20}
            y={64 + r * 18}
            width="20"
            height="18"
            fill={(c + r) % 2 ? "#17707F" : "#D2A46B"}
          />
        )),
      )}
      <ellipse cx="34" cy="60" rx="17" ry="6" fill={N} opacity=".25" />
      <ellipse cx="34" cy="55" rx="17" ry="7" fill="#2F8A3A" />
      <path
        d="M34 50 L37 41.5 A17 9 0 1 1 31 41.5 Z"
        fill={L}
        stroke={N}
        strokeWidth="1.5"
      />
      <ellipse cx="66" cy="48" rx="17" ry="7" fill="#45250F" />
      <ellipse
        cx="66"
        cy="43"
        rx="17"
        ry="8"
        fill="#8A5530"
        stroke={N}
        strokeWidth="1.5"
      />
      <ellipse
        cx="66"
        cy="43"
        rx="10"
        ry="4.5"
        fill="none"
        stroke="#45250F"
        strokeWidth="1"
      />
      <path
        d="M56 38 L54 22 L61 29 L66 18 L71 29 L78 22 L76 38 Z"
        fill={Y}
        stroke={N}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="66" cy="18" r="2.4" fill={P} stroke={N} strokeWidth="1" />
    </>
  );
}

function Jigsaw() {
  const piece = (x: number, y: number, fill: string) => <rect x={x} y={y} width="30" height="30" fill={fill} stroke={N} strokeWidth="1.6" />;
  const knob = (cx: number, cy: number, fill: string, vertical: boolean) => (
    <>
      <circle cx={cx} cy={cy} r="5.5" fill={fill} stroke={N} strokeWidth="1.6" />
      <rect x={vertical ? cx - 4.2 : cx - 6} y={vertical ? cy - 6 : cy - 4.2} width={vertical ? 8.4 : 6} height={vertical ? 6 : 8.4} fill={fill} />
    </>
  );
  return (
    <>
      <rect width="100" height="100" fill={T} />
      <path d="M-4 90 q12 -6 24 0 t24 0 t24 0 t24 0 t24 0" stroke={W} strokeWidth="1.6" fill="none" opacity=".35" />
      <rect x="15" y="19" width="66" height="66" rx="5" fill={N} opacity=".28" />
      {piece(18, 22, Y)}
      {piece(48, 22, O)}
      {piece(18, 52, P)}
      {knob(52.5, 37, Y, false)}
      {knob(33, 56.5, Y, true)}
      {knob(63, 52.5, O, true)}
      <rect x="48" y="52" width="30" height="30" fill={D} stroke={W} strokeWidth="1.3" strokeDasharray="3 2.5" />
      <g transform="translate(62 48) rotate(14)">
        <rect x="3" y="5" width="30" height="30" rx="2" fill={N} opacity=".3" />
        <rect x="0" y="0" width="30" height="30" fill={L} stroke={N} strokeWidth="1.6" />
        <circle cx="11" cy="14" r="2.2" fill={N} />
        <circle cx="19" cy="14" r="2.2" fill={N} />
        <path d="M10 20 q5 4.5 10 0" stroke={N} strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </g>
    </>
  );
}

function WordGuess() {
  const rows: [string, string][] = [
    ["STARE", "t-t-t"],
    ["LAKES", "ooooo"],
  ];
  const fill = (m: string) => (m === "o" ? O : m === "t" ? T : D);
  return (
    <>
      <rect width="100" height="100" fill={L} />
      {rows.map(([word, marks], r) =>
        word.split("").map((ch, c) => (
          <g key={`${r}-${c}`}>
            <rect
              x={9 + c * 17}
              y={22 + r * 20}
              width="15"
              height="17"
              rx="3.5"
              fill={fill(marks[c])}
            />
            <text
              x={9 + c * 17 + 7.5}
              y={22 + r * 20 + 12.5}
              textAnchor="middle"
              fontSize="11"
              fontWeight="800"
              fontFamily="var(--font-display)"
              fill={marks[c] === "-" ? W : N}
            >
              {ch}
            </text>
          </g>
        )),
      )}
      {[0, 1, 2, 3, 4].map((c) => (
        <rect
          key={c}
          x={9 + c * 17}
          y={62}
          width="15"
          height="17"
          rx="3.5"
          fill="none"
          stroke={N}
          strokeWidth="1.6"
          opacity=".45"
        />
      ))}
    </>
  );
}

function Reversi() {
  // a 4×4 corner of the water-tile board: green lily pads vs pink water lilies, one mid-flip
  const discs: [number, number, "pad" | "lotus" | "flip"][] = [
    [0, 1, "pad"],
    [1, 1, "lotus"],
    [1, 2, "pad"],
    [2, 1, "pad"],
    [2, 2, "flip"],
    [2, 3, "lotus"],
    [3, 2, "lotus"],
  ];
  const cell = 19;
  const x0 = 13;
  const y0 = 16;
  return (
    <>
      <rect width="100" height="100" fill={T} />
      <rect x="8" y="11" width="84" height="84" rx="9" fill="#8a6234" />
      <rect x="11" y="14" width="78" height="78" rx="7" fill="#083a46" />
      {Array.from({ length: 16 }, (_, k) => (
        <rect
          key={k}
          x={x0 + (k % 4) * cell}
          y={y0 + Math.floor(k / 4) * cell}
          width={cell - 2}
          height={cell - 2}
          rx="4"
          fill={(Math.floor(k / 4) + k) % 2 ? "#2394a3" : "#3fb7bf"}
        />
      ))}
      {discs.map(([r, c, kind]) => {
        const cx = x0 + c * cell + (cell - 2) / 2;
        const cy = y0 + r * cell + (cell - 2) / 2;
        if (kind === "pad")
          return (
            <path
              key={`${r}-${c}`}
              d={`M${cx} ${cy} L${cx + 1.6} ${cy - 7} A7 7 0 1 1 ${cx - 1.6} ${cy - 7} Z`}
              fill="#6fcf3f"
              stroke={N}
              strokeWidth="1"
            />
          );
        if (kind === "flip")
          return (
            <ellipse
              key={`${r}-${c}`}
              cx={cx}
              cy={cy - 3}
              rx="2.6"
              ry="7.4"
              fill={P}
              stroke={N}
              strokeWidth="1"
            />
          );
        return (
          <g key={`${r}-${c}`}>
            <circle cx={cx} cy={cy} r="7" fill={P} stroke={N} strokeWidth="1" />
            <circle cx={cx} cy={cy} r="2.4" fill={Y} />
          </g>
        );
      })}
      <circle
        cx={x0 + 3 * cell + 8.5}
        cy={y0 + cell + 8.5}
        r="2.4"
        fill={W}
        opacity="0.85"
      />
      <circle
        cx={x0 + 8.5}
        cy={y0 + 3 * cell + 8.5}
        r="2.4"
        fill={W}
        opacity="0.85"
      />
    </>
  );
}

function Ludo() {
  const corners: [number, number, string][] = [
    [8, 8, P],
    [58, 8, L],
    [58, 58, Y],
    [8, 58, "#3FB2F5"],
  ];
  const pads: [number, number][] = [];
  for (let k = 0; k < 6; k++) {
    const a = 9 + k * 6;
    const b = 61 + k * 6;
    pads.push(
      [45, a],
      [55, a],
      [45, b],
      [55, b],
      [a, 45],
      [a, 55],
      [b, 45],
      [b, 55],
    );
  }
  return (
    <>
      <rect width="100" height="100" fill={T} />
      <rect x="4" y="4" width="92" height="92" rx="8" fill={D} />
      {corners.map(([x, y, c]) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width="34" height="34" rx="7" fill={c} />
          <rect
            x={x + 6}
            y={y + 6}
            width="22"
            height="22"
            rx="9"
            fill="#5FD8F0"
          />
          <circle cx={x + 17} cy={y + 17} r="6" fill="#5FA772" />
        </g>
      ))}
      {pads.map(([x, y], k) => (
        <circle key={k} cx={x} cy={y} r="2.6" fill="#7BC78A" />
      ))}
      <polygon points="42,42 58,42 50,50" fill={L} />
      <polygon points="58,42 58,58 50,50" fill={Y} />
      <polygon points="42,58 58,58 50,50" fill="#3FB2F5" />
      <polygon points="42,42 42,58 50,50" fill={P} />
      <circle cx="25" cy="25" r="7" fill={W} stroke={N} strokeWidth="1.5" />
      <circle cx="22.5" cy="23.5" r="1.6" fill={N} />
      <circle cx="27.5" cy="23.5" r="1.6" fill={N} />
      <rect
        x="62"
        y="64"
        width="22"
        height="22"
        rx="5"
        fill={W}
        stroke={N}
        strokeWidth="1.5"
        transform="rotate(-12 73 75)"
      />
      {[
        [68, 70],
        [78, 70],
        [73, 75],
        [68, 80],
        [78, 80],
      ].map(([x, y]) => (
        <circle
          key={`${x}${y}`}
          cx={x}
          cy={y}
          r="1.9"
          fill={N}
          transform="rotate(-12 73 75)"
        />
      ))}
    </>
  );
}

function WaterSortArt() {
  // three glass jars on the lake: one sorted with a lily cork, one mid-pour, one waiting
  const jar = (x: number, layers: string[], tilt = 0, cork = false) => (
    <g transform={`translate(${x} 34) rotate(${tilt} 9 0)`}>
      {layers.map((c, k) => (
        <rect
          key={k}
          x="1.5"
          y={46 - (k + 1) * 11}
          width="15"
          height="11"
          fill={c}
        />
      ))}
      <path
        d="M0 0 V40 a9 9 0 0 0 18 0 V0"
        fill="none"
        stroke={W}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <rect x="-2" y="-2" width="22" height="3.5" rx="1.6" fill={W} />
      <rect x="4" y="6" width="2" height="22" rx="1" fill={W} opacity=".4" />
      {cork && (
        <>
          <ellipse cx="9" cy="-4" rx="12" ry="4.5" fill="#2E9E4F" />
          <ellipse cx="9" cy="-5" rx="10.5" ry="3.6" fill={L} />
          <circle cx="5" cy="-6" r="2.2" fill={P} />
        </>
      )}
    </g>
  );
  return (
    <>
      <rect width="100" height="100" fill={D} />
      <path d="M0 82 Q25 76 50 82 T100 82 V100 H0 Z" fill={T} opacity=".35" />
      <ellipse cx="50" cy="90" rx="44" ry="5" fill={N} opacity=".35" />
      {jar(12, [O, O, O, O], 0, true)}
      {jar(41, [P, P, Y])}
      {jar(70, [T, Y, T])}
      <path
        d="M51 23 V47"
        stroke={Y}
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <g transform="translate(52 21) rotate(-112)">
        <rect x="-7.5" y="0" width="15" height="9" fill={Y} />
        <path
          d="M-9 0 V24 a9 9 0 0 0 18 0 V0"
          fill="none"
          stroke={W}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <rect x="-11" y="-2" width="22" height="3.5" rx="1.6" fill={W} />
      </g>
    </>
  );
}

function NonogramsArt() {
  // a paper grid on the lake: number clues, a heart half drawn in lake ink, a few crosses
  const drawn = new Set([
    "0,1",
    "0,3",
    "1,0",
    "1,1",
    "1,2",
    "1,3",
    "1,4",
    "2,0",
    "2,1",
    "2,2",
    "2,3",
    "2,4",
    "3,1",
    "3,2",
  ]);
  const crossed = new Set(["0,0", "0,2", "0,4", "3,0", "4,0", "4,1"]);
  const colClues = ["2", "4", "4", "4", "2"];
  const rowClues = ["1\u20021", "5", "5", "3", "1"];
  return (
    <>
      <rect width="100" height="100" fill={T} />
      <path d="M0 80 Q25 74 50 80 T100 80 V100 H0 Z" fill={D} opacity=".35" />
      <rect x="10" y="10" width="82" height="82" rx="8" fill={W} />
      <rect x="12" y="12" width="20" height="20" rx="3" fill="#E1F1E8" />
      {[0, 1, 2, 3, 4].map((r) =>
        [0, 1, 2, 3, 4].map((c) => {
          const k = `${r},${c}`;
          const x = 32 + c * 11.6;
          const y = 32 + r * 11.6;
          return (
            <g key={k}>
              <rect
                x={x}
                y={y}
                width="11.6"
                height="11.6"
                fill="#FFFFFF"
                stroke={D}
                strokeOpacity=".25"
                strokeWidth=".6"
              />
              {drawn.has(k) && (
                <rect
                  x={x + 1}
                  y={y + 1}
                  width="9.6"
                  height="9.6"
                  rx="1.6"
                  fill={N}
                />
              )}
              {crossed.has(k) && (
                <path
                  d={`M${x + 3.5} ${y + 3.5} L${x + 8.1} ${y + 8.1} M${x + 8.1} ${y + 3.5} L${x + 3.5} ${y + 8.1}`}
                  stroke="#8FA7B1"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
              )}
            </g>
          );
        }),
      )}
      {colClues.map((n, c) => (
        <text
          key={`c${c}`}
          x={37.8 + c * 11.6}
          y="28"
          textAnchor="middle"
          fontSize="7.5"
          fontWeight="800"
          fill={N}
        >
          {n}
        </text>
      ))}
      {rowClues.map((n, r) => (
        <text
          key={`r${r}`}
          x="29"
          y={40.5 + r * 11.6}
          textAnchor="end"
          fontSize="7.5"
          fontWeight="800"
          fill={N}
        >
          {n}
        </text>
      ))}
      <path d="M16.5 20 l3 -3 l3 3 l3 -3 l3 3 l-6 6 z" fill="#E8484A" />
      <circle cx="80" cy="80" r="9" fill={L} stroke={N} strokeWidth="1.6" />
      <path
        d="M76 80 l3 3 l5.5 -6"
        stroke={N}
        strokeWidth="2.2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  );
}

function Dominoes() {
  const pip = (cx: number, cy: number) => (
    <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.6" fill={D} />
  );
  return (
    <>
      <rect width="100" height="100" fill={T} />
      <ellipse cx="50" cy="84" rx="44" ry="10" fill={N} opacity=".18" />
      <g transform="rotate(-14 34 50)">
        <rect x="20" y="22" width="28" height="56" rx="6" fill="#8A5530" />
        <rect
          x="20"
          y="19"
          width="28"
          height="56"
          rx="6"
          fill={W}
          stroke={N}
          strokeWidth="1.5"
        />
        <path d="M24 47 H44" stroke={N} strokeWidth="1.5" />
        {[pip(27, 26), pip(41, 26), pip(27, 33), pip(41, 33), pip(27, 40), pip(41, 40)]}
        {[pip(27, 54), pip(41, 54), pip(34, 61), pip(27, 68), pip(41, 68)]}
      </g>
      <g transform="rotate(10 66 54)">
        <rect x="52" y="30" width="28" height="56" rx="6" fill="#8A5530" />
        <rect
          x="52"
          y="27"
          width="28"
          height="56"
          rx="6"
          fill={W}
          stroke={N}
          strokeWidth="1.5"
        />
        <path d="M56 55 H76" stroke={N} strokeWidth="1.5" />
        {[pip(59, 35), pip(73, 48), pip(66, 41.5)]}
        {[pip(59, 62), pip(73, 62), pip(59, 76), pip(73, 76)]}
      </g>
      <circle cx="66" cy="55" r="1.8" fill={Y} />
      <path d="M12 16 q4 -5 8 0 q4 5 8 0" stroke={L} strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </>
  );
}
