/**
 * Shut the Box: a row of tiles 1–9 (or 1–12), two dice. Roll, then shut any set of open tiles that adds up to the
 * roll. When the tiles from 7 up are all shut, a player may roll one die instead of two. When nothing adds up to the
 * roll, the round is over and its score is the sum of the tiles still open (lowest wins). Shutting every tile is
 * "shutting the box": a score of 0 and an instant win.
 *
 * Each player plays one full round in turn; after everyone has played, the lowest score wins (equal lowest: a draw).
 * Pure functions only: the browser, the bots and the online table (tables/src/plugins/shutthebox.ts) share them.
 * Tiles are kept as a bitmask: bit k is tile k + 1.
 */

export type Rand = () => number;
export type Level = "easy" | "medium" | "hard";
export type Tiles = 9 | 12;

export type State = {
  tiles: Tiles;
  /** Number of players. */
  n: number;
  /** Who played the first round. */
  first: number;
  /** Whose round it is. */
  cur: number;
  /** Rounds finished so far. */
  done: number;
  /** The current player's open tiles. */
  open: number;
  /** The dice on the table: [] before a roll, then one or two faces until tiles are shut. */
  dice: number[];
  /** Rolls made in the current round (the Daily's dice are picked by this). */
  rolls: number;
  /** Each player's score once their round is over. */
  scores: (number | null)[];
  over: boolean;
  winner: number | "draw" | null;
  /** The player who shut the box, if anyone did. */
  shutBy: number | null;
};

export type Plan = { kind: "roll"; one: boolean } | { kind: "shut"; mask: number };

export const full = (tiles: Tiles) => (1 << tiles) - 1;
/** The tiles from 7 up: while any is open, both dice must be rolled. */
export const highMask = (tiles: Tiles) => full(tiles) & ~0x3f;
export const isOpen = (mask: number, tile: number) => ((mask >> (tile - 1)) & 1) === 1;
export function tilesOf(mask: number): number[] {
  const out: number[] = [];
  for (let k = 0; mask >> k; k++) if ((mask >> k) & 1) out.push(k + 1);
  return out;
}
export const maskOf = (tiles: readonly number[]) => tiles.reduce((m, t) => m | (1 << (t - 1)), 0);
export function sumOf(mask: number): number {
  let s = 0;
  for (let k = 0; mask >> k; k++) if ((mask >> k) & 1) s += k + 1;
  return s;
}
export const countOf = (mask: number) => tilesOf(mask).length;
export const total = (dice: readonly number[]) => dice.reduce((a, b) => a + b, 0);

export function newGame(n: number, opts: { tiles?: Tiles; first?: number } = {}): State {
  const tiles: Tiles = opts.tiles === 12 ? 12 : 9;
  const players = Math.max(1, Math.min(4, Math.floor(n) || 1));
  const first = Math.max(0, Math.min(players - 1, Math.floor(opts.first ?? 0) || 0));
  return {
    tiles,
    n: players,
    first,
    cur: first,
    done: 0,
    open: full(tiles),
    dice: [],
    rolls: 0,
    scores: Array.from({ length: players }, () => null),
    over: false,
    winner: null,
    shutBy: null,
  };
}

/* ---------------- which sets of tiles make a total ---------------- */

const SETS = new Map<string, number[][]>();
/** Every set of tiles (bitmask) adding up to each total 0–12, for a box of `tiles`. */
function setsFor(tiles: Tiles): number[][] {
  const key = String(tiles);
  const hit = SETS.get(key);
  if (hit) return hit;
  const by: number[][] = Array.from({ length: 13 }, () => []);
  // only tiles up to 12 can be part of a set adding up to 12 or less
  const lim = 1 << Math.min(tiles, 12);
  for (let m = 1; m < lim; m++) {
    const s = sumOf(m);
    if (s <= 12) by[s].push(m);
  }
  // fewer tiles first, then the highest tile first: the order Hops reads them in
  for (const l of by) l.sort((a, b) => countOf(a) - countOf(b) || Math.max(...tilesOf(b)) - Math.max(...tilesOf(a)));
  SETS.set(key, by);
  return by;
}

/** The sets of open tiles that add up to `t`. */
export function fits(tiles: Tiles, open: number, t: number): number[] {
  if (t < 1 || t > 12) return [];
  return setsFor(tiles)[t].filter((m) => (m & open) === m);
}
export const canFit = (tiles: Tiles, open: number, t: number) => fits(tiles, open, t).length > 0;

/** May the player to roll choose one die? Only while every open tile is 6 or lower. */
export const canOneDie = (s: State) => !s.over && s.dice.length === 0 && (s.open & highMask(s.tiles)) === 0;
export const oneDieOk = (tiles: Tiles, open: number) => (open & highMask(tiles)) === 0;

/** Roll: `faces` come from the server, a seeded Daily or Math.random. One face only when one die is allowed. */
export function roll(s: State, faces: readonly number[]): State | null {
  if (s.over || s.dice.length) return null;
  if (faces.length !== 1 && faces.length !== 2) return null;
  if (faces.some((f) => !Number.isInteger(f) || f < 1 || f > 6)) return null;
  if (faces.length === 1 && !canOneDie(s)) return null;
  return { ...s, dice: faces.slice(), rolls: s.rolls + 1 };
}

/** Dice are on the table and no set of open tiles adds up to them: the round is over. */
export const isStuck = (s: State) => !s.over && s.dice.length > 0 && !canFit(s.tiles, s.open, total(s.dice));

/** Is `mask` a set the player may shut now? */
export const canShut = (s: State, mask: number) =>
  !s.over && s.dice.length > 0 && mask > 0 && (mask & s.open) === mask && sumOf(mask) === total(s.dice);

/** Shut the tiles in `mask`. Shutting the last open tile ends the game at once: that player wins. */
export function shut(s: State, mask: number): State | null {
  if (!canShut(s, mask)) return null;
  const open = s.open & ~mask;
  if (open === 0) {
    const scores = s.scores.slice();
    scores[s.cur] = 0;
    return { ...s, open, dice: [], scores, over: true, winner: s.cur, shutBy: s.cur, done: s.done + 1 };
  }
  return { ...s, open, dice: [] };
}

/** The lowest score wins once everyone has played; equal lowest is a draw. */
function decideWinner(scores: (number | null)[]): number | "draw" {
  const done = scores.map((x, i) => ({ x: x ?? Infinity, i }));
  const low = Math.min(...done.map((d) => d.x));
  const at = done.filter((d) => d.x === low);
  return at.length === 1 ? at[0].i : "draw";
}

/** The current round is over (stuck): score the open tiles and pass the box on, or end the game. */
export function endRound(s: State): State | null {
  if (!isStuck(s)) return null;
  const scores = s.scores.slice();
  scores[s.cur] = sumOf(s.open);
  const done = s.done + 1;
  if (done >= s.n) return { ...s, scores, done, over: true, winner: decideWinner(scores) };
  return { ...s, scores, done, cur: (s.cur + 1) % s.n, open: full(s.tiles), dice: [], rolls: 0 };
}

/** The score the player now rolling has to beat (the lowest finished score so far), or null. */
export function target(s: State): number | null {
  const sc = s.scores.filter((x, i): x is number => x !== null && i !== s.cur);
  return sc.length ? Math.min(...sc) : null;
}

/* ---------------- chances ---------------- */

/** Ways to roll each total with two dice (out of 36). */
export const TWO = [0, 0, 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1];

/** Out of 36 two-dice rolls, how many fit these open tiles. */
export function fitTwo(tiles: Tiles, open: number): number {
  let k = 0;
  for (let t = 2; t <= 12; t++) if (canFit(tiles, open, t)) k += TWO[t];
  return k;
}
/** Out of 6 one-die rolls, how many fit. */
export function fitOne(tiles: Tiles, open: number): number {
  let k = 0;
  for (let t = 1; t <= 6; t++) if (canFit(tiles, open, t)) k++;
  return k;
}
/** The chance (0–1) that the next roll fits, rolling the better number of dice. */
export function fitChance(tiles: Tiles, open: number): number {
  if (!open) return 1;
  const two = fitTwo(tiles, open) / 36;
  return oneDieOk(tiles, open) ? Math.max(two, fitOne(tiles, open) / 6) : two;
}

/* ---------------- Hops ---------------- */

/**
 * Exact play over every set of open tiles. `cost(open)` is what ending a round stuck with `open` is worth
 * (lower is better); a shut box costs 0. The value of a set is the expected cost of rolling from it with the best
 * number of dice and the best set to shut after each roll.
 */
type Table = { v: Float64Array; one: Uint8Array };
const TABLES = new Map<string, Table>();

function costFor(goal: number | null): (open: number) => number {
  if (goal === null) return (open) => sumOf(open);
  // beat the score to beat: 0 for lower, ½ for equal (a draw), 1 for higher
  return (open) => {
    const s = sumOf(open);
    return s < goal ? 0 : s === goal ? 0.5 : 1;
  };
}

function table(tiles: Tiles, goal: number | null): Table {
  const key = `${tiles}:${goal ?? "x"}`;
  const hit = TABLES.get(key);
  if (hit) return hit;
  const size = 1 << tiles;
  const v = new Float64Array(size);
  const one = new Uint8Array(size);
  const cost = costFor(goal);
  const sets = setsFor(tiles);
  const hi = highMask(tiles);
  // shutting tiles only clears bits, so every set reached is numerically smaller: fill in increasing order
  for (let open = 1; open < size; open++) {
    const stuck = cost(open);
    const best = (t: number) => {
      let b = Infinity;
      for (const m of sets[t]) if ((m & open) === m && v[open & ~m] < b) b = v[open & ~m];
      return b === Infinity ? stuck : b;
    };
    let two = 0;
    for (let t = 2; t <= 12; t++) two += (TWO[t] / 36) * best(t);
    v[open] = two;
    if ((open & hi) === 0) {
      let o = 0;
      for (let t = 1; t <= 6; t++) o += best(t) / 6;
      if (o < two - 1e-12) {
        v[open] = o;
        one[open] = 1;
      }
    }
  }
  TABLES.set(key, { v, one });
  return { v, one };
}

/** Expected cost of the position before a roll (Hard's view of it). */
export const valueOf = (tiles: Tiles, open: number, goal: number | null = null) => (open ? table(tiles, goal).v[open] : 0);

/** Hard: the exact best plan. `goal` is the score to beat (null: keep the score as low as possible). */
function hardPlan(s: State, goal: number | null): Plan | null {
  const tb = table(s.tiles, goal);
  if (!s.dice.length) return { kind: "roll", one: canOneDie(s) && tb.one[s.open] === 1 };
  const opts = fits(s.tiles, s.open, total(s.dice));
  if (!opts.length) return null;
  let best = opts[0];
  for (const m of opts) if (tb.v[s.open & ~m] < tb.v[s.open & ~best] - 1e-12) best = m;
  return { kind: "shut", mask: best };
}

/** Hops' move. Easy picks any set that fits; Medium shuts the highest tiles it can; Hard plays exactly. */
export function decide(s: State, level: Level, rand: Rand = Math.random): Plan | null {
  if (s.over) return null;
  if (level === "hard") return hardPlan(s, target(s));
  if (!s.dice.length) {
    if (!canOneDie(s)) return { kind: "roll", one: false };
    // Medium always takes one die once it may; Easy sometimes forgets
    return { kind: "roll", one: level === "medium" ? true : rand() < 0.5 };
  }
  const opts = fits(s.tiles, s.open, total(s.dice));
  if (!opts.length) return null;
  if (level === "easy") return { kind: "shut", mask: opts[Math.floor(rand() * opts.length)] };
  // the set with the highest tile in it, then the fewest tiles
  let best = opts[0];
  const top = (m: number) => Math.max(...tilesOf(m));
  for (const m of opts) if (top(m) > top(best) || (top(m) === top(best) && countOf(m) < countOf(best))) best = m;
  return { kind: "shut", mask: best };
}

/** "Teach me": the best plan with what it does to the next roll's chances, and the runner-up to compare with. */
export type Lesson =
  | { kind: "dice"; one: boolean; f1: number; f2: number }
  | { kind: "roll" }
  | { kind: "tiles"; mask: number; only: boolean; pct: number; alt: number | null; altPct: number };

export function lesson(s: State): Lesson | null {
  const p = hardPlan(s, target(s));
  if (!p) return null;
  if (p.kind === "roll") {
    if (!canOneDie(s)) return { kind: "roll" };
    return { kind: "dice", one: p.one, f1: fitOne(s.tiles, s.open), f2: fitTwo(s.tiles, s.open) };
  }
  const opts = fits(s.tiles, s.open, total(s.dice));
  const pct = (m: number) => Math.round(fitChance(s.tiles, s.open & ~m) * 100);
  const others = opts.filter((m) => m !== p.mask);
  let alt: number | null = null;
  for (const m of others) if (alt === null || pct(m) > pct(alt)) alt = m;
  return { kind: "tiles", mask: p.mask, only: opts.length === 1, pct: pct(p.mask), alt, altPct: alt === null ? 0 : pct(alt) };
}

/* ---------------- Daily ---------------- */

function mulberry32(a: number): Rand {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function daySeed(day: string): number {
  let h = 2166136261;
  for (const ch of `shutthebox:${day}`) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return h >>> 0;
}
export const randomDice = (n: number, rand: Rand) => Array.from({ length: n }, () => 1 + Math.floor(rand() * 6));

/** Today's dice, the same for everyone: a pair per roll of the round; rolling one die takes the first. */
export function dailyDice(day: string, rollNo: number, n: number): number[] {
  const r = mulberry32(daySeed(day) ^ Math.imul(rollNo + 1, 0x9e3779b1));
  r();
  return randomDice(2, r).slice(0, n);
}

/** Hops plays today's dice at Hard: the score to match. */
export function dailyPar(day: string): number {
  let s = newGame(1, { tiles: 9 });
  for (let k = 0; k < 40 && !s.over; k++) {
    const p = decide(s, "hard");
    if (!p) {
      s = endRound(s) ?? s;
      continue;
    }
    if (p.kind === "roll") s = roll(s, dailyDice(day, s.rolls, p.one ? 1 : 2)) ?? s;
    else s = shut(s, p.mask) ?? s;
  }
  return s.scores[0] ?? sumOf(s.open);
}
