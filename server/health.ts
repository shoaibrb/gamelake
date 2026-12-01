import { browserSent, browserSlice } from "./indexnow";
/**
 * Site health: browser errors grouped by kind, games switched off for repairs, and detailed logging.
 *
 * Errors: every page reports uncaught errors (src/lib/errorLog.ts → POST /api/err). Reports with the same
 * message, file and game are one row in `site_errors` with a count, first/last seen, the devices it happened
 * on and the release it was last seen in. Nothing personal is kept: no IP, no user id, no full user agent
 * (only "iOS, Safari, phone"). Rows not seen for 30 days are deleted.
 *
 * Switches (D1 `settings`):
 *   games_off   JSON list of game ids switched off: their pages show "Back soon" instead of the game.
 *   game_tags   JSON { id: "playtest" | "maintenance" | "updating" | "none" }: the badge beside a game's name
 *               (src/lib/gameTags.ts); "none" removes the badge games.ts gives.
 *   debug_log   JSON { game: id | "*", until: unix seconds }: those pages also send their last steps
 *               (breadcrumbs) with an error, and warnings, until the time runs out.
 * Both go out in /api/config (cached a minute), so a change reaches players within about a minute.
 */
import { deviceSummary } from "./contributions";
import { cleanTags, type TagSetting } from "../src/lib/gameTags";

export const HEALTH_SCHEMA = [
  `CREATE TABLE IF NOT EXISTS site_errors (
    sig TEXT PRIMARY KEY,
    msg TEXT NOT NULL,
    src TEXT NOT NULL DEFAULT '',
    stack TEXT NOT NULL DEFAULT '',
    game TEXT NOT NULL DEFAULT '',
    page TEXT NOT NULL DEFAULT '',
    level TEXT NOT NULL DEFAULT 'error',
    devices TEXT NOT NULL DEFAULT '{}',
    trail TEXT NOT NULL DEFAULT '',
    ver TEXT NOT NULL DEFAULT '',
    n INTEGER NOT NULL DEFAULT 0,
    first_at INTEGER NOT NULL,
    last_at INTEGER NOT NULL,
    status TEXT NOT NULL DEFAULT 'open'
  )`,
  `CREATE INDEX IF NOT EXISTS site_errors_last ON site_errors (status, last_at)`,
];

export type DebugLog = { game: string; until: number };
export type HealthSwitches = { off: string[]; debug: DebugLog | null; tags: TagSetting };

const now = () => Math.floor(Date.now() / 1000);
const isId = (x: unknown): x is string => typeof x === "string" && /^[a-z0-9]{2,24}$/.test(x);

export async function readSwitches(db: D1Database): Promise<HealthSwitches> {
  const rows = (
    await db
      .prepare("SELECT key, value FROM settings WHERE key IN ('games_off', 'debug_log', 'game_tags')")
      .all<{ key: string; value: string }>()
      .catch(() => ({ results: [] as { key: string; value: string }[] }))
  ).results ?? [];
  let off: string[] = [];
  let debug: DebugLog | null = null;
  let tags: TagSetting = {};
  for (const r of rows) {
    try {
      const v = JSON.parse(r.value);
      if (r.key === "games_off" && Array.isArray(v)) off = v.filter(isId);
      if (r.key === "game_tags") tags = cleanTags(v);
      if (r.key === "debug_log" && v && (isId(v.game) || v.game === "*") && typeof v.until === "number" && v.until > now()) debug = { game: v.game, until: v.until };
    } catch {
      /* bad value: ignore */
    }
  }
  return { off, debug, tags };
}

async function putSetting(db: D1Database, key: string, value: string) {
  await db
    .prepare("INSERT INTO settings (key, value, updated_at) VALUES (?, ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at")
    .bind(key, value, now())
    .run();
}

const clip = (x: unknown, n: number) => (typeof x === "string" ? x.replace(/[\u0000-\u0008\u000b-\u001f]/g, "").slice(0, n) : "");

async function sigOf(...parts: string[]) {
  const d = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(parts.join("|"))));
  return [...d.slice(0, 10)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

/** Numbers, ids and long hex strings make the same error look different every time: blank them for grouping. */
const shape = (msg: string) => msg.replace(/0x[0-9a-f]+|[0-9a-f]{8,}|\d+/gi, "#").slice(0, 200);

export type ErrorReport = { msg?: string; src?: string; stack?: string; game?: string; page?: string; level?: string; ver?: string; trail?: string[] };

/** Store one browser report (already rate-limited by the caller). */
export async function recordError(db: D1Database, req: Request, b: ErrorReport) {
  const msg = clip(b.msg, 300).trim();
  if (!msg) return;
  const src = clip(b.src, 200);
  const game = isId(b.game) ? b.game : "";
  const level = b.level === "warn" ? "warn" : "error";
  const page = clip(b.page, 120);
  const stack = clip(b.stack, 2000);
  const ver = clip(b.ver, 12);
  const trail = Array.isArray(b.trail) ? b.trail.slice(-30).map((t) => clip(t, 160)).join("\n") : "";
  const device = deviceSummary(req.headers.get("user-agent") ?? "");
  // group by the file (without line numbers, which change every release), the game and the message's shape
  const sig = await sigOf(level, game, shape(msg), src.replace(/:\d+(:\d+)?$/, "").replace(/[-.][0-9a-f]{8,}\./, "."));
  const t = now();
  const row = await db.prepare("SELECT devices, status FROM site_errors WHERE sig = ?").bind(sig).first<{ devices: string; status: string }>();
  let devices: Record<string, number> = {};
  try {
    devices = JSON.parse(row?.devices ?? "{}");
  } catch {
    devices = {};
  }
  devices[device] = (devices[device] ?? 0) + 1;
  const devJson = JSON.stringify(Object.fromEntries(Object.entries(devices).sort((a, b) => b[1] - a[1]).slice(0, 8)));
  if (!row) {
    await db
      .prepare(
        `INSERT INTO site_errors (sig, msg, src, stack, game, page, level, devices, trail, ver, n, first_at, last_at, status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, 'open') ON CONFLICT(sig) DO UPDATE SET n = n + 1, last_at = excluded.last_at`,
      )
      .bind(sig, msg, src, stack, game, page, level, devJson, trail, ver, t, t)
      .run();
  } else {
    // a "fixed" error that comes back is open again (an ignored one stays ignored); the latest stack/trail replace the old ones
    await db
      .prepare(
        `UPDATE site_errors SET n = n + 1, last_at = ?, devices = ?, ver = ?, page = ?, status = CASE WHEN status = 'ignored' THEN 'ignored' ELSE 'open' END,
           stack = CASE WHEN ? <> '' THEN ? ELSE stack END, trail = CASE WHEN ? <> '' THEN ? ELSE trail END WHERE sig = ?`,
      )
      .bind(t, devJson, ver, page, stack, stack, trail, trail, sig)
      .run();
  }
  // tidy up now and then
  if (Math.random() < 0.02) await db.prepare("DELETE FROM site_errors WHERE last_at < ?").bind(t - 30 * 86400).run().catch(() => {});
}

/** The admin Health section: errors (open or fixed), the switches, and counts for the badge. */
export async function healthOverview(db: D1Database, status: string) {
  const t = now();
  const [rows, counts, sw, today, cron] = await Promise.all([
    db
      .prepare(
        `SELECT sig, msg, src, stack, game, page, level, devices, trail, ver, n, first_at, last_at, status FROM site_errors
         WHERE status = ? ORDER BY last_at DESC LIMIT 200`,
      )
      .bind(status === "fixed" || status === "ignored" ? status : "open")
      .all(),
    db.prepare("SELECT status, COUNT(*) AS n FROM site_errors GROUP BY status").all<{ status: string; n: number }>(),
    readSwitches(db),
    db.prepare("SELECT COUNT(*) AS n FROM site_errors WHERE status = 'open' AND first_at >= ?").bind(t - 86400).first<{ n: number }>(),
    db
      .prepare("SELECT key, value FROM settings WHERE key IN ('push_last', 'indexnow_last', 'pages_clean', 'cron_errors', 'agents_marked', 'indexing')")
      .all<{ key: string; value: string }>()
      .catch(() => ({ results: [] as { key: string; value: string }[] })),
  ]);
  const crons: Record<string, unknown> = {};
  for (const r of cron.results ?? []) {
    try {
      const v = JSON.parse(r.value);
      // the index plan's state is big and holds the notify address: Health only needs today's check
      crons[r.key] = r.key === "indexing" ? { checked: v?.checked ?? null } : v;
    } catch {
      /* a value that isn't JSON is left out */
    }
  }
  const c = Object.fromEntries((counts.results ?? []).map((r) => [r.status, r.n]));
  return {
    errors: rows.results ?? [],
    open: c.open ?? 0,
    fixed: c.fixed ?? 0,
    ignored: c.ignored ?? 0,
    newToday: today?.n ?? 0,
    crons,
    ...sw,
  };
}

/** Admin routes under "health". */
export async function healthRoutes(db: D1Database, path: string, method: string, url: URL, req: Request): Promise<Response> {
  const json = (x: unknown, status = 200) => new Response(JSON.stringify(x), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });
  if (path === "health" && method === "GET") return json(await healthOverview(db, url.searchParams.get("status") ?? "open"));
  // IndexNow from the admin's own browser (Cloudflare's shared addresses are refused, see server/indexnow.ts)
  if (path === "health/indexnow" && method === "GET") return json(await browserSlice(db, url.origin));
  const b = method === "POST" ? ((await req.json().catch(() => ({}))) as Record<string, unknown>) : {};
  if (path === "health/indexnow" && method === "POST") return json(await browserSent(db, b.urls));
  if (path === "health/off" && method === "POST") {
    const { off } = await readSwitches(db);
    if (!isId(b.game)) return json({ ok: false, error: "bad_game" }, 400);
    const next = new Set(off);
    if (b.off) next.add(b.game);
    else next.delete(b.game);
    await putSetting(db, "games_off", JSON.stringify([...next].sort()));
    return json({ ok: true, off: [...next].sort() });
  }
  if (path === "health/tag" && method === "POST") {
    // b.tag: "playtest" | "maintenance" | "updating" | "none" (no badge), or "auto" (back to games.ts)
    const { tags } = await readSwitches(db);
    if (!isId(b.game)) return json({ ok: false, error: "bad_game" }, 400);
    const next: TagSetting = { ...tags };
    if (b.tag === "auto") delete next[b.game];
    else {
      const one = cleanTags({ [b.game]: b.tag });
      if (!one[b.game]) return json({ ok: false, error: "bad_tag" }, 400);
      next[b.game] = one[b.game];
    }
    await putSetting(db, "game_tags", JSON.stringify(next));
    return json({ ok: true, tags: next });
  }
  if (path === "health/debug" && method === "POST") {
    const mins = Number(b.minutes);
    if (!mins) {
      await db.prepare("DELETE FROM settings WHERE key = 'debug_log'").run();
      return json({ ok: true, debug: null });
    }
    if (!(isId(b.game) || b.game === "*") || !(mins > 0 && mins <= 24 * 60)) return json({ ok: false, error: "bad_request" }, 400);
    const debug = { game: b.game as string, until: now() + Math.round(mins * 60) };
    await putSetting(db, "debug_log", JSON.stringify(debug));
    return json({ ok: true, debug });
  }
  if (path === "health/status" && method === "POST") {
    const sigs = Array.isArray(b.sigs) ? b.sigs.filter((s): s is string => typeof s === "string" && /^[0-9a-f]{20}$/.test(s)).slice(0, 200) : [];
    const status = b.status === "fixed" || b.status === "ignored" ? b.status : "open";
    if (!sigs.length) return json({ ok: false, error: "bad_request" }, 400);
    await db.batch(sigs.map((s) => db.prepare("UPDATE site_errors SET status = ? WHERE sig = ?").bind(status, s)));
    return json({ ok: true });
  }
  if (path === "health/clear" && method === "POST") {
    await db.prepare("DELETE FROM site_errors WHERE status = ?").bind(b.status === "ignored" ? "ignored" : "fixed").run();
    return json({ ok: true });
  }
  return json({ ok: false, error: "not_found" }, 404);
}
