/**
 * Escape room for two: the shared state and its rules. Plain TypeScript (runs in the tables Worker and the browser).
 *
 * Two people, two rooms side by side (room 0 and room 1, one per seat). Each room's locks are opened with clues that
 * only the other room can see, so the pair has to talk. Things go between the rooms through the hatch in the shared
 * wall. The table keeps the state (what's open, who holds what, what's in the hatch, the chat, hints used) and checks
 * every answer; each browser draws its own room from it.
 *
 * A case is data (cases.ts): locks with their answers and what opening them gives, items, and the final step (both
 * turn their door handles within a few seconds of each other).
 */
import { CASES, type CaseDef, type LockDef, type Room } from "./cases";

export const HATCH_MAX = 4;
export const CHAT_MAX = 40;
export const TOGETHER_MS = 5000;
/** Hard cases (`CaseDef.hard`): wrong codes in a row before a lock rests, and for how long */
export const LOCKOUT_TRIES = 3;
export const LOCKOUT_MS = 20_000;
/** Hard cases: a lock's hints open this long after it can first be worked, and each hint shown adds this to the time */
export const HINT_DELAY_MS = 180_000;
export const HINT_COST_MS = 120_000;
/** Cases 1–3: each hint shown adds this to the time (the boards would otherwise reward hints) */
export const HINT_COST_EASY_MS = 60_000;
/** Solo: turning one room's door handle holds it this long while you get to the other room's */
export const SOLO_PULL_MS = 15_000;

/** What the code pad can send: digits, a clock's colon, compass points, lever arrows and the dial symbols. */
export const TELL = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", ":", "N", "E", "S", "W", "U", "D", "moon", "star", "club", "diamond", "heart", "spade", "crown", "eye", "sun", "feather"] as const;
export const TELL_MAX = 8;
export type Msg = { s: number; t: number; m: string } | { s: number; t: number; p: number } | { s: number; t: number; d: string[] };
export type ErState = {
  c: string;
  /** opened locks / set flags */
  f: string[];
  /** items held per seat */
  inv: [string[], string[]];
  /** items waiting in the hatch, with the seat that put them in */
  hatch: { i: string; by: number }[];
  /** items used up */
  used: string[];
  chat: Msg[];
  /** hints shown per lock (0–3), shared */
  hints: Record<string, number>;
  /** wrong tries per lock (for the end card) */
  tries: Record<string, number>;
  /** when each seat last turned the final handle (epoch ms, 0 = not) */
  pull: [number, number];
  t0: number;
  /** finish time (epoch ms) or 0 */
  done: number;
  /** bumps on every change, so pages can tell a fresh state */
  v: number;
  /** a quick-match table (two strangers): no free text, only pings and the code pad */
  q?: 1;
  /** solo: one person plays both rooms; every message says which room it acts in (`r`) */
  solo?: 1;
  /** the boards' answer, set by the table once the escape is written down: "on" counted, "again" someone at the
   *  table had escaped this case before, "guest" nobody signed in */
  rec?: "on" | "again" | "guest";
  /* hard cases only (absent in the others, so their state is exactly as before) */
  /** wrong codes in a row per lock */
  miss?: Record<string, number>;
  /** a resting lock: until when (table time, epoch ms) */
  out?: Record<string, number>;
  /** when each lock could first be worked (its hints open HINT_DELAY_MS later) */
  seen?: Record<string, number>;
  /** the table's time at this state's last change: pages turn `out`/`seen` into their own clock with it */
  at?: number;
};

export type ErIn =
  | { k: "try"; l: string; v: string }
  | { k: "use"; i: string; on: string }
  | { k: "hatch"; i: string }
  | { k: "take"; i: string }
  /** sent by pages before 18 Nov 2026; refused (typing goes through the table chat) */
  | { k: "say"; m: string }
  | { k: "ping"; p: number }
  | { k: "tell"; d: string[] }
  | { k: "hint"; l: string }
  | { k: "combine"; a: string; b: string }
  | { k: "pull" };

/** `wait`: the lock is resting after too many wrong codes (`ms` left); `made`: two items became one */
export type ErReply = { k: "no"; l: string } | { k: "yes"; l: string } | { k: "wait"; l: string; ms: number } | { k: "made"; i: string } | null;

export const caseOf = (id: string): CaseDef => CASES.find((c) => c.id === id) ?? CASES[0];

export function newState(caseId: string, now: number): ErState {
  const c = caseOf(caseId);
  const s: ErState = { c: c.id, f: [], inv: [[...(c.start?.[0] ?? [])], [...(c.start?.[1] ?? [])]], hatch: [], used: [], chat: [], hints: {}, tries: {}, pull: [0, 0], t0: now, done: 0, v: 1 };
  if (c.hard) {
    Object.assign(s, { miss: {}, out: {}, seen: {}, at: now });
    markSeen(s, c, now);
  }
  return s;
}

const has = (s: ErState, flag: string) => s.f.includes(flag);
/** Every flag a lock needs is set (and none of the ones it must not have). */
export const ready = (s: ErState, l: LockDef) => (l.needs ?? []).every((f) => has(s, f));
export const open = (s: ErState, id: string) => has(s, id);
/** A seat is in the shared room (cases with one) once its way in is open. */
export const inShared = (s: ErState, c: CaseDef, seat: number) => !!c.shared && has(s, c.shared.enter[seat]);
/** The seat can work this lock: its own room's, or the shared room's once inside (and the lock isn't the other seat's). */
export const canWork = (s: ErState, c: CaseDef, l: LockDef, seat: number) =>
  l.room === 2 ? inShared(s, c, seat) && (l.seat === undefined || l.seat === seat) : l.room === seat;
/** The time on the end card and the boards = the real time plus a cost per hint shown (2:00 on hard cases, 1:00 on the others). */
export const hintCost = (c: CaseDef) => (c.hard ? HINT_COST_MS : HINT_COST_EASY_MS);
export const penaltyMs = (s: ErState) => hintsUsed(s) * hintCost(caseOf(s.c));
export const finalMs = (s: ErState) => (s.done ? s.done - s.t0 : 0) + penaltyMs(s);
/** Hard cases: when a lock's hints open (table time), or 0 if it can't be worked yet. */
export const hintsAt = (s: ErState, l: LockDef) => (s.seen?.[l.id] ? s.seen[l.id] + HINT_DELAY_MS : 0);
/** Two items that make a third, in either order. */
export const comboOf = (c: CaseDef, a: string, b: string) =>
  c.combos?.find((x) => (x.a === a && x.b === b) || (x.a === b && x.b === a));

/** Hard cases: note the moment each lock first becomes workable (its needs met, and for the shared room, someone inside). */
function markSeen(s: ErState, c: CaseDef, now: number) {
  if (!s.seen) return;
  for (const l of c.locks) {
    if (s.seen[l.id] || has(s, l.id) || !ready(s, l)) continue;
    if (l.room === 2 && !inShared(s, c, 0) && !inShared(s, c, 1)) continue;
    s.seen[l.id] = now;
  }
}

/** Normalise an answer the way the lock reads it (digits, letters, directions…). */
export const norm = (v: unknown) => (typeof v === "string" ? v.toUpperCase().replace(/[^0-9A-Z:]/g, "").slice(0, 16) : "");

function give(s: ErState, l: LockDef, seat: Room) {
  s.f.push(l.id);
  for (const f of l.sets ?? []) if (!s.f.includes(f)) s.f.push(f);
  const to = l.giveTo ?? (l.room === 2 ? seat : l.room);
  for (const i of l.gives ?? []) if (!s.inv[to].includes(i)) s.inv[to].push(i);
}

/** Apply a player's message. Returns a private reply (right/wrong answer) or null. Mutates `s`. */
export function input(s: ErState, seat: number, d: unknown, now: number): ErReply {
  const m = d as Partial<ErIn> & Record<string, unknown>;
  if (!m || typeof m !== "object") return null;
  // solo: the one player says which room (seat) they act in
  if (s.solo) seat = m.r === 0 || m.r === 1 ? m.r : -1;
  if (seat !== 0 && seat !== 1) return null;
  const c = caseOf(s.c);
  const me = seat as 0 | 1;
  const bump = () => {
    s.v++;
    if (c.hard) {
      s.at = now;
      markSeen(s, c, now);
    }
  };
  const said = (msg: Msg) => {
    s.chat.push(msg);
    if (s.chat.length > CHAT_MAX) s.chat.splice(0, s.chat.length - CHAT_MAX);
    bump();
  };
  if (m.k === "tell" && Array.isArray(m.d)) {
    const d = (m.d as unknown[]).slice(0, TELL_MAX).filter((x): x is string => typeof x === "string" && (TELL as readonly string[]).includes(x));
    if (d.length) said({ s: me, t: now, d });
    return null;
  }
  // typed text goes through the table's moderated chat (filter, log, reports), never through the game state
  if (m.k === "say") return null;
  if (m.k === "ping" && Number.isInteger(m.p) && (m.p as number) >= 0 && (m.p as number) < 12) {
    s.chat.push({ s: me, t: now, p: m.p as number });
    if (s.chat.length > CHAT_MAX) s.chat.splice(0, s.chat.length - CHAT_MAX);
    bump();
    return null;
  }
  if (s.done) return null;
  if (m.k === "try" && typeof m.l === "string") {
    const l = c.locks.find((x) => x.id === m.l);
    if (!l || !canWork(s, c, l, me) || l.kind === "item" || open(s, l.id) || !ready(s, l)) return null;
    // a resting lock takes nothing, not even the right code (checked here on the table, never only on the page)
    const rest = (s.out?.[l.id] ?? 0) - now;
    if (rest > 0) return { k: "wait", l: l.id, ms: rest };
    if (norm(m.v) === norm(l.answer)) {
      if (s.miss) delete s.miss[l.id];
      give(s, l, me);
      bump();
      return { k: "yes", l: l.id };
    }
    s.tries[l.id] = (s.tries[l.id] ?? 0) + 1;
    if (s.miss && s.out) {
      const n = (s.miss[l.id] ?? 0) + 1;
      if (n >= LOCKOUT_TRIES) {
        delete s.miss[l.id];
        s.out[l.id] = now + LOCKOUT_MS;
        bump();
        return { k: "wait", l: l.id, ms: LOCKOUT_MS };
      }
      s.miss[l.id] = n;
    }
    bump();
    return { k: "no", l: l.id };
  }
  if (m.k === "combine" && typeof m.a === "string" && typeof m.b === "string") {
    const x = m.a !== m.b ? comboOf(c, m.a, m.b) : undefined;
    const inv = s.inv[me];
    if (!x || !inv.includes(m.a) || !inv.includes(m.b)) return null;
    s.inv[me] = inv.filter((i) => i !== m.a && i !== m.b);
    s.inv[me].push(x.makes);
    s.used.push(m.a, m.b);
    bump();
    return { k: "made", i: x.makes };
  }
  if (m.k === "use" && typeof m.i === "string" && typeof m.on === "string") {
    const l = c.locks.find((x) => x.id === m.on);
    if (!l || !canWork(s, c, l, me) || l.kind !== "item" || open(s, l.id) || !ready(s, l)) return null;
    const k = s.inv[me].indexOf(m.i);
    if (k < 0) return null;
    if (l.answer !== m.i) {
      s.tries[l.id] = (s.tries[l.id] ?? 0) + 1;
      bump();
      return { k: "no", l: l.id };
    }
    if (!l.keep) {
      s.inv[me].splice(k, 1);
      s.used.push(m.i);
    }
    give(s, l, me);
    bump();
    return { k: "yes", l: l.id };
  }
  if (m.k === "hatch" && typeof m.i === "string") {
    const k = s.inv[me].indexOf(m.i);
    if (k < 0 || s.hatch.length >= HATCH_MAX) return null;
    s.inv[me].splice(k, 1);
    s.hatch.push({ i: m.i, by: me });
    bump();
    return null;
  }
  if (m.k === "take" && typeof m.i === "string") {
    const k = s.hatch.findIndex((h) => h.i === m.i);
    if (k < 0) return null;
    s.hatch.splice(k, 1);
    s.inv[me].push(m.i as string);
    bump();
    return null;
  }
  if (m.k === "hint" && typeof m.l === "string") {
    const l = c.locks.find((x) => x.id === m.l);
    if (!l || open(s, l.id)) return null;
    const n = s.hints[l.id] ?? 0;
    if (n >= 3) return null;
    // hard cases: a lock's hints stay shut until HINT_DELAY_MS after it could first be worked
    if (c.hard && (!hintsAt(s, l) || now < hintsAt(s, l))) return null;
    s.hints[l.id] = n + 1;
    bump();
    return null;
  }
  if (m.k === "pull") {
    if (!(c.final.needs ?? []).every((f) => has(s, f))) return null;
    if (c.shared && !inShared(s, c, me)) return null;
    s.pull[me] = now;
    // solo in a shared room: one person at the one door turns both handles
    if (s.solo && c.shared && inShared(s, c, 1 - me)) s.pull[1 - me] = now;
    const other = s.pull[1 - me];
    // the table's clock decides (never the page's), so a slow pull can't be passed off as together
    if (other && now - other <= (s.solo ? SOLO_PULL_MS : (c.final.ms ?? TOGETHER_MS))) s.done = now;
    bump();
    return null;
  }
  return null;
}

/** Stars: 3 under the case's par, 2 under 1.6× par, else 1; a star off for every 3 hints (min 1). */
export function starsOf(s: ErState) {
  const c = caseOf(s.c);
  const mins = finalMs(s) / 60000;
  let st = mins <= c.par ? 3 : mins <= c.par * 1.6 ? 2 : 1;
  const h = Object.values(s.hints).reduce((a, b) => a + b, 0);
  st -= Math.floor(h / 3);
  return Math.max(1, st);
}

export const hintsUsed = (s: ErState) => Object.values(s.hints).reduce((a, b) => a + b, 0);
export const wrongTries = (s: ErState) => Object.values(s.tries).reduce((a, b) => a + b, 0);

/** What a seat gets: everything (co-op), the answers stay in cases.ts which both sides already have. */
export const snap = (s: ErState) => ({ k: "s" as const, ...s });
export type ErSnap = ReturnType<typeof snap>;
