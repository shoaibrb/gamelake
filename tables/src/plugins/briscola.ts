import { botMove, clone, newMatch, playCard, resolve, type Match, type Play } from "../../../src/games/briscola/engine";
import type { TurnPlugin } from "./types";
import { seatLevel } from "./botLevel";

/**
 * Briscola for 2 people, or 4 in partners (seats 0 + 2 against 1 + 3). Engine seat i is table seat i; seats nobody took are
 * filled by the table's own Hops, who also plays for people who leave or run out of time (`auto`).
 *
 * A turn is one `play: card` (or `auto`), checked by the engine. A full trick is resolved at once: the winner takes it,
 * the deck is dealt (winner first) and the winner leads. `last` keeps that trick so both screens can show it for a moment.
 * Hands stay private: each seat sees its own cards and how many the others hold.
 */
type S = {
  m: Match;
  size: number;
  last: { plays: Play[]; winner: number; points: number } | null;
  n: number;
};
type M = { play?: number; auto?: boolean };

const finish = (m: Match) => {
  if (m.phase === "resolve") resolve(m);
};

export const briscola: TurnPlugin<S, M> = {
  kind: "turn",
  init(size, rand, round) {
    const n = size >= 4 ? 4 : 2;
    const seed = Math.floor(rand() * 2147483647) + 1;
    return { m: newMatch(seed, n, (round + n - 1) % n), size: n, last: null, n: 0 };
  },
  turn: (s) => (s.m.phase === "play" ? s.m.turn : null),
  move(s, seat, mv, rand, ctx) {
    const m0 = s.m;
    if (!mv || m0.phase !== "play" || seat !== m0.turn) return null;
    const m = clone(m0);
    if (mv.auto) {
      if (!botMove(m, seatLevel(ctx, seat, rand))) return null;
    } else if (typeof mv.play === "number" && Number.isInteger(mv.play)) {
      if (!playCard(m, mv.play)) return null;
    } else return null;
    finish(m);
    return { ...s, m, last: m.last && m.last !== s.m.last ? m.last : s.last, n: s.n + 1 };
  },
  result(s) {
    const m = s.m;
    if (m.phase !== "over" || !m.result) return null;
    // a team won: name its first seat (partners win together)
    return m.result.winner === null ? { winner: "draw" } : { winner: m.result.winner };
  },
  view(s, seat) {
    const m = s.m;
    return {
      size: s.size,
      hand: m.hands[seat] ?? [],
      counts: m.hands.map((h) => h.length),
      trick: m.trick,
      stock: m.stock.length,
      trump: m.trump,
      turn: m.phase === "play" ? m.turn : null,
      phase: m.phase,
      taken: m.taken,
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
