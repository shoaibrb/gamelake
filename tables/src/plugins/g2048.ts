import { canMove, move, settle, start, type Dir, type State } from "../../../src/games/g2048/engine";
import type { RacePlugin } from "./types";

/** One letter per swipe: u(p) d(own) l(eft) r(ight). */
const DIRS: Record<string, Dir> = { u: "up", d: "down", l: "left", r: "right" };
/** The browser waits ~130 ms after each move before taking the next one; 100 ms leaves room for lag. */
const MIN_MS_PER_MOVE = 100;
const MAX_MOVES = 4000;

/** The swipes so far and the board they lead to. */
type Mine = { moves: string; st: State };

/** One swipe the way the browser plays it: slide, then the seeded new tile. */
const step = (st: State, d: Dir) => {
  const r = move(st, d);
  return r.moved ? settle(r.s) : st;
};

/**
 * 2048 race: everyone starts from the same seed, so the same tiles appear for the same moves.
 * The browser sends every swipe made since the start; the table replays the new ones with the
 * engine and the replayed score is the score. A board with no moves left ends that player's game.
 */
export const g2048: RacePlugin<{ seed: number }, Mine> = {
  kind: "race",
  setup(_locale, rand) {
    const seed = Math.floor(rand() * 2 ** 31);
    return { secret: { seed }, pub: { seed } };
  },
  seat: (sec) => ({ moves: "", st: start(4, sec.seed) }),
  act(_sec, mine, d, _locale, ms) {
    const moves = (d as { moves?: unknown } | null)?.moves;
    if (!mine || typeof moves !== "string" || moves.length > MAX_MOVES || !/^[udlr]*$/.test(moves)) return null;
    // the list always starts with what the table already has; only the new swipes are replayed
    if (!moves.startsWith(mine.moves) || moves.length === mine.moves.length) return null;
    if (moves.length > 5 + ms / MIN_MS_PER_MOVE) return null;
    let st = mine.st;
    for (const ch of moves.slice(mine.moves.length)) st = step(st, DIRS[ch]);
    return { mine: { moves, st }, score: st.score, ...(canMove(st) ? {} : { done: true }) };
  },
  /** Enough to rebuild the board after a reconnect. */
  view: (_sec, mine) => ({ moves: mine.moves }),
};
