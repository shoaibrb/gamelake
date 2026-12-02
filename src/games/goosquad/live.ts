/**
 * Goo Squad online: one room of 16 blobs (8 squads of two, seats 0+1, 2+3, …) run by the table. Plain TypeScript, shared by
 * the tables Worker and the browser.
 *
 * The table is in charge: it steps the engine 60 times a second (two steps every tick at 30 Hz), Hops steers every seat
 * nobody sits in, and each person only sends where they want their blob to head (`{k:"a", a}`, a few times a second).
 * Every tick each seat gets the blobs (rounded) and what changed on the mat since its last snapshot: owner runs and the
 * events. A browser that just arrived (or lost its place) gets the whole mat once, run-length coded, with every trail.
 * A splatted person waits on the splat card until they press Play again (`{k:"back"}`); Hops' blobs come straight back.
 * The room never ends: people come and go, Hops takes a leaver's blob.
 */
import { newGame, respawn, SEATS, setAway, shares, step, STEP, takeChanges, takeEvents, takeOver, type Ev, type Game } from "./engine";
import { scaleFor } from "../shared/ioArena";
import { botNames } from "./names";

/** 30 a second (was 20, 23 Nov 2026): what you do reaches the room ~8 ms sooner on average and others move more smoothly. */
export const LIVE_HZ = 30;
const LOG_MAX = 90_000;
const EV_MAX = 200;

/** A blob in a snapshot: x, y (px), heading ×100, flags (1 alive, 2 trailing, 4 out, 8 no revive, 16 shielded, 32 out of
 *  the round, 64 not in the room: a seat nobody holds in a party room without bots), ghost ×10. */
export type BlobRow = [number, number, number, number, number];
export type GooSnap = {
  k: "s";
  /** The room's clock (seconds), for the browser's interpolation. */
  t: number;
  p: BlobRow[];
  /** Owner changes since this seat's last snapshot as [first cell, count, owner] runs, or the whole mat in `f`. */
  c?: number[];
  f?: number[];
  /** With `f`: every blob's trail cells. */
  tr?: number[][];
  e?: Ev[];
  /** While the round is in its endgame or won: [1, winning squad or -1]. */
  rd?: [number, number];
  /** The mat's scale when it isn't the whole mat (a party room without bots). */
  z?: number;
};
export type GooIn = { k: "a"; a: number } | { k: "back" } | { k: "full" };
export type GooLive = {
  g: Game;
  n: number;
  names: string[];
  at: number;
  aim: (number | null)[];
  /** The owner log as flat [cell, owner] pairs; `base` = how many pairs were dropped from its start. */
  log: number[];
  base: number;
  cur: number[];
  ev: Ev[];
  evBase: number;
  evCur: number[];
  saved: number;
};

const fin = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);

export function liveInit(n: number, rand: () => number, now: number, humans: string[], absent?: boolean[]): GooLive {
  n = Math.max(1, Math.min(SEATS, n));
  const bots = Array.from({ length: SEATS }, (_, i) => i >= n);
  // a party room without bots: the seats nobody holds (and every seat past the table's) stay empty, on a smaller mat
  const away = absent ? Array.from({ length: SEATS }, (_, i) => i >= n || !!absent[i]) : undefined;
  const g = newGame(Math.floor(rand() * 2 ** 31), bots, away ? { z: scaleFor(away), away } : undefined);
  takeChanges(g);
  takeEvents(g);
  const names = botNames(rand, SEATS).map((b, i) => (i < n && humans[i] ? humans[i] : b));
  return { g, n, names, at: now, aim: Array(SEATS).fill(null), log: [], base: 0, cur: Array(SEATS).fill(-1), ev: [], evBase: 0, evCur: Array(SEATS).fill(0), saved: now };
}

export function liveInput(s: GooLive, seat: number, d: unknown) {
  const m = d as Partial<GooIn> & Record<string, unknown>;
  if (!m || typeof m !== "object" || seat < 0 || seat >= s.n) return;
  const p = s.g.p[seat];
  if (m.k === "a" && fin(m.a)) s.aim[seat] = Math.max(-10, Math.min(10, m.a as number));
  else if (m.k === "back" && p.out) respawn(s.g, p);
  else if (m.k === "full") s.cur[seat] = -1;
}

/** A person sat down in `seat` of the running room (taking Hops' blob, or their own back): the blob is theirs from now on,
 *  and their page gets the whole mat with its next snapshot. */
export function liveSeated(s: GooLive, seat: number, name?: string) {
  if (seat < 0 || seat >= SEATS) return;
  if (seat >= s.n) s.n = seat + 1;
  takeOver(s.g, s.g.p[seat]);
  s.aim[seat] = null;
  s.cur[seat] = -1;
  if (name) s.names[seat] = name;
}

/** Step to `now`. True now and then (about every 30 s) so the table saves the room. */
export function liveTick(s: GooLive, now: number, bots: boolean[], absent?: boolean[]): boolean {
  const g = s.g;
  for (let i = 0; i < SEATS; i++) {
    const bot = i >= s.n || !!bots[i];
    const p = g.p[i];
    // a party room without bots: a seat empties when its person leaves, and fills again when someone sits in it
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
  for (let k = 0; k < steps; k++) step(g, s.aim, (i) => !g.p[i].bot);
  const ch = takeChanges(g);
  for (let i = 0; i < ch.length; i += 3) s.log.push(ch[i], ch[i + 1]);
  if (s.log.length > LOG_MAX * 2) {
    const cut = s.log.length - LOG_MAX;
    s.log.splice(0, cut - (cut % 2));
    s.base += (cut - (cut % 2)) / 2;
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

const rowOf = (s: GooLive, i: number): BlobRow => {
  const p = s.g.p[i];
  const fl = (p.alive ? 1 : 0) | (p.tr.length ? 2 : 0) | (p.out ? 4 : 0) | (p.norev ? 8 : 0) | (p.shield > 0 ? 16 : 0) | (p.elim ? 32 : 0) | (p.away ? 64 : 0);
  return [Math.round(p.x * 10) / 10, Math.round(p.y * 10) / 10, Math.round(p.ang * 100), fl, Math.max(0, Math.round(p.ghost * 10))];
};

/** The whole mat as [owner, run length] pairs. */
export function rle(owner: Int8Array): number[] {
  const out: number[] = [];
  let v = owner[0];
  let n = 0;
  for (let k = 0; k < owner.length; k++) {
    if (owner[k] === v) n++;
    else {
      out.push(v, n);
      v = owner[k];
      n = 1;
    }
  }
  out.push(v, n);
  return out;
}

export function liveSnap(s: GooLive, seat: number): GooSnap {
  const snap: GooSnap = { k: "s", t: Math.round(s.g.t * 1000) / 1000, p: s.g.p.map((_, i) => rowOf(s, i)) };
  if (s.g.end || (s.g.win ?? -1) >= 0) snap.rd = [1, s.g.win ?? -1];
  if (s.g.z && s.g.z < 1) snap.z = s.g.z;
  const end = s.base + s.log.length / 2;
  const evEnd = s.evBase + s.ev.length;
  if (s.cur[seat] < s.base) {
    // arriving: the mat as it is now, and only the events from here on
    s.evCur[seat] = evEnd;
    snap.f = rle(s.g.owner);
    snap.tr = s.g.p.map((p) => p.tr);
  } else if (s.cur[seat] < end) {
    // the newest owner of each cell changed since then, as runs of neighbouring cells with one owner
    const last = new Map<number, number>();
    for (let i = (s.cur[seat] - s.base) * 2; i < s.log.length; i += 2) last.set(s.log[i], s.log[i + 1]);
    const cells = [...last.keys()].sort((a, b) => a - b);
    const c: number[] = [];
    for (const k of cells) {
      const o = last.get(k)!;
      const r = c.length - 3;
      if (r >= 0 && c[r] + c[r + 1] === k && c[r + 2] === o) c[r + 1]++;
      else c.push(k, 1, o);
    }
    snap.c = c;
  }
  s.cur[seat] = end;
  if (s.evCur[seat] < evEnd) snap.e = s.ev.slice(Math.max(0, s.evCur[seat] - s.evBase));
  s.evCur[seat] = evEnd;
  return snap;
}

export const liveView = (s: GooLive) => ({ names: s.names, n: s.n, sh: shares(s.g).map((v) => Math.round(v * 10) / 10) });
