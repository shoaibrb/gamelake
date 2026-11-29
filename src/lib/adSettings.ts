/**
 * Ads (Shoaib, 20 Nov 2026 for guides, 29 Nov 2026 for game pages): AdSense units on guide pages and, around the
 * game, on game pages; never on the home page, inside games, in embeds or in the app. Admin › Partners › Ads edits these settings (D1 `settings` key `ads`);
 * the site reads the public part from /api/config. No imports: the API (functions/api) uses it too.
 *
 * Slots (the approved canvas "GameLake guide ads and consent banner"):
 *   g1   in-article, after the 2nd section
 *   g2   in-article, after the 5th section, only in guides with 6+ sections
 *   g3   in-article, after the FAQ
 *   rail display 300×600, desktop only, in the right margin while reading
 *
 * `cmp`: Google's consent banner (AdSense › Privacy & messaging) replaces GameLake's own one in the EU, UK and
 * Switzerland. Off until Shoaib has published the message there, so visitors are never left without a banner.
 */

export const GUIDE_SLOTS = ["g1", "g2", "g3", "rail"] as const;
export type GuideSlot = (typeof GUIDE_SLOTS)[number];
/**
 * Game pages (layout A, Shoaib approved 29 Nov 2026), around the game and never inside it:
 *   p1 300×250 at the top of the cover column beside the game (phones: between the cover rows)
 *   p2 728×90 under the row of covers, 760 px and wider
 *   p3 300×600 in the rail beside the guide, 1100 px and wider
 *   p4 160×600 left of the game, 1800 px and wider (Shoaib approved, 29 Nov 2026: a 32 px gap from the game's edge)
 * Each spot shows GameLake's own covers or the daily banner until it's switched on with a unit ID.
 */
export const GAME_SLOTS = ["p1", "p2", "p3", "p4"] as const;
export type GameSlot = (typeof GAME_SLOTS)[number];
export const AD_SLOTS = [...GUIDE_SLOTS, ...GAME_SLOTS] as const;
export type AdSlot = (typeof AD_SLOTS)[number];

export const AD_LOCALES = [
  "en",
  "es",
  "pt",
  "tr",
  "fr",
  "de",
  "pl",
  "it",
  "nl",
  "sv",
  "ja",
  "ko",
] as const;

export type AdSettings = {
  v: 2;
  /** Master switch for guide ads. */
  enabled: boolean;
  /** Master switch for the ad spots on game pages. */
  games: boolean;
  /** Google's test ads (data-adtest="on"): layout checks without real impressions or clicks. */
  test: boolean;
  /** Google's consent banner in place of GameLake's own (EU, UK, Switzerland). */
  cmp: boolean;
  client: string;
  slots: Record<AdSlot, { on: boolean; id: string }>;
  /** Languages whose pages (guides and games) show no ads. */
  offLocales: string[];
  /** Guide pages that show no ads, as paths ("/guides/backgammon-strategy/"). */
  exclude: string[];
};

/** What /api/config sends: null when guide ads are off; `cmp` always. */
export type PublicAds = {
  ads: {
    client: string;
    test: boolean;
    /** Only the slots of the page kinds switched on (guide slots while guide ads are on, game slots while game ads are on). */
    slots: Partial<Record<AdSlot, string>>;
    offLocales: string[];
    exclude: string[];
  } | null;
  cmp: { client: string } | null;
};

/** The units Shoaib made on 20 Nov 2026 (AdSense › Ads › By ad unit); not secret, they sit in every page's code. */
export function defaultAds(): AdSettings {
  return {
    v: 2,
    enabled: false,
    games: false,
    test: false,
    cmp: false,
    client: "ca-pub-9795946633198707",
    slots: {
      g1: { on: true, id: "7183195211" },
      g2: { on: true, id: "1930868535" },
      g3: { on: true, id: "1519357885" },
      rail: { on: true, id: "3379681577" },
      p1: { on: false, id: "" },
      p2: { on: false, id: "" },
      p3: { on: false, id: "" },
      p4: { on: false, id: "" },
    },
    offLocales: [],
    exclude: [],
  };
}

export type AdError = "bad_client" | "bad_slot" | "bad_path";

/** "https://gamelake.com/es/guias/x?y#z" or "es/guias/x" → "/es/guias/x/"; null when it isn't a path we could serve. */
export function adPath(raw: string): string | null {
  let s = raw.trim();
  if (!s) return null;
  try {
    if (/^https?:\/\//i.test(s)) s = new URL(s).pathname;
  } catch {
    return null;
  }
  s = s.split(/[?#]/)[0];
  try {
    s = decodeURIComponent(s);
  } catch {
    return null;
  }
  if (!s.startsWith("/")) s = `/${s}`;
  if (!s.endsWith("/")) s = `${s}/`;
  s = s.toLowerCase();
  return /^\/[a-z0-9\-/]{1,160}$/.test(s) && !s.includes("//") ? s : null;
}

/** Checks what the admin sent; anything unknown is dropped. */
export function cleanAds(b: unknown): AdSettings | AdError {
  const x = (b && typeof b === "object" ? b : {}) as Partial<
    Record<keyof AdSettings, unknown>
  >;
  const client = typeof x.client === "string" ? x.client.trim() : "";
  if (client && !/^ca-pub-\d{10,20}$/.test(client)) return "bad_client";
  const inSlots = (
    x.slots && typeof x.slots === "object" ? x.slots : {}
  ) as Record<string, { on?: unknown; id?: unknown } | undefined>;
  const slots = {} as AdSettings["slots"];
  for (const k of AD_SLOTS) {
    const v = inSlots[k] ?? {};
    const id = typeof v.id === "string" ? v.id.trim() : "";
    if (id && !/^\d{6,20}$/.test(id)) return "bad_slot";
    slots[k] = { on: v.on === true, id };
  }
  const offLocales = Array.isArray(x.offLocales)
    ? x.offLocales.filter((l): l is string =>
        (AD_LOCALES as readonly string[]).includes(l as string),
      )
    : [];
  const exclude: string[] = [];
  for (const p of Array.isArray(x.exclude) ? x.exclude.slice(0, 500) : []) {
    if (typeof p !== "string") return "bad_path";
    const c = adPath(p);
    if (!c) return "bad_path";
    if (!exclude.includes(c)) exclude.push(c);
  }
  return {
    v: 2,
    enabled: x.enabled === true,
    games: x.games === true,
    test: x.test === true,
    cmp: x.cmp === true,
    client,
    slots,
    offLocales: [...new Set(offLocales)],
    exclude,
  };
}

/** Stored settings; older ones (the home/game slots before 20 Nov 2026) start from the defaults, switched off. */
export function parseAds(raw: string | null | undefined): AdSettings {
  if (!raw) return defaultAds();
  try {
    const v = JSON.parse(raw) as { v?: number };
    if (v.v !== 2) return defaultAds();
    const c = cleanAds(v);
    return typeof c === "string" ? defaultAds() : c;
  } catch {
    return defaultAds();
  }
}

export function publicAds(s: AdSettings): PublicAds {
  const slots: Partial<Record<AdSlot, string>> = {};
  const add = (ks: readonly AdSlot[]) => {
    for (const k of ks) if (s.slots[k].on && s.slots[k].id) slots[k] = s.slots[k].id;
  };
  if (s.enabled) add(GUIDE_SLOTS);
  if (s.games) add(GAME_SLOTS);
  const live = !!s.client && Object.keys(slots).length > 0;
  return {
    ads: live
      ? {
          client: s.client,
          test: s.test,
          slots,
          offLocales: s.offLocales,
          exclude: s.exclude,
        }
      : null,
    cmp: s.cmp && s.client ? { client: s.client } : null,
  };
}
