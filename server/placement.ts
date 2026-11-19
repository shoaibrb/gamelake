/**
 * Where a new online table should live: a Durable Object location hint picked from the request that creates it,
 * so a table opens near the player who made it (everyone at it then talks to that one place).
 *
 * Cloudflare honours a hint only on an object's FIRST get(), and only as best effort, so it is passed only where
 * a table is created (`create` in functions/rt). Every later lookup by code stays a plain get(). Lobby objects
 * (quick-match queues, inboxes, the mailer) are found by name from everywhere and never get a hint.
 *
 * Who gets a table near them (Shoaib, 20 Nov 2026): Europe, the US/Canada, Australia/New Zealand, and East and
 * Southeast Asia. Everyone else (the rest of Asia incl. India and Pakistan, the Middle East, Africa) gets Western
 * Europe, where most of the people they'd play with are. Unknown places (Tor, no cf data) get no hint.
 * Check where each hint really lands with GET /rt/probe?hint=… (functions/rt).
 */
export type TableHint = "wnam" | "enam" | "sam" | "weur" | "apac" | "oc";

/** The parts of `request.cf` this needs (strings or numbers depending on the runtime). */
export type CfPlace = { continent?: unknown; country?: unknown; longitude?: unknown } | undefined | null;

/** North America splits at this longitude: west of it → wnam (Denver is −105, Dallas −97, Winnipeg −97). */
const NA_SPLIT = -100;

/** East and Southeast Asia: their tables run in Asia-Pacific. The rest of Asia goes to Western Europe. */
const APAC = new Set(["JP", "KR", "CN", "TW", "HK", "MO", "MN", "SG", "MY", "ID", "TH", "VN", "PH", "KH", "LA", "MM", "BN", "TL"]);

export function tableHint(cf: CfPlace): TableHint | undefined {
  if (!cf) return undefined;
  const continent = typeof cf.continent === "string" ? cf.continent.toUpperCase() : "";
  const country = typeof cf.country === "string" ? cf.country.toUpperCase() : "";
  switch (continent) {
    case "NA": {
      const lon = Number(cf.longitude);
      // no usable longitude: the east has most of the people
      return Number.isFinite(lon) && lon < NA_SPLIT ? "wnam" : "enam";
    }
    case "SA":
      return "sam";
    case "OC":
      return "oc";
    case "AS":
      return APAC.has(country) ? "apac" : "weur";
    case "EU":
    case "AF":
      return "weur";
    default:
      return undefined;
  }
}
