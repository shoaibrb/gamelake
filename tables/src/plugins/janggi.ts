import { apply, bestMove, canPass, legalMoves, newGame, SETUPS, type Setup, type Side, type State } from "../../../src/games/janggi/engine";
import type { TurnPlugin, BotLevel } from "./types";

/** Positions Hops may look at a move: the Worker's clock stands still while it searches, so a time limit never ends. */
const SERVER_NODES = 60_000;

/**
 * Janggi 1v1. Seats take turns playing 초 (green, moves first) round by round: `cho` is the seat playing 초. A move is
 * `{ from, to }` (must be one of the engine's legal moves) or `{ pass: true }` (only when not in check). Each side gets one of
 * the four 상차림 at random every round, as Hops does offline. Nothing is hidden.
 */
type S = { g: State; cho: number };
type M = { from?: number; to?: number; pass?: boolean };

const sideOfSeat = (s: S, seat: number): Side => (seat === s.cho ? 0 : 1);
const seatOfSide = (s: S, side: Side) => (side === 0 ? s.cho : 1 - s.cho);

export const janggi: TurnPlugin<S, M> = {
  kind: "turn",
  init(_size, rand, round) {
    const ids = Object.keys(SETUPS) as Setup[];
    const pick = () => ids[Math.floor(rand() * ids.length) % ids.length];
    return { g: newGame(pick(), pick()), cho: (round - 1) % 2 };
  },
  turn: (s) => (s.g.over ? null : seatOfSide(s, s.g.turn)),
  move(s, seat, m) {
    if (s.g.over || sideOfSeat(s, seat) !== s.g.turn) return null;
    if (m?.pass === true) return canPass(s.g) ? { ...s, g: apply(s.g, null) } : null;
    const from = Number(m?.from);
    const to = Number(m?.to);
    if (!Number.isInteger(from) || !Number.isInteger(to)) return null;
    const legal = legalMoves(s.g).find((x) => x.from === from && x.to === to);
    return legal ? { ...s, g: apply(s.g, legal) } : null;
  },
  result: (s) => (s.g.over ? { winner: seatOfSide(s, s.g.over.winner) } : null),
  view: (s) => ({ g: s.g, cho: s.cho }),
  // Hops plays like Normal: two plies, within a fifth of a second so the table stays quick
  bot(s, seat, rand, lv: BotLevel = "medium") {
    if (s.g.over || sideOfSeat(s, seat) !== s.g.turn) return null;
    const m = bestMove(s.g, lv, rand, 200, SERVER_NODES);
    return m ? { from: m.from, to: m.to } : canPass(s.g) ? { pass: true } : null;
  },
};
