/**
 * Mini Golf party (stage 2): up to 8 balls on the same hole at once, each player putting whenever their ball is
 * still. Balls knock each other about, a ? box can hold a sabotage item, every hole has a timer, and Hops'
 * bots fill empty seats. The same code runs on the tables Worker (online, it is the referee) and in the page
 * (offline "vs Hops" party), so it is deterministic: no Math.random, its own seeded generator (`rs`), whole
 * ticks, and everything in plain JSON so the table can save it.
 */
import { HEDGEROW_PARK } from "./hedgerowPark";
import { COURSES, isCourse, type CourseId } from "./courses";
import { bestShot, distField, type Field } from "./brain";
import {
  ANG,
  BALL_R,
  HZ,
  POW,
  ballLift,
  heightAt,
  rampLift,
  launch,
  nearest,
  nearestAt,
  topAt,
  stepBall,
  validShot,
  type BallState,
  type Hole,
  type Item,
} from "./engine";

export const COURSE: Hole[] = HEDGEROW_PARK;
/** The holes of a party's course (Lily Lake unless it says otherwise). */
export const courseOf = (p: { c?: CourseId }): Hole[] => COURSES[isCourse(p.c) ? p.c : "lily"].holes;
export const PARTY_MAX = 8;
/** Strokes before the ball is picked up. */
export const PARTY_STROKES = 8;
const INTRO_S = 3;
const BETWEEN_S = 6;
/** Seconds to play a hole: a base plus some per par. */
export const holeSeconds = (par: number) => 45 + 15 * par;
const FREEZE_S = 6;
const FOG_S = 10;
const GUST_V = 2.6;
const TINY_S = 12;
const E_BALL = 0.92;

export type Sabotage = "freeze" | "gust" | "fog" | "swap" | "mud" | "tiny";
export type PItem = Item | Sabotage;
export const SABOTAGE: Sabotage[] = ["freeze", "gust", "fog", "swap", "mud", "tiny"];
/** Items armed for the next putt (the others are used straight away). */
export const ARMED: PItem[] = ["ghost", "magnet", "sticky"];
const BAG = 3;

export type PBall = {
  /** Where the ball rests (or where it was struck from, while it rolls). */
  x: number;
  y: number;
  roll: BallState | null;
  /** The roll is the player's own putt (else a knock or a gust: no penalty in the water). */
  shot: boolean;
  /** Where the last putt started (water puts it back, a Mulligan too). */
  from: { x: number; y: number; cur: number } | null;
  /** Where it rested before it was knocked (water from a knock puts it back here). */
  rest: { x: number; y: number } | null;
  cur: number;
  done: boolean;
  holed: boolean;
  items: PItem[];
  armed: PItem | null;
  took: boolean;
  /** Ticks until which the ball can't be putted (Freeze) / the aim arrow is hidden (Fog). */
  frozen: number;
  fog: number;
  /** Mud: the next putt dies quickly (it rolls as if Sticky). */
  mud: boolean;
  /** Tiny Cup: until this tick the cup is small for this ball. */
  tiny: number;
  /** Bots: the tick they putt at. */
  botAt: number;
};

export type PEvKind = "shot" | "cup" | "water" | "knock" | "box" | "use" | "picked" | "timeout" | "full";
export type PEv = { id: number; t: number; s: number; e: PEvKind; v?: string | number; to?: number };

export type Party = {
  n: number;
  holes: number[];
  i: number;
  tick: number;
  phase: "intro" | "play" | "between" | "done";
  phaseEnd: number;
  balls: PBall[];
  /** Strokes per seat per hole played. */
  strokes: number[][];
  bots: boolean[];
  /** Bots: how far off their aim (ANG units) and power (fraction) can be. */
  skill: { aim: number; pow: number }[];
  rs: number;
  ev: PEv[];
  evId: number;
  /** Which course. */
  c: CourseId;
  /** The tick a bot last planned a putt: one plan per 8 ticks (a table step), so two bots never stall the same step. */
  plan?: number;
};

/* ---------------- helpers ---------------- */

function rnd(p: Party): number {
  p.rs = (p.rs + 0x6d2b79f5) >>> 0;
  let t = p.rs;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
function note(p: Party, s: number, e: PEvKind, v?: string | number, to?: number) {
  p.ev.push({ id: ++p.evId, t: p.tick, s, e, v, to });
  if (p.ev.length > 48) p.ev.splice(0, p.ev.length - 48);
}
export const holeOf = (p: Party) => courseOf(p)[p.holes[Math.min(p.i, p.holes.length - 1)]];
export const ballPos = (b: PBall) => (b.roll ? { x: b.roll.x, y: b.roll.y } : { x: b.x, y: b.y });
export const totalOf = (p: Party, s: number) => p.strokes[s].reduce((a, b) => a + b, 0);

/** Where seat k of n starts on a hole: a row of up to four across the tee, a second row behind. */
export function teeSpot(h: Hole, k: number, n: number) {
  const row = Math.floor(k / 4);
  const inRow = Math.min(4, n - row * 4);
  const col = k % 4;
  const x = h.tee.x + (col - (inRow - 1) / 2) * 0.48;
  const y = h.tee.y - row * 0.5;
  return onGreen(h, x, y, h.tee.x, h.tee.y, 0.05) ? { x, y } : { x: h.tee.x, y: h.tee.y };
}

/** A ball can sit at (x, y): on the green, and (levels) on the same level as (fx, fy). */
function onGreen(h: Hole, x: number, y: number, fx: number, fy: number, m = 0) {
  if (!h.lz) return nearest(h, x, y).d < -BALL_R - m;
  const z = topAt(h, fx, fy);
  return Math.abs(topAt(h, x, y) - z) < 0.05 && nearestAt(h, x, y, z).d < -BALL_R - m;
}

const fields = new Map<string, Field>();
function fieldOf(p: Party, idx: number): Field {
  const key = `${p.c}:${idx}`;
  let f = fields.get(key);
  if (!f) {
    f = distField(courseOf(p)[idx]);
    fields.set(key, f);
  }
  return f;
}

/* ---------------- a party ---------------- */

export function newParty(n: number, holes: number[], seed: number, bots: boolean[], c: CourseId = "lily"): Party {
  const p: Party = {
    n,
    holes,
    i: 0,
    tick: 0,
    phase: "intro",
    phaseEnd: INTRO_S * HZ,
    balls: [],
    strokes: Array.from({ length: n }, () => []),
    bots: bots.slice(0, n),
    skill: [],
    rs: seed >>> 0 || 1,
    ev: [],
    evId: 0,
    c: isCourse(c) ? c : "lily",
  };
  for (let s = 0; s < n; s++) p.skill.push({ aim: 8 + Math.floor(rnd(p) * 22), pow: 0.03 + rnd(p) * 0.07 });
  setHole(p);
  return p;
}

function setHole(p: Party) {
  const h = holeOf(p);
  p.balls = Array.from({ length: p.n }, (_, k) => {
    const old = p.balls[k];
    const t = teeSpot(h, k, p.n);
    return {
      x: t.x,
      y: t.y,
      roll: null,
      shot: false,
      from: null,
      rest: null,
      cur: 0,
      done: false,
      holed: false,
      items: old ? old.items : [],
      armed: null,
      took: false,
      frozen: 0,
      fog: 0,
      mud: false,
      tiny: 0,
      botAt: -1,
    };
  });
}

/** A seat putts. Returns false if it can't right now. */
export function shoot(p: Party, s: number, a: number, pw: number, item: PItem | null = null): boolean {
  const b = p.balls[s];
  if (!b || p.phase !== "play" || b.done || b.roll || b.frozen > p.tick) return false;
  const shot = { a: Math.round(a), p: Math.round(pw), t: p.tick };
  if (!validShot(shot)) return false;
  let it: Item | null = null;
  if (b.mud) {
    // muddy: this putt dies quickly, whatever was armed (that item stays in the bag)
    it = "sticky";
    b.mud = false;
  } else if (item) {
    const k = b.items.indexOf(item);
    if (k < 0 || !ARMED.includes(item)) return false;
    b.items.splice(k, 1);
    it = item as Item;
  }
  b.from = { x: b.x, y: b.y, cur: b.cur };
  b.cur++;
  b.roll = launch(b.x, b.y, { ...shot, item: it }, b.took, holeOf(p));
  if (b.tiny > p.tick) b.roll.small = true;
  b.shot = true;
  b.rest = null;
  b.armed = null;
  note(p, s, "shot", pw);
  return true;
}

/** Use an item straight away (Mulligan and the sabotage ones). Returns false if it can't be used now. */
export function playItem(p: Party, s: number, item: PItem): boolean {
  const b = p.balls[s];
  if (!b || p.phase !== "play" || b.done) return false;
  const k = b.items.indexOf(item);
  if (k < 0) return false;
  const h = holeOf(p);
  const rivals = p.balls.map((r, i) => ({ r, i })).filter(({ r, i }) => i !== s && !r.done);
  if (item === "mulligan") {
    if (b.roll || !b.from) return false;
    b.x = b.from.x;
    b.y = b.from.y;
    b.cur = b.from.cur;
    b.from = null;
  } else if (item === "freeze") {
    // the rival doing best (fewest strokes so far, then fewest on this hole)
    const t = rivals.sort((A, B) => totalOf(p, A.i) + A.r.cur - (totalOf(p, B.i) + B.r.cur))[0];
    if (!t) return false;
    t.r.frozen = p.tick + FREEZE_S * HZ;
    // the ice stops it where it is
    if (t.r.roll) settle(p, t.i, "stop");
    note(p, s, "use", item, t.i);
    b.items.splice(k, 1);
    return true;
  } else if (item === "gust") {
    if (!rivals.length) return false;
    const ang = rnd(p) * Math.PI * 2;
    const gx = Math.cos(ang) * GUST_V;
    const gy = Math.sin(ang) * GUST_V;
    for (const { r } of rivals) {
      if (r.frozen > p.tick) continue;
      if (!r.roll) wake(r, holeOf(p));
      r.roll!.vx += gx;
      r.roll!.vy += gy;
    }
    note(p, s, "use", item, Math.round((ang * 180) / Math.PI));
    b.items.splice(k, 1);
    return true;
  } else if (item === "fog") {
    if (!rivals.length) return false;
    for (const { r } of rivals) r.fog = p.tick + FOG_S * HZ;
  } else if (item === "mud") {
    if (!rivals.length) return false;
    for (const { r } of rivals) r.mud = true;
  } else if (item === "tiny") {
    if (!rivals.length) return false;
    for (const { r } of rivals) {
      r.tiny = p.tick + TINY_S * HZ;
      if (r.roll) r.roll.small = true;
    }
  } else if (item === "swap") {
    // swap with the still rival nearest the cup, if they're nearer than me
    if (b.roll) return false;
    const d = (x: number, y: number) => Math.hypot(x - h.cup.x, y - h.cup.y);
    const t = rivals.filter(({ r }) => !r.roll).sort((A, B) => d(A.r.x, A.r.y) - d(B.r.x, B.r.y))[0];
    if (!t || d(t.r.x, t.r.y) >= d(b.x, b.y)) return false;
    [b.x, t.r.x] = [t.r.x, b.x];
    [b.y, t.r.y] = [t.r.y, b.y];
    note(p, s, "use", item, t.i);
    b.items.splice(k, 1);
    return true;
  } else if (ARMED.includes(item)) {
    // armed items: switch on (or off) for the next putt
    b.armed = b.armed === item ? null : item;
    return true;
  } else return false;
  b.items.splice(k, 1);
  note(p, s, "use", item);
  return true;
}

/** A still ball starts moving (knocked or blown): no stroke, and water puts it back where it was. */
function wake(b: PBall, h: Hole) {
  b.roll = launch(b.x, b.y, { a: 0, p: 1, t: 0 }, b.took, h);
  b.roll.vx = 0;
  b.roll.vy = 0;
  b.shot = false;
  b.rest = { x: b.x, y: b.y };
}

function grant(p: Party, s: number) {
  const b = p.balls[s];
  // the party pool has the sabotage items too
  const r = rnd(p);
  const it: PItem = r < 0.12 ? "ghost" : r < 0.24 ? "magnet" : r < 0.32 ? "sticky" : r < 0.4 ? "mulligan" : r < 0.52 ? "freeze" : r < 0.64 ? "gust" : r < 0.74 ? "fog" : r < 0.83 ? "swap" : r < 0.92 ? "mud" : "tiny";
  if (b.items.length >= BAG) {
    note(p, s, "full");
    return;
  }
  b.items.push(it);
  note(p, s, "box", it);
}

function settle(p: Party, s: number, r: "cup" | "water" | "stop") {
  const b = p.balls[s];
  const roll = b.roll!;
  b.roll = null;
  if (r === "cup") {
    b.x = roll.x;
    b.y = roll.y;
    b.holed = b.done = true;
    p.strokes[s][p.i] = b.cur;
    note(p, s, "cup", b.cur);
    return;
  }
  if (r === "water") {
    if (b.shot && b.from) {
      b.x = b.from.x;
      b.y = b.from.y;
      b.cur++;
    } else if (b.rest) {
      b.x = b.rest.x;
      b.y = b.rest.y;
    }
    note(p, s, "water", roll.events.some((e) => e.e === "fall") ? "fall" : undefined);
  } else {
    b.x = roll.x;
    b.y = roll.y;
  }
  b.rest = null;
  b.shot = false;
  if (b.cur >= PARTY_STROKES) {
    b.done = true;
    p.strokes[s][p.i] = PARTY_STROKES;
    note(p, s, "picked");
  }
  if (p.bots[s] && !b.done) b.botAt = p.tick + Math.round((1.4 + rnd(p) * 1.8) * HZ);
}

/** Balls that touch bounce off each other (equal weight), unless one is a Ghost ball. A frozen ball is stuck in its ice:
 * the other one bounces off it. `prev` = where each ball was at the start of the tick, so fast balls that would pass
 * between two ticks still meet. Still balls that end up on top of each other (a reset, a swap) are eased apart. */
function knocks(p: Party, prev: { x: number; y: number }[]) {
  const n = p.balls.length;
  const min = BALL_R * 2;
  const h = holeOf(p);
  for (let i = 0; i < n; i++)
    for (let j = i + 1; j < n; j++) {
      const A = p.balls[i];
      const B = p.balls[j];
      if (A.done || B.done) continue;
      // a ball in the air flies over the others; on a hole with levels, balls only meet on the same level
      if ((A.roll?.air ?? 0) > 0 || (B.roll?.air ?? 0) > 0) continue;
      if (h.lz) {
        if (A.roll?.fly || B.roll?.fly) continue;
        const za = A.roll ? A.roll.z : topAt(h, A.x, A.y);
        const zb = B.roll ? B.roll.z : topAt(h, B.x, B.y);
        if (Math.abs(za - zb) > 0.3) continue;
      }
      const a = ballPos(A);
      const b = ballPos(B);
      let dx = b.x - a.x;
      let dy = b.y - a.y;
      let d = Math.hypot(dx, dy);
      if (!A.roll && !B.roll) {
        // two still balls overlapping: ease them apart (no speed), each staying on the green
        if (d >= min - 1e-4) continue;
        if (d < 1e-6) {
          dx = 1;
          dy = 0;
          d = 1e-6;
        }
        const ux = dx / d;
        const uy = dy / d;
        const gap = min - d + 0.002;
        const okA = A.frozen <= p.tick && onGreen(h, A.x - ux * gap, A.y - uy * gap, A.x, A.y);
        const okB = B.frozen <= p.tick && onGreen(h, B.x + ux * gap, B.y + uy * gap, B.x, B.y);
        const sa = okA && okB ? 0.5 : okA ? 1 : 0;
        const sb = okA && okB ? 0.5 : okB ? 1 : 0;
        A.x -= ux * gap * sa;
        A.y -= uy * gap * sa;
        B.x += ux * gap * sb;
        B.y += uy * gap * sb;
        continue;
      }
      if (A.roll?.item === "ghost" || B.roll?.item === "ghost") continue;
      let ax = a.x;
      let ay = a.y;
      let bx = b.x;
      let by = b.y;
      if (d >= min) {
        // did they pass through each other during the tick? find the moment they first touched
        const r0x = prev[j].x - prev[i].x;
        const r0y = prev[j].y - prev[i].y;
        const drx = dx - r0x;
        const dry = dy - r0y;
        const qa = drx * drx + dry * dry;
        const qb = 2 * (r0x * drx + r0y * dry);
        const qc = r0x * r0x + r0y * r0y - min * min;
        if (qa < 1e-12 || qc < 0) continue;
        const disc = qb * qb - 4 * qa * qc;
        if (disc < 0) continue;
        const t = (-qb - Math.sqrt(disc)) / (2 * qa);
        if (t < 0 || t > 1) continue;
        ax = prev[i].x + (a.x - prev[i].x) * t;
        ay = prev[i].y + (a.y - prev[i].y) * t;
        bx = prev[j].x + (b.x - prev[j].x) * t;
        by = prev[j].y + (b.y - prev[j].y) * t;
        dx = bx - ax;
        dy = by - ay;
        d = Math.hypot(dx, dy);
      }
      d = d || 1e-6;
      dx /= d;
      dy /= d;
      const avx = A.roll ? A.roll.vx : 0;
      const avy = A.roll ? A.roll.vy : 0;
      const bvx = B.roll ? B.roll.vx : 0;
      const bvy = B.roll ? B.roll.vy : 0;
      const rel = (avx - bvx) * dx + (avy - bvy) * dy;
      if (rel <= 0) continue;
      const fa = A.frozen > p.tick;
      const fb = B.frozen > p.tick;
      if (fa && fb) continue;
      if (!fa && !A.roll) wake(A, h);
      if (!fb && !B.roll) wake(B, h);
      // where they touch, then pulled apart; a frozen ball doesn't move
      const push = Math.max(0, min - d);
      const ka = fa ? 0 : fb ? 1 : 0.5;
      const kb = fb ? 0 : fa ? 1 : 0.5;
      if (A.roll) {
        A.roll.x = ax - dx * push * ka;
        A.roll.y = ay - dy * push * ka;
      }
      if (B.roll) {
        B.roll.x = bx + dx * push * kb;
        B.roll.y = by + dy * push * kb;
      }
      // trade the push along the line between them (all of it bounces back off ice)
      const jv = (1 + E_BALL) * rel;
      if (A.roll && !fa) {
        A.roll.vx -= dx * jv * ka;
        A.roll.vy -= dy * jv * ka;
        A.roll.still = 0;
      }
      if (B.roll && !fb) {
        B.roll.vx += dx * jv * kb;
        B.roll.vy += dy * jv * kb;
        B.roll.still = 0;
      }
      if (rel > 0.6) note(p, i, "knock", Math.round(rel * 10) / 10, j);
    }
}

/** Bots: plan a putt with Hops' brain, then miss by a human amount; use an item now and then. */
function botTurn(p: Party, s: number) {
  const b = p.balls[s];
  const hIdx = p.holes[p.i];
  const h = courseOf(p)[hIdx];
  // sabotage first, if holding some
  const sab = b.items.find((it) => SABOTAGE.includes(it as Sabotage));
  if (sab && rnd(p) < 0.6 && playItem(p, s, sab)) {
    b.botAt = p.tick + Math.round(0.8 * HZ);
    return;
  }
  // hilly holes (many surface pieces) roll slower: search fewer putts so the table never stalls long on a bot's turn
  const n = h.segs.length;
  const c = bestShot(h, fieldOf(p, hIdx), b.x, b.y, p.tick, { angles: n > 12 ? 28 : n > 6 ? 36 : 48, powers: n > 12 ? 7 : n > 6 ? 8 : 9, jitter: 7, tries: 1 });
  const sk = p.skill[s];
  const a = (c.a + Math.round((rnd(p) * 2 - 1) * sk.aim) + ANG) % ANG;
  const pw = Math.max(1, Math.min(POW, Math.round(c.p * (1 + (rnd(p) * 2 - 1) * sk.pow))));
  let item: PItem | null = null;
  const near = Math.hypot(b.x - h.cup.x, b.y - h.cup.y) < 5;
  if (near && b.items.includes("magnet")) item = "magnet";
  else if ((h.millsC.length || h.movers?.length) && b.items.includes("ghost")) item = "ghost";
  shoot(p, s, a, pw, item);
}

/** Move the party on one tick. */
export function stepParty(p: Party) {
  const t = p.tick;
  if (p.phase === "intro" && t >= p.phaseEnd) {
    p.phase = "play";
    p.phaseEnd = t + holeSeconds(holeOf(p).par) * HZ;
    p.balls.forEach((b, s) => {
      if (p.bots[s]) b.botAt = t + Math.round((0.6 + rnd(p) * 2.2) * HZ);
    });
  } else if (p.phase === "between" && t >= p.phaseEnd) {
    p.i++;
    if (p.i >= p.holes.length) {
      p.phase = "done";
      p.i = p.holes.length;
    } else {
      setHole(p);
      p.phase = "intro";
      p.phaseEnd = t + INTRO_S * HZ;
    }
  }
  if (p.phase === "play") {
    const h = holeOf(p);
    for (let s = 0; s < p.n; s++) {
      const b = p.balls[s];
      if (p.bots[s] && !b.done && !b.roll && b.frozen <= t && b.botAt >= 0 && t >= b.botAt && t - (p.plan ?? -99) >= 8) {
        p.plan = t;
        b.botAt = -1;
        botTurn(p, s);
      }
    }
    const prev = p.balls.map(ballPos);
    for (let s = 0; s < p.n; s++) {
      const b = p.balls[s];
      if (!b.roll) continue;
      const r = stepBall(h, b.roll, t);
      b.roll.k++;
      // keep the saved state small: the party doesn't need each roll's event list
      if (!r && b.roll.events.length > 4) b.roll.events.length = 0;
      if (b.roll.box >= 0 && !b.took) {
        b.took = true;
        b.roll.taken = true;
        grant(p, s);
      }
      if (r) settle(p, s, r);
    }
    knocks(p, prev);
    const allDone = p.balls.every((b) => b.done);
    if (allDone || t >= p.phaseEnd) {
      p.balls.forEach((b, s) => {
        if (b.done) return;
        b.roll = null;
        b.done = true;
        p.strokes[s][p.i] = Math.min(PARTY_STROKES, b.cur + 2);
        note(p, s, "timeout");
      });
      p.phase = "between";
      p.phaseEnd = t + BETWEEN_S * HZ;
    }
  }
  p.tick++;
}

/** Bring the party up to tick `to` (at most `cap` ticks in one go). */
export function advance(p: Party, to: number, cap = HZ * 2) {
  let n = 0;
  while (p.tick < to && n++ < cap && p.phase !== "done") stepParty(p);
  if (p.phase === "done" && p.tick < to) p.tick = to;
}

/** Final places: seats ordered by total strokes; the winner is the only lowest (else a draw). */
export function partyResult(p: Party): { winner: number | "draw" } | null {
  if (p.phase !== "done") return null;
  const tot = p.strokes.map((_, s) => totalOf(p, s));
  const best = Math.min(...tot);
  const w = tot.flatMap((v, s) => (v === best ? [s] : []));
  return { winner: w.length === 1 ? w[0] : "draw" };
}

/* ---------------- what a screen needs ---------------- */

export type PartySnap = {
  /** The course. */
  c: CourseId;
  t: number;
  ph: Party["phase"];
  pe: number;
  i: number;
  holes: number[];
  /** Per seat: x, y, height, flags (1 moving, 2 done, 4 holed, 8 frozen, 16 ghost ball), strokes this hole. */
  b: number[][];
  st: number[][];
  /** My bag, armed item, fogged until, muddy next putt, small cup until. */
  my: { items: PItem[]; armed: PItem | null; fog: number; mud?: boolean; tiny?: number } | null;
  ev: PEv[];
};

export function partySnap(p: Party, seat: number, evFrom = 0): PartySnap {
  const h = holeOf(p);
  const me = p.balls[seat];
  return {
    c: p.c,
    t: p.tick,
    ph: p.phase,
    pe: p.phaseEnd,
    i: p.i,
    holes: p.holes,
    b: p.balls.map((b) => {
      const q = ballPos(b);
      const f = (b.roll ? 1 : 0) | (b.done ? 2 : 0) | (b.holed ? 4 : 0) | (b.frozen > p.tick ? 8 : 0) | (b.roll?.item === "ghost" ? 16 : 0);
      return [Math.round(q.x * 1000) / 1000, Math.round(q.y * 1000) / 1000, Math.round((heightAt(h, q.x, q.y) + (b.roll ? ballLift(h, b.roll) : rampLift(h, q.x, q.y))) * 1000) / 1000, f, b.cur];
    }),
    st: p.strokes,
    my: me ? { items: me.items, armed: me.armed, fog: me.fog, mud: me.mud, tiny: me.tiny } : null,
    ev: p.ev.filter((e) => e.id > evFrom),
  };
}
