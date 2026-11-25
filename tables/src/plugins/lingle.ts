import type { Locale } from "../../../src/lib/i18n";
import { LEN, current, play, poolOf, replay, solvedCount, type Run } from "../../../src/games/lingle/engine";
import { letters, normalizeWord } from "../../../src/games/wordguess/engine";
import { ANSWERS, validSet } from "./wordguess";
import type { RacePlugin } from "./types";

/** A person needs well over this long to type five letters and press Enter; faster is a script. */
const MIN_MS_PER_GUESS = 400;
/** Plenty for a 15-minute race (a word takes at least one guess). */
const MAX_GUESSES = 600;

const pools = new Map<Locale, string[]>();
const poolFor = (l: Locale) => {
  let p = pools.get(l);
  if (!p) pools.set(l, (p = poolOf(ANSWERS[l])));
  return p;
};

/** The table's language is kept here too: the view has to replay the run with the right list. */
type Sec = { seed: number; locale: Locale };
/** Every guess this seat has made, oldest first: the run is replayed from them, so nothing else is trusted. */
type Mine = { g: string[] };

const runOf = (sec: Sec, mine: Mine): Run | null => replay(poolFor(sec.locale), sec.seed, true, mine.g);

/**
 * Endless Lingle Challenge (score race): both players get the same words in the same order, with bonus guesses on.
 * The words never leave the server while the round is on; every guess is checked against the list and coloured here.
 * A seat is done when it misses a word; the score is how many it solved in a row, the most wins (or the clock ends it).
 */
export const lingle: RacePlugin<Sec, Mine> = {
  kind: "race",
  setup(locale, rand) {
    return { secret: { seed: Math.floor(rand() * 2 ** 31), locale }, pub: { len: LEN } };
  },
  seat: () => ({ g: [] }),
  act(sec, mine, d, locale, ms) {
    const m = mine ?? { g: [] };
    if (m.g.length >= MAX_GUESSES || m.g.length + 1 > 2 + ms / MIN_MS_PER_GUESS) return null;
    const raw = (d as { guess?: unknown } | null)?.guess;
    if (typeof raw !== "string" || raw.length > 40) return null;
    const word = normalizeWord(raw, locale);
    if (!word || letters(word).length !== LEN) return { reply: { bad: "short" } };
    if (!validSet(locale).has(word)) return { reply: { bad: "list", word } };
    const run = runOf(sec, m);
    if (!run || run.over) return null;
    const res = play(poolFor(sec.locale), run, word);
    if (!res) return null;
    const n = solvedCount(run);
    return {
      mine: { g: [...m.g, word] },
      reply: { row: res.row, solved: res.solved, failed: res.failed, bonus: res.bonusEarned },
      score: n,
      ...(run.over ? { done: true } : {}),
    };
  },
  /** The board without the words to find (the word that ended a run is shown to its own seat only). */
  view(sec, mine) {
    const run = runOf(sec, mine);
    if (!run) return { words: [], over: false };
    return {
      words: run.words.map((w) => ({ rows: w.rows, allowed: w.allowed, bonus: w.bonus, solved: w.solved })),
      over: run.over,
      ...(run.over ? { answer: current(run).answer } : {}),
    };
  },
};
