import data from "../../../public/guessfootballer/players.json";
import feats from "../../../public/footballbingo/feats.json";
import { CALL_MS, bingoScore, deal, filled, newRun, prepare, step, type Db, type Deal, type Feats, type Pre, type Step } from "../../../src/games/footballbingo/engine";
import type { RacePlugin } from "./types";

/** A sticker can't be placed faster than this (a script), and a "too slow" can't come before its clock ran out. */
const MIN_MS_PER_PUT = 250;
const LATE_SLACK_MS = 1200;

let pre: Pre | null = null;
const P = () => (pre ??= prepare(data as Db, feats as Feats));

/** Every step this seat has made, when the last one came (ms since the start) and when the sticker in hand was called
 *  (a wrong slot doesn't restart its clock). */
type Mine = { st: Step[]; at: number; c: number };

/**
 * Football Bingo with a friend (score race): the same album page and pack for both. Each browser plays its own run and
 * sends every step; the table replays it with the same engine, refuses steps that come too fast (a "too slow" before
 * its sticker's 7 seconds are up), and scores the page: filled first wins, else more slots, then the score.
 */
export const footballbingo: RacePlugin<Deal, Mine> = {
  kind: "race",
  setup(_locale, rand) {
    const d = deal(P(), Math.floor(rand() * 2 ** 31));
    return { secret: d, pub: d };
  },
  seat: () => ({ st: [], at: 0, c: 0 }),
  act(d, mine, msg, _locale, ms) {
    const m = mine ?? { st: [], at: 0, c: 0 };
    const a = msg as Step | null;
    if (!a || (a.k !== "put" && a.k !== "swap" && a.k !== "late")) return null;
    if (a.k === "put" && !Number.isInteger(a.s)) return null;
    if (a.k === "put" && ms - m.at < MIN_MS_PER_PUT) return null;
    if (a.k === "late" && ms - m.c < CALL_MS - LATE_SLACK_MS) return null;
    let r = newRun(d);
    for (const x of m.st) r = step(P(), r, x)?.run ?? r;
    const out = step(P(), r, a.k === "put" ? { k: "put", s: a.s } : { k: a.k });
    if (!out) return null;
    const next = out.run;
    return {
      mine: { st: [...m.st, a], at: ms, c: out.tore ? m.c : ms },
      score: bingoScore(next, ms),
      pct: Math.round((filled(next) / next.slots.length) * 100),
      ...(next.done ? { done: true } : {}),
    };
  },
  view: (_d, mine) => ({ n: mine.st.length }),
};
