/**
 * Home spotlight (21 Nov 2026, Shoaib approved option A of the canvas "GameLake home: get new visitors playing faster"): under the friend-code box the home page shows one big game with
 * Play now and four quick games, so someone who arrives alone is one tap from playing.
 *
 * Who picks the games:
 * - Admin › Home spotlight (D1 `settings` key `home`, `cleanHome`): any game, rules per language ("*" = every language) with
 *   an optional date window; the most specific rule that applies today wins (a dated rule for the page's language,
 *   that language's standing rule, a dated rule for every language, then the standing one).
 * - Otherwise automatic (`autoPick`) from the last 7 days (`HomeAuto`, D1 `settings` key `home_auto`, refreshed by the
 *   tables Worker's cron, `homeAuto` in server/insights.ts): most played games anyone can play alone that most
 *   players finish.
 * - Before /api/config answers (and with no data at all) the page shows the build-time most played order
 *   (src/data/popular.json) with the same filter, or `FALLBACK`.
 * No imports here: the home page's own code and functions/api both use it. Checking what the admin sends (it needs the
 * full games list) is in homeSettings.ts. `isSolo` says which games one person can start alone (`soloGame` there).
 */
/** Games that need at least two people (couples games count as two already). Escape Room left it on 21 Nov 2026: one person can play it solo. */
export const TWO_PLUS = new Set(["huddleup", "threelegged", "twotruths", "minddial", "hopsketch", "drawtogether", "thisorthat"]);

/** Used when there is no data at all (a fresh clone, the site unreachable at build time). */
export const FALLBACK = ["hangman", "crossword", "sudoku", "wordguess", "2048"];

export type HomeRule = {
  /** A locale or "*" for every language. */
  locale: string;
  /** The big game; "" = automatic. */
  hero: string;
  /** Up to four quick games; empty slots are filled automatically. */
  quick: string[];
  /** Optional window, "YYYY-MM-DD" (UTC days), both included. */
  from?: string;
  to?: string;
};
export type HomeSetting = { v: 1; rules: HomeRule[] };

/** Last 7 days per game (real people only): rounds started, the share finished (0–100), the average round in seconds. */
export type HomeAuto = { at: number; games: { id: string; n: number; fin: number; sec: number }[] };

export const HOME_LOCALES = ["*", "en", "es", "pt", "tr", "fr", "de", "pl", "it", "nl", "sv", "ja", "ko"] as const;

/** A round counts as a fair sample from this many starts; a game most people quit never leads. */
const MIN_ROUNDS = 5;
const MIN_FINISH = 50;

/** The automatic order: most played solo games that most players finish, then the rest of the solo games played. */
export function autoPick(auto: HomeAuto | null, popular: readonly string[], isSolo: (id: string) => boolean): string[] {
  const out: string[] = [];
  const add = (id: string) => isSolo(id) && !out.includes(id) && out.push(id);
  const rows = (auto?.games ?? []).filter((g) => isSolo(g.id)).sort((a, b) => b.n - a.n);
  rows.filter((g) => g.n >= MIN_ROUNDS && g.fin >= MIN_FINISH).forEach((g) => add(g.id));
  popular.forEach(add);
  FALLBACK.forEach(add);
  return out;
}

/** `pinned`: the big game was picked in the admin (it then shows no "most played" badge). */
export type Spot = { hero: string; quick: string[]; pinned: boolean };

/**
 * What the home page shows for this language on this day. The automatic pick only takes games one person can start alone
 * (`isSolo`); games picked in the admin may be any game (`isGame`, 23 Nov 2026, Shoaib: the spotlight shouldn't be limited to
 * single-player games). A game that needs a friend gets "Play with a friend" on the card instead of Play now.
 */
export function pickSpot(setting: HomeSetting | null, auto: HomeAuto | null, locale: string, day: string, popular: readonly string[], isSolo: (id: string) => boolean, isGame: (id: string) => boolean = isSolo): Spot {
  const live = (r: HomeRule) => (!r.from || r.from <= day) && (!r.to || day <= r.to);
  const rules = (setting?.rules ?? []).filter(live);
  const order = [
    rules.find((r) => r.locale === locale && (r.from || r.to)),
    rules.find((r) => r.locale === locale && !r.from && !r.to),
    rules.find((r) => r.locale === "*" && (r.from || r.to)),
    rules.find((r) => r.locale === "*" && !r.from && !r.to),
  ].filter((r): r is HomeRule => !!r);
  const pool = autoPick(auto, popular, isSolo);
  const pin = order.find((r) => r.hero && isGame(r.hero))?.hero;
  const hero = pin ?? pool[0];
  const quick: string[] = [];
  for (const r of order) for (const q of r.quick) if (isGame(q) && q !== hero && !quick.includes(q) && quick.length < 4) quick.push(q);
  for (const q of pool) if (q !== hero && !quick.includes(q) && quick.length < 4) quick.push(q);
  return { hero, quick, pinned: !!pin };
}

/** About how long a round takes, in whole minutes (null without enough rounds to say). */
export function minutesOf(auto: HomeAuto | null, id: string): number | null {
  const g = auto?.games.find((x) => x.id === id);
  if (!g || g.n < MIN_ROUNDS || !g.sec) return null;
  return Math.max(1, Math.round(g.sec / 60));
}
