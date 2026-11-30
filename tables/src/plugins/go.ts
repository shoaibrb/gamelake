import { bestMove, newGame, play, resign, type Side, type Size, type State } from "../../../src/games/go/engine";
import type { TurnPlugin, BotLevel } from "./types";

/**
 * Go 1v1 on a 9, 13 or 19 line board (option `size`). Seats take turns playing Black round by round: `black` is the seat playing
 * it. A move is `{ at }` (a point, or −1 to pass); two passes end the game and the engine counts it (seeded from the game, so
 * both pages show the same count). Resigning is an act (`{ resign: true }`). Nothing is hidden.
 */
type S = { g: State; black: number };
type M = { at?: number };

const RUNS: Record<Size, number> = { 9: 2400, 13: 1400, 19: 800 };
/** Easy thinks less (and adds its own noise), Hard twice as long: still well under a second a move. */
const RUN_X = { easy: 0.5, medium: 1, hard: 2 } as const;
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
  // Hops (and fillers) play like Normal with a fixed number of play-outs. Never a time limit here: inside a Worker the clock
  // stands still while code runs, so a timed search never ends, the table runs out of CPU and is reset (30 Nov 2026: fillers
  // never moved, and the table was gone after a refresh). ~0.2–0.3 s of CPU a move on every board size.
  bot(s, seat, rand, lv: BotLevel = "medium") {
    if (s.g.over || sideOfSeat(s, seat) !== s.g.turn) return null;
    return { at: bestMove(s.g, lv, rand, 200, Math.round(RUNS[s.g.n as Size] * RUN_X[lv])) };
  },
};
