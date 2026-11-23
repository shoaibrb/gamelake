/**
 * Cinder Cove online: two people, each on their own device, each steering their own friend (Wick or Drip). Plain TypeScript
 * (runs in the tables Worker and the browser), built like Heartstring's.
 *
 * Each browser runs the whole level (both friends, plates, gates, bridges and steam) with its own friend under its own control
 * and no delay, and reports that friend 15 times a second: where it is, how it moves, what it presses (so the other browser can
 * play the same move: Wick standing on a vent makes steam there too), the gems it picked up, how many times it fell and whether
 * it stands in its door. The other browser plays the partner from those reports. Each browser only judges its own friend: when
 * either one falls, both go back to the start. The table keeps the level, joins the gems, and calls the level done when both
 * report standing in their doors. Either player can open a level at any time (the level list, Next, Again): the table moves
 * the pair (`gen` counts levels opened at this table). Nobody wins; the round goes on until someone leaves.
 */
export const LIVE_HZ = 15;
export const LEVEL_COUNT = 10;

/** A friend as reported: position, speed, ground, facing, input bits (1 left, 2 right, 4 jump). */
export type Pose = { x: number; y: number; vx: number; vy: number; g: 0 | 1; f: 1 | -1; i: number };
export type CcIn = ({ k: "p"; o: number; s: number; d: 0 | 1; gen: number } & Pose) | { k: "go"; lv: number; gen: number };
export type CcSnap = { k: "s"; lv: number; gen: number; p: (Pose | null)[]; o: number[]; s: number; done: boolean; t: number };

export type CcLive = {
  lv: number;
  gen: number;
  p: (Pose | null)[];
  o: number[];
  s: number;
  door: boolean[];
  done: boolean;
  /** When this level started (ms), and its finish time in seconds. */
  t0: number;
  t: number;
};

const fin = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);

export function liveInit(now: number): CcLive {
  return { lv: 0, gen: 1, p: [null, null], o: [0, 0], s: 0, door: [false, false], done: false, t0: now, t: 0 };
}

export function liveInput(m: CcLive, seat: number, d: unknown, now: number) {
  const msg = d as Partial<CcIn> & Record<string, unknown>;
  if (!msg || typeof msg !== "object" || (seat !== 0 && seat !== 1)) return;
  if (msg.k === "go") {
    // open a level (the next one, the same again, or one picked from the list): once per level opened
    if (msg.gen !== m.gen || !fin(msg.lv)) return;
    m.lv = Math.max(0, Math.min(LEVEL_COUNT - 1, Math.floor(msg.lv)));
    m.gen++;
    m.p = [null, null];
    m.o = [0, 0];
    m.s = 0;
    m.door = [false, false];
    m.done = false;
    m.t0 = now;
    m.t = 0;
    return;
  }
  if (msg.k !== "p" || msg.gen !== m.gen || m.done) return;
  if (![msg.x, msg.y, msg.vx, msg.vy, msg.o, msg.s].every(fin)) return;
  // a level is 30 × 16 tiles; a little room past its edges for a fall
  m.p[seat] = {
    x: Math.max(-2, Math.min(32, msg.x as number)),
    y: Math.max(-6, Math.min(22, msg.y as number)),
    vx: Math.max(-30, Math.min(30, msg.vx as number)),
    vy: Math.max(-30, Math.min(30, msg.vy as number)),
    g: msg.g === 1 ? 1 : 0,
    f: msg.f === -1 ? -1 : 1,
    i: fin(msg.i) ? (msg.i as number) & 7 : 0,
  };
  // fall counts only go up; gems are joined
  m.o[seat] = Math.max(m.o[seat], Math.min(9999, Math.floor(msg.o as number)));
  m.s |= Math.floor(msg.s as number) & 0xffff;
  m.door[seat] = msg.d === 1;
  if (m.door[0] && m.door[1]) {
    m.done = true;
    m.t = Math.round((now - m.t0) / 100) / 10;
  }
}

export function liveSnap(m: CcLive): CcSnap {
  return { k: "s", lv: m.lv, gen: m.gen, p: m.p, o: m.o, s: m.s, done: m.done, t: m.t };
}

export const liveView = (m: CcLive) => ({ lv: m.lv, gen: m.gen, done: m.done });

/** Input bits of a reported pose → the engine's input. */
export const bitsToInput = (i: number) => ({ left: !!(i & 1), right: !!(i & 2), jump: !!(i & 4) });
export const inputToBits = (inp: { left: boolean; right: boolean; jump: boolean }) => (inp.left ? 1 : 0) | (inp.right ? 2 : 0) | (inp.jump ? 4 : 0);
