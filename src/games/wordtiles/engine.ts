import type { Locale } from "@/lib/i18n";
import { mulberry32 } from "../minesweeper/engine";
import TILES from "./tiles.json";

/**
 * Word Tiles: the board word game. Pure and shared with the table (tables/src/plugins/wordtiles.ts) and Hops' worker.
 * A 15 × 15 board with GameLake's own premium squares, 7-tile racks, a seeded bag (shuffled once from the seed: it never
 * looks at anyone's rack or the board), one line per play, every word formed must be in the language's dictionary.
 * Scores: letter points × the letter squares under NEW tiles, × the word squares under new tiles, +50 for playing all 7.
 * The game ends when the bag is empty and someone plays out (they gain the others' leftover points, the others lose theirs),
 * or after six scoreless turns in a row (everyone loses their leftover points).
 */

export const N = 15;
export const CELLS = N * N;
export const CENTRE = 7 * N + 7;
export const RACK = 7;
export const BINGO = 50;
export const BLANK = "?";
/** Scoreless turns in a row (passes, swaps, failed challenges) that end the game. */
export const SCORELESS_END = 6;

/** Languages with their own dictionary and tiles; the others play the English board. */
export type DictLocale = "en" | "es" | "pt" | "tr" | "fr" | "de" | "pl" | "it" | "nl" | "sv";
const OWN: DictLocale[] = ["en", "es", "pt", "tr", "fr", "de", "pl", "it", "nl", "sv"];
export const dictLocale = (l: Locale): DictLocale => ((OWN as string[]).includes(l) ? (l as DictLocale) : "en");

type TileSet = { letters: [string, number, number][]; blanks: number };
const SETS = TILES as unknown as Record<DictLocale, TileSet>;
const POINTS = new Map<DictLocale, Record<string, number>>();
export function pointsOf(l: DictLocale): Record<string, number> {
  let p = POINTS.get(l);
  if (!p) {
    p = { [BLANK]: 0 };
    for (const [c, , v] of SETS[l].letters) p[c] = v;
    POINTS.set(l, p);
  }
  return p;
}
export const alphabetOf = (l: DictLocale) => SETS[l].letters.map((x) => x[0]);
export const bagSize = (l: DictLocale) => SETS[l].letters.reduce((a, x) => a + x[1], 0) + SETS[l].blanks;

/** Premium squares: 1 double letter, 2 triple letter, 3 double word, 4 triple word, 5 the start star (doubles the word). */
export const PREM: number[] = (() => {
  const out: number[] = [];
  for (let r = 0; r < N; r++)
    for (let c = 0; c < N; c++) {
      const a = Math.abs(r - 7);
      const b = Math.abs(c - 7);
      let p = 0;
      if (a === 0 && b === 0) p = 5;
      else if ((a === 7 && b === 7) || (a === 7 && b === 2) || (a === 2 && b === 7)) p = 4;
      else if (a === b && a >= 3 && a <= 5) p = 3;
      else if ((a === 5 && b === 1) || (a === 1 && b === 5)) p = 2;
      else if ((a === 4 && b === 0) || (a === 0 && b === 4) || (a === 6 && b === 3) || (a === 3 && b === 6)) p = 1;
      out.push(p);
    }
  return out;
})();
export const letterMult = (i: number) => (PREM[i] === 1 ? 2 : PREM[i] === 2 ? 3 : 1);
export const wordMult = (i: number) => (PREM[i] === 3 || PREM[i] === 5 ? 2 : PREM[i] === 4 ? 3 : 1);

/** A tile on the board: its letter, and whether it is a blank standing for that letter (worth 0). */
export type Cell = { l: string; b?: 1 } | null;
export type Placed = { i: number; l: string; b?: 1 };
export type Move = { kind: "play"; tiles: Placed[] } | { kind: "swap"; tiles: string[] } | { kind: "pass" };
export type Word = { w: string; cells: number[]; pts: number };
export type Last = { by: number; kind: "play" | "swap" | "pass"; cells: number[]; words: Word[]; pts: number; n?: number };

export type State = {
  locale: DictLocale;
  n: number;
  board: Cell[];
  racks: string[][];
  bag: string[];
  turn: number;
  scores: number[];
  /** Scoreless turns in a row. */
  idle: number;
  plays: number;
  last: Last | null;
  over: boolean;
  /** What each seat's leftover tiles did to its score at the end. */
  endAdj: number[] | null;
  /** Seats that resigned: their turns are skipped and they can't win. */
  out?: number[];
};

export type Dict = { has: (w: string) => boolean; common?: Set<string> };

export function makeBag(l: DictLocale, seed: number): string[] {
  const bag: string[] = [];
  for (const [c, n] of SETS[l].letters) for (let k = 0; k < n; k++) bag.push(c);
  for (let k = 0; k < SETS[l].blanks; k++) bag.push(BLANK);
  const rand = mulberry32(seed >>> 0);
  for (let i = bag.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [bag[i], bag[j]] = [bag[j], bag[i]];
  }
  return bag;
}

export function newGame(locale: Locale, n: number, seed: number, first = 0): State {
  const l = dictLocale(locale);
  const bag = makeBag(l, seed);
  const racks: string[][] = [];
  for (let p = 0; p < n; p++) racks.push(bag.splice(0, RACK));
  return { locale: l, n, board: new Array(CELLS).fill(null), racks, bag, turn: first % n, scores: new Array(n).fill(0), idle: 0, plays: 0, last: null, over: false, endAdj: null };
}

const at = (r: number, c: number) => r * N + c;
const rowOf = (i: number) => Math.floor(i / N);
const colOf = (i: number) => i % N;
export const boardEmpty = (b: Cell[]) => b.every((x) => !x);

export type CheckErr = "none" | "line" | "taken" | "gap" | "centre" | "touch" | "rack" | "one" | "word";
export type Check = { ok: true; words: Word[]; score: number } | { ok: false; err: CheckErr; bad?: string[] };

/** Is `tiles` a legal play on `board` from `rack`, and what does it score? Words are checked with `dict` (skip with null). */
export function check(st: Pick<State, "board" | "locale">, rack: string[], tiles: Placed[], dict: Dict | null): Check {
  const b = st.board;
  if (!tiles.length) return { ok: false, err: "none" };
  const pts = pointsOf(st.locale);
  // the tiles must come from the rack (a blank can be any letter)
  const left = rack.slice();
  for (const t of tiles) {
    if (t.i < 0 || t.i >= CELLS || !Number.isInteger(t.i)) return { ok: false, err: "line" };
    if (b[t.i]) return { ok: false, err: "taken" };
    if (typeof t.l !== "string" || pts[t.l] === undefined || t.l === BLANK) return { ok: false, err: "rack" };
    const k = left.indexOf(t.b ? BLANK : t.l);
    if (k < 0) return { ok: false, err: "rack" };
    left.splice(k, 1);
  }
  if (new Set(tiles.map((t) => t.i)).size !== tiles.length) return { ok: false, err: "taken" };
  const rows = new Set(tiles.map((t) => rowOf(t.i)));
  const cols = new Set(tiles.map((t) => colOf(t.i)));
  if (rows.size > 1 && cols.size > 1) return { ok: false, err: "line" };
  const across = rows.size === 1 && (cols.size > 1 || hasSide(b, tiles[0].i, true) || !hasSide(b, tiles[0].i, false));
  const nb: Cell[] = b.slice();
  for (const t of tiles) nb[t.i] = t.b ? { l: t.l, b: 1 } : { l: t.l };
  // no gaps between the new tiles
  const idx = tiles.map((t) => (across ? colOf(t.i) : rowOf(t.i)));
  const lo = Math.min(...idx);
  const hi = Math.max(...idx);
  const fixed = across ? rowOf(tiles[0].i) : colOf(tiles[0].i);
  for (let k = lo; k <= hi; k++) if (!nb[across ? at(fixed, k) : at(k, fixed)]) return { ok: false, err: "gap" };
  const first = boardEmpty(b);
  if (first) {
    if (!tiles.some((t) => t.i === CENTRE)) return { ok: false, err: "centre" };
    if (tiles.length < 2) return { ok: false, err: "one" };
  } else {
    // touches something already on the board
    const touch = tiles.some((t) => neighbours(t.i).some((j) => b[j])) || (() => {
      for (let k = lo; k <= hi; k++) if (b[across ? at(fixed, k) : at(k, fixed)]) return true;
      return false;
    })();
    if (!touch) return { ok: false, err: "touch" };
  }
  const isNew = new Set(tiles.map((t) => t.i));
  const words: Word[] = [];
  const main = wordAt(nb, tiles[0].i, across);
  if (main.cells.length >= 2) words.push(scoreWord(nb, main.cells, isNew, pts));
  for (const t of tiles) {
    const cross = wordAt(nb, t.i, !across);
    if (cross.cells.length >= 2) words.push(scoreWord(nb, cross.cells, isNew, pts));
  }
  if (!words.length) return { ok: false, err: "one" };
  if (dict) {
    const bad = words.map((w) => w.w).filter((w) => !dict.has(w));
    if (bad.length) return { ok: false, err: "word", bad: [...new Set(bad)] };
  }
  let score = words.reduce((a, w) => a + w.pts, 0);
  if (tiles.length === RACK) score += BINGO;
  return { ok: true, words, score };
}

function hasSide(b: Cell[], i: number, across: boolean): boolean {
  const r = rowOf(i);
  const c = colOf(i);
  if (across) return (c > 0 && !!b[at(r, c - 1)]) || (c < N - 1 && !!b[at(r, c + 1)]);
  return (r > 0 && !!b[at(r - 1, c)]) || (r < N - 1 && !!b[at(r + 1, c)]);
}
export function neighbours(i: number): number[] {
  const r = rowOf(i);
  const c = colOf(i);
  const out: number[] = [];
  if (r > 0) out.push(i - N);
  if (r < N - 1) out.push(i + N);
  if (c > 0) out.push(i - 1);
  if (c < N - 1) out.push(i + 1);
  return out;
}
/** The run of tiles through `i` in one direction. */
export function wordAt(b: Cell[], i: number, across: boolean): { cells: number[]; w: string } {
  const step = across ? 1 : N;
  const r = rowOf(i);
  const c = colOf(i);
  let s = i;
  while (true) {
    const nr = across ? r : rowOf(s) - 1;
    const nc = across ? colOf(s) - 1 : c;
    if (nr < 0 || nc < 0) break;
    const j = s - step;
    if (!b[j]) break;
    s = j;
  }
  const cells: number[] = [];
  let k = s;
  while (k < CELLS && b[k] && (across ? rowOf(k) === r : true)) {
    cells.push(k);
    k += step;
    if (across && colOf(k) === 0) break;
  }
  return { cells, w: cells.map((x) => b[x]!.l).join("") };
}
function scoreWord(b: Cell[], cells: number[], isNew: Set<number>, pts: Record<string, number>): Word {
  let sum = 0;
  let mult = 1;
  for (const x of cells) {
    const t = b[x]!;
    const v = t.b ? 0 : (pts[t.l] ?? 0);
    if (isNew.has(x)) {
      sum += v * letterMult(x);
      mult *= wordMult(x);
    } else sum += v;
  }
  return { w: cells.map((x) => b[x]!.l).join(""), cells, pts: sum * mult };
}

export const rackPoints = (st: State, rack: string[]) => rack.reduce((a, c) => a + (pointsOf(st.locale)[c] ?? 0), 0);

/** Apply a move for the seat to move. Returns null when it isn't legal (words checked with `dict`). */
export function apply(st: State, seat: number, m: Move, dict: Dict | null): State | null {
  if (st.over || seat !== st.turn) return null;
  const rack = st.racks[seat];
  const s: State = { ...st, board: st.board.slice(), racks: st.racks.map((r) => r.slice()), bag: st.bag.slice(), scores: st.scores.slice() };
  if (m.kind === "play") {
    const c = check(st, rack, m.tiles, dict);
    if (!c.ok) return null;
    const r = s.racks[seat];
    for (const t of m.tiles) {
      s.board[t.i] = t.b ? { l: t.l, b: 1 } : { l: t.l };
      r.splice(r.indexOf(t.b ? BLANK : t.l), 1);
    }
    s.scores[seat] += c.score;
    while (r.length < RACK && s.bag.length) r.push(s.bag.shift()!);
    s.last = { by: seat, kind: "play", cells: m.tiles.map((t) => t.i), words: c.words, pts: c.score };
    s.idle = c.score > 0 ? 0 : s.idle + 1;
    s.plays++;
    if (!r.length && !s.bag.length) return finish(s, seat);
  } else if (m.kind === "swap") {
    if (s.bag.length < RACK || !Array.isArray(m.tiles) || !m.tiles.length || m.tiles.length > RACK) return null;
    const r = s.racks[seat];
    const out: string[] = [];
    for (const l of m.tiles) {
      const k = r.indexOf(l);
      if (k < 0) return null;
      out.push(...r.splice(k, 1));
    }
    r.push(...s.bag.splice(0, out.length));
    // the swapped tiles go back in at places fixed by how many tiles have been played: no reading of the racks
    const rand = mulberry32((s.plays * 7919 + s.bag.length * 31 + out.length) >>> 0);
    for (const l of out) s.bag.splice(Math.floor(rand() * (s.bag.length + 1)), 0, l);
    s.last = { by: seat, kind: "swap", cells: [], words: [], pts: 0, n: out.length };
    s.idle++;
  } else if (m.kind === "pass") {
    s.last = { by: seat, kind: "pass", cells: [], words: [], pts: 0 };
    s.idle++;
  } else return null;
  if (s.idle >= SCORELESS_END) return finish(s, -1);
  s.turn = nextSeat(s, seat);
  return s;
}

/** The seat after `seat`, past any that resigned. */
function nextSeat(s: State, seat: number): number {
  let t = seat;
  for (let k = 0; k < s.n; k++) {
    t = (t + 1) % s.n;
    if (!s.out?.includes(t)) break;
  }
  return t;
}

/** `seat` resigns: with two seats the other wins at once; with more, its turns are skipped and the game goes on. */
export function resign(st: State, seat: number): State | null {
  if (st.over || seat < 0 || seat >= st.n || st.out?.includes(seat)) return null;
  const s: State = JSON.parse(JSON.stringify(st)) as State;
  s.out = [...(s.out ?? []), seat];
  s.last = { by: seat, kind: "pass", cells: [], words: [], pts: 0 };
  const left = Array.from({ length: s.n }, (_, i) => i).filter((i) => !s.out!.includes(i));
  if (left.length <= 1) return { ...s, over: true, endAdj: null };
  if (s.turn === seat) s.turn = nextSeat(s, seat);
  return s;
}

/** The end: `out` played their last tile (gains the others' leftovers), or -1 after the scoreless turns. */
function finish(s: State, out: number): State {
  const adj = s.racks.map((r) => -rackPoints(s, r));
  if (out >= 0) adj[out] = -adj.reduce((a, x, i) => (i === out ? a : a + x), 0);
  for (let i = 0; i < s.n; i++) s.scores[i] += adj[i];
  return { ...s, over: true, endAdj: adj };
}

/** Seats with the top score once the game is over (a tie names several). */
export function winners(st: State): number[] {
  const inGame = (i: number) => !st.out?.includes(i);
  const top = Math.max(...st.scores.filter((_, i) => inGame(i)));
  return st.scores.map((v, i) => (v === top && inGame(i) ? i : -1)).filter((i) => i >= 0);
}

/** A tiny hash for the plugin's view of other racks: how many tiles, never which. */
export const rackSizes = (st: State) => st.racks.map((r) => r.length);
