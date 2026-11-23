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
 * an API token with Account › Cloudflare Pages › Edit for this account only. `CF_ACCOUNT_ID` overrides the account (a token with
 * only Pages permission can't list its accounts, so the id is not looked up). Without the token it does nothing. Last run in D1
 * `settings` key `pages_clean`, with `error` when it failed (the Worker's console logs are off, so that row is the only trace).
 */
const PROJECT = "gamelake";
const KEEP = 20;
const PER_RUN = 80;
const PER_PAGE = 25;
const IDLE_S = 6 * 3600;
/** the Cloudflare account GameLake lives in (not a secret: it is in every dashboard address) */
const ACCOUNT = "dbd5c55c6930b5759daa0eebc0a3761a";

type Deployment = { id: string; created_on: string; aliases?: string[] | null; environment?: string };

export async function cleanPages(db: D1Database, token?: string, account?: string): Promise<void> {
  if (!token) return;
  const now = Math.floor(Date.now() / 1000);
  const last = await db.prepare("SELECT value FROM settings WHERE key = 'pages_clean'").first<{ value: string }>();
  const prev = last ? (JSON.parse(last.value) as { at: number; left: number; error?: string }) : null;
  if (prev && !prev.error && prev.left === 0 && now - prev.at < IDLE_S) return;
  const save = (v: Record<string, unknown>) =>
    db
      .prepare("INSERT INTO settings (key, value, updated_at) VALUES ('pages_clean', ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at")
      .bind(JSON.stringify({ at: now, ...v }), now)
      .run();
  try {
    // a token pasted into the dashboard can carry a newline or spaces, which fetch refuses ("Invalid header value")
    await save(await run(token.trim(), (account || ACCOUNT).trim()));
  } catch (e) {
    await save({ error: String((e as Error)?.message ?? e).slice(0, 300), left: 1 });
  }
}

async function run(token: string, account: string): Promise<Record<string, unknown>> {
  const headers = { authorization: `Bearer ${token}` };
  const base = `https://api.cloudflare.com/client/v4/accounts/${account}/pages/projects/${PROJECT}`;
  const get = async <T>(url: string): Promise<{ result: T; result_info?: { total_count: number } }> => {
    const r = await fetch(url, { headers });
    if (!r.ok) throw new Error(`pages api ${r.status}: ${(await r.text()).slice(0, 200)}`);
    return r.json();
  };

  const live = (await get<{ canonical_deployment?: { id: string } }>(base)).result.canonical_deployment?.id;
  const first = await get<Deployment[]>(`${base}/deployments?per_page=${PER_PAGE}&page=1`);
  const total = first.result_info?.total_count ?? 0;
  // the list must be newest first, or "the newest KEEP" would be the wrong ones: stop rather than guess
  const times = first.result.map((d) => Date.parse(d.created_on));
  if (!live) throw new Error("pages api: no live deployment");
  if (times.some((t, i) => i > 0 && t > times[i - 1])) throw new Error("pages api: unexpected order");

  let deleted = 0, refused = 0, lastRefusal = "";
  const pages = Math.ceil(total / PER_PAGE);
  // oldest page first: deleting at the end of the list never shifts the pages still to come
  for (let page = pages; page >= 1 && deleted + refused < PER_RUN; page--) {
    const list = page === 1 ? first.result : (await get<Deployment[]>(`${base}/deployments?per_page=${PER_PAGE}&page=${page}`)).result;
    for (let j = list.length - 1; j >= 0 && deleted + refused < PER_RUN; j--) {
      const d = list[j];
      const index = (page - 1) * PER_PAGE + j;
      if (index < KEEP || d.id === live || (d.aliases && d.aliases.length)) continue;
      const r = await fetch(`${base}/deployments/${d.id}`, { method: "DELETE", headers });
      if (r.ok) deleted++;
      else {
        refused++;
        lastRefusal = `${r.status}: ${(await r.text()).slice(0, 160)}`;
      }
    }
  }
  // stopped at the per-run cap → more to do next run; otherwise done until IDLE_S (refusals alone mean try again)
  const more = deleted + refused >= PER_RUN || (refused > 0 && deleted === 0);
  return { total, deleted, refused, left: more ? 1 : 0, ...(lastRefusal ? { refusal: lastRefusal } : {}) };
}
