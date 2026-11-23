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

export async function indexNow(db: D1Database): Promise<{ checked: boolean; submitted: number }> {
  const res = await fetch(`${SITE}/sitemap.xml`);
  if (!res.ok) return { checked: false, submitted: 0 };
  const xml = await res.text();
  const sum = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(xml));
  const tag = "sha256:" + [...new Uint8Array(sum)].map((b) => b.toString(16).padStart(2, "0")).join("");
  const last = await db.prepare("SELECT value FROM settings WHERE key = 'indexnow_tag'").first<{ value: string }>();
  if (last?.value === tag) return { checked: false, submitted: 0 };
  await db.prepare(INDEXNOW_SCHEMA).run();
  const urls = [...new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()))].filter((u) => u.startsWith(SITE));
  const seen = new Set(((await db.prepare("SELECT url FROM indexnow_seen").all<{ url: string }>()).results ?? []).map((r) => r.url));
  const fresh = urls.filter((u) => !seen.has(u));
  let submitted = 0;
  if (fresh.length && seen.size) {
    for (let i = 0; i < fresh.length; i += 9000) {
      const part = fresh.slice(i, i + 9000);
      const r = await fetch("https://api.indexnow.org/indexnow", {
        method: "POST",
        headers: { "content-type": "application/json; charset=utf-8" },
        body: JSON.stringify({ host: "gamelake.com", key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: part }),
      });
      if (!r.ok && r.status !== 202) throw new Error(`indexnow ${r.status}`);
      submitted += part.length;
    }
  }
  for (let i = 0; i < fresh.length; i += 100) {
    await db.batch(fresh.slice(i, i + 100).map((u) => db.prepare("INSERT OR IGNORE INTO indexnow_seen (url) VALUES (?)").bind(u)));
  }
  const now = Math.floor(Date.now() / 1000);
  await db
    .prepare("INSERT INTO settings (key, value, updated_at) VALUES ('indexnow_tag', ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at")
    .bind(tag, now)
    .run();
  await db
    .prepare("INSERT INTO settings (key, value, updated_at) VALUES ('indexnow_last', ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at")
    .bind(JSON.stringify({ at: now, urls: urls.length, submitted }), now)
    .run();
  return { checked: true, submitted };
}
