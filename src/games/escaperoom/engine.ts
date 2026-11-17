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
import { CASES, type CaseDef, type LockDef } from "./cases";

export const HATCH_MAX = 4;
export const CHAT_MAX = 40;
export const SAY_MAX = 120;
export const TOGETHER_MS = 5000;

/** What the code pad can send: digits, a clock's colon, compass points, lever arrows and the dial symbols. */
export const TELL = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", ":", "N", "E", "S", "W", "U", "D", "moon", "star", "club", "diamond", "heart", "spade"] as const;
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
};

export type ErIn =
  | { k: "try"; l: string; v: string }
  | { k: "use"; i: string; on: string }
  | { k: "hatch"; i: string }
  | { k: "take"; i: string }
  | { k: "say"; m: string }
  | { k: "ping"; p: number }
  | { k: "tell"; d: string[] }
  | { k: "hint"; l: string }
  | { k: "pull" };

export type ErReply = { k: "no"; l: string } | { k: "yes"; l: string } | null;

export const caseOf = (id: string): CaseDef => CASES.find((c) => c.id === id) ?? CASES[0];

export function newState(caseId: string, now: number): ErState {
  const c = caseOf(caseId);
  return { c: c.id, f: [], inv: [[...(c.start?.[0] ?? [])], [...(c.start?.[1] ?? [])]], hatch: [], used: [], chat: [], hints: {}, tries: {}, pull: [0, 0], t0: now, done: 0, v: 1 };
}

const has = (s: ErState, flag: string) => s.f.includes(flag);
/** Every flag a lock needs is set (and none of the ones it must not have). */
export const ready = (s: ErState, l: LockDef) => (l.needs ?? []).every((f) => has(s, f));
export const open = (s: ErState, id: string) => has(s, id);

/** Normalise an answer the way the lock reads it (digits, letters, directions…). */
export const norm = (v: unknown) => (typeof v === "string" ? v.toUpperCase().replace(/[^0-9A-Z:]/g, "").slice(0, 16) : "");

function give(s: ErState, l: LockDef) {
  s.f.push(l.id);
  for (const f of l.sets ?? []) if (!s.f.includes(f)) s.f.push(f);
  for (const i of l.gives ?? []) if (!s.inv[l.room].includes(i)) s.inv[l.room].push(i);
}

/** Apply a player's message. Returns a private reply (right/wrong answer) or null. Mutates `s`. */
export function input(s: ErState, seat: number, d: unknown, now: number): ErReply {
  if (seat !== 0 && seat !== 1) return null;
  const m = d as Partial<ErIn> & Record<string, unknown>;
  if (!m || typeof m !== "object") return null;
  const c = caseOf(s.c);
  const me = seat as 0 | 1;
  const bump = () => {
    s.v++;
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
  // strangers never get free text to each other (nothing typed is shown at a quick-match table)
  if (m.k === "say" && s.q) return null;
  if (m.k === "say" && typeof m.m === "string") {
    const text = m.m.replace(/\s+/g, " ").trim().slice(0, SAY_MAX);
    if (!text) return null;
    s.chat.push({ s: me, t: now, m: text });
    if (s.chat.length > CHAT_MAX) s.chat.splice(0, s.chat.length - CHAT_MAX);
    bump();
    return null;
  }
  if (m.k === "ping" && Number.isInteger(m.p) && (m.p as number) >= 0 && (m.p as number) < 12) {
    s.chat.push({ s: me, t: now, p: m.p as number });
    if (s.chat.length > CHAT_MAX) s.chat.splice(0, s.chat.length - CHAT_MAX);
    bump();
    return null;
  }
  if (s.done) return null;
  if (m.k === "try" && typeof m.l === "string") {
    const l = c.locks.find((x) => x.id === m.l);
    if (!l || l.room !== me || l.kind === "item" || open(s, l.id) || !ready(s, l)) return null;
    if (norm(m.v) === norm(l.answer)) {
      give(s, l);
      bump();
      return { k: "yes", l: l.id };
    }
    s.tries[l.id] = (s.tries[l.id] ?? 0) + 1;
    bump();
    return { k: "no", l: l.id };
  }
  if (m.k === "use" && typeof m.i === "string" && typeof m.on === "string") {
    const l = c.locks.find((x) => x.id === m.on);
    if (!l || l.room !== me || l.kind !== "item" || open(s, l.id) || !ready(s, l)) return null;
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
    give(s, l);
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
    s.hints[l.id] = n + 1;
    bump();
    return null;
  }
  if (m.k === "pull") {
    if (!(c.final.needs ?? []).every((f) => has(s, f))) return null;
    s.pull[me] = now;
    const other = s.pull[1 - me];
    if (other && now - other <= TOGETHER_MS) s.done = now;
    bump();
    return null;
  }
  return null;
}

/** Stars: 3 under the case's par, 2 under 1.6× par, else 1; a star off for every 3 hints (min 1). */
export function starsOf(s: ErState) {
  const c = caseOf(s.c);
  const mins = (s.done - s.t0) / 60000;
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
