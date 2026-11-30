import { botLine, geo, isOver, newGame, play, winners, type State } from "../../../src/games/dotsandboxes/engine";
import type { TurnPlugin, BotLevel } from "./types";

/**
 * Dots and Boxes for 2–4 seats on a 3×3, 5×5 or 7×7 grid (option `size`, 5 by default). Table seat i is engine player i. A move is `{ line }`:
 * the server checks the line is free, fills any box it completes for that seat and keeps the turn with
 * them after a claim. Nothing is hidden.
 */
export const ONLINE_SIZE = 5;

type Last = { seat: number; line: number; boxes: number[]; n: number };
type S = {
  g: State;
  /** Move number, so the browser can tell one move from the next. */
  n: number;
  last: Last | null;
  over: { winner: number | "draw" } | null;
};
type M = { line: number };

export const dotsandboxes: TurnPlugin<S, M> = {
  kind: "turn",
  init(size, _r, round, ctx) {
    const seats = size >= 2 && size <= 4 ? size : 2;
    const grid = Number(ctx?.options?.size);
    const g = newGame(
      grid === 3 || grid === 7 ? grid : ONLINE_SIZE,
      Array.from({ length: seats }, (_, i) => ({ kind: "human" as const, char: i })),
    );
    // seats take turns going first, round by round
    return { g: { ...g, cur: (round - 1) % seats }, n: 0, last: null, over: null };
  },
  turn: (s) => (s.over ? null : s.g.cur),
  move(s, seat, m) {
    if (s.over || seat !== s.g.cur) return null;
    const line = m?.line;
    if (typeof line !== "number" || !Number.isInteger(line) || line < 0 || line >= geo(s.g.n).L) return null;
    const r = play(s.g, line);
    if (!r) return null;
    const n = s.n + 1;
    const last: Last = { seat, line, boxes: r.claimed, n };
    if (!isOver(r.state)) return { g: r.state, n, last, over: null };
    const w = winners(r.state) ?? [];
    return { g: r.state, n, last, over: { winner: w.length === 1 ? w[0] : "draw" } };
  },
  result: (s) => s.over,
  view: (s) => ({
    size: s.g.n,
    lines: s.g.lines,
    boxes: s.g.boxes,
    cur: s.g.cur,
    seats: s.g.players.length,
    n: s.n,
    last: s.last,
  }),
  // Hops (and his friends in the empty seats) play like the Medium bot
  bot(s, seat, rand, lv: BotLevel = "medium") {
    if (s.over || seat !== s.g.cur) return null;
    return { line: botLine(s.g, lv, rand) };
  },
};
