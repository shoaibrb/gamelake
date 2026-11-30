import { botTurn, clone, draw, newMatch, play, type Match } from "../../../src/games/machiavelli/engine";
import type { TurnPlugin } from "./types";
import { seatLevel } from "./botLevel";

/**
 * Machiavelli for 2–4 people. Engine seat i is table seat i; seats nobody took are filled by the table's own Hops,
 * who also plays for players who leave or run out of time, through `bot` (one whole turn per call, `auto`).
 *
 * A turn is ONE move, checked by the engine: `play` sends the whole new table (every meld valid, every old table
 * card still there, at least one card from the sender's hand added), or `draw` takes a card from the stock and ends
 * the turn. The first player with an empty hand wins; if the stock is dry and nobody can play, the fewest points
 * in hand win. Hands stay private: each seat sees its own cards and how many the others hold.
 */
type S = {
  m: Match;
  size: number;
  /** What the last turn did: seat, how many cards it played (0 = drew). */
  last: { seat: number; played: number } | null;
  n: number;
};
type M = { play?: number[][]; draw?: boolean; auto?: boolean };

const groupsOf = (a: unknown): number[][] | null => {
  if (!Array.isArray(a) || a.length > 40) return null;
  const out: number[][] = [];
  for (const g of a) {
    if (!Array.isArray(g) || g.length < 1 || g.length > 14 || !g.every((x) => Number.isInteger(x) && x >= 0 && x < 108)) return null;
    out.push(g as number[]);
  }
  return out;
};

export const machiavelli: TurnPlugin<S, M> = {
  kind: "turn",
  init(size, rand, round) {
    const n = Math.max(2, Math.min(4, size));
    const seed = Math.floor(rand() * 2147483647) + 1;
    return { m: newMatch(seed, n, (round + n - 1) % n), size: n, last: null, n: 0 };
  },
  turn: (s) => (s.m.phase === "play" ? s.m.turn : null),
  move(s, seat, mv, rand, ctx) {
    const m0 = s.m;
    if (!mv || m0.phase !== "play" || seat !== m0.turn) return null;
    const m = clone(m0);
    let played = 0;
    if (mv.auto) played = botTurn(m, seatLevel(ctx, seat, rand)).added;
    else if (mv.play !== undefined) {
      const g = groupsOf(mv.play);
      const before = m.hands[seat].length;
      if (!g || !play(m, g).ok) return null;
      played = before - m.hands[seat].length;
    } else if (mv.draw) {
      if (!draw(m)) return null;
    } else return null;
    return { ...s, m, last: { seat, played }, n: s.n + 1 };
  },
  result(s) {
    const m = s.m;
    if (m.phase !== "over" || !m.result) return null;
    return m.result.winner === null ? { winner: "draw" } : { winner: m.result.winner };
  },
  view(s, seat) {
    const m = s.m;
    return {
      size: s.size,
      hand: m.hands[seat] ?? [],
      counts: m.hands.map((h) => h.length),
      table: m.table,
      stock: m.stock.length,
      turn: m.phase === "play" ? m.turn : null,
      phase: m.phase,
      result: m.result,
      last: s.last,
      n: s.n,
    };
  },
  bot(s, seat) {
    const m = s.m;
    return m.phase === "play" && m.turn === seat ? { auto: true } : null;
  },
};
