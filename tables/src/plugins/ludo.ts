import { applyMove, botMove, legalMoves, newGame, nextTurn, SEATS, TOKENS, type State } from "../../../src/games/ludo/engine";
import type { TurnPlugin, BotLevel } from "./types";

/**
 * Ludo for 2–4 seats. Table seat i is engine player i, sitting at board seat SEATS[size][i].
 * The die is rolled here, never in the browser: a turn is a `{ roll: true }` move, then, if any token
 * can move with that roll, a `{ token }` move that must be one of the engine's legal moves. Sixes,
 * extra rolls and three sixes in a row work exactly as in the single-player game.
 */
type Roll = {
  seat: number;
  die: number;
  /** Event number, so the browser can tell one roll from the next. */
  n: number;
  /** What the roll led to: a token to pick, no move possible, or a third six (turn lost). */
  then: "pick" | "none" | "three";
};
type Last = { seat: number; token: number; from: number; to: number; caps: [number, number][]; n: number };
type S = {
  g: State;
  /** The roll waiting for its token, or null when the seat to move has to roll. */
  die: number | null;
  n: number;
  roll: Roll | null;
  last: Last | null;
  over: number | null;
};
type M = { roll?: boolean; token?: number };

export const ludo: TurnPlugin<S, M> = {
  kind: "turn",
  init(size, _r, round) {
    const n = SEATS[size] ? size : 2;
    const g = newGame(SEATS[n].map((seat, i) => ({ seat, kind: "human", char: i })));
    // seats take turns going first, round by round
    return { g: { ...g, cur: (round - 1) % n }, die: null, n: 0, roll: null, last: null, over: null };
  },
  turn: (s) => s.g.cur,
  move(s, seat, m, rand) {
    if (s.over !== null || seat !== s.g.cur) return null;
    const n = s.n + 1;
    if (m?.roll === true) {
      if (s.die !== null) return null;
      const d = 1 + Math.floor(rand() * 6);
      let g = s.g;
      if (d === 6) {
        g = { ...g, sixes: g.sixes + 1 };
        // three sixes in a row: the turn is lost
        if (g.sixes >= 3) return { ...s, g: nextTurn(g), n, roll: { seat, die: d, n, then: "three" } };
      }
      // no token can move: a 6 still rolls again, anything else passes the turn
      if (!legalMoves(g, d).length) return { ...s, g: d === 6 ? g : nextTurn(g), n, roll: { seat, die: d, n, then: "none" } };
      return { ...s, g, die: d, n, roll: { seat, die: d, n, then: "pick" } };
    }
    const token = Number(m?.token);
    if (s.die === null || !Number.isInteger(token) || token < 0 || token >= TOKENS) return null;
    // tokens stacked on one square make the same move, so the engine lists it once: match on the square
    const pos = s.g.tokens[seat][token];
    const legal = legalMoves(s.g, s.die).find((mv) => mv.from === pos);
    if (!legal) return null;
    const r = applyMove(s.g, { ...legal, token });
    const last: Last = { seat, token, from: legal.from, to: legal.to, caps: r.captured, n };
    if (r.won) return { ...s, g: r.state, die: null, n, last, over: seat };
    return { ...s, g: s.die === 6 ? r.state : nextTurn(r.state), die: null, n, last };
  },
  result: (s) => (s.over === null ? null : { winner: s.over }),
  // nothing is hidden in Ludo: everyone sees the whole board and every roll
  view: (s) => ({
    players: s.g.players.map((p) => p.seat),
    tokens: s.g.tokens,
    cur: s.g.cur,
    sixes: s.g.sixes,
    die: s.die,
    n: s.n,
    roll: s.roll,
    last: s.last,
  }),
  midTurn: (s) => s.die !== null && s.over === null,
  // Hops plays like the Medium bot: rolls, then picks a token
  bot(s, seat, rand, lv: BotLevel = "medium") {
    if (s.over !== null || seat !== s.g.cur) return null;
    if (s.die === null) return { roll: true };
    const mv = botMove(s.g, s.die, lv, rand);
    return mv ? { token: mv.token } : null;
  },
};
