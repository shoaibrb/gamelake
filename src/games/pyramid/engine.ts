/**
 * Pyramid solitaire rules, plus a solver used offline to keep only deals that
 * can be won (see scripts/pyramid-deals.ts) and by "Teach me" to find a pair
 * that keeps the deal winnable.
 *
 * 28 cards make a seven-row pyramid, all face up; the other 24 are the stock.
 * Remove two uncovered cards that add up to 13 (A = 1, J = 11, Q = 12); a King
 * (13) goes on its own. Tap the stock to turn one card onto the waste; its top
 * card plays too. When the stock runs out, the waste can be turned over again
 * as many times as the level allows. Clear the pyramid to win.
 */
import { makeDeck, mulberry32, rankOf, shuffle, type Card } from "../cards/cards";

export const ROWS = 7;
export const SIZE = 28;
/** Redeals each level allows (-1 = unlimited). */
export type Level = "easy" | "medium" | "hard";
export const REDEALS: Record<Level, number> = { easy: -1, medium: 2, hard: 1 };

export type State = {
  /** Pyramid, row by row: index r*(r+1)/2 + i; null once removed. */
  pyr: (Card | null)[];
  stock: Card[]; // top = last
  waste: Card[]; // top = last
  /** Removed cards, in the order they went. */
  gone: Card[];
  /** Times the waste has been turned over. */
  redeals: number;
  /** Redeals allowed (-1 = unlimited). */
  max: number;
};

/** A playable card: a pyramid index, or "w" for the top of the waste. */
export type Loc = number | "w";
export type Move = { k: "draw" } | { k: "redeal" } | { k: "pair"; a: Loc; b: Loc | null };

export const rowOf = (p: number) => {
  let r = 0;
  while (((r + 1) * (r + 2)) / 2 <= p) r++;
  return r;
};
export const idx = (r: number, i: number) => (r * (r + 1)) / 2 + i;
const ROW = Array.from({ length: SIZE }, (_, p) => rowOf(p));
const COL = Array.from({ length: SIZE }, (_, p) => p - idx(ROW[p], 0));
export const colOf = (p: number) => COL[p];
/** The two cards lying on top of pyramid card p (none for the bottom row). */
export const coversOf = (p: number): number[] => (ROW[p] === ROWS - 1 ? [] : [idx(ROW[p] + 1, COL[p]), idx(ROW[p] + 1, COL[p] + 1)]);
const COVERS = Array.from({ length: SIZE }, (_, p) => coversOf(p));
/** The (up to two) cards that pyramid card p lies on. */
const UNDER = Array.from({ length: SIZE }, (_, p) => {
  const r = ROW[p];
  const i = COL[p];
  if (r === 0) return [];
  const out: number[] = [];
  if (i > 0) out.push(idx(r - 1, i - 1));
  if (i < r) out.push(idx(r - 1, i));
  return out;
});

export function deal(seed: number, level: Level): State {
  const cards = shuffle(makeDeck(), mulberry32(seed));
  return {
    pyr: cards.slice(0, SIZE),
    stock: cards.slice(SIZE).reverse(),
    waste: [],
    gone: [],
    redeals: 0,
    max: REDEALS[level],
  };
}

export const clone = (s: State): State => ({
  pyr: s.pyr.slice(),
  stock: s.stock.slice(),
  waste: s.waste.slice(),
  gone: s.gone.slice(),
  redeals: s.redeals,
  max: s.max,
});

/** Is pyramid card p still there with nothing on top of it? */
export const exposed = (s: State, p: number) => s.pyr[p] !== null && COVERS[p].every((q) => s.pyr[q] === null);
export const cardAt = (s: State, l: Loc): Card | null => (l === "w" ? (s.waste.length ? s.waste[s.waste.length - 1] : null) : s.pyr[l]);
export const playable = (s: State, l: Loc) => (l === "w" ? s.waste.length > 0 : exposed(s, l));
export const value = (c: Card) => rankOf(c);
export const pyramidLeft = (s: State): number => s.pyr.reduce<number>((a, c) => a + (c === null ? 0 : 1), 0);
export const won = (s: State) => s.pyr.every((c) => c === null);
export const canRedeal = (s: State) => !s.stock.length && s.waste.length > 0 && (s.max < 0 || s.redeals < s.max);
export const redealsLeft = (s: State) => (s.max < 0 ? Infinity : s.max - s.redeals);

/** Every playable card. */
export function open(s: State): Loc[] {
  const out: Loc[] = [];
  for (let p = 0; p < SIZE; p++) if (exposed(s, p)) out.push(p);
  if (s.waste.length) out.push("w");
  return out;
}

/** Can these cards go together (or this King on its own)? */
export function canPair(s: State, a: Loc, b: Loc | null): boolean {
  if (!playable(s, a)) return false;
  const ca = cardAt(s, a)!;
  if (b === null) return value(ca) === 13;
  if (a === b || !playable(s, b)) return false;
  return value(ca) + value(cardAt(s, b)!) === 13;
}

export function legal(s: State, m: Move): boolean {
  if (m.k === "draw") return s.stock.length > 0;
  if (m.k === "redeal") return canRedeal(s);
  return canPair(s, m.a, m.b);
}

/** Apply a legal move. */
export function apply(s0: State, m: Move): State {
  const s = clone(s0);
  if (m.k === "draw") {
    s.waste.push(s.stock.pop()!);
  } else if (m.k === "redeal") {
    while (s.waste.length) s.stock.push(s.waste.pop()!);
    s.redeals++;
  } else {
    // take the waste card last, so a pyramid index is never shifted by it
    for (const l of [m.a, m.b]) {
      if (l === null) continue;
      if (l === "w") s.gone.push(s.waste.pop()!);
      else {
        s.gone.push(s.pyr[l]!);
        s.pyr[l] = null;
      }
    }
  }
  return s;
}

/** Every pair (and lone King) on the table now. */
export function pairs(s: State): Move[] {
  const o = open(s);
  const out: Move[] = [];
  for (let x = 0; x < o.length; x++) {
    const cx = cardAt(s, o[x])!;
    if (value(cx) === 13) {
      out.push({ k: "pair", a: o[x], b: null });
      continue;
    }
    for (let y = x + 1; y < o.length; y++) if (value(cx) + value(cardAt(s, o[y])!) === 13) out.push({ k: "pair", a: o[x], b: o[y] });
  }
  return out;
}

/** Any move left at all? */
export function stuck(s: State): boolean {
  return !won(s) && !s.stock.length && !canRedeal(s) && pairs(s).length === 0;
}

/** Pyramid cards a move would uncover. */
export function uncovers(s: State, m: Move): number[] {
  if (m.k !== "pair") return [];
  const gone = [m.a, m.b].filter((l): l is number => typeof l === "number");
  const out = new Set<number>();
  for (const p of gone)
    for (const u of UNDER[p]) if (s.pyr[u] !== null && COVERS[u].every((q) => s.pyr[q] === null || gone.includes(q))) out.add(u);
  return [...out];
}

/* ------------------------------------------------------------------ */
/* Solver: depth-first search with memo over (pyramid, stock, pass).    */
/* ------------------------------------------------------------------ */

/** Kings never need to wait: take every uncovered one. */
export function takeKings(s: State): State {
  let again = true;
  while (again) {
    again = false;
    for (let p = SIZE - 1; p >= 0; p--)
      if (exposed(s, p) && value(s.pyr[p]!) === 13) {
        s.gone.push(s.pyr[p]!);
        s.pyr[p] = null;
        again = true;
      }
    if (s.waste.length && value(s.waste[s.waste.length - 1]) === 13) {
      s.gone.push(s.waste.pop()!);
      again = true;
    }
  }
  return s;
}

/** Moves worth trying, best first. */
export function candidates(s: State): Move[] {
  const ps = pairs(s);
  const score = (m: Move) => {
    if (m.k !== "pair") return 0;
    if (m.b === null) return 1000;
    const pyr = (m.a === "w" ? 0 : 1) + (m.b === "w" ? 0 : 1);
    return pyr * 100 + uncovers(s, m).length * 10 + (typeof m.a === "number" ? ROW[m.a] : 0) + (typeof m.b === "number" ? ROW[m.b] : 0);
  };
  ps.sort((x, y) => score(y) - score(x));
  const out: Move[] = ps;
  if (s.stock.length) out.push({ k: "draw" });
  else if (canRedeal(s)) out.push({ k: "redeal" });
  return out;
}

const COVER_MASK = COVERS.map((c) => c.reduce((m, q) => m | (1 << q), 0));

/**
 * Search on bitmasks. The stock and waste always keep the deck's cyclic order
 * (waste bottom to top, then stock top to bottom), so "which stock cards are left"
 * plus "how many of them are on the waste" describes them exactly.
 *
 * With unlimited redeals any stock card can be brought to the top of the waste by
 * going round again, so the search there only tracks which cards are left.
 */
export function solve(start: State, budget = 200_000): { solved: boolean; nodes: number } {
  const P = start.pyr.map((c) => (c === null ? 0 : value(c)));
  let pm0 = 0;
  for (let p = 0; p < SIZE; p++) if (start.pyr[p] !== null) pm0 |= 1 << p;
  const S = [...start.waste, ...start.stock.slice().reverse()].map(value);
  const n = S.length;
  const unlimited = start.max < 0;
  const seen = new Map<number, Set<number>>();
  let nodes = 0;
  let out = false;

  const visit = (pm: number, sk: number) => {
    let set = seen.get(pm);
    if (!set) seen.set(pm, (set = new Set()));
    if (set.has(sk)) return false;
    set.add(sk);
    return true;
  };
  const kings = (pm: number) => {
    let again = true;
    while (again) {
      again = false;
      for (let p = SIZE - 1; p >= 0; p--)
        if (pm & (1 << p) && P[p] === 13 && !(pm & COVER_MASK[p])) {
          pm &= ~(1 << p);
          again = true;
        }
    }
    return pm;
  };
  const exposedList = (pm: number) => {
    const e: number[] = [];
    for (let p = SIZE - 1; p >= 0; p--) if (pm & (1 << p) && !(pm & COVER_MASK[p])) e.push(p);
    return e;
  };

  // unlimited: (pyramid, stock cards left)
  const goFree = (pm: number, sm: number): boolean => {
    pm = kings(pm);
    if (!pm) return true;
    if (!visit(pm, sm)) return false;
    if (++nodes > budget) {
      out = true;
      return false;
    }
    const e = exposedList(pm);
    for (let x = 0; x < e.length; x++)
      for (let y = x + 1; y < e.length; y++)
        if (P[e[x]] + P[e[y]] === 13 && goFree(pm & ~(1 << e[x]) & ~(1 << e[y]), sm)) return true;
    if (out) return false;
    for (const p of e) {
      const want = 13 - P[p];
      // one stock card of each value is enough to try
      let tried = 0;
      for (let i = 0; i < n; i++)
        if (sm & (1 << i) && S[i] === want && !(tried & (1 << want))) {
          tried |= 1 << want;
          if (goFree(pm & ~(1 << p), sm & ~(1 << i))) return true;
          if (out) return false;
        }
    }
    return false;
  };

  // limited: (pyramid, stock cards left, cards on the waste, redeals used)
  const goLim = (pm: number, sm: number, k: number, pass: number): boolean => {
    pm = kings(pm);
    // a King on top of the waste goes too
    for (;;) {
      if (!k) break;
      let top = -1;
      for (let i = 0, c = 0; i < n; i++) if (sm & (1 << i) && ++c === k) top = i;
      if (S[top] !== 13) break;
      sm &= ~(1 << top);
      k--;
    }
    if (!pm) return true;
    const sk = (sm * 32 + k) * 4 + pass;
    if (!visit(pm, sk)) return false;
    if (++nodes > budget) {
      out = true;
      return false;
    }
    const e = exposedList(pm);
    for (let x = 0; x < e.length; x++)
      for (let y = x + 1; y < e.length; y++)
        if (P[e[x]] + P[e[y]] === 13 && goLim(pm & ~(1 << e[x]) & ~(1 << e[y]), sm, k, pass)) return true;
    if (out) return false;
    let top = -1;
    let left = 0;
    for (let i = 0; i < n; i++)
      if (sm & (1 << i)) {
        left++;
        if (left === k) top = i;
      }
    if (top >= 0)
      for (const p of e)
        if (P[p] + S[top] === 13) {
          if (goLim(pm & ~(1 << p), sm & ~(1 << top), k - 1, pass)) return true;
          if (out) return false;
        }
    if (k < left) return goLim(pm, sm, k + 1, pass);
    if (left && pass < start.max) return goLim(pm, sm, 0, pass + 1);
    return false;
  };

  const sm0 = n ? (n >= 31 ? -1 : (1 << n) - 1) : 0;
  const solved = unlimited ? goFree(pm0, sm0) : goLim(pm0, sm0, start.waste.length, start.redeals);
  return { solved, nodes };
}

/** Can this position still be won? (true / false / null when the search ran out of budget) */
export function winnable(s: State, budget = 60_000): boolean | null {
  const r = solve(s, budget);
  return r.solved ? true : r.nodes > budget ? null : false;
}

/* ------------------------------------------------------------------ */
/* Teach me                                                             */
/* ------------------------------------------------------------------ */

/** Why a move is worth making, so "Teach me" can say it in plain words. */
export type Lesson =
  | { kind: "king"; card: Card; from: "pyr" | "w"; frees: Card[] }
  | { kind: "pair"; a: Card; b: Card; frees: Card[]; peak: boolean; bottom: boolean }
  | { kind: "waste"; a: Card; b: Card; frees: Card[]; last: boolean; peak: boolean }
  | { kind: "draw"; why: "none" | "save" }
  | { kind: "redeal"; left: number };

export function lessonFor(s: State, m: Move): Lesson {
  if (m.k === "draw") return { kind: "draw", why: pairs(s).length ? "save" : "none" };
  if (m.k === "redeal") return { kind: "redeal", left: s.max < 0 ? -1 : s.max - s.redeals - 1 };
  const frees = uncovers(s, m).map((p) => s.pyr[p]!);
  const peak = uncovers(s, m).includes(0) || (pyramidLeft(s) <= 3 && s.pyr[0] !== null);
  if (m.b === null) return { kind: "king", card: cardAt(s, m.a)!, from: m.a === "w" ? "w" : "pyr", frees };
  const w = m.a === "w" ? m.a : m.b === "w" ? m.b : null;
  if (w) {
    const other = (m.a === "w" ? m.b : m.a) as Loc;
    // the waste card comes back only if there's a redeal left
    const last = s.max >= 0 && s.redeals >= s.max;
    return { kind: "waste", a: cardAt(s, "w")!, b: cardAt(s, other)!, frees, last, peak };
  }
  const a = cardAt(s, m.a)!;
  const b = cardAt(s, m.b)!;
  const bottom = ROW[m.a as number] === ROWS - 1 || ROW[m.b as number] === ROWS - 1;
  return { kind: "pair", a, b, frees, peak, bottom };
}

/**
 * The move "Teach me" shows: the best-looking move from which the solver still
 * finds a win. "lost" when no winning line is left (undo a few moves).
 */
export function teachMove(s: State, budget = 150_000): Move | "lost" | null {
  if (won(s)) return null;
  const moves = candidates(s);
  // a pair that's on the winning line found from here, else the first candidate that still wins
  const per = Math.max(5000, Math.floor(budget / Math.max(1, moves.length)));
  let unknown: Move | null = null;
  for (const m of moves) {
    const next = takeKings(apply(s, m));
    if (won(next)) return m;
    const r = solve(next, per);
    if (r.solved) return m;
    if (r.nodes > per && !unknown) unknown = m;
  }
  return unknown ?? "lost";
}

/* ------------------------------------------------------------------ */
/* A casual player, for grading deals                                   */
/* ------------------------------------------------------------------ */

/** Plays like a beginner: any pair it sees (pyramid pairs first), else draws. Returns true on a win. */
export function casualPlay(start: State, rand: () => number): boolean {
  let s = clone(start);
  for (let guard = 0; guard < 2000; guard++) {
    takeKings(s);
    if (won(s)) return true;
    const ps = pairs(s);
    if (ps.length) {
      const pyr = ps.filter((m) => m.k === "pair" && m.a !== "w" && m.b !== "w");
      const pool = pyr.length && rand() < 0.7 ? pyr : ps;
      s = apply(s, pool[Math.floor(rand() * pool.length)]);
    } else if (s.stock.length) s = apply(s, { k: "draw" });
    else if (canRedeal(s)) {
      if (s.max < 0 && s.redeals > 12) return false;
      s = apply(s, { k: "redeal" });
    } else return false;
  }
  return false;
}
