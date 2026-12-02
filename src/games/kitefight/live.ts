/**
 * Kite Fight online: one sky of 16 kites (8 squads of two, seats 0+1, 2+3, …) run by the table. Plain TypeScript, shared by
 * the tables Worker and the browser.
 *
 * The table is in charge: it steps the engine 60 times a second (three steps every tick at 20 Hz), Hops flies every seat
 * nobody sits in, and each person only sends where they want to head and whether Pull is held (`{k:"a", a, b}`). Every tick
 * each seat gets the kites (rounded), the spools that changed and the events. Strings aren't sent: a page draws each kite's
 * string from where that kite has been, trimmed to its length (the far end is always the oldest part, so a cut further back
 * shortens it the same way on both). A page that just arrived gets every string and every spool once (`f`, `sp`).
 * A cut person waits on the end card until they press Fly again (`{k:"back"}`); Hops' kites go straight back up.
 */
import { allSpools, newGame, respawn, SEATS, setAway, step, STEP, stringOf, takeEvents, takeOver, takeSpools, type Ev, type Game } from "./engine";
import { botNames } from "./names";
import { scaleFor } from "../shared/ioArena";

export const LIVE_HZ = 30;
const EV_MAX = 200;
const SP_LOG_MAX = 30_000;

/** A kite in a snapshot: x, y, heading ×100, flags (1 alive, 2 pulling, 4 out, 8 shielded; shape << 4, paint << 6; 512 not in
 *  the room: a seat nobody holds in a party room without bots), string length. */
export type KiteRow = [number, number, number, number, number];
export type KiteSnap = {
  k: "s";
  t: number;
  p: KiteRow[];
  /** Spools changed since this seat's last snapshot, [slot, x, y] (x = 1e9: gone). */
  c?: number[];
  /** On arrival: every spool ([slot, x, y]) and every string (flat x, y, oldest first). */
  sp?: number[];
  f?: number[][];
  e?: Ev[];
  /** The sky's scale when it isn't the whole sky (a party room without bots). */
  z?: number;
};
export type KiteIn = { k: "a"; a: number; b?: number } | { k: "back" } | { k: "full" } | { k: "look"; s: number; p: number };
export type KiteLive = {
  g: Game;
  n: number;
  names: string[];
  at: number;
  aim: (number | null)[];
  pull: boolean[];
  /** The spool log as flat [slot, x, y]; `base` = how many entries were dropped from its start. */
  log: number[];
  base: number;
  cur: number[];
  ev: Ev[];
  evBase: number;
  evCur: number[];
  saved: number;
};

const fin = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);

export function liveInit(n: number, rand: () => number, now: number, humans: string[], absent?: boolean[]): KiteLive {
  n = Math.max(1, Math.min(SEATS, n));
  const bots = Array.from({ length: SEATS }, (_, i) => i >= n);
  // a party room without bots: the seats nobody holds stay empty, in a smaller sky
  const away = absent ? Array.from({ length: SEATS }, (_, i) => i >= n || !!absent[i]) : undefined;
  const g = newGame(Math.floor(rand() * 2 ** 31), bots, away ? { z: scaleFor(away), away } : undefined);
  takeSpools(g);
  takeEvents(g);
  const names = botNames(rand, SEATS).map((b, i) => (i < n && humans[i] ? humans[i] : b));
  return {
    g, n, names, at: now, aim: Array(SEATS).fill(null), pull: Array(SEATS).fill(false), log: [], base: 0, cur: Array(SEATS).fill(-1), ev: [],
    evBase: 0, evCur: Array(SEATS).fill(0), saved: now,
  };
}

export function liveInput(s: KiteLive, seat: number, d: unknown) {
  const m = d as Partial<KiteIn> & Record<string, unknown>;
  if (!m || typeof m !== "object" || seat < 0 || seat >= s.n) return;
  const p = s.g.p[seat];
  if (m.k === "a" && fin(m.a)) {
    s.aim[seat] = Math.max(-10, Math.min(10, m.a as number));
    s.pull[seat] = m.b === 1;
  } else if (m.k === "back" && p.out) respawn(s.g, p);
  else if (m.k === "full") s.cur[seat] = -1;
  else if (m.k === "look" && fin(m.s) && fin(m.p)) {
    p.shape = Math.max(0, Math.min(2, Math.floor(m.s as number)));
    p.paint = Math.max(0, Math.min(7, Math.floor(m.p as number)));
  }
}

/** A person sat down in `seat` of the running sky (taking Hops' kite, or their own back): the kite is theirs from now on,
 *  and their page gets every string and spool with its next snapshot. */
export function liveSeated(s: KiteLive, seat: number, name?: string) {
  if (seat < 0 || seat >= SEATS) return;
  if (seat >= s.n) s.n = seat + 1;
  takeOver(s.g.p[seat]);
  s.aim[seat] = null;
  s.pull[seat] = false;
  s.cur[seat] = -1;
  if (name) s.names[seat] = name;
}

/** Step to `now`. True now and then (about every 30 s) so the table saves the room. */
export function liveTick(s: KiteLive, now: number, bots: boolean[], absent?: boolean[]): boolean {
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
  for (let k = 0; k < steps; k++) step(g, s.aim, s.pull, (i) => !g.p[i].bot);
  const ch = takeSpools(g);
  for (let i = 0; i < ch.length; i++) s.log.push(ch[i]);
  if (s.log.length > SP_LOG_MAX * 3) {
    const cut = s.log.length - SP_LOG_MAX;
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

export const flagsOf = (k: Game["p"][number]) =>
  (k.alive ? 1 : 0) | (k.boost ? 2 : 0) | (k.out ? 4 : 0) | (k.shield > 0 ? 8 : 0) | ((k.shape & 3) << 4) | ((k.paint & 7) << 6) | (k.away ? 512 : 0);

const rowOf = (s: KiteLive, i: number): KiteRow => {
  const p = s.g.p[i];
  return [Math.round(p.x * 10) / 10, Math.round(p.y * 10) / 10, Math.round(p.ang * 100), flagsOf(p), Math.round(p.len)];
};

export function liveSnap(s: KiteLive, seat: number): KiteSnap {
  const snap: KiteSnap = { k: "s", t: Math.round(s.g.t * 1000) / 1000, p: s.g.p.map((_, i) => rowOf(s, i)) };
  if (s.g.z && s.g.z < 1) snap.z = s.g.z;
  const end = s.base + s.log.length / 3;
  const evEnd = s.evBase + s.ev.length;
  if (s.cur[seat] < s.base) {
    // arriving: every spool and string as they are now, and only the events from here on
    s.evCur[seat] = evEnd;
    snap.sp = allSpools(s.g);
    snap.f = s.g.p.map((p) => (p.alive ? stringOf(p).map((v) => Math.round(v)) : []));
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

export const liveView = (s: KiteLive) => ({ names: s.names, n: s.n });
