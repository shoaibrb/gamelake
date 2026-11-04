/**
 * Golf solitaire rules, plus a solver used offline to keep only deals that can
 * be cleared (see scripts/golf-deals.ts) and by "Teach me" to find the move
 * that scores best.
 *
 * 35 cards lie face up in seven columns of five; the other 17 are the stock,
 * and its first card starts the waste pile. Move the bottom card of any column
 * onto the waste when it is one rank higher or lower than the waste card (suits
 * don't matter). Tap the stock for a new waste card when nothing fits. Clear all
 * 35 cards to win the hole. A hole scores the cards left in the columns, or,
 * when they are all gone, minus the stock cards still unused: lower is better.
 *
 * The levels differ in what the King allows: on Easy the ranks wrap round
 * (K–A and A–K are neighbours), on Medium a Queen may go on a King but nothing
 * wraps, and on Hard nothing at all goes on a King: it stops the run.
 */
import { makeDeck, mulberry32, rankOf, shuffle, type Card } from "../cards/cards";

export const COLS = 7;
export const DEPTH = 5;
export const TABLE = COLS * DEPTH;
const STOCK_MAX = 52 - TABLE;
export type Level = "easy" | "medium" | "hard";
export type Rules = { wrap: boolean; kingStop: boolean };
export const RULES: Record<Level, Rules> = {
  easy: { wrap: true, kingStop: false },
  medium: { wrap: false, kingStop: false },
  hard: { wrap: false, kingStop: true },
};

export type State = {
  /** Columns, top to bottom: the last card of each is the one that plays. */
  cols: Card[][];
  stock: Card[]; // top = last
  waste: Card[]; // top = last
  wrap: boolean;
  kingStop: boolean;
};

export type Move = { k: "play"; col: number } | { k: "draw" };

export function deal(seed: number, level: Level): State {
  const cards = shuffle(makeDeck(), mulberry32(seed));
  const cols = Array.from({ length: COLS }, (_, c) => cards.slice(c * DEPTH, c * DEPTH + DEPTH));
  const stock = cards.slice(TABLE).reverse();
  const waste = [stock.pop()!];
  return { cols, stock, waste, ...RULES[level] };
}

export const clone = (s: State): State => ({
  cols: s.cols.map((c) => c.slice()),
  stock: s.stock.slice(),
  waste: s.waste.slice(),
  wrap: s.wrap,
  kingStop: s.kingStop,
});

export const top = (s: State): Card | null => (s.waste.length ? s.waste[s.waste.length - 1] : null);
export const bottomOf = (s: State, col: number): Card | null => {
  const c = s.cols[col];
  return c.length ? c[c.length - 1] : null;
};

/** Can a card of rank b go on a waste card of rank a? */
export function fitsRank(a: number, b: number, r: Rules): boolean {
  if (r.kingStop && a === 13) return false;
  const d = Math.abs(a - b);
  return d === 1 || (r.wrap && d === 12);
}
export const fits = (s: State, wasteCard: Card, card: Card) => fitsRank(rankOf(wasteCard), rankOf(card), s);

export const tableLeft = (s: State): number => s.cols.reduce((a, c) => a + c.length, 0);
export const won = (s: State) => tableLeft(s) === 0;
/** The hole's score: cards left in the columns, or minus the unused stock once they're all gone. */
export const holeScore = (s: State) => (won(s) ? -s.stock.length : tableLeft(s));

export function canPlay(s: State, col: number): boolean {
  const c = bottomOf(s, col);
  const t = top(s);
  return c !== null && t !== null && fits(s, t, c);
}

/** Every column whose bottom card fits the waste now. */
export function plays(s: State): number[] {
  const out: number[] = [];
  for (let c = 0; c < COLS; c++) if (canPlay(s, c)) out.push(c);
  return out;
}

export function legal(s: State, m: Move): boolean {
  return m.k === "draw" ? s.stock.length > 0 && !won(s) : canPlay(s, m.col);
}

/** Apply a legal move. */
export function apply(s0: State, m: Move): State {
  const s = clone(s0);
  if (m.k === "draw") s.waste.push(s.stock.pop()!);
  else s.waste.push(s.cols[m.col].pop()!);
  return s;
}

/** The hole is over: every card is gone, or the stock is empty and nothing fits. */
export const over = (s: State) => won(s) || (!s.stock.length && plays(s).length === 0);

/* ------------------------------------------------------------------ */
/* Solver                                                               */
/* ------------------------------------------------------------------ */

/**
 * The best score reachable from here (exact, by search with memo over column
 * heights, stock left and the waste card). Every move either takes a column card
 * or a stock card, so the positions never repeat and the search always ends.
 * `null` when the search ran over its budget.
 */
export function bestScore(start: State, budget = 400_000): { score: number | null; nodes: number } {
  const C = start.cols.map((c) => c.map(rankOf));
  const S = start.stock.map(rankOf); // top = last
  const r: Rules = { wrap: start.wrap, kingStop: start.kingStop };
  const memo = new Map<number, number>();
  let nodes = 0;
  let out = false;
  const h0 = start.cols.map((c) => c.length);
  const t0 = start.waste.length ? rankOf(start.waste[start.waste.length - 1]) : 0;

  const go = (h: number[], sl: number, t: number, left: number): number => {
    if (left === 0) return sl ? -sl : 0;
    let key = 0;
    for (let c = 0; c < COLS; c++) key = key * 6 + h[c];
    key = (key * 18 + sl) * 14 + t;
    const m = memo.get(key);
    if (m !== undefined) return m;
    if (++nodes > budget) {
      out = true;
      return left;
    }
    let best = Infinity;
    for (let c = 0; c < COLS; c++) {
      if (!h[c]) continue;
      const v = C[c][h[c] - 1];
      if (!fitsRank(t, v, r)) continue;
      h[c]--;
      const got = go(h, sl, v, left - 1);
      h[c]++;
      if (got < best) best = got;
      if (out) return best;
      // can't beat clearing with the whole stock left
      if (best <= -sl) break;
    }
    if (sl > 0 && best > -sl + 1) {
      const got = go(h, sl - 1, S[sl - 1], left);
      if (got < best) best = got;
    }
    if (best === Infinity) best = left;
    memo.set(key, best);
    return best;
  };
  const left0 = h0.reduce((a, b) => a + b, 0);
  const score = go(h0.slice(), start.stock.length, t0, left0);
  return { score: out ? null : score, nodes };
}

/** Positions known to be dead ends, one bit per (column heights, stock left, waste rank); reused between searches. */
const KEYS = 6 ** COLS * 18 * 14;
let deadStore: Uint32Array | null = null;
function deadBits(): Uint32Array {
  if (!deadStore) deadStore = new Uint32Array(Math.ceil(KEYS / 32));
  else deadStore.fill(0);
  return deadStore;
}

/**
 * Can every column card still be cleared? A depth-first search that stops at the
 * first way to clear the table (much quicker than the best score). Tall columns
 * go first: they are the ones that get stuck. null when it ran out of budget.
 */
export function clears(start: State, budget = 400_000, first?: Move[]): { ok: boolean | null; nodes: number; move: Move | null } {
  const C = start.cols.map((c) => c.map(rankOf));
  const S = start.stock.map(rankOf);
  const r: Rules = { wrap: start.wrap, kingStop: start.kingStop };
  const dead = deadBits();
  let nodes = 0;
  let out = false;
  const h = start.cols.map((c) => c.length);
  // per depth, the columns to try (tallest first), so the search allocates nothing
  const buf = Array.from({ length: TABLE + STOCK_MAX + 2 }, () => new Int8Array(COLS));
  const go = (sl: number, t: number, left: number, depth: number): boolean => {
    if (left === 0) return true;
    let key = 0;
    for (let c = 0; c < COLS; c++) key = key * 6 + h[c];
    key = (key * 18 + sl) * 14 + t;
    if (dead[key >>> 5] & (1 << (key & 31))) return false;
    if (++nodes > budget) {
      out = true;
      return false;
    }
    const cs = buf[depth];
    let n = 0;
    for (let c = 0; c < COLS; c++) {
      if (!h[c] || !fitsRank(t, C[c][h[c] - 1], r)) continue;
      let i = n++;
      while (i > 0 && h[cs[i - 1]] < h[c]) {
        cs[i] = cs[i - 1];
        i--;
      }
      cs[i] = c;
    }
    for (let i = 0; i < n; i++) {
      const c = cs[i];
      const v = C[c][h[c] - 1];
      h[c]--;
      const ok = go(sl, v, left - 1, depth + 1);
      h[c]++;
      if (ok) return true;
      if (out) return false;
    }
    if (sl > 0 && go(sl - 1, S[sl - 1], left, depth + 1)) return true;
    if (out) return false;
    dead[key >>> 5] |= 1 << (key & 31);
    return false;
  };
  const t0 = start.waste.length ? rankOf(start.waste[start.waste.length - 1]) : 0;
  const sl0 = start.stock.length;
  const left0 = h.reduce((a, b) => a + b, 0);
  if (!first) {
    const ok = go(sl0, t0, left0, 0);
    return { ok: ok ? true : out ? null : false, nodes, move: null };
  }
  // "Teach me": try the first moves in the order given and say which one leads to a clear table
  for (const m of first) {
    let ok = false;
    if (m.k === "play") {
      const c = m.col;
      if (!h[c] || !fitsRank(t0, C[c][h[c] - 1], r)) continue;
      const v = C[c][h[c] - 1];
      h[c]--;
      ok = go(sl0, v, left0 - 1, 1);
      h[c]++;
    } else if (sl0 > 0) ok = go(sl0 - 1, S[sl0 - 1], left0, 1);
    if (ok) return { ok: true, nodes, move: m };
    if (out) return { ok: null, nodes, move: null };
  }
  return { ok: false, nodes, move: null };
}

/** Can every column card still be cleared? (null when the search ran out of budget) */
export function winnable(s: State, budget = 400_000): boolean | null {
  return clears(s, budget).ok;
}

/* ------------------------------------------------------------------ */
/* Teach me                                                             */
/* ------------------------------------------------------------------ */

/** How many column cards a greedy run from this move takes (this card included). */
function runLength(s: State, m: Move): number {
  if (m.k !== "play") return 0;
  let st = apply(s, m);
  let n = 1;
  for (;;) {
    const p = plays(st);
    if (!p.length) return n;
    // follow the column whose next card keeps the run going longest, one step ahead
    let pick = p[0];
    let bestNext = -1;
    for (const c of p) {
      const nx = apply(st, { k: "play", col: c });
      const k = plays(nx).length;
      if (k > bestNext) {
        bestNext = k;
        pick = c;
      }
    }
    st = apply(st, { k: "play", col: pick });
    n++;
  }
}

/** Why a move is worth making, so "Teach me" can say it in plain words. */
export type Lesson =
  | { kind: "play"; card: Card; on: Card; run: number; next: Card | null; last: boolean; wrap: boolean; king: boolean; other: Card | null }
  | { kind: "draw"; on: Card; why: "none" | "save" | "king" };

export function lessonFor(s: State, m: Move): Lesson {
  const on = top(s)!;
  if (m.k === "draw") {
    if (s.kingStop && rankOf(on) === 13) return { kind: "draw", on, why: "king" };
    return { kind: "draw", on, why: plays(s).length ? "save" : "none" };
  }
  const card = bottomOf(s, m.col)!;
  const others = plays(s).filter((c) => c !== m.col && rankOf(bottomOf(s, c)!) !== rankOf(card));
  const col = s.cols[m.col];
  return {
    kind: "play",
    card,
    on,
    run: runLength(s, m),
    next: col.length > 1 ? col[col.length - 2] : null,
    last: tableLeft(s) === 1,
    wrap: Math.abs(rankOf(card) - rankOf(on)) === 12,
    king: s.kingStop && rankOf(card) === 13,
    other: others.length ? bottomOf(s, others[0]) : null,
  };
}

/** Moves worth trying, best first: plays that start the longest run (taller columns on a tie), drawing last. */
export function candidates(s: State): Move[] {
  const ps = plays(s);
  const val = new Map(ps.map((c) => [c, runLength(s, { k: "play", col: c }) * 10 + s.cols[c].length]));
  ps.sort((a, b) => val.get(b)! - val.get(a)!);
  const out: Move[] = ps.map((col) => ({ k: "play", col }) as Move);
  if (s.stock.length) out.push({ k: "draw" });
  return out;
}

/**
 * The move "Teach me" shows: the best-looking move from which the solver still
 * clears every column card (`clears`). When that's no longer possible, the move
 * that leaves the fewest cards.
 */
export function teachMove(s: State, budget = 3_000_000): { move: Move; clears: boolean } | null {
  if (over(s)) return null;
  const moves = candidates(s);
  const r = clears(s, budget, moves);
  if (r.ok && r.move) return { move: r.move, clears: true };
  // the search ran out of time: the best-looking move
  if (r.ok === null) return { move: moves[0], clears: true };
  const per = Math.max(50_000, Math.floor(budget / Math.max(1, moves.length)));
  let best: Move = moves[0];
  let bestSc = Infinity;
  for (const m of moves) {
    const b = bestScore(apply(s, m), per);
    if (b.score !== null && b.score < bestSc) {
      bestSc = b.score;
      best = m;
    }
  }
  return { move: best, clears: false };
}

/* ------------------------------------------------------------------ */
/* A casual player, for grading deals                                   */
/* ------------------------------------------------------------------ */

/** Plays like a beginner: any column card that fits, else a new stock card. Returns the hole score. */
export function casualPlay(start: State, rand: () => number): number {
  let s = clone(start);
  while (!over(s)) {
    const p = plays(s);
    if (p.length) s = apply(s, { k: "play", col: p[Math.floor(rand() * p.length)] });
    else s = apply(s, { k: "draw" });
  }
  return holeScore(s);
}
