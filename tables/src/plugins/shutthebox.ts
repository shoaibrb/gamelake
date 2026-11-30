import { canOneDie, decide, endRound, isStuck, newGame, randomDice, roll, shut, type State } from "../../../src/games/shutthebox/engine";
import type { TurnPlugin, BotLevel } from "./types";

/**
 * Shut the Box for 2–4 seats (tiles 1–9). Table seat i is engine player i; each seat plays one full round in turn.
 * The dice are rolled here, never in the browser: `{ act: "roll", one }` rolls one die (only once 7, 8 and 9 are
 * shut) or two; `{ act: "shut", mask }` shuts the tiles in the bitmask, which must add up to the dice. A roll
 * nothing fits ends that seat's round at once. Nothing is hidden: everyone sees every roll.
 */
type Ev = {
  /** Event number, so the browser can tell one move from the next. */
  n: number;
  seat: number;
  kind: "roll" | "shut";
  dice: number[];
  /** The roller's open tiles after the move (for a roll nothing fits: the tiles the round ended with). */
  open: number;
  /** Shut: the tiles shut. */
  mask: number;
  /** Roll: nothing fitted, so the round is over with this score. */
  stuck: boolean;
  score: number | null;
};
type S = { g: State; n: number; last: Ev | null };
type M = { act?: "roll" | "shut"; one?: boolean; mask?: number };

export const shutthebox: TurnPlugin<S, M> = {
  kind: "turn",
  init(size, _r, round) {
    const n = size >= 2 && size <= 4 ? size : 2;
    // seats take turns going first, round by round
    return { g: newGame(n, { tiles: 9, first: (round - 1) % n }), n: 0, last: null };
  },
  turn: (s) => (s.g.over ? null : s.g.cur),
  move(s, seat, m, rand) {
    const g = s.g;
    if (g.over || seat !== g.cur || !m) return null;
    const n = s.n + 1;
    if (m.act === "roll") {
      const one = m.one === true;
      if (one && !canOneDie(g)) return null;
      const next = roll(g, randomDice(one ? 1 : 2, rand));
      if (!next) return null;
      if (isStuck(next)) {
        const done = endRound(next);
        if (!done) return null;
        return { g: done, n, last: { n, seat, kind: "roll", dice: next.dice, open: next.open, mask: 0, stuck: true, score: done.scores[seat] } };
      }
      return { g: next, n, last: { n, seat, kind: "roll", dice: next.dice, open: next.open, mask: 0, stuck: false, score: null } };
    }
    if (m.act === "shut") {
      const mask = typeof m.mask === "number" && Number.isInteger(m.mask) ? m.mask : 0;
      const next = shut(g, mask);
      if (!next) return null;
      return { g: next, n, last: { n, seat, kind: "shut", dice: g.dice, open: next.open, mask, stuck: false, score: next.scores[seat] } };
    }
    return null;
  },
  result: (s) => (s.g.over ? { winner: s.g.winner ?? "draw" } : null),
  view: (s) => ({
    tiles: s.g.tiles,
    cur: s.g.cur,
    open: s.g.open,
    dice: s.g.dice,
    rolls: s.g.rolls,
    scores: s.g.scores,
    shutBy: s.g.shutBy,
    n: s.n,
    last: s.last,
  }),
  // a round is many rolls; a timed-out seat only needs Hops to shut tiles for the dice already on the table
  midTurn: (s) => !s.g.over && s.g.dice.length > 0,
  // Hops plays like the Medium bot: shuts the highest tiles, one die once he may
  bot(s, seat, rand, lv: BotLevel = "medium") {
    const g = s.g;
    if (g.over || seat !== g.cur) return null;
    const p = decide(g, lv, rand);
    if (!p) return null;
    return p.kind === "roll" ? { act: "roll", one: p.one } : { act: "shut", mask: p.mask };
  },
};
