/**
 * Football Grid: name a footballer who fits both his row and his column (a country, a club, or a feat such as winning the
 * World Cup). Pure and deterministic, shared with the online table (tables/src/plugins/footballgrid.ts).
 *
 * The player list (players.json) is GENERATED from Wikidata (CC0) and Wikipedia's winner categories (facts only) by
 * the Football Grid data script (SOURCE.txt beside it): one row per player, most known first: [name, birth year, countries, clubs, feats].
 * A grid only uses categories whose every square has enough well-known answers, so each square can be solved by
 * someone who follows football; nothing reads how a player has played (fair-play rule).
 */

export type Db = {
  v: number;
  clubs: string[];
  names: Record<string, string>;
  countries: string[];
  feats: string[];
  /** [name, birth year (0 = unknown), country indexes, club indexes, feat bits] */
  p: [string, number, number[], number[], number][];
};
/** A category: "c<club>", "n<country>", "f<feat>". */
export type Cat = string;
export type Grid = { rows: Cat[]; cols: Cat[] };
export type Pre = {
  db: Db;
  sets: Map<Cat, Set<number>>;
  /** Folded names, for search. */
  fold: string[];
  /** Folded local names (ja/ko), when loaded. */
  local: string[] | null;
};

export const N = 3;
export const CELLS = 9;
/** Players this far down the list count as "well known" when a grid is checked. */
export const KNOWN = 5000;
/** Well-known answers every square of a grid needs. */
export const MIN_ANSWERS = 4;
/** Daily: wrong names you may make before it's over (nine squares + this many spares). */
export const DAILY_GUESSES = 12;
export const DAILY_HINTS = 2;
export const DAILY_FROM = "2026-11-30";
/** Match: seconds a turn, and the misses in a row that end it. */
export const TURN_S = 20;
export const MAX_MISSES = 6;

export const fold = (s: string) =>
  s
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/ø/g, "o")
    .replace(/ß/g, "ss")
    .replace(/[ıİ]/g, "i")
    .replace(/[łŁ]/g, "l")
    .replace(/[đĐ]/g, "d")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

export function prepare(db: Db, local?: Record<string, string> | null): Pre {
  const sets = new Map<Cat, Set<number>>();
  const add = (k: Cat, i: number) => {
    let s = sets.get(k);
    if (!s) sets.set(k, (s = new Set()));
    s.add(i);
  };
  db.p.forEach(([, , cs, cl, f], i) => {
    for (const c of cs) add("n" + c, i);
    for (const c of cl) add("c" + c, i);
    for (let b = 0; b < db.feats.length; b++) if ((f >> b) & 1) add("f" + b, i);
  });
  let loc: string[] | null = null;
  if (local) {
    loc = db.p.map((_, i) => (local[i] ? fold(local[i]) : ""));
  }
  return { db, sets, fold: db.p.map((r) => fold(r[0])), local: loc };
}

export const fits = (pre: Pre, p: number, cat: Cat) => !!pre.sets.get(cat)?.has(p);
export const fitsCell = (pre: Pre, g: Grid, cell: number, p: number) =>
  fits(pre, p, g.rows[Math.floor(cell / N)]) && fits(pre, p, g.cols[cell % N]);

export function answers(pre: Pre, g: Grid, cell: number, max = Infinity): number[] {
  const a = pre.sets.get(g.rows[Math.floor(cell / N)]);
  const b = pre.sets.get(g.cols[cell % N]);
  if (!a || !b) return [];
  const [small, big] = a.size < b.size ? [a, b] : [b, a];
  const out: number[] = [];
  for (const i of small) if (big.has(i)) out.push(i);
  out.sort((x, y) => x - y);
  return out.length > max ? out.slice(0, max) : out;
}

// ---------- random numbers from a seed
export function hashStr(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}
export function rng(seed: number): () => number {
  let a = seed | 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), a | 1);
    t = (t + Math.imul(t ^ (t >>> 7), t | 61)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Clubs and countries in the order a grid draws from them (the better known, the likelier). */
function pool(pre: Pre, kind: "c" | "n"): Cat[] {
  const n = kind === "c" ? pre.db.clubs.length : pre.db.countries.length;
  const out: { k: Cat; w: number }[] = [];
  for (let i = 0; i < n; i++) {
    const s = pre.sets.get(kind + i);
    if (!s) continue;
    let known = 0;
    for (const p of s) if (p < KNOWN) known++;
    if (known >= 30) out.push({ k: kind + i, w: known });
  }
  return out.sort((a, b) => b.w - a.w).map((x) => x.k);
}
const pickFrom = (rand: () => number, list: Cat[], skip: Set<Cat>) => {
  // the first third of the list (the best known) twice as likely as the rest
  for (let t = 0; t < 40; t++) {
    const i = rand() < 0.6 ? Math.floor(rand() * Math.max(1, Math.ceil(list.length / 3))) : Math.floor(rand() * list.length);
    if (!skip.has(list[i])) return list[i];
  }
  return list.find((k) => !skip.has(k)) as Cat;
};

/** Is every square answerable by well-known players? */
export function gridOk(pre: Pre, g: Grid, min = MIN_ANSWERS): boolean {
  for (let c = 0; c < CELLS; c++) {
    const a = answers(pre, g, c);
    let known = 0;
    for (const p of a) if (p < KNOWN && ++known >= min) break;
    if (known < min) return false;
  }
  return true;
}

/** A grid from a seed: always the same grid for the same seed and the same player list. */
export function makeGrid(pre: Pre, seed: string, min = MIN_ANSWERS): Grid {
  const rand = rng(hashStr(seed));
  const clubs = pool(pre, "c");
  const nats = pool(pre, "n");
  const feats = pre.db.feats.map((_, i) => "f" + i);
  for (let tries = 0; tries < 3000; tries++) {
    const r = rand();
    const used = new Set<Cat>();
    const take = (list: Cat[]) => {
      const k = pickFrom(rand, list, used);
      used.add(k);
      return k;
    };
    let rows: Cat[], cols: Cat[];
    if (r < 0.45) {
      rows = [take(nats), take(nats), take(nats)];
      cols = [take(clubs), take(clubs), take(clubs)];
    } else if (r < 0.75) {
      rows = [take(clubs), take(clubs), take(clubs)];
      cols = [take(clubs), take(clubs), take(clubs)];
    } else if (r < 0.9) {
      rows = [take(nats), take(nats), take(nats)];
      cols = [take(clubs), take(clubs), feats[Math.floor(rand() * feats.length)]];
    } else {
      rows = [take(nats), take(nats), take(clubs)];
      cols = [take(clubs), take(clubs), feats[Math.floor(rand() * feats.length)]];
    }
    const g = { rows, cols };
    if (gridOk(pre, g, min)) return g;
  }
  return { rows: nats.slice(0, 3), cols: clubs.slice(0, 3) };
}

export function dayIndex(day: string): number {
  const ms = Date.parse(day + "T00:00:00Z") - Date.parse(DAILY_FROM + "T00:00:00Z");
  return Math.floor(ms / 86400000);
}
export const dailyGrid = (pre: Pre, day: string) => makeGrid(pre, "fgrid-daily-" + day, MIN_ANSWERS + 1);

// ---------- search: names that start with what's typed (any word), the best known first
export function search(pre: Pre, q: string, limit = 6): number[] {
  const f = fold(q);
  if (f.length < 2) return [];
  const out: number[] = [];
  const words = f.split(" ");
  const test = (name: string) => {
    if (!name) return false;
    if (name.startsWith(f)) return true;
    // every typed word starts some word of the name
    const nw = name.split(" ");
    return words.every((w) => nw.some((x) => x.startsWith(w)));
  };
  for (let i = 0; i < pre.fold.length && out.length < limit; i++) {
    if (test(pre.fold[i]) || (pre.local && test(pre.local[i]))) out.push(i);
  }
  return out;
}

// ---------- the daily
export type Daily = {
  day: string;
  /** Player index per square, -1 = empty. */
  picks: number[];
  guesses: number;
  hints: number;
  /** Squares Hops helped with (they don't count for the board). */
  helped: number[];
  done: boolean;
};
export const newDaily = (day: string): Daily => ({ day, picks: Array(CELLS).fill(-1), guesses: DAILY_GUESSES, hints: DAILY_HINTS, helped: [], done: false });

export type GuessResult = "ok" | "wrong" | "used" | "full";
export function dailyGuess(pre: Pre, g: Grid, d: Daily, cell: number, p: number): GuessResult {
  if (d.done || d.picks[cell] >= 0) return "full";
  if (d.picks.includes(p)) return "used";
  d.guesses--;
  const ok = fitsCell(pre, g, cell, p);
  if (ok) d.picks[cell] = p;
  if (d.guesses <= 0 || d.picks.every((x) => x >= 0)) d.done = true;
  return ok ? "ok" : "wrong";
}
export const named = (d: Daily) => d.picks.filter((x) => x >= 0).length;

/** Hops' hint for a square: a well-known answer's first letters and birth year (never the whole name). */
export function hintFor(pre: Pre, g: Grid, cell: number, used: number[], rand: () => number): number {
  const a = answers(pre, g, cell, 40).filter((p) => !used.includes(p));
  if (!a.length) return -1;
  return a[Math.floor(rand() * Math.min(a.length, 6))];
}

// ---------- a match: two players take squares by naming players; three in a row wins
export type Match = {
  g: Grid;
  /** Owner per square: -1 nobody, else the seat. */
  own: number[];
  /** Who was named there. */
  pick: number[];
  turn: number;
  /** Misses in a row (both sides). */
  miss: number;
  moves: number;
  winner: number | "draw" | null;
  /** The last thing that happened, for the screens. */
  last: { seat: number; cell: number; p: number; ok: boolean } | null;
  /** The seat that went first. */
  first: number;
};
export const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];
export const newMatch = (g: Grid, first = 0): Match => ({
  g, own: Array(CELLS).fill(-1), pick: Array(CELLS).fill(-1), turn: first, miss: 0, moves: 0, winner: null, last: null, first,
});
export function lineOf(own: number[]): number[] | null {
  for (const l of LINES) if (own[l[0]] >= 0 && own[l[0]] === own[l[1]] && own[l[1]] === own[l[2]]) return l;
  return null;
}
function settle(m: Match) {
  const l = lineOf(m.own);
  if (l) m.winner = m.own[l[0]];
  else if (m.own.every((o) => o >= 0) || m.miss >= MAX_MISSES) {
    const a = m.own.filter((o) => o === 0).length;
    const b = m.own.filter((o) => o === 1).length;
    m.winner = a === b ? "draw" : a > b ? 0 : 1;
  }
}
/** `seat` names player `p` for square `cell`; p = -1 passes (time ran out). Null if it isn't allowed. */
export function matchGuess(pre: Pre, m: Match, seat: number, cell: number, p: number): Match | null {
  if (m.winner !== null || seat !== m.turn) return null;
  const s: Match = { ...m, own: m.own.slice(), pick: m.pick.slice() };
  let ok = false;
  if (p >= 0) {
    if (cell < 0 || cell >= CELLS || s.own[cell] >= 0 || p >= pre.db.p.length) return null;
    ok = !s.pick.includes(p) && fitsCell(pre, s.g, cell, p);
  }
  if (ok) {
    s.own[cell] = seat;
    s.pick[cell] = p;
    s.miss = 0;
  } else s.miss++;
  s.moves++;
  s.last = { seat, cell, p, ok };
  s.turn = 1 - seat;
  settle(s);
  return s;
}

/** The square a careful player takes: win, block, the middle, a corner, anything (only squares with answers left). */
export function botCell(pre: Pre, m: Match, seat: number, rand: () => number): number {
  const free = [...Array(CELLS).keys()].filter((c) => m.own[c] < 0 && answers(pre, m.g, c, 60).some((p) => !m.pick.includes(p)));
  if (!free.length) return -1;
  const wins = (who: number) =>
    free.filter((c) => LINES.some((l) => l.includes(c) && l.every((x) => x === c || m.own[x] === who)));
  const w = wins(seat);
  if (w.length) return w[0];
  const b = wins(1 - seat);
  if (b.length && rand() < 0.85) return b[0];
  if (free.includes(4) && rand() < 0.7) return 4;
  const corners = free.filter((c) => [0, 2, 6, 8].includes(c));
  const list = corners.length && rand() < 0.6 ? corners : free;
  return list[Math.floor(rand() * list.length)];
}
/** Hops' (or a rival's) answer: usually right, a well-known name; sometimes nothing comes to mind. */
export function botGuess(pre: Pre, m: Match, seat: number, rand: () => number, skill = 0.8): { cell: number; p: number } {
  const cell = botCell(pre, m, seat, rand);
  if (cell < 0 || rand() > skill) return { cell, p: -1 };
  const a = answers(pre, m.g, cell, 80).filter((p) => !m.pick.includes(p));
  if (!a.length) return { cell, p: -1 };
  return { cell, p: a[Math.floor(rand() * Math.min(a.length, 8))] };
}
