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

/** Pages sent per run. Bing turns away big bursts ("too many requests", 23 Nov 2026), so a backlog goes out in
 * slices, English pages first, each slice remembered as soon as it is accepted. */
const PER_RUN = 500;
/** After a refusal the job waits this long before asking again (asking every 15 minutes only kept it refused). */
const WAIT_S = 6 * 3600;

async function setting(db: D1Database, key: string, value: string) {
  const at = Math.floor(Date.now() / 1000);
  await db
    .prepare("INSERT INTO settings (key, value, updated_at) VALUES (?, ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at")
    .bind(key, value, at)
    .run();
}

async function run(db: D1Database): Promise<{ checked: boolean; submitted: number }> {
  const now = Math.floor(Date.now() / 1000);
  const wait = await db.prepare("SELECT value FROM settings WHERE key = 'indexnow_wait'").first<{ value: string }>();
  if (wait && Number(wait.value) > now) return { checked: false, submitted: 0 };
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
  // English pages first: other languages' paths start with a two-letter folder (/es/, /ja/ …)
  const other = (u: string) => (/^https:\/\/gamelake\.com\/[a-z]{2}\//.test(u) ? 1 : 0);
  fresh.sort((x, y) => other(x) - other(y));
  const part = seen.size ? fresh.slice(0, PER_RUN) : fresh;
  let submitted = 0;
  if (part.length && seen.size) {
    const r = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "content-type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: "gamelake.com", key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: part }),
    });
    if (r.status === 429) {
      await setting(db, "indexnow_wait", String(now + WAIT_S));
      await note(db, { waiting: now + WAIT_S, left: fresh.length });
      return { checked: true, submitted: 0 };
    }
    if (!r.ok && r.status !== 202) throw new Error(`IndexNow answered ${r.status}`);
    submitted = part.length;
  }
  for (let i = 0; i < part.length; i += 100) {
    await db.batch(part.slice(i, i + 100).map((u) => db.prepare("INSERT OR IGNORE INTO indexnow_seen (url) VALUES (?)").bind(u)));
  }
  const left = fresh.length - part.length;
  // the sitemap counts as done only when nothing is left to send; until then the next run sends the next slice
  if (!left) await setting(db, "indexnow_tag", tag);
  await note(db, { urls: urls.length, submitted, left });
  return { checked: true, submitted };
}
