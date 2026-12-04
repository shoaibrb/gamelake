/**
 * Air Hockey online with rollback (4 Dec 2026, replacing live.ts's split halves).
 *
 * Both browsers and the table run the SAME match with the engine (engine.ts steps exactly alike
 * everywhere: no Math.hypot / Math.exp in a step). The only thing that travels is what each player
 * asks their mallet to do, one input per frame (FRAME_TICKS engine ticks):
 *
 * - My browser applies my input at once, so my mallet and my hits never wait for the network.
 * - It guesses the other player's input (their last one, carried on a little) and keeps a ring of
 *   past states. When their real input arrives and differs from the guess, it goes back to that frame
 *   and plays the frames again with it (a rollback); the picture slides over to the new path.
 * - The table is the referee: it steps the match only with inputs it has, relays every input it
 *   takes to the other player straight away, and fills an input that comes too late (GRACE_MS) with
 *   that player's last one (and tells everyone, so all copies agree). The table's state decides
 *   the score and the winner; now and then it sends a hash of it, and a browser that disagrees asks
 *   for the whole state (`full`).
 * - Each browser runs ahead of the table's clock by about its own one-way delay (`lead`), so its
 *   inputs reach the table on time: everyone pays for their own connection, not the other's.
 * - Hops (empty seats, fillers, someone who left) plays on the table, and his inputs travel like a
 *   person's.
 *
 * Coordinates: everything here is the table's world (seat 0 defends the bottom goal). The page turns
 * the picture round for seat 1 (`turnState`).
 */
import { BOT, botForBand, botTarget, newBot, type Bot } from "./ai";
import { H, HAND_SPEED, HZ, KEY_SPEED, MALLET_R, PUCK_CAP, W, aim, clone, goalsToWin, newGame, step, type Ev, type State } from "./engine";

export { clone } from "./engine";

/** Engine ticks per input frame (60 frames a second). */
export const FRAME_TICKS = 2;
export const FRAME_MS = (1000 * FRAME_TICKS) / HZ;
/** The table's snapshots (clock, hash, score), per second. */
export const RB_HZ = 30;
/** How long after a frame's time the table waits for its input before using the player's last one. */
export const GRACE_MS = 160;
/** The countdown before the first serve (ticks): the puck stands on the server's side. */
export const START_REST = Math.round(HZ * 1.6);
/** States the browser keeps to roll back to (frames): 1.5 s. Older corrections ask for the whole state. */
export const RING = 90;
/** The table accepts inputs at most this far ahead of the frame it has reached. */
const AHEAD_MAX = 150;
/** Their guessed input carries their motion on for at most this many frames, then holds. */
const PRED_MAX = 2;

/** One frame's wish for a mallet: where to (whole table units) and its top speed. */
export type In = [x: number, y: number, sp: number];

const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
const fin = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);

/** A wish as it travels and is applied: whole numbers, a speed a hand or a key could have. */
export function cleanIn(x: unknown, y: unknown, sp: unknown, bot = false): In | null {
  if (!fin(x) || !fin(y) || !fin(sp)) return null;
  const s = Math.round(sp);
  return [Math.round(clamp(x, 0, W)), Math.round(clamp(y, 0, H)), bot ? clamp(s, 200, HAND_SPEED) : s <= KEY_SPEED ? KEY_SPEED : HAND_SPEED];
}

/** A person's wish as the table takes it: cleaned, and kept on their own half. The browser applies its own
 * wish through this too, so both copies step with the very same numbers. */
export function ownIn(seat: 0 | 1, x: unknown, y: unknown, sp: unknown): In | null {
  const i = cleanIn(x, y, sp);
  if (!i) return null;
  i[1] = seat === 0 ? Math.max(i[1], Math.round(H / 2 + MALLET_R)) : Math.min(i[1], Math.round(H / 2 - MALLET_R));
  return i;
}

/** One frame of the match with these inputs. Returns the events of both ticks. */
export function stepFrame(st: State, a: In, b: In): Ev[] {
  const evs: Ev[] = [];
  for (let k = 0; k < FRAME_TICKS; k++) {
    st.m[0].speed = a[2];
    st.m[1].speed = b[2];
    aim(st, 0, a[0], a[1]);
    aim(st, 1, b[0], b[1]);
    step(st);
    if (st.ev.length) evs.push(...st.ev);
  }
  st.ev = [];
  return evs;
}

/** A fresh online match: medium speed, a countdown before the serve. */
export function rbGame(round: number, to: unknown): State {
  const st = newGame("medium", round % 2 === 1 ? 0 : 1, { to: goalsToWin(to) });
  st.cap = PUCK_CAP.medium;
  st.rest = START_REST;
  return st;
}

/** A short fingerprint of the match (positions to a hundredth), to catch copies that drifted apart. */
export function hashOf(st: State): number {
  let h = 2166136261;
  const mix = (v: number) => {
    h ^= Math.round(v * 100) | 0;
    h = Math.imul(h, 16777619);
  };
  mix(st.tick);
  mix(st.puck.x);
  mix(st.puck.y);
  mix(st.puck.vx);
  mix(st.puck.vy);
  for (const m of st.m) {
    mix(m.x);
    mix(m.y);
  }
  mix(st.score[0]);
  mix(st.score[1]);
  mix(st.rest);
  return h >>> 0;
}

/** Browser → table. Positions in the table's world. */
export type RbIn =
  | { k: "sync"; c: number }
  /** My inputs for frames f, f+1, …: [x, y, sp] each. */
  | { k: "i"; f: number; v: number[] }
  /** My copy drifted or fell too far behind: send me the whole match. */
  | { k: "full" };

/** Table → browser. */
export type RbOut =
  | { k: "sync"; c: number; s: number }
  /** Inputs of seat `s` for frames f, f+1, … (relayed, Hops', or filled for a late player). */
  | { k: "in"; s: 0 | 1; f: number; v: number[] }
  /** The table's clock and where its match stands. */
  | { k: "c"; now: number; t0: number; f: number; h: number; sc: [number, number]; win: 0 | 1 | null }
  /** The whole match at frame f, and every input the table holds past it. */
  | { k: "full"; t0: number; f: number; st: State; ins: [seat: number, frame: number, x: number, y: number, sp: number][] };

/* ================================ the table ================================ */

export type RbMatch = {
  /** The table's time of frame 0; frame f is due at t0 + f · FRAME_MS. */
  t0: number;
  /** The last frame the table has stepped. */
  f: number;
  st: State;
  /** Inputs that arrived for frames after f, per seat: frame → input. */
  q: [Record<number, In>, Record<number, In>];
  /** Each seat's last input used. */
  last: [In, In];
  /** Seats Hops plays and their bands (copied from the table's ctx at each tick). */
  bots: [boolean, boolean];
  band: [number, number];
  /** Messages waiting to go out straight away: [seat, message]. */
  out: [number, RbOut][];
  /** The score last saved (tick returns true when it changes). */
  saved: string;
};

/** Hops' brains on the table, kept outside the saved state (they hold functions). */
const brains = new WeakMap<RbMatch, (Bot | null)[]>();

export function rbInit(now: number, round: number, to: unknown): RbMatch {
  const st = rbGame(round, to);
  const home = (s: 0 | 1): In => [Math.round(st.m[s].x), Math.round(st.m[s].y), HAND_SPEED];
  return {
    t0: now + 400,
    f: 0,
    st,
    q: [{}, {}],
    last: [home(0), home(1)],
    bots: [false, false],
    band: [2, 2],
    out: [],
    saved: "0|0|",
  };
}

const frameAt = (m: RbMatch, now: number) => Math.floor((now - m.t0) / FRAME_MS);

/** Step every frame the table can: both inputs known, or the time for the missing one is up. */
export function rbAdvance(m: RbMatch, now: number) {
  const due = frameAt(m, now - GRACE_MS);
  const made: [number[], number[]] = [[], []];
  const first: [number, number] = [-1, -1];
  const filled: [number[], number[]] = [[], []];
  const firstFill: [number, number] = [-1, -1];
  for (let n = 0; n < 240 && m.st.winner === null; n++) {
    const f = m.f + 1;
    const ins: (In | null)[] = [null, null];
    for (const s of [0, 1] as const) {
      if (m.bots[s]) ins[s] = hopsIn(m, s);
      else ins[s] = m.q[s][f] ?? null;
    }
    const late = f <= due;
    if ((!ins[0] || !ins[1]) && !late) break;
    for (const s of [0, 1] as const) {
      let i = ins[s];
      if (m.bots[s] && i) {
        if (first[s] < 0) first[s] = f;
        made[s].push(i[0], i[1], i[2]);
      }
      if (!i) {
        // too late: this player's last wish stands for the frame, and everyone is told so
        i = m.last[s];
        if (firstFill[s] < 0) firstFill[s] = f;
        filled[s].push(i[0], i[1], i[2]);
      }
      delete m.q[s][f];
      m.last[s] = i;
      ins[s] = i;
    }
    stepFrame(m.st, ins[0]!, ins[1]!);
    m.f = f;
  }
  // Hops' inputs go to the people; a filled frame goes to everyone (the late player's copy must use it too)
  for (const s of [0, 1] as const) {
    const o: 0 | 1 = s === 0 ? 1 : 0;
    if (made[s].length && !m.bots[o]) m.out.push([o, { k: "in", s, f: first[s], v: made[s] }]);
    if (filled[s].length) {
      const msg: RbOut = { k: "in", s, f: firstFill[s], v: filled[s] };
      if (!m.bots[o]) m.out.push([o, msg]);
      if (!m.bots[s]) m.out.push([s, msg]);
    }
  }
}

function hopsIn(m: RbMatch, s: 0 | 1): In {
  let list = brains.get(m);
  if (!list) brains.set(m, (list = [null, null]));
  const b = (list[s] ??= newBot(s, m.band[s] === 2 ? BOT.medium : botForBand(m.band[s])));
  // his brain thinks per engine tick; the frame's input is his last wish
  let p = { x: m.st.m[s].x, y: m.st.m[s].y };
  for (let k = 0; k < FRAME_TICKS; k++) p = botTarget(b, m.st);
  return cleanIn(p.x, p.y, m.st.m[s].speed, true) ?? m.last[s];
}

/** A player's message. Returns a reply for that player only (clock sync, the whole match), or null. */
export function rbInput(m: RbMatch, seat: 0 | 1, d: unknown, now: number): RbOut | null {
  const msg = d as Partial<RbIn> & Record<string, unknown>;
  if (!msg || typeof msg !== "object") return null;
  if (msg.k === "sync") return fin(msg.c) ? { k: "sync", c: msg.c, s: now } : null;
  if (msg.k === "full") return rbFull(m);
  if (msg.k !== "i" || !fin(msg.f) || !Array.isArray(msg.v) || m.bots[seat]) return null;
  const f0 = Math.floor(msg.f);
  const v = msg.v;
  const n = Math.min(Math.floor(v.length / 3), 64);
  let from = -1;
  const took: number[] = [];
  for (let k = 0; k < n; k++) {
    const f = f0 + k;
    // a frame the table has already stepped (it was filled) or one too far ahead: ignored
    if (f <= m.f || f > m.f + AHEAD_MAX || m.q[seat][f]) continue;
    const i = ownIn(seat, v[k * 3], v[k * 3 + 1], v[k * 3 + 2]);
    if (!i) continue;
    m.q[seat][f] = i;
    if (from < 0 || f !== from + took.length / 3) {
      if (took.length) relay(m, seat, from, took.splice(0));
      from = f;
    }
    took.push(i[0], i[1], i[2]);
  }
  if (took.length) relay(m, seat, from, took);
  rbAdvance(m, now);
  return null;
}

function relay(m: RbMatch, seat: 0 | 1, f: number, v: number[]) {
  const o: 0 | 1 = seat === 0 ? 1 : 0;
  if (!m.bots[o]) m.out.push([o, { k: "in", s: seat, f, v }]);
}

export function rbFull(m: RbMatch): RbOut {
  const ins: [number, number, number, number, number][] = [];
  for (const s of [0, 1] as const)
    for (const [f, i] of Object.entries(m.q[s])) ins.push([s, Number(f), i[0], i[1], i[2]]);
  // the last input used, as the frame the state is at: a browser carries it on for frames it lacks
  ins.push([0, m.f, ...m.last[0]], [1, m.f, ...m.last[1]]);
  return { k: "full", t0: m.t0, f: m.f, st: clone(m.st), ins };
}

/** Advance to `now`. True when something worth saving changed (a goal, the end). */
export function rbTick(m: RbMatch, now: number, bots: boolean[] | undefined, band: number[] | undefined): boolean {
  for (const s of [0, 1] as const) {
    const was = m.bots[s];
    m.bots[s] = !!bots?.[s];
    const b = band?.[s];
    m.band[s] = typeof b === "number" && b >= 0 && b <= 4 ? b : 2;
    // someone came back: their brain starts over next time Hops plays for them
    if (was && !m.bots[s]) brains.get(m)?.splice(s, 1, null);
  }
  rbAdvance(m, now);
  const key = `${m.st.score[0]}|${m.st.score[1]}|${m.st.winner ?? ""}`;
  if (key === m.saved) return false;
  m.saved = key;
  return true;
}

export function rbSnap(m: RbMatch, now: number): RbOut {
  return { k: "c", now, t0: m.t0, f: m.f, h: hashOf(m.st), sc: [m.st.score[0], m.st.score[1]], win: m.st.winner };
}

/** Everything waiting to go out now (the table sends it to each seat straight away). */
export function rbDrain(m: RbMatch): { seat: number; d: unknown }[] {
  if (!m.out.length) return [];
  const o = m.out.map(([seat, d]) => ({ seat, d }));
  m.out.length = 0;
  return o;
}

/* ================================ the browser ================================ */

type Slot = { st: State; ev: Ev[]; mine: In; theirs: In | null; guess: In };

export class RbClient {
  seat: 0 | 1;
  offset = 0;
  rtt = 160;
  private bestRtt = Infinity;
  private syncs = 0;
  private lastSync = -1e9;
  t0: number | null = null;
  /** How far ahead of the table's clock my copy runs (ms): about my one-way delay. */
  lead = 40;
  /** The frame my copy has reached, and states after every frame back to `base`. */
  pf = 0;
  private base = 0;
  private ring = new Map<number, Slot>();
  /** My inputs by frame (kept until the table has stepped past them), and theirs as they arrive. */
  private mine = new Map<number, In>();
  private theirs = new Map<number, In>();
  /** The newest frame of theirs I know, and the one before it a little earlier (to carry their motion on). */
  private known = -1;
  /** The last frame where both inputs are known all the way from the start. */
  cf = 0;
  /** The table's word: its frame, score, winner and hash. */
  table: { f: number; h: number; sc: [number, number]; win: 0 | 1 | null } | null = null;
  private hashes = new Map<number, number>();
  private wantHash: { f: number; h: number } | null = null;
  /** Waiting for the whole match (my copy can't be trusted until it comes). */
  waiting = false;
  private askedAt = -1e9;
  /** Messages to send. */
  out: RbIn[] = [];
  /** Events to play: from my copy as it first meets them, goals once confirmed. */
  events: Ev[] = [];
  private played = new Set<string>();
  /** Score at the confirmed frame. */
  score: [number, number] = [0, 0];
  winner: 0 | 1 | null = null;
  /** How much a rollback moved the puck / their mallet on screen; fades out. */
  corr = { px: 0, py: 0, mx: 0, my: 0 };
  /** Counters (tests read them). */
  stats = { rollbacks: 0, deepest: 0, fulls: 0, mismatches: 0, frames: 0, slid: 0, biggest: 0 };
  private my: 0 | 1;
  private op: 0 | 1;

  constructor(seat: 0 | 1) {
    this.seat = seat;
    this.my = seat;
    this.op = seat === 0 ? 1 : 0;
  }

  private reset(f: number, st: State) {
    this.ring.clear();
    this.base = f;
    this.pf = f;
    this.cf = f;
    const home = (s: 0 | 1): In => [Math.round(st.m[s].x), Math.round(st.m[s].y), HAND_SPEED];
    const th = this.theirs.get(f) ?? home(this.op);
    this.ring.set(f, { st, ev: [], mine: this.mine.get(f) ?? home(this.my), theirs: th, guess: th });
    this.score = [st.score[0], st.score[1]];
    this.winner = st.winner;
  }

  serverNow(local: number) {
    return local + this.offset;
  }

  /** The frame my copy should be at now. */
  target(local: number) {
    if (this.t0 === null) return 0;
    return Math.floor((this.serverNow(local) + this.lead - this.t0) / FRAME_MS);
  }

  ready() {
    return this.t0 !== null && this.syncs >= 2 && !this.waiting && this.ring.size > 0;
  }

  onMsg(d: RbOut, local: number) {
    if (d.k === "sync") {
      const rtt = local - d.c;
      const off = d.s - (d.c + rtt / 2);
      if (rtt <= this.bestRtt * 1.25 || this.syncs < 3) {
        this.bestRtt = Math.min(this.bestRtt, rtt);
        this.rtt = rtt;
        this.offset = this.syncs === 0 ? off : this.offset * 0.7 + off * 0.3;
        this.lead = clamp(this.rtt / 2 + 12, 12, 230);
      }
      this.syncs++;
      return;
    }
    if (d.k === "c") {
      if (this.syncs === 0) this.offset = d.now - local;
      // my copy always starts from the table's (a match joined late, or started a moment ago)
      if (this.t0 === null) this.askFull(local);
      this.t0 = d.t0;
      this.table = { f: d.f, h: d.h, sc: d.sc, win: d.win };
      // the table's copy is the truth: check mine at that frame once I have it
      const mine = this.hashes.get(d.f);
      if (mine !== undefined) this.checkHash(d.f, d.h, mine, local);
      else if (d.f > this.cf) this.wantHash = { f: d.f, h: d.h };
      // forget what the table has stepped past (keep enough to roll back)
      for (const k of this.mine.keys()) if (k < d.f - RING) this.mine.delete(k);
      for (const k of this.theirs.keys()) if (k < d.f - RING) this.theirs.delete(k);
      for (const k of this.hashes.keys()) if (k < d.f - RING) this.hashes.delete(k);
      return;
    }
    if (d.k === "full") {
      this.stats.fulls++;
      this.waiting = false;
      this.t0 = d.t0;
      this.mine.clear();
      this.theirs.clear();
      this.known = -1;
      this.hashes.clear();
      this.wantHash = null;
      for (const [s, f, x, y, sp] of d.ins) {
        const i: In = [x, y, sp];
        if (s === this.my) this.mine.set(f, i);
        else {
          this.theirs.set(f, i);
          if (f > this.known) this.known = f;
        }
      }
      this.reset(d.f, d.st);
      return;
    }
    if (d.k === "in") {
      const mineToo = d.s === this.my;
      let from = Infinity;
      for (let k = 0; k * 3 + 2 < d.v.length; k++) {
        const f = d.f + k;
        const i: In = [d.v[k * 3], d.v[k * 3 + 1], d.v[k * 3 + 2]];
        if (mineToo) {
          // the table filled a frame of mine that came too late
          const had = this.mine.get(f);
          this.mine.set(f, i);
          if (!had || !same(had, i)) from = Math.min(from, f);
        } else {
          this.theirs.set(f, i);
          if (f > this.known) this.known = f;
          const sl = this.ring.get(f);
          if (f <= this.pf && (!sl || !sl.theirs || !same(sl.guess, i))) from = Math.min(from, f);
          else if (sl) sl.theirs = i;
        }
      }
      if (from !== Infinity && from <= this.pf) this.rollback(from, local);
      this.confirm(local);
    }
  }

  private checkHash(f: number, h: number, mine: number, local: number) {
    if (h === mine) return;
    this.stats.mismatches++;
    this.askFull(local);
  }

  private askFull(local: number) {
    if (this.waiting && local - this.askedAt < 1500) return;
    this.waiting = true;
    this.askedAt = local;
    this.out.push({ k: "full" });
  }

  /** Their input for frame f: known, or a guess from what they did last (carried on a little, then held). */
  private theirsAt(f: number): { i: In; known: boolean } {
    const k = this.theirs.get(f);
    if (k) return { i: k, known: true };
    const L = Math.min(this.known, f);
    const a = this.theirs.get(L) ?? this.ring.get(this.pf)!.guess;
    const b = this.theirs.get(L - 3);
    if (!b || L < 0) return { i: a, known: false };
    const ahead = Math.min(f - L, PRED_MAX) / 3;
    const op = this.op;
    const x = clamp(Math.round(a[0] + (a[0] - b[0]) * ahead), MALLET_R, W - MALLET_R);
    let y = Math.round(a[1] + (a[1] - b[1]) * ahead);
    y = op === 0 ? clamp(y, H / 2 + MALLET_R, H - MALLET_R) : clamp(y, MALLET_R, H / 2 - MALLET_R);
    return { i: [x, y, a[2]], known: false };
  }

  /** Step my copy one frame from pf with my wish (already in the table's world). */
  private stepOne(local: number, wish: In | null) {
    const f = this.pf + 1;
    let mine = this.mine.get(f);
    if (!mine) {
      mine = wish ?? this.ring.get(this.pf)!.mine;
      this.mine.set(f, mine);
      this.queue(f, mine);
    }
    const th = this.theirsAt(f);
    const st = clone(this.ring.get(this.pf)!.st);
    const ev = this.my === 0 ? stepFrame(st, mine, th.i) : stepFrame(st, th.i, mine);
    this.ring.set(f, { st, ev, mine, theirs: th.known ? th.i : null, guess: th.i });
    this.pf = f;
    this.playNew(f, ev);
    while (this.pf - this.base > RING) this.ring.delete(this.base++);
    void local;
  }

  private sendFrom = -1;
  private sendV: number[] = [];
  private queue(f: number, i: In) {
    if (this.sendFrom < 0 || f !== this.sendFrom + this.sendV.length / 3) this.flushSend();
    if (this.sendFrom < 0) this.sendFrom = f;
    this.sendV.push(i[0], i[1], i[2]);
  }
  private flushSend() {
    if (this.sendFrom >= 0 && this.sendV.length) this.out.push({ k: "i", f: this.sendFrom, v: this.sendV });
    this.sendFrom = -1;
    this.sendV = [];
  }

  /** Go back to frame `from` and play to where I was with what I now know. */
  private rollback(from: number, local: number) {
    if (from <= this.base) {
      this.askFull(local);
      return;
    }
    const before = this.ring.get(this.pf)!.st;
    const bp = { x: before.puck.x, y: before.puck.y };
    const bm = { x: before.m[this.op].x, y: before.m[this.op].y };
    const end = this.pf;
    this.stats.rollbacks++;
    this.stats.deepest = Math.max(this.stats.deepest, end - from + 1);
    this.pf = from - 1;
    if (this.cf > this.pf) this.cf = this.pf;
    for (let f = from; f <= end; f++) this.stepOne(local, this.mine.get(f) ?? null);
    const after = this.ring.get(this.pf)!.st;
    // the picture slides from where it was to the new path (unless the puck was served or went in)
    const jx = bp.x - after.puck.x;
    const jy = bp.y - after.puck.y;
    if (jx * jx + jy * jy < 380 * 380 && before.rest === 0 && after.rest === 0) {
      this.corr.px += jx;
      this.corr.py += jy;
    }
    this.corr.mx += bm.x - after.m[this.op].x;
    this.corr.my += bm.y - after.m[this.op].y;
  }

  /** Move the confirmed frame on while both inputs are known; goals and the end are shown from it. */
  private confirm(local: number) {
    while (this.cf < this.pf) {
      const f = this.cf + 1;
      const sl = this.ring.get(f);
      if (!sl || !this.theirs.has(f) || !sl.theirs) break;
      this.cf = f;
      const h = hashOf(sl.st);
      this.hashes.set(f, h);
      for (const e of sl.ev) if (e.k === "goal" || e.k === "over") this.events.push(e);
      this.score = [sl.st.score[0], sl.st.score[1]];
      this.winner = sl.st.winner;
      if (this.wantHash && this.wantHash.f === f) {
        this.checkHash(f, this.wantHash.h, h, local);
        this.wantHash = null;
      }
    }
  }

  /** Sounds and sparks the first time my copy meets them (a rollback doesn't play them twice). */
  private playNew(f: number, ev: Ev[]) {
    for (const e of ev) {
      if (e.k === "goal" || e.k === "over") continue;
      const key = `${e.k}:${"seat" in e ? e.seat : ""}:${Math.floor(f / 4)}`;
      if (this.played.has(key)) continue;
      this.played.add(key);
      this.events.push(e);
    }
    if (this.played.size > 400) {
      const keep = [...this.played].slice(-200);
      this.played = new Set(keep);
    }
  }

  /**
   * One animation frame: catch my copy up with the clock, with my wish (table's world) for every new
   * frame. Returns the state to draw (the newest frame of my copy), or null before the match starts.
   */
  frame(local: number, wish: In): State | null {
    if (local - this.lastSync > (this.syncs < 6 ? 120 : 2000)) {
      this.lastSync = local;
      this.out.push({ k: "sync", c: local });
    }
    if (!this.ready()) return this.ring.get(this.pf)?.st ?? null;
    const want = this.target(local);
    // the tab slept: the table has carried on with my last input, so take its copy instead of guessing
    if (want - this.pf > 45) {
      this.askFull(local);
      return this.ring.get(this.pf)!.st;
    }
    let n = 0;
    while (this.pf < want && n < 30) {
      this.stepOne(local, wish);
      n++;
    }
    this.flushSend();
    this.confirm(local);
    return this.ring.get(this.pf)!.st;
  }

  /** Fade the rollback slide (call once per animation frame with its length in ms). */
  fade(dt: number) {
    const c = Math.sqrt(this.corr.px * this.corr.px + this.corr.py * this.corr.py);
    this.stats.frames++;
    if (c > 40) this.stats.slid++;
    if (c > this.stats.biggest) this.stats.biggest = Math.round(c);
    const k = Math.exp(-dt / 90);
    this.corr.px *= k;
    this.corr.py *= k;
    const km = Math.exp(-dt / 60);
    this.corr.mx *= km;
    this.corr.my *= km;
  }

  /** The score as I see it: [mine, theirs] (confirmed; the table's once the match is over). */
  myScore(): [number, number] {
    const s = this.table && this.table.win !== null ? this.table.sc : this.score;
    return this.seat === 0 ? [s[0], s[1]] : [s[1], s[0]];
  }
}

const same = (a: In, b: In) => a[0] === b[0] && a[1] === b[1] && a[2] === b[2];

/* ================================ seen from seat 1 ================================ */

const swap = <T,>(a: [T, T]): [T, T] => [a[1], a[0]];
const other = (s: 0 | 1 | null): 0 | 1 | null => (s === null ? null : s === 0 ? 1 : 0);

/** The match as seat 1 sees it: turned round so they defend the bottom goal. */
export function turnState(st: State): State {
  const c = clone(st);
  const tp = <P extends { x: number; y: number; vx: number; vy: number }>(p: P): P => ({ ...p, x: W - p.x, y: H - p.y, vx: -p.vx, vy: -p.vy });
  c.puck = tp(c.puck);
  if (c.extra) c.extra = tp(c.extra);
  const m0 = c.m[0];
  const m1 = c.m[1];
  c.m = [
    { ...m1, x: W - m1.x, y: H - m1.y, vx: -m1.vx, vy: -m1.vy, tx: W - m1.tx, ty: H - m1.ty },
    { ...m0, x: W - m0.x, y: H - m0.y, vx: -m0.vx, vy: -m0.vy, tx: W - m0.tx, ty: H - m0.ty },
  ];
  c.score = swap(c.score);
  c.fastest = swap(c.fastest);
  c.hits = swap(c.hits);
  c.goalW = swap(c.goalW);
  c.serveTo = other(c.serveTo) as 0 | 1;
  c.last = other(c.last);
  c.winner = other(c.winner);
  if (c.hitAt) c.hitAt = swap(c.hitAt);
  return c;
}

/** An event as seat 1 sees it. */
export function turnEv(e: Ev): Ev {
  const t = { ...e } as Ev & { x?: number; y?: number; seat?: 0 | 1; winner?: 0 | 1 };
  if (typeof t.x === "number") t.x = W - t.x;
  if (typeof t.y === "number") t.y = H - t.y;
  if (t.seat === 0 || t.seat === 1) t.seat = t.seat === 0 ? 1 : 0;
  if (t.k === "over") t.winner = t.winner === 0 ? 1 : 0;
  return t;
}
