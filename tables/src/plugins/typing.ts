import { RACE_RUN } from "../../../src/games/typing/engine";
import type { RacePlugin } from "./types";

/** A sentence can't be typed faster than this (well past the fastest typists, with room for short sentences). */
const MIN_LINE_MS = 1500;

type Mine = { n: number; at: number };

/**
 * Typing Challenge: both players get the same three sentences of their language (the seed picks them from the page's own
 * list; quick match pairs people reading the same language). The browser judges the typing and says how many sentences are
 * done; the table only lets that count go up one at a time, no faster than one sentence per `MIN_LINE_MS`, and the first
 * to finish all three wins.
 */
export const typing: RacePlugin<{ seed: number }, Mine> = {
  kind: "race",
  setup(_locale, rand) {
    const seed = Math.floor(rand() * 2 ** 31);
    return { secret: { seed }, pub: { seed } };
  },
  seat: () => ({ n: 0, at: 0 }),
  act(_sec, mine, d, _locale, ms) {
    const n = (d as { n?: unknown } | null)?.n;
    const have = mine ?? { n: 0, at: 0 };
    if (typeof n !== "number" || n !== have.n + 1 || n > RACE_RUN) return null;
    if (ms - have.at < MIN_LINE_MS) return null;
    const next = { n, at: ms };
    return { mine: next, pct: Math.round((n / RACE_RUN) * 100), ...(n === RACE_RUN ? { done: true } : {}) };
  },
  view: (_sec, mine) => mine,
};
