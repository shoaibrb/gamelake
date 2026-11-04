import { hashSeed, mulberry32 } from "../minesweeper/engine";

/** Each jar holds four layers of water. */
export const CAP = 4;
/** Jars, bottom layer first; a layer is a colour index. */
export type Tubes = number[][];
export type Mode = "easy" | "medium" | "hard" | "daily";
export type Move = [from: number, to: number];

/* ---------------- Rules ---------------- */

/** Colour on top of a jar, or -1 when empty. */
export const topColor = (t: number[]) => (t.length ? t[t.length - 1] : -1);

/** How many layers of the top colour sit together at the top of a jar. */
export function topRun(t: number[]): number {
  if (!t.length) return 0;
  const c = t[t.length - 1];
  let n = 0;
  for (let i = t.length - 1; i >= 0 && t[i] === c; i--) n++;
  return n;
}

/** A jar that is full of one colour (it gets a lily cork). */
export const isDone = (t: number[]) =>
  t.length === CAP && t.every((c) => c === t[0]);

/** How many layers would pour from jar a into jar b (0 = not allowed). */
export function pourAmount(ts: Tubes, a: number, b: number): number {
  if (a === b) return 0;
  const from = ts[a];
  const to = ts[b];
  if (!from?.length || !to || to.length >= CAP) return 0;
  if (to.length && topColor(to) !== topColor(from)) return 0;
  return Math.min(topRun(from), CAP - to.length);
}

export function pour(ts: Tubes, a: number, b: number): Tubes {
  const n = pourAmount(ts, a, b);
  if (!n) return ts;
  const out = ts.slice();
  const c = topColor(ts[a]);
  out[a] = ts[a].slice(0, ts[a].length - n);
  out[b] = [...ts[b], ...Array<number>(n).fill(c)];
  return out;
}

export const isWon = (ts: Tubes) => ts.every((t) => !t.length || isDone(t));

/**
 * The jars after `moves` from `start` (with an empty extra jar added first when `extra`), or null if
 * a pour along the way isn't allowed. Races replay a player's pours with this on the table server.
 */
export function replayPours(start: Tubes, moves: Move[], extra = false): Tubes | null {
  let ts = extra ? [...start, []] : start;
  for (const [a, b] of moves) {
    if (!pourAmount(ts, a, b)) return null;
    ts = pour(ts, a, b);
  }
  return ts;
}

/** Moves that can change something. With `useful`, skips pours that can never help a solution. */
export function legalMoves(ts: Tubes, useful = false): Move[] {
  const out: Move[] = [];
  let firstEmpty = -1;
  for (let b = 0; b < ts.length; b++)
    if (!ts[b].length) {
      firstEmpty = b;
      break;
    }
  for (let a = 0; a < ts.length; a++) {
    const from = ts[a];
    if (!from.length) continue;
    if (useful && isDone(from)) continue;
    const uniform = topRun(from) === from.length;
    for (let b = 0; b < ts.length; b++) {
      if (!pourAmount(ts, a, b)) continue;
      if (useful) {
        const to = ts[b];
        // all empty jars are alike: only try the first one
        if (!to.length && b !== firstEmpty) continue;
        // moving a whole single-colour jar into an empty one changes nothing
        if (!to.length && uniform) continue;
        // a partial pour into a jar that then still can't take the rest only shuffles water around,
        // unless it empties the source's colour into a same-coloured jar
        if (
          to.length &&
          uniform &&
          from.length > to.length &&
          topRun(to) === to.length
        )
          // pour the smaller pile onto the bigger one instead (both orders reach the same sorted jar)
          continue;
      }
      out.push([a, b]);
    }
  }
  return out;
}

/** The same position whatever order the jars are in. */
export const stateKey = (ts: Tubes) =>
  ts
    .map((t) => t.join(",")) // "," keeps colour 10 apart from colours 1 then 0
    .sort()
    .join("|");

/**
 * A lower bound on the pours still needed: each pour can join at most one pair of
 * separate same-coloured pieces, and a sorted board has one piece per colour.
 */
export function lowerBound(ts: Tubes): number {
  let pieces = 0;
  const colours = new Set<number>();
  for (const t of ts) {
    for (let i = 0; i < t.length; i++) {
      colours.add(t[i]);
      if (i === 0 || t[i] !== t[i - 1]) pieces++;
    }
  }
  return pieces - colours.size;
}

/* ---------------- Solver ---------------- */

type Node = {
  ts: Tubes;
  g: number;
  f: number;
  parent: Node | null;
  move: Move | null;
};

class Heap {
  a: Node[] = [];
  push(n: Node) {
    const a = this.a;
    a.push(n);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (a[p].f < n.f || (a[p].f === n.f && a[p].g >= n.g)) break;
      a[i] = a[p];
      i = p;
    }
    a[i] = n;
  }
  pop(): Node | undefined {
    const a = this.a;
    const top = a[0];
    const last = a.pop();
    if (a.length && last) {
      let i = 0;
      for (;;) {
        const l = i * 2 + 1;
        const r = l + 1;
        let m = i;
        let mv = last;
        if (l < a.length && better(a[l], mv)) {
          m = l;
          mv = a[l];
        }
        if (r < a.length && better(a[r], mv)) {
          m = r;
          mv = a[r];
        }
        if (m === i) break;
        a[i] = a[m];
        i = m;
      }
      a[i] = last;
    }
    return top;
  }
  get size() {
    return this.a.length;
  }
}
const better = (x: Node, y: Node) => x.f < y.f || (x.f === y.f && x.g > y.g);

export type Solution = { moves: Move[]; optimal: boolean };

/**
 * Best-first search over positions (A* with the lower bound above; weight > 1 trades
 * shortest for fast). Returns the pours to a sorted board, or null if there is none
 * (or the search ran out of budget).
 */
export function solve(
  start: Tubes,
  {
    weight = 1,
    maxNodes = 150000,
  }: { weight?: number; maxNodes?: number } = {},
): Solution | null {
  if (isWon(start)) return { moves: [], optimal: true };
  const seen = new Map<string, number>();
  const open = new Heap();
  open.push({
    ts: start,
    g: 0,
    f: weight * lowerBound(start),
    parent: null,
    move: null,
  });
  seen.set(stateKey(start), 0);
  let expanded = 0;
  while (open.size) {
    const n = open.pop()!;
    if (isWon(n.ts)) {
      const moves: Move[] = [];
      for (let x: Node | null = n; x && x.move; x = x.parent)
        moves.push(x.move);
      return { moves: moves.reverse(), optimal: weight === 1 };
    }
    if ((seen.get(stateKey(n.ts)) ?? Infinity) < n.g) continue;
    if (++expanded > maxNodes) return null;
    for (const mv of legalMoves(n.ts, true)) {
      const ts = pour(n.ts, mv[0], mv[1]);
      const k = stateKey(ts);
      const g = n.g + 1;
      if ((seen.get(k) ?? Infinity) <= g) continue;
      seen.set(k, g);
      open.push({ ts, g, f: g + weight * lowerBound(ts), parent: n, move: mv });
    }
  }
  return null;
}

/** Solve quickly, falling back to greedier searches on big boards. */
export function solveFast(ts: Tubes): Solution | null {
  return (
    solve(ts, { weight: 1.5, maxNodes: 20000 }) ??
    solve(ts, { weight: 3, maxNodes: 40000 }) ??
    solve(ts, { weight: 8, maxNodes: 80000 })
  );
}

/**
 * The line Hops plays and teaches: shortest possible on boards up to 8 colours,
 * close to shortest on bigger ones. Level par comes from the same search.
 */
export function solveBest(ts: Tubes): Solution | null {
  const colours = new Set(ts.flat()).size;
  return (
    (colours <= 8 ? solve(ts, { weight: 1, maxNodes: 60000 }) : null) ??
    solve(ts, { weight: 1.3, maxNodes: 60000 }) ??
    solveFast(ts)
  );
}

/* ---------------- Levels ---------------- */

export type LevelSpec = { colours: number; empty: number; minMoves: number };

/** How a level in each mode is built; colours grow a little as you climb. */
export function levelSpec(mode: Mode, level: number): LevelSpec {
  switch (mode) {
    case "easy":
      return level <= 3
        ? { colours: 4, empty: 2, minMoves: 8 }
        : { colours: 5, empty: 2, minMoves: 11 };
    case "medium":
      return level <= 5
        ? { colours: 7, empty: 2, minMoves: 18 }
        : { colours: 8, empty: 2, minMoves: 21 };
    case "hard":
      return level <= 3
        ? { colours: 10, empty: 2, minMoves: 28 }
        : level <= 8
          ? { colours: 11, empty: 2, minMoves: 31 }
          : { colours: 12, empty: 2, minMoves: 34 };
    case "daily":
      return { colours: 9, empty: 2, minMoves: 24 };
  }
}

export type Level = { tubes: Tubes; par: number; colours: number };

/** Which settings make a candidate level count as too easy. */
function tooEasy(ts: Tubes): boolean {
  for (const t of ts) {
    // a jar that starts nearly sorted gives the game away
    if (t.length && topRun(t) >= 3) return true;
    let same = 0;
    for (let i = 1; i < t.length; i++) if (t[i] === t[i - 1]) same++;
    if (same >= 2) return true;
  }
  return false;
}

/**
 * Deal a level: shuffle all the layers into the jars, then keep it only if the
 * solver can sort it and the best line needs at least the mode's minimum pours.
 */
export function makeLevel(spec: LevelSpec, seed: number): Level {
  const rnd = mulberry32(seed);
  let fallback: Level | null = null;
  for (let attempt = 0; attempt < 400; attempt++) {
    const layers: number[] = [];
    for (let c = 0; c < spec.colours; c++)
      for (let k = 0; k < CAP; k++) layers.push(c);
    for (let i = layers.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [layers[i], layers[j]] = [layers[j], layers[i]];
    }
    const tubes: Tubes = [];
    for (let c = 0; c < spec.colours; c++)
      tubes.push(layers.slice(c * CAP, c * CAP + CAP));
    for (let e = 0; e < spec.empty; e++) tubes.push([]);
    if (tooEasy(tubes)) continue;
    if (lowerBound(tubes) < spec.minMoves * 0.6) continue;
    const sol = solveBest(tubes);
    if (!sol) continue;
    const lvl = { tubes, par: sol.moves.length, colours: spec.colours };
    if (sol.moves.length >= spec.minMoves) return lvl;
    if (!fallback || lvl.par > fallback.par) fallback = lvl;
  }
  if (fallback) return fallback;
  // never expected: a sorted board shifted one layer is always solvable with two empty jars
  return makeLevel({ ...spec, minMoves: 0 }, seed + 1);
}

export const levelSeed = (mode: Mode, level: number, day?: string) =>
  hashSeed(
    mode === "daily" ? `watersort-daily-${day}` : `watersort-${mode}-${level}`,
  );

/* ---------------- Teach me ---------------- */

export type Why =
  | { kind: "finish"; colour: number }
  | { kind: "stack"; colour: number; reveals: number | null }
  | { kind: "free"; colour: number; under: number }
  | { kind: "park"; colour: number };

/** Plain-language reason for a pour, worked out from the board before it. */
export function explain(ts: Tubes, [a, b]: Move): Why {
  const from = ts[a];
  const to = ts[b];
  const colour = topColor(from);
  const n = pourAmount(ts, a, b);
  const after = pour(ts, a, b);
  if (isDone(after[b])) return { kind: "finish", colour };
  const rest = from.slice(0, from.length - n);
  const under = rest.length ? rest[rest.length - 1] : -1;
  if (!to.length) {
    if (under >= 0) return { kind: "free", colour, under };
    return { kind: "park", colour };
  }
  // does the pour uncover a colour that can go somewhere useful next?
  let reveals: number | null = null;
  if (under >= 0)
    for (let k = 0; k < after.length; k++)
      if (k !== a && after[k].length < CAP && topColor(after[k]) === under) {
        reveals = under;
        break;
      }
  return { kind: "stack", colour, reveals };
}
