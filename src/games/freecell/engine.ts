/**
 * FreeCell with the classic numbered deals (the same deal numbers players
 * know from Windows): every deal but #11982 can be solved.
 */
import { isRed, rankOf, suitOf, type Card } from "../cards/cards";

export type State = { cells: (Card | null)[]; found: Card[][]; tab: Card[][] };
export type Pile = { k: "cell" | "found" | "tab"; i: number };

// classic suit order clubs, diamonds, hearts, spades -> our spades 0, hearts 1, diamonds 2, clubs 3
const MS_SUIT = [3, 2, 1, 0];

/** The classic Microsoft deal for game number `n`. */
export function deal(n: number): State {
  let seed = n;
  const rand = () => {
    seed = (seed * 214013 + 2531011) & 0x7fffffff;
    return seed >> 16;
  };
  const deck = Array.from({ length: 52 }, (_, i) => i);
  const order: number[] = [];
  for (let i = 0; i < 52; i++) {
    const left = 52 - i;
    const j = rand() % left;
    order.push(deck[j]);
    deck[j] = deck[left - 1];
  }
  const tab: Card[][] = Array.from({ length: 8 }, () => []);
  order.forEach((ms, i) => {
    const rank = Math.floor(ms / 4) + 1;
    const suit = MS_SUIT[ms % 4];
    tab[i % 8].push(suit * 13 + rank - 1);
  });
  return { cells: [null, null, null, null], found: [[], [], [], []], tab };
}

export const clone = (s: State): State => ({
  cells: s.cells.slice(),
  found: s.found.map((p) => p.slice()),
  tab: s.tab.map((p) => p.slice()),
});
const top = <T>(a: T[]) => a[a.length - 1];

export const freeCells = (s: State) => s.cells.filter((c) => c === null).length;
export const emptyCols = (s: State) => s.tab.filter((p) => !p.length).length;
/** How many cards can move at once (using free cells and empty columns as scratch space). */
export const maxMove = (s: State, toEmpty: boolean) =>
  (freeCells(s) + 1) * 2 ** Math.max(0, emptyCols(s) - (toEmpty ? 1 : 0));

/** Foundation piles are fixed per suit (spades, hearts, diamonds, clubs). */
export const fitsFoundation = (s: State, c: Card) =>
  s.found[suitOf(c)].length === rankOf(c) - 1;

export function pickable(s: State, p: Pile, idx: number): Card[] | null {
  if (p.k === "cell") return s.cells[p.i] !== null ? [s.cells[p.i]!] : null;
  if (p.k === "found")
    return s.found[p.i].length && idx === s.found[p.i].length - 1
      ? [top(s.found[p.i])]
      : null;
  const pile = s.tab[p.i];
  if (idx < 0 || idx >= pile.length) return null;
  const run = pile.slice(idx);
  for (let j = 1; j < run.length; j++)
    if (
      isRed(run[j]) === isRed(run[j - 1]) ||
      rankOf(run[j]) !== rankOf(run[j - 1]) - 1
    )
      return null;
  return run;
}

export function canMove(s: State, from: Pile, idx: number, to: Pile): boolean {
  const run = pickable(s, from, idx);
  if (!run || (from.k === to.k && from.i === to.i)) return false;
  if (to.k === "cell") return run.length === 1 && s.cells[to.i] === null;
  if (to.k === "found")
    return (
      run.length === 1 && to.i === suitOf(run[0]) && fitsFoundation(s, run[0])
    );
  const dest = s.tab[to.i];
  if (!dest.length) return run.length <= maxMove(s, true);
  const u = top(dest);
  return (
    isRed(u) !== isRed(run[0]) &&
    rankOf(u) === rankOf(run[0]) + 1 &&
    run.length <= maxMove(s, false)
  );
}

function take(s: State, p: Pile, n: number): Card[] {
  if (p.k === "cell") {
    const c = s.cells[p.i]!;
    s.cells[p.i] = null;
    return [c];
  }
  const arr = p.k === "found" ? s.found[p.i] : s.tab[p.i];
  return arr.splice(arr.length - n, n);
}
function put(s: State, p: Pile, cards: Card[]) {
  if (p.k === "cell") s.cells[p.i] = cards[0];
  else (p.k === "found" ? s.found[p.i] : s.tab[p.i]).push(...cards);
}

/** Send cards home when they can no longer be needed on the table. Returns how many went. */
export function autoHome(s: State): number {
  let moved = 0;
  let again = true;
  while (again) {
    again = false;
    const safe = (c: Card) => {
      if (!fitsFoundation(s, c)) return false;
      const r = rankOf(c);
      if (r <= 2) return true;
      const opp = isRed(c) ? [0, 3] : [1, 2];
      return opp.every((f) => s.found[f].length >= r - 1);
    };
    for (let i = 0; i < 4; i++) {
      const c = s.cells[i];
      if (c !== null && safe(c)) {
        s.cells[i] = null;
        s.found[suitOf(c)].push(c);
        moved++;
        again = true;
      }
    }
    for (const p of s.tab) {
      if (p.length && safe(top(p))) {
        const c = p.pop()!;
        s.found[suitOf(c)].push(c);
        moved++;
        again = true;
      }
    }
  }
  return moved;
}

export function apply(
  s0: State,
  from: Pile,
  idx: number,
  to: Pile,
): { s: State; home: number } {
  const s = clone(s0);
  const n = from.k === "tab" ? s.tab[from.i].length - idx : 1;
  put(s, to, take(s, from, n));
  const home = autoHome(s);
  return { s, home };
}

export const won = (s: State) => s.found.every((p) => p.length === 13);

/** Where a tapped card should go: home, then onto a column, then an empty column, then a free cell. */
export function bestTarget(s: State, from: Pile, idx: number): Pile | null {
  const run = pickable(s, from, idx);
  if (!run) return null;
  if (run.length === 1 && from.k !== "found" && fitsFoundation(s, run[0]))
    return { k: "found", i: suitOf(run[0]) };
  for (let t = 0; t < 8; t++)
    if (s.tab[t].length && canMove(s, from, idx, { k: "tab", i: t }))
      return { k: "tab", i: t };
  if (!(from.k === "tab" && idx === 0))
    for (let t = 0; t < 8; t++)
      if (!s.tab[t].length && canMove(s, from, idx, { k: "tab", i: t }))
        return { k: "tab", i: t };
  if (run.length === 1 && from.k === "tab") {
    const c = s.cells.findIndex((x) => x === null);
    if (c >= 0) return { k: "cell", i: c };
  }
  return null;
}

/* ---------------- solver (offline, to grade deals) ---------------- */

export function key(s: State) {
  const cells = s.cells
    .filter((c) => c !== null)
    .sort((a, b) => a! - b!)
    .join(",");
  const tab = s.tab
    .map((p) => p.join(","))
    .sort()
    .join("|");
  return `${cells}/${s.found.map((p) => p.length).join(",")}/${tab}`;
}

/** Lower is closer to solved. */
function score(s: State) {
  let h = (52 - s.found.reduce((a, p) => a + p.length, 0)) * 4;
  h += (4 - freeCells(s)) * 2;
  for (const p of s.tab) {
    // cards sitting above a lower card of the same suit are blocking
    for (let i = 0; i < p.length; i++)
      for (let j = i + 1; j < p.length; j++)
        if (rankOf(p[j]) > rankOf(p[i]) && suitOf(p[j]) !== suitOf(p[i])) {
          h += 1;
          break;
        }
  }
  return h - emptyCols(s) * 3;
}

/** A step back along the path the solver took (so it can hand the winning line to "Teach me"). */
type Trail = { m: Move; prev: Trail | null } | null;
type Node = { s: State; f: number; g: number; back: Trail };

export function solve(
  start: State,
  budget = 30_000,
): { solved: boolean; nodes: number; path?: Move[] } {
  const seen = new Set<string>();
  const s0 = clone(start);
  autoHome(s0);
  // simple best-first search with a binary heap
  const heap: Node[] = [{ s: s0, f: score(s0), g: 0, back: null }];
  const pushH = (x: Node) => {
    heap.push(x);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p].f <= heap[i].f) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  };
  const popH = () => {
    const t = heap[0];
    const last = heap.pop()!;
    if (heap.length) {
      heap[0] = last;
      let i = 0;
      for (;;) {
        const l = i * 2 + 1;
        const r = l + 1;
        let m = i;
        if (l < heap.length && heap[l].f < heap[m].f) m = l;
        if (r < heap.length && heap[r].f < heap[m].f) m = r;
        if (m === i) break;
        [heap[m], heap[i]] = [heap[i], heap[m]];
        i = m;
      }
    }
    return t;
  };
  let nodes = 0;
  while (heap.length) {
    const { s, g, back } = popH();
    if (won(s)) {
      const path: Move[] = [];
      for (let t = back; t; t = t.prev) path.unshift(t.m);
      return { solved: true, nodes, path };
    }
    const k = key(s);
    if (seen.has(k)) continue;
    seen.add(k);
    if (++nodes > budget) return { solved: false, nodes };
    const sources: Pile[] = [
      ...[0, 1, 2, 3].map((i) => ({ k: "cell" as const, i })),
      ...[...Array(8).keys()].map((i) => ({ k: "tab" as const, i })),
    ];
    for (const from of sources) {
      const len =
        from.k === "cell"
          ? s.cells[from.i] === null
            ? 0
            : 1
          : s.tab[from.i].length;
      if (!len) continue;
      const idxs: number[] = [];
      if (from.k === "cell") idxs.push(0);
      else
        for (let i = len - 1; i >= 0 && pickable(s, from, i); i--) idxs.push(i);
      for (const idx of idxs) {
        const targets: Pile[] = [
          ...[...Array(8).keys()].map((i) => ({ k: "tab" as const, i })),
        ];
        if (from.k === "tab" && idx === len - 1) {
          const c = s.cells.findIndex((x) => x === null);
          if (c >= 0) targets.push({ k: "cell", i: c });
          const card = s.tab[from.i][idx];
          targets.push({ k: "found", i: suitOf(card) });
        }
        if (from.k === "cell")
          targets.push({ k: "found", i: suitOf(s.cells[from.i]!) });
        let triedEmpty = false;
        for (const to of targets) {
          if (to.k === "tab" && !s.tab[to.i].length) {
            if (triedEmpty || (from.k === "tab" && idx === 0)) continue;
            triedEmpty = true;
          }
          if (!canMove(s, from, idx, to)) continue;
          const { s: n } = apply(s, from, idx, to);
          pushH({
            s: n,
            f: score(n) + (g + 1) * 0.5,
            g: g + 1,
            back: { m: { from, idx, to }, prev: back },
          });
        }
      }
    }
  }
  return { solved: false, nodes };
}

/* ---------------- "Teach me" ---------------- */

export type Move = { from: Pile; idx: number; to: Pile };

/** How far a card is from going home: 1 means it can go next. */
const need = (s: State, c: Card) => rankOf(c) - s.found[suitOf(c)].length;

/** Every legal move worth thinking about (one empty column stands for all of them). */
export function moves(s: State): Move[] {
  const out: Move[] = [];
  const emptyT = s.tab.findIndex((p) => !p.length);
  const freeC = s.cells.findIndex((c) => c === null);
  for (let i = 0; i < 4; i++) {
    const c = s.cells[i];
    if (c === null) continue;
    const from: Pile = { k: "cell", i };
    if (fitsFoundation(s, c))
      out.push({ from, idx: 0, to: { k: "found", i: suitOf(c) } });
    for (let t = 0; t < 8; t++)
      if (s.tab[t].length && canMove(s, from, 0, { k: "tab", i: t }))
        out.push({ from, idx: 0, to: { k: "tab", i: t } });
    if (emptyT >= 0) out.push({ from, idx: 0, to: { k: "tab", i: emptyT } });
  }
  for (let t = 0; t < 8; t++) {
    const p = s.tab[t];
    const from: Pile = { k: "tab", i: t };
    for (let idx = p.length - 1; idx >= 0 && pickable(s, from, idx); idx--) {
      if (idx === p.length - 1) {
        if (fitsFoundation(s, p[idx]))
          out.push({ from, idx, to: { k: "found", i: suitOf(p[idx]) } });
        if (freeC >= 0) out.push({ from, idx, to: { k: "cell", i: freeC } });
      }
      for (let u = 0; u < 8; u++)
        if (s.tab[u].length && canMove(s, from, idx, { k: "tab", i: u }))
          out.push({ from, idx, to: { k: "tab", i: u } });
      if (
        emptyT >= 0 &&
        idx > 0 &&
        canMove(s, from, idx, { k: "tab", i: emptyT })
      )
        out.push({ from, idx, to: { k: "tab", i: emptyT } });
    }
  }
  return out;
}

/** How good a position looks to a careful player: cards home, room to move, low cards close to the top. */
function worth(s: State): number {
  const free = freeCells(s);
  let v =
    s.found.reduce((a, p) => a + p.length, 0) * 100 +
    free * 10 +
    (free ? 15 : 0) +
    emptyCols(s) * 30;
  for (const p of s.tab) {
    for (let i = 0; i < p.length; i++) {
      const n = need(s, p[i]);
      const above = p.length - 1 - i;
      if (n === 1) v -= above * 8;
      else if (n === 2) v -= above * 3;
      if (
        i > 0 &&
        isRed(p[i]) !== isRed(p[i - 1]) &&
        rankOf(p[i - 1]) === rankOf(p[i]) + 1
      )
        v += 3;
    }
  }
  for (const c of s.cells) if (c !== null) v -= need(s, c) * 0.5;
  return v;
}

/** A winning line from some position: keys[i] is the position before moves[i]. */
export type Plan = { keys: string[]; moves: Move[] };

/**
 * The move "Teach me" shows. A card that can go home goes first (as long as the
 * deal stays winnable). Otherwise Hops follows a winning line found by the solver,
 * kept in `cache` between lessons so the player always makes progress; it is
 * worked out again only after a card goes home or the player tries something else.
 */
export function teachMove(
  s: State,
  seen: string[] = [],
  cache: { plan: Plan | null } = { plan: null },
): Move | null {
  const all = moves(s);
  if (!all.length) return null;
  const home = all
    .filter((m) => m.to.k === "found")
    .sort(
      (a, b) => (a.from.k === "cell" ? 0 : 1) - (b.from.k === "cell" ? 0 : 1),
    );
  for (const m of home) {
    const { s: n } = apply(s, m.from, m.idx, m.to);
    if (won(n) || solve(n, 3000).solved) {
      cache.plan = null;
      return m;
    }
  }
  const k = key(s);
  let i = cache.plan ? cache.plan.keys.indexOf(k) : -1;
  if (i < 0 && !home.length) {
    const r = solve(s, 30_000);
    if (r.solved && r.path) {
      const keys: string[] = [];
      let cur = s;
      for (const m of r.path) {
        keys.push(key(cur));
        cur = apply(cur, m.from, m.idx, m.to).s;
      }
      cache.plan = { keys, moves: r.path };
      i = 0;
    }
  }
  if (cache.plan && i >= 0 && cache.plan.moves[i]) return cache.plan.moves[i];
  return guessMove(s, seen);
}

/**
 * When the solver can't find a line in time: the move that looks best to a
 * careful player, skipping positions already seen (no going round in circles)
 * and preferring one the solver still thinks can win.
 */
function guessMove(s: State, seen: string[], budget = 25_000): Move | null {
  const avoid = new Set([...seen, key(s)]);
  const scored = moves(s).map((m) => {
    const { s: n } = apply(s, m.from, m.idx, m.to);
    const bonus = m.to.k === "found" ? 5 : m.to.k === "cell" ? -2 : 0;
    return { m, n, k: key(n), v: worth(n) + bonus };
  });
  if (!scored.length) return null;
  scored.sort((a, b) => b.v - a.v);
  // new positions first; going back to an old one only if nothing new still wins
  const fresh = scored.filter((x) => !avoid.has(x.k));
  const list = [...fresh, ...scored.filter((x) => avoid.has(x.k))];
  let spent = 0;
  for (const x of list) {
    if (won(x.n)) return x.m;
    if (spent >= budget) break;
    const r = solve(x.n, 2500);
    spent += r.nodes;
    if (r.solved) return x.m;
  }
  return list[0].m;
}

export type FcLesson =
  | { kind: "home"; card: Card; low: boolean }
  | {
      kind: "dig";
      card: Card;
      target: Card;
      to: "tab" | "cell" | "empty";
      onto: Card | null;
      lastCell: boolean;
    }
  | { kind: "cell"; card: Card; lastCell: boolean }
  | { kind: "fromCell"; card: Card }
  | { kind: "emptyCol"; card: Card; onto: Card }
  | { kind: "king"; card: Card }
  | { kind: "intoEmpty"; card: Card }
  | { kind: "build"; card: Card; onto: Card };

/** Why a move is a good idea, in the terms a beginner can learn from. */
export function lessonFor(s: State, m: Move): FcLesson {
  const card = pickable(s, m.from, m.idx)![0];
  if (m.to.k === "found") return { kind: "home", card, low: rankOf(card) <= 2 };
  const onto =
    m.to.k === "tab" && s.tab[m.to.i].length ? top(s.tab[m.to.i]) : null;
  const lastCell = m.to.k === "cell" && freeCells(s) === 1;
  if (m.from.k === "cell") return { kind: "fromCell", card };
  // the lowest card waiting under the cards that move, nearest first
  const below = s.tab[m.from.i].slice(0, m.idx);
  let target: Card | null = null;
  for (let i = below.length - 1; i >= 0; i--) {
    const n = need(s, below[i]);
    if (n <= 2 && (target === null || n < need(s, target))) target = below[i];
  }
  if (target !== null)
    return {
      kind: "dig",
      card,
      target,
      to: m.to.k === "cell" ? "cell" : onto === null ? "empty" : "tab",
      onto,
      lastCell,
    };
  if (m.to.k === "cell") return { kind: "cell", card, lastCell };
  if (m.idx === 0 && onto !== null) return { kind: "emptyCol", card, onto };
  if (onto === null)
    return rankOf(card) === 13
      ? { kind: "king", card }
      : { kind: "intoEmpty", card };
  return { kind: "build", card, onto };
}
