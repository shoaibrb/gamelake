/**
 * Where a new online table should live: a Durable Object location hint picked from the request that creates it,
 * so a table opens near the player who made it (everyone at it then talks to that one place).
 *
 * Cloudflare honours a hint only on an object's FIRST get(), and only as best effort, so it is passed only where
 * a table is created (`create` in functions/rt). Every later lookup by code stays a plain get(). Lobby objects
 * (quick-match queues, inboxes, the mailer) are found by name from everywhere and never get a hint.
 * Unknown places (Tor, Antarctica, no cf data) get no hint: today's behaviour, Cloudflare picks.
 * Check where each hint really lands with GET /rt/probe?hint=… (functions/rt).
 */
export type TableHint = "wnam" | "enam" | "sam" | "weur" | "eeur" | "apac" | "oc" | "afr" | "me";

/** The parts of `request.cf` this needs (strings or numbers depending on the runtime). */
export type CfPlace = { continent?: unknown; country?: unknown; longitude?: unknown } | undefined | null;

/** North America splits at this longitude: west of it → wnam (Denver is −105, Dallas −97, Winnipeg −97). */
const NA_SPLIT = -100;

/** Countries Cloudflare files under Asia that are much nearer the Middle East or Europe than East Asia. */
const ME = new Set(["AE", "SA", "QA", "BH", "KW", "OM", "YE", "JO", "LB", "SY", "IQ", "IR", "PK", "AF"]);
const ASIA_TO_EEUR = new Set(["TR", "CY", "GE", "AM", "AZ", "KZ", "UZ", "TM", "KG", "TJ"]);
/** Eastern Europe (the rest of Europe → weur). */
const EEUR = new Set(["TR", "CY", "PL", "CZ", "SK", "HU", "RO", "BG", "MD", "UA", "BY", "RU", "LT", "LV", "EE", "FI", "GR", "RS", "BA", "ME", "MK", "AL", "XK", "HR", "SI"]);
/** North Africa looks across the Mediterranean (Marseille, Madrid) rather than to the far south. */
const AFR_TO_WEUR = new Set(["MA", "DZ", "TN", "LY"]);
const AFR_TO_ME = new Set(["EG", "SD"]);

export function tableHint(cf: CfPlace): TableHint | undefined {
  if (!cf) return undefined;
  const continent = typeof cf.continent === "string" ? cf.continent.toUpperCase() : "";
  const country = typeof cf.country === "string" ? cf.country.toUpperCase() : "";
  switch (continent) {
    case "NA": {
      const lon = Number(cf.longitude);
      // no usable longitude: the east has most of the people (and the old default was far away anyway)
      return Number.isFinite(lon) && lon < NA_SPLIT ? "wnam" : "enam";
    }
    case "SA":
      return "sam";
    case "EU":
      return EEUR.has(country) ? "eeur" : "weur";
    case "AS":
      if (ME.has(country)) return "me";
      if (ASIA_TO_EEUR.has(country)) return "eeur";
      return "apac";
    case "OC":
      return "oc";
    case "AF":
      if (AFR_TO_WEUR.has(country)) return "weur";
      if (AFR_TO_ME.has(country)) return "me";
      return "afr";
    default:
      return undefined;
  }
}
