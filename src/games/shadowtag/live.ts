/**
 * Shadow Tag online: one yard of 16 players run by the table. Plain TypeScript, shared by the tables Worker and the browser.
 *
 * The table is in charge: it steps the engine 60 times a second (two steps every tick at 30 Hz), Hops plays every seat nobody
 * sits in, and each person sends only where they want to head (`{k:"a", a}`) and their dashes (`{k:"d"}`). Every tick each seat
 * gets the players (rounded), the motes that changed and the events; a page that just arrived gets every mote once (`m`). The
 * sun is worked out from the table's time (`t`), so it needs no message of its own. A tagged person waits on the end card until
 * they press Play again (`{k:"back"}`); Hops' players come straight back.
 */
import { allMotes, newGame, respawn, SEATS, setAway, step, STEP, TAG_S, takeEvents, takeMotes, takeOver, type Ev, type Game, type Kid } from "./engine";
import { botNames } from "./names";
import { scaleFor } from "../shared/ioArena";

export const LIVE_HZ = 30;
const EV_MAX = 300;
const M_LOG_MAX = 30_000;

/** A player in a snapshot: x, y, heading ×100, flags (1 alive, 2 dashing, 4 out, 8 shielded, look << 4), glow, tag hold (whose
 *  shadow holds them + 1, × 16, plus how far along out of 15; 0 = free). */
export type KidRow = [number, number, number, number, number, number];
export type TagSnap = {
  k: "s";
  /** The arena's scale when it isn't the whole arena (a party room without bots). */
  z?: number;
  t: number;
  p: KidRow[];
  /** Motes changed since this seat's last snapshot, [slot, x, y] (x = 1e9: gone). */
  c?: number[];
  /** On arrival: every mote ([slot, x, y]). */
  m?: number[];
  e?: Ev[];
};
export type TagIn = { k: "a"; a: number } | { k: "d" } | { k: "back" } | { k: "full" } | { k: "look"; c: number };
export type TagLive = {
  g: Game;
  n: number;
  names: string[];
  at: number;
  aim: (number | null)[];
  dashes: boolean[];
  log: number[];
  base: number;
  cur: number[];
  ev: Ev[];
  evBase: number;
  evCur: number[];
  saved: number;
};

const fin = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);

export function liveInit(n: number, rand: () => number, now: number, humans: string[], absent?: boolean[]): TagLive {
  n = Math.max(1, Math.min(SEATS, n));
  const bots = Array.from({ length: SEATS }, (_, i) => i >= n);
  // a party room without bots: the seats nobody holds stay empty, in a smaller arena
  const away = absent ? Array.from({ length: SEATS }, (_, i) => i >= n || !!absent[i]) : undefined;
  const g = newGame(Math.floor(rand() * 2 ** 31), bots, away ? { z: scaleFor(away), away } : undefined);
  takeMotes(g);
  takeEvents(g);
  const names = botNames(rand, SEATS).map((b, i) => (i < n && humans[i] ? humans[i] : b));
  return {
    g, n, names, at: now, aim: Array(SEATS).fill(null), dashes: Array(SEATS).fill(false), log: [], base: 0, cur: Array(SEATS).fill(-1), ev: [], evBase: 0,
    evCur: Array(SEATS).fill(0), saved: now,
  };
}

export function liveInput(s: TagLive, seat: number, d: unknown) {
  const m = d as Partial<TagIn> & Record<string, unknown>;
  if (!m || typeof m !== "object" || seat < 0 || seat >= s.n) return;
  const p = s.g.p[seat];
  if (m.k === "a" && fin(m.a)) s.aim[seat] = Math.max(-10, Math.min(10, m.a as number));
  else if (m.k === "d") s.dashes[seat] = true;
  else if (m.k === "back" && p.out) respawn(s.g, p);
  else if (m.k === "full") s.cur[seat] = -1;
  else if (m.k === "look" && fin(m.c)) p.look = Math.max(0, Math.min(7, Math.floor(m.c as number)));
}

/** A person sat down in `seat` of the running yard (taking Hops' player, or their own back): it is theirs from now on, and their
 *  page gets every mote with its next snapshot. */
export function liveSeated(s: TagLive, seat: number, name?: string) {
  if (seat < 0 || seat >= SEATS) return;
  if (seat >= s.n) s.n = seat + 1;
  takeOver(s.g.p[seat]);
  s.aim[seat] = null;
  s.cur[seat] = -1;
  if (name) s.names[seat] = name;
}

/** Step to `now`. True now and then (about every 30 s) so the table saves the room. */
export function liveTick(s: TagLive, now: number, bots: boolean[], absent?: boolean[]): boolean {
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
  for (let k = 0; k < steps; k++) {
    step(g, s.aim, s.dashes, (i) => !g.p[i].bot);
    if (k === 0) s.dashes.fill(false);
  }
  const ch = takeMotes(g);
  for (let i = 0; i < ch.length; i++) s.log.push(ch[i]);
  if (s.log.length > M_LOG_MAX * 3) {
    const cut = s.log.length - M_LOG_MAX;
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

export const flagsOf = (k: Kid) => (k.alive ? 1 : 0) | (k.dash > 0 ? 2 : 0) | (k.out ? 4 : 0) | (k.shield > 0 ? 8 : 0) | ((k.look & 7) << 4) | (k.away ? 128 : 0);
export const holdOf = (k: Kid) => (k.under >= 0 ? (k.under + 1) * 16 + Math.min(15, Math.round((k.held / TAG_S) * 15)) : 0);

const rowOf = (s: TagLive, i: number): KidRow => {
  const p = s.g.p[i];
  return [Math.round(p.x * 10) / 10, Math.round(p.y * 10) / 10, Math.round(p.ang * 100), flagsOf(p), Math.round(p.glow * 10) / 10, holdOf(p)];
};

export function liveSnap(s: TagLive, seat: number): TagSnap {
  const snap: TagSnap = { k: "s", t: Math.round(s.g.t * 1000) / 1000, p: s.g.p.map((_, i) => rowOf(s, i)) };
  if (s.g.z && s.g.z < 1) snap.z = s.g.z;
  const end = s.base + s.log.length / 3;
  const evEnd = s.evBase + s.ev.length;
  if (s.cur[seat] < s.base) {
    // arriving: every mote as it is now, and only the events from here on
    s.evCur[seat] = evEnd;
    snap.m = allMotes(s.g);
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

export const liveView = (s: TagLive) => ({ names: s.names, n: s.n });

