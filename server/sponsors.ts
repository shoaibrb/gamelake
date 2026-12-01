/**
 * Sponsors (v2, 17 Nov 2026, Shoaib approved the "GameLake admin redesign" boards 9–12):
 * - sponsors are kept once (name, link, button label, small text, end-card line, logo, internal contact);
 * - a game deal links a game to a sponsor between two dates, with placements switched on or off:
 *   the end card (logo, line, Visit link), the button under the game, the "Presented by" chip in the top bar, and the
 *   game's own in-game spot where it has one (only Rooftop Scramble's billboards, `SPOT_GAMES`);
 * - a deal may offer a sponsored reward players earn by playing (a card back for card games, a ball for Mini Golf);
 * - bundles: one sponsor across the dailies, the limited-time event, the Valentine's page or the Christmas and
 *   New Year pages, between two dates;
 * - sponsor jigsaw pictures, optionally the Daily Jigsaw on chosen dates.
 * No table colours, accent colours or forced card backs any more: each game keeps its own look, and card backs are
 * the player's own rewards. Pictures are kept in D1 `sponsor_art` and served from /api/sponsor-art/<key>?v=.
 * Only gamelake.com shows sponsors; embedded games never do.
 */

export const SPONSOR_SCHEMA = `CREATE TABLE IF NOT EXISTS sponsor_art (
    game TEXT PRIMARY KEY,
    mime TEXT NOT NULL,
    data TEXT NOT NULL,
    updated_at INTEGER NOT NULL
  )`;

import type { Brand, PublicGameSponsor, PublicReward, PublicSponsors, RewardKind } from "../src/lib/sponsorTypes";
export type { Brand, PublicGameSponsor, PublicReward, PublicSponsors, RewardKind };

export type Pic = { key: string; v: number };
export type Sponsor = { id: string; name: string; link: string; label: string; tag?: string; line?: string; contact?: string; logo?: Pic };
/** A reward players earn: `plays` rounds of the deal's game (or, in the event bundle, `days` event days). */
export type SponsorReward = { on: boolean; name: string; kind: RewardKind; plays?: number; days?: number; pic?: Pic; color?: string; glow?: string };
/** Games with an in-game logo spot (17 Nov 2026: the small spots in other games were removed). */
const SPOT_GAMES = new Set(["rooftop"]);

export type Placement = "end" | "button" | "chip" | "spot";
export type GameDeal = { sponsor: string; from?: string; to?: string } & Record<Placement, boolean> & { reward?: SponsorReward };
export { BUNDLES, type BundleId } from "../src/lib/sponsorTypes";
import { BUNDLES, type BundleId } from "../src/lib/sponsorTypes";
export type Bundle = { sponsor: string; from?: string; to?: string; reward?: SponsorReward };
export type SponsorJigsaw = { id: string; sponsor?: string; title: string; url: string; on: boolean; v: number; dates?: string[] };
export type SponsorSettings = {
  v: 2;
  sponsors: Record<string, Sponsor>;
  games: Record<string, GameDeal>;
  bundles: Partial<Record<BundleId, Bundle>>;
  jigsaw: SponsorJigsaw[];
  /** Pictures left from the first version (card backs, backdrops) to delete on the next save. */
  orphans?: string[];
};

export const isGameId = (x: unknown): x is string => typeof x === "string" && /^[a-z0-9]{2,24}$/.test(x);
export const isSponsorId = (x: unknown): x is string => typeof x === "string" && /^[a-z0-9]{6,12}$/.test(x);
/** Art keys: old per-game ones ("<game>", "logo:<game>"), jigsaw pictures, sponsor logos, reward card backs. */
export const isArtKey = (x: string) => /^(?:[a-z0-9]{2,24}|logo:[a-z0-9]{2,24}|jig:[a-z0-9]{6,16}|slogo:[a-z0-9]{6,12}|rback:[a-z0-9]{2,24}|author:[a-z0-9-]{1,40})$/.test(x);
export const isDay = (x: unknown): x is string => typeof x === "string" && /^\d{4}-\d{2}-\d{2}$/.test(x) && new Date(`${x}T00:00:00Z`).toISOString().slice(0, 10) === x;

/** Dates for the Daily Jigsaw ("YYYY-MM-DD"), cleaned: real dates only, no repeats, sorted, at most 120. */
export function cleanDates(raw: unknown): string[] | null {
  if (!Array.isArray(raw) || raw.length > 120) return null;
  const out = new Set<string>();
  for (const d of raw) {
    if (!isDay(d)) return null;
    out.add(d);
  }
  return [...out].sort();
}
export const artUrl = (p: Pic) => `/api/sponsor-art/${p.key}?v=${p.v}`;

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
export function cleanHex(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const m = /^#?([0-9a-f]{6})$/i.exec(raw.trim());
  return m ? `#${m[1].toLowerCase()}` : null;
}

const EMPTY = (): SponsorSettings => ({ v: 2, sponsors: {}, games: {}, bundles: {}, jigsaw: [] });

type V1 = {
  buttons?: Record<string, { on: boolean; label: string; url: string; tag?: string }>;
  backs?: Record<string, number>;
  bgs?: Record<string, number>;
  logos?: Record<string, number>;
  looks?: Record<string, { chip?: boolean; line?: string }>;
  jigsaw?: SponsorJigsaw[];
};

/**
 * The first version kept a button, logo and look per game. Each game that had a sponsor becomes a sponsor of its own
 * (named after its button label) with an open-ended deal; card backs, backdrops and colours are dropped.
 */
function fromV1(o: V1, id: () => string): SponsorSettings {
  const v = EMPTY();
  const ids = new Set([...Object.keys(o.buttons ?? {}), ...Object.keys(o.logos ?? {})]);
  for (const g of ids) {
    if (!isGameId(g)) continue;
    const b = o.buttons?.[g];
    const logo = o.logos?.[g];
    if (!b?.url && !logo) continue;
    const sid = id();
    v.sponsors[sid] = {
      id: sid,
      name: b?.label || `Sponsor of ${g}`,
      link: b?.url ?? "",
      label: b?.label ?? "",
      ...(b?.tag ? { tag: b.tag } : {}),
      ...(o.looks?.[g]?.line ? { line: o.looks[g].line } : {}),
      ...(logo ? { logo: { key: `logo:${g}`, v: logo } } : {}),
    };
    v.games[g] = { sponsor: sid, end: !!logo, button: !!(b?.on && b.url), chip: !!(logo && o.looks?.[g]?.chip), spot: !!logo };
  }
  v.jigsaw = Array.isArray(o.jigsaw) ? o.jigsaw : [];
  v.orphans = [...Object.keys(o.backs ?? {}), ...Object.keys(o.bgs ?? {}).map((g) => `bg:${g}`)];
  return v;
}

export async function readSponsors(db: D1Database, id: () => string = randomId): Promise<SponsorSettings> {
  const row = await db.prepare("SELECT value FROM settings WHERE key = 'sponsors'").first<{ value: string }>().catch(() => null);
  if (!row) return EMPTY();
  try {
    const o = JSON.parse(row.value) as Partial<SponsorSettings> & V1;
    if (o.v !== 2) return fromV1(o, id);
    return { v: 2, sponsors: o.sponsors ?? {}, games: o.games ?? {}, bundles: o.bundles ?? {}, jigsaw: Array.isArray(o.jigsaw) ? o.jigsaw : [] };
  } catch {
    return EMPTY();
  }
}

export async function writeSponsors(db: D1Database, v: SponsorSettings, now: number) {
  if (v.orphans?.length) {
    await db.batch(v.orphans.map((k) => db.prepare("DELETE FROM sponsor_art WHERE game = ?").bind(k)));
    delete v.orphans;
  }
  await db
    .prepare("INSERT INTO settings (key, value, updated_at) VALUES ('sponsors', ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at")
    .bind(JSON.stringify(v), now)
    .run();
}

export function randomId(): string {
  const a = crypto.getRandomValues(new Uint8Array(6));
  return [...a].map((x) => "abcdefghijklmnopqrstuvwxyz0123456789"[x % 36]).join("");
}

/** Is a deal running on `day` (UTC "YYYY-MM-DD")? Open ends run for good. */
export const running = (d: { from?: string; to?: string }, day: string) => (!d.from || d.from <= day) && (!d.to || day <= d.to);

/** Card games and Dominoes offer a card back; Mini Golf a ball; other games have no sponsored reward. */
export function rewardKindFor(game: string, category: string | undefined): RewardKind | null {
  if (game === "minigolf") return "ball";
  if (category === "cards" || game === "dominoes") return "back";
  return null;
}

export function brandOf(s: Sponsor): Brand {
  return {
    s: s.id,
    name: s.name,
    url: s.link,
    ...(s.logo ? { src: artUrl(s.logo) } : {}),
    ...(s.tag ? { tag: s.tag } : {}),
    ...(s.line ? { line: s.line } : {}),
  };
}

function publicReward(id: string, r: SponsorReward | undefined, s: Sponsor, until: string | undefined): PublicReward | undefined {
  if (!r?.on || !r.name || (r.kind === "back" && !r.pic) || (r.kind === "ball" && !r.color)) return undefined;
  return {
    id,
    kind: r.kind,
    name: r.name,
    sponsor: s.name,
    ...(r.plays ? { plays: r.plays } : {}),
    ...(r.days ? { days: r.days } : {}),
    ...(r.pic ? { src: artUrl(r.pic) } : {}),
    ...(r.color ? { color: r.color } : {}),
    ...(r.glow ? { glow: r.glow } : {}),
    ...(until ? { until } : {}),
  };
}

/** What the site needs today: only running deals, only placements that are on, only sponsors that exist. */
export function publicSponsors(v: SponsorSettings, day: string): PublicSponsors {
  const games: PublicSponsors["games"] = {};
  for (const [g, d] of Object.entries(v.games)) {
    const s = v.sponsors[d.sponsor];
    if (!s || !running(d, day)) continue;
    const brand = brandOf(s);
    const out: PublicGameSponsor = { brand };
    if (d.end && brand.src) out.end = true;
    if (d.chip && brand.src) out.chip = true;
    if (d.spot && brand.src && SPOT_GAMES.has(g)) out.spot = true;
    if (d.button && s.link && (s.label || s.name)) out.button = { label: s.label || s.name };
    const reward = publicReward(`sp-${g}-${s.id}`, d.reward, s, d.to);
    if (reward) out.reward = reward;
    if (out.end || out.chip || out.spot || out.button || out.reward) games[g] = out;
  }
  const bundles: PublicSponsors["bundles"] = {};
  for (const b of BUNDLES) {
    const d = v.bundles[b];
    const s = d && v.sponsors[d.sponsor];
    if (!d || !s || !running(d, day)) continue;
    const reward = publicReward(`sp-${b}-${s.id}`, d.reward, s, d.to);
    bundles[b] = { ...brandOf(s), ...(reward ? { reward } : {}) };
  }
  const jigsaw = v.jigsaw
    .filter((j) => j.on)
    .map((j) => {
      const s = j.sponsor ? v.sponsors[j.sponsor] : undefined;
      return {
        id: j.id,
        title: j.title,
        url: j.url || s?.link || "",
        src: artUrl({ key: `jig:${j.id}`, v: j.v }),
        ...(j.dates?.length ? { dates: j.dates } : {}),
        ...(s ? { s: s.id } : {}),
      };
    });
  return { games, bundles, jigsaw };
}

const MIMES = new Set(["image/webp", "image/png", "image/jpeg"]);
/** Largest picture accepted (the portal shrinks uploads first: card backs 360×504, jigsaw 1024×768,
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

/* ---------------- report: views and clicks counted by the site's own visit counting ---------------- */

/**
 * A sponsor's numbers between two days: per placement and where, times seen, people reached and clicks
 * (visit_acts kinds "sv" seen, "sc" clicked, "sr" reward unlocked, "sw" reward worn; `game` = "<sponsor>:<place>:<where>").
 * Real people only, like the rest of Insights.
 */
/** Views, clicks, unlocks and wears of one sponsor's placements between two days (sid "" = all sponsors). */
export async function sponsorReport(db: D1Database, sid: string, from: string, to: string) {
  const who = "COALESCE('u:' || v.uid, 'v:' || v.vid, 's:' || v.sid)";
  const real = "v.human = 1 AND v.dc = 0 AND v.staff = 0";
  // "" = every sponsor (Admin › Sponsors › All deals)
  const like = sid ? `${sid}:%` : "%:%";
  const rows = await db
    .prepare(
      `SELECT a.kind, a.game, COUNT(*) AS n, COUNT(DISTINCT ${who}) AS people FROM visit_acts a JOIN visits v ON v.sid = a.sid
       WHERE a.day >= ? AND a.day <= ? AND a.kind IN ('sv', 'sc', 'sr', 'sw') AND a.game LIKE ? AND ${real} GROUP BY a.kind, a.game`,
    )
    .bind(from, to, like)
    .all<{ kind: string; game: string; n: number; people: number }>();
  const reach = await db
    .prepare(
      `SELECT COUNT(DISTINCT ${who}) AS people FROM visit_acts a JOIN visits v ON v.sid = a.sid
       WHERE a.day >= ? AND a.day <= ? AND a.kind = 'sv' AND a.game LIKE ? AND ${real}`,
    )
    .bind(from, to, like)
    .first<{ people: number }>();
  return { rows: rows.results ?? [], people: reach?.people ?? 0 };
}

/* ---------------- share links for a report (a sponsor can open it without an account) ---------------- */

async function reportKey(db: D1Database): Promise<CryptoKey> {
  let row = await db.prepare("SELECT value FROM settings WHERE key = 'report_key'").first<{ value: string }>();
  if (!row) {
    const raw = [...crypto.getRandomValues(new Uint8Array(32))].map((x) => x.toString(16).padStart(2, "0")).join("");
    await db.prepare("INSERT OR IGNORE INTO settings (key, value, updated_at) VALUES ('report_key', ?, ?)").bind(raw, Math.floor(Date.now() / 1000)).run();
    row = await db.prepare("SELECT value FROM settings WHERE key = 'report_key'").first<{ value: string }>();
  }
  const bytes = Uint8Array.from((row?.value ?? "").match(/../g) ?? [], (h) => parseInt(h, 16));
  return crypto.subtle.importKey("raw", bytes, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
}

async function sign(db: D1Database, msg: string): Promise<string> {
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", await reportKey(db), new TextEncoder().encode(msg)));
  return [...sig.slice(0, 16)].map((x) => x.toString(16).padStart(2, "0")).join("");
}

/** A token for one sponsor's report between two days ("<sponsor>.<from>.<to>.<signature>"). */
export async function reportToken(db: D1Database, sid: string, from: string, to: string): Promise<string> {
  return `${sid}.${from}.${to}.${await sign(db, `${sid}|${from}|${to}`)}`;
}

/** The sponsor, dates and numbers a token stands for, or null when it isn't one of ours. */
export async function readReportToken(db: D1Database, t: string): Promise<{ sid: string; from: string; to: string } | null> {
  const m = /^([a-z0-9]{6,12})\.(\d{4}-\d{2}-\d{2})\.(\d{4}-\d{2}-\d{2})\.([0-9a-f]{32})$/.exec(t);
  if (!m || !isDay(m[2]) || !isDay(m[3])) return null;
  const want = await sign(db, `${m[1]}|${m[2]}|${m[3]}`);
  let d = 0;
  for (let i = 0; i < want.length; i++) d |= want.charCodeAt(i) ^ m[4].charCodeAt(i);
  return d === 0 ? { sid: m[1], from: m[2], to: m[3] } : null;
}
