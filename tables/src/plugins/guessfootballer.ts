import data from "../../../public/guessfootballer/players.json";
import { GUESSES, guess, newRun, prepare, seededAnswer, type Clue, type Db, type Pre, type Run } from "../../../src/games/guessfootballer/engine";
import type { RacePlugin } from "./types";

/** A person needs well over this long to type a name and pick it from the list; faster is a script. */
const MIN_MS_PER_GUESS = 700;

let pre: Pre | null = null;
const P = () => (pre ??= prepare(data as Db));

/** The mystery player stays on the table. */
type Sec = { a: number };
/** Every guess this seat has made (player indexes), oldest first: the run is replayed from them. */
type Mine = { g: number[] };

function runOf(sec: Sec, mine: Mine | undefined): Run {
  let r = newRun(sec.a);
  for (const p of mine?.g ?? []) r = guess(P(), r, p) ?? r;
  return r;
}

/** Fewer guesses score higher, then the quicker find; a seat that never finds him scores 0. */
export const gfScore = (won: boolean, n: number, ms: number) =>
  won ? (GUESSES + 1 - n) * 1000 + Math.max(0, 999 - Math.floor(ms / 1000)) : 0;

/**
 * Guess the Footballer with a friend (score race): the same mystery player for both, up to 8 guesses each. The table
 * holds the answer and gives every guess its five clues, so a page can't peek; fewer guesses wins, then the quicker one.
 * A seat is done when it finds him or runs out of guesses.
 */
export const guessfootballer: RacePlugin<Sec, Mine> = {
  kind: "race",
  setup(_locale, rand) {
    return { secret: { a: seededAnswer(P(), Math.floor(rand() * 2 ** 31)) }, pub: { n: GUESSES } };
  },
  seat: () => ({ g: [] }),
  act(sec, mine, d, _locale, ms) {
    const m = mine ?? { g: [] };
    const p = (d as { p?: unknown } | null)?.p;
    if (typeof p !== "number" || !Number.isInteger(p)) return null;
    if (m.g.length + 1 > 1 + ms / MIN_MS_PER_GUESS) return null;
    const run = runOf(sec, m);
    if (run.done) return null;
    const next = guess(P(), run, p);
    if (!next) return { reply: { bad: "used" } };
    const c: Clue = next.c[next.c.length - 1];
    return {
      mine: { g: next.g },
      reply: { c, won: next.won, done: next.done, ...(next.done ? { a: sec.a } : {}) },
      score: gfScore(next.won, next.g.length, ms),
      pct: Math.round((next.g.length / GUESSES) * 100),
      ...(next.done ? { done: true } : {}),
    };
  },
  /** This seat's file: its guesses and clues, and the answer once its run is over. */
  view(sec, mine) {
    const r = runOf(sec, mine);
    return { g: r.g, c: r.c, done: r.done, won: r.won, ...(r.done ? { a: sec.a } : {}) };
  },
  reveal: (sec) => ({ a: sec.a }),
};
