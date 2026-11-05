import { isSolved, letters, MISSES, missesOf, normalizeKey, pattern, RACE_LEVEL, randomPick } from "../../../src/games/hangman/engine";
import { themeCategories } from "../../../src/games/hangman/words";
import type { RacePlugin } from "./types";

/** The hidden word: it never leaves the server until the round is over. */
type Sec = { word: string };
/** The letters a seat has tried, oldest first. */
type Mine = string[];

const MAX = MISSES[RACE_LEVEL];

/** What a seat sees of its own game: its letters, the word with only the found letters, and its misses. */
const viewOf = (sec: Sec, tried: Mine) => ({ g: tried, p: pattern(sec.word, tried), m: missesOf(sec.word, tried) });
/** Progress: the share of the word's letters found (never 100 until it is solved). */
const pctOf = (sec: Sec, tried: Mine) => {
  const w = letters(sec.word);
  return Math.min(99, Math.round((w.filter((ch) => tried.includes(ch)).length / w.length) * 100));
};

/**
 * Both players guess the same word, from the same category, letter by letter. The server checks every
 * letter and sends back only where it shows up. First to find the whole word wins; a player who misses
 * MAX times is out, and if both are out the round is a draw.
 */
export const hangman: RacePlugin<Sec, Mine> = {
  kind: "race",
  setup(locale, rand) {
    const pick = randomPick(themeCategories(locale, RACE_LEVEL), rand);
    return { secret: { word: pick.word }, pub: { len: letters(pick.word).length, cat: pick.cat, max: MAX } };
  },
  seat: () => [],
  act(sec, mine, d, locale) {
    const tried = mine ?? [];
    if (missesOf(sec.word, tried) >= MAX || isSolved(sec.word, tried)) return null;
    const raw = (d as { letter?: unknown } | null)?.letter;
    if (typeof raw !== "string" || raw.length > 4) return null;
    const ch = normalizeKey(raw, locale);
    if (!ch) return null;
    if (tried.includes(ch)) return { reply: { ...viewOf(sec, tried), l: ch, dup: true } };
    const next = [...tried, ch];
    const v = viewOf(sec, next);
    const reply = { ...v, l: ch, hit: letters(sec.word).includes(ch) };
    if (isSolved(sec.word, next)) return { mine: next, reply, done: true, pct: 100 };
    return { mine: next, reply, pct: pctOf(sec, next), ...(v.m >= MAX ? { out: true } : {}) };
  },
  view: (sec, mine) => viewOf(sec, mine),
  reveal: (sec) => ({ answer: sec.word }),
};
