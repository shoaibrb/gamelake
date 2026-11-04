/**
 * TriPeaks solitaire rules, plus a solver used offline to keep only deals that
 * can be cleared (see scripts/tripeaks-deals.ts) and by "Teach me" to find a
 * move that keeps the deal winnable.
 *
 * 28 cards make three overlapping peaks: three peak tops, then 6, then 9 cards
 * face down, and a bottom row of 10 face up. The other 24 are the stock; its
 * first card starts the waste pile. Move any face-up card that nothing covers
 * onto the waste when it is one rank higher or lower than the waste card (suits
 * don't matter; Kings and Aces are neighbours unless the level says otherwise).
 * A card turns face up as soon as both cards covering it are gone. Tap the stock
 * for a new waste card. Clear all three peaks to win.
 */
import { makeDeck, mulberry32, rankOf, shuffle, type Card } from "../cards/cards";

export const SIZE = 28;
export const STOCK = 24;
export type Level = "easy" | "medium" | "hard";
/** Do Kings and Aces count as neighbours? */
export const WRAP: Record<Level, boolean> = { easy: true, medium: true, hard: false };

export type State = {
  /** The peaks by index (see ROW_OF / X_OF); null once played. */
  t: (Card | null)[];
  stock: Card[]; // top = last
  waste: Card[]; // top = last
  wrap: boolean;
};

export type Move = { k: "play"; p: number } | { k: "draw" };

/** Row of each index: 0 = the three peak tops … 3 = the bottom row of ten. */
export const ROW_OF: number[] = [];
/** Horizontal spot of each card, in card widths from the left edge (the bottom row is 0…9). */
export const X_OF: number[] = [];
/** The cards lying on top of each card. */
export const COVERS: number[][] = [];
for (let p = 0; p < 3; p++) {
  ROW_OF[p] = 0;
  X_OF[p] = 3 * p + 1.5;
  COVERS[p] = [3 + 2 * p, 4 + 2 * p];
}
for (let p = 0; p < 3; p++)
  for (let k = 0; k < 2; k++) {
    const i = 3 + 2 * p + k;
    ROW_OF[i] = 1;
    X_OF[i] = 3 * p + k + 1;
    COVERS[i] = [9 + 3 * p + k, 10 + 3 * p + k];
  }
for (let j = 0; j < 9; j++) {
  ROW_OF[9 + j] = 2;
  X_OF[9 + j] = j + 0.5;
  COVERS[9 + j] = [18 + j, 19 + j];
}
for (let j = 0; j < 10; j++) {
  ROW_OF[18 + j] = 3;
  X_OF[18 + j] = j;
  COVERS[18 + j] = [];
}
/** The cards each card lies on (what taking it may turn over). */
export const UNDER: number[][] = Array.from({ length: SIZE }, () => []);
COVERS.forEach((cs, p) => cs.forEach((q) => UNDER[q].push(p)));
const COVER_MASK = COVERS.map((c) => c.reduce((m, q) => m | (1 << q), 0));
export const PEAKS = [0, 1, 2];

export function deal(seed: number, level: Level): State {
  const cards = shuffle(makeDeck(), mulberry32(seed));
  const stock = cards.slice(SIZE).reverse();
  const waste = [stock.pop()!];
  return { t: cards.slice(0, SIZE), stock, waste, wrap: WRAP[level] };
}

export const clone = (s: State): State => ({ t: s.t.slice(), stock: s.stock.slice(), waste: s.waste.slice(), wrap: s.wrap });

/** Is card p still there with nothing on top of it (so face up and playable)? */
export const exposed = (s: State, p: number) => s.t[p] !== null && COVERS[p].every((q) => s.t[q] === null);
export const top = (s: State): Card | null => (s.waste.length ? s.waste[s.waste.length - 1] : null);
export const left = (s: State) => s.t.reduce<number>((a, c) => a + (c === null ? 0 : 1), 0);
export const won = (s: State) => s.t.every((c) => c === null);
export const peaksLeft = (s: State) => PEAKS.filter((p) => s.t[p] !== null).length;

export function fitsRank(a: number, b: number, wrap: boolean): boolean {
  const d = Math.abs(a - b);
  return d === 1 || (wrap && d === 12);
}
export function canPlay(s: State, p: number): boolean {
  const w = top(s);
  return w !== null && exposed(s, p) && fitsRank(rankOf(w), rankOf(s.t[p]!), s.wrap);
}
export function plays(s: State): number[] {
  const out: number[] = [];
  for (let p = 0; p < SIZE; p++) if (canPlay(s, p)) out.push(p);
  return out;
}
export const legal = (s: State, m: Move) => (m.k === "draw" ? s.stock.length > 0 && !won(s) : canPlay(s, m.p));
export const stuck = (s: State) => !won(s) && !s.stock.length && plays(s).length === 0;

export function apply(s0: State, m: Move): State {
  const s = clone(s0);
  if (m.k === "draw") s.waste.push(s.stock.pop()!);
  else {
    s.waste.push(s.t[m.p]!);
    s.t[m.p] = null;
  }
  return s;
}

/** Cards a play turns face up. */
export function flips(s: State, p: number): number[] {
  return UNDER[p].filter((u) => s.t[u] !== null && COVERS[u].every((q) => q === p || s.t[q] === null));
}

/* ------------------------------------------------------------------ */
/* Solver                                                               */
/* ------------------------------------------------------------------ */

/**
 * Depth-first search for a way to clear all three peaks, with a memo of dead
 * positions (cards left, stock left, waste rank). Plays that turn cards over and
 * cards high in the peaks go first. null when it ran out of budget.
 */
export function clears(start: State, budget = 300_000, first?: Move[]): { ok: boolean | null; nodes: number; move: Move | null } {
  const R = start.t.map((c) => (c === null ? 0 : rankOf(c)));
  const S = start.stock.map(rankOf);
  const wrap = start.wrap;
  const dead = new Set<number>();
  let nodes = 0;
  let out = false;
  let m0 = 0;
  for (let p = 0; p < SIZE; p++) if (start.t[p] !== null) m0 |= 1 << p;
  const go = (m: number, sl: number, t: number): boolean => {
    if (!m) return true;
    const key = (m * 25 + sl) * 14 + t;
    if (dead.has(key)) return false;
    if (++nodes > budget) {
      out = true;
      return false;
    }
    // playable cards, best first: the ones that turn cards over, then higher rows
    const cand: number[] = [];
    const score: number[] = [];
    for (let p = 0; p < SIZE; p++) {
      if (!(m & (1 << p)) || m & COVER_MASK[p] || !fitsRank(t, R[p], wrap)) continue;
      let f = 0;
      for (const u of UNDER[p]) if (m & (1 << u) && !(m & COVER_MASK[u] & ~(1 << p))) f++;
      cand.push(p);
      score.push(f * 10 + (3 - ROW_OF[p]));
    }
    const idx = cand.map((_, i) => i).sort((a, b) => score[b] - score[a]);
    for (const i of idx) {
      const p = cand[i];
      if (go(m & ~(1 << p), sl, R[p])) return true;
      if (out) return false;
    }
    if (sl > 0 && go(m, sl - 1, S[sl - 1])) return true;
    if (out) return false;
    dead.add(key);
    return false;
  };
  const t0 = start.waste.length ? rankOf(start.waste[start.waste.length - 1]) : 0;
  const sl0 = start.stock.length;
  if (!first) {
    const ok = go(m0, sl0, t0);
    return { ok: ok ? true : out ? null : false, nodes, move: null };
  }
  // "Teach me": try the first moves in the order given and say which one leads to a clear table
  for (const mv of first) {
    let ok = false;
    if (mv.k === "play") {
      const p = mv.p;
      if (!(m0 & (1 << p)) || m0 & COVER_MASK[p] || !fitsRank(t0, R[p], wrap)) continue;
      ok = go(m0 & ~(1 << p), sl0, R[p]);
    } else if (sl0 > 0) ok = go(m0, sl0 - 1, S[sl0 - 1]);
    if (ok) return { ok: true, nodes, move: mv };
    if (out) return { ok: null, nodes, move: null };
  }
  return { ok: false, nodes, move: null };
}

/** Can all three peaks still be cleared? (null when the search ran out of budget) */
export function winnable(s: State, budget = 300_000): boolean | null {
  return clears(s, budget).ok;
}

/* ------------------------------------------------------------------ */
/* Teach me                                                             */
/* ------------------------------------------------------------------ */

/**
 * How many face-up cards could follow this play in a row, counting only the
 * cards the player can see now (so the hint never gives away a hidden card).
 */
export function chainAfter(s: State, p: number): number {
  const vis = new Set<number>();
  for (let q = 0; q < SIZE; q++) if (q !== p && exposed(s, q)) vis.add(q);
  const best = (t: number, used: Set<number>): number => {
    let b = 0;
    for (const q of vis) {
      if (used.has(q) || !fitsRank(t, rankOf(s.t[q]!), s.wrap)) continue;
      used.add(q);
      b = Math.max(b, 1 + best(rankOf(s.t[q]!), used));
      used.delete(q);
      if (b >= 6) break;
    }
    return b;
  };
  return best(rankOf(s.t[p]!), new Set());
}

/** Why a move is worth making, so "Teach me" can say it in plain words. */
export type Lesson =
  | { kind: "play"; card: Card; on: Card; flips: number; peak: boolean; last: boolean; chain: number; wrap: boolean; other: Card | null }
  | { kind: "draw"; on: Card; why: "none" | "save"; save: Card | null };

export function lessonFor(s: State, m: Move): Lesson {
  const on = top(s)!;
  if (m.k === "draw") {
    const p = plays(s);
    return { kind: "draw", on, why: p.length ? "save" : "none", save: p.length ? s.t[p[0]] : null };
  }
  const card = s.t[m.p]!;
  const others = plays(s).filter((q) => q !== m.p && rankOf(s.t[q]!) !== rankOf(card));
  return {
    kind: "play",
    card,
    on,
    flips: flips(s, m.p).length,
    peak: ROW_OF[m.p] === 0,
    last: peaksLeft(s) === 1 && ROW_OF[m.p] === 0,
    chain: chainAfter(s, m.p),
    wrap: Math.abs(rankOf(card) - rankOf(on)) === 12,
    other: others.length ? s.t[others[0]] : null,
  };
}

/** Moves worth trying, best first (plays that turn cards over, longer visible runs, higher rows; drawing last). */
export function candidates(s: State): Move[] {
  const ps = plays(s);
  const val = (p: number) => flips(s, p).length * 100 + chainAfter(s, p) * 10 + (3 - ROW_OF[p]);
  ps.sort((a, b) => val(b) - val(a));
  const out: Move[] = ps.map((p) => ({ k: "play", p }) as Move);
  if (s.stock.length) out.push({ k: "draw" });
  return out;
}

/**
 * The move "Teach me" shows: the best-looking move from which the solver still
 * finds a way to clear the peaks. "lost" when there is none left.
 */
export function teachMove(s: State, budget = 1_500_000): Move | "lost" | null {
  if (won(s) || stuck(s)) return null;
  const moves = candidates(s);
  const r = clears(s, budget, moves);
  if (r.ok && r.move) return r.move;
  // the search ran out of time: the best-looking move
  if (r.ok === null) return moves[0];
  return "lost";
}

/* ------------------------------------------------------------------ */
/* A casual player, for grading deals                                   */
/* ------------------------------------------------------------------ */

/** Plays like a beginner: any card that fits, else a new stock card. Returns true on a win. */
export function casualPlay(start: State, rand: () => number): boolean {
  let s = clone(start);
  for (;;) {
    if (won(s)) return true;
    const p = plays(s);
    if (p.length) s = apply(s, { k: "play", p: p[Math.floor(rand() * p.length)] });
    else if (s.stock.length) s = apply(s, { k: "draw" });
    else return false;
  }
}
