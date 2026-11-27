/**
 * The index plan's watcher (src/lib/indexPlan.ts; Shoaib, 27 Nov 2026: "if I delete this chat, the project detects it and
 * reminds me to start indexing again and what to index").
 *
 * Every day the tables Worker's cron (tables/src/index.ts) measures Google search visits from the site's own first-party
 * analytics (D1 `visits`, real people only, source google.* or the Google app) and compares the last 7 days with the week
 * before the drop (`plan.watch.baseline`). When the next held step is due, it emails the owner and Admin › Search indexing
 * shows it; one press there releases it (D1 `settings` key `indexing`), and the next cron run starts a Pages build
 * (`kickRebuild`) that reads the released steps from /api/sitedata (scripts/indexing/pull.mjs).
 *
 * Rules (all in plan.json `watch`, so they can change without code):
 * - nothing before `notBefore` (the core update has to settle);
 * - at least `gapDays` since the last step went out;
 * - the last 7 days average at least `minDaily` Google visits a day;
 * - not falling: the last 7 days at least `holdBelow` × the 7 before them (a drop after a release means wait);
 * - guide batches need `guidesAt` × the baseline, the paused languages `languagesAt` × the baseline.
 */
import plan from "../src/data/indexing/plan.json";
import { DEFAULT_TEMPLATE, isEmail, renderMail } from "../src/lib/mailTemplate";
import { sendWithBinding } from "./mail";

type Step = { id: string; kind: "guides" | "language"; label: string; locale?: string; paths: string[] };
type Watch = { baseline: [string, string]; notBefore: string; guidesAt: number; languagesAt: number; minDaily: number; gapDays: number; holdBelow: number };
const STEPS = (plan as { steps: Step[] }).steps;
const WATCH = (plan as unknown as { watch: Watch }).watch;
const OWNER_DEFAULT = "so.shoaibanjum@gmail.com";
const SITE = "https://gamelake.com";

/** D1 settings `indexing`. */
export type IndexState = {
  steps: string[];
  at: Record<string, number>;
  by: Record<string, string>;
  /** When each step's "it's due" email went out (sent again after a week if still waiting). */
  told: Record<string, number>;
  notify: string;
  /** The last daily check (day + what it found), for the admin. */
  checked?: { day: string; ok: boolean; why: string };
};
/** D1 settings `rebuild`: a Pages build is wanted (a released step, an author change). */
export type Rebuild = { wanted: number; why: string; by: string; started?: number; error?: string; id?: string };

const day = (t = Date.now()) => new Date(t).toISOString().slice(0, 10);
const addDays = (d: string, n: number) => day(Date.parse(`${d}T00:00:00Z`) + n * 86400000);

async function readSetting<T>(db: D1Database, key: string): Promise<T | null> {
  const r = await db.prepare("SELECT value FROM settings WHERE key = ?").bind(key).first<{ value: string }>();
  if (!r) return null;
  try {
    return JSON.parse(r.value) as T;
  } catch {
    return null;
  }
}
async function writeSetting(db: D1Database, key: string, v: unknown) {
  const at = Math.floor(Date.now() / 1000);
  await db
    .prepare("INSERT INTO settings (key, value, updated_at) VALUES (?, ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at")
    .bind(key, JSON.stringify(v), at)
    .run();
}

export async function readIndexState(db: D1Database): Promise<IndexState> {
  const s = await readSetting<Partial<IndexState>>(db, "indexing");
  const known = new Set(STEPS.map((x) => x.id));
  return {
    steps: (s?.steps ?? []).filter((x) => known.has(x)),
    at: s?.at ?? {},
    by: s?.by ?? {},
    told: s?.told ?? {},
    notify: typeof s?.notify === "string" && isEmail(s.notify) ? s.notify : OWNER_DEFAULT,
    checked: s?.checked,
  };
}
export const writeIndexState = (db: D1Database, s: IndexState) => writeSetting(db, "indexing", s);
export const readRebuild = (db: D1Database) => readSetting<Rebuild>(db, "rebuild");
export async function wantRebuild(db: D1Database, why: string, by: string) {
  await writeSetting(db, "rebuild", { wanted: Math.floor(Date.now() / 1000), why: why.slice(0, 120), by: by.slice(0, 40) } satisfies Rebuild);
}

/** Google search visits per day (real people), `from`..`to` inclusive. Uses the visits_day index; once a day. */
export async function googleDaily(db: D1Database, from: string, to: string): Promise<Record<string, number>> {
  const rows = await db
    .prepare(
      "SELECT day, COUNT(*) AS n FROM visits WHERE day >= ? AND day <= ? AND human = 1 AND dc = 0 AND staff = 0 AND (source LIKE 'ref:google.%' OR source = 'ref:android:com.google.android.googlequicksearchbox') GROUP BY day",
    )
    .bind(from, to)
    .all<{ day: string; n: number }>();
  return Object.fromEntries((rows.results ?? []).map((r) => [r.day, r.n]));
}

export type Assessment = {
  today: string;
  baseline: number;
  last7: number;
  prev7: number;
  share: number;
  next: { id: string; label: string; kind: Step["kind"]; count: number } | null;
  due: boolean;
  /** Plain words: why it is or isn't time. */
  why: string;
  checks: { label: string; ok: boolean; detail: string }[];
  series: { day: string; n: number }[];
};

/** Is the next step due? Pure apart from the visit counts it is given. */
export function assess(state: IndexState, counts: Record<string, number>, today = day()): Assessment {
  const avg = (from: string, n: number) => {
    let s = 0;
    for (let i = 0; i < n; i++) s += counts[addDays(from, i)] ?? 0;
    return s / n;
  };
  const [b0, b1] = WATCH.baseline;
  const bDays = Math.round((Date.parse(b1) - Date.parse(b0)) / 86400000) + 1;
  const baseline = avg(b0, bDays);
  // the last 7 whole days (today is still counting)
  const last7 = avg(addDays(today, -7), 7);
  const prev7 = avg(addDays(today, -14), 7);
  const ref = Math.max(baseline, WATCH.minDaily);
  const share = ref > 0 ? last7 / ref : 0;
  const nextStep = STEPS.find((s) => !state.steps.includes(s.id)) ?? null;
  const lastAt = Math.max(0, ...state.steps.map((id) => state.at[id] ?? 0));
  const gapUntil = lastAt ? day(lastAt * 1000 + WATCH.gapDays * 86400000) : "";
  const need = nextStep?.kind === "language" ? WATCH.languagesAt : WATCH.guidesAt;
  const r1 = (x: number) => Math.round(x * 10) / 10;
  const checks = [
    { label: "Core update settled", ok: today >= WATCH.notBefore, detail: today >= WATCH.notBefore ? `since ${WATCH.notBefore}` : `waits until ${WATCH.notBefore}` },
    { label: `A week since the last step`, ok: !gapUntil || today >= gapUntil, detail: gapUntil ? (today >= gapUntil ? `last step ${day(lastAt * 1000)}` : `waits until ${gapUntil}`) : "nothing released yet" },
    { label: `At least ${WATCH.minDaily} Google visits a day`, ok: last7 >= WATCH.minDaily, detail: `${r1(last7)} a day over the last 7 days` },
    { label: "Not falling", ok: prev7 === 0 || last7 >= prev7 * WATCH.holdBelow, detail: prev7 ? `${Math.round((last7 / prev7) * 100)}% of the week before` : "no week before to compare" },
    { label: `Back to ${Math.round(need * 100)}% of the week before the drop`, ok: share >= need, detail: `${Math.round(share * 100)}% (baseline ${r1(baseline)} a day, ${b0} to ${b1})` },
  ];
  const due = !!nextStep && checks.every((c) => c.ok);
  const firstNo = checks.find((c) => !c.ok);
  const why = !nextStep ? "Every step is released: the plan is done." : due ? `Time to release "${nextStep.label}".` : `Not yet: ${firstNo!.label.toLowerCase()} (${firstNo!.detail}).`;
  const series: { day: string; n: number }[] = [];
  for (let d = b0; d < today; d = addDays(d, 1)) series.push({ day: d, n: counts[d] ?? 0 });
  return {
    today,
    baseline: r1(baseline),
    last7: r1(last7),
    prev7: r1(prev7),
    share: Math.round(share * 100) / 100,
    next: nextStep ? { id: nextStep.id, label: nextStep.label, kind: nextStep.kind, count: nextStep.paths.length } : null,
    due,
    why,
    checks,
    series,
  };
}

/** The live assessment (Admin › Search indexing and the daily check). */
export async function assessNow(db: D1Database, state?: IndexState): Promise<Assessment> {
  const s = state ?? (await readIndexState(db));
  const today = day();
  const counts = await googleDaily(db, WATCH.baseline[0], today);
  return assess(s, counts, today);
}

export function stepById(id: string): Step | undefined {
  return STEPS.find((s) => s.id === id);
}

function dueMail(a: Assessment, step: Step): { subject: string; text: string } {
  const sample = step.paths.slice(0, 12).map((p) => `${SITE}${p}`).join("\n");
  const body = [
    `Google search visits are coming back to GameLake: ${a.last7} a day over the last 7 days, ${Math.round(a.share * 100)}% of the week before the drop (${a.baseline} a day).`,
    "",
    `The next step of the index plan is due: ${step.label} (${step.paths.length} pages).`,
    "",
    `Release it in Admin › Search indexing: ${SITE}/admin/#indexing`,
    "One press releases it; the site rebuilds by itself within about 20 minutes and the pages go back into the sitemap.",
    "",
    "First pages in this step:",
    sample,
    step.paths.length > 12 ? `…and ${step.paths.length - 12} more (all listed in the admin).` : "",
    "",
    "Checks:",
    ...a.checks.map((c) => `${c.ok ? "✓" : "✗"} ${c.label}: ${c.detail}`),
  ].join("\n");
  return { subject: `GameLake: time to bring back ${step.label.toLowerCase()}`, text: body };
}

/**
 * The daily check (tables Worker cron, every 15 min; does its work once a day). Emails the owner when the next step is due,
 * again after a week if it is still waiting.
 */
export async function indexWatch(db: D1Database, email: { send(m: unknown): Promise<{ messageId: string }> } | undefined): Promise<void> {
  const s = await readIndexState(db);
  const today = day();
  if (s.checked?.day === today) return;
  const a = await assessNow(db, s);
  s.checked = { day: today, ok: a.due, why: a.why };
  if (a.due && a.next) {
    const step = stepById(a.next.id)!;
    const told = s.told[step.id] ?? 0;
    if (Date.now() / 1000 - told > 7 * 86400) {
      const m = dueMail(a, step);
      const { html, text } = renderMail({ body: m.text, branded: false, sig: false, tpl: DEFAULT_TEMPLATE });
      const r = await sendWithBinding(email, { to: [s.notify], cc: [], bcc: [], subject: m.subject, html, text, headers: {}, attachments: [] });
      if ("messageId" in r) s.told[step.id] = Math.floor(Date.now() / 1000);
      else s.checked.why += ` (email not sent: ${r.error})`;
    }
  }
  await writeIndexState(db, s);
}

/**
 * Starts a production build when one is wanted (a released step, an author change): Cloudflare Pages API, the same token the
 * old-deployments clean-up uses (`PAGES_TOKEN`, Pages › Edit). One build per request; a failure is kept for the admin.
 */
export async function kickRebuild(db: D1Database, token?: string, account?: string): Promise<void> {
  const r = await readRebuild(db);
  if (!r || r.started) return;
  if (!token) {
    if (!r.error) await writeSetting(db, "rebuild", { ...r, error: "no_token" });
    return;
  }
  const acct = (account || "dbd5c55c6930b5759daa0eebc0a3761a").trim();
  try {
    const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${acct}/pages/projects/gamelake/deployments`, {
      method: "POST",
      headers: { authorization: `Bearer ${token.trim()}` },
      body: new FormData(),
    });
    const j = (await res.json().catch(() => null)) as { success?: boolean; result?: { id?: string }; errors?: { message?: string }[] } | null;
    if (!res.ok || !j?.success) throw new Error(`pages api ${res.status}: ${(j?.errors?.[0]?.message ?? "").slice(0, 160)}`);
    await writeSetting(db, "rebuild", { ...r, started: Math.floor(Date.now() / 1000), id: j.result?.id ?? "", error: undefined });
  } catch (e) {
    await writeSetting(db, "rebuild", { ...r, error: String((e as Error)?.message ?? e).slice(0, 200) });
  }
}

/** Public: what the build needs (scripts/indexing/pull.mjs). */
export async function releasedForBuild(db: D1Database): Promise<{ steps: string[]; at: Record<string, number> }> {
  const s = await readIndexState(db);
  return { steps: s.steps, at: Object.fromEntries(s.steps.map((id) => [id, s.at[id] ?? 0])) };
}

/** For Admin › Search indexing: the plan's numbers and steps (paths included: the admin lists them). */
export function planSummary() {
  const p = plan as { merged: Record<string, string>; noindex: Record<string, string>; made: string };
  const reasons: Record<string, number> = {};
  for (const r of Object.values(p.noindex)) reasons[r] = (reasons[r] ?? 0) + 1;
  return {
    made: p.made,
    merged: Object.entries(p.merged).map(([from, to]) => ({ from, to })),
    noindex: reasons,
    steps: STEPS.map((s) => ({ id: s.id, kind: s.kind, label: s.label, locale: s.locale ?? null, paths: s.paths })),
    watch: WATCH,
  };
}

const json = (d: unknown, status = 200) => new Response(JSON.stringify(d), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });

/**
 * Admin › Search indexing (perm "seo"):
 *   GET  indexing          the plan, what is released, the live check and the rebuild state
 *   POST indexing/release  {step}  release a held step (normally the next one) and ask for a rebuild
 *   POST indexing/undo     {step}  hold it again (a step released by mistake)
 *   PUT  indexing/notify   {email} where the "it's due" email goes
 */
export async function indexingRoutes(db: D1Database, path: string, method: string, req: Request, by: string): Promise<Response> {
  // the sidebar's dot: did today's check say the next step is due? (one settings read)
  if (path === "indexing/status" && method === "GET") {
    const state = await readIndexState(db);
    return json({ due: !!state.checked?.ok && STEPS.some((x) => !state.steps.includes(x.id)) });
  }
  if (path === "indexing" && method === "GET") {
    const state = await readIndexState(db);
    const [check, rebuild] = await Promise.all([assessNow(db, state), readRebuild(db)]);
    return json({ plan: planSummary(), state, check, rebuild });
  }
  const body = (await req.json().catch(() => null)) as { step?: unknown; email?: unknown } | null;
  if (!body || typeof body !== "object") return json({ error: "bad_request" }, 400);
  const state = await readIndexState(db);
  if ((path === "indexing/release" || path === "indexing/undo") && method === "POST") {
    const step = typeof body.step === "string" ? stepById(body.step) : undefined;
    if (!step) return json({ error: "unknown_step" }, 400);
    const now = Math.floor(Date.now() / 1000);
    if (path === "indexing/release") {
      if (state.steps.includes(step.id)) return json({ error: "already" }, 409);
      state.steps.push(step.id);
      state.at[step.id] = now;
      state.by[step.id] = by.slice(0, 40);
    } else {
      if (!state.steps.includes(step.id)) return json({ error: "not_released" }, 409);
      state.steps = state.steps.filter((x) => x !== step.id);
      delete state.at[step.id];
      delete state.by[step.id];
    }
    // the daily check looks again with the new state
    state.checked = undefined;
    await writeIndexState(db, state);
    await wantRebuild(db, `${path === "indexing/release" ? "released" : "held again"}: ${step.label}`, by);
    return json({ ok: true, state });
  }
  if (path === "indexing/notify" && method === "PUT") {
    if (typeof body.email !== "string" || !isEmail(body.email.trim())) return json({ error: "bad_email" }, 400);
    state.notify = body.email.trim();
    await writeIndexState(db, state);
    return json({ ok: true, state });
  }
  return json({ error: "not_found" }, 404);
}
