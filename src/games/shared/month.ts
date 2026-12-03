/**
 * The monthly recap on Me (release 3b of the Me redesign; Shoaib approved the "New pieces and states" board,
 * 3 Dec 2026). A few counts for the month are kept on the profile, so they follow the account; when a new month
 * starts the finished one moves to `mp` and Me shows it as a story card in the first days of the month.
 * Kept small on purpose: profile.ts (every game page) imports it.
 */
import type { Profile } from "./profile";

/** k = "2026-12" (local), g = games, f = rounds per game (top 8 kept), r = best weekly rank seen, s = best daily
 * streak, a0 = badges held when the month started, b = new badges (filled in when the month closes). */
export type Month = { k: string; g: number; f: Record<string, number>; r?: number; s?: number; a0: number; b?: number };

export const monthKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
const badges = (p: Profile) => Object.keys(p.ach ?? {}).filter((k) => !k.includes(":")).length;
/** The recap shows from the 1st to the 7th. */
export const RECAP_DAYS = 7;

/** This month's record, starting a new one (and closing the last) when the month has turned. */
export function monthOf(p: Profile, now = new Date()): Month {
  const k = monthKey(now);
  if (p.mo?.k === k) return p.mo;
  if (p.mo && p.mo.k < k && p.mo.g > 0) p.mp = { ...p.mo, b: Math.max(0, badges(p) - p.mo.a0) };
  return (p.mo = { k, g: 0, f: {}, a0: badges(p) });
}

/** Count a finished round. */
export function bumpMonth(p: Profile, game: string, streak: number) {
  const m = monthOf(p);
  const f = { ...m.f, [game]: (m.f[game] ?? 0) + 1 };
  const ks = Object.keys(f).sort((a, b) => f[b] - f[a]);
  for (const k of ks.slice(8)) delete f[k];
  p.mo = { ...m, g: m.g + 1, f, s: Math.max(m.s ?? 0, streak) || undefined };
}

/** Remember the best weekly place seen this month. Returns true when it changed. */
export function noteMonthRank(p: Profile, rank: number): boolean {
  const m = monthOf(p);
  if (!(rank > 0) || (m.r && m.r <= rank)) return false;
  p.mo = { ...m, r: rank };
  return true;
}

export const favourite = (m: Month) => Object.keys(m.f).sort((a, b) => m.f[b] - m.f[a])[0] ?? null;

/** Two devices' records of one month: the higher count of each (the newer month wins outright). */
export function mergeMonth(a?: Month, o?: Month): Month | undefined {
  if (!o || typeof o.k !== "string" || typeof o.g !== "number") return a;
  if (!a || a.k !== o.k) return !a || o.k > a.k ? o : a;
  const f = { ...a.f };
  for (const [g, n] of Object.entries(o.f ?? {})) f[g] = Math.max(f[g] ?? 0, Number(n) || 0);
  const r = a.r && o.r ? Math.min(a.r, o.r) : a.r || o.r;
  return { k: a.k, g: Math.max(a.g, o.g), f, r, s: Math.max(a.s ?? 0, o.s ?? 0) || undefined, a0: Math.min(a.a0, o.a0 ?? a.a0), b: Math.max(a.b ?? 0, o.b ?? 0) || undefined };
}
