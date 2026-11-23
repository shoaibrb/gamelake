/**
 * The supporter program (Patreon, pay what you want). Shoaib, 23 Nov 2026: built and kept OFF until GameLake has the traffic
 * for it ("putting it all up on a fresh site makes it look desperate"). Admin › Partners › Supporters holds one main switch
 * and a switch per piece. While the main switch is off nothing shows to players: /support answers "not found"
 * (functions/support), /api/config sends `sup: null`, and no link, card, line or badge mentions it anywhere.
 * No imports: functions/api reads this file too.
 */

export type SupportPieces = {
  /** gamelake.com/support (every language) */
  page: boolean;
  /** "Support GameLake" in the site footer */
  footer: boolean;
  /** the support card on Me (and "I already support" there) */
  me: boolean;
  /** one quiet line under each guide-page ad */
  adLine: boolean;
  /** the supporter badge on leaderboards and at online tables */
  badges: boolean;
  /** names on the support page */
  wall: boolean;
};
export type SupportSettings = { on: boolean } & SupportPieces;

/** The person's own supporter state (from `me`; null = never linked Patreon). active = paying at least the minimum. */
export type SupportState = { active: boolean; cents: number; wall: boolean };

export const SUPPORT_PIECES = ["page", "footer", "me", "adLine", "badges", "wall"] as const satisfies readonly (keyof SupportPieces)[];

/** As approved on the admin mockup: everything but the guide-ad line, waiting for the main switch. */
export const DEFAULT_SUPPORT: SupportSettings = { on: false, page: true, footer: true, me: true, adLine: false, badges: true, wall: true };

/** The smallest monthly amount Patreon takes for a custom pledge (it covers the processing fee). */
export const MIN_CENTS = 100;
/** A sanity cap on the amount box (Patreon's own limit is higher; nobody types more than this by accident). */
export const MAX_CENTS = 1_000_000;

export function cleanSupport(raw: unknown): SupportSettings {
  const r = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  const out = { ...DEFAULT_SUPPORT };
  if (typeof r.on === "boolean") out.on = r.on;
  for (const k of SUPPORT_PIECES) if (typeof r[k] === "boolean") out[k] = r[k] as boolean;
  return out;
}

/** What /api/config sends: the pieces that show, or null while the program is off (nothing about it reaches the page). */
export function publicSupport(s: SupportSettings): SupportPieces | null {
  if (!s.on) return null;
  const { page, footer, me, adLine, badges, wall } = s;
  return { page, footer, me, adLine, badges, wall };
}

/** Dollars typed in the amount box → cents, or null when it isn't a usable amount ("3", "4.50", "4,50"). */
export function centsOf(text: string): number | null {
  const t = text.trim().replace(",", ".");
  if (!/^\d{1,5}(\.\d{1,2})?$/.test(t)) return null;
  const c = Math.round(Number(t) * 100);
  return c >= MIN_CENTS && c <= MAX_CENTS ? c : null;
}
