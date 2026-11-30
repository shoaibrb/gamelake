import { addThrow, hopsMove, moveTo, movesFor, newGame, nextTurn, play, resign, throwSticks, turnDone, type Piece, type State } from "../../../src/games/yutnori/engine";
import type { TurnPlugin, BotLevel } from "./types";

/**
 * Yut Nori for 2–4 seats (table seat i = engine player i). The sticks are thrown here, never in the browser: a turn is
 * `{ throw: true }` while throws are owed, then `{ piece, roll }` moves that must be legal for a waiting throw. When nothing
 * is left to throw and no waiting throw can be used, the turn passes. Everything is public: the board, every throw.
 * Options: `pieces` 4 or 2 each, `backdo` on or off (off: the marked stick alone counts as 도).
 */
export type YnEvent =
  | { k: "throw"; seat: number; v: number; flat: boolean[]; n: number }
  | { k: "move"; seat: number; piece: number; roll: number; from: Piece; to: Piece; caught: number; stacked: boolean; n: number }
  | { k: "resign"; seat: number; n: number };
type S = { g: State; n: number; ev: YnEvent | null };
type M = { throw?: boolean; piece?: number; roll?: number };

const clone = (g: State): State => JSON.parse(JSON.stringify(g)) as State;
/** After an action: the turn passes once nothing is left to do. */
function settle(g: State) {
  if (g.winner === null && turnDone(g)) nextTurn(g);
}

export const yutnori: TurnPlugin<S, M> = {
  kind: "turn",
  init(size, _r, round, ctx) {
    const n = Math.max(2, Math.min(4, size));
    const g = newGame(n, { pieces: ctx.options?.pieces === "2" ? 2 : 4, back: ctx.options?.backdo !== "off" });
    // seats take turns going first, round by round
    g.turn = (round - 1) % n;
    return { g, n: 0, ev: null };
  },
  turn: (s) => (s.g.winner === null ? s.g.turn : null),
  move(s, seat, m, rand) {
    if (s.g.winner !== null || seat !== s.g.turn) return null;
    const n = s.n + 1;
    const g = clone(s.g);
    if (m?.throw === true) {
      if (g.throws <= 0) return null;
      const t = throwSticks(rand, g.back !== false);
      addThrow(g, t.value);
      settle(g);
      return { g, n, ev: { k: "throw", seat, v: t.value, flat: t.flat, n } };
    }
    // throws come first: a waiting throw can't be used while another is owed
    if (g.throws > 0) return null;
    const piece = Number(m?.piece);
    const roll = Number(m?.roll);
    if (!Number.isInteger(piece) || piece < 0 || piece >= g.pieces[seat].length || !g.rolls.includes(roll)) return null;
    const from = g.pieces[seat][piece];
    // pieces sharing a spot move as one, so match the move on the spot (or "off the board")
    const legal = movesFor(g).find((mv) => mv.roll === roll && sameAs(g.pieces[seat][mv.piece], from));
    const to = legal ? moveTo(from, roll) : null;
    if (!legal || !to) return null;
    const r = play(g, { player: seat, piece, roll, to });
    settle(g);
    return { g, n, ev: { k: "move", seat, piece, roll, from, to, caught: r.caught, stacked: r.stacked, n } };
  },
  /** At any time: `{ resign: true }`. With two seats the other wins; with more, that seat's pieces leave and its turns are skipped. */
  act(s, seat, d) {
    if (s.g.winner !== null || (d as { resign?: unknown } | null)?.resign !== true) return null;
    const g = clone(s.g);
    if (!resign(g, seat)) return null;
    const n = s.n + 1;
    return { g, n, ev: { k: "resign", seat, n } };
  },
  result: (s) => (s.g.winner === null ? null : { winner: s.g.winner }),
  view: (s) => ({ g: s.g, n: s.n, ev: s.ev }),
  midTurn: (s) => s.g.winner === null && (s.g.throws > 0 || s.g.rolls.length > 0),
  // Hops plays like the Normal bot: throws while he owes throws, then moves
  bot(s, seat, rand, lv: BotLevel = "medium") {
    if (s.g.winner !== null || seat !== s.g.turn) return null;
    if (s.g.throws > 0) return { throw: true };
    const mv = hopsMove(s.g, lv, rand);
    return mv ? { piece: mv.piece, roll: mv.roll } : null;
  },
};

function sameAs(a: Piece, b: Piece) {
  if (a.at === -1 || b.at === -1) return a.at === b.at;
  return a.at === b.at && a.r === b.r && a.step === b.step;
}
