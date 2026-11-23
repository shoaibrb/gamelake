/**
 * IndexNow (Bing, Yandex and others): tell search engines about new pages after a release.
 *
 * Runs from the tables Worker's cron (tables/src/index.ts), so it costs no GitHub Actions minutes (the old
 * GitHub workflow polled for each deploy and used up the account's monthly minutes; removed 17 Nov 2026).
 * The sitemap is fetched and hashed first: when it is the same as at the last run, nothing else happens. (A HEAD and its
 * ETag were used before, but the tag changes between data centres and encodings, so the whole list was read from D1
 * on most runs: ~70 times a day.)
 * Otherwise every URL in the live sitemap that isn't in `indexnow_seen` is submitted and remembered. The very
 * first run only remembers (everything was already submitted by the old workflow).
 * The key file public/2cf8e35285913b557c41e49598178fc3.txt proves we own the site (public by design).
 */
const SITE = "https://gamelake.com";
const KEY = "2cf8e35285913b557c41e49598178fc3";

export const INDEXNOW_SCHEMA = `CREATE TABLE IF NOT EXISTS indexnow_seen (url TEXT PRIMARY KEY)`;

/** Every run leaves `indexnow_last` (when, what it found, or why it failed), shown in Admin › Health. From 17 to 23 Nov
 * 2026 this job failed silently and Bing got no new pages: a failure must never be invisible again. */
export async function indexNow(db: D1Database): Promise<{ checked: boolean; submitted: number }> {
  try {
    return await run(db);
  } catch (e) {
    await note(db, { error: String((e as Error)?.message ?? e).slice(0, 300) });
    throw e;
  }
}

async function note(db: D1Database, v: Record<string, unknown>) {
  const now = Math.floor(Date.now() / 1000);
  await db
    .prepare("INSERT INTO settings (key, value, updated_at) VALUES ('indexnow_last', ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at")
    .bind(JSON.stringify({ at: now, ...v }), now)
    .run();
}

async function run(db: D1Database): Promise<{ checked: boolean; submitted: number }> {
  const res = await fetch(`${SITE}/sitemap.xml`, { headers: { "user-agent": "GameLake-IndexNow/1.0" } });
  if (!res.ok) throw new Error(`sitemap ${res.status}`);
  const xml = await res.text();
  const sum = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(xml));
  const tag = "sha256:" + [...new Uint8Array(sum)].map((b) => b.toString(16).padStart(2, "0")).join("");
  const last = await db.prepare("SELECT value FROM settings WHERE key = 'indexnow_tag'").first<{ value: string }>();
  if (last?.value === tag) {
    await note(db, { same: true });
    return { checked: false, submitted: 0 };
  }
  await db.prepare(INDEXNOW_SCHEMA).run();
  const urls = [...new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()))].filter((u) => u.startsWith(SITE));
  const seen = new Set(((await db.prepare("SELECT url FROM indexnow_seen").all<{ url: string }>()).results ?? []).map((r) => r.url));
  const fresh = urls.filter((u) => !seen.has(u));
  let submitted = 0;
  if (fresh.length && seen.size) {
    for (let i = 0; i < fresh.length; i += 9000) {
      const part = fresh.slice(i, i + 9000);
      const body = JSON.stringify({ host: "gamelake.com", key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: part });
      // Bing's own endpoint as well as the shared one: the shared one passes it on, but Bing's report only ever showed direct ones
      for (const ep of ["https://www.bing.com/indexnow", "https://api.indexnow.org/indexnow"]) {
        const r = await fetch(ep, { method: "POST", headers: { "content-type": "application/json; charset=utf-8" }, body });
        if (!r.ok && r.status !== 202) throw new Error(`indexnow ${new URL(ep).host} ${r.status}: ${(await r.text().catch(() => "")).slice(0, 120)}`);
      }
      submitted += part.length;
    }
  }
  for (let i = 0; i < fresh.length; i += 100) {
    await db.batch(fresh.slice(i, i + 100).map((u) => db.prepare("INSERT OR IGNORE INTO indexnow_seen (url) VALUES (?)").bind(u)));
  }
  const at = Math.floor(Date.now() / 1000);
  await db
    .prepare("INSERT INTO settings (key, value, updated_at) VALUES ('indexnow_tag', ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at")
    .bind(tag, at)
    .run();
  await note(db, { urls: urls.length, submitted });
  return { checked: true, submitted };
}
