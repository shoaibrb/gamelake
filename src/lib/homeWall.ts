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

/** Checks one rule's spots: 0 ≤ spot < n, each game once, dates in order. `sizes` keeps Big/Small (the wall only). */
function cleanRule(x: unknown, n: number, fits: (id: string) => boolean, sizes: boolean): WallRule | string | null {
  const r = x as { mode?: unknown; spots?: unknown } | null;
  if (!r || typeof r !== "object" || typeof r.spots !== "object" || !r.spots || Array.isArray(r.spots)) return "bad_request";
  const spots: Record<string, WallSpot> = {};
  const seen = new Set<string>();
  for (const [k, v] of Object.entries(r.spots as Record<string, unknown>)) {
    const i = Number(k);
    if (!Number.isInteger(i) || i < 0 || i >= n) return "bad_spot";
    const s = v as Record<string, unknown> | null;
    if (!s || typeof s !== "object") return "bad_request";
    const g = s.g == null || s.g === "" ? undefined : typeof s.g === "string" && fits(s.g) ? s.g : null;
    if (g === null) return "bad_game";
    if (g && seen.has(g)) return "same_game";
    if (g) seen.add(g);
    const big = sizes && typeof s.big === "boolean" ? s.big : undefined;
    const from = s.from ? String(s.from) : undefined;
    const to = s.to ? String(s.to) : undefined;
    if ((from && !DAY.test(from)) || (to && !DAY.test(to)) || (from && to && from > to)) return "bad_dates";
    // a size that's the automatic one anyway isn't kept
    const bigKept = big !== undefined && big !== BIG_AT.has(i) ? big : undefined;
    if (!g && bigKept === undefined) continue;
    spots[i] = { ...(g ? { g } : {}), ...(bigKept !== undefined ? { big: bigKept } : {}), ...(from ? { from } : {}), ...(to ? { to } : {}) };
  }
  const mode = r.mode === "auto" ? "auto" : "mix";
  return Object.keys(spots).length || mode === "auto" ? { mode, spots } : null;
}

/** Checks what the admin sends (or what the database holds). Returns the clean setting or an error code. */
export function cleanWall(raw: unknown, isGame: (id: string) => boolean): WallSetting | string {
  const b = raw as { rules?: unknown } | null;
  if (!b || typeof b.rules !== "object" || !b.rules || Array.isArray(b.rules)) return "bad_request";
  const rules: Record<string, WallRule> = {};
  for (const [loc, r] of Object.entries(b.rules as Record<string, unknown>)) {
    if (!(WALL_LOCALES as readonly string[]).includes(loc)) return "bad_locale";
    const rule = cleanRule(r, WALL_SPOTS, isGame, true);
    if (typeof rule === "string") return rule;
    if (rule) rules[loc] = rule;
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

/**
 * The home page's rows ("New on GameLake" and one per kind of game; Admin › Home spotlight › Home rows): the first ROW_SPOTS
 * covers of each row, pinned or automatic, per language like the wall. Row keys: "new" or a category id.
 */
export const ROW_SPOTS = 10;
export type RowsSetting = { v: 1; rules: Record<string, Record<string, WallRule>> };
export const ROWS_EMPTY: RowsSetting = { v: 1, rules: {} };

/** `fits(row, id)`: may this game go in this row (new: any game; a kind's row: that kind's games). */
export function cleanRows(raw: unknown, isRow: (key: string) => boolean, fits: (row: string, id: string) => boolean): RowsSetting | string {
  const b = raw as { rules?: unknown } | null;
  if (!b || typeof b.rules !== "object" || !b.rules || Array.isArray(b.rules)) return "bad_request";
  const rules: Record<string, Record<string, WallRule>> = {};
  for (const [loc, rows] of Object.entries(b.rules as Record<string, unknown>)) {
    if (!(WALL_LOCALES as readonly string[]).includes(loc)) return "bad_locale";
    if (!rows || typeof rows !== "object" || Array.isArray(rows)) return "bad_request";
    const out: Record<string, WallRule> = {};
    for (const [key, r] of Object.entries(rows as Record<string, unknown>)) {
      if (!isRow(key)) return "bad_row";
      const rule = cleanRule(r, ROW_SPOTS, (id) => fits(key, id), false);
      if (typeof rule === "string") return rule;
      if (rule) out[key] = rule;
    }
    if (Object.keys(out).length) rules[loc] = out;
  }
  return { v: 1, rules };
}

export function parseRows(raw: string | null | undefined, isRow: (key: string) => boolean, fits: (row: string, id: string) => boolean): RowsSetting {
  try {
    const x = cleanRows(raw ? JSON.parse(raw) : null, isRow, fits);
    return typeof x === "string" ? ROWS_EMPTY : x;
  } catch {
    return ROWS_EMPTY;
  }
}

/** A row's rule in this language: its own, else every language's. */
export const rowRule = (set: RowsSetting | null | undefined, locale: string, key: string): WallRule | null => set?.rules[locale]?.[key] ?? set?.rules["*"]?.[key] ?? null;

/**
 * A row in order: `ids` = its automatic order; a pin takes its spot when the game is in `pool` (the games that may show:
 * the row's own for a kind, any game for "new") and leaves its automatic place. Pins past the row's end go last.
 */
export function buildRow(ids: readonly string[], rule: WallRule | null, day: string, pool: ReadonlySet<string> = new Set(ids)): string[] {
  const pinAt = new Map<number, string>();
  if (rule && rule.mode === "mix") {
    for (const [k, s] of Object.entries(rule.spots)) if (s.g && pool.has(s.g) && live(s, day)) pinAt.set(Number(k), s.g);
  }
  if (!pinAt.size) return [...ids];
  const pinned = new Set(pinAt.values());
  const rest = ids.filter((id) => !pinned.has(id));
  const out: string[] = [];
  const total = rest.length + pinAt.size;
  for (let i = 0, j = 0; i < total; i++) {
    const id = pinAt.get(i) ?? rest[j++];
    if (id) out.push(id);
    pinAt.delete(i);
  }
  for (const id of [...pinAt.entries()].sort((a, b) => a[0] - b[0]).map((e) => e[1])) out.push(id);
  return out;
}
