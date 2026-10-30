/**
 * Spider solitaire: two decks, ten columns. Build down regardless of suit,
 * but only same-suit runs move together; a full King-to-Ace run of one suit
 * leaves the table. 1, 2 or 4 suits set the difficulty.
 */
import { makeDeck, mulberry32, rankOf, shuffle, suitOf, type Card } from "../cards/cards";

export type Suits = 1 | 2 | 4;
export type State = {
  stock: Card[]; // dealt 10 at a time
  tab: Card[][];
  up: boolean[];
  done: Card[][]; // completed runs (King first)
  suits: Suits;
};

const SUIT_SETS: Record<Suits, number[]> = { 1: [0], 2: [0, 1], 4: [0, 1, 2, 3] };

export function deal(seed: number, suits: Suits): State {
  const cards = shuffle(makeDeck(2, SUIT_SETS[suits]), mulberry32(seed));
  const up = new Array<boolean>(104).fill(false);
  const tab: Card[][] = Array.from({ length: 10 }, () => []);
  let k = 0;
  for (let i = 0; i < 54; i++) tab[i % 10].push(cards[k++]);
  tab.forEach((p) => (up[p[p.length - 1]] = true));
  return { stock: cards.slice(k), tab, up, done: [], suits };
}

export const clone = (s: State): State => ({ stock: s.stock.slice(), tab: s.tab.map((p) => p.slice()), up: s.up.slice(), done: s.done.map((p) => p.slice()), suits: s.suits });
const top = <T>(a: T[]) => a[a.length - 1];

/** Cards that move together if you pick column `t` at `idx`: a same-suit descending run. */
export function pickable(s: State, t: number, idx: number): Card[] | null {
  const p = s.tab[t];
  if (idx < 0 || idx >= p.length || !s.up[p[idx]]) return null;
  for (let j = idx + 1; j < p.length; j++) {
    if (suitOf(p[j]) !== suitOf(p[j - 1]) || rankOf(p[j]) !== rankOf(p[j - 1]) - 1) return null;
  }
  return p.slice(idx);
}

export function canMove(s: State, from: number, idx: number, to: number) {
  if (from === to) return false;
  const run = pickable(s, from, idx);
  if (!run) return false;
  const dest = s.tab[to];
  return !dest.length || rankOf(top(dest)) === rankOf(run[0]) + 1;
}

export const canDeal = (s: State) => s.stock.length > 0 && s.tab.every((p) => p.length > 0);

export type Result = { s: State; flipped: Card | null; completed: number };

/** Remove finished King..Ace runs and turn over newly exposed cards. */
function settle(s: State, touched: number[]): { flipped: Card | null; completed: number } {
  let flipped: Card | null = null;
  let completed = 0;
  for (const t of touched) {
    const p = s.tab[t];
    if (p.length >= 13) {
      const run = p.slice(-13);
      const ok = run.every((c, i) => s.up[c] && suitOf(c) === suitOf(run[0]) && rankOf(c) === 13 - i);
      if (ok) {
        p.splice(-13, 13);
        s.done.push(run);
        completed++;
      }
    }
    if (p.length && !s.up[top(p)]) {
      s.up[top(p)] = true;
      flipped = top(p);
    }
  }
  return { flipped, completed };
}

export function move(s0: State, from: number, idx: number, to: number): Result {
  const s = clone(s0);
  const run = s.tab[from].splice(idx);
  s.tab[to].push(...run);
  return { s, ...settle(s, [to, from]) };
}

export function dealRow(s0: State): Result {
  const s = clone(s0);
  for (let t = 0; t < 10 && s.stock.length; t++) {
    const c = s.stock.pop()!;
    s.up[c] = true;
    s.tab[t].push(c);
  }
  return { s, ...settle(s, [...Array(10).keys()]) };
}

export const won = (s: State) => s.done.length === 8;

/** Where a tapped run should go: a same-suit parent first, then any parent, then an empty column. */
export function bestTarget(s: State, from: number, idx: number): number | null {
  const run = pickable(s, from, idx);
  if (!run) return null;
  const want = rankOf(run[0]) + 1;
  const cols = [...Array(10).keys()].filter((t) => t !== from);
  const same = cols.find((t) => s.tab[t].length && rankOf(top(s.tab[t])) === want && suitOf(top(s.tab[t])) === suitOf(run[0]));
  if (same !== undefined) return same;
  // moving the whole column onto another card only helps if it frees something
  const any = cols.find((t) => s.tab[t].length && rankOf(top(s.tab[t])) === want);
  if (any !== undefined) return any;
  if (idx === 0) return null;
  const empty = cols.find((t) => !s.tab[t].length);
  return empty ?? null;
}

/** A useful move for the Hint button: [from, idx, to], "deal", or null. */
export function hint(s: State): [number, number, number] | "deal" | null {
  let best: { m: [number, number, number]; score: number } | null = null;
  for (let f = 0; f < 10; f++) {
    const p = s.tab[f];
    for (let i = 0; i < p.length; i++) {
      if (!pickable(s, f, i)) continue;
      // only the longest run from this column is worth moving
      if (i > 0 && pickable(s, f, i - 1)) continue;
      for (let t = 0; t < 10; t++) {
        if (!s.tab[t].length || !canMove(s, f, i, t)) continue;
        let score = 1;
        if (suitOf(top(s.tab[t])) === suitOf(p[i])) score += 4;
        if (i > 0 && !s.up[p[i - 1]]) score += 3; // turns a card over
        if (i === 0) score += 2; // empties a column
        if (i > 0 && s.up[p[i - 1]] && rankOf(p[i - 1]) === rankOf(p[i]) + 1 && suitOf(p[i - 1]) !== suitOf(p[i]) && suitOf(top(s.tab[t])) !== suitOf(p[i])) score = 0; // just shuffling
        if (score > 0 && (!best || score > best.score)) best = { m: [f, i, t], score };
      }
    }
  }
  if (best) return best.m;
  if (canDeal(s)) return "deal";
  // an empty column can take any run
  const empty = s.tab.findIndex((p) => !p.length);
  if (empty >= 0) {
    for (let f = 0; f < 10; f++) {
      const p = s.tab[f];
      const i = p.findIndex((_, j) => !!pickable(s, f, j));
      if (i > 0) return [f, i, empty];
    }
  }
  return null;
}
