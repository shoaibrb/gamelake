/**
 * The home page's wall of covers (Admin › Home spotlight › Game wall, approved 29 Nov 2026). Automatic: the most played games
 * in order, big covers at BIG_AT. The admin may pin a game to a spot, change a spot's size, and give a pin dates; spots
 * left on Auto take the most played games that aren't pinned. Rules per language, "*" for every language. No imports, so
 * the home page's browser code, the API and the build all use the same rules.
 */

export const WALL_LOCALES = ["*", "en", "es", "pt", "tr", "fr", "de", "pl", "it", "nl", "sv", "ja", "ko"] as const;
/** Spots the admin can set: what a computer shows above "Show more". */
export const WALL_SPOTS = 21;
/** Spots the automatic wall makes big (2 × 2). */
export const BIG_AT: ReadonlySet<number> = new Set([0, 7, 16, 27]);

/** One spot's settings: a pinned game and/or its size, with optional dates (YYYY-MM-DD, UTC) for the whole entry. */
export type WallSpot = { g?: string; big?: boolean; from?: string; to?: string };
/** "auto" keeps the pins saved but shows the plain automatic wall. */
export type WallRule = { mode: "auto" | "mix"; spots: Record<string, WallSpot> };
export type WallSetting = { v: 1; rules: Record<string, WallRule> };
export const WALL_EMPTY: WallSetting = { v: 1, rules: {} };

const DAY = /^\d{4}-\d{2}-\d{2}$/;

/** Checks what the admin sends (or what the database holds). Returns the clean setting or an error code. */
export function cleanWall(raw: unknown, isGame: (id: string) => boolean): WallSetting | string {
  const b = raw as { rules?: unknown } | null;
  if (!b || typeof b.rules !== "object" || !b.rules || Array.isArray(b.rules)) return "bad_request";
  const rules: Record<string, WallRule> = {};
  for (const [loc, r] of Object.entries(b.rules as Record<string, unknown>)) {
    if (!(WALL_LOCALES as readonly string[]).includes(loc)) return "bad_locale";
    const x = r as { mode?: unknown; spots?: unknown } | null;
    if (!x || typeof x !== "object" || typeof x.spots !== "object" || !x.spots || Array.isArray(x.spots)) return "bad_request";
    const spots: Record<string, WallSpot> = {};
    const seen = new Set<string>();
    for (const [k, v] of Object.entries(x.spots as Record<string, unknown>)) {
      const i = Number(k);
      if (!Number.isInteger(i) || i < 0 || i >= WALL_SPOTS) return "bad_spot";
      const s = v as Record<string, unknown> | null;
      if (!s || typeof s !== "object") return "bad_request";
      const g = s.g == null || s.g === "" ? undefined : typeof s.g === "string" && isGame(s.g) ? s.g : null;
      if (g === null) return "bad_game";
      if (g && seen.has(g)) return "same_game";
      if (g) seen.add(g);
      const big = typeof s.big === "boolean" ? s.big : undefined;
      const from = s.from ? String(s.from) : undefined;
      const to = s.to ? String(s.to) : undefined;
      if ((from && !DAY.test(from)) || (to && !DAY.test(to)) || (from && to && from > to)) return "bad_dates";
      // a size that's the automatic one anyway isn't kept
      const bigKept = big !== undefined && big !== BIG_AT.has(i) ? big : undefined;
      if (!g && bigKept === undefined) continue;
      spots[i] = { ...(g ? { g } : {}), ...(bigKept !== undefined ? { big: bigKept } : {}), ...(from ? { from } : {}), ...(to ? { to } : {}) };
    }
    const mode = x.mode === "auto" ? "auto" : "mix";
    if (Object.keys(spots).length || mode === "auto") rules[loc] = { mode, spots };
  }
  return { v: 1, rules };
}

export function parseWall(raw: string | null | undefined, isGame: (id: string) => boolean): WallSetting {
  try {
    const x = cleanWall(raw ? JSON.parse(raw) : null, isGame);
    return typeof x === "string" ? WALL_EMPTY : x;
  } catch {
    return WALL_EMPTY;
  }
}

/** The rule this language uses: its own, else every language's. */
export const wallRule = (set: WallSetting | null | undefined, locale: string): WallRule | null => set?.rules[locale] ?? set?.rules["*"] ?? null;

const live = (s: WallSpot, day: string) => (!s.from || s.from <= day) && (!s.to || s.to >= day);

/**
 * The wall in order: `ids` = the automatic order (most played first), `fresh` = new games (up to three of them shine).
 * Pins take their spot (a pinned game leaves its automatic place, so nothing shows twice); the rest fill in order.
 */
export function buildWall(
  ids: readonly string[],
  rule: WallRule | null,
  day: string,
  fresh: (id: string) => boolean = () => false,
  size = ids.length,
): { id: string; big?: true; shine?: true }[] {
  const has = new Set(ids);
  const spots = rule && rule.mode === "mix" ? rule.spots : {};
  const pinAt = new Map<number, string>();
  const bigAt = new Map<number, boolean>();
  for (const [k, s] of Object.entries(spots)) {
    if (!live(s, day)) continue;
    const i = Number(k);
    if (s.g && has.has(s.g)) pinAt.set(i, s.g);
    if (s.big !== undefined) bigAt.set(i, s.big);
  }
  const pinned = new Set(pinAt.values());
  const rest = ids.filter((id) => !pinned.has(id));
  const out: { id: string; big?: true; shine?: true }[] = [];
  let shines = 0;
  for (let i = 0, j = 0; i < Math.min(size, ids.length); i++) {
    const id = pinAt.get(i) ?? rest[j++];
    if (!id) break;
    const big = bigAt.get(i) ?? BIG_AT.has(i);
    const shine = big || (fresh(id) && i < 30 && shines < 3 && ++shines > 0);
    out.push({ id, ...(big ? { big: true as const } : {}), ...(shine ? { shine: true as const } : {}) });
  }
  return out;
}
