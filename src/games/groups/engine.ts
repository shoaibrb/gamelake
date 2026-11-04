import type { Locale } from "@/lib/i18n";
import { hashSeed, mulberry32, todayKey } from "../minesweeper/engine";
import { categories, type Category, type Level } from "./categories";

/**
 * Word Groups: 16 words, four hidden groups of four. Pick four words that belong together; four
 * mistakes and the round is over.
 *
 * Groups come from hand-written categories per language (categories.ts), each tagged with a level
 * (1 plain, 2 "things that…", 3 fill-in-the-blank, 4 wordplay) and a family (categories that are too
 * close to share a board). A word may sit in more than one category on purpose (ORANGE is a fruit and a
 * colour): those are the red herrings. Every board is checked to have exactly one way to split the
 * 16 words into the four groups, so a careful player can always prove the answer.
 */
export type Difficulty = "easy" | "medium" | "hard";
export type { Category, Level };

export type Group = { id: string; name: string; level: Level; words: string[] };
export type Puzzle = {
  /** The four groups, easiest first. */
  groups: Group[];
  /** The sixteen words in the order they're dealt. */
  tiles: string[];
};

/** Which levels a board has (one group each), per difficulty. */
export const LEVELS: Record<Difficulty, Level[]> = {
  easy: [1, 1, 2, 2],
  medium: [1, 2, 3, 4],
  hard: [2, 3, 4, 4],
};
export const MISTAKES = 4;

function shuffle<T>(a: T[], rand: () => number): T[] {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

/**
 * How many ways the 16 shown words split into the chosen categories, four each, every word in a
 * category that lists it. Stops counting at 2.
 */
export function countSplits(shown: string[], cats: Category[]): number {
  const fits = shown.map((w) => cats.map((c, i) => (c.words.includes(w) ? i : -1)).filter((i) => i >= 0));
  if (fits.some((f) => !f.length)) return 0;
  // most constrained words first
  const order = shown.map((_, i) => i).sort((a, b) => fits[a].length - fits[b].length);
  const room = cats.map(() => 4);
  let n = 0;
  const go = (k: number) => {
    if (n > 1) return;
    if (k === order.length) {
      n++;
      return;
    }
    for (const c of fits[order[k]]) {
      if (!room[c]) continue;
      room[c]--;
      go(k + 1);
      room[c]++;
    }
  };
  go(0);
  return n;
}

/** Four categories of the right levels, no two from the same family, then four words each, until the board has one answer. */
export function build(cats: Category[], levels: Level[], rand: () => number): Puzzle | null {
  for (let attempt = 0; attempt < 400; attempt++) {
    const chosen: Category[] = [];
    for (const lv of levels) {
      const pool = cats.filter((c) => c.level === lv && !chosen.some((x) => x.id === c.id || x.family === c.family));
      if (!pool.length) break;
      chosen.push(pool[Math.floor(rand() * pool.length)]);
    }
    if (chosen.length !== 4) continue;
    const r = pickWords(chosen, rand);
    if (r) return r;
  }
  return null;
}

/** Four words per category (all different) that leave exactly one way to group them. */
function pickWords(chosen: Category[], rand: () => number): Puzzle | null {
  for (let tries = 0; tries < 60; tries++) {
    const used = new Set<string>();
    const groups: Group[] = [];
    for (const c of chosen) {
      // prefer words that don't fit another chosen category, but let one red herring in now and then
      const own = shuffle(c.words.filter((w) => !used.has(w)), rand);
      const words: string[] = [];
      for (const w of own) {
        if (words.length === 4) break;
        const elsewhere = chosen.some((o) => o !== c && o.words.includes(w));
        if (elsewhere && rand() < 0.5) continue;
        words.push(w);
      }
      for (const w of own) if (words.length < 4 && !words.includes(w)) words.push(w);
      if (words.length < 4) return null;
      words.forEach((w) => used.add(w));
      groups.push({ id: c.id, name: c.name, level: c.level, words });
    }
    const shown = groups.flatMap((g) => g.words);
    if (countSplits(shown, chosen) === 1) {
      groups.sort((a, b) => a.level - b.level);
      return { groups, tiles: shuffle(shown, rand) };
    }
  }
  return null;
}

export function generate(locale: Locale, d: Difficulty, rand: () => number = Math.random): Puzzle {
  return build(categories[locale], LEVELS[d], rand) ?? build(categories[locale], LEVELS.easy, rand)!;
}

/** First day of the Daily Word Groups. */
const DAILY_FROM = "2026-11-05";

/**
 * Today's board (Medium: one group of each level). Each level has its own shuffled order of categories
 * that changes every round, so a category comes back only after the others of its level have had a day.
 */
export function dailyPuzzle(locale: Locale, key = todayKey()): Puzzle {
  const cats = categories[locale];
  const [y, m, dd] = key.split("-").map(Number);
  const [fy, fm, fd] = DAILY_FROM.split("-").map(Number);
  const day = Math.max(0, Math.round((Date.UTC(y, m - 1, dd) - Date.UTC(fy, fm - 1, fd)) / 86_400_000));
  const rand = mulberry32(hashSeed(`gamelake-groups-${locale}-${key}`));
  for (let shift = 0; shift < 12; shift++) {
    const chosen: Category[] = [];
    for (const lv of LEVELS.medium) {
      const list = cats.filter((c) => c.level === lv);
      const n = list.length;
      const d = day + shift * 7 + lv;
      const round = Math.floor(d / n);
      const order = shuffle(list.map((_, i) => i), mulberry32(hashSeed(`gamelake-groups-${locale}-${lv}-${round}`)));
      const c = list[order[d % n]];
      if (!chosen.some((x) => x.family === c.family)) chosen.push(c);
    }
    if (chosen.length === 4) {
      const p = pickWords(chosen, rand);
      if (p) return p;
    }
  }
  return generate(locale, "medium", rand);
}

/** The unsolved group the four picked words are, or null. Also says whether three of them were right ("one away"). */
export function judge(p: Puzzle, picked: string[], solved: string[]): { group: Group | null; oneAway: boolean } {
  let oneAway = false;
  for (const g of p.groups) {
    if (solved.includes(g.id)) continue;
    const hit = picked.filter((w) => g.words.includes(w)).length;
    if (hit === 4) return { group: g, oneAway: false };
    if (hit === 3) oneAway = true;
  }
  return { group: null, oneAway };
}

/**
 * "Teach me": the easiest group still on the board, and one of its words to start from.
 * Hops names what links the group, so the player still has to find the other three.
 */
export function teach(p: Puzzle, solved: string[], rand: () => number = Math.random): { group: Group; word: string } | null {
  const g = p.groups.find((x) => !solved.includes(x.id));
  if (!g) return null;
  return { group: g, word: g.words[Math.floor(rand() * g.words.length)] };
}

export { todayKey };
