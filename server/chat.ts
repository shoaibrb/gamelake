/**
 * Table chat: what is kept, and the moderation that sits on it (Shoaib, 18 Nov 2026). Free typing only at private tables, for
 * signed-up players (13+) who have finished 3 online games; strangers get the preset emotes only. Used by the table server
 * (tables/src/index.ts), the API (functions/api: Admin › Moderation, a player's appeal) and the cron (clean-up).
 *
 * chat_log      every typed message for 30 days, the ones the filter stopped too (`flag` = why, `shown` = 0).
 * chat_reports  a player's report, with a copy of the table's last messages (kept with the case, a year).
 * chat_actions  every moderation step (auto or by staff): warn, mute, ban, lift, dismiss, held; with the player's appeal. A year.
 * chat_mutes    who can't chat right now (one row per account), for the table server's quick check.
 */
export const CHAT_SCHEMA = [
  `CREATE TABLE IF NOT EXISTS chat_log (
    id INTEGER PRIMARY KEY AUTOINCREMENT, at INTEGER NOT NULL, tbl TEXT NOT NULL, game TEXT NOT NULL,
    uid TEXT NOT NULL, name TEXT NOT NULL, text TEXT NOT NULL, flag TEXT NOT NULL DEFAULT '', shown INTEGER NOT NULL DEFAULT 1
  )`,
  `CREATE INDEX IF NOT EXISTS chat_log_uid ON chat_log (uid, at)`,
  `CREATE INDEX IF NOT EXISTS chat_log_tbl ON chat_log (tbl, at)`,
  `CREATE INDEX IF NOT EXISTS chat_log_at ON chat_log (at)`,
  `CREATE TABLE IF NOT EXISTS chat_reports (
    id INTEGER PRIMARY KEY AUTOINCREMENT, at INTEGER NOT NULL, tbl TEXT NOT NULL, game TEXT NOT NULL,
    by_uid TEXT NOT NULL, by_name TEXT NOT NULL, uid TEXT NOT NULL, name TEXT NOT NULL, reason TEXT NOT NULL,
    snapshot TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'open', action_id INTEGER
  )`,
  `CREATE INDEX IF NOT EXISTS chat_reports_status ON chat_reports (status, at)`,
  `CREATE INDEX IF NOT EXISTS chat_reports_uid ON chat_reports (uid, at)`,
  `CREATE TABLE IF NOT EXISTS chat_actions (
    id INTEGER PRIMARY KEY AUTOINCREMENT, at INTEGER NOT NULL, uid TEXT NOT NULL, name TEXT NOT NULL, kind TEXT NOT NULL,
    until INTEGER, reason TEXT NOT NULL DEFAULT '', by TEXT NOT NULL, reports TEXT NOT NULL DEFAULT '[]',
    appeal TEXT, appeal_at INTEGER, appeal_status TEXT NOT NULL DEFAULT '', note TEXT NOT NULL DEFAULT ''
  )`,
  `CREATE INDEX IF NOT EXISTS chat_actions_uid ON chat_actions (uid, at)`,
  `CREATE INDEX IF NOT EXISTS chat_actions_at ON chat_actions (at)`,
  `CREATE INDEX IF NOT EXISTS chat_actions_appeal ON chat_actions (appeal_status, appeal_at)`,
  `CREATE TABLE IF NOT EXISTS chat_mutes (uid TEXT PRIMARY KEY, until INTEGER NOT NULL, kind TEXT NOT NULL, reason TEXT NOT NULL, action_id INTEGER NOT NULL)`,
];

/** Messages are kept 30 days; reports and moderation steps a year (the evidence file). */
export const LOG_DAYS = 30;
export const CASE_DAYS = 365;
/** Online games finished before a new account may type. */
export const CHAT_MIN_GAMES = 3;
/** "Banned from chat" lasts this long (100 years): lifted only by a moderator. */
export const FOREVER_S = 100 * 365 * 86400;

/** Reasons a player gives when reporting someone. */
export const REPORT_REASONS = ["rude", "sexual", "personal", "spam", "other"] as const;
export type ReportReason = (typeof REPORT_REASONS)[number];

/** Reason codes the system writes (shown to the player in their own language); a moderator's own words are kept as written. */
export const AUTO_FILTER = "auto:filter";
export const AUTO_REPORTS = "auto:reports";

export type Mute = { until: number; kind: string; reason: string; action: number };

const now = () => Math.floor(Date.now() / 1000);

let ready: Promise<void> | null = null;
/** The chat tables exist (the API makes them too; the table server may run first after a release). */
export function ensureChat(db: D1Database): Promise<void> {
  ready ??= db
    .batch(CHAT_SCHEMA.map((s) => db.prepare(s)))
    .then(() => undefined)
    .catch((e) => {
      ready = null;
      throw e;
    });
  return ready;
}

export async function muteOf(db: D1Database, uid: string): Promise<Mute | null> {
  const r = await db.prepare("SELECT until, kind, reason, action_id FROM chat_mutes WHERE uid = ? AND until > ?").bind(uid, now()).first<{ until: number; kind: string; reason: string; action_id: number }>();
  return r ? { until: r.until, kind: r.kind, reason: r.reason, action: r.action_id } : null;
}

/** Records a moderation step and, for mutes and bans, who can't chat until when. Returns the step's id. */
export async function addAction(
  db: D1Database,
  a: { uid: string; name: string; kind: "warn" | "mute" | "ban" | "lift" | "dismiss" | "auto" | "held"; until?: number | null; reason: string; by: string; reports?: number[] },
): Promise<number> {
  const t = now();
  const r = await db
    .prepare("INSERT INTO chat_actions (at, uid, name, kind, until, reason, by, reports) VALUES (?, ?, ?, ?, ?, ?, ?, ?) RETURNING id")
    .bind(t, a.uid, a.name.slice(0, 40), a.kind, a.until ?? null, a.reason.slice(0, 500), a.by.slice(0, 40), JSON.stringify(a.reports ?? []))
    .first<{ id: number }>();
  const id = r?.id ?? 0;
  const stmts: D1PreparedStatement[] = [];
  if (a.kind === "mute" || a.kind === "ban" || a.kind === "auto" || a.kind === "held")
    stmts.push(
      db
        // an automatic step never shortens a mute that's already longer; a moderator's decision replaces it
        .prepare(
          `INSERT INTO chat_mutes (uid, until, kind, reason, action_id) VALUES (?, ?, ?, ?, ?) ON CONFLICT(uid) DO UPDATE SET ${
            a.by === "auto" ? "until = MAX(until, excluded.until), kind = CASE WHEN excluded.until >= until THEN excluded.kind ELSE kind END" : "until = excluded.until, kind = excluded.kind"
          }, reason = excluded.reason, action_id = excluded.action_id`,
        )
        .bind(a.uid, a.until ?? t, a.kind, a.reason.slice(0, 500), id),
    );
  if (a.kind === "lift") stmts.push(db.prepare("DELETE FROM chat_mutes WHERE uid = ?").bind(a.uid));
  if (a.reports?.length)
    for (const rid of a.reports.slice(0, 50)) stmts.push(db.prepare("UPDATE chat_reports SET status = 'closed', action_id = ? WHERE id = ? AND uid = ?").bind(id, rid, a.uid));
  if (stmts.length) await db.batch(stmts);
  return id;
}

/** The cron's clean-up: messages after 30 days, reports and steps after a year, mutes that ran out. */
export async function cleanChat(db: D1Database) {
  const t = now();
  await ensureChat(db);
  await db.batch([
    db.prepare("DELETE FROM chat_log WHERE at < ?").bind(t - LOG_DAYS * 86400),
    db.prepare("DELETE FROM chat_reports WHERE at < ?").bind(t - CASE_DAYS * 86400),
    db.prepare("DELETE FROM chat_actions WHERE at < ?").bind(t - CASE_DAYS * 86400),
    db.prepare("DELETE FROM chat_mutes WHERE until < ?").bind(t),
  ]);
}
