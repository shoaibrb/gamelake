/**
 * Block Puzzle: drop polyomino pieces on a 9×9 board. Full rows, columns and
 * 3×3 boxes clear. Three pieces are dealt at a time; the game ends when none of
 * the pieces left in the tray fits anywhere.
 */
import { mulberry32 } from "../cards/cards";

export const N = 9;
export type Mode = "easy" | "medium" | "hard" | "daily";
/** A piece: its cells as [row, col] from its top-left corner, a colour and a shape name. */
export type Piece = {
  id: number;
  shape: string;
  cells: [number, number][];
  h: number;
  w: number;
  color: number;
};
export type State = {
  /** 81 cells, 0 = empty, otherwise the colour (1–6) of the block sitting there. */
  board: number[];
  /** The tray: three slots, null once a piece has been placed. */
  tray: (Piece | null)[];
  score: number;
  /** Consecutive clearing moves (with a little grace, see `place`). */
  streak: number;
  /** Placements since the last clear, for the streak grace. */
  dry: number;
  /** Trays dealt so far (the daily sequence is seeded on this). */
  deals: number;
  nextId: number;
  seed: number;
  mode: Mode;
  moves: number;
  lines: number;
};

/* ---------------- Shapes ---------------- */

type Base = { name: string; rows: string[]; size: "s" | "m" | "l" | "x" };
/** Each base shape in one orientation; rotations/mirrors are generated. "x" = awkward. */
const BASES: Base[] = [
  { name: "dot", rows: ["#"], size: "s" },
  { name: "i2", rows: ["##"], size: "s" },
  { name: "i3", rows: ["###"], size: "s" },
  { name: "v3", rows: ["#.", "##"], size: "s" },
  { name: "i4", rows: ["####"], size: "m" },
  { name: "o4", rows: ["##", "##"], size: "m" },
  { name: "t4", rows: ["###", ".#."], size: "m" },
  { name: "l4", rows: ["#.", "#.", "##"], size: "m" },
  { name: "s4", rows: [".##", "##."], size: "x" },
  { name: "i5", rows: ["#####"], size: "l" },
  { name: "v5", rows: ["#..", "#..", "###"], size: "l" },
  { name: "u5", rows: ["#.#", "###"], size: "x" },
  { name: "p5", rows: ["##", "##", "#."], size: "l" },
  { name: "x5", rows: [".#.", "###", ".#."], size: "x" },
  { name: "t5", rows: ["###", ".#.", ".#."], size: "x" },
  { name: "d2", rows: ["#.", ".#"], size: "x" },
];

type Shape = {
  name: string;
  size: Base["size"];
  cells: [number, number][];
  h: number;
  w: number;
};

function norm(cells: [number, number][]): [number, number][] {
  const r0 = Math.min(...cells.map((c) => c[0]));
  const c0 = Math.min(...cells.map((c) => c[1]));
  return cells
    .map(([r, c]) => [r - r0, c - c0] as [number, number])
    .sort((a, b) => a[0] - b[0] || a[1] - b[1]);
}
const keyOf = (cells: [number, number][]) =>
  cells.map((c) => c.join(",")).join(";");

/** Every distinct orientation of every base shape. */
export const SHAPES: Shape[] = (() => {
  const out: Shape[] = [];
  for (const b of BASES) {
    let cells: [number, number][] = [];
    b.rows.forEach((row, r) =>
      [...row].forEach((ch, c) => ch === "#" && cells.push([r, c])),
    );
    const seen = new Set<string>();
    for (let m = 0; m < 2; m++) {
      for (let k = 0; k < 4; k++) {
        const nc = norm(cells);
        const key = keyOf(nc);
        if (!seen.has(key)) {
          seen.add(key);
          out.push({
            name: b.name,
            size: b.size,
            cells: nc,
            h: Math.max(...nc.map((c) => c[0])) + 1,
            w: Math.max(...nc.map((c) => c[1])) + 1,
          });
        }
        cells = cells.map(([r, c]) => [c, -r]); // rotate 90°
      }
      cells = cells.map(([r, c]) => [r, -c]); // mirror
    }
  }
  return out;
})();

/** How often each size class comes up per mode (spread evenly over that class's orientations). */
const WEIGHTS: Record<Mode, Record<Base["size"], number>> = {
  easy: { s: 46, m: 36, l: 14, x: 4 },
  medium: { s: 30, m: 38, l: 20, x: 12 },
  hard: { s: 16, m: 34, l: 26, x: 24 },
  daily: { s: 30, m: 38, l: 20, x: 12 },
};

function pickShape(mode: Mode, rand: () => number): Shape {
  const w = WEIGHTS[mode];
  let x = rand() * (w.s + w.m + w.l + w.x);
  let size: Base["size"] = "x";
  for (const k of ["s", "m", "l", "x"] as const) {
    if (x < w[k]) {
      size = k;
      break;
    }
    x -= w[k];
  }
  // pick a base of that size first (so shapes with many orientations aren't over-represented), then an orientation
  const bases = BASES.filter((b) => b.size === size);
  const base = bases[Math.floor(rand() * bases.length)];
  const orients = SHAPES.filter((s) => s.name === base.name);
  return orients[Math.floor(rand() * orients.length)];
}

/* ---------------- Board helpers ---------------- */

export function fits(
  board: number[],
  p: Pick<Piece, "cells">,
  r: number,
  c: number,
): boolean {
  for (const [dr, dc] of p.cells) {
    const rr = r + dr;
    const cc = c + dc;
    if (rr < 0 || cc < 0 || rr >= N || cc >= N || board[rr * N + cc])
      return false;
  }
  return true;
}

export function canPlaceAnywhere(
  board: number[],
  p: Pick<Piece, "cells" | "h" | "w">,
): boolean {
  for (let r = 0; r <= N - p.h; r++)
    for (let c = 0; c <= N - p.w; c++) if (fits(board, p, r, c)) return true;
  return false;
}

/** Rows, columns and boxes that are full on this board. Box k = 3×3 box k (0 top-left … 8 bottom-right). */
export type Lines = { rows: number[]; cols: number[]; boxes: number[] };

export function fullLines(board: number[]): Lines {
  const rows: number[] = [];
  const cols: number[] = [];
  const boxes: number[] = [];
  for (let i = 0; i < N; i++) {
    let rf = true;
    let cf = true;
    let bf = true;
    for (let j = 0; j < N; j++) {
      if (!board[i * N + j]) rf = false;
      if (!board[j * N + i]) cf = false;
      const br = Math.floor(i / 3) * 3 + Math.floor(j / 3);
      const bc = (i % 3) * 3 + (j % 3);
      if (!board[br * N + bc]) bf = false;
    }
    if (rf) rows.push(i);
    if (cf) cols.push(i);
    if (bf) boxes.push(i);
  }
  return { rows, cols, boxes };
}

export const lineCount = (l: Lines) =>
  l.rows.length + l.cols.length + l.boxes.length;

export function lineCells(l: Lines): Set<number> {
  const s = new Set<number>();
  for (const r of l.rows) for (let c = 0; c < N; c++) s.add(r * N + c);
  for (const c of l.cols) for (let r = 0; r < N; r++) s.add(r * N + c);
  for (const b of l.boxes)
    for (let k = 0; k < 9; k++)
      s.add(
        (Math.floor(b / 3) * 3 + Math.floor(k / 3)) * N + (b % 3) * 3 + (k % 3),
      );
  return s;
}

/** Board after dropping the piece (before clearing), the lines it completes and the cells they clear. */
export function preview(board: number[], p: Piece, r: number, c: number) {
  const b = board.slice();
  for (const [dr, dc] of p.cells) b[(r + dr) * N + c + dc] = p.color;
  const lines = fullLines(b);
  const cleared = lineCells(lines);
  const after = b.slice();
  for (const i of cleared) after[i] = 0;
  return { placed: b, lines, cleared, after };
}

/** Points for clearing `n` lines at once: 20, 50, 90, 140… then × the streak multiplier. */
export const clearPoints = (n: number) => (n ? (10 * n * (n + 3)) / 2 : 0);
export const streakMult = (streak: number) =>
  Math.min(4, 1 + 0.5 * Math.max(0, streak - 1));
/** A streak survives this many placements in a row that clear nothing. */
export const STREAK_GRACE = 2;

export type Placed = {
  s: State;
  lines: Lines;
  cleared: Set<number>;
  gained: number;
  streak: number;
  dealt: boolean;
};

export function place(
  s: State,
  slot: number,
  r: number,
  c: number,
): Placed | null {
  const p = s.tray[slot];
  if (!p || !fits(s.board, p, r, c)) return null;
  const pv = preview(s.board, p, r, c);
  const n = lineCount(pv.lines);
  let streak = s.streak;
  let dry = s.dry;
  if (n) {
    streak = dry <= STREAK_GRACE ? streak + 1 : 1;
    dry = 0;
  } else {
    dry++;
    if (dry > STREAK_GRACE) streak = 0;
  }
  const gained =
    p.cells.length + Math.round(clearPoints(n) * streakMult(n ? streak : 0));
  const tray = s.tray.map((x, k) => (k === slot ? null : x));
  let next: State = {
    ...s,
    board: pv.after,
    tray,
    score: s.score + gained,
    streak,
    dry,
    moves: s.moves + 1,
    lines: s.lines + n,
  };
  let dealt = false;
  if (tray.every((x) => !x)) {
    next = deal(next);
    dealt = true;
  }
  return {
    s: next,
    lines: pv.lines,
    cleared: pv.cleared,
    gained,
    streak: n ? streak : 0,
    dealt,
  };
}

/* ---------------- Dealing ---------------- */

/**
 * Can these pieces all be placed, one after another, in some order? Tries every order with a
 * quick greedy placement (the most lines cleared, then the most snug spot). Good enough to keep
 * Easy free of hopeless trays without a full search.
 */
export function allPlaceable(board: number[], pieces: Piece[]): boolean {
  const orders =
    pieces.length === 3
      ? [
          [0, 1, 2],
          [0, 2, 1],
          [1, 0, 2],
          [1, 2, 0],
          [2, 0, 1],
          [2, 1, 0],
        ]
      : pieces.length === 2
        ? [
            [0, 1],
            [1, 0],
          ]
        : [[0]];
  for (const o of orders) {
    let b = board;
    let ok = true;
    for (const k of o) {
      const best = bestSpot(b, pieces[k]);
      if (!best) {
        ok = false;
        break;
      }
      b = preview(b, pieces[k], best.r, best.c).after;
    }
    if (ok) return true;
  }
  return false;
}

function bestSpot(board: number[], p: Piece): { r: number; c: number } | null {
  let best: { r: number; c: number; v: number } | null = null;
  for (let r = 0; r <= N - p.h; r++)
    for (let c = 0; c <= N - p.w; c++) {
      if (!fits(board, p, r, c)) continue;
      const pv = preview(board, p, r, c);
      const v =
        lineCount(pv.lines) * 50 +
        snug(pv.placed, p, r, c) -
        holes(pv.after) * 6;
      if (!best || v > best.v) best = { r, c, v };
    }
  return best;
}

/** How many sides of the piece touch a wall or a block. */
function snug(board: number[], p: Piece, r: number, c: number): number {
  const own = new Set(p.cells.map(([dr, dc]) => (r + dr) * N + c + dc));
  let n = 0;
  for (const [dr, dc] of p.cells) {
    for (const [ar, ac] of [
      [-1, 0],
      [1, 0],
      [0, -1],
      [0, 1],
    ]) {
      const rr = r + dr + ar;
      const cc = c + dc + ac;
      if (rr < 0 || cc < 0 || rr >= N || cc >= N) n++;
      else if (board[rr * N + cc] && !own.has(rr * N + cc)) n++;
    }
  }
  return n;
}

/** Empty cells boxed in on all four sides: only a single dot could ever fill them. */
export function holes(board: number[]): number {
  let n = 0;
  for (let i = 0; i < N * N; i++) {
    if (board[i]) continue;
    const r = Math.floor(i / N);
    const c = i % N;
    const shut = (rr: number, cc: number) =>
      rr < 0 || cc < 0 || rr >= N || cc >= N || !!board[rr * N + cc];
    if (shut(r - 1, c) && shut(r + 1, c) && shut(r, c - 1) && shut(r, c + 1))
      n++;
  }
  return n;
}

/**
 * Deal a fresh tray of three. The Daily's k-th tray depends only on the seed and k, so everyone
 * gets the same pieces. Easy re-deals until the three can all be placed; Medium, Hard and the
 * Daily until at least one fits (Hard is harder only by its fixed weights). Fair play: the board is
 * read ONLY to avoid an unplayable tray, never to pick what the player needs least (the notes,
 * "skill decides, never the player's pattern").
 */
export function deal(s: State): State {
  let tray: Piece[] = [];
  const tries = 24;
  for (let t = 0; t < tries; t++) {
    const rand = mulberry32(s.seed * 7919 + s.deals * 104729 + t * 15485863);
    tray = [0, 1, 2].map((k) => {
      const sh = pickShape(s.mode, rand);
      return {
        id: s.nextId + k,
        shape: sh.name,
        cells: sh.cells,
        h: sh.h,
        w: sh.w,
        color: 1 + Math.floor(rand() * 6),
      };
    });
    // Easy: never more than one big piece at once
    if (
      s.mode === "easy" &&
      tray.filter((p) => p.cells.length === 5).length > 1 &&
      t < tries - 1
    )
      continue;
    const ok =
      s.mode === "easy"
        ? allPlaceable(s.board, tray)
        : tray.some((p) => canPlaceAnywhere(s.board, p));
    if (ok) break;
  }
  return { ...s, tray, deals: s.deals + 1, nextId: s.nextId + 3 };
}

export function start(mode: Mode, seed: number): State {
  return deal({
    board: Array(N * N).fill(0),
    tray: [],
    score: 0,
    streak: 0,
    dry: 0,
    deals: 0,
    nextId: 1,
    seed,
    mode,
    moves: 0,
    lines: 0,
  });
}

export function isOver(s: State): boolean {
  return !s.tray.some((p) => p && canPlaceAnywhere(s.board, p));
}

/* ---------------- Teach me ---------------- */

export type Suggestion = {
  slot: number;
  r: number;
  c: number;
  lines: Lines;
  /** Why: what the move does, in order of importance. */
  why: "clear" | "almost" | "snug";
  /** For "almost": the row/column it brings closest to full, and how many gaps are left. */
  near?: { kind: "row" | "col"; i: number; gaps: number };
  /** The others would not all fit if this piece waited. */
  bigFirst: boolean;
  /** The move leaves the middle 3×3 open. */
  middleOpen: boolean;
};

const MID = [30, 31, 32, 39, 40, 41, 48, 49, 50];

/** How much room is left for big pieces: spots where a 3-long line fits each way. */
function room(board: number[]): number {
  let n = 0;
  for (let r = 0; r < N; r++)
    for (let c = 0; c < N; c++) {
      if (
        c <= N - 3 &&
        !board[r * N + c] &&
        !board[r * N + c + 1] &&
        !board[r * N + c + 2]
      )
        n++;
      if (
        r <= N - 3 &&
        !board[r * N + c] &&
        !board[(r + 1) * N + c] &&
        !board[(r + 2) * N + c]
      )
        n++;
    }
  return n;
}

/** Ragged edges between empty and full cells; a tidy board has few. */
function rough(board: number[]): number {
  let n = 0;
  for (let r = 0; r < N; r++)
    for (let c = 0; c < N; c++) {
      const a = !!board[r * N + c];
      if (c < N - 1 && a !== !!board[r * N + c + 1]) n++;
      if (r < N - 1 && a !== !!board[(r + 1) * N + c]) n++;
    }
  return n;
}

function evaluate(s: State, slot: number, r: number, c: number) {
  const p = s.tray[slot]!;
  const pv = preview(s.board, p, r, c);
  const n = lineCount(pv.lines);
  let v = n * 120 + (n > 1 ? n * 40 : 0);
  v += snug(pv.placed, p, r, c) * 3;
  v -= holes(pv.after) * 30;
  v -= rough(pv.after) * 2;
  v += room(pv.after) * 1.2;
  return { v, pv, n };
}

/** The move Hops would make, and why. */
export function suggest(s: State): Suggestion | null {
  type Cand = {
    slot: number;
    r: number;
    c: number;
    v: number;
    pv: ReturnType<typeof preview>;
    n: number;
  };
  const cands: Cand[] = [];
  s.tray.forEach((p, slot) => {
    if (!p) return;
    for (let r = 0; r <= N - p.h; r++)
      for (let c = 0; c <= N - p.w; c++) {
        if (!fits(s.board, p, r, c)) continue;
        cands.push({ slot, r, c, ...evaluate(s, slot, r, c) });
      }
  });
  if (!cands.length) return null;
  cands.sort((a, b) => b.v - a.v);
  // prefer the best move that still leaves room for the rest of the tray
  const b =
    cands.slice(0, 16).find((x) => {
      const rest = s.tray.filter((p, k) => p && k !== x.slot) as Piece[];
      return rest.length === 0 || allPlaceable(x.pv.after, rest);
    }) ?? cands[0];
  const p = s.tray[b.slot]!;
  // would some other piece stop fitting if this one were played later? (only if this one is big)
  let bigFirst = false;
  if (p.cells.length >= 4 && !b.n) {
    const others = s.tray.filter((x, k) => x && k !== b.slot) as Piece[];
    bigFirst = others.some((o) => {
      const sp = bestSpot(s.board, o);
      return sp
        ? !canPlaceAnywhere(preview(s.board, o, sp.r, sp.c).after, p)
        : false;
    });
  }
  const middleOpen =
    MID.every((i) => !b.pv.after[i]) &&
    MID.filter((i) => !s.board[i]).length === 9;
  let near: Suggestion["near"];
  if (!b.n) {
    // the row or column this move brings closest to full (that the piece adds to)
    let bestGaps = 99;
    for (const [dr, dc] of p.cells) {
      const rr = b.r + dr;
      const cc = b.c + dc;
      const rowGaps = Array.from(
        { length: N },
        (_, k) => b.pv.placed[rr * N + k],
      ).filter((x) => !x).length;
      const colGaps = Array.from(
        { length: N },
        (_, k) => b.pv.placed[k * N + cc],
      ).filter((x) => !x).length;
      if (rowGaps < bestGaps) {
        bestGaps = rowGaps;
        near = { kind: "row", i: rr, gaps: rowGaps };
      }
      if (colGaps < bestGaps) {
        bestGaps = colGaps;
        near = { kind: "col", i: cc, gaps: colGaps };
      }
    }
    if (near && near.gaps > 3) near = undefined;
  }
  return {
    slot: b.slot,
    r: b.r,
    c: b.c,
    lines: b.pv.lines,
    why: b.n ? "clear" : near ? "almost" : "snug",
    near,
    bigFirst,
    middleOpen,
  };
}
