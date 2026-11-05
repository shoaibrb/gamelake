/**
 * Memory Match: the rules, Hops' memory and the Teach me hints. Pure functions, shared by the browser
 * and the online table (tables/src/plugins/memory.ts), so both play by exactly the same rules.
 *
 * A board is a list of picture ids, each twice. Players take turns flipping two cards; a pair is
 * theirs and they go again, two different pictures are turned back and the next player goes.
 */
import { hashSeed, mulberry32 } from "../minesweeper/engine";

export type Rand = () => number;

/** How many pictures there are (art in Art.tsx, names in strings.ts). */
export const PIC_COUNT = 36;

export type Theme = "critters" | "garden" | "mixed";
export const THEME_IDS: Theme[] = ["critters", "garden", "mixed"];
const range = (from: number, n: number) => Array.from({ length: n }, (_, i) => from + i);
/** The pictures each theme deals from (every theme has at least 18, enough for 6×6). */
export const THEMES: Record<Theme, number[]> = {
  critters: range(0, 18),
  garden: range(18, 18),
  mixed: range(0, PIC_COUNT),
};

export type SizeId = "4x3" | "4x4" | "5x4" | "6x4" | "6x6";
export const SIZE_IDS: SizeId[] = ["4x3", "4x4", "5x4", "6x4", "6x6"];
/** a × b cards (a ≥ b); the board turns whichever way fits the screen best. */
export const SIZES: Record<SizeId, { a: number; b: number; pairs: number }> = {
  "4x3": { a: 4, b: 3, pairs: 6 },
  "4x4": { a: 4, b: 4, pairs: 8 },
  "5x4": { a: 5, b: 4, pairs: 10 },
  "6x4": { a: 6, b: 4, pairs: 12 },
  "6x6": { a: 6, b: 6, pairs: 18 },
};
export const isSize = (x: unknown): x is SizeId => typeof x === "string" && (SIZE_IDS as string[]).includes(x);
export const isTheme = (x: unknown): x is Theme => typeof x === "string" && (THEME_IDS as string[]).includes(x);
export const sizeOfPairs = (pairs: number): SizeId => SIZE_IDS.find((k) => SIZES[k].pairs === pairs) ?? "4x4";

export type Level = "easy" | "medium" | "hard";

export type Game = {
  /** Picture id at each position. */
  layout: number[];
  /** Who took each card: -1 while it's still in play, else the player's index. */
  owner: number[];
  /** The card turned this turn (at most one: a second flip is settled at once). */
  open: number[];
  /** Whose turn it is. */
  cur: number;
  /** Pairs per player. */
  scores: number[];
  /** Turns (pairs of flips) per player. */
  turns: number[];
  /** Cards turned so far in the whole game. */
  flips: number;
  /** For each position: the flip number when it was last seen face up, or -1 if never. */
  seenAt: number[];
  /** Pairs in a row by the player to move. */
  streak: number;
};

export type Flip = {
  g: Game;
  /** First card of a turn, a pair (same player goes again), or two different pictures (next player). */
  kind: "first" | "match" | "miss";
  /** The card just turned. */
  at: number;
  /** For "match" and "miss": the turn's first card. */
  other: number;
};

export function shuffle<T>(xs: T[], rand: Rand): T[] {
  const a = xs.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** `pairs` different pictures from `pool`, each twice, shuffled. */
export function deal(pairs: number, pool: number[], rand: Rand): number[] {
  const pics = shuffle(pool, rand).slice(0, pairs);
  return shuffle([...pics, ...pics], rand);
}

export function newGame(layout: number[], players: number, first = 0): Game {
  const n = layout.length;
  return {
    layout,
    owner: new Array(n).fill(-1),
    open: [],
    cur: ((first % players) + players) % players,
    scores: new Array(players).fill(0),
    turns: new Array(players).fill(0),
    flips: 0,
    seenAt: new Array(n).fill(-1),
    streak: 0,
  };
}

export const canFlip = (g: Game, i: number) =>
  Number.isInteger(i) && i >= 0 && i < g.layout.length && g.owner[i] === -1 && !g.open.includes(i) && !isOver(g);

/** Turn card `i` for the player to move; null if that card can't be turned. */
export function flip(g0: Game, i: number): Flip | null {
  if (!canFlip(g0, i)) return null;
  const flips = g0.flips + 1;
  const seenAt = g0.seenAt.slice();
  seenAt[i] = flips;
  if (g0.open.length === 0) return { g: { ...g0, open: [i], flips, seenAt }, kind: "first", at: i, other: -1 };
  const j = g0.open[0];
  const turns = g0.turns.slice();
  turns[g0.cur]++;
  if (g0.layout[i] === g0.layout[j]) {
    const owner = g0.owner.slice();
    owner[i] = owner[j] = g0.cur;
    const scores = g0.scores.slice();
    scores[g0.cur]++;
    return { g: { ...g0, owner, scores, turns, open: [], flips, seenAt, streak: g0.streak + 1 }, kind: "match", at: i, other: j };
  }
  const cur = (g0.cur + 1) % g0.scores.length;
  return { g: { ...g0, turns, open: [], flips, seenAt, cur, streak: 0 }, kind: "miss", at: i, other: j };
}

export const isOver = (g: Game) => g.owner.every((o) => o >= 0);
export const pairsLeft = (g: Game) => g.owner.filter((o) => o < 0).length / 2;

/** The players with the most pairs (one winner, or a tie). */
export function leaders(g: Game): number[] {
  const top = Math.max(...g.scores);
  return g.scores.map((v, i) => (v === top ? i : -1)).filter((i) => i >= 0);
}

/* ---------------- Solo and Daily scoring ---------------- */

/** Stars for a solo board: a perfect memory needs about 1.6 turns per pair on average. */
export function starsFor(turns: number, pairs: number): number {
  if (turns <= Math.round(pairs * 1.75)) return 3;
  if (turns <= Math.round(pairs * 2.5)) return 2;
  return 1;
}
/** Points for a finished solo board (XP and the daily score): fewer turns and less time score more. */
export function scoreFor(turns: number, secs: number, pairs: number): number {
  return Math.max(50, Math.round(pairs * 120 - Math.max(0, turns - pairs) * 30 - secs * 2));
}

/* ---------------- Daily ---------------- */

export const DAILY_SIZE: SizeId = "6x4";
/** Days in one walk through every picture (36 pictures, 12 a day). */
const DAILY_PER_ROUND = Math.floor(PIC_COUNT / SIZES[DAILY_SIZE].pairs);

const dayIndex = (day: string) => {
  const [y, m, d] = day.split("-").map(Number);
  return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(2026, 0, 1)) / 86_400_000);
};

/**
 * The Daily board: the same for everyone on a day. The pictures walk a shuffled order of all 36,
 * twelve a day, so each picture comes back only once every three days and never in the same set,
 * and the cards are laid out by the date.
 */
export function dailyLayout(day: string): number[] {
  const pairs = SIZES[DAILY_SIZE].pairs;
  const idx = dayIndex(day);
  const round = Math.floor(idx / DAILY_PER_ROUND);
  const k = ((idx % DAILY_PER_ROUND) + DAILY_PER_ROUND) % DAILY_PER_ROUND;
  const order = shuffle(range(0, PIC_COUNT), mulberry32(hashSeed(`memory-round-${round}`)));
  const pics = order.slice(k * pairs, k * pairs + pairs);
  return shuffle([...pics, ...pics], mulberry32(hashSeed(`memory-day-${day}`)));
}

/* ---------------- Hops' memory ---------------- */

/**
 * What Hops remembers: the picture he noticed at each position, or -1. Every card turned face up
 * (by anyone) may be noticed; every flip, each remembered card may slip his mind.
 */
export type Mind = number[];
export const MIND: Record<Level, { notice: number; forget: number; slip: number }> = {
  // a goldfish: notices about half the cards and keeps them for a few flips
  easy: { notice: 0.55, forget: 0.15, slip: 0.18 },
  // a decent memory that fades over a dozen or so flips
  medium: { notice: 0.85, forget: 0.055, slip: 0.04 },
  // near-perfect: sees everything, almost never forgets
  hard: { notice: 1, forget: 0.003, slip: 0 },
};

export const newMind = (n: number): Mind => new Array(n).fill(-1);

/** Hops sees card `at` face up. Cards that are gone (matched) leave his mind. */
export function observe(mind: Mind, g: Game, at: number, level: Level, rand: Rand): Mind {
  const p = MIND[level];
  const m = mind.map((v, i) => (v < 0 || g.owner[i] >= 0 ? -1 : rand() < p.forget ? -1 : v));
  if (g.owner[at] < 0 && rand() < p.notice) m[at] = g.layout[at];
  return m;
}

const pickOf = <T,>(xs: T[], rand: Rand) => xs[Math.floor(rand() * xs.length)];

/** The card Hops turns next. */
export function botPick(g: Game, mind: Mind, level: Level, rand: Rand): number {
  const slip = MIND[level].slip;
  const live = g.owner.map((o, i) => (o < 0 && !g.open.includes(i) ? i : -1)).filter((i) => i >= 0);
  const unknown = live.filter((i) => mind[i] < 0);
  if (g.open.length === 0) {
    // a pair he remembers: go for it
    const pairs: [number, number][] = [];
    for (const i of live)
      for (const j of live) if (i < j && mind[i] >= 0 && mind[i] === mind[j]) pairs.push([i, j]);
    if (pairs.length && rand() >= slip) return pickOf(pairs, rand)[0];
    return pickOf(unknown.length ? unknown : live, rand);
  }
  const first = g.open[0];
  const pic = g.layout[first];
  const twin = live.find((i) => mind[i] === pic);
  if (twin !== undefined && rand() >= slip) return twin;
  // its twin hasn't been seen (or slipped his mind): a new card tells him the most
  return pickOf(unknown.length ? unknown : live, rand);
}

/* ---------------- Teach me ---------------- */

export type Hint =
  /** Both cards of a pair have been seen: turn one, then the other. */
  | { kind: "pair"; at: number; twin: number; pic: number }
  /** A card is up and its twin was seen `ago` flips ago, here. */
  | { kind: "twin"; at: number; pic: number; ago: number }
  /** Nothing known yet (or the twin not seen yet): a card nobody has turned. */
  | { kind: "fresh"; at: number; twinUnseen: boolean }
  /** Everything's been seen but nothing fits: any card. */
  | { kind: "any"; at: number };

/**
 * The best next card for the player to move, judging only by what has been face up so far (as if you
 * remembered every card perfectly). `rand` picks among equally good cards.
 */
export function teach(g: Game, rand: Rand): Hint | null {
  if (isOver(g)) return null;
  const live = g.owner.map((o, i) => (o < 0 && !g.open.includes(i) ? i : -1)).filter((i) => i >= 0);
  const unseen = live.filter((i) => g.seenAt[i] < 0);
  if (g.open.length === 1) {
    const first = g.open[0];
    const pic = g.layout[first];
    const twin = live.find((i) => g.layout[i] === pic && g.seenAt[i] >= 0);
    if (twin !== undefined) return { kind: "twin", at: twin, pic, ago: Math.max(1, g.flips - g.seenAt[twin]) };
    if (unseen.length) return { kind: "fresh", at: pickOf(unseen, rand), twinUnseen: true };
    return live.length ? { kind: "any", at: pickOf(live, rand) } : null;
  }
  // a pair already seen: the one seen longest ago first (the one most likely to be forgotten)
  let best: [number, number] | null = null;
  for (const i of live)
    for (const j of live)
      if (i < j && g.seenAt[i] >= 0 && g.seenAt[j] >= 0 && g.layout[i] === g.layout[j]) {
        const [a, b] = g.seenAt[i] <= g.seenAt[j] ? [i, j] : [j, i];
        if (!best || g.seenAt[a] < g.seenAt[best[0]]) best = [a, b];
      }
  if (best) return { kind: "pair", at: best[0], twin: best[1], pic: g.layout[best[0]] };
  if (unseen.length) return { kind: "fresh", at: pickOf(unseen, rand), twinUnseen: false };
  return live.length ? { kind: "any", at: pickOf(live, rand) } : null;
}

/* ---------------- Board layout ---------------- */

/**
 * Columns, rows and card width for a board of a × b cards in a box `w` wide and `h` tall: whichever
 * way round gives the bigger cards. Cards are `ratio` times as tall as they are wide.
 */
export function fitBoard(a: number, b: number, w: number, h: number, gap: number, ratio: number, max: number) {
  const size = (cols: number, rows: number) =>
    Math.min((w - gap * (cols - 1)) / cols, (h - gap * (rows - 1)) / rows / ratio, max);
  const wide = size(a, b);
  const tall = size(b, a);
  const [cols, rows, cw] = tall > wide ? [b, a, tall] : [a, b, wide];
  return { cols, rows, cw: Math.max(30, Math.floor(cw)) };
}
