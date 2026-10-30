/**
 * Klondike solitaire rules, plus a solver used offline to pick deals that are
 * guaranteed to be winnable (see scripts/klondike-seeds.ts).
 */
import {
  isRed,
  makeDeck,
  mulberry32,
  rankOf,
  shuffle,
  suitOf,
  type Card,
} from "../cards/cards";

export type Draw = 1 | 3;
export type State = {
  stock: Card[]; // top = last
  waste: Card[]; // top = last
  found: Card[][]; // 4 piles, top = last
  tab: Card[][]; // 7 piles, top = last
  up: boolean[]; // face-up flag per card id
  draw: Draw;
};

export type Pile = { k: "stock" | "waste" | "found" | "tab"; i: number };
export type Move =
  { from: Pile; to: Pile; n: number; flip?: boolean } | { draw: true };

export function deal(seed: number, draw: Draw): State {
  const cards = shuffle(makeDeck(), mulberry32(seed));
  const up = new Array<boolean>(52).fill(false);
  const tab: Card[][] = [];
  let k = 0;
  for (let i = 0; i < 7; i++) {
    const pile: Card[] = [];
    for (let j = 0; j <= i; j++) pile.push(cards[k++]);
    up[pile[pile.length - 1]] = true;
    tab.push(pile);
  }
  return {
    stock: cards.slice(k).reverse(),
    waste: [],
    found: [[], [], [], []],
    tab,
    up,
    draw,
  };
}

export const clone = (s: State): State => ({
  stock: s.stock.slice(),
  waste: s.waste.slice(),
  found: s.found.map((p) => p.slice()),
  tab: s.tab.map((p) => p.slice()),
  up: s.up.slice(),
  draw: s.draw,
});

const top = <T>(a: T[]) => a[a.length - 1];

/** Can `c` go on foundation pile `f`? */
export function fitsFoundation(s: State, c: Card, f: number) {
  const p = s.found[f];
  if (!p.length) return rankOf(c) === 1;
  const t = top(p);
  return suitOf(t) === suitOf(c) && rankOf(c) === rankOf(t) + 1;
}
/** Can a run starting with `c` go on tableau pile `t`? */
export function fitsTableau(s: State, c: Card, t: number) {
  const p = s.tab[t];
  if (!p.length) return rankOf(c) === 13;
  const u = top(p);
  return s.up[u] && isRed(u) !== isRed(c) && rankOf(u) === rankOf(c) + 1;
}
/** Index of the foundation a card should go to, or -1. */
export function foundationFor(s: State, c: Card) {
  for (let f = 0; f < 4; f++)
    if (s.found[f].length && fitsFoundation(s, c, f)) return f;
  if (rankOf(c) === 1) return s.found.findIndex((p) => !p.length);
  return -1;
}

/** The cards that would move if you pick up pile `p` at index `idx`. */
export function pickable(s: State, p: Pile, idx: number): Card[] | null {
  if (p.k === "waste")
    return idx === s.waste.length - 1 && s.waste.length ? [top(s.waste)] : null;
  if (p.k === "found")
    return idx === s.found[p.i].length - 1 && s.found[p.i].length
      ? [top(s.found[p.i])]
      : null;
  if (p.k === "tab") {
    const pile = s.tab[p.i];
    if (idx < 0 || idx >= pile.length || !s.up[pile[idx]]) return null;
    const run = pile.slice(idx);
    for (let j = 1; j < run.length; j++) {
      if (
        isRed(run[j]) === isRed(run[j - 1]) ||
        rankOf(run[j]) !== rankOf(run[j - 1]) - 1
      )
        return null;
    }
    return run;
  }
  return null;
}

export function canMove(s: State, from: Pile, idx: number, to: Pile): boolean {
  const cards = pickable(s, from, idx);
  if (!cards) return false;
  if (from.k === to.k && from.i === to.i) return false;
  if (to.k === "found")
    return cards.length === 1 && fitsFoundation(s, cards[0], to.i);
  if (to.k === "tab") return fitsTableau(s, cards[0], to.i);
  return false;
}

function pileArr(s: State, p: Pile): Card[] {
  return p.k === "stock"
    ? s.stock
    : p.k === "waste"
      ? s.waste
      : p.k === "found"
        ? s.found[p.i]
        : s.tab[p.i];
}

/** Apply a move; returns the new state and whether a face-down card was turned over. */
export function apply(s0: State, m: Move): { s: State; flipped: Card | null } {
  const s = clone(s0);
  if ("draw" in m) {
    if (s.stock.length) {
      const n = Math.min(s.draw, s.stock.length);
      for (let i = 0; i < n; i++) {
        const c = s.stock.pop()!;
        s.up[c] = true;
        s.waste.push(c);
      }
    } else {
      // recycle the waste back into the stock
      while (s.waste.length) {
        const c = s.waste.pop()!;
        s.up[c] = false;
        s.stock.push(c);
      }
    }
    return { s, flipped: null };
  }
  const src = pileArr(s, m.from);
  const moved = src.splice(src.length - m.n, m.n);
  pileArr(s, m.to).push(...moved);
  let flipped: Card | null = null;
  if (m.from.k === "tab" && src.length && !s.up[top(src)]) {
    s.up[top(src)] = true;
    flipped = top(src);
  }
  return { s, flipped };
}

export const won = (s: State) => s.found.every((p) => p.length === 13);

/** Every face-down card is turned and the stock is empty: the rest can play itself. */
export const canAutoFinish = (s: State) =>
  !s.stock.length &&
  !s.waste.length &&
  s.tab.every((p) => p.every((c) => s.up[c]));

/** Best destination for a tapped card/run, foundation first. */
export function bestTarget(s: State, from: Pile, idx: number): Pile | null {
  const cards = pickable(s, from, idx);
  if (!cards) return null;
  if (cards.length === 1 && from.k !== "found") {
    const f = foundationFor(s, cards[0]);
    if (f >= 0) return { k: "found", i: f };
  }
  // prefer a non-empty tableau pile, then an empty one (kings), nearest first
  const order = [...Array(7).keys()].sort(
    (a, b) =>
      Math.abs(a - (from.k === "tab" ? from.i : 0)) -
      Math.abs(b - (from.k === "tab" ? from.i : 0)),
  );
  for (const t of order)
    if (s.tab[t].length && canMove(s, from, idx, { k: "tab", i: t }))
      return { k: "tab", i: t };
  // don't shuffle a king that already sits alone on an empty column
  if (from.k === "tab" && idx === 0) return null;
  for (const t of order)
    if (!s.tab[t].length && canMove(s, from, idx, { k: "tab", i: t }))
      return { k: "tab", i: t };
  return null;
}

/** A helpful move for the Hint button, or a draw if nothing else helps, or null when stuck. */
export function hint(s: State): Move | null {
  // 1. anything to a foundation
  if (s.waste.length && foundationFor(s, top(s.waste)) >= 0)
    return {
      from: { k: "waste", i: 0 },
      to: { k: "found", i: foundationFor(s, top(s.waste)) },
      n: 1,
    };
  for (let t = 0; t < 7; t++) {
    const p = s.tab[t];
    if (p.length && foundationFor(s, top(p)) >= 0)
      return {
        from: { k: "tab", i: t },
        to: { k: "found", i: foundationFor(s, top(p)) },
        n: 1,
      };
  }
  // 2. moves that turn over a face-down card
  for (let t = 0; t < 7; t++) {
    const p = s.tab[t];
    const first = p.findIndex((c) => s.up[c]);
    if (first <= 0) continue;
    for (let u = 0; u < 7; u++)
      if (u !== t && canMove(s, { k: "tab", i: t }, first, { k: "tab", i: u }))
        return {
          from: { k: "tab", i: t },
          to: { k: "tab", i: u },
          n: p.length - first,
        };
  }
  // 3. waste card onto the tableau
  if (s.waste.length) {
    for (let u = 0; u < 7; u++)
      if (
        canMove(s, { k: "waste", i: 0 }, s.waste.length - 1, { k: "tab", i: u })
      )
        return { from: { k: "waste", i: 0 }, to: { k: "tab", i: u }, n: 1 };
  }
  // 4. a king into an empty column from a pile that has cards under it
  for (let t = 0; t < 7; t++) {
    const p = s.tab[t];
    const first = p.findIndex((c) => s.up[c]);
    if (first > 0 && rankOf(p[first]) === 13) {
      const e = s.tab.findIndex((x) => !x.length);
      if (e >= 0)
        return {
          from: { k: "tab", i: t },
          to: { k: "tab", i: e },
          n: p.length - first,
        };
    }
  }
  if (s.stock.length || s.waste.length) return { draw: true };
  return null;
}

/* ------------------------------------------------------------------ */
/* Solver (offline): depth-first search with memo, used to keep only   */
/* deals that can be won. Returns the number of positions explored.    */
/* ------------------------------------------------------------------ */

function key(s: State) {
  const tab = s.tab
    .map((p) => p.map((c) => (s.up[c] ? c + 64 : c)).join(","))
    .sort()
    .join("|");
  return `${s.stock.join(",")}/${s.waste.join(",")}/${s.found.map((p) => p.length).join(",")}/${tab}`;
}

/** Foundation moves that can never hurt (classic "safe" rule). */
export function safeAuto(s: State): State {
  let changed = true;
  while (changed) {
    changed = false;
    const tryCard = (c: Card): number => {
      const f = foundationFor(s, c);
      if (f < 0) return -1;
      const r = rankOf(c);
      if (r <= 2) return f;
      const red = isRed(c);
      const opp = s.found
        .filter((p) => p.length && isRed(p[0]) !== red)
        .map((p) => p.length);
      const minOpp = opp.length < 2 ? 0 : Math.min(...opp);
      return minOpp >= r - 1 ? f : -1;
    };
    if (s.waste.length) {
      const f = tryCard(top(s.waste));
      if (f >= 0) {
        s.found[f].push(s.waste.pop()!);
        changed = true;
      }
    }
    for (const p of s.tab) {
      if (!p.length) continue;
      const f = tryCard(top(p));
      if (f >= 0) {
        s.found[f].push(p.pop()!);
        if (p.length && !s.up[top(p)]) s.up[top(p)] = true;
        changed = true;
      }
    }
  }
  return s;
}

export function solve(
  start: State,
  budget = 200_000,
): { solved: boolean; nodes: number } {
  const seen = new Set<string>();
  let nodes = 0;
  const stack: State[] = [safeAuto(clone(start))];
  while (stack.length) {
    const s = stack.pop()!;
    if (won(s) || canAutoFinish(s)) return { solved: true, nodes };
    const k = key(s);
    if (seen.has(k)) continue;
    seen.add(k);
    if (++nodes > budget) return { solved: false, nodes };
    const next = candidates(s).map((m) => safeAuto(apply(s, m).s));
    stack.push(...next);
  }
  return { solved: false, nodes };
}

/** Moves worth trying, lowest priority first (the solver pops from the end). */
export function candidates(s: State): Move[] {
  const out: Move[] = [];
  // draw / recycle last (lowest priority, pushed first)
  if (s.stock.length || s.waste.length) out.push({ draw: true });
  // waste to tableau
  if (s.waste.length)
    for (let u = 0; u < 7; u++)
      if (
        canMove(s, { k: "waste", i: 0 }, s.waste.length - 1, { k: "tab", i: u })
      )
        out.push({ from: { k: "waste", i: 0 }, to: { k: "tab", i: u }, n: 1 });
  // tableau to tableau: whole face-up runs that reveal a card or move a king to an empty column
  for (let t = 0; t < 7; t++) {
    const p = s.tab[t];
    if (!p.length) continue;
    const first = p.findIndex((c) => s.up[c]);
    for (let u = 0; u < 7; u++) {
      if (u === t) continue;
      if (!s.tab[u].length && first === 0) continue; // pointless
      if (canMove(s, { k: "tab", i: t }, first, { k: "tab", i: u }))
        out.push({
          from: { k: "tab", i: t },
          to: { k: "tab", i: u },
          n: p.length - first,
        });
    }
    // partial run moves that let the uncovered card go home
    for (let j = first + 1; j < p.length; j++) {
      if (foundationFor(s, p[j - 1]) < 0) continue;
      for (let u = 0; u < 7; u++)
        if (
          u !== t &&
          s.tab[u].length &&
          canMove(s, { k: "tab", i: t }, j, { k: "tab", i: u })
        )
          out.push({
            from: { k: "tab", i: t },
            to: { k: "tab", i: u },
            n: p.length - j,
          });
    }
  }
  // anything to a foundation (highest priority, pushed last)
  if (s.waste.length && foundationFor(s, top(s.waste)) >= 0)
    out.push({
      from: { k: "waste", i: 0 },
      to: { k: "found", i: foundationFor(s, top(s.waste)) },
      n: 1,
    });
  for (let t = 0; t < 7; t++) {
    const p = s.tab[t];
    if (p.length && foundationFor(s, top(p)) >= 0)
      out.push({
        from: { k: "tab", i: t },
        to: { k: "found", i: foundationFor(s, top(p)) },
        n: 1,
      });
  }
  return out;
}

/** Why a move is worth making, so "Teach me" can say it in plain words. */
export type SolLesson =
  | { kind: "homeLow"; card: Card }
  | { kind: "home"; card: Card; flips: boolean }
  | { kind: "kingEmpty"; card: Card; flips: boolean }
  | { kind: "flip"; card: Card; onto: Card }
  | { kind: "empty"; card: Card; onto: Card }
  | { kind: "free"; card: Card; onto: Card; freed: Card }
  | { kind: "waste"; card: Card; onto: Card }
  | { kind: "build"; card: Card; onto: Card }
  | { kind: "draw" }
  | { kind: "recycle" };

export function lessonFor(s: State, m: Move): SolLesson {
  if ("draw" in m)
    return s.stock.length ? { kind: "draw" } : { kind: "recycle" };
  const src = pileArr(s, m.from);
  const card = src[src.length - m.n];
  const rest = src.length - m.n; // cards left behind in the source pile
  const under = m.from.k === "tab" && rest > 0 ? src[rest - 1] : null;
  const flips = under !== null && !s.up[under];
  if (m.to.k === "found")
    return rankOf(card) <= 2
      ? { kind: "homeLow", card }
      : { kind: "home", card, flips };
  const dest = s.tab[m.to.i];
  if (!dest.length) return { kind: "kingEmpty", card, flips };
  const onto = top(dest);
  if (m.from.k === "waste") return { kind: "waste", card, onto };
  if (flips) return { kind: "flip", card, onto };
  if (m.from.k === "tab" && rest === 0) return { kind: "empty", card, onto };
  if (under !== null && foundationFor(s, under) >= 0)
    return { kind: "free", card, onto, freed: under };
  return { kind: "build", card, onto };
}

/**
 * A hint that keeps the game winnable: try each sensible move, best first, and
 * return the first one from which the solver still finds a win.
 * "lost" means no winning line was found from here (usually: undo a few moves).
 */
export function winningHint(s: State, budget = 120_000): Move | "lost" | null {
  if (won(s)) return null;
  const moves = candidates(s).reverse();
  const per = Math.max(4000, Math.floor(budget / Math.max(1, moves.length)));
  for (const m of moves) {
    const next = safeAuto(apply(s, m).s);
    if (won(next) || canAutoFinish(next) || solve(next, per).solved) return m;
  }
  return "lost";
}
