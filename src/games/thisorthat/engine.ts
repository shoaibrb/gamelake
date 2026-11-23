import { hashSeed, mulberry32 } from "../minesweeper/engine";
import type { Locale } from "@/lib/i18n";
import { PACKS, QUESTIONS, type Pack } from "./questions";
import { texts as es } from "./q/es";
import { texts as pt } from "./q/pt";
import { texts as tr } from "./q/tr";
import { texts as fr } from "./q/fr";
import { texts as de } from "./q/de";
import { texts as pl } from "./q/pl";
import { texts as it } from "./q/it";
import { texts as nl } from "./q/nl";
import { texts as sv } from "./q/sv";
import { texts as ja } from "./q/ja";
import { texts as ko } from "./q/ko";

export { PACKS, QUESTIONS, type Pack };
export type PackChoice = Pack | "mix";

/** A question as shown: the two cards, left to right. `flip` swaps the sides for a bit of variety. */
export type Card = { text: string; pic: string; side: 0 | 1 };
export type Round = { id: number; flip: boolean };

export const DAILY_COUNT = 5;
export const ROUNDS = ["8", "12"] as const;
export const COUNT = QUESTIONS.length;

const L: Partial<Record<Locale, [string, string][]>> = { es, pt, tr, fr, de, pl, it, nl, sv, ja, ko };

/** The two cards of question `id` in `locale`, with their pictures (in public/tot). */
export function cardsOf(locale: Locale, id: number, flip = false): [Card, Card] {
  const q = QUESTIONS[id];
  const t = L[locale]?.[id];
  const a: Card = { text: t?.[0] ?? q[1], pic: q[2], side: 0 };
  const b: Card = { text: t?.[1] ?? q[3], pic: q[4], side: 1 };
  return flip ? [b, a] : [a, b];
}

export const packOf = (id: number): Pack => QUESTIONS[id][0];

function shuffle<T>(a: T[], rand: () => number): T[] {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * `n` questions for a game: from one pack (or all of them for "mix"), never twice, and ones you haven't
 * seen lately first (`avoid` is the most recent first), so playing every day never feels repeated.
 */
export function pickRounds(pack: PackChoice, n: number, rand: () => number, avoid: number[] = []): Round[] {
  const pool = QUESTIONS.map((_, i) => i).filter((i) => pack === "mix" || packOf(i) === pack);
  const rank = (i: number) => {
    const k = avoid.indexOf(i);
    return k < 0 ? Infinity : k;
  };
  // unseen first (shuffled), then the longest-ago seen
  const fresh = shuffle(pool.filter((i) => rank(i) === Infinity), rand);
  const old = pool.filter((i) => rank(i) !== Infinity).sort((a, b) => rank(b) - rank(a));
  let ids = [...fresh, ...old].slice(0, n);
  // "mix" shouldn't bunch up one pack: shuffle what was picked
  ids = shuffle(ids, rand);
  return ids.map((id) => ({ id, flip: rand() < 0.5 }));
}

/** The first day of the Daily rotation (every question turns up once in each 20 days). */
const DAILY_FROM = Date.UTC(2026, 10, 8);
const DAYS_PER_ROUND = Math.floor(COUNT / DAILY_COUNT);

/**
 * Today's five. The 100 questions come in a shuffled order that changes every 20 days, so none repeats
 * within a round and the same question never lands two days running across rounds.
 */
export function dailyRounds(key: string): Round[] {
  const [y, m, d] = key.split("-").map(Number);
  const day = Math.max(0, Math.round((Date.UTC(y, m - 1, d) - DAILY_FROM) / 86_400_000));
  const round = Math.floor(day / DAYS_PER_ROUND);
  const slot = day % DAYS_PER_ROUND;
  const order = (r: number) => shuffle(Array.from({ length: COUNT }, (_, i) => i), mulberry32(hashSeed(`gamelake-tot-round-${r}`)));
  const cur = order(round);
  if (round > 0) {
    // the new round doesn't open with questions that closed the last one
    const prev = new Set(order(round - 1).slice(-DAILY_COUNT));
    const head = cur.slice(0, DAILY_COUNT);
    if (head.some((i) => prev.has(i))) {
      const rest = cur.slice(DAILY_COUNT);
      cur.splice(0, cur.length, ...rest.slice(0, DAILY_COUNT), ...head, ...rest.slice(DAILY_COUNT));
    }
  }
  const rand = mulberry32(hashSeed(`gamelake-tot-flip-${round}-${slot}`));
  return cur.slice(slot * DAILY_COUNT, slot * DAILY_COUNT + DAILY_COUNT).map((id) => ({ id, flip: rand() < 0.5 }));
}

/* ---- scoring: each player scores a point for guessing the other's pick ---- */
export type Band = "top" | "good" | "mid" | "low";
export function bandOf(correct: number, total: number): Band {
  const r = total ? correct / total : 0;
  return r >= 0.8 ? "top" : r >= 0.6 ? "good" : r >= 0.35 ? "mid" : "low";
}

/** Pick a line from a pool, one that wasn't just used (`seen` holds recent indexes). */
export function pickLine<T>(pool: T[], rand: () => number, seen: number[]): { line: T; i: number } {
  const free = pool.map((_, i) => i).filter((i) => !seen.includes(i));
  const from = free.length ? free : pool.map((_, i) => i);
  const i = from[Math.floor(rand() * from.length)];
  return { line: pool[i], i };
}

/** The pack with the most matching picks, or null if nothing matched (for the end card). */
export function bestPack(rounds: Round[], same: boolean[]): { pack: Pack; all: boolean } | null {
  const by = new Map<Pack, { n: number; k: number }>();
  rounds.forEach((r, i) => {
    const p = packOf(r.id);
    const e = by.get(p) ?? { n: 0, k: 0 };
    e.n++;
    if (same[i]) e.k++;
    by.set(p, e);
  });
  let best: { pack: Pack; k: number; n: number } | null = null;
  for (const [pack, e] of by) if (e.k > 0 && (!best || e.k / e.n > best.k / best.n || (e.k / e.n === best.k / best.n && e.k > best.k))) best = { pack, ...e };
  return best ? { pack: best.pack, all: best.k === best.n && best.n > 1 } : null;
}

/** A question where both guessed the other would pick differently from what they picked: worth talking about. */
export function talkAbout(rounds: Round[], picks: [number[], number[]], guesses: [number[], number[]]): number | null {
  for (let i = 0; i < rounds.length; i++) {
    if (picks[0][i] !== picks[1][i] && guesses[0][i] !== picks[1][i] && guesses[1][i] !== picks[0][i]) return i;
  }
  for (let i = 0; i < rounds.length; i++) if (picks[0][i] !== picks[1][i]) return i;
  return null;
}
