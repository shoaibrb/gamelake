/**
 * Site analytics for the admin portal and sponsor reports. No cookies, no stored IP addresses.
 *
 * Every page view / game start / game finish (src/lib/track.ts → /api/event) adds 1 to a daily total
 * by page, language, device and country (`traffic`). The country comes from Cloudflare for that request;
 * the IP itself is never written anywhere.
 *
 * People are counted with anonymous ids (server/visitors.ts): a daily id (one browser = one visitor per
 * day, `visitor_days`) and a monthly id (one browser = one visitor per calendar month, `visitor_months`),
 * so monthly unique visitors are real uniques, not daily counts added up. A visitor who starts a game
 * is an "active player" for that day and month. Guest accounts don't count here at all, so one person
 * with a phone and a laptop isn't two players in the players list's sense.
 */
import { monthOf, monthVisitorId, visitorId } from "./visitors";

export const ANALYTICS_SCHEMA = [
  `CREATE TABLE IF NOT EXISTS traffic (
    day TEXT NOT NULL,
    page TEXT NOT NULL,
    kind TEXT NOT NULL,
    locale TEXT NOT NULL,
    device TEXT NOT NULL,
    country TEXT NOT NULL,
    n INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (day, page, kind, locale, device, country)
  )`,
  `CREATE TABLE IF NOT EXISTS visitor_months (
    month TEXT NOT NULL,
    vid TEXT NOT NULL,
    country TEXT NOT NULL,
    device TEXT NOT NULL,
    locale TEXT NOT NULL,
    days INTEGER NOT NULL DEFAULT 1,
    last_day TEXT NOT NULL,
    played INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (month, vid)
  )`,
];

/** Columns added to the older daily visitor table (run once; "duplicate column" errors are ignored). */
export const ANALYTICS_MIGRATIONS = [
  `ALTER TABLE visitor_days ADD COLUMN country TEXT NOT NULL DEFAULT 'XX'`,
  `ALTER TABLE visitor_days ADD COLUMN device TEXT NOT NULL DEFAULT ''`,
  `ALTER TABLE visitor_days ADD COLUMN played INTEGER NOT NULL DEFAULT 0`,
];

/** Copy the old counters (no country) into `traffic` once, so earlier days stay in the charts. */
export async function migrateCounters(db: D1Database) {
  const done = await db.prepare("SELECT 1 FROM settings WHERE key = 'migrated:traffic'").first().catch(() => null);
  if (done) return;
  await db.batch([
    db.prepare("INSERT OR IGNORE INTO traffic (day, page, kind, locale, device, country, n) SELECT day, page, kind, locale, device, 'XX', n FROM counters"),
    db.prepare("INSERT OR IGNORE INTO settings (key, value, updated_at) VALUES ('migrated:traffic', '1', ?)").bind(Math.floor(Date.now() / 1000)),
  ]);
}

export function countryOf(req: Request): string {
  const c = (req as Request & { cf?: { country?: string } }).cf?.country;
  return typeof c === "string" && /^[A-Z0-9]{2}$/.test(c) ? c : "XX";
}

export async function recordEvent(db: D1Database, req: Request, day: string, e: { page: string; kind: string; locale: string; device: string }) {
  const country = countryOf(req);
  const stmts = [
    db
      .prepare(
        "INSERT INTO traffic (day, page, kind, locale, device, country, n) VALUES (?, ?, ?, ?, ?, ?, 1) ON CONFLICT(day, page, kind, locale, device, country) DO UPDATE SET n = n + 1",
      )
      .bind(day, e.page, e.kind, e.locale, e.device, country),
  ];
  if (e.kind === "view" || e.kind === "start") {
    const played = e.kind === "start" ? 1 : 0;
    const [vid, mvid] = await Promise.all([visitorId(db, req, day, "site"), monthVisitorId(db, req, day, "site")]);
    stmts.push(
      db
        .prepare(
          "INSERT INTO visitor_days (day, vid, country, device, played) VALUES (?, ?, ?, ?, ?) ON CONFLICT(day, vid) DO UPDATE SET played = MAX(played, excluded.played)",
        )
        .bind(day, vid, country, e.device, played),
      db
        .prepare(
          `INSERT INTO visitor_months (month, vid, country, device, locale, days, last_day, played) VALUES (?, ?, ?, ?, ?, 1, ?, ?)
           ON CONFLICT(month, vid) DO UPDATE SET
             days = days + (CASE WHEN last_day = excluded.last_day THEN 0 ELSE 1 END),
             last_day = excluded.last_day,
             played = MAX(played, excluded.played)`,
        )
        .bind(monthOf(day), mvid, country, e.device, e.locale, day, played),
    );
  }
  await db.batch(stmts);
}

const dayKey = (t: number) => new Date(t).toISOString().slice(0, 10);

export type PlayerRow = { id: string; name: string; username: string; level: number; hat: string; country: string | null; seen_at: number; plays: number };

export type Analytics = Awaited<ReturnType<typeof analytics>>;

/** Everything the Analytics section shows, for the last `range` days (UTC) plus calendar months. */
export async function analytics(db: D1Database, range: number, owners: string[] = []) {
  const nowMs = Date.now();
  const today = dayKey(nowMs);
  const since = dayKey(nowMs - (range - 1) * 86_400_000);
  const month = monthOf(today);
  const [y, m] = month.split("-").map(Number);
  const lastMonth = new Date(Date.UTC(y, m - 2, 1)).toISOString().slice(0, 7);
  const all = async <T>(sql: string, ...a: (string | number)[]) => (await db.prepare(sql).bind(...a).all<T>()).results ?? [];
  const one = async (sql: string, ...a: (string | number)[]) => (await db.prepare(sql).bind(...a).first<{ n: number }>())?.n ?? 0;
  // The owner and the team are left out of the player counts and lists, so testing the site doesn't inflate them.
  const ownerMarks = owners.length ? owners.map(() => "?").join(",") : "''";
  const notStaff = `u.id NOT IN (SELECT user_id FROM staff) AND LOWER(COALESCE(u.username, '')) NOT IN (${ownerMarks})`;
  const sinceTs = Math.floor(Date.parse(`${since}T00:00:00Z`) / 1000);

  const [perDayPeople, perDayTraffic, totals, byLocale, byGame, months, countries, devices, todayV, todayP, accounts, newAccounts, reminders, embedLoads, firstDay, topPlayers, newPlayers] =
    await Promise.all([
      all<{ d: string; visitors: number; players: number }>(
        "SELECT day AS d, COUNT(*) AS visitors, SUM(played) AS players FROM visitor_days WHERE day >= ? GROUP BY day ORDER BY day",
        since,
      ),
      all<{ d: string; views: number; starts: number; finishes: number }>(
        `SELECT day AS d, SUM(CASE WHEN kind = 'view' THEN n ELSE 0 END) AS views, SUM(CASE WHEN kind = 'start' THEN n ELSE 0 END) AS starts,
                SUM(CASE WHEN kind = 'finish' THEN n ELSE 0 END) AS finishes FROM traffic WHERE day >= ? GROUP BY day ORDER BY day`,
        since,
      ),
      db
        .prepare(
          `SELECT SUM(CASE WHEN kind = 'view' THEN n ELSE 0 END) AS views, SUM(CASE WHEN kind = 'start' THEN n ELSE 0 END) AS starts,
                  SUM(CASE WHEN kind = 'finish' THEN n ELSE 0 END) AS finishes FROM traffic WHERE day >= ?`,
        )
        .bind(since)
        .first<{ views: number | null; starts: number | null; finishes: number | null }>(),
      all<{ locale: string; n: number }>("SELECT locale, SUM(n) AS n FROM traffic WHERE day >= ? AND kind = 'view' GROUP BY locale ORDER BY n DESC", since),
      all<{ page: string; views: number; starts: number; finishes: number }>(
        `SELECT page, SUM(CASE WHEN kind = 'view' THEN n ELSE 0 END) AS views, SUM(CASE WHEN kind = 'start' THEN n ELSE 0 END) AS starts,
                SUM(CASE WHEN kind = 'finish' THEN n ELSE 0 END) AS finishes FROM traffic WHERE day >= ? GROUP BY page ORDER BY starts DESC, views DESC`,
        since,
      ),
      all<{ month: string; visitors: number; players: number; came_back: number }>(
        "SELECT month, COUNT(*) AS visitors, SUM(played) AS players, SUM(CASE WHEN days >= 2 THEN 1 ELSE 0 END) AS came_back FROM visitor_months GROUP BY month ORDER BY month DESC LIMIT 24",
      ),
      all<{ month: string; country: string; n: number }>(
        "SELECT month, country, COUNT(*) AS n FROM visitor_months WHERE month IN (?, ?) GROUP BY month, country ORDER BY n DESC",
        month,
        lastMonth,
      ),
      all<{ month: string; device: string; n: number }>(
        "SELECT month, device, COUNT(*) AS n FROM visitor_months WHERE month IN (?, ?) GROUP BY month, device ORDER BY n DESC",
        month,
        lastMonth,
      ),
      one("SELECT COUNT(*) AS n FROM visitor_days WHERE day = ?", today),
      one("SELECT COUNT(*) AS n FROM visitor_days WHERE day = ? AND played = 1", today),
      one(`SELECT COUNT(*) AS n FROM users u WHERE u.username IS NOT NULL AND ${notStaff}`, ...owners),
      one(`SELECT COUNT(*) AS n FROM users u WHERE u.username IS NOT NULL AND u.created_at >= ? AND ${notStaff}`, sinceTs, ...owners),
      one("SELECT COUNT(*) AS n FROM push_subs"),
      one("SELECT COALESCE(SUM(n), 0) AS n FROM embed_counters WHERE day >= ?", since),
      db.prepare("SELECT MIN(day) AS d FROM visitor_months").first<{ d: string | null }>().catch(() => null),
      // People, not browsers: only registered accounts are listed, so one person on two devices appears once.
      all<PlayerRow>(
        `SELECT u.id, u.name, u.username, u.level, u.hat, u.country, u.seen_at, COUNT(*) AS plays
         FROM scores s JOIN users u ON u.id = s.user_id
         WHERE s.created_at >= ? AND u.username IS NOT NULL AND u.banned = 0 AND ${notStaff}
         GROUP BY u.id ORDER BY plays DESC, u.seen_at DESC LIMIT 5`,
        sinceTs,
        ...owners,
      ),
      all<PlayerRow>(
        `SELECT u.id, u.name, u.username, u.level, u.hat, u.country, u.seen_at, (SELECT COUNT(*) FROM scores s WHERE s.user_id = u.id) AS plays
         FROM users u WHERE u.username IS NOT NULL AND u.banned = 0 AND ${notStaff}
         ORDER BY u.created_at DESC LIMIT 5`,
        ...owners,
      ),
    ]);

  const sum = (xs: { visitors: number }[]) => xs.reduce((a, x) => a + x.visitors, 0);
  return {
    range,
    since,
    today,
    month,
    lastMonth,
    /** First day with monthly unique counting (months before it aren't measured). */
    monthsSince: (firstDay as { d: string | null } | null)?.d ?? null,
    today_: { visitors: todayV, players: todayP, games: perDayTraffic.find((x) => x.d === today)?.starts ?? 0 },
    totals: { views: totals?.views ?? 0, starts: totals?.starts ?? 0, finishes: totals?.finishes ?? 0, avgDailyVisitors: perDayPeople.length ? Math.round((sum(perDayPeople) / range) * 10) / 10 : 0 },
    perDay: { people: perDayPeople, traffic: perDayTraffic },
    months: months.map((x) => ({ month: x.month, visitors: x.visitors, players: x.players, returning: x.came_back })),
    countries,
    devices,
    byLocale,
    byGame,
    accounts,
    newAccounts,
    reminders,
    embedLoads,
    topPlayers,
    newPlayers,
  };
}
