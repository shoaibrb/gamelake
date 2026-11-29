/**
 * Admin › Home spotlight › Home rows (a kind's row): checking the picks the admin sends (src/lib/featured.ts has the rest). Imports the
 * full games list, so it stays out of browser code: only functions/api, the admin and the pages' server build use it.
 */
import { CATEGORIES } from "./categories";
import { games } from "./games";
import { FEATURED_EMPTY, FEATURE_TAGS, type FeaturePick, type FeaturedSetting, type FeatureTag } from "./featured";

const DAY = /^\d{4}-\d{2}-\d{2}$/;

/** Checks what the admin sends. Returns the clean setting or an error code. A game must belong to its category. */
export function cleanFeatured(raw: unknown): FeaturedSetting | string {
  const b = raw as { cats?: unknown } | null;
  if (!b || typeof b.cats !== "object" || b.cats === null || Array.isArray(b.cats)) return "bad_request";
  const cats: Record<string, FeaturePick> = {};
  for (const [cat, v] of Object.entries(b.cats as Record<string, unknown>)) {
    if (!(CATEGORIES as string[]).includes(cat)) return "bad_category";
    const x = v as Record<string, unknown> | null;
    if (!x || typeof x !== "object" || !x.game) continue;
    const g = games.find((y) => y.id === x.game);
    if (!g || g.category !== cat || g.playtest) return "bad_game";
    const tag = String(x.tag ?? "") as FeatureTag;
    if (!FEATURE_TAGS.includes(tag)) return "bad_tag";
    const from = x.from ? String(x.from) : undefined;
    const to = x.to ? String(x.to) : undefined;
    if ((from && !DAY.test(from)) || (to && !DAY.test(to)) || (from && to && from > to)) return "bad_dates";
    cats[cat] = { game: g.id, tag, ...(from ? { from } : {}), ...(to ? { to } : {}) };
  }
  return { v: 1, cats };
}

export function parseFeatured(raw: string | null | undefined): FeaturedSetting {
  try {
    const x = cleanFeatured(raw ? JSON.parse(raw) : null);
    return typeof x === "string" ? FEATURED_EMPTY : x;
  } catch {
    return FEATURED_EMPTY;
  }
}
