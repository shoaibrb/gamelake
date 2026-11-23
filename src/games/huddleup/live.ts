/**
 * Huddle Up online: 2–8 people, each on their own device, each steering their own friend. Plain TypeScript (runs in the
 * tables Worker and the browser).
 *
 * Each browser runs the whole level with its own friend under its own control and no delay, and reports that friend 15
 * times a second (where it is, how it moves, what it presses, how many times it fell, whether it went through the door).
 * The others are played from those reports. The table keeps its own copy of the level (the same engine, `table` mode: the
 * friends are placed where their reports say, never moved) and owns everything the friends share: the crates (pushed by
 * whoever the reports show pushing), the plates, who holds the key and the door. Browsers push the crates themselves too, so
 * a push feels instant, and ease them onto the table's copy. A level is done when the door is open and everyone still at
 * the table is through it. Anyone can open another level at any time (the strip under the game, Next, Again): `gen`
 * counts the levels opened at this table. Nobody wins; the round goes on until people leave.
 */
import { MAX_PLAYERS, NO_INPUT, newGame, parse, step, STEP, type Game, type Input } from "./engine";
import { LEVELS } from "./levels";

export const LIVE_HZ = 15;
export const LEVEL_COUNT = LEVELS.length;

/** A friend as reported: position, speed, ground, facing, input bits (1 left, 2 right, 4 jump). */
export type Pose = { x: number; y: number; vx: number; vy: number; g: 0 | 1; f: 1 | -1; i: number };
export type HuIn = ({ k: "p"; o: number; d: 0 | 1; gen: number } & Pose) | { k: "go"; lv: number; gen: number };
export type HuSnap = {
  k: "s";
  lv: number;
  gen: number;
  n: number;
  p: (Pose | null)[];
  o: number[];
  /** Crates as [x, y], rounded. */
  c: [number, number][];
  holder: number;
  open: boolean;
  /** Seats through the door, and seats whose people have left (bit masks). */
  ins: number;
  gone: number;
  crew: number;
  done: boolean;
  t: number;
};

export type HuLive = {
  lv: number;
  gen: number;
  n: number;
  g: Game;
  p: (Pose | null)[];
  o: number[];
  gone: number;
  /** When this level started (ms), and its finish time in seconds. */
  t0: number;
  t: number;
  /** Table time already stepped (ms). */
  at: number;
};

const fin = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);
const levelGame = (lv: number, n: number) => {
  const g = newGame(parse(LEVELS[lv]), n);
  g.table = true;
  return g;
};

export function liveInit(n: number, now: number): HuLive {
  n = Math.max(2, Math.min(MAX_PLAYERS, n));
  return { lv: 0, gen: 1, n, g: levelGame(0, n), p: Array(n).fill(null), o: Array(n).fill(0), gone: 0, t0: now, t: 0, at: now };
}

function open(m: HuLive, lv: number, now: number) {
  m.lv = Math.max(0, Math.min(LEVEL_COUNT - 1, Math.floor(lv)));
  m.gen++;
  m.g = levelGame(m.lv, m.n);
  m.p = Array(m.n).fill(null);
  m.o = Array(m.n).fill(0);
  m.t0 = now;
  m.t = 0;
  m.at = now;
}

export function liveInput(m: HuLive, seat: number, d: unknown, now: number) {
  const msg = d as Partial<HuIn> & Record<string, unknown>;
  if (!msg || typeof msg !== "object" || seat < 0 || seat >= m.n) return;
  if (msg.k === "go") {
    if (msg.gen !== m.gen || !fin(msg.lv)) return;
    open(m, msg.lv, now);
    return;
  }
  if (msg.k !== "p" || msg.gen !== m.gen || m.g.done) return;
  if (![msg.x, msg.y, msg.vx, msg.vy, msg.o].every(fin)) return;
  const lv = m.g.lv;
  m.p[seat] = {
    x: Math.max(-1, Math.min(lv.w + 1, msg.x as number)),
    y: Math.max(-6, Math.min(lv.h + 6, msg.y as number)),
    vx: Math.max(-30, Math.min(30, msg.vx as number)),
    vy: Math.max(-30, Math.min(30, msg.vy as number)),
    g: msg.g === 1 ? 1 : 0,
    f: msg.f === -1 ? -1 : 1,
    i: fin(msg.i) ? (msg.i as number) & 7 : 0,
  };
  const falls = Math.max(m.o[seat], Math.min(9999, Math.floor(msg.o as number)));
  // whoever held the key and fell drops it: it goes back to its spot
  if (falls > m.o[seat] && m.g.holder === seat) m.g.holder = -1;
  m.o[seat] = falls;
  // through the door only once it's open
  if (msg.d === 1 && m.g.open) m.g.p[seat].in = true;
}

/** Step the table's copy up to `now`: crates, plates, the key and the door. `bots` = seats whose people have left. */
export function liveTick(m: HuLive, now: number, bots: boolean[]): boolean {
  const g = m.g;
  if (g.done) return false;
  let gone = 0;
  bots.forEach((b, k) => {
    if (b && k < m.n) gone |= 1 << k;
  });
  m.gone = gone;
  g.crew = Math.max(1, m.n - bots.slice(0, m.n).filter(Boolean).length);
  const inp: Input[] = [];
  g.p.forEach((b, k) => {
    const r = m.p[k];
    if (gone & (1 << k)) {
      // a friend whose person left steps out of the level (never in anyone's way)
      b.in = true;
      inp.push(NO_INPUT);
      return;
    }
    if (r && !b.in) {
      b.x = r.x;
      b.y = r.y;
      b.vx = r.vx;
      b.vy = r.vy;
      b.ground = !!r.g;
      b.face = r.f;
    }
    inp.push(r ? bitsToInput(r.i) : NO_INPUT);
  });
  const steps = Math.min(30, Math.max(0, Math.round((now - m.at) / (STEP * 1000))));
  m.at += steps * STEP * 1000;
  for (let i = 0; i < steps; i++) step(g, inp);
  const everyone = g.p.every((b, k) => b.in || !!(gone & (1 << k)));
  if (g.open && everyone && g.p.some((_, k) => !(gone & (1 << k)))) {
    g.done = true;
    m.t = Math.round((now - m.t0) / 100) / 10;
    return true;
  }
  return false;
}

export function liveSnap(m: HuLive): HuSnap {
  const g = m.g;
  return {
    k: "s",
    lv: m.lv,
    gen: m.gen,
    n: m.n,
    p: m.p,
    o: m.o,
    c: g.crates.map((c) => [Math.round(c.x * 1000) / 1000, Math.round(c.y * 1000) / 1000]),
    holder: g.holder,
    open: g.open,
    ins: g.p.reduce((a, b, k) => (b.in ? a | (1 << k) : a), 0),
    gone: m.gone,
    crew: g.crew,
    done: g.done,
    t: m.t,
  };
}

export const liveView = (m: HuLive) => ({ lv: m.lv, gen: m.gen, done: m.g.done });

/** Input bits of a reported pose → the engine's input. */
export const bitsToInput = (i: number): Input => ({ left: !!(i & 1), right: !!(i & 2), jump: !!(i & 4) });
export const inputToBits = (inp: Input) => (inp.left ? 1 : 0) | (inp.right ? 2 : 0) | (inp.jump ? 4 : 0);
