/**
 * Admin › Home spotlight: checking the rules the admin sends (src/lib/homeSpotlight.ts has the picking). Imports the full games
 * list, so it stays out of the home page's browser code: only functions/api, the admin and the page's server build use it.
 */
import { games } from "./games";
import { HOME_LOCALES, TWO_PLUS, type HomeRule, type HomeSetting } from "./homeSpotlight";

/** Can one person start this game alone, straight away? */
export function soloGame(id: string): boolean {
  const g = games.find((x) => x.id === id);
  return !!g && g.category !== "couples" && !TWO_PLUS.has(id);
}

/** Any game on the site: what the admin may pin in the spotlight (games that need a friend show "Play with a friend"). */
export const anyGame = (id: string) => games.some((x) => x.id === id);

export const HOME_EMPTY: HomeSetting = { v: 1, rules: [] };
const DAY = /^\d{4}-\d{2}-\d{2}$/;
const known = (id: unknown): id is string => typeof id === "string" && anyGame(id);

/** Checks what the admin sends. Returns the clean setting or an error code. */
export function cleanHome(raw: unknown): HomeSetting | string {
  const b = raw as { rules?: unknown } | null;
  if (!b || !Array.isArray(b.rules) || b.rules.length > 40) return "bad_request";
  const rules: HomeRule[] = [];
  for (const x of b.rules as Record<string, unknown>[]) {
    if (!x || typeof x !== "object") return "bad_request";
    const locale = String(x.locale ?? "");
    if (!(HOME_LOCALES as readonly string[]).includes(locale)) return "bad_locale";
    const hero = x.hero === "" || x.hero == null ? "" : known(x.hero) ? x.hero : null;
    if (hero === null) return "bad_game";
    const quick = Array.isArray(x.quick) ? x.quick.filter((q) => q !== "") : [];
    if (quick.length > 4 || !quick.every(known)) return "bad_game";
    const from = x.from ? String(x.from) : undefined;
    const to = x.to ? String(x.to) : undefined;
    if ((from && !DAY.test(from)) || (to && !DAY.test(to)) || (from && to && from > to)) return "bad_dates";
    if (!hero && !quick.length) continue;
    rules.push({ locale, hero, quick: [...new Set(quick as string[])].filter((q) => q !== hero), ...(from ? { from } : {}), ...(to ? { to } : {}) });
  }
  return { v: 1, rules };
}

export function parseHome(raw: string | null | undefined): HomeSetting {
  try {
    const x = cleanHome(raw ? JSON.parse(raw) : null);
    return typeof x === "string" ? HOME_EMPTY : x;
  } catch {
    return HOME_EMPTY;
  }
}

