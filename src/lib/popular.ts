/**
 * Most played games (16 Nov 2026): game ids ranked by game starts over the last 7 days (GameLake's own
 * anonymous counters, /api/popular). `scripts/popular.mjs` fetches the live ranking before every build into
 * src/data/popular.json, so category pages show this week's most played games without any request in the
 * browser. With no data (a fresh clone, the site unreachable) everything keeps its hand-made order.
 */
import data from "@/data/popular.json";

const ids: string[] = Array.isArray(data.ids) ? (data.ids as string[]) : [];
const PLAYS: Record<string, number> = (data as { plays?: Record<string, number> }).plays ?? {};
const RANK = new Map(ids.map((id, i) => [id, i]));

/** The ranking itself, most played first (empty without data). */
export const popularIds: readonly string[] = ids;

/** True once there is a real ranking to show. */
export const hasPopular = ids.length > 0;

/** The list sorted most played first; games with no starts keep their order after the ranked ones. */
export function byPopularity<T extends { id: string }>(list: T[]): T[] {
  return list
    .map((g, i) => ({ g, i, r: RANK.get(g.id) ?? Infinity }))
    .sort((a, b) => a.r - b.r || a.i - b.i)
    .map((x) => x.g);
}

/** The most played game in a list, or null without data or when none of them was played. */
export function topPlayed<T extends { id: string }>(list: T[]): T | null {
  const top = byPopularity(list)[0];
  return top && RANK.has(top.id) ? top : null;
}

/** Plays over the last year at the time of the build, two significant figures (only games with 100+). */
export function playsOf(id: string): number | undefined {
  const n = PLAYS[id];
  return typeof n === "number" && n >= 100 ? n : undefined;
}
