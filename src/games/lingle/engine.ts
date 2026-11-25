import { hashSeed, mulberry32 } from "../minesweeper/engine";
import { LEN, ROWS, isWin, score, type Mark, type Row } from "../wordguess/engine";

/**
 * Endless Lingle (contributed by Bastiaan Burghardt, endlesslingle.com): Word Guess rows, one word after another.
 * A word solved early carries its unused guesses to the next word (up to MAX_BONUS, shown as dashed rows); the run
 * ends on the first word you miss, and the score is how many you solved in a row.
 * Pure: shared by the page and the table's Challenge plugin. Words use Word Guess's lists and spelling (its engine
 * normalizes typing; Korean words are jamo, Japanese kana).
 */
export { LEN, ROWS };
export const MAX_BONUS = 3;

export type Word = {
  answer: string;
  rows: Row[];
  /** Guesses allowed for this word: ROWS plus the bonus carried in. */
  allowed: number;
  bonus: number;
  solved: boolean;
};
export type Run = { seed: number; bonusOn: boolean; words: Word[]; over: boolean };

/** Endless words come from the more common part of the list (stored most common first): fair for long runs and races. */
export function poolOf(answers: string[]): string[] {
  return answers.slice(0, Math.max(200, Math.floor(answers.length * 0.6)));
}

/** The n-th word (0-based) of the run with this seed: each pass through the pool is a new shuffle, no repeats within a pass. */
export function answerAt(pool: string[], seed: number, n: number): string {
  const len = pool.length;
  const pass = Math.floor(n / len);
  const order = pool.map((_, i) => i);
  const rand = mulberry32((seed + Math.imul(pass, 0x9e3779b1)) >>> 0);
  for (let i = len - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return pool[order[n % len]];
}

/** Today's Daily run: the same seed for everyone playing in this language today. */
export const dailySeed = (locale: string, day: number) => hashSeed(`lingle-${locale}-${day}`);

const nextWord = (pool: string[], run: Run, bonus: number): Word => ({
  answer: answerAt(pool, run.seed, run.words.length),
  rows: [],
  allowed: ROWS + bonus,
  bonus,
  solved: false,
});

export function newRun(pool: string[], seed: number, bonusOn: boolean): Run {
  const run: Run = { seed: seed >>> 0, bonusOn, words: [], over: false };
  run.words.push(nextWord(pool, run, 0));
  return run;
}

export const current = (run: Run) => run.words[run.words.length - 1];
/** Words solved in a row: the score shown everywhere. */
export const solvedCount = (run: Run) => run.words.filter((w) => w.solved).length;

/** Guesses left on the current word, split the way the counter shows them: the six base rows first, then the dashed bonus rows. */
export function remaining(run: Run): { base: number; bonus: number } {
  if (run.over) return { base: 0, bonus: 0 };
  const w = current(run);
  const left = w.allowed - w.rows.length;
  const bonus = Math.min(w.bonus, left);
  return { base: left - bonus, bonus };
}

export type GuessResult = { row: Row; solved: boolean; failed: boolean; bonusEarned: number };

/** Play a guess that is already a valid word of the list. Mutates `run`. */
export function play(pool: string[], run: Run, word: string): GuessResult | null {
  if (run.over) return null;
  const w = current(run);
  const row: Row = { word, marks: score(word, w.answer) };
  w.rows.push(row);
  if (isWin(row.marks)) {
    w.solved = true;
    const bonusEarned = run.bonusOn ? Math.min(MAX_BONUS, w.allowed - w.rows.length) : 0;
    run.words.push(nextWord(pool, run, bonusEarned));
    return { row, solved: true, failed: false, bonusEarned };
  }
  const failed = w.rows.length >= w.allowed;
  if (failed) run.over = true;
  return { row, solved: false, failed, bonusEarned: 0 };
}

/** Rebuild a run from its guesses (saved runs, and the table checking a Challenge). Null if a guess can't be played. */
export function replay(pool: string[], seed: number, bonusOn: boolean, guesses: string[]): Run | null {
  const run = newRun(pool, seed, bonusOn);
  for (const g of guesses) if (!play(pool, run, g)) return null;
  return run;
}

export const allGuesses = (run: Run) => run.words.flatMap((w) => w.rows.map((r) => r.word));

/** Board points: 100 a word plus 20 for every guess it left unused (so a run of quick solves beats a lucky long one of equal length). */
export function pointsOf(run: Run): number {
  return run.words.reduce((s, w) => (w.solved ? s + 100 + 20 * (w.allowed - w.rows.length) : s), 0);
}

/** Share text: one line per word (grey squares for misses, green for the solve, red for the word that ended the run). */
export function shareLines(run: Run, max = 12): string[] {
  const lines = run.words
    .filter((w) => w.rows.length)
    .map((w) => (w.solved ? "⬛".repeat(w.rows.length - 1) + "🟩" : "⬛".repeat(w.rows.length) + (run.over ? "🟥" : "")));
  return lines.length > max ? ["…", ...lines.slice(-max)] : lines;
}

export type { Mark, Row };
