/**
 * Spider solitaire: two decks, ten columns. Build down regardless of suit,
 * but only same-suit runs move together; a full King-to-Ace run of one suit
 * leaves the table. 1, 2 or 4 suits set the difficulty.
 */
import {
  makeDeck,
  mulberry32,
  rankOf,
  shuffle,
  suitOf,
  type Card,
} from "../cards/cards";

export type Suits = 1 | 2 | 4;
export type State = {
  stock: Card[]; // dealt 10 at a time
  tab: Card[][];
  up: boolean[];
  done: Card[][]; // completed runs (King first)
  suits: Suits;
};

const SUIT_SETS: Record<Suits, number[]> = {
  1: [0],
  2: [0, 1],
  4: [0, 1, 2, 3],
};

export function deal(seed: number, suits: Suits): State {
  const cards = shuffle(makeDeck(2, SUIT_SETS[suits]), mulberry32(seed));
  const up = new Array<boolean>(104).fill(false);
  const tab: Card[][] = Array.from({ length: 10 }, () => []);
  let k = 0;
  for (let i = 0; i < 54; i++) tab[i % 10].push(cards[k++]);
  tab.forEach((p) => (up[p[p.length - 1]] = true));
  return { stock: cards.slice(k), tab, up, done: [], suits };
}

export const clone = (s: State): State => ({
  stock: s.stock.slice(),
  tab: s.tab.map((p) => p.slice()),
  up: s.up.slice(),
  done: s.done.map((p) => p.slice()),
  suits: s.suits,
});
const top = <T>(a: T[]) => a[a.length - 1];

/** Cards that move together if you pick column `t` at `idx`: a same-suit descending run. */
export function pickable(s: State, t: number, idx: number): Card[] | null {
  const p = s.tab[t];
  if (idx < 0 || idx >= p.length || !s.up[p[idx]]) return null;
  for (let j = idx + 1; j < p.length; j++) {
    if (
      suitOf(p[j]) !== suitOf(p[j - 1]) ||
      rankOf(p[j]) !== rankOf(p[j - 1]) - 1
    )
      return null;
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

/** Every column needs a card before a deal, unless too few cards are left on the table to cover them all. */
export const canDeal = (s: State) =>
  s.stock.length > 0 &&
  (s.tab.every((p) => p.length > 0) ||
    s.tab.reduce((n, p) => n + p.length, 0) < 10);

export type Result = { s: State; flipped: Card | null; completed: number };

/** Remove finished King..Ace runs and turn over newly exposed cards. */
function settle(
  s: State,
  touched: number[],
): { flipped: Card | null; completed: number } {
  let flipped: Card | null = null;
  let completed = 0;
  for (const t of touched) {
    const p = s.tab[t];
    if (p.length >= 13) {
      const run = p.slice(-13);
      const ok = run.every(
        (c, i) =>
          s.up[c] && suitOf(c) === suitOf(run[0]) && rankOf(c) === 13 - i,
      );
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
  const same = cols.find(
    (t) =>
      s.tab[t].length &&
      rankOf(top(s.tab[t])) === want &&
      suitOf(top(s.tab[t])) === suitOf(run[0]),
  );
  if (same !== undefined) return same;
  // moving the whole column onto another card only helps if it frees something
  const any = cols.find(
    (t) => s.tab[t].length && rankOf(top(s.tab[t])) === want,
  );
  if (any !== undefined) return any;
  if (idx === 0) return null;
  const empty = cols.find((t) => !s.tab[t].length);
  return empty ?? null;
}

/** One "Teach me" step: the move Hops highlights and the reason he gives for it. */
export type LessonKind =
  | "complete"
  | "uncover"
  | "clear"
  | "suit"
  | "build"
  | "empty"
  | "fill"
  | "deal";
export type Lesson = {
  kind: LessonKind;
  move: [number, number, number] | "deal";
};

/** A compact picture of the table, to spot moves that only walk back to an earlier one. */
const keyOf = (s: State) =>
  s.tab.map((p) => p.map((c) => (s.up[c] ? c : -c - 1)).join(",")).join("|") +
  `#${s.stock.length}`;

/** Face-down cards in a column. */
const hidden = (s: State, t: number) => s.tab[t].filter((c) => !s.up[c]).length;

/**
 * "Teach me": the next move the way a good player thinks, best idea first.
 * Finish a King-to-Ace run; turn over a hidden card; empty a column; build in
 * one suit; tidy a run onto a card one higher; use an empty column; and only
 * when nothing helps, deal (filling empty columns first, since a deal needs
 * every column covered). `past` holds earlier tables, so Hops never suggests
 * going back to one of them.
 */
export function teach(s: State, past: State[] = []): Lesson | null {
  const seen = new Set([...past, s].map(keyOf));
  const ideas = moveIdeas(s, seen);
  if (ideas.length) {
    // among equally good ideas, pick the one that sets up the best next move
    const tier = Math.floor(ideas[0].score / 100);
    let pick = ideas[0];
    let bestNext = -1;
    for (const idea of ideas) {
      if (Math.floor(idea.score / 100) !== tier) break;
      const next = moveIdeas(move(s, ...idea.m).s, seen)[0];
      const v = (next?.score ?? 0) + idea.score / 1000;
      if (v > bestNext) {
        bestNext = v;
        pick = idea;
      }
    }
    return { kind: pick.kind, move: pick.m };
  }
  if (canDeal(s)) return { kind: "deal", move: "deal" };
  const empties = [...Array(10).keys()].filter((t) => !s.tab[t].length);
  if (!empties.length) return null;

  // a deal needs every column covered; with no deals left, an empty column helps rearrange
  const e = empties[0];
  let park: Idea | null = null;
  for (const { f, i, below, linked } of topRuns(s)) {
    if (below === null || (linked && !s.stock.length)) continue;
    const score =
      (linked ? 0 : 50) +
      (rankOf(s.tab[f][i]) === 13 ? 20 : 0) +
      (s.tab[f].length - i) / 100;
    if ((!park || score > park.score) && !seen.has(keyOf(move(s, f, i, e).s)))
      park = { m: [f, i, e], score, kind: s.stock.length ? "fill" : "empty" };
  }
  if (park) return { kind: park.kind, move: park.m };
  if (s.stock.length) {
    // every column is one clean run: split the tallest to fill the gap
    const f = [...Array(10).keys()]
      .filter((t) => s.tab[t].length > 1)
      .sort((a, b) => s.tab[b].length - s.tab[a].length)[0];
    if (f !== undefined)
      return { kind: "fill", move: [f, s.tab[f].length - 1, e] };
  }
  return null;
}

type Idea = { m: [number, number, number]; score: number; kind: LessonKind };

/** The longest run of each column, what it sits on, and whether that card is already one higher. */
function topRuns(s: State) {
  const runs: { f: number; i: number; below: Card | null; linked: boolean }[] =
    [];
  for (let f = 0; f < 10; f++) {
    const p = s.tab[f];
    const i = p.findIndex((_, j) => !!pickable(s, f, j));
    if (i < 0) continue;
    const below = i > 0 ? p[i - 1] : null;
    runs.push({
      f,
      i,
      below,
      linked:
        below !== null && s.up[below] && rankOf(below) === rankOf(p[i]) + 1,
    });
  }
  return runs;
}

/** Every good move on the table (best first), skipping ones that lead back to a `seen` table. */
function moveIdeas(s: State, seen: Set<string>): Idea[] {
  const out: Idea[] = [];
  const add = (
    m: [number, number, number],
    kind: LessonKind,
    score: number,
  ) => {
    if (!seen.has(keyOf(move(s, ...m).s))) out.push({ m, score, kind });
  };
  // a move that completes a run (any same-suit tail may go, not just the longest)
  for (let f = 0; f < 10; f++) {
    for (let i = 0; i < s.tab[f].length; i++) {
      if (!pickable(s, f, i)) continue;
      for (let t = 0; t < 10; t++) {
        if (
          s.tab[t].length &&
          canMove(s, f, i, t) &&
          move(s, f, i, t).completed
        )
          add([f, i, t], "complete", 900);
      }
    }
  }
  const runs = topRuns(s);
  const onHidden = runs.some((r) => r.below !== null && !s.up[r.below]);
  const empty = s.tab.findIndex((p) => !p.length);
  for (const { f, i, below, linked } of runs) {
    const len = s.tab[f].length - i;
    for (let t = 0; t < 10; t++) {
      if (!canMove(s, f, i, t)) continue;
      if (!s.tab[t].length) {
        // parking a run in an empty column is worth it when it turns a card over
        if (below !== null && !s.up[below] && t === empty)
          add([f, i, t], "empty", 340 - hidden(s, f) + len / 100);
        continue;
      }
      const same = suitOf(top(s.tab[t])) === suitOf(s.tab[f][i]);
      const bonus = (same ? 5 : 0) + len / 100; // same suit first, then longer runs
      if (below !== null && !s.up[below]) {
        // fewer hidden cards left in that column = closer to an empty column
        add([f, i, t], "uncover", 400 - hidden(s, f) * 5 + bonus);
      } else if (below === null) {
        // an empty column only helps if there's a hidden card to dig out, or no deals left
        if (onHidden || !s.stock.length) add([f, i, t], "clear", 300 + bonus);
      } else if (linked) {
        // only worth it to swap a mixed-suit link for a same-suit one
        if (same && suitOf(below) !== suitOf(s.tab[f][i]))
          add([f, i, t], "suit", 200 + bonus);
      } else
        add([f, i, t], same && s.suits > 1 ? "suit" : "build", 100 + bonus);
    }
  }
  return out.sort((a, b) => b.score - a.score);
}
