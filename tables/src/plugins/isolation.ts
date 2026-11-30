import { botStep, CELLS, newState, stepBlock, stepMove, type State } from "../../../src/games/isolation/engine";
import type { TurnPlugin, BotLevel } from "./types";

/** Positions Hops may look at a move: the Worker's clock stands still while it searches, so a time limit never ends. */
const SERVER_NODES = 500;

/**
 * Isolation (Abluka). Seat 0 is engine side 0 (the turquoise piece, bottom), seat 1 side 1 (cobalt, top); the first mover
 * swaps every round. A turn is two moves from the same seat: `{to}` steps the piece, then `{b}` blocks a square
 * (`midTurn` keeps Hops going through both when he covers a timeout). A seat that can't move when its turn comes loses.
 */
type M = { to?: number; b?: number };

export const isolation: TurnPlugin<State, M> = {
  kind: "turn",
  init: (_n, _r, round) => newState(round % 2 === 1 ? 0 : 1),
  turn: (s) => s.turn,
  midTurn: (s) => s.phase === "block",
  move(s, seat, m) {
    if (seat !== s.turn || s.winner !== null) return null;
    if (s.phase === "move") {
      const to = Math.floor(Number(m?.to));
      return to >= 0 && to < CELLS ? stepMove(s, to) : null;
    }
    const b = Math.floor(Number(m?.b));
    return b >= 0 && b < CELLS ? stepBlock(s, b) : null;
  },
  // a missed turn or a leaver: Normal, a few milliseconds a step
  bot: (s, _seat, rand, lv: BotLevel = "medium") => botStep(s, lv, rand, SERVER_NODES),
  /** At any time: `{ resign: true }` ends the round, the other seat wins. */
  act(s, seat, d) {
    if (s.winner !== null || (d as { resign?: unknown } | null)?.resign !== true || (seat !== 0 && seat !== 1)) return null;
    return { ...s, winner: seat === 0 ? 1 : 0, resigned: seat };
  },
  result: (s) => (s.winner === null ? null : { winner: s.winner }),
  view: (s) => s,
};
