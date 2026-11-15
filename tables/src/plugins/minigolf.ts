import { HZ } from "../../../src/games/minigolf/lake/engine";
import {
  advance,
  newParty,
  partyResult,
  partySnap,
  shoot,
  totalOf,
  playItem,
  type Party,
  type PItem,
} from "../../../src/games/minigolf/lake/party";
import { COURSES } from "../../../src/games/minigolf/lake/courses";
import type { LivePlugin } from "./types";

/**
 * Mini Golf party: up to 8 players on the same hole of the 3D Lake Course at once (src/games/minigolf/lake/party.ts).
 * The table is the referee: it runs every ball (knocks, items, Hops' bots for empty seats) on its clock and sends
 * each seat a snapshot 15 times a second; players send their putts and items. Replaces the old stroke race.
 */
type S = { p: Party; t0: number };

/** The party's tick at a moment (120 a second since the round began). */
const tickAt = (s: S, now: number) => Math.max(0, Math.floor(((now - s.t0) * HZ) / 1000));

export type GolfInput = { k: "shot"; a: number; p: number; item?: PItem | null } | { k: "use"; item: PItem } | { k: "sync"; c: number };

export const minigolf: LivePlugin<S> = {
  kind: "live",
  hz: 15,
  init: (n, rand, _round, now, ctx) => {
    const course = ctx?.options.course === "neon" ? "neon" : ctx?.options.course === "canyon" ? "canyon" : ctx?.options.course === "frost" ? "frost" : "lily";
    // a 9-hole course (Canyon Mesas) plays its 9 even when the table asked for 18
    const holes = Array.from({ length: Math.min(ctx?.options.holes === "18" ? 18 : 9, COURSES[course].holes.length) }, (_, i) => i);
    return { p: newParty(n, holes, Math.floor(rand() * 2147483647), ctx?.bots ?? [], course), t0: now };
  },
  input: (s, seat, d, now) => {
    const m = d as GolfInput;
    if (!m || typeof m !== "object") return null;
    advance(s.p, tickAt(s, now));
    if (m.k === "sync") return { sync: m.c, t: ((now - s.t0) * HZ) / 1000 };
    if (m.k === "shot" && Number.isFinite(m.a) && Number.isFinite(m.p)) shoot(s.p, seat, m.a, m.p, m.item ?? null);
    else if (m.k === "use" && typeof m.item === "string") playItem(s.p, seat, m.item);
    return null;
  },
  tick: (s, now, _rand, ctx) => {
    const p = s.p;
    // people who leave are played by Hops from then on (and back to them if they return)
    if (ctx)
      for (let k = 0; k < p.n; k++) {
        const bot = !!ctx.bots[k];
        if (bot && !p.bots[k]) p.balls[k].botAt = p.tick + 2 * HZ;
        p.bots[k] = bot;
      }
    const before = `${p.phase}:${p.i}`;
    advance(p, tickAt(s, now));
    return `${p.phase}:${p.i}` !== before;
  },
  // the last 3 seconds of events: the page keeps what it hasn't seen (by id)
  snap: (s, seat) => {
    const sn = partySnap(s.p, seat);
    sn.ev = sn.ev.filter((e) => e.t > s.p.tick - 3 * HZ);
    return sn;
  },
  result: (s) => partyResult(s.p),
  view: (s) => ({ i: s.p.i, holes: s.p.holes.length, totals: s.p.strokes.map((_, k) => totalOf(s.p, k)) }),
};
