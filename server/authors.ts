/**
 * Admin › Authors (perm "seo"): guide authors and which guides each wrote, reviewed or translated, kept in D1 `settings` key `authors`
 * (shape and cleaning in src/lib/authorsData.ts). The site reads them at build time through /api/sitedata, so a save asks
 * for a rebuild (server/indexWatch.ts `wantRebuild`; the tables Worker's cron starts it).
 * Photos are stored like sponsor art (`sponsor_art`, key "author:<id>") and served at /api/author-photo/<id>.
 */
import { AUTHOR_LIMITS, cleanAuthors, isAuthorId, type AuthorsData } from "../src/lib/authorsData";
import fallback from "../src/data/authors.json";
import { deleteArt, parseImage, saveArt } from "./sponsors";
import { wantRebuild } from "./indexWatch";

const json = (d: unknown, status = 200) => new Response(JSON.stringify(d), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });
const fail = (status: number, error: string) => json({ error }, status);

/** The saved authors, or the committed starting point (src/data/authors.json) before the first save. */
export async function readAuthors(db: D1Database): Promise<AuthorsData> {
  const r = await db.prepare("SELECT value FROM settings WHERE key = 'authors'").first<{ value: string }>();
  try {
    return cleanAuthors(r ? JSON.parse(r.value) : fallback);
  } catch {
    return cleanAuthors(fallback);
  }
}

async function writeAuthors(db: D1Database, data: AuthorsData) {
  const at = Math.floor(Date.now() / 1000);
  await db
    .prepare("INSERT INTO settings (key, value, updated_at) VALUES ('authors', ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at")
    .bind(JSON.stringify(data), at)
    .run();
}

/** Photo key for sponsor_art: "author:<id>" (isArtKey in server/sponsors.ts allows it). */
export const photoKey = (id: string) => `author:${id}`;

export async function authorRoutes(db: D1Database, path: string, method: string, req: Request, by: string): Promise<Response> {
  if (path === "authors" && method === "GET") return json({ data: await readAuthors(db), limits: AUTHOR_LIMITS });
  if (path === "authors" && method === "PUT") {
    const body = (await req.json().catch(() => null)) as { data?: unknown } | null;
    if (!body || typeof body !== "object") return fail(400, "bad_request");
    const before = await readAuthors(db);
    const data = cleanAuthors(body.data);
    if (!Object.keys(data.people).length) return fail(400, "need_one_author");
    // a person removed: their photo goes too
    for (const id of Object.keys(before.people)) if (!data.people[id] && before.people[id].photo) await deleteArt(db, photoKey(id));
    await writeAuthors(db, data);
    await wantRebuild(db, "authors changed", by);
    return json({ ok: true, data });
  }
  if (path === "authors/photo" && method === "POST") {
    const body = (await req.json().catch(() => null)) as { id?: unknown; image?: unknown } | null;
    if (!body || !isAuthorId(body.id)) return fail(400, "bad_request");
    const img = parseImage(body.image);
    if (!img) return fail(400, "bad_image");
    const at = Math.floor(Date.now() / 1000);
    await saveArt(db, photoKey(body.id), img, at);
    return json({ ok: true, photo: `/api/author-photo/${body.id}?v=${at}` });
  }
  return fail(404, "not_found");
}
