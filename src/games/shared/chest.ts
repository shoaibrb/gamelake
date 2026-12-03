/**
 * The weekly chest and personal bests on Me (release 3a of the Me redesign; Shoaib approved the "New pieces and
 * states" board, 3 Dec 2026). Kept on the profile, so they follow the account.
 *
 * The chest: three goals a week (win online games, try new games, finish dailies). When all three are done it
 * turns gold and pays CHEST_XP plus this week's prize (planWeekPrize below).
 */
import { REWARDS, owns, type Reward } from "@/lib/rewards";
import { dayBefore, todayKey, SHIELD_MAX } from "./dailies";
import { eventOn } from "@/lib/events";
import type { Profile } from "./profile";
import { levelFromXp } from "./level";

export const CHEST_GOALS = { o: 5, n: 2, d: 20 } as const;
export const CHEST_XP = 250;
export type Week = { k: string; o: number; n: number; d: number; c?: 1; p?: string };

/**
 * What a chest holds (Shoaib approved 3 Dec 2026: show the prize before opening, open it with a moment, real prizes).
 * Shown from the start of the day (or week) and kept on the profile, so it never changes after you've seen it.
 * Prizes are rewards from the catalogue given early (`ach["gift:kind:id"]`), a streak shield ("s"), or double XP ("x")
 * when there is nothing left to give. Chosen from your progress only: never sold, never random per open.
 */
export type Prize = string;
type Earned = { level: number; ach: Record<string, unknown>; ev?: Profile["ev"] };
const earnedOf = (p: Profile): Earned => ({ level: levelFromXp(p.xp).level, ach: p.ach, ev: p.ev });
const prizeKey = (r: Reward) => `${r.kind}:${r.id}`;
/** The next reward on the level road you don't own yet, of these tiers, skipping `not`. */
function nextOnRoad(e: Earned, tiers: string, not: string[]): Reward | null {
  return (
    REWARDS.filter(
      (r) => "level" in r.unlock && tiers.includes(r.tier ?? "c") && r.kind !== "title" && !owns(r, e as never) && !not.includes(prizeKey(r)),
    ).sort((a, b) => (a.unlock as { level: number }).level - (b.unlock as { level: number }).level)[0] ?? null
  );
}
/** The next chest-only reward of a tier you don't have yet (catalogue order, src/lib/rewards.ts). */
function nextChestOnly(e: Earned, tiers: string, not: string[]): Reward | null {
  return REWARDS.find((r) => "chest" in r.unlock && tiers.includes(r.tier ?? "c") && !owns(r, e as never) && !not.includes(prizeKey(r))) ?? null;
}
/** Today's three quest prizes: a streak shield, a common reward, a rare-or-better one (each XP when nothing is left). */
export function planQuestPrizes(p: Profile): Prize[] {
  const e = earnedOf(p);
  const a = (p.sh ?? 0) < SHIELD_MAX ? "s" : "x";
  // chest-only looks first (commons, then rares), then the level road's next ones
  const b = nextChestOnly(e, "c", []) ?? nextOnRoad(e, "c", []);
  const bk = b ? prizeKey(b) : "x";
  const c = nextChestOnly(e, "r", [bk]) ?? nextOnRoad(e, "re", [bk]) ?? nextOnRoad(e, "l", [bk]);
  return [a, bk, c ? prizeKey(c) : "x"];
}
/** This week's prize: the running event's next prize, else rare, epic every 2nd week, legendary every 4th. */
export function planWeekPrize(p: Profile, day = todayKey()): Prize {
  const e = earnedOf(p);
  const ev = eventOn(day);
  if (ev) {
    const r = REWARDS.find((x) => x.limited === ev.id && !owns(x, e as never));
    if (r) return prizeKey(r);
  }
  const n = (p.ch ?? 0) + 1;
  const want = n % 4 === 0 ? "l" : n % 2 === 0 ? "e" : "r";
  // epic and legendary weeks give the next chest-only look of that tier first
  const r = (want === "r" ? null : nextChestOnly(e, want, [])) ?? nextOnRoad(e, want, []) ?? nextChestOnly(e, "rel", []) ?? nextOnRoad(e, "rel", []);
  return r ? prizeKey(r) : "x";
}
/** The reward a prize names, if it is one. */
export const prizeReward = (pz?: Prize): Reward | null => {
  if (!pz || pz.length < 3) return null;
  const [k, id] = pz.split(":");
  return REWARDS.find((r) => r.kind === k && r.id === id) ?? null;
};
/** Give a prize. Returns the extra XP it paid (double XP), the reward it gave, and whether it was a shield. */
function givePrize(p: Profile, pz: Prize | undefined, xp: number, day: string): { xp: number; gift: Reward | null; shield: boolean } {
  if (pz === "s" && (p.sh ?? 0) < SHIELD_MAX) {
    p.sh = (p.sh ?? 0) + 1;
    return { xp: 0, gift: null, shield: true };
  }
  const r = prizeReward(pz);
  if (r && !owns(r, earnedOf(p) as never)) {
    p.ach = { ...p.ach, [`gift:${r.kind}:${r.id}`]: day };
    return { xp: 0, gift: r, shield: false };
  }
  p.xp += xp;
  return { xp, gift: null, shield: false };
}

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
export function openChest(p: Profile, day = todayKey()): { xp: number; gift: Reward | null; shield: boolean } | null {
  const w = weekOf(p, day);
  if (w.c || !chestReady(w)) return null;
  const pz = w.p ?? planWeekPrize(p, day);
  p.wk = { ...w, c: 1, p: pz };
  p.xp += CHEST_XP;
  p.ch = (p.ch ?? 0) + 1;
  const got = givePrize(p, pz, CHEST_XP, day);
  return { xp: CHEST_XP + got.xp, gift: got.gift, shield: got.shield };
}

/** Fix this week's and today's prizes the first time they're shown. Returns true when the profile changed. */
export function fixPrizes(p: Profile, day = todayKey()): boolean {
  let changed = false;
  const w = weekOf(p, day);
  if (!w.p && !w.c) (p.wk = { ...w, p: planWeekPrize(p, day) }), (changed = true);
  const q = questDay(p, day);
  if (!q.p) (p.dq = { ...q, p: planQuestPrizes(p) }), (changed = true);
  return changed;
}

/** Merge two devices' chest records: the later week wins, the same week keeps the most of each. */
export function mergeWeek(a?: Week, b?: Partial<Week> | null): Week | undefined {
  if (!b || typeof b.k !== "string") return a;
  const bp = cleanPrize(b.p);
  if (!a || b.k > a.k) return { k: b.k, o: Number(b.o) || 0, n: Number(b.n) || 0, d: Number(b.d) || 0, ...(b.c ? { c: 1 as const } : {}), ...(bp ? { p: bp } : {}) };
  if (b.k < a.k) return a;
  const p = a.p ?? bp;
  return { k: a.k, o: Math.max(a.o, Number(b.o) || 0), n: Math.max(a.n, Number(b.n) || 0), d: Math.max(a.d, Number(b.d) || 0), ...(a.c || b.c ? { c: 1 as const } : {}), ...(p ? { p } : {}) };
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
export type DayQuests = { k: string; o: number; b: number; c: number; x?: 1; p?: Prize[] };
/** A prize from another device: "s", "x" or "kind:id" (short, plain letters). */
const cleanPrize = (v: unknown): Prize | undefined => (typeof v === "string" && /^(s|x|[a-z]{3,8}:[a-z0-9-]{1,24})$/.test(v) ? v : undefined);
const cleanPrizes = (v: unknown): Prize[] | undefined => {
  if (!Array.isArray(v) || v.length !== 3) return undefined;
  const out = v.map(cleanPrize);
  return out.every(Boolean) ? (out as Prize[]) : undefined;
};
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
/** Open quest i's chest. Returns what it paid (XP with the bonus, a reward, a shield), or null. */
export function claimQuest(p: Profile, i: number, dailies: number, day = todayKey()): { xp: number; gift: Reward | null; shield: boolean } | null {
  const q = { ...questDay(p, day) };
  if (q.c & (1 << i) || questProgress(q, i, dailies) < QUESTS[i].of) return null;
  q.p = q.p ?? planQuestPrizes(p);
  q.c |= 1 << i;
  let xp: number = QUESTS[i].xp;
  if (q.c === 7 && !q.x) {
    q.x = 1;
    xp += QUEST_BONUS;
  }
  p.dq = q;
  p.xp += xp;
  const got = givePrize(p, q.p[i], QUESTS[i].xp, day);
  return { xp: xp + got.xp, gift: got.gift, shield: got.shield };
}
export function mergeQuests(a?: DayQuests, b?: Partial<DayQuests> | null): DayQuests | undefined {
  if (!b || typeof b.k !== "string") return a;
  const n = (v: unknown) => Number(v) || 0;
  const bp = cleanPrizes(b.p);
  if (!a || b.k > a.k) return { k: b.k, o: n(b.o), b: n(b.b), c: n(b.c) & 7, ...(b.x ? { x: 1 as const } : {}), ...(bp ? { p: bp } : {}) };
  if (b.k < a.k) return a;
  const p = a.p ?? bp;
  return { k: a.k, o: Math.max(a.o, n(b.o)), b: Math.max(a.b, n(b.b)), c: (a.c | n(b.c)) & 7, ...(a.x || b.x ? { x: 1 as const } : {}), ...(p ? { p } : {}) };
}
