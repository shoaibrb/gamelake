/**
 * Share pictures (og:image / twitter card): 1200 x 630 cards drawn by scripts/og/make.py from the covers, one per
 * cover and one per many-games page (home, categories, hubs). Their names carry a hash of what they were drawn from,
 * so a redrawn cover gets a new address and Facebook, WhatsApp, X and LinkedIn fetch it again instead of showing
 * the copy they cached.
 */
import og from "@/data/og.json";

export const SHARE_W = 1200;
export const SHARE_H = 630;

const covers = og.covers as Record<string, string>;
const sets = og.sets as Record<string, string>;

/** Pages about many games; anything else (Together, Leaderboard, legal pages …) uses "home". */
export type ShareSet = "home" | "daily" | "christmas" | "newyear" | "valentine" | "couples" | "friends" | "two" | "parkour" | "io" | "football" | "quiz" | `cat-${string}`;

/** The share card for a cover ("/covers/pool.webp" or a full URL to it), or null if none was drawn. */
export function shareForCover(url: string | undefined | null): string | null {
  if (!url) return null;
  const path = url.replace(/^https?:\/\/[^/]+/, "");
  return covers[path] ?? null;
}

/** The share card for a many-games page. */
export function shareForSet(id: ShareSet): string {
  return sets[id] ?? sets.home;
}
