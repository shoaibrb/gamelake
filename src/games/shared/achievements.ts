/**
 * Achievements, computed from the profile. Most come straight from stats the
 * profile already kept (wins, streaks, level, hats); the rest read a few small
 * counters that recordGame and "Teach me" update.
 */
import type { Profile } from "./profile";
import { COLLECTOR_GOAL, ownedCount } from "@/lib/rewards";

export type AchCtx = {
  p: Profile;
  level: number;
  /** Ids of every game on the site, for "try every game". */
  allGames: readonly string[];
  /** Categories that have at least one daily. */
  dailyCategories: number;
};

export type Achievement = {
  id: string;
  icon: string;
  goal: number;
  value: (c: AchCtx) => number;
};

const n = (c: AchCtx, k: string) => c.p.counts?.[k] ?? 0;

export const ACHIEVEMENTS: Achievement[] = [
  { id: "first-win", icon: "🏆", goal: 1, value: (c) => c.p.wins },
  { id: "wins-10", icon: "🥈", goal: 10, value: (c) => c.p.wins },
  { id: "wins-50", icon: "🥇", goal: 50, value: (c) => c.p.wins },
  { id: "win-streak-5", icon: "⚡", goal: 5, value: (c) => c.p.bestStreak },
  { id: "hard-win", icon: "💪", goal: 1, value: (c) => n(c, "hard") },
  { id: "beat-hop", icon: "🏅", goal: 1, value: (c) => n(c, "vs") },
  { id: "daily-first", icon: "📅", goal: 1, value: (c) => c.p.dailyBestStreak },
  { id: "streak-3", icon: "🔥", goal: 3, value: (c) => c.p.dailyBestStreak },
  { id: "streak-7", icon: "🔥", goal: 7, value: (c) => c.p.dailyBestStreak },
  { id: "streak-30", icon: "🌟", goal: 30, value: (c) => c.p.dailyBestStreak },
  { id: "perfect-day", icon: "💯", goal: 1, value: (c) => c.p.perfectDays },
  { id: "daily-cats", icon: "🧭", goal: 4, value: (c) => Math.min(c.dailyCategories, c.p.dailyCats.length) },
  { id: "games-5", icon: "🎲", goal: 5, value: (c) => c.p.played.length },
  { id: "games-all", icon: "🗺️", goal: 24, value: (c) => c.allGames.filter((g) => c.p.played.includes(g)).length },
  { id: "sol-fast", icon: "⏱️", goal: 1, value: (c) => n(c, "solFast") },
  { id: "teach-10", icon: "🎓", goal: 10, value: (c) => n(c, "teach") },
  { id: "level-5", icon: "⭐", goal: 5, value: (c) => c.level },
  { id: "level-10", icon: "🌠", goal: 10, value: (c) => c.level },
  // id kept from the hats days (saved badges); since 15 Nov 2026 it is "Collector": unlock 10 rewards
  { id: "hats-5", icon: "🎁", goal: COLLECTOR_GOAL, value: (c) => ownedCount({ level: c.level, ach: c.p.ach, ev: c.p.ev }) },
];

/** Goals that depend on the site (number of games / daily categories). */
export function goalOf(a: Achievement, c: AchCtx): number {
  if (a.id === "games-all") return c.allGames.length;
  if (a.id === "daily-cats") return c.dailyCategories;
  return a.goal;
}

export function progressOf(a: Achievement, c: AchCtx): { n: number; of: number; done: boolean } {
  const of = goalOf(a, c);
  const v = Math.min(of, Math.max(0, a.value(c)));
  const done = !!c.p.ach?.[a.id] || v >= of;
  return { n: done ? of : v, of, done };
}

/** Add any newly earned achievements to the profile; returns their ids. */
export function unlockAchievements(c: AchCtx, day: string): string[] {
  const fresh: string[] = [];
  for (const a of ACHIEVEMENTS) {
    if (c.p.ach[a.id]) continue;
    if (a.value(c) >= goalOf(a, c)) {
      c.p.ach = { ...c.p.ach, [a.id]: day };
      fresh.push(a.id);
    }
  }
  return fresh;
}

export const ACH_EVENT = "gl-achievement";

