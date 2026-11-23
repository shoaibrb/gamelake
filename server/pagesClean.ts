/**
 * Old Cloudflare Pages deployments (Shoaib, 23 Nov 2026: ~1,400 of them). Every deployment keeps its own address
 * (<hash>.gamelake.pages.dev) and, for production ones, its old Functions against the live database, so an old build with a
 * bug fixed since stays reachable. Cloudflare also won't delete a project with more than ~100 deployments from the dashboard.
 *
 * Runs from the tables Worker's cron (tables/src/index.ts). Keeps the newest `KEEP` deployments (rollbacks), the live
 * production one and any deployment a branch alias points at (Cloudflare refuses those without force; we never force), and
 * deletes the rest, oldest first, at most `PER_RUN` a run so one run stays far under the Worker's request cap. With nothing
 * left to delete it looks again after `IDLE_S`.
 *
 * Needs the Worker secret `PAGES_TOKEN` (Cloudflare dashboard → Workers → gamelake-tables → Settings → Variables and Secrets):
 * an API token with Account › Cloudflare Pages › Edit for this account only. `CF_ACCOUNT_ID` is optional (otherwise the token's
 * one account is used). Without the token it does nothing. Last run in D1 `settings` key `pages_clean`.
 */
const PROJECT = "gamelake";
const KEEP = 20;
const PER_RUN = 80;
const PER_PAGE = 25;
const IDLE_S = 6 * 3600;

type Deployment = { id: string; created_on: string; aliases?: string[] | null; environment?: string };

export async function cleanPages(db: D1Database, token?: string, account?: string): Promise<void> {
  if (!token) return;
  const now = Math.floor(Date.now() / 1000);
  const last = await db.prepare("SELECT value FROM settings WHERE key = 'pages_clean'").first<{ value: string }>();
  const prev = last ? (JSON.parse(last.value) as { at: number; deleted: number; left: number }) : null;
  if (prev && prev.left === 0 && now - prev.at < IDLE_S) return;

  const headers = { authorization: `Bearer ${token}` };
  if (!account) {
    const r = await fetch("https://api.cloudflare.com/client/v4/accounts?per_page=5", { headers });
    const list = r.ok ? ((await r.json()) as { result: { id: string }[] }).result : [];
    if (list.length !== 1) throw new Error("pages clean: set CF_ACCOUNT_ID (the token sees " + list.length + " accounts)");
    account = list[0].id;
  }
  const base = `https://api.cloudflare.com/client/v4/accounts/${account}/pages/projects/${PROJECT}`;
  const get = async <T>(url: string): Promise<{ result: T; result_info?: { total_count: number } }> => {
    const r = await fetch(url, { headers });
    if (!r.ok) throw new Error(`pages api ${r.status}`);
    return r.json();
  };

  const live = (await get<{ canonical_deployment?: { id: string } }>(base)).result.canonical_deployment?.id;
  const first = await get<Deployment[]>(`${base}/deployments?per_page=${PER_PAGE}&page=1`);
  const total = first.result_info?.total_count ?? 0;
  // the list must be newest first, or "the newest KEEP" would be the wrong ones: stop rather than guess
  const times = first.result.map((d) => Date.parse(d.created_on));
  if (!live || times.some((t, i) => i > 0 && t > times[i - 1])) throw new Error("pages api: unexpected order");

  let deleted = 0, kept = 0;
  const pages = Math.ceil(total / PER_PAGE);
  // oldest page first: deleting at the end of the list never shifts the pages still to come
  for (let page = pages; page >= 1 && deleted < PER_RUN; page--) {
    const list = page === 1 ? first.result : (await get<Deployment[]>(`${base}/deployments?per_page=${PER_PAGE}&page=${page}`)).result;
    for (let j = list.length - 1; j >= 0 && deleted < PER_RUN; j--) {
      const d = list[j];
      const index = (page - 1) * PER_PAGE + j;
      if (index < KEEP || d.id === live || (d.aliases && d.aliases.length)) { kept++; continue; }
      const r = await fetch(`${base}/deployments/${d.id}`, { method: "DELETE", headers });
      if (r.ok) deleted++;
      else kept++;
    }
  }
  const left = Math.max(0, total - deleted - KEEP - kept);
  await db
    .prepare("INSERT INTO settings (key, value, updated_at) VALUES ('pages_clean', ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at")
    .bind(JSON.stringify({ at: now, total, deleted, left: deleted < PER_RUN ? 0 : Math.max(1, left) }), now)
    .run();
}
