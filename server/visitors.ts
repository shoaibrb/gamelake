/**
 * Unique visitors without cookies and without keeping IP addresses.
 *
 * Each UTC day gets a fresh random salt (kept in D1 only for that day and the next,
 * then deleted). Each UTC month gets one too (kept until the month after), so a browser
 * can be counted once per month as well (true monthly unique visitors). A visitor's id for the day is SHA-256(salt + IP + user agent + scope),
 * cut to 16 hex characters. The same browser gets the same id all day, so reloads
 * aren't new visitors; tomorrow it gets an unrelated id, and once the salt is gone
 * nobody (us included) can link an id back to an IP address.
 */

let salts: { day: string; salt: string } | null = null;

async function dailySalt(db: D1Database, day: string): Promise<string> {
  if (salts?.day === day) return salts.salt;
  const key = `salt:${day}`;
  const fresh = [...crypto.getRandomValues(new Uint8Array(24))].map((b) => b.toString(16).padStart(2, "0")).join("");
  // first isolate to ask creates it; everyone reads the same one back
  await db.prepare("INSERT OR IGNORE INTO settings (key, value, updated_at) VALUES (?, ?, ?)").bind(key, fresh, Math.floor(Date.now() / 1000)).run();
  const row = await db.prepare("SELECT value FROM settings WHERE key = ?").bind(key).first<{ value: string }>();
  const salt = row?.value ?? fresh;
  salts = { day, salt };
  // a new day in this isolate: drop old salts and old visitor ids (once per isolate per day is plenty)
  const yesterday = new Date(Date.parse(`${day}T00:00:00Z`) - 86_400_000).toISOString().slice(0, 10);
  const cutoff = new Date(Date.parse(`${day}T00:00:00Z`) - 35 * 86_400_000).toISOString().slice(0, 10);
  await db
    .batch([
      db.prepare("DELETE FROM settings WHERE key LIKE 'salt:%' AND key < ?").bind(`salt:${yesterday}`),
      db.prepare("DELETE FROM visitor_days WHERE day < ?").bind(cutoff),
      db.prepare("DELETE FROM embed_viewers WHERE day < ?").bind(cutoff),
    ])
    .catch(() => {});
  return salt;
}

/** Today's anonymous id for this browser within `scope` (e.g. "site", "embed"). */
export async function visitorId(db: D1Database, req: Request, day: string, scope: string): Promise<string> {
  const ip = req.headers.get("cf-connecting-ip") ?? req.headers.get("x-real-ip") ?? "local";
  const ua = req.headers.get("user-agent") ?? "";
  const salt = await dailySalt(db, day);
  const d = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${salt}|${scope}|${ip}|${ua}`)));
  return [...d.slice(0, 8)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export const VISITOR_SCHEMA = [
  // one row per anonymous visitor per day on gamelake.com itself
  `CREATE TABLE IF NOT EXISTS visitor_days (
    day TEXT NOT NULL,
    vid TEXT NOT NULL,
    PRIMARY KEY (day, vid)
  )`,
  // one row per anonymous viewer per day, embedding site and game
  `CREATE TABLE IF NOT EXISTS embed_viewers (
    day TEXT NOT NULL,
    site TEXT NOT NULL,
    game TEXT NOT NULL,
    vid TEXT NOT NULL,
    PRIMARY KEY (day, site, game, vid)
  )`,
];

/** "2026-11" for a "2026-11-04" day key. */
export const monthOf = (day: string) => day.slice(0, 7);

let monthSalt: { month: string; salt: string } | null = null;

async function salted(db: D1Database, key: string): Promise<string> {
  const fresh = [...crypto.getRandomValues(new Uint8Array(24))].map((b) => b.toString(16).padStart(2, "0")).join("");
  await db.prepare("INSERT OR IGNORE INTO settings (key, value, updated_at) VALUES (?, ?, ?)").bind(key, fresh, Math.floor(Date.now() / 1000)).run();
  const row = await db.prepare("SELECT value FROM settings WHERE key = ?").bind(key).first<{ value: string }>();
  return row?.value ?? fresh;
}

/**
 * This month's anonymous id for this browser (same recipe as the daily id, with a monthly salt).
 * The salt of the month before last is deleted, so old ids can't be linked to anything.
 */
export async function monthVisitorId(db: D1Database, req: Request, day: string, scope: string): Promise<string> {
  const month = monthOf(day);
  if (monthSalt?.month !== month) {
    monthSalt = { month, salt: await salted(db, `msalt:${month}`) };
    const [y, m] = month.split("-").map(Number);
    const prev = new Date(Date.UTC(y, m - 2, 1)).toISOString().slice(0, 7);
    await db.prepare("DELETE FROM settings WHERE key LIKE 'msalt:%' AND key < ?").bind(`msalt:${prev}`).run().catch(() => {});
  }
  const ip = req.headers.get("cf-connecting-ip") ?? req.headers.get("x-real-ip") ?? "local";
  const ua = req.headers.get("user-agent") ?? "";
  const d = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${monthSalt.salt}|${scope}|${ip}|${ua}`)));
  return [...d.slice(0, 8)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
