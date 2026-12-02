/**
 * Domino Rush online: one floor of 16 runners run by the table. Plain TypeScript, shared by the tables Worker and the browser.
 *
 * The table is in charge: it steps the engine 60 times a second (two steps every tick at 30 Hz), Hops runs every seat nobody sits
 * in, and each person sends only where they want to head (`{k:"a", a}`) and their topples (`{k:"t"}`). Every tick each seat gets the
 * runners (rounded), the domino changes since its last snapshot ([slot, code, x, y]: stood, started falling, cleared; engine.ts),
 * the packs that changed and the events; a page that just arrived gets every domino and pack once. A knocked-over person waits on
 * the end card until they press Play again (`{k:"back"}`); Hops' runners come straight back.
 */
import { allDominoes, allPacks, newGame, respawn, SEATS, setAway, step, STEP, takeDominoes, takeEvents, takeOver, takePacks, type Ev, type Game, type Runner } from "./engine";
import { botNames } from "./names";
import { scaleFor } from "../shared/ioArena";

export const LIVE_HZ = 30;
const EV_MAX = 300;
const LOG_MAX = 40_000;

/** A runner in a snapshot: x, y, heading ×100, flags (1 alive, 2 a wave you didn't start is in your line, 4 out, 8 shield,
 *  shirt << 4), points, dominoes in hand, standing in line. */
export type RunRow = [number, number, number, number, number, number, number];
export type RushSnap = {
  k: "s";
  /** The arena's scale when it isn't the whole arena (a party room without bots). */
  z?: number;
  t: number;
  p: RunRow[];
  /** Domino changes since this seat's last snapshot, [slot, code, x, y]; on arrival every domino (`full`). */
  d?: number[];
  full?: 1;
  /** Packs changed, [slot, x, y] (x = 1e9: gone); on arrival every pack (`pk`). */
  c?: number[];
  pk?: number[];
  e?: Ev[];
};
export type RushIn = { k: "a"; a: number } | { k: "t" } | { k: "back" } | { k: "full" } | { k: "look"; c: number };
export type RushLive = {
  g: Game;
  n: number;
  names: string[];
  at: number;
  aim: (number | null)[];
  topples: boolean[];
  dlog: number[];
  dBase: number;
  dCur: number[];
  plog: number[];
  pBase: number;
  pCur: number[];
  ev: Ev[];
  evBase: number;
  evCur: number[];
  saved: number;
};

const fin = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);

export function liveInit(n: number, rand: () => number, now: number, humans: string[], absent?: boolean[]): RushLive {
  n = Math.max(1, Math.min(SEATS, n));
  const bots = Array.from({ length: SEATS }, (_, i) => i >= n);
  // a party room without bots: the seats nobody holds stay empty, in a smaller arena
  const away = absent ? Array.from({ length: SEATS }, (_, i) => i >= n || !!absent[i]) : undefined;
  const g = newGame(Math.floor(rand() * 2 ** 31), bots, away ? { z: scaleFor(away), away } : undefined);
  // the floor was warmed up with Hops in every seat: the people's runners start fresh (no points, a new hand)
  for (let i = 0; i < n; i++) {
    g.p[i].bot = true;
    takeOver(g.p[i]);
  }
  takePacks(g);
  takeDominoes(g);
  takeEvents(g);
  const names = botNames(rand, SEATS).map((b, i) => (i < n && humans[i] ? humans[i] : b));
  return {
    g, n, names, at: now, aim: Array(SEATS).fill(null), topples: Array(SEATS).fill(false), dlog: [], dBase: 0, dCur: Array(SEATS).fill(-1), plog: [], pBase: 0,
    pCur: Array(SEATS).fill(-1), ev: [], evBase: 0, evCur: Array(SEATS).fill(0), saved: now,
  };
}

export function liveInput(s: RushLive, seat: number, d: unknown) {
  const m = d as Partial<RushIn> & Record<string, unknown>;
  if (!m || typeof m !== "object" || seat < 0 || seat >= s.n) return;
  const p = s.g.p[seat];
  if (m.k === "a" && fin(m.a)) s.aim[seat] = Math.max(-10, Math.min(10, m.a as number));
  else if (m.k === "t") s.topples[seat] = true;
  else if (m.k === "back" && p.out) respawn(s.g, p);
  else if (m.k === "full") s.dCur[seat] = s.pCur[seat] = -1;
  else if (m.k === "look" && fin(m.c)) p.look = Math.max(0, Math.min(7, Math.floor(m.c as number)));
}

/** A person sat down in `seat` of the running floor (taking Hops' runner, or their own back): it is theirs from now on, and their
 *  page gets every domino and pack with its next snapshot. */
export function liveSeated(s: RushLive, seat: number, name?: string) {
  if (seat < 0 || seat >= SEATS) return;
  if (seat >= s.n) s.n = seat + 1;
  takeOver(s.g.p[seat]);
  s.aim[seat] = null;
  s.dCur[seat] = s.pCur[seat] = -1;
  if (name) s.names[seat] = name;
}

function trim(log: number[], base: number, width: number) {
  if (log.length <= LOG_MAX * width) return base;
  const cut = log.length - Math.floor(LOG_MAX / 2) * width;
  const whole = cut - (cut % width);
  log.splice(0, whole);
  return base + whole / width;
}

/** Step to `now`. True now and then (about every 30 s) so the table saves the room. */
export function liveTick(s: RushLive, now: number, bots: boolean[], absent?: boolean[]): boolean {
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
    step(g, s.aim, s.topples, (i) => !g.p[i].bot);
    if (k === 0) s.topples.fill(false);
  }
  const dl = takeDominoes(g);
  for (let i = 0; i < dl.length; i++) s.dlog.push(dl[i]);
  s.dBase = trim(s.dlog, s.dBase, 4);
  const pl = takePacks(g);
  for (let i = 0; i < pl.length; i++) s.plog.push(pl[i]);
  s.pBase = trim(s.plog, s.pBase, 3);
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

export const flagsOf = (k: Runner) => (k.alive ? 1 : 0) | (k.danger ? 2 : 0) | (k.out ? 4 : 0) | (k.shield > 0 ? 8 : 0) | ((k.look & 7) << 4) | (k.away ? 128 : 0);

export function liveSnap(s: RushLive, seat: number): RushSnap {
  const g = s.g;
  const snap: RushSnap = {
    k: "s",
    t: Math.round(g.t * 1000) / 1000,
    p: g.p.map((p) => [Math.round(p.x), Math.round(p.y), Math.round(p.ang * 100), flagsOf(p), p.pts, p.hand, p.line]),
  };
  if (g.z && g.z < 1) snap.z = g.z;
  const dEnd = s.dBase + s.dlog.length / 4;
  if (s.dCur[seat] < s.dBase) {
    snap.d = allDominoes(g);
    snap.full = 1;
  } else if (s.dCur[seat] < dEnd) snap.d = s.dlog.slice((s.dCur[seat] - s.dBase) * 4);
  s.dCur[seat] = dEnd;
  const pEnd = s.pBase + s.plog.length / 3;
  if (s.pCur[seat] < s.pBase) snap.pk = allPacks(g);
  else if (s.pCur[seat] < pEnd) {
    const last = new Map<number, [number, number]>();
    for (let i = (s.pCur[seat] - s.pBase) * 3; i < s.plog.length; i += 3) last.set(s.plog[i], [s.plog[i + 1], s.plog[i + 2]]);
    const c: number[] = [];
    last.forEach(([x, y], k) => c.push(k, x, y));
    snap.c = c;
  }
  s.pCur[seat] = pEnd;
  const evEnd = s.evBase + s.ev.length;
  if (s.evCur[seat] < s.evBase || snap.full) s.evCur[seat] = evEnd;
  if (s.evCur[seat] < evEnd) snap.e = s.ev.slice(s.evCur[seat] - s.evBase);
  s.evCur[seat] = evEnd;
  return snap;
}

export const liveView = (s: RushLive) => ({ names: s.names, n: s.n });
