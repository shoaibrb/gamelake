/**
 * Guess the Footballer: find today's mystery player in 8 guesses. Every guess is a real player, and each comes back with
 * five clues about how close he is: nation, league, club, position and the year he was born. Pure and deterministic,
 * shared with the online table (tables/src/plugins/guessfootballer.ts).
 *
 * The player list (players.json) is GENERATED from Wikidata (CC0) by the data script (SOURCE.txt beside it): active
 * players at the clubs of the five big leagues' 2026–27 seasons, most known first. The mystery player comes only from the
 * seed (the day, or a match's seed) and a fixed list of well-known players; nothing reads how anyone has played
 * (fair-play rule).
 */

/** [name, birth year, country index, club index, position 0 GK 1 DF 2 MF 3 FW, shirt number (0 = unknown),
 *  earlier clubs of this list (indexes), fame] */
export type Row = [string, number, number, number, number, number, number[], number];
export type Db = {
  v: number;
  /** League ids, in the order of `clubs[i][1]`. */
  leagues: string[];
  /** [short name, league index] */
  clubs: [string, number][];
  /** ISO codes ("EN", "SC", "WA", "NI" for the home nations) and each one's confederation (0 UEFA, 1 CONMEBOL,
   *  2 CAF, 3 AFC, 4 CONCACAF, 5 OFC). */
  countries: string[];
  conf: number[];
  p: Row[];
};
export type Pre = { db: Db; fold: string[]; local: string[] | null; byFame: number[] };

/** y = the same, c = close, x = no; dir: the mystery player was born later (1) or earlier (-1). */
export type Mark = "y" | "c" | "x";
export type Clue = { nat: Mark; lg: Mark; club: Mark; pos: Mark; born: Mark; dir: -1 | 0 | 1 };

export const GUESSES = 8;
export const HINTS = 2;
/** The mystery player comes from this many of the best known (the daily), or a few more (unlimited, matches). */
export const DAILY_POOL = 260;
export const OPEN_POOL = 420;
export const DAILY_FROM = "2026-11-29";
export const NEAR_YEARS = 2;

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
  const byFame = db.p.map((_, i) => i).sort((a, b) => db.p[b][7] - db.p[a][7] || a - b);
  return {
    db,
    fold: db.p.map((r) => fold(r[0])),
    local: local ? db.p.map((_, i) => (local[i] ? fold(local[i]) : "")) : null,
    byFame,
  };
}

/** Players whose name (or local name) has a word starting with what was typed, best known first. */
export function search(pre: Pre, q: string, n = 6, skip?: Set<number>): number[] {
  const f = fold(q);
  if (f.length < 2) return [];
  const out: number[] = [];
  const parts = f.split(" ");
  const hit = (name: string) => {
    if (!name) return false;
    const words = name.split(" ");
    // every typed word starts some word of the name ("mo sal" finds Mohamed Salah)
    return parts.every((p) => words.some((w) => w.startsWith(p))) || name.startsWith(f);
  };
  for (const i of pre.byFame) {
    if (skip?.has(i)) continue;
    if (hit(pre.fold[i]) || (pre.local && hit(pre.local[i]))) {
      out.push(i);
      if (out.length >= n) break;
    }
  }
  return out;
}

export function clue(db: Db, guess: number, answer: number): Clue {
  const g = db.p[guess], a = db.p[answer];
  const nat: Mark = g[2] === a[2] ? "y" : db.conf[g[2]] === db.conf[a[2]] ? "c" : "x";
  const lg: Mark = db.clubs[g[3]][1] === db.clubs[a[3]][1] ? "y" : "x";
  const club: Mark = g[3] === a[3] ? "y" : a[6].includes(g[3]) ? "c" : "x";
  const pos: Mark = g[4] === a[4] ? "y" : "x";
  const d = a[1] - g[1];
  const born: Mark = d === 0 ? "y" : Math.abs(d) <= NEAR_YEARS ? "c" : "x";
  return { nat, lg, club, pos, born, dir: d > 0 ? 1 : d < 0 ? -1 : 0 };
}
export const solved = (c: Clue) => c.nat === "y" && c.lg === "y" && c.club === "y" && c.pos === "y" && c.born === "y";

// ---------- seeds and the mystery player

export function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}
export function rng(seed: number) {
  let a = seed >>> 0 || 1;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const dayNo = (day: string) => Math.round((Date.parse(day + "T00:00:00Z") - Date.parse(DAILY_FROM + "T00:00:00Z")) / 864e5);

/** Today's player: a shuffled walk through the daily pool, a new order every lap, so none comes back for months. */
export function dailyAnswer(pre: Pre, day: string): number {
  const pool = pre.byFame.slice(0, DAILY_POOL);
  const n = Math.max(0, dayNo(day));
  const lap = Math.floor(n / pool.length);
  const order = pool.slice();
  const r = rng(hash("gtf-daily-" + lap));
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order[n % order.length];
}
export function seededAnswer(pre: Pre, seed: string | number): number {
  const pool = pre.byFame.slice(0, OPEN_POOL);
  return pool[Math.floor(rng(typeof seed === "number" ? seed : hash(seed))() * pool.length)];
}

// ---------- a run (one mystery player)

export type Run = { a: number; g: number[]; c: Clue[]; done: boolean; won: boolean; hints: number };
export const newRun = (a: number): Run => ({ a, g: [], c: [], done: false, won: false, hints: HINTS });

/** A guess: null when it can't be made (the run is over, the player was already guessed, or isn't in the list). */
export function guess(pre: Pre, run: Run, p: number): Run | null {
  if (run.done || p < 0 || p >= pre.db.p.length || run.g.includes(p)) return null;
  const c = clue(pre.db, p, run.a);
  const won = p === run.a;
  const g = [...run.g, p], cs = [...run.c, c];
  return { ...run, g, c: cs, won, done: won || g.length >= GUESSES };
}

/** Hops' hints: first the shirt number (when the list knows it, else the first letter), then the first letter of
 *  the name he goes by. */
export function hintOf(pre: Pre, run: Run, step: number): { kind: "num" | "letter"; v: string } {
  const r = pre.db.p[run.a];
  const last = surname(r[0]);
  if (step === 0 && r[5] > 0) return { kind: "num", v: String(r[5]) };
  // No shirt number known: the second hint gives two letters, so it never repeats the first.
  const n = step > 0 && !(r[5] > 0) ? 2 : 1;
  return { kind: "letter", v: last.slice(0, n).toUpperCase() };
}

/** The name a player goes by on a shirt: the surname with its particles, or the one name he uses. */
export function surname(name: string): string {
  const parts = name.split(" ");
  if (parts.length < 2) return name;
  const low = /^(de|da|di|del|der|den|van|von|ter|ten|le|la|dos|das|mac|mc|el|al|bin)$/i;
  let i = parts.length - 1;
  while (i > 1 && low.test(parts[i - 1])) i--;
  if (/^(júnior|junior|jr\.?|filho|neto)$/i.test(parts[parts.length - 1])) return parts.slice(-2).join(" ");
  return parts.slice(i).join(" ");
}

// ---------- the opponent's brain (a rival who looks like any other player, and Hops at a friend's table)

/** One guess a football fan might make: someone who fits every clue so far, better known players more often. Skill
 *  is the share of guesses that follow the clues at all (the rest are a famous name off the top of the head). It never
 *  looks at the answer beyond the clues it was shown. */
export function botGuess(pre: Pre, run: Run, rand: () => number, skill = 0.8): number {
  const db = pre.db;
  const top = pre.byFame.slice(0, 1400);
  const fits = (p: number) => !run.g.includes(p) && run.g.every((g, i) => same(clue(db, g, p), run.c[i]));
  if (run.g.length && rand() < skill) {
    const ok = top.filter(fits);
    if (ok.length) {
      // weight by fame: the first of the list most often, a long tail after it
      const i = Math.floor(Math.pow(rand(), 2.4) * ok.length);
      return ok[i];
    }
  }
  const pool = top.slice(0, 200).filter((p) => !run.g.includes(p));
  return pool[Math.floor(rand() * pool.length)] ?? top[0];
}
const same = (a: Clue, b: Clue) =>
  a.nat === b.nat && a.lg === b.lg && a.club === b.club && a.pos === b.pos && a.born === b.born && a.dir === b.dir;

/** How a match is decided: whoever found him in fewer guesses; the same number, whoever got there first; nobody, a draw. */
export function matchWinner(a: { won: boolean; n: number; at: number }, b: { won: boolean; n: number; at: number }): 0 | 1 | "draw" {
  if (a.won && !b.won) return 0;
  if (b.won && !a.won) return 1;
  if (!a.won && !b.won) return "draw";
  if (a.n !== b.n) return a.n < b.n ? 0 : 1;
  return a.at <= b.at ? 0 : 1;
}
