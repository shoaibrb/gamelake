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
 * 2026 this job failed silently and Bing got no new pages: a failure must never be invisible again.
 * It also carries a running record across runs (25 Nov 2026, Shoaib: the card only ever said "slow down", never whether
 * anything had gone out): `total` pages accepted since the record began, `ok` = the last accepted slice {at, n, via},
 * `no` = refusals in a row and `why` = the engine's own answer to the last one. */
export type IndexNowNote = {
  at: number;
  urls?: number;
  submitted?: number;
  left?: number;
  same?: boolean;
  waiting?: number;
  error?: string;
  total?: number;
  ok?: { at: number; n: number; via: string };
  no?: number;
  why?: string;
};

export async function indexNow(db: D1Database): Promise<{ checked: boolean; submitted: number }> {
  try {
    return await run(db);
  } catch (e) {
    await note(db, { error: String((e as Error)?.message ?? e).slice(0, 300) });
    throw e;
  }
}

async function previous(db: D1Database): Promise<IndexNowNote | null> {
  const r = await db.prepare("SELECT value FROM settings WHERE key = 'indexnow_last'").first<{ value: string }>();
  try {
    return r ? (JSON.parse(r.value) as IndexNowNote) : null;
  } catch {
    return null;
  }
}

/** Writes this run's result, keeping the running record (total, last accepted slice, refusals in a row). */
async function note(db: D1Database, v: Omit<IndexNowNote, "at">) {
  const now = Math.floor(Date.now() / 1000);
  const old = await previous(db);
  const keep = { total: old?.total ?? 0, ok: old?.ok, no: old?.no ?? 0, why: old?.why };
  await db
    .prepare("INSERT INTO settings (key, value, updated_at) VALUES ('indexnow_last', ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at")
    .bind(JSON.stringify({ at: now, ...keep, ...v }), now)
    .run();
}

/** Pages sent per run. Bing turned away 500 at once ("too many requests", 23–25 Nov 2026), so a backlog goes out in
 * small slices, English pages first, each slice remembered as soon as it is accepted.
 * 27 Nov 2026: every engine refused even 100, and also refused from this Worker while the same request from an ordinary
 * home connection was accepted at once: the refusal is about Cloudflare's shared outgoing addresses, not the count. So
 * the admin's own browser sends the backlog too (Admin › Health, `BROWSER_SLICE` at a time, see `browserSlice`). */
const PER_RUN = 50;
export const BROWSER_SLICE = 50;
/** After a refusal the job waits, doubling each refusal in a row: 1 h, 2 h, 4 h, 8 h, then 12 h (a fixed 6 h only
 * kept hitting the same wall). An accepted slice resets it. */
const waitFor = (refusals: number) => Math.min(12, 2 ** Math.max(0, refusals - 1)) * 3600;
/** Where a slice goes. Any IndexNow engine shares what it gets with the others, so if the shared endpoint refuses,
 * Bing's own is asked once in the same run. */
const ENDPOINTS: [string, string][] = [
  ["api.indexnow.org", "https://api.indexnow.org/indexnow"],
  ["bing.com", "https://www.bing.com/indexnow"],
];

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
  let via = "";
  if (part.length && seen.size) {
    const body = JSON.stringify({ host: "gamelake.com", key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: part });
    const refused: string[] = [];
    for (const [name, url] of ENDPOINTS) {
      const r = await fetch(url, { method: "POST", headers: { "content-type": "application/json; charset=utf-8", "user-agent": "GameLake-IndexNow/1.0 (+https://gamelake.com)" }, body });
      if (r.ok || r.status === 202) {
        via = name;
        refused.length = 0;
        break;
      }
      const text = (await r.text().catch(() => "")).replace(/\s+/g, " ").trim().slice(0, 160);
      refused.push(`${name} ${r.status}${text ? `: ${text}` : ""}`);
      if (r.status !== 429) throw new Error(`IndexNow: ${refused.join("; ")}`);
    }
    if (refused.length) {
      const old = await previous(db);
      const no = (old?.no ?? 0) + 1;
      const until = now + waitFor(no);
      await setting(db, "indexnow_wait", String(until));
      await note(db, { waiting: until, left: fresh.length, no, why: refused.join("; ") });
      return { checked: true, submitted: 0 };
    }
    submitted = part.length;
  }
  for (let i = 0; i < part.length; i += 100) {
    await db.batch(part.slice(i, i + 100).map((u) => db.prepare("INSERT OR IGNORE INTO indexnow_seen (url) VALUES (?)").bind(u)));
  }
  const left = fresh.length - part.length;
  // the sitemap counts as done only when nothing is left to send; until then the next run sends the next slice
  if (!left) await setting(db, "indexnow_tag", tag);
  if (submitted) {
    const old = await previous(db);
    await note(db, { urls: urls.length, submitted, left, total: (old?.total ?? 0) + submitted, ok: { at: now, n: submitted, via }, no: 0, why: undefined });
  } else {
    await note(db, { urls: urls.length, submitted, left });
  }
  return { checked: true, submitted };
}

/** The pages still to send, English first (Admin › Health asks for a slice and its browser sends them). */
export async function browserSlice(db: D1Database, origin = SITE, n = BROWSER_SLICE): Promise<{ key: string; urls: string[]; left: number }> {
  await db.prepare(INDEXNOW_SCHEMA).run();
  // the site's own copy of the sitemap (the page asking is on it), the same file the cron reads
  const res = await fetch(`${origin}/sitemap.xml`, { headers: { "user-agent": "GameLake-IndexNow/1.0" } });
  if (!res.ok) throw new Error(`sitemap ${res.status}`);
  const xml = await res.text();
  const urls = [...new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()))].filter((u) => u.startsWith(SITE));
  const seen = new Set(((await db.prepare("SELECT url FROM indexnow_seen").all<{ url: string }>()).results ?? []).map((r) => r.url));
  const other = (u: string) => (/^https:\/\/gamelake\.com\/[a-z]{2}\//.test(u) ? 1 : 0);
  const fresh = urls.filter((u) => !seen.has(u)).sort((x, y) => other(x) - other(y));
  return { key: KEY, urls: fresh.slice(0, Math.max(1, Math.min(BROWSER_SLICE, n))), left: fresh.length };
}

/** The admin's browser sent these to Bing: remember them and count them, and stop the Worker's refusal wait. */
export async function browserSent(db: D1Database, list: unknown): Promise<{ total: number }> {
  const urls = (Array.isArray(list) ? list : []).filter((u): u is string => typeof u === "string" && u.startsWith(SITE + "/") && u.length < 400).slice(0, BROWSER_SLICE);
  if (!urls.length) return { total: (await previous(db))?.total ?? 0 };
  await db.prepare(INDEXNOW_SCHEMA).run();
  await db.batch(urls.map((u) => db.prepare("INSERT OR IGNORE INTO indexnow_seen (url) VALUES (?)").bind(u)));
  const now = Math.floor(Date.now() / 1000);
  const old = await previous(db);
  const total = (old?.total ?? 0) + urls.length;
  const left = Math.max(0, (old?.left ?? urls.length) - urls.length);
  await note(db, { submitted: urls.length, left, total, ok: { at: now, n: urls.length, via: "your browser" }, waiting: undefined, why: undefined, no: old?.no ?? 0 });
  return { total };
}
