import { RB_HZ, rbDrain, rbInit, rbInput, rbSnap, rbTick, type RbMatch } from "../../../src/games/airhockey/rollback";
import type { LivePlugin } from "./types";

/**
 * Air Hockey, live with rollback (src/games/airhockey/rollback.ts): both browsers and the table step the same
 * match; the table relays each player's inputs to the other at once (`drain`), fills a late input with
 * the player's last one, plays Hops' seats, and its copy decides the score. Seat 0 defends the bottom goal.
 */
export const airhockey: LivePlugin<RbMatch> = {
  kind: "live",
  hz: RB_HZ,
  init: (_n, _rand, round, now, ctx) => rbInit(now, round, ctx?.options.to),
  input: (s, seat, d, now) => rbInput(s, seat as 0 | 1, d, now),
  tick: (s, now, _rand, ctx) => rbTick(s, now, ctx?.bots, ctx?.band),
  snap: (s, _seat, now) => rbSnap(s, now),
  drain: (s) => rbDrain(s),
  result: (s) => (s.st.winner === null ? null : { winner: s.st.winner }),
  view: (s) => ({ score: s.st.score, fastest: s.st.fastest, to: s.st.to }),
};
