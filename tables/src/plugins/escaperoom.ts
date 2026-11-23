import { finalMs, input, newState, type ErState } from "../../../src/games/escaperoom/engine";
import { CASES } from "../../../src/games/escaperoom/cases";
import type { LivePlugin } from "./types";

/**
 * Escape room for two (src/games/escaperoom/engine.ts): two people, each locked in their own room, each holding the
 * clues for the other's locks. The table keeps the shared state (what's open, who holds what, the hatch, the chat,
 * hints) and checks every answer. It has no clock: it steps when a message comes in, saves, and sends everyone the
 * state in the table view; an answer's right/wrong goes back to the one who tried it. Nobody wins: the pair escapes
 * together, then either can start the case again ({k: "new"}).
 */
type S = ErState & { sv?: number };
const caseId = (v: unknown) => (typeof v === "string" && CASES.some((c) => c.id === v) ? v : CASES[0].id);

export const escaperoom: LivePlugin<S> = {
  kind: "live",
  hz: 0,
  init: (_n, _rand, _round, now, ctx) => {
    const s: S = newState(caseId(ctx?.options?.case), now);
    if (ctx && !ctx.invite) s.q = 1;
    if (ctx?.invite && ctx.options?.solo === "1") s.solo = 1;
    return s;
  },
  input: (s, seat, d, now) => {
    const m = d as { k?: string; c?: unknown };
    if (m && m.k === "new") {
      // a hard case's extra fields must not carry over into the next case
      delete s.miss;
      delete s.out;
      delete s.seen;
      delete s.at;
      delete s.rec;
      Object.assign(s, newState(caseId(m.c ?? s.c), now), { v: s.v + 1, q: s.q, solo: s.solo });
      if (!s.q) delete s.q;
      if (!s.solo) delete s.solo;
      return null;
    }
    return input(s, seat, d, now);
  },
  tick: (s) => {
    if (s.sv === s.v) return false;
    s.sv = s.v;
    return true;
  },
  snap: () => null,
  // one board per case, in seconds with the hint costs; only a first escape counts (the table checks that)
  board: (s) => (s.done && !s.rec ? { mode: s.c, score: Math.max(1, Math.round(finalMs(s) / 1000)), key: s.t0 } : null),
  boarded: (s, how) => {
    s.rec = how;
    s.v++;
  },
  result: () => null,
  view: (s) => {
    const { sv: _sv, ...rest } = s;
    return rest;
  },
};
