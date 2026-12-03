/**
 * The weekly chest and personal bests on Me (release 3a of the Me redesign; Shoaib approved the "New pieces and
 * states" board, 3 Dec 2026). Kept on the profile, so they follow the account.
 *
 * The chest: three goals a week (win online games, try new games, finish dailies). When all three are done it
 * turns gold and pays CHEST_XP; every CHEST_GIFT_EVERY-th chest also gives the next card back or frame on your
 * Reward Road early (an owner gift, `ach["gift:kind:id"]`, so it shows like any owned reward). Fixed for everyone.
 */
import { REWARDS, owns, type Reward } from "@/lib/rewards";
import { dayBefore, todayKey } from "./dailies";
import type { Profile } from "./profile";
import { levelFromXp } from "./level";

export const CHEST_GOALS = { o: 5, n: 2, d: 20 } as const;
export const CHEST_XP = 250;
export const CHEST_GIFT_EVERY = 4;
export type Week = { k: string; o: number; n: number; d: number; c?: 1 };

/** The Monday (local day key) that starts the week of `day`. */
export function weekStart(day = todayKey()): string {
  const [y, m, d] = day.split("-").map(Number);
  const dow = (new Date(y, m - 1, d).getDay() + 6) % 7; // Monday 0
  let k = day;
  for (let i = 0; i < dow; i++) k = dayBefore(k);
  return k;
}

/** This week's chest record, started fresh on Monday. */
export function weekOf(p: Profile, day = todayKey()): Week {
  const k = weekStart(day);
  return p.wk && p.wk.k === k ? p.wk : { k, o: 0, n: 0, d: 0 };
}

/** Count something towards this week's chest. */
export function bumpWeek(p: Profile, what: "o" | "n" | "d", day = todayKey()) {
  const w = { ...weekOf(p, day) };
  w[what] = Math.min(999, w[what] + 1);
  p.wk = w;
}

export const chestReady = (w: Week) => w.o >= CHEST_GOALS.o && w.n >= CHEST_GOALS.n && w.d >= CHEST_GOALS.d;
/** How full the chest is: each goal counts for a third. */
export const chestShare = (w: Week) =>
  (Math.min(1, w.o / CHEST_GOALS.o) + Math.min(1, w.n / CHEST_GOALS.n) + Math.min(1, w.d / CHEST_GOALS.d)) / 3;

/** Open this week's chest. Returns what it paid, or null when it isn't ready or was already opened. */
export function openChest(p: Profile, day = todayKey()): { xp: number; gift: Reward | null } | null {
  const w = weekOf(p, day);
  if (w.c || !chestReady(w)) return null;
  p.wk = { ...w, c: 1 };
  p.xp += CHEST_XP;
  p.ch = (p.ch ?? 0) + 1;
  let gift: Reward | null = null;
  if (p.ch % CHEST_GIFT_EVERY === 0) {
    const e = { level: levelFromXp(p.xp).level, ach: p.ach, ev: p.ev };
    gift =
      REWARDS.filter((r) => (r.kind === "back" || r.kind === "frame") && "level" in r.unlock && !owns(r, e)).sort(
        (a, b) => (a.unlock as { level: number }).level - (b.unlock as { level: number }).level,
      )[0] ?? null;
    if (gift) p.ach = { ...p.ach, [`gift:${gift.kind}:${gift.id}`]: day };
  }
  return { xp: CHEST_XP, gift };
}

/** Merge two devices' chest records: the later week wins, the same week keeps the most of each. */
export function mergeWeek(a?: Week, b?: Partial<Week> | null): Week | undefined {
  if (!b || typeof b.k !== "string") return a;
  if (!a || b.k > a.k) return { k: b.k, o: Number(b.o) || 0, n: Number(b.n) || 0, d: Number(b.d) || 0, ...(b.c ? { c: 1 as const } : {}) };
  if (b.k < a.k) return a;
  return { k: a.k, o: Math.max(a.o, Number(b.o) || 0), n: Math.max(a.n, Number(b.n) || 0), d: Math.max(a.d, Number(b.d) || 0), ...(a.c || b.c ? { c: 1 as const } : {}) };
}

/** Personal bests: when each best was set and your last score there (difficulty key → [day, last]). Newest 16 kept. */
export function noteBest(p: Profile, key: string, score: number, isBest: boolean, day = todayKey()) {
  const pb = { ...(p.pb ?? {}) };
  const old = pb[key];
  delete pb[key];
  pb[key] = [isBest ? day : (old?.[0] ?? ""), score];
  const keys = Object.keys(pb);
  for (const k of keys.slice(0, Math.max(0, keys.length - 16))) delete pb[k];
  p.pb = pb;
}

/**
 * Today's quests (the Me page's quest panel, approved board "Me · desktop"): three a day, the same for everyone.
 * Each pays its XP when you open its chest; opening all three adds QUEST_BONUS.
 */
export type DayQuests = { k: string; o: number; b: number; c: number; x?: 1 };
export const QUESTS = [
  { id: "d", of: 3, xp: 60 },
  { id: "o", of: 1, xp: 80 },
  { id: "b", of: 1, xp: 100 },
] as const;
export const QUEST_BONUS = 150;

export function questDay(p: Profile, day = todayKey()): DayQuests {
  return p.dq && p.dq.k === day ? p.dq : { k: day, o: 0, b: 0, c: 0 };
}
export function bumpQuest(p: Profile, what: "o" | "b", day = todayKey()) {
  const q = { ...questDay(p, day) };
  q[what] = Math.min(99, q[what] + 1);
  p.dq = q;
}
/** Progress of quest i today; `dailies` = dailies finished today. */
export function questProgress(q: DayQuests, i: number, dailies: number): number {
  const id = QUESTS[i].id;
  return Math.min(QUESTS[i].of, id === "d" ? dailies : id === "o" ? q.o : q.b);
}
/** Open quest i's chest. Returns the XP paid (bonus included), or 0. */
export function claimQuest(p: Profile, i: number, dailies: number, day = todayKey()): number {
  const q = { ...questDay(p, day) };
  if (q.c & (1 << i) || questProgress(q, i, dailies) < QUESTS[i].of) return 0;
  q.c |= 1 << i;
  let xp: number = QUESTS[i].xp;
  if (q.c === 7 && !q.x) {
    q.x = 1;
    xp += QUEST_BONUS;
  }
  p.dq = q;
  p.xp += xp;
  return xp;
}
export function mergeQuests(a?: DayQuests, b?: Partial<DayQuests> | null): DayQuests | undefined {
  if (!b || typeof b.k !== "string") return a;
  const n = (v: unknown) => Number(v) || 0;
  if (!a || b.k > a.k) return { k: b.k, o: n(b.o), b: n(b.b), c: n(b.c) & 7, ...(b.x ? { x: 1 as const } : {}) };
  if (b.k < a.k) return a;
  return { k: a.k, o: Math.max(a.o, n(b.o)), b: Math.max(a.b, n(b.b)), c: (a.c | n(b.c)) & 7, ...(a.x || b.x ? { x: 1 as const } : {}) };
}
