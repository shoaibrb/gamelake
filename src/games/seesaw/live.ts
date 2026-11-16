/**
 * Seesaw online: two people, each on their own device, each steering their own friend. Plain TypeScript (runs in
 * the tables Worker and the browser).
 *
 * Each browser runs the whole level (both friends, every plank) with its own friend under its own control and no
 * delay, and reports that friend 15 times a second: where it is, how it moves, what it is pressing (so the other
 * browser plays the same jumps and slams, and the planks swing the same way), the treats it picked up and how
 * many times it fell. The other browser plays the partner from those reports (moved on by their speed, eased into
 * place). The table keeps the level, joins the treats and calls the level done when every treat is in. Either
 * player can start the next level, replay or restart: the table moves the pair on (`gen` counts levels started).
 * Nobody wins; the round goes on until someone leaves.
 */
export const LIVE_HZ = 15;
export const LEVEL_COUNT = 36;

/** A friend as reported: position, speed, standing, facing, input bits (1 left, 2 right, 4 jump, 8 down), and the plank
 *  they ride (pl, −1 for none, at offset ps) with their plank landings so far (ln) and the last one's speed (lv): the
 *  partner's device replays each landing on its own plank, so the throw it causes happens there too. */
export type Pose = { x: number; y: number; vx: number; vy: number; g: 0 | 1; f: 1 | -1; i: number; pl: number; ps: number; ln: number; lv: number };
export type SsIn = ({ k: "p"; o: number; s: number; n: number; gen: number } & Pose) | { k: "go"; lv: number; gen: number };
export type SsSnap = { k: "s"; lv: number; gen: number; p: (Pose | null)[]; o: number[]; s: number; done: boolean; t: number };

export type SsLive = {
  lv: number;
  gen: number;
  p: (Pose | null)[];
  o: number[];
  s: number;
  n: number;
  done: boolean;
  t0: number;
  t: number;
};

const fin = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);

export function liveInit(now: number, level = 0): SsLive {
  return { lv: Math.max(0, Math.min(LEVEL_COUNT - 1, level)), gen: 1, p: [null, null], o: [0, 0], s: 0, n: 0, done: false, t0: now, t: 0 };
}

/** World option "1".."3" → the first level of that world. */
export const worldStart = (v: unknown) => {
  const n = Number(v);
  return Number.isInteger(n) && n >= 1 && n <= 3 ? (n - 1) * 12 : 0;
};

export function liveInput(m: SsLive, seat: number, d: unknown, now: number) {
  const msg = d as Partial<SsIn> & Record<string, unknown>;
  if (!msg || typeof msg !== "object" || (seat !== 0 && seat !== 1)) return;
  if (msg.k === "go") {
    // next level, replay or restart: once per level started
    if (msg.gen !== m.gen || !fin(msg.lv)) return;
    m.lv = Math.max(0, Math.min(LEVEL_COUNT - 1, Math.floor(msg.lv)));
    m.gen++;
    m.p = [null, null];
    m.o = [0, 0];
    m.s = 0;
    m.n = 0;
    m.done = false;
    m.t0 = now;
    m.t = 0;
    return;
  }
  if (msg.k !== "p" || msg.gen !== m.gen || m.done) return;
  if (![msg.x, msg.y, msg.vx, msg.vy, msg.o, msg.s, msg.n].every(fin)) return;
  // a level is 24 × 13.5 units; a little room past its edges for a fall
  m.p[seat] = {
    x: Math.max(-2, Math.min(26, msg.x as number)),
    y: Math.max(-6, Math.min(20, msg.y as number)),
    vx: Math.max(-30, Math.min(30, msg.vx as number)),
    vy: Math.max(-30, Math.min(30, msg.vy as number)),
    g: msg.g === 1 ? 1 : 0,
    f: msg.f === -1 ? -1 : 1,
    i: fin(msg.i) ? (msg.i as number) & 15 : 0,
    pl: fin(msg.pl) ? Math.max(-1, Math.min(7, Math.floor(msg.pl as number))) : -1,
    ps: fin(msg.ps) ? Math.max(-8, Math.min(8, msg.ps as number)) : 0,
    ln: fin(msg.ln) ? Math.max(0, Math.min(1e6, Math.floor(msg.ln as number))) : 0,
    lv: fin(msg.lv) ? Math.max(0, Math.min(40, msg.lv as number)) : 0,
  };
  m.o[seat] = Math.max(m.o[seat], Math.min(9999, Math.floor(msg.o as number)));
  m.n = Math.max(m.n, Math.min(16, Math.floor(msg.n as number)));
  m.s |= Math.floor(msg.s as number) & 0xffff;
  if (m.n > 0 && m.s === (1 << m.n) - 1) {
    m.done = true;
    m.t = Math.round((now - m.t0) / 100) / 10;
  }
}

export function liveSnap(m: SsLive): SsSnap {
  return { k: "s", lv: m.lv, gen: m.gen, p: m.p, o: m.o, s: m.s, done: m.done, t: m.t };
}

export const liveView = (m: SsLive) => ({ lv: m.lv, gen: m.gen, done: m.done });

/** The report for one friend (positions rounded to keep messages small). */
export function poseOf(b: { x: number; y: number; vx: number; vy: number; face: 1 | -1; on: { k: string; i: number; s?: number } | null; ln: number; lv: number }, bits: number): Pose {
  const pk = b.on?.k === "plank";
  return { x: +b.x.toFixed(3), y: +b.y.toFixed(3), vx: +b.vx.toFixed(2), vy: +b.vy.toFixed(2), g: b.on ? 1 : 0, f: b.face, i: bits, pl: pk ? b.on!.i : -1, ps: pk ? +(b.on!.s ?? 0).toFixed(3) : 0, ln: b.ln, lv: +b.lv.toFixed(2) };
}

export const bitsToInput = (i: number) => ({ left: !!(i & 1), right: !!(i & 2), jump: !!(i & 4), down: !!(i & 8) });
export const inputToBits = (inp: { left: boolean; right: boolean; jump: boolean; down: boolean }) => (inp.left ? 1 : 0) | (inp.right ? 2 : 0) | (inp.jump ? 4 : 0) | (inp.down ? 8 : 0);
