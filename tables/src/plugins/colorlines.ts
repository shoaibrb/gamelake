import { DAILY_DIFF, RACE_MOVES, clone, decodeMoves, move, newGame, type State } from "../../../src/games/colorlines/engine";
import type { RacePlugin } from "./types";

/** A move takes a tap on a ball and a tap on a cell; 250 ms each is quicker than any person. */
const MIN_MS_PER_MOVE = 250;

/** The moves so far (4 characters each) and the board they leave. */
type Mine = { moves: string; st: State };

/**
 * Color Lines Challenge: both players get the same seed, so the same opening balls and the same balls after every move
 * that clears nothing in the same places for the same board. The browser sends every move since the start; the table
 * replays the new ones and an illegal move voids the message. 75 moves each (or a full board): highest score wins.
 */
export const colorlines: RacePlugin<{ seed: number }, Mine> = {
  kind: "race",
  setup(_locale, rand) {
    const seed = Math.floor(rand() * 2 ** 31);
    return { secret: { seed }, pub: { seed } };
  },
  seat: (sec) => ({ moves: "", st: newGame(sec.seed, DAILY_DIFF) }),
  act(_sec, mine, d, _locale, ms) {
    const moves = (d as { moves?: unknown } | null)?.moves;
    if (!mine || typeof moves !== "string") return null;
    if (!moves.startsWith(mine.moves) || moves.length === mine.moves.length || moves.length > RACE_MOVES * 4) return null;
    if (moves.length / 4 > 2 + ms / MIN_MS_PER_MOVE) return null;
    const add = decodeMoves(moves.slice(mine.moves.length));
    if (!add) return null;
    const st = clone(mine.st);
    for (const [a, b] of add) if (!move(st, a, b)) return null;
    return { mine: { moves, st }, score: st.score, pct: (st.moves / RACE_MOVES) * 100, ...(st.over || st.moves >= RACE_MOVES ? { done: true } : {}) };
  },
  /** Enough to rebuild the board after a reconnect. */
  view: (_sec, mine) => ({ moves: mine.moves }),
};
