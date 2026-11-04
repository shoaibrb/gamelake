/**
 * Sponsors, set per game from the admin portal (Sponsors tab):
 * - a button under the game (label + link, shown or hidden), on every game;
 * - a card-back picture for card games (Cards category), stored in D1 and served from
 *   /api/sponsor-back/<game>?v=<version> so browsers can cache it for good.
 * Only gamelake.com shows them; embedded games keep the normal look.
 */

export const SPONSOR_SCHEMA = `CREATE TABLE IF NOT EXISTS sponsor_art (
    game TEXT PRIMARY KEY,
    mime TEXT NOT NULL,
    data TEXT NOT NULL,
    updated_at INTEGER NOT NULL
  )`;

export type SponsorButton = { on: boolean; label: string; url: string };
export type SponsorSettings = { buttons: Record<string, SponsorButton>; backs: Record<string, number> };
/** What the site needs per game (only games with something switched on). */
export type PublicSponsors = Record<string, { back?: string; button?: { label: string; url: string } }>;

export const isGameId = (x: unknown): x is string => typeof x === "string" && /^[a-z0-9]{2,24}$/.test(x);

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

export const cleanLabel = (raw: unknown): string => (typeof raw === "string" ? raw.replace(/\s+/g, " ").trim().slice(0, 40) : "");

export async function readSponsors(db: D1Database): Promise<SponsorSettings> {
  const row = await db.prepare("SELECT value FROM settings WHERE key = 'sponsors'").first<{ value: string }>().catch(() => null);
  const empty: SponsorSettings = { buttons: {}, backs: {} };
  if (!row) return empty;
  try {
    const v = JSON.parse(row.value) as Partial<SponsorSettings>;
    return { buttons: v.buttons ?? {}, backs: v.backs ?? {} };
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
  const out: PublicSponsors = {};
  for (const [game, b] of Object.entries(v.buttons)) {
    if (b.on && b.label && b.url) out[game] = { ...out[game], button: { label: b.label, url: b.url } };
  }
  for (const [game, ver] of Object.entries(v.backs)) {
    if (ver) out[game] = { ...out[game], back: `/api/sponsor-back/${game}?v=${ver}` };
  }
  return out;
}

const MIMES = new Set(["image/webp", "image/png", "image/jpeg"]);
/** Largest card back accepted (the portal shrinks uploads to ~360×504 webp, far below this). */
const MAX_BASE64 = 600_000;

/** "data:image/webp;base64,…" → parts, or null if it isn't a small picture. */
export function parseImage(raw: unknown): { mime: string; data: string } | null {
  if (typeof raw !== "string" || raw.length > MAX_BASE64 + 40) return null;
  const m = /^data:(image\/(?:webp|png|jpeg));base64,([A-Za-z0-9+/=]+)$/.exec(raw);
  if (!m || !MIMES.has(m[1])) return null;
  return { mime: m[1], data: m[2] };
}

export async function serveBack(db: D1Database, game: string): Promise<Response> {
  const row = await db.prepare("SELECT mime, data FROM sponsor_art WHERE game = ?").bind(game).first<{ mime: string; data: string }>();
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
