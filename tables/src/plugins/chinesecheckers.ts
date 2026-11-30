import {
  advance,
  applyMove,
  botMove,
  findMove,
  HOLES,
  newGame,
  outcome,
  playersFor,
  SEATS,
  type State,
} from "../../../src/games/chinesecheckers/engine";
import type { TurnPlugin, BotLevel } from "./types";

/**
 * Chinese Checkers for 2, 3, 4 or 6 seats. Table seat i is engine player i, starting in camp SEATS[size][i].
 * A move is `{ from, to }`: the server finds the legal step or jump chain that ends there (the shortest
 * chain), so the browser can't make an illegal one. Nothing is hidden: everyone sees the whole board.
 */
type Last = { seat: number; from: number; to: number; path: number[]; n: number };
type S = {
  g: State;
  /** Move number, so the browser can tell one move from the next. */
  n: number;
  last: Last | null;
  over: { winner: number; reason: "fill" | "limit" } | null;
};
type M = { from: number; to: number };

const hole = (x: unknown) => (Number.isInteger(x) && (x as number) >= 0 && (x as number) < HOLES ? (x as number) : -1);

export const chinesecheckers: TurnPlugin<S, M> = {
  kind: "turn",
  init(size, _r, round) {
    const n = SEATS[size] ? size : 2;
    const g = newGame(playersFor(n, () => "human"));
    // seats take turns going first, round by round
    return { g: { ...g, cur: (round - 1) % n }, n: 0, last: null, over: null };
  },
  turn: (s) => (s.over ? null : s.g.cur),
  move(s, seat, m) {
    if (s.over || seat !== s.g.cur) return null;
    const from = hole(m?.from);
    const to = hole(m?.to);
    if (from < 0 || to < 0) return null;
    const mv = findMove(s.g, from, to);
    if (!mv) return null;
    const g = applyMove(s.g, mv);
    const n = s.n + 1;
    const last: Last = { seat, from, to, path: mv.path, n };
    const o = outcome(g);
    if (o) return { g, n, last, over: o };
    return { g: advance(g), n, last, over: null };
  },
  result: (s) => (s.over ? { winner: s.over.winner } : null),
  view: (s) => ({
    camps: s.g.players.map((p) => p.camp),
    board: s.g.board,
    cur: s.g.cur,
    n: s.n,
    last: s.last,
    end: s.over?.reason ?? null,
  }),
  // Hops (and his friends in the empty seats) play like the Medium bot
  bot(s, seat, rand, lv: BotLevel = "medium") {
    if (s.over || seat !== s.g.cur) return null;
    const mv = botMove(s.g, lv, rand);
    return mv ? { from: mv.from, to: mv.to } : null;
  },
};
