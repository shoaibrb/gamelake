/**
 * Admin › Publish dates (perm "seo"): the published and updated dates of guide pages, kept in D1 `settings` key `guide_dates`
 * (shape and cleaning in src/lib/guideDates.ts). The site reads them at build time through /api/sitedata, so a save asks for a
 * rebuild (server/indexWatch.ts `wantRebuild`). The save before is kept in `guide_dates_prev`, so the last save can be undone.
 */
import { addDays, cleanGuideDates, type GuideDates } from "../src/lib/guideDates";
import { wantRebuild } from "./indexWatch";

const json = (d: unknown, status = 200) =>
  new Response(JSON.stringify(d), {
    status,
    headers: {
      "content-type": "application/json",
      "cache-control": "no-store",
    },
  });
const fail = (status: number, error: string) => json({ error }, status);
const KEY = "guide_dates";
const PREV = "guide_dates_prev";
/** Today is already tomorrow somewhere east of Greenwich (Pakistan at 4 am UTC+5): tomorrow in UTC is the latest day accepted. */
const latest = () => addDays(new Date().toISOString().slice(0, 10), 1);

async function readKey(db: D1Database, key: string): Promise<{ data: GuideDates; at: number } | null> {
  const r = await db.prepare("SELECT value, updated_at FROM settings WHERE key = ?").bind(key).first<{ value: string; updated_at: number }>();
  if (!r) return null;
  try {
    return { data: cleanGuideDates(JSON.parse(r.value)), at: r.updated_at };
  } catch {
    return null;
  }
}

/** The saved dates (none before the first save: every page keeps its file's). */
export async function readGuideDates(db: D1Database): Promise<GuideDates> {
  return (await readKey(db, KEY))?.data ?? { v: 1, pages: {} };
}

const put = (db: D1Database, key: string, data: GuideDates, at: number) =>
  db
    .prepare(
      "INSERT INTO settings (key, value, updated_at) VALUES (?, ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at",
    )
    .bind(key, JSON.stringify(data), at);

export async function guideDateRoutes(db: D1Database, path: string, method: string, req: Request, by: string): Promise<Response> {
  if (path === "guide-dates" && method === "GET") {
    const [cur, prev] = await Promise.all([readKey(db, KEY), readKey(db, PREV)]);
    return json({
      data: cur?.data ?? { v: 1, pages: {} },
      savedAt: cur?.at ?? 0,
      canUndo: !!prev,
    });
  }
  if (path === "guide-dates" && method === "PUT") {
    const body = (await req.json().catch(() => null)) as {
      data?: unknown;
    } | null;
    if (!body || typeof body !== "object") return fail(400, "bad_request");
    const data = cleanGuideDates(body.data, latest());
    const before = (await readKey(db, KEY))?.data ?? { v: 1, pages: {} };
    if (JSON.stringify(before) === JSON.stringify(data)) return json({ ok: true, data, canUndo: true });
    const at = Math.floor(Date.now() / 1000);
    await db.batch([put(db, PREV, before, at), put(db, KEY, data, at)]);
    await wantRebuild(db, "guide dates changed", by);
    return json({ ok: true, data, canUndo: true });
  }
  // Undo the last save: the dates before it come back (once; undoing again redoes it).
  if (path === "guide-dates/undo" && method === "POST") {
    const [cur, prev] = await Promise.all([readKey(db, KEY), readKey(db, PREV)]);
    if (!prev) return fail(409, "nothing_to_undo");
    const at = Math.floor(Date.now() / 1000);
    await db.batch([put(db, KEY, prev.data, at), put(db, PREV, cur?.data ?? { v: 1, pages: {} }, at)]);
    await wantRebuild(db, "guide dates: last save undone", by);
    return json({ ok: true, data: prev.data, canUndo: true });
  }
  return fail(404, "not_found");
}
