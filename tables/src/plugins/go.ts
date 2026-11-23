import { bestMove, newGame, play, resign, type Side, type Size, type State } from "../../../src/games/go/engine";
import type { TurnPlugin } from "./types";

/**
 * Go 1v1 on a 9, 13 or 19 line board (option `size`). Seats take turns playing Black round by round: `black` is the seat playing
 * it. A move is `{ at }` (a point, or −1 to pass); two passes end the game and the engine counts it (seeded from the game, so
 * both pages show the same count). Resigning is an act (`{ resign: true }`). Nothing is hidden.
 */
type S = { g: State; black: number };
type M = { at?: number };

const sizeOf = (v: unknown): Size => (v === "13" ? 13 : v === "19" ? 19 : 9);
const sideOfSeat = (s: S, seat: number): Side => (seat === s.black ? 0 : 1);
const seatOfSide = (s: S, side: Side) => (side === 0 ? s.black : 1 - s.black);

export const go: TurnPlugin<S, M> = {
  kind: "turn",
  init: (_size, _rand, round, ctx) => ({ g: newGame(sizeOf(ctx.options.size)), black: (round - 1) % 2 }),
  turn: (s) => (s.g.over ? null : seatOfSide(s, s.g.turn)),
  move(s, seat, m) {
    if (s.g.over || sideOfSeat(s, seat) !== s.g.turn) return null;
    const at = Number(m?.at);
    if (!Number.isInteger(at) || at < -1 || at >= s.g.n * s.g.n) return null;
    const g = play(s.g, at);
    return g ? { ...s, g } : null;
  },
  act(s, seat, d) {
    if (s.g.over || (d as { resign?: unknown } | null)?.resign !== true) return null;
    return { ...s, g: resign(s.g, sideOfSeat(s, seat)) };
  },
  result: (s) => (s.g.over ? { winner: seatOfSide(s, s.g.over.winner) } : null),
  view: (s) => ({ g: s.g, black: s.black }),
  // Hops plays like Normal, in a fifth of a second so the table stays quick
  bot(s, seat, rand) {
    if (s.g.over || sideOfSeat(s, seat) !== s.g.turn) return null;
    return { at: bestMove(s.g, "medium", rand, 200) };
  },
};
