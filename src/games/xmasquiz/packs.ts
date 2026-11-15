/**
 * The Christmas Quiz packs, as ranges of the item lists in ./q/<locale>.ts (every locale has the
 * same items in the same order). Append new items at the END of a locale file and add a new pack
 * range: never insert in the middle, the online table and saved progress use the indexes.
 */
export type Pack = "general" | "movies" | "songs" | "riddles" | "emoji" | "newyear";
/** The Christmas packs: the pack picker, "mix" and the Daily use only these. */
export const PACKS: Pack[] = ["general", "movies", "songs", "riddles", "emoji"];
/** New Year's Eve (16 Nov 2026): its own page (/games/new-years-eve-quiz/), never in the Christmas mix. */
export const ALL_PACKS: Pack[] = [...PACKS, "newyear"];
export const PACK_RANGES: Record<Pack, [number, number]> = {
  general: [0, 42],
  movies: [42, 66],
  songs: [66, 90],
  riddles: [90, 115],
  emoji: [115, 130],
  newyear: [130, 170],
};
/** Christmas items (the Daily walks these; keep it 130 so the Daily order never changes). */
export const ITEM_COUNT = 130;
/** Every item in a locale file. */
export const ALL_COUNT = 170;
export type PackChoice = Pack | "mix";

export function packOf(i: number): Pack {
  for (const p of ALL_PACKS) {
    const [a, b] = PACK_RANGES[p];
    if (i >= a && i < b) return p;
  }
  return "general";
}

export function indexesOf(pack: PackChoice): number[] {
  const out: number[] = [];
  for (const p of pack === "mix" ? PACKS : [pack]) {
    const [a, b] = PACK_RANGES[p];
    for (let i = a; i < b; i++) out.push(i);
  }
  return out;
}

/** Pick `n` questions, skipping the ones in `used` while there are enough fresh ones. */
export function pickQuestions(pack: PackChoice, n: number, rand: () => number, used: number[] = []): number[] {
  const all = indexesOf(pack);
  const seen = new Set(used);
  const fresh = all.filter((i) => !seen.has(i));
  const pool = fresh.length >= n ? fresh : all;
  const a = pool.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.slice(0, Math.min(n, a.length));
}

/** Where the four answers go on screen for a question: a shuffle of 0..3 (0 = the right answer). */
export function answerOrder(rand: () => number): number[] {
  const a = [0, 1, 2, 3];
  for (let i = 3; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Points for a right answer: 100, plus a speed bonus of up to 100 (by seconds left of `limit`). */
export function points(right: boolean, secondsLeft: number, limit: number): number {
  if (!right) return 0;
  return 100 + Math.round(100 * Math.max(0, Math.min(1, secondsLeft / limit)));
}
