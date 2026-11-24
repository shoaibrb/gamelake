/**
 * Site notifications (Admin › Notifications; src/lib/noticeTypes.ts has the shape and the checks).
 *
 * D1 `notices`: one row per notification, the whole notice as JSON in `data`, its window in from_at / to_at (to_at 0 = open
 * ended), `ended` when the team stopped it early. The running ones go out in /api/config (`notices`), so a change reaches
 * players within the config cache (30 s at the edge). Shown / closed / button taps are visit acts "nv" / "nc" / "nt" with
 * game = "n<id>" (server/insights.ts), counted only for real visits.
 */
import { cleanNotice, type Notice } from "../src/lib/noticeTypes";

export const NOTICE_SCHEMA = [
  `CREATE TABLE IF NOT EXISTS notices (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    data TEXT NOT NULL,
    from_at INTEGER NOT NULL,
    to_at INTEGER NOT NULL DEFAULT 0,
    ended INTEGER NOT NULL DEFAULT 0,
    draft INTEGER NOT NULL DEFAULT 0,
    created_at INTEGER NOT NULL,
    by TEXT NOT NULL DEFAULT ''
  )`,
  `CREATE INDEX IF NOT EXISTS notices_live ON notices (ended, draft, from_at)`,
];

const now = () => Math.floor(Date.now() / 1000);
type Row = { id: number; data: string; from_at: number; to_at: number; ended: number; draft: number; created_at: number; by: string };

function parse(r: Row): Notice | null {
  try {
    return cleanNotice(JSON.parse(r.data), r.id);
  } catch {
    return null;
  }
}

/** The notifications running now, newest first, for /api/config. */
export async function liveNotices(db: D1Database): Promise<Notice[]> {
  const t = now();
  const rows =
    (
      await db
        .prepare("SELECT * FROM notices WHERE ended = 0 AND draft = 0 AND from_at <= ? AND (to_at = 0 OR to_at > ?) ORDER BY from_at DESC, id DESC LIMIT 20")
        .bind(t, t)
        .all<Row>()
        .catch(() => ({ results: [] as Row[] }))
    ).results ?? [];
  return rows.map(parse).filter((n): n is Notice => !!n);
}

/** Admin routes under "notices". */
export async function noticeRoutes(db: D1Database, path: string, method: string, req: Request, who: string): Promise<Response> {
  const json = (x: unknown, status = 200) => new Response(JSON.stringify(x), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });
  const t = now();
  if (path === "notices" && method === "GET") {
    const rows = (await db.prepare("SELECT * FROM notices ORDER BY id DESC LIMIT 100").all<Row>()).results ?? [];
    const ids = rows.map((r) => `n${r.id}`);
    const counts: Record<string, Record<string, number>> = {};
    if (ids.length) {
      // shown / closed / taps from real visits only (the same filter as every other number in Insights)
      const res = await db
        .prepare(
          `SELECT a.game, a.kind, COUNT(*) AS n FROM visit_acts a JOIN visits v ON v.sid = a.sid
           WHERE v.human = 1 AND v.dc = 0 AND v.staff = 0 AND a.kind IN ('nv', 'nc', 'nt') AND a.game IN (${ids.map(() => "?").join(",")})
           GROUP BY a.game, a.kind`,
        )
        .bind(...ids)
        .all<{ game: string; kind: string; n: number }>()
        .catch(() => ({ results: [] as { game: string; kind: string; n: number }[] }));
      for (const r of res.results ?? []) (counts[r.game] ??= {})[r.kind] = r.n;
    }
    return json({
      now: t,
      notices: rows.map((r) => {
        const n = parse(r);
        const c = counts[`n${r.id}`] ?? {};
        const state = r.draft ? "draft" : r.ended || (r.to_at && r.to_at <= t) ? "ended" : r.from_at > t ? "scheduled" : "live";
        return { notice: n, state, by: r.by, created: r.created_at, shown: c.nv ?? 0, closed: c.nc ?? 0, taps: c.nt ?? 0 };
      }),
    });
  }
  const b = method === "POST" ? ((await req.json().catch(() => ({}))) as Record<string, unknown>) : {};
  const id = Number(b.id) || 0;
  if (path === "notices/save" && method === "POST") {
    const n = cleanNotice(b.notice, id);
    if (!n) return json({ ok: false, error: "bad_notice" }, 400);
    const draft = b.draft ? 1 : 0;
    const data = JSON.stringify({ ...n, id: undefined });
    if (id) {
      // editing a notice that already ran keeps its counts (same id); an edit brings an ended one back only if asked
      await db
        .prepare("UPDATE notices SET data = ?, from_at = ?, to_at = ?, draft = ?, ended = 0 WHERE id = ?")
        .bind(data, n.from, n.to ?? 0, draft, id)
        .run();
      return json({ ok: true, id });
    }
    const r = await db
      .prepare("INSERT INTO notices (data, from_at, to_at, draft, created_at, by) VALUES (?, ?, ?, ?, ?, ?) RETURNING id")
      .bind(data, n.from, n.to ?? 0, draft, t, who.slice(0, 40))
      .first<{ id: number }>();
    return json({ ok: true, id: r?.id ?? 0 });
  }
  if (path === "notices/end" && method === "POST" && id) {
    await db.prepare("UPDATE notices SET ended = 1 WHERE id = ?").bind(id).run();
    return json({ ok: true });
  }
  if (path === "notices/delete" && method === "POST" && id) {
    await db.prepare("DELETE FROM notices WHERE id = ?").bind(id).run();
    return json({ ok: true });
  }
  return json({ ok: false, error: "not_found" }, 404);
}
