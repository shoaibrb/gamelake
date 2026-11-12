import { isCircuit, LIVE_HZ, liveInit, liveInput, liveSnap, liveTick, standingsOf, type LiveMatch } from "../../../src/games/drift/live";
import type { LivePlugin } from "./types";

/** Drift Racing, live: up to 8 cars; people drive their own, the table drives Hops' bots (src/games/drift/live.ts). */
export const drift: LivePlugin<LiveMatch> = {
  kind: "live",
  hz: LIVE_HZ,
  init: (n, rand, _round, now, ctx) =>
    liveInit(n, now, ctx?.bots ?? [], Math.floor(rand() * 2147483646) + 1, isCircuit(ctx?.options.circuit) ? ctx.options.circuit : "midnight"),
  input: (s, seat, d, now) => liveInput(s, seat, d, now),
  tick: (s, now, _rand, ctx) => liveTick(s, now, ctx?.bots),
  snap: (s, _seat, now) => liveSnap(s, now),
  result: (s) => (s.win === null ? null : { winner: s.win }),
  view: (s) => ({ order: standingsOf(s), score: s.cars.map((c) => Math.round(c.score)) }),
};
