/**
 * Heartstring online: two people, each on their own device, each steering their own lantern. Plain TypeScript
 * (runs in the tables Worker and the browser).
 *
 * Each browser runs the whole level (both lanterns, the string, plates and gates) with its own lantern under its
 * own control and no delay, and reports that lantern 15 times a second: where it is, how it moves, what it is
 * pressing (so the other browser can play the same move, pull included), the stars it picked up, how many times
 * it hit spikes and whether it stands in the door. The other browser plays the partner from those reports
 * (moved on by their speed, eased into place). Each browser only judges its own lantern: when either one hits
 * the spikes, both go back to the start. The table keeps the level, joins the stars, and calls the level done
 * when both report standing in the door. After a level either player can open the next one (or replay):
 * the table moves the whole pair on (`gen` counts levels played at this table). Nobody wins; the round goes on
 * until someone leaves.
 */
export const LIVE_HZ = 15;
export const LEVEL_COUNT = 48;

/** A lantern as reported: position, speed, ground, facing, input bits (1 left, 2 right, 4 jump, 8 pull), and the hook it
 * hangs from (World 4): 0 none, else 1 + (tile y × level width + tile x) × 2 + 1 once Pull was let go of (it reels then). */
export type Pose = { x: number; y: number; vx: number; vy: number; g: 0 | 1; f: 1 | -1; i: number; h?: number };
export type HsIn = ({ k: "p"; o: number; s: number; d: 0 | 1; gen: number } & Pose) | { k: "go"; lv: number; gen: number };
export type HsSnap = { k: "s"; lv: number; gen: number; p: (Pose | null)[]; o: number[]; s: number; done: boolean; t: number };

export type HsLive = {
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

export function liveInit(now: number, level = 0): HsLive {
  return { lv: Math.max(0, Math.min(LEVEL_COUNT - 1, level)), gen: 1, p: [null, null], o: [0, 0], s: 0, door: [false, false], done: false, t0: now, t: 0 };
}

/** Level option "1".."48" → index. */
export const levelOf = (v: unknown) => {
  const n = Number(v);
  return Number.isInteger(n) && n >= 1 && n <= LEVEL_COUNT ? n - 1 : 0;
};

export function liveInput(m: HsLive, seat: number, d: unknown, now: number) {
  const msg = d as Partial<HsIn> & Record<string, unknown>;
  if (!msg || typeof msg !== "object" || (seat !== 0 && seat !== 1)) return;
  if (msg.k === "go") {
    // a new level (or the same one again): only between levels, once per level played
    if (!m.done || msg.gen !== m.gen || !fin(msg.lv)) return;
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
  const x = Math.max(-2, Math.min(32, msg.x as number));
  const y = Math.max(-6, Math.min(22, msg.y as number));
  m.p[seat] = {
    x,
    y,
    vx: Math.max(-30, Math.min(30, msg.vx as number)),
    vy: Math.max(-30, Math.min(30, msg.vy as number)),
    g: msg.g === 1 ? 1 : 0,
    f: msg.f === -1 ? -1 : 1,
    i: fin(msg.i) ? (msg.i as number) & 15 : 0,
    h: fin(msg.h) ? Math.max(0, Math.min(2 * 30 * 16 + 1, Math.floor(msg.h as number))) : 0,
  };
  // spike counts only go up; stars are joined
  m.o[seat] = Math.max(m.o[seat], Math.min(9999, Math.floor(msg.o as number)));
  m.s |= Math.floor(msg.s as number) & 0xff;
  m.door[seat] = msg.d === 1;
  if (m.door[0] && m.door[1]) {
    m.done = true;
    m.t = Math.round((now - m.t0) / 100) / 10;
  }
}

export function liveSnap(m: HsLive): HsSnap {
  return { k: "s", lv: m.lv, gen: m.gen, p: m.p, o: m.o, s: m.s, done: m.done, t: m.t };
}

export const liveView = (m: HsLive) => ({ lv: m.lv, gen: m.gen, done: m.done });

/** Input bits of a reported pose → the engine's input. */
export const bitsToInput = (i: number) => ({ left: !!(i & 1), right: !!(i & 2), jump: !!(i & 4), pull: !!(i & 8) });
export const inputToBits = (inp: { left: boolean; right: boolean; jump: boolean; pull: boolean }) => (inp.left ? 1 : 0) | (inp.right ? 2 : 0) | (inp.jump ? 4 : 0) | (inp.pull ? 8 : 0);

/** A lantern's hook as reported (`Pose.h`), and back. */
export const hookCode = (hang: [number, number] | undefined, arm: boolean | undefined, w: number) => (hang ? 1 + (hang[1] * w + hang[0]) * 2 + (arm ? 1 : 0) : 0);
export function hookOf(h: number | undefined, w: number): { at: [number, number]; arm: boolean } | null {
  if (!h) return null;
  const n = Math.floor((h - 1) / 2);
  return { at: [n % w, Math.floor(n / w)], arm: (h - 1) % 2 === 1 };
}
