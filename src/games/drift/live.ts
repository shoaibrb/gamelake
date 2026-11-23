/**
 * Drift Racing online: up to 8 cars on one table. Plain TypeScript (runs in the tables Worker and the browser).
 *
 * Each person's browser drives its own car with no delay and reports it 15 times a second; the others draw it
 * from those reports (moved on by its speed to the present). The table keeps the race: the start time, every
 * car's latest state, the finish order, and it drives Hops' bots for empty seats with the same engine
 * (stepping them at 120 Hz on its own clock), so everyone sees the same bots. Contacts are felt on both sides:
 * each browser bumps its own car off the others, and the table bumps its bots off the people.
 *
 * Checks: a report can't move a car faster than a car can go, laps only count forward, and a finish only
 * counts once the car has covered the whole distance.
 */
import { botInput, BOT_SKILL, collide, LAPS, newRace, SPECS, STEP, stepCar, type Bot, type Car, type Race, type Spec } from "./engine";
import { buildTrack, CIRCUITS, type CircuitId, type Track } from "./track";
import { CAR_BODIES, freePaints, packPick, seatPick, unpackPick } from "./carPick";

export const LIVE_HZ = 15;
export const COUNT_MS = 4500;
/** After the first car finishes, the others get this long. */
export const CLOSE_MS = 40000;

/** A seat's car until its driver sends their garage pick. */
export const seatSpec = (k: number): Spec => SPECS[CAR_BODIES[seatPick(k).b]];

/** A car as it travels (compact, rounded). */
export type Pose = { x: number; z: number; h: number; vx: number; vz: number; w: number; sl: number; dr: 0 | 1 | 2; bo: 0 | 1; lap: number; d: number; sc: number; t: number };
export type LiveIn = { k: "sync"; c: number } | { k: "car"; v: number } | ({ k: "p" } & Pose) | { k: "done"; time: number; sc: number };
export type LiveSnap = { k: "s"; c?: CircuitId; now: number; ph: Ph; t0: number; end: number; cars: (Pose & { done: number | null })[]; fin: number[]; bots: boolean[]; lk?: number[] };
export type LiveOut = { k: "sync"; c: number; s: number } | LiveSnap;
type Ph = "grid" | "race" | "over";

const tracks: Partial<Record<CircuitId, Track>> = {};
export const isCircuit = (v: unknown): v is CircuitId => typeof v === "string" && v in CIRCUITS;
/** The (cached) track for a circuit; Midnight Circuit when unknown. */
export const liveTrack = (c: CircuitId = "midnight") => (tracks[c] ??= buildTrack(CIRCUITS[c]));

type BotMem = { lane: number; wobble: number; seed: number };
export type LiveMatch = {
  n: number;
  /** The circuit this table races on. */
  c: CircuitId;
  ph: Ph;
  t0: number;
  end: number;
  /** Each seat's car (garage pick: body × 8 + paint). */
  lk: number[];
  /** Last report (people) or the simulated car (bots), per seat. */
  cars: Car[];
  rep: number[];
  bots: boolean[];
  mem: BotMem[];
  simT: number;
  fin: number[];
  win: number | null;
  dirty?: boolean;
};

const fin = (v: unknown) => typeof v === "number" && Number.isFinite(v);
const r2 = (v: number) => Math.round(v * 100) / 100;

export function liveInit(n: number, now: number, bots: boolean[], seed: number, circuit: CircuitId = "midnight"): LiveMatch {
  const T = liveTrack(circuit);
  const R = newRace(T, Array.from({ length: n }, (_, k) => seatSpec(k)));
  const m: LiveMatch = {
    n,
    c: circuit,
    ph: "grid",
    t0: now + COUNT_MS,
    end: 0,
    lk: Array.from({ length: n }, (_, k) => packPick(seatPick(k))),
    cars: R.cars,
    rep: R.cars.map(() => now),
    bots: Array.from({ length: n }, (_, k) => !!bots[k]),
    mem: Array.from({ length: n }, (_, k) => ({ lane: (((seed >>> (k * 3)) % 9) - 4) * 0.9, wobble: 0, seed: (seed + k * 7919) % 2147483647 || 1 })),
    simT: now,
    fin: [],
    win: null,
  };
  botColours(m);
  return m;
}

/** Hops' cars take paints no person (and no other bot) has: no two cars in a race share a colour. */
function botColours(m: LiveMatch) {
  if (!m.lk) return;
  const picks = m.lk.map((v, k) => unpackPick(v) ?? seatPick(k));
  m.lk = freePaints(picks, m.bots.map((b) => !b)).map(packPick);
}

/** A report from a person (their own car), or their finish. */
export function liveInput(m: LiveMatch, seat: number, d: unknown, now: number): LiveOut | null {
  const msg = d as Partial<LiveIn> & Record<string, unknown>;
  if (!msg || typeof msg !== "object") return null;
  if (msg.k === "sync") return fin(msg.c) ? { k: "sync", c: msg.c as number, s: now } : null;
  if (m.bots[seat] || m.ph === "over") return null;
  const c = m.cars[seat];
  if (!c) return null;
  if (msg.k === "car") {
    // the driver's car: only before the start (it sets the car's speed, acceleration and grip)
    const pk = unpackPick(msg.v);
    m.lk ??= Array.from({ length: m.n }, (_, k) => packPick(seatPick(k)));
    if (!pk || m.ph !== "grid" || m.lk[seat] === msg.v) return null;
    m.lk[seat] = msg.v as number;
    botColours(m);
    c.spec = SPECS[CAR_BODIES[pk.b]];
    m.dirty = true;
    return null;
  }
  if (msg.k === "p") {
    if (![msg.x, msg.z, msg.h, msg.vx, msg.vz, msg.d].every(fin)) return null;
    const dt = Math.max(0.05, (now - m.rep[seat]) / 1000);
    const jump = Math.hypot((msg.x as number) - c.x, (msg.z as number) - c.z);
    // nobody moves faster than a boosted car (plus slack for a late packet)
    if (m.ph === "race" && jump > 95 * dt + 25) return null;
    if (m.ph === "grid" && jump > 3) return null;
    c.x = msg.x as number;
    c.z = msg.z as number;
    c.h = msg.h as number;
    c.vx = Math.max(-95, Math.min(95, msg.vx as number));
    c.vz = Math.max(-95, Math.min(95, msg.vz as number));
    c.w = fin(msg.w) ? (msg.w as number) : 0;
    c.slip = fin(msg.sl) ? (msg.sl as number) : 0;
    c.drifting = msg.dr === 1 || msg.dr === 2;
    c.fire = msg.dr === 2;
    c.boosting = msg.bo === 1;
    const d1 = msg.d as number;
    if (d1 >= c.dist - 30 && d1 <= c.dist + 95 * dt + 40) c.dist = d1;
    c.lap = Math.max(c.lap, Math.min(LAPS, Math.floor(c.dist / liveTrack(m.c).len)));
    if (fin(msg.sc) && (msg.sc as number) >= c.score) c.score = Math.min(msg.sc as number, c.score + 60000 * dt);
    m.rep[seat] = now;
    return null;
  }
  if (msg.k === "done" && c.done === null && m.ph === "race") {
    if (c.dist < LAPS * liveTrack(m.c).len - 30) return null;
    c.done = (now - m.t0) / 1000;
    if (fin(msg.sc)) c.score = Math.max(c.score, Math.min(msg.sc as number, c.score + 20000));
    finish(m, seat, now);
  }
  return null;
}

function finish(m: LiveMatch, seat: number, now: number) {
  if (m.fin.includes(seat)) return;
  m.fin.push(seat);
  if (m.fin.length === 1) m.end = now + CLOSE_MS;
  m.dirty = true;
}

/** Advance to now: start the race, drive the bots, close it. True when something worth saving changed. */
export function liveTick(m: LiveMatch, now: number, bots?: boolean[]): boolean {
  let changed = !!m.dirty;
  m.dirty = false;
  if (bots) {
    let moved = false;
    for (let k = 0; k < m.n; k++) {
      moved ||= m.bots[k] !== !!bots[k];
      m.bots[k] = !!bots[k];
    }
    // someone sat down (or left) before the start: Hops' cars step off their colours again
    if (moved && m.ph === "grid") {
      botColours(m);
      changed = true;
    }
  }
  if (m.ph === "grid" && now >= m.t0) {
    m.ph = "race";
    m.simT = m.t0;
    changed = true;
  }
  if (m.ph !== "race") return changed;
  const T = liveTrack(m.c);
  const R: Race = { T, cars: m.cars, time: (m.simT - m.t0) / 1000, ev: [], order: [], started: true, finished: m.fin.length };
  // drive the bots up to now (at most a second at a time)
  const steps = Math.min(120, Math.floor((now - m.simT) / (STEP * 1000)));
  for (let i = 0; i < steps; i++) {
    R.time += STEP;
    for (let k = 0; k < m.n; k++) {
      if (!m.bots[k]) continue;
      const c = m.cars[k];
      const mem = m.mem[k];
      const b: Bot = { skill: BOT_SKILL.medium, lane: mem.lane, wobble: mem.wobble, rand: () => (mem.seed = (mem.seed * 16807) % 2147483647) / 2147483647 };
      stepCar(R, c, botInput(R, c, b));
      mem.wobble = b.wobble;
    }
    // bots bump off everyone; people's cars stay as they reported them (their own browsers do their side)
    for (let a = 0; a < m.n; a++) {
      if (!m.bots[a]) continue;
      for (let b = 0; b < m.n; b++) {
        if (a === b || (m.bots[b] && b < a)) continue;
        if (m.bots[b]) collide(R, m.cars[a], m.cars[b]);
        else bumpOnly(R, m.cars[a], m.cars[b]);
      }
    }
  }
  m.simT += steps * STEP * 1000;
  for (const e of R.ev) if (e.t === "finish") finish(m, e.id, now);
  // people moved on by their speed between reports, so bots meet them where they are
  if (m.fin.length && (now >= m.end || m.fin.length >= m.n)) close(m);
  else if (m.cars.every((c, k) => c.done !== null || (!m.bots[k] && now - m.rep[k] > 30000))) close(m);
  return changed || (m.ph as Ph) === "over";
}

/** Contact that moves only `a` (a bot) off `b` (a person's reported car). */
function bumpOnly(R: Race, a: Car, b: Car) {
  const keep = { x: b.x, z: b.z, vx: b.vx, vz: b.vz, w: b.w, stun: b.stun, combo: b.combo, mult: b.mult, nitro: b.nitro, crashes: b.crashes, hit: b.hit, kw: b.kw, kg: b.kg, h: b.h };
  collide(R, a, b);
  Object.assign(b, keep);
}

function close(m: LiveMatch) {
  if (m.ph === "over") return;
  m.ph = "over";
  m.win = m.fin[0] ?? standingsOf(m)[0];
  m.dirty = true;
}

export function standingsOf(m: { cars: { done: number | null; dist: number }[]; fin: number[] }): number[] {
  const rest = m.cars
    .map((c, k) => ({ k, d: c.dist }))
    .filter((x) => !m.fin.includes(x.k))
    .sort((a, b) => b.d - a.d)
    .map((x) => x.k);
  return [...m.fin, ...rest];
}

export function liveSnap(m: LiveMatch, now: number): LiveSnap {
  return {
    k: "s",
    c: m.c,
    now,
    ph: m.ph,
    t0: m.t0,
    end: m.end,
    cars: m.cars.map((c, k) => ({
      x: r2(c.x), z: r2(c.z), h: r2(c.h), vx: r2(c.vx), vz: r2(c.vz), w: r2(c.w), sl: r2(c.slip),
      dr: c.fire ? 2 : c.drifting ? 1 : 0, bo: c.boosting ? 1 : 0, lap: c.lap, d: Math.round(c.dist * 10) / 10, sc: Math.round(c.score), t: m.rep[k], done: c.done,
    })),
    fin: [...m.fin],
    bots: [...m.bots],
    lk: m.lk ? [...m.lk] : undefined,
  };
}

/* ---------------- the browser's side ---------------- */

export class DriftLiveClient {
  seat: number;
  offset = 0;
  rtt = 160;
  private bestRtt = Infinity;
  private syncs = 0;
  private lastSync = -1e9;
  private lastRep = -1e9;
  snap: LiveSnap | null = null;
  snapLocal = 0;
  out: LiveIn[] = [];
  sentDone = false;
  /** My garage pick (body × 8 + paint), sent until the table has it. */
  look: number;
  private lastLook = -1e9;
  constructor(seat: number, look = 0) {
    this.seat = seat;
    this.look = look;
  }
  serverNow(local: number) {
    return local + this.offset;
  }
  onMsg(d: LiveOut, local: number) {
    if (d.k === "sync") {
      const rtt = local - d.c;
      const off = d.s - (d.c + rtt / 2);
      if (rtt <= this.bestRtt * 1.25 || this.syncs < 3) {
        this.bestRtt = Math.min(this.bestRtt, rtt);
        this.rtt = rtt;
        this.offset = this.syncs === 0 ? off : this.offset * 0.6 + off * 0.4;
      }
      this.syncs++;
      return;
    }
    if (this.syncs === 0) this.offset = d.now - local;
    this.snap = d;
    this.snapLocal = local;
  }
  /** Syncs, and my car 15 times a second. */
  pump(local: number, c: Car) {
    const sn = this.snap;
    if ((!sn || (sn.ph === "grid" && sn.lk?.[this.seat] !== this.look)) && local - this.lastLook > 700) {
      this.lastLook = local;
      this.out.push({ k: "car", v: this.look });
    }
    if (local - this.lastSync > (this.syncs < 5 ? 300 : 4000)) {
      this.lastSync = local;
      this.out.push({ k: "sync", c: local });
    }
    if (local - this.lastRep >= 1000 / LIVE_HZ) {
      this.lastRep = local;
      this.out.push({ k: "p", x: r2(c.x), z: r2(c.z), h: r2(c.h), vx: r2(c.vx), vz: r2(c.vz), w: r2(c.w), sl: r2(c.slip), dr: c.fire ? 2 : c.drifting ? 1 : 0, bo: c.boosting ? 1 : 0, lap: c.lap, d: Math.round(c.dist * 10) / 10, sc: Math.round(c.score), t: Math.round(this.serverNow(local)) });
    }
    if (c.done !== null && !this.sentDone) {
      this.sentDone = true;
      this.out.push({ k: "done", time: c.done, sc: Math.round(c.score + c.combo * c.mult) });
    }
  }
  /** Put the other cars where they are now: their last state moved on by their speed (at most half a second). */
  place(local: number, cars: Car[], dt: number) {
    const sn = this.snap;
    if (!sn) return;
    const ahead = Math.min(0.5, Math.max(0, (local - this.snapLocal) / 1000 + this.rtt / 2000));
    sn.cars.forEach((p, k) => {
      if (k === this.seat) return;
      const c = cars[k];
      if (!c) return;
      const tx = p.x + p.vx * ahead;
      const tz = p.z + p.vz * ahead;
      const far = Math.hypot(tx - c.x, tz - c.z) > 12;
      const kk = far ? 1 : 1 - Math.exp(-dt * 12);
      c.x += (tx - c.x) * kk;
      c.z += (tz - c.z) * kk;
      let dh = p.h + p.w * ahead - c.h;
      dh = Math.atan2(Math.sin(dh), Math.cos(dh));
      c.h += dh * kk;
      c.vx = p.vx;
      c.vz = p.vz;
      c.w = p.w;
      c.slip = p.sl;
      c.drifting = p.dr >= 1;
      c.fire = p.dr === 2;
      c.boosting = p.bo === 1;
      c.lap = p.lap;
      c.dist = p.d;
      c.score = p.sc;
      c.done = p.done;
    });
  }
  /** Race order from the table (finishers first), with my own distance mixed in live. */
  order(me: Car): number[] {
    const sn = this.snap;
    if (!sn) return [];
    const cars = sn.cars.map((c, k) => (k === this.seat ? { done: me.done, dist: me.dist } : { done: c.done, dist: c.d }));
    return standingsOf({ cars, fin: sn.fin });
  }
}

/** One step of my own car online: drive it, then bump it off the others (they move on their own screens). */
export function stepMine(R: Race, me: number, inp: Parameters<typeof stepCar>[2]) {
  if (R.started) R.time += STEP;
  stepCar(R, R.cars[me], inp);
  for (let k = 0; k < R.cars.length; k++) if (k !== me) bumpOnly(R, R.cars[me], R.cars[k]);
}
