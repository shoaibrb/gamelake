import { LIVE_HZ, liveInit, liveInput, liveSnap, liveTick, standings, type RoofMatch } from "../../../src/games/rooftoprush/live";
import type { LivePlugin } from "./types";

/** Rooftop Scramble, live: up to 8 runners (Duos: teams of two). The table runs the race; people send what
 *  they press, Hops runs empty seats and leavers (src/games/rooftoprush/live.ts). */
export const rooftop: LivePlugin<RoofMatch> = {
  kind: "live",
  hz: LIVE_HZ,
  init: (n, rand, _round, now, ctx) =>
    liveInit(n, now, ctx?.bots ?? [], Math.floor(rand() * 2147483646) + 1, ctx?.names ?? [], ctx?.options.mode !== "solo", ctx?.options.map),
  input: (s, seat, d, now) => liveInput(s, seat, d, now),
  tick: (s, now, _rand, ctx) => liveTick(s, now, ctx?.bots),
  snap: (s, seat, now) => liveSnap(s, seat, now),
  result: (s) => (s.win === null ? null : { winner: s.win }),
  view: (s) => ({ order: standings(s), duos: s.duos }),
};
