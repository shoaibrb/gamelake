import { make, type Color, type Move, type State } from "./engine";
import type { SfEval } from "./stockfish";

/** Why a move was better or worse, in terms a player can follow. */
export type Reason = { kind: "mate"; n: number } | { kind: "allowed"; n: number } | { kind: "wins"; p: number } | { kind: "loses"; p: number };

const VALUE: Record<string, number> = { p: 1, n: 3, b: 3, r: 5, q: 9 };

/** Material (pawn = 1, knight/bishop = 3, rook = 5, queen = 9) of `c` minus the other side. */
function balance(s: State, c: Color): number {
  let t = 0;
  for (const p of s.b) {
    const v = VALUE[p.toLowerCase()];
    if (v) t += (p === p.toUpperCase() ? "w" : "b") === c ? v : -v;
  }
  return t;
}

/** The position after playing out the first `plies` moves of a line. */
function playOut(s: State, line: Move[], plies: number): State {
  let cur = s;
  for (const m of line.slice(0, plies)) cur = make(cur, m);
  return cur;
}

/**
 * The reason behind a move's grade, from Stockfish's look at the position before it (`before`) and after it (`after`).
 * `mover` made the move; `playedBest` is true when it was the engine's choice.
 */
export function reasonFor(
  stateBefore: State,
  stateAfter: State,
  before: SfEval,
  after: SfEval,
  mover: Color,
  playedBest: boolean,
): Reason | null {
  const sign = mover === "w" ? 1 : -1;
  // a forced mate for the mover that the best move starts (the move was missed, or it was played)
  if (before.mate !== undefined && before.mate * sign > 0) return { kind: "mate", n: before.mate * sign };
  if (playedBest) return null;
  // the played move lets the opponent force mate
  if (after.mate !== undefined && after.mate * sign < 0) return { kind: "allowed", n: Math.max(1, -after.mate * sign) };
  // material: what the best line wins, and what the played move gives away
  const now = balance(stateBefore, mover);
  const lost = balance(playOut(stateAfter, after.pv ?? [], 3), mover) - now;
  if (lost <= -2) return { kind: "loses", p: -lost };
  const won = balance(playOut(stateBefore, before.pv ?? [], 4), mover) - now;
  if (won >= 2) return { kind: "wins", p: won };
  return null;
}
