import { apply, bestMove, legalMoves, newGame, resign, type Side, type State } from "../../../src/games/shogi/engine";
import type { TurnPlugin, BotLevel } from "./types";

/** Positions Hops may look at a move: the Worker's clock stands still while it searches, so a time limit never ends. */
const SERVER_NODES = 120_000;

/**
 * Shogi 1v1. Seats take turns playing sente (moves first) round by round: `sente` is the seat playing it. A move is
 * `{ from, to, promo, drop }` (must be one of the engine's legal moves; a drop has from −1 and the piece type in `drop`) Resigning is an act
 * (`{ resign: true }`, any time). Nothing is hidden.
 */
type S = { g: State; sente: number };
type M = { from?: number; to?: number; promo?: boolean; drop?: number };

const sideOfSeat = (s: S, seat: number): Side => (seat === s.sente ? 0 : 1);
const seatOfSide = (s: S, side: Side) => (side === 0 ? s.sente : 1 - s.sente);

export const shogi: TurnPlugin<S, M> = {
  kind: "turn",
  init: (_size, _rand, round) => ({ g: newGame(), sente: (round - 1) % 2 }),
  turn: (s) => (s.g.over ? null : seatOfSide(s, s.g.turn)),
  move(s, seat, m) {
    if (s.g.over || sideOfSeat(s, seat) !== s.g.turn) return null;
    const from = Number(m?.from);
    const to = Number(m?.to);
    const drop = Number(m?.drop ?? 0);
    if (!Number.isInteger(from) || !Number.isInteger(to) || !Number.isInteger(drop)) return null;
    const legal = legalMoves(s.g).find((x) => x.from === from && x.to === to && !!x.promo === !!m?.promo && (x.drop ?? 0) === drop);
    return legal ? { ...s, g: apply(s.g, legal) } : null;
  },
  act(s, seat, d) {
    if (s.g.over || (d as { resign?: unknown } | null)?.resign !== true) return null;
    return { ...s, g: resign(s.g, sideOfSeat(s, seat)) };
  },
  result: (s) => (s.g.over ? { winner: s.g.over.winner === "draw" ? "draw" : seatOfSide(s, s.g.over.winner) } : null),
  view: (s) => ({ g: s.g, sente: s.sente }),
  // Hops plays like Normal, within a fifth of a second so the table stays quick
  bot(s, seat, rand, lv: BotLevel = "medium") {
    if (s.g.over || sideOfSeat(s, seat) !== s.g.turn) return null;
    const m = bestMove(s.g, lv, rand, 200, SERVER_NODES);
    return m ? { from: m.from, to: m.to, promo: !!m.promo, drop: m.drop ?? 0 } : null;
  },
};
