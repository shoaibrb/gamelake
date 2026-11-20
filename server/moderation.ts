/**
 * Admin › Moderation (perm "moderation"): the queue (reports, lines the filter stopped, held mutes, appeals), one player's
 * case file (everything kept about them, printable for legal requests), search over the 30-day chat log, and the steps a
 * moderator takes. Players' own appeals come in through POST /api/chat/appeal (functions/api). Tables in server/chat.ts.
 */
import { addAction, ensureChat, FOREVER_S, muteOf } from "./chat";

const now = () => Math.floor(Date.now() / 1000);
const json = (x: unknown, status = 200) => new Response(JSON.stringify(x), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });
const isUid = (x: unknown): x is string => typeof x === "string" && /^[A-Za-z0-9_-]{6,64}$/.test(x);
/** Staff-confirmed steps within a year that turn into a 7-day chat ban. */
const CONFIRMED_FOR_BAN = 3;

type Line = { id: number; at: number; tbl: string; game: string; uid: string; name: string; text: string; flag: string; shown: number };

export async function moderationRoutes(db: D1Database, path: string, method: string, url: URL, req: Request, by: string): Promise<Response> {
  await ensureChat(db);
  const t = now();

  if (path === "moderation" && method === "GET") {
    const [reports, flagged, held, appeals, mutes, counts] = await Promise.all([
      db
        .prepare(
          `SELECT r.id, r.at, r.tbl, r.game, r.by_uid, r.by_name, r.uid, r.name, r.reason,
            (SELECT COUNT(DISTINCT by_uid) FROM chat_reports x WHERE x.uid = r.uid AND x.status = 'open') AS reporters
           FROM chat_reports r WHERE r.status = 'open' ORDER BY r.at DESC LIMIT 200`,
        )
        .all(),
      db.prepare("SELECT id, at, tbl, game, uid, name, text, flag FROM chat_log WHERE shown = 0 AND at >= ? ORDER BY at DESC LIMIT 200").bind(t - 30 * 86400).all<Line>(),
      db.prepare("SELECT uid, until, kind, reason, action_id FROM chat_mutes WHERE kind = 'held' AND until > ? ORDER BY action_id DESC").bind(t).all(),
      db.prepare("SELECT id, at, uid, name, kind, until, reason, by, appeal, appeal_at FROM chat_actions WHERE appeal_status = 'open' ORDER BY appeal_at ASC LIMIT 200").all(),
      db.prepare("SELECT m.uid, m.until, m.kind, m.reason, m.action_id, u.name FROM chat_mutes m LEFT JOIN users u ON u.id = m.uid WHERE m.until > ? ORDER BY m.until DESC LIMIT 200").bind(t).all(),
      db
        .prepare(
          `SELECT (SELECT COUNT(*) FROM chat_log WHERE at >= ?) AS lines24, (SELECT COUNT(*) FROM chat_log WHERE shown = 0 AND at >= ?) AS stopped24,
            (SELECT COUNT(*) FROM chat_reports WHERE at >= ?) AS reports7, (SELECT COUNT(*) FROM chat_actions WHERE at >= ? AND by != 'auto') AS steps30`,
        )
        .bind(t - 86400, t - 86400, t - 7 * 86400, t - 30 * 86400)
        .first(),
    ]);
    return json({ reports: reports.results, flagged: flagged.results, held: held.results, appeals: appeals.results, mutes: mutes.results, counts });
  }

  if (path === "moderation/user" && method === "GET") {
    const uid = url.searchParams.get("uid");
    if (!isUid(uid)) return json({ error: "bad_request" }, 400);
    const [user, games, mute, actions, against, made, lines] = await Promise.all([
      db.prepare("SELECT id, name, username, created_at, seen_at, country, banned FROM users WHERE id = ?").bind(uid).first(),
      db.prepare("SELECT COUNT(*) AS n FROM scores WHERE user_id = ? AND mode = 'online'").bind(uid).first<{ n: number }>(),
      muteOf(db, uid),
      db.prepare("SELECT * FROM chat_actions WHERE uid = ? ORDER BY at DESC LIMIT 200").bind(uid).all(),
      db.prepare("SELECT id, at, tbl, game, by_uid, by_name, reason, status, action_id FROM chat_reports WHERE uid = ? ORDER BY at DESC LIMIT 200").bind(uid).all(),
      db.prepare("SELECT COUNT(*) AS n, SUM(status = 'dismissed') AS dismissed FROM chat_reports WHERE by_uid = ?").bind(uid).first(),
      db.prepare("SELECT id, at, tbl, game, name, text, flag, shown FROM chat_log WHERE uid = ? ORDER BY at DESC LIMIT 500").bind(uid).all(),
    ]);
    return json({ user, games: games?.n ?? 0, mute, actions: actions.results, reports: against.results, made, lines: lines.results });
  }

  if (path === "moderation/log" && method === "GET") {
    const q = (url.searchParams.get("q") ?? "").trim().slice(0, 80);
    const uid = url.searchParams.get("uid");
    const tbl = (url.searchParams.get("tbl") ?? "").toUpperCase();
    const conds: string[] = [];
    const args: (string | number)[] = [];
    if (q) {
      conds.push("text LIKE ? ESCAPE '\\'");
      args.push(`%${q.replace(/[\\%_]/g, (c) => `\\${c}`)}%`);
    }
    if (isUid(uid)) {
      conds.push("uid = ?");
      args.push(uid);
    }
    if (/^[A-Z0-9]{6}$/.test(tbl)) {
      conds.push("tbl = ?");
      args.push(tbl);
    }
    if (!conds.length) {
      conds.push("at >= ?");
      args.push(t - 7 * 86400);
    }
    const where = conds.join(" AND ");
    const r = await db
      .prepare(`SELECT id, at, tbl, game, uid, name, text, flag, shown FROM chat_log WHERE ${where} ORDER BY at DESC LIMIT 300`)
      .bind(...args)
      .all<Line>();
    return json({ lines: r.results });
  }

  if (path === "moderation/report" && method === "GET") {
    const id = Number(url.searchParams.get("id"));
    const r = await db.prepare("SELECT * FROM chat_reports WHERE id = ?").bind(id).first<Record<string, unknown> & { snapshot: string }>();
    if (!r) return json({ error: "not_found" }, 404);
    let snapshot: unknown = null;
    try {
      snapshot = JSON.parse(r.snapshot);
    } catch {
      snapshot = null;
    }
    return json({ report: { ...r, snapshot } });
  }

  const b = method === "POST" ? ((await req.json().catch(() => ({}))) as Record<string, unknown>) : {};

  if (path === "moderation/action" && method === "POST") {
    const uid = b.uid;
    const kind = b.kind;
    const reason = typeof b.reason === "string" ? b.reason.trim().slice(0, 500) : "";
    const reports = Array.isArray(b.reports) ? b.reports.map(Number).filter((n) => Number.isInteger(n) && n > 0).slice(0, 50) : [];
    if (!isUid(uid) || !(kind === "dismiss" || kind === "warn" || kind === "mute" || kind === "ban" || kind === "lift")) return json({ error: "bad_request" }, 400);
    if ((kind === "warn" || kind === "mute" || kind === "ban") && !reason) return json({ error: "reason_needed" }, 400);
    const user = await db.prepare("SELECT name FROM users WHERE id = ?").bind(uid).first<{ name: string }>();
    const name = user?.name ?? "?";
    let until: number | null = null;
    if (kind === "mute") {
      const mins = Number(b.minutes);
      if (!(mins >= 5 && mins <= 60 * 24 * 30)) return json({ error: "bad_minutes" }, 400);
      until = t + Math.round(mins * 60);
    }
    if (kind === "ban") {
      const days = Number(b.days);
      until = days > 0 && days <= 365 ? t + Math.round(days * 86400) : t + FOREVER_S;
    }
    if (kind === "dismiss") {
      // nothing wrong: the reports close, and a mute that was only waiting on them is lifted
      if (reports.length) await db.batch(reports.map((id) => db.prepare("UPDATE chat_reports SET status = 'dismissed' WHERE id = ? AND uid = ?").bind(id, uid)));
      const m = await muteOf(db, uid);
      const id = await addAction(db, { uid, name, kind: m?.kind === "held" ? "lift" : "dismiss", reason: reason || "Reports dismissed", by, reports: [] });
      return json({ ok: true, id });
    }
    const id = await addAction(db, { uid, name, kind, until, reason, by, reports });
    // a third confirmed step in a year: a 7-day chat ban (unless this one already goes further)
    if (kind === "warn" || kind === "mute") {
      const c = await db.prepare("SELECT COUNT(*) AS n FROM chat_actions WHERE uid = ? AND by != 'auto' AND kind IN ('warn', 'mute', 'ban') AND at >= ?").bind(uid, t - 365 * 86400).first<{ n: number }>();
      if ((c?.n ?? 0) >= CONFIRMED_FOR_BAN && (until ?? 0) < t + 7 * 86400) {
        const ban = await addAction(db, { uid, name, kind: "ban", until: t + 7 * 86400, reason: `${reason} (3 confirmed steps in a year: 7-day chat ban)`, by: "auto" });
        return json({ ok: true, id, ban });
      }
    }
    return json({ ok: true, id });
  }

  if (path === "moderation/appeal" && method === "POST") {
    const id = Number(b.id);
    const status = b.status === "overturned" ? "overturned" : b.status === "upheld" ? "upheld" : null;
    const note = typeof b.note === "string" ? b.note.trim().slice(0, 500) : "";
    if (!(id > 0) || !status) return json({ error: "bad_request" }, 400);
    const a = await db.prepare("SELECT uid, name FROM chat_actions WHERE id = ? AND appeal_status = 'open'").bind(id).first<{ uid: string; name: string }>();
    if (!a) return json({ error: "not_found" }, 404);
    await db.prepare("UPDATE chat_actions SET appeal_status = ?, note = ? WHERE id = ?").bind(status, `${by}: ${note}`.slice(0, 600), id).run();
    if (status === "overturned") {
      const m = await muteOf(db, a.uid);
      if (m && m.action === id) await addAction(db, { uid: a.uid, name: a.name, kind: "lift", reason: `Appeal upheld for the player: ${note}`.slice(0, 500), by });
    }
    return json({ ok: true });
  }

  return json({ error: "not_found" }, 404);
}

/** A player appeals one of their own steps, once. */
export async function chatAppeal(db: D1Database, uid: string, b: { action?: unknown; text?: unknown }): Promise<Response> {
  await ensureChat(db);
  const id = Number(b.action);
  const text = typeof b.text === "string" ? b.text.trim().slice(0, 500) : "";
  if (!(id > 0) || !text) return json({ error: "bad_request" }, 400);
  const a = await db.prepare("SELECT appeal FROM chat_actions WHERE id = ? AND uid = ?").bind(id, uid).first<{ appeal: string | null }>();
  if (!a) return json({ error: "not_found" }, 404);
  if (a.appeal) return json({ error: "already" }, 409);
  await db.prepare("UPDATE chat_actions SET appeal = ?, appeal_at = ?, appeal_status = 'open' WHERE id = ? AND appeal IS NULL").bind(text, now(), id).run();
  return json({ ok: true });
}

