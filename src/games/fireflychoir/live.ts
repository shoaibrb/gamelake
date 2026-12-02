/**
 * Firefly Choir online: one garden of 16 choirs run by the table. Plain TypeScript, shared by the tables Worker and the browser.
 *
 * The table is in charge: it steps the engine 60 times a second (two steps every tick at 30 Hz), Hops flies and sings every seat
 * nobody sits in, and each person sends only where they want to head (`{k:"a", a}`) and their blinks (`{k:"b", t}`). A blink
 * carries the table time it was pressed at ON THAT SCREEN (the page keeps the table's clock, see FireflyChoir.tsx), so a slow
 * connection doesn't move it off the beat; the table judges it at that time, clamped to `MAX_LAG` before now (so nobody can
 * sing a beat long gone) and never after now. Every tick each seat gets the leads (rounded), the wild fireflies that changed
 * and the events; a page that just arrived gets every wild firefly once (`w`). A scattered person waits on the end card until
 * they press Play again (`{k:"back"}`); Hops' choirs come straight back.
 */
import { allWild, blink, newGame, respawn, SEATS, setAway, step, STEP, takeEvents, takeOver, takeWild, type Ev, type Game } from "./engine";
import { botNames } from "./names";
import { scaleFor } from "../shared/ioArena";

export const LIVE_HZ = 30;
/** How far back a blink may be dated (seconds before the table's now). */
export const MAX_LAG = 0.5;
const EV_MAX = 300;
const W_LOG_MAX = 30_000;

/** A lead in a snapshot: x, y, heading ×100, flags (1 alive, 4 out, 8 shielded, glow << 4), choir size, streak. */
export type LeadRow = [number, number, number, number, number, number];
export type ChoirSnap = {
  k: "s";
  /** The arena's scale when it isn't the whole arena (a party room without bots). */
  z?: number;
  t: number;
  p: LeadRow[];
  /** Wild fireflies changed since this seat's last snapshot, [slot, x, y] (x = 1e9: gone). */
  c?: number[];
  /** On arrival: every wild firefly ([slot, x, y]). */
  w?: number[];
  e?: Ev[];
};
export type ChoirIn = { k: "a"; a: number } | { k: "b"; t: number } | { k: "back" } | { k: "full" } | { k: "look"; c: number };
export type ChoirLive = {
  g: Game;
  n: number;
  names: string[];
  at: number;
  aim: (number | null)[];
  log: number[];
  base: number;
  cur: number[];
  ev: Ev[];
  evBase: number;
  evCur: number[];
  saved: number;
};

const fin = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);

export function liveInit(n: number, rand: () => number, now: number, humans: string[], absent?: boolean[]): ChoirLive {
  n = Math.max(1, Math.min(SEATS, n));
  const bots = Array.from({ length: SEATS }, (_, i) => i >= n);
  // a party room without bots: the seats nobody holds stay empty, in a smaller arena
  const away = absent ? Array.from({ length: SEATS }, (_, i) => i >= n || !!absent[i]) : undefined;
  const g = newGame(Math.floor(rand() * 2 ** 31), bots, away ? { z: scaleFor(away), away } : undefined);
  takeWild(g);
  takeEvents(g);
  const names = botNames(rand, SEATS).map((b, i) => (i < n && humans[i] ? humans[i] : b));
  return { g, n, names, at: now, aim: Array(SEATS).fill(null), log: [], base: 0, cur: Array(SEATS).fill(-1), ev: [], evBase: 0, evCur: Array(SEATS).fill(0), saved: now };
}

export function liveInput(s: ChoirLive, seat: number, d: unknown, now: number) {
  const m = d as Partial<ChoirIn> & Record<string, unknown>;
  if (!m || typeof m !== "object" || seat < 0 || seat >= s.n) return;
  const p = s.g.p[seat];
  if (m.k === "a" && fin(m.a)) s.aim[seat] = Math.max(-10, Math.min(10, m.a as number));
  else if (m.k === "b" && fin(m.t)) {
    // the table's own time right now (it may be a few ms past the last step)
    const tNow = s.g.t + Math.max(0, Math.min(0.1, (now - s.at) / 1000));
    const at = Math.max(tNow - MAX_LAG, Math.min(tNow, m.t as number));
    blink(s.g, p, at);
  } else if (m.k === "back" && p.out) respawn(s.g, p);
  else if (m.k === "full") s.cur[seat] = -1;
  else if (m.k === "look" && fin(m.c)) p.glow = Math.max(0, Math.min(7, Math.floor(m.c as number)));
}

/** A person sat down in `seat` of the running garden (taking Hops' choir, or their own back): it is theirs from now on, and
 *  their page gets every wild firefly with its next snapshot. */
export function liveSeated(s: ChoirLive, seat: number, name?: string) {
  if (seat < 0 || seat >= SEATS) return;
  if (seat >= s.n) s.n = seat + 1;
  takeOver(s.g.p[seat]);
  s.aim[seat] = null;
  s.cur[seat] = -1;
  if (name) s.names[seat] = name;
}

const NO_BLINKS: number[][] = Array.from({ length: SEATS }, () => []);

/** Step to `now`. True now and then (about every 30 s) so the table saves the room. */
export function liveTick(s: ChoirLive, now: number, bots: boolean[], absent?: boolean[]): boolean {
  const g = s.g;
  for (let i = 0; i < SEATS; i++) {
    const bot = i >= s.n || !!bots[i];
    const p = g.p[i];
    if (absent) {
      const gone = i >= s.n || !!absent[i];
      if (gone !== !!p.away) setAway(g, p, gone);
      if (gone) {
        p.bot = true;
        continue;
      }
    }
    if (bot && !p.bot && p.out) respawn(g, p);
    p.bot = bot;
  }
  const steps = Math.min(12, Math.max(0, Math.floor((now - s.at) / (STEP * 1000))));
  s.at += steps * STEP * 1000;
  if (now - s.at > 1000) s.at = now;
  for (let k = 0; k < steps; k++) step(g, s.aim, NO_BLINKS, (i) => !g.p[i].bot);
  const ch = takeWild(g);
  for (let i = 0; i < ch.length; i++) s.log.push(ch[i]);
  if (s.log.length > W_LOG_MAX * 3) {
    const cut = s.log.length - W_LOG_MAX;
    const whole = cut - (cut % 3);
    s.log.splice(0, whole);
    s.base += whole / 3;
  }
  const ev = takeEvents(g);
  if (ev.length) {
    s.ev.push(...ev);
    if (s.ev.length > EV_MAX) {
      const cut = s.ev.length - EV_MAX;
      s.ev.splice(0, cut);
      s.evBase += cut;
    }
  }
  if (now - s.saved > 30_000) {
    s.saved = now;
    return true;
  }
  return false;
}

export const flagsOf = (k: Game["p"][number]) => (k.alive ? 1 : 0) | (k.out ? 4 : 0) | (k.shield > 0 ? 8 : 0) | ((k.glow & 7) << 4) | (k.away ? 128 : 0);

const rowOf = (s: ChoirLive, i: number): LeadRow => {
  const p = s.g.p[i];
  return [Math.round(p.x * 10) / 10, Math.round(p.y * 10) / 10, Math.round(p.ang * 100), flagsOf(p), p.n, Math.min(99, p.streak)];
};

export function liveSnap(s: ChoirLive, seat: number): ChoirSnap {
  const snap: ChoirSnap = { k: "s", t: Math.round(s.g.t * 1000) / 1000, p: s.g.p.map((_, i) => rowOf(s, i)) };
  if (s.g.z && s.g.z < 1) snap.z = s.g.z;
  const end = s.base + s.log.length / 3;
  const evEnd = s.evBase + s.ev.length;
  if (s.cur[seat] < s.base) {
    // arriving: every wild firefly as it is now, and only the events from here on
    s.evCur[seat] = evEnd;
    snap.w = allWild(s.g);
  } else if (s.cur[seat] < end) {
    // the newest state of each slot changed since then
    const last = new Map<number, [number, number]>();
    for (let i = (s.cur[seat] - s.base) * 3; i < s.log.length; i += 3) last.set(s.log[i], [s.log[i + 1], s.log[i + 2]]);
    const c: number[] = [];
    last.forEach(([x, y], k) => c.push(k, x, y));
    snap.c = c;
  }
  s.cur[seat] = end;
  if (s.evCur[seat] < evEnd) snap.e = s.ev.slice(Math.max(0, s.evCur[seat] - s.evBase));
  s.evCur[seat] = evEnd;
  return snap;
}

export const liveView = (s: ChoirLive) => ({ names: s.names, n: s.n });
