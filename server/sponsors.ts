/**
 * Sponsors, set per game from the admin portal (Sponsors tab):
 * - a button under the game (sponsor text + label + link, shown or hidden), on every game;
 * - a backdrop picture behind the board (replaces the painted lake), on every game;
 * - a card-back picture for card games (Cards category), also used as the tile back on Dominoes;
 * - a logo (transparent PNG/WebP), shown on the win screen of every game and in game-specific spots (board or
 *   table centre, Mahjong under the tiles, Mini Golf billboard, Pinball bumpers, bonus items);
 * - sponsor jigsaw pictures, offered in Jigsaw's picture picker, optionally as the Daily Jigsaw on chosen dates.
 * Pictures are stored in D1 (`sponsor_art`, keyed "<game>" for card backs, "bg:<game>", "logo:<game>", "jig:<id>") and served
 * from /api/sponsor-art/<key>?v=<version>, so browsers cache them for good.
 * Only gamelake.com shows them; embedded games keep the normal look.
 */

export const SPONSOR_SCHEMA = `CREATE TABLE IF NOT EXISTS sponsor_art (
    game TEXT PRIMARY KEY,
    mime TEXT NOT NULL,
    data TEXT NOT NULL,
    updated_at INTEGER NOT NULL
  )`;

export type SponsorButton = { on: boolean; label: string; url: string; tag?: string };
export type SponsorJigsaw = { id: string; title: string; url: string; on: boolean; v: number; dates?: string[] };
export type SponsorSettings = {
  buttons: Record<string, SponsorButton>;
  /** Card backs: game → picture version. */
  backs: Record<string, number>;
  /** Backdrops: game → picture version. */
  bgs: Record<string, number>;
  /** Logos: game → picture version. */
  logos: Record<string, number>;
  jigsaw: SponsorJigsaw[];
};
/** What the site needs (only things switched on). */
export type PublicSponsors = {
  games: Record<string, PublicGameSponsor>;
  jigsaw: { id: string; title: string; url: string; src: string; dates?: string[] }[];
};
export type PublicGameSponsor = {
  back?: string;
  bg?: string;
  button?: { label: string; url: string; tag?: string };
  /** The logo, with where it links (the button's link) and its small text (the button's), when set. */
  logo?: { src: string; url?: string; tag?: string };
};

export const isGameId = (x: unknown): x is string => typeof x === "string" && /^[a-z0-9]{2,24}$/.test(x);
export const isArtKey = (x: string) => /^(?:[a-z0-9]{2,24}|(?:bg|logo):[a-z0-9]{2,24}|jig:[a-z0-9]{6,16})$/.test(x);

/** Dates for the Daily Jigsaw ("YYYY-MM-DD"), cleaned: real dates only, no repeats, sorted, at most 120. */
export function cleanDates(raw: unknown): string[] | null {
  if (!Array.isArray(raw) || raw.length > 120) return null;
  const out = new Set<string>();
  for (const d of raw) {
    if (typeof d !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(d)) return null;
    const t = new Date(`${d}T00:00:00Z`);
    if (Number.isNaN(t.getTime()) || t.toISOString().slice(0, 10) !== d) return null;
    out.add(d);
  }
  return [...out].sort();
}
export const artUrl = (key: string, v: number) => `/api/sponsor-art/${key}?v=${v}`;

/** Sponsor links: http(s) only, no credentials, sensible length. */
export function cleanLink(raw: unknown): string | null {
  if (typeof raw !== "string" || raw.length > 500) return null;
  try {
    const u = new URL(raw.trim());
    if (u.protocol !== "https:" && u.protocol !== "http:") return null;
    if (u.username || u.password) return null;
    return u.toString();
  } catch {
    return null;
  }
}

export const cleanLabel = (raw: unknown, max = 40): string => (typeof raw === "string" ? raw.replace(/\s+/g, " ").trim().slice(0, max) : "");

export async function readSponsors(db: D1Database): Promise<SponsorSettings> {
  const row = await db.prepare("SELECT value FROM settings WHERE key = 'sponsors'").first<{ value: string }>().catch(() => null);
  const empty: SponsorSettings = { buttons: {}, backs: {}, bgs: {}, logos: {}, jigsaw: [] };
  if (!row) return empty;
  try {
    const v = JSON.parse(row.value) as Partial<SponsorSettings>;
    return { buttons: v.buttons ?? {}, backs: v.backs ?? {}, bgs: v.bgs ?? {}, logos: v.logos ?? {}, jigsaw: Array.isArray(v.jigsaw) ? v.jigsaw : [] };
  } catch {
    return empty;
  }
}

export async function writeSponsors(db: D1Database, v: SponsorSettings, now: number) {
  await db
    .prepare("INSERT INTO settings (key, value, updated_at) VALUES ('sponsors', ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at")
    .bind(JSON.stringify(v), now)
    .run();
}

export function publicSponsors(v: SponsorSettings): PublicSponsors {
  const games: PublicSponsors["games"] = {};
  const add = (g: string, x: PublicSponsors["games"][string]) => (games[g] = { ...games[g], ...x });
  for (const [g, b] of Object.entries(v.buttons)) {
    if (b.on && b.label && b.url) add(g, { button: { label: b.label, url: b.url, ...(b.tag ? { tag: b.tag } : {}) } });
  }
  for (const [g, ver] of Object.entries(v.backs)) if (ver) add(g, { back: artUrl(g, ver) });
  for (const [g, ver] of Object.entries(v.bgs)) if (ver) add(g, { bg: artUrl(`bg:${g}`, ver) });
  for (const [g, ver] of Object.entries(v.logos)) {
    if (!ver) continue;
    const b = v.buttons[g];
    add(g, { logo: { src: artUrl(`logo:${g}`, ver), ...(b?.url ? { url: b.url } : {}), ...(b?.tag ? { tag: b.tag } : {}) } });
  }
  const jigsaw = v.jigsaw
    .filter((j) => j.on)
    .map((j) => ({ id: j.id, title: j.title, url: j.url, src: artUrl(`jig:${j.id}`, j.v), ...(j.dates?.length ? { dates: j.dates } : {}) }));
  return { games, jigsaw };
}

const MIMES = new Set(["image/webp", "image/png", "image/jpeg"]);
/** Largest picture accepted (the portal shrinks uploads first: card backs 360×504, backdrops 1600×1000, jigsaw 1024×768,
 * logos at most 512 px on the longer side, transparency kept). */
export const MAX_IMAGE_CHARS = 950_000;

/** "data:image/webp;base64,…" → parts, or null if it isn't a picture of a sensible size. */
export function parseImage(raw: unknown): { mime: string; data: string } | null {
  if (typeof raw !== "string" || raw.length > MAX_IMAGE_CHARS + 40) return null;
  const m = /^data:(image\/(?:webp|png|jpeg));base64,([A-Za-z0-9+/=]+)$/.exec(raw);
  if (!m || !MIMES.has(m[1])) return null;
  return { mime: m[1], data: m[2] };
}

export async function saveArt(db: D1Database, key: string, img: { mime: string; data: string }, now: number) {
  await db
    .prepare("INSERT INTO sponsor_art (game, mime, data, updated_at) VALUES (?, ?, ?, ?) ON CONFLICT(game) DO UPDATE SET mime = excluded.mime, data = excluded.data, updated_at = excluded.updated_at")
    .bind(key, img.mime, img.data, now)
    .run();
}

export async function deleteArt(db: D1Database, key: string) {
  await db.prepare("DELETE FROM sponsor_art WHERE game = ?").bind(key).run();
}

export async function serveArt(db: D1Database, key: string): Promise<Response> {
  if (!isArtKey(key)) return new Response("Not found", { status: 404 });
  const row = await db.prepare("SELECT mime, data FROM sponsor_art WHERE game = ?").bind(key).first<{ mime: string; data: string }>();
  if (!row) return new Response("Not found", { status: 404, headers: { "cache-control": "no-store" } });
  const bin = Uint8Array.from(atob(row.data), (c) => c.charCodeAt(0));
  return new Response(bin, {
    headers: {
      "content-type": row.mime,
      // the address carries a version, so a new picture gets a new address
      "cache-control": "public, max-age=31536000, immutable",
      "x-content-type-options": "nosniff",
    },
  });
}
