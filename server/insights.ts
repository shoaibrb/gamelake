/**
 * First-party visit analytics for the admin (client: src/lib/visit.ts → POST /api/visit). No cookies, no IPs.
 *
 * visits      one row per tab session: who (anonymous browser id `vid` where allowed, account id `uid`),
 *             day, active seconds, pages, country, device, source, and the flags that keep it out of the
 *             numbers: human = 0 (nobody ever touched the page), dc = 1 (a data-centre network, not a home
 *             or phone connection), dc = 2 (an AI agent's browser: see `isAgent` and `markAgents`), staff = 1 (owner,
 *             staff, test browsers). Everything counted reads `dc = 0`.
 * rounds      one row per game round in a visit: opened (came from opening the page), started, result
 *             (finish / quit / '' = left mid-game without the page saying so), play again, active seconds.
 * visit_acts  shares, invites, joins, quick matches, rematches.
 * page_views  every page seen in a visit, in order (n = 1 is the page it arrived on), with its own active seconds and what
 *             it is (kind + ref): Admin › Pages. Kept 100 days (the longest period there is 90).
 * filtered    daily count of requests dropped as bots by their user agent.
 * Rows older than 400 days are deleted.
 */
import { deviceSummary } from "./contributions";

/** Columns added after the first release (each ALTER fails harmlessly once it has run). */
export const INSIGHTS_MIGRATIONS = [
  `ALTER TABLE visits ADD COLUMN landing TEXT NOT NULL DEFAULT ''`,
  `ALTER TABLE rounds ADD COLUMN taps INTEGER NOT NULL DEFAULT 0`,
  `ALTER TABLE rounds ADD COLUMN menu INTEGER NOT NULL DEFAULT 0`,
  // the online table an act was about (share, invite, open, join, jfail, friend, gaveup, quick, rematch) and a detail
  `ALTER TABLE visit_acts ADD COLUMN code TEXT NOT NULL DEFAULT ''`,
  `ALTER TABLE visit_acts ADD COLUMN info TEXT NOT NULL DEFAULT ''`,
  `CREATE INDEX IF NOT EXISTS visit_acts_code ON visit_acts (code) WHERE code <> ''`,
  // the device's time zone in minutes east of UTC (27 Nov 2026: the admin's account page shows play times in the player's hours)
  `ALTER TABLE visits ADD COLUMN tz INTEGER`,
];

export const INSIGHTS_SCHEMA = [
  `CREATE TABLE IF NOT EXISTS visits (
    sid TEXT PRIMARY KEY,
    vid TEXT, uid TEXT,
    day TEXT NOT NULL,
    started_at INTEGER NOT NULL, last_at INTEGER NOT NULL,
    active_s INTEGER NOT NULL DEFAULT 0, views INTEGER NOT NULL DEFAULT 0,
    country TEXT NOT NULL DEFAULT 'XX', device TEXT NOT NULL DEFAULT '', os TEXT NOT NULL DEFAULT '',
    locale TEXT NOT NULL DEFAULT 'en', source TEXT NOT NULL DEFAULT 'direct', landing TEXT NOT NULL DEFAULT '',
    human INTEGER NOT NULL DEFAULT 0, dc INTEGER NOT NULL DEFAULT 0, staff INTEGER NOT NULL DEFAULT 0
  )`,
  `CREATE INDEX IF NOT EXISTS visits_day ON visits (day)`,
  `CREATE INDEX IF NOT EXISTS visits_vid ON visits (vid)`,
  `CREATE INDEX IF NOT EXISTS visits_uid ON visits (uid)`,
  `CREATE TABLE IF NOT EXISTS rounds (
    sid TEXT NOT NULL, seq INTEGER NOT NULL,
    day TEXT NOT NULL, game TEXT NOT NULL, mode TEXT NOT NULL DEFAULT '',
    opened INTEGER NOT NULL DEFAULT 0, started INTEGER NOT NULL DEFAULT 0, result TEXT NOT NULL DEFAULT '',
    again INTEGER NOT NULL DEFAULT 0, active_s INTEGER NOT NULL DEFAULT 0, at INTEGER NOT NULL,
    taps INTEGER NOT NULL DEFAULT 0, menu INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (sid, seq)
  )`,
  `CREATE INDEX IF NOT EXISTS rounds_day ON rounds (day, game)`,
  `CREATE TABLE IF NOT EXISTS visit_acts (
    sid TEXT NOT NULL, at INTEGER NOT NULL, day TEXT NOT NULL, kind TEXT NOT NULL, game TEXT NOT NULL DEFAULT ''
  )`,
  `CREATE INDEX IF NOT EXISTS visit_acts_day ON visit_acts (day)`,
  `CREATE INDEX IF NOT EXISTS visit_acts_sid ON visit_acts (sid)`,
  `CREATE TABLE IF NOT EXISTS filtered (day TEXT NOT NULL, kind TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (day, kind))`,
  `CREATE TABLE IF NOT EXISTS page_views (
    sid TEXT NOT NULL, n INTEGER NOT NULL, day TEXT NOT NULL, at INTEGER NOT NULL,
    path TEXT NOT NULL, kind TEXT NOT NULL, ref TEXT NOT NULL DEFAULT '', locale TEXT NOT NULL DEFAULT 'en', active_s INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (sid, n)
  )`,
  `CREATE INDEX IF NOT EXISTS page_views_day ON page_views (day, path)`,
  `CREATE INDEX IF NOT EXISTS page_views_ref ON page_views (ref, day) WHERE ref <> ''`,
];

const now = () => Math.floor(Date.now() / 1000);
const dayOf = (t: number) => new Date(t * 1000).toISOString().slice(0, 10);
const hex = (x: unknown, n: number) => (typeof x === "string" && new RegExp(`^[0-9a-f]{${n}}$`).test(x) ? x : null);
const isId = (x: unknown): x is string => typeof x === "string" && /^[a-z0-9]{2,24}$/.test(x);
const ACT_KINDS = new Set(["share", "invite", "open", "join", "jfail", "friend", "gaveup", "quick", "rematch"]);
/** A table code (validCode in tableProtocol.ts). */
const isCode = (x: unknown): x is string => typeof x === "string" && /^[A-HJ-NP-Z2-9]{6}$/.test(x);
const isInfo = (x: unknown): x is string => typeof x === "string" && /^[a-z0-9]{1,16}$/.test(x);
const SPONSOR_ACTS = new Set(["sv", "sc", "sr", "sw"]);
/** Site notifications shown / closed / button tapped, game = "n<id>" (server/notices.ts). */
const NOTICE_ACTS = new Set(["nv", "nc", "nt"]);
const SPONSOR_SPOT = /^[a-z0-9]{6,12}:(end|button|chip|spot|hub|card|page|puzzle|reward|box):[a-z0-9]{2,24}$/;

/** Cloud and hosting networks: visits from these are machines (scrapers, link checkers, headless browsers), not players. */
// Cloud and hosting networks: visits from these are scripts, not people at home, at work or on a phone.
// Not Cloudflare, Akamai, Fastly or "Google LLC": iCloud Private Relay, Chrome's IP protection, Edge's Secure Network and
// Google Fi send real people's traffic through those networks.
const DC_ORG =
  /amazon|aws|google cloud|microsoft|azure|digitalocean|ovh|hetzner|linode|vultr|choopa|oracle|alibaba|tencent|contabo|leaseweb|scaleway|m247|datacamp|cdn77|psychz|hostinger|ionos|hostwinds|colocrossing|quadranet|servers\.com|g-core|gcore|stark industries|aeza|pq hosting|hostroyale|zenlayer|kamatera|upcloud|netcup|ipxo|tzulo|serverion|hivelocity|datapacket|clouvider|frantech|buyvm|ponynet|internet utilities|packethub|nexeon|velia|worldstream|hetzner|tier\.net|interserver|dedipath|bl networks/i;

export function isDataCentre(req: Request): boolean {
  const cf = (req as Request & { cf?: { asOrganization?: string } }).cf;
  return !!cf?.asOrganization && DC_ORG.test(cf.asOrganization);
}

/**
 * An AI agent's browser that says what it is (29 Nov 2026: an AI assistant's agent opened Escape Room 20 times in 20 minutes and
 * counted as 20 quits). Agent browsers sign their requests (Web Bot Auth: a `Signature-Agent` header naming the agent's
 * site), and Cloudflare names verified bots and agents in `cf.verifiedBotCategory`. A person who taps a link in an AI chat
 * uses their own browser and sends neither.
 */
export function isAgent(req: Request): boolean {
  if (req.headers.get("signature-agent")) return true;
  const cf = (req as Request & { cf?: { verifiedBotCategory?: string } }).cf;
  return !!cf?.verifiedBotCategory;
}

/**
 * Agents that don't say what they are, found by what they do: one browser (`vid`) opening the same page at least
 * `AGENT_OPENS` times within `AGENT_WINDOW_S` of each visit, at least that many under `AGENT_ACTIVE_S` active
 * seconds, and none in that half hour either staying longer or finishing a round. People who play finish rounds or stay; this only matches a loop of reopen
 * and leave. Those visits get dc = 2 and drop out of every count. Runs from the tables cron over the last two hours;
 * the first run goes back 45 days (settings `agents_marked`).
 */
const AGENT_OPENS = 6;
const AGENT_WINDOW_S = 1800;
const AGENT_ACTIVE_S = 10;
const AGENT_WHERE = `v.dc = 0 AND v.staff = 0 AND v.vid IS NOT NULL AND v.landing <> '' AND v.active_s < ${AGENT_ACTIVE_S}
  AND (SELECT COUNT(*) FROM visits w WHERE w.vid = v.vid AND w.landing = v.landing AND w.staff = 0
       AND w.started_at BETWEEN v.started_at - ${AGENT_WINDOW_S} AND v.started_at + ${AGENT_WINDOW_S} AND w.active_s < ${AGENT_ACTIVE_S}) >= ${AGENT_OPENS}
  AND NOT EXISTS (SELECT 1 FROM visits w LEFT JOIN rounds r ON r.sid = w.sid WHERE w.vid = v.vid AND w.landing = v.landing
       AND w.started_at BETWEEN v.started_at - ${AGENT_WINDOW_S} AND v.started_at + ${AGENT_WINDOW_S} AND (r.result = 'finish' OR w.active_s >= ${AGENT_ACTIVE_S}))`;

export async function markAgents(db: D1Database): Promise<{ marked: number }> {
  const done = await db.prepare("SELECT value FROM settings WHERE key = 'agents_marked'").first<{ value: string }>();
  const t = now();
  let marked = 0;
  if (!done) {
    // first run: day by day, so each statement stays small
    for (let d = 45; d >= 0; d--) {
      const day = dayOf(t - d * 86400);
      const r = await db.prepare(`UPDATE visits SET dc = 2 WHERE sid IN (SELECT v.sid FROM visits v WHERE v.day = ? AND ${AGENT_WHERE})`).bind(day).run();
      marked += r.meta.changes ?? 0;
    }
  } else {
    // the window reaches 30 minutes past a visit, so look back far enough for the last loop to be complete
    const r = await db
      .prepare(`UPDATE visits SET dc = 2 WHERE sid IN (SELECT v.sid FROM visits v WHERE v.day >= ? AND v.started_at >= ? AND ${AGENT_WHERE})`)
      .bind(dayOf(t - 7200), t - 7200)
      .run();
    marked = r.meta.changes ?? 0;
  }
  const prev = done ? (JSON.parse(done.value) as { total?: number }).total ?? 0 : 0;
  await db
    .prepare("INSERT INTO settings (key, value, updated_at) VALUES ('agents_marked', ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at")
    .bind(JSON.stringify({ at: t, last: marked, total: prev + marked }), t)
    .run();
  return { marked };
}

export async function countFiltered(db: D1Database, kind: string) {
  await db
    .prepare("INSERT INTO filtered (day, kind, n) VALUES (?, ?, 1) ON CONFLICT(day, kind) DO UPDATE SET n = n + 1")
    .bind(dayOf(now()), kind)
    .run()
    .catch(() => {});
}

type VisitBody = {
  sid?: string; c?: number; uid?: string; h?: number; staff?: number; src?: string; lp?: string; loc?: string; views?: number; act?: number; tz?: number;
  plays?: { seq: number; g: string; m: string; op: number; st: number; r: string; ag: number; act: number; at: number; tp?: number; mn?: number }[];
  acts?: { k: string; g: string; c?: string; i?: string; t?: number }[];
  pg?: { n: number; p: string; k: string; r: string; at: number; act: number }[];
};
/** Page kinds (src/lib/visit.ts visitView): guide, game, category, home, hub, other. */
const PAGE_KINDS = new Set(["g", "p", "c", "h", "u", "o"]);
const PAGE_PATH = /^\/[\w\-.~%/]{0,99}$/;

/**
 * The browser id cookie: random, first-party, HttpOnly, sent only to /api/ (never with pages, games or pictures),
 * kept 13 months and renewed on each visit. Set only when the page says it's allowed (`c`: no opt-in needed, or
 * "yes" on the cookie banner, and no Global Privacy Control); otherwise deleted.
 */
export const VID_COOKIE = "gl_v";
const VID_AGE = 395 * 86400;
function cookieVid(req: Request): string | null {
  const m = /(?:^|;\s*)gl_v=([0-9a-f]{16})(?:;|$)/.exec(req.headers.get("cookie") ?? "");
  return m ? m[1] : null;
}
const vidCookie = (v: string, age: number) => `${VID_COOKIE}=${v}; Path=/api/; Max-Age=${age}; HttpOnly; Secure; SameSite=Lax`;

/** Store one report from a page (idempotent: values are the page's running totals). Returns a Set-Cookie header, if any. */
export async function recordVisit(db: D1Database, req: Request, country: string, b: VisitBody): Promise<string | null> {
  const sid = hex(b.sid, 16);
  if (!sid) return null;
  const had = cookieVid(req);
  let vid: string | null = null;
  let setCookie: string | null = null;
  if (b.c) {
    vid = had ?? [...crypto.getRandomValues(new Uint8Array(8))].map((x) => x.toString(16).padStart(2, "0")).join("");
    setCookie = vidCookie(vid, VID_AGE);
  } else if (had) {
    setCookie = vidCookie("", 0);
  }
  const t = now();
  if (b.staff) {
    await db
      .prepare("INSERT INTO visits (sid, day, started_at, last_at, staff) VALUES (?, ?, ?, ?, 1) ON CONFLICT(sid) DO UPDATE SET staff = 1, last_at = excluded.last_at")
      .bind(sid, dayOf(t), t, t)
      .run();
    return setCookie;
  }
  const uid = typeof b.uid === "string" && /^[0-9a-f-]{36}$/.test(b.uid) ? b.uid : null;
  const ua = req.headers.get("user-agent") ?? "";
  const [os, , device] = deviceSummary(ua).split(", ");
  const src = typeof b.src === "string" && /^[\w.:|+\- ]{1,120}$/.test(b.src) ? b.src : "direct";
  const landing = typeof b.lp === "string" && /^\/[\w\-.~%/]{0,99}$/.test(b.lp) ? (b.lp.startsWith("/t/") ? "/t/" : b.lp) : "";
  const loc = typeof b.loc === "string" && /^[a-z]{2}$/.test(b.loc) ? b.loc : "en";
  const views = Math.max(0, Math.min(10000, Number(b.views) | 0));
  const act = Math.max(0, Math.min(86400, Number(b.act) | 0));
  const human = b.h ? 1 : 0;
  const tzn = Number(b.tz);
  const tz = Number.isInteger(tzn) && tzn >= -720 && tzn <= 840 && tzn % 15 === 0 ? tzn : null;
  const dc = isAgent(req) ? 2 : isDataCentre(req) ? 1 : 0;
  const stmts: D1PreparedStatement[] = [
    db
      .prepare(
        `INSERT INTO visits (sid, vid, uid, day, started_at, last_at, active_s, views, country, device, os, locale, source, landing, human, dc, tz)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(sid) DO UPDATE SET vid = COALESCE(excluded.vid, vid), uid = COALESCE(excluded.uid, uid), last_at = excluded.last_at, tz = COALESCE(excluded.tz, tz),
           active_s = MAX(active_s, excluded.active_s), views = MAX(views, excluded.views), human = MAX(human, excluded.human), dc = MAX(dc, excluded.dc)`,
      )
      .bind(sid, vid, uid, dayOf(t), t, t, act, views, country, device ?? "", os ?? "", loc, src, landing, human, dc, tz),
  ];
  for (const p of (Array.isArray(b.plays) ? b.plays : []).slice(0, 60)) {
    if (!isId(p?.g)) continue;
    // per-load numbers from visit.ts (a random base × 1000 + the round), up to ~2e9
    const seq = Math.max(1, Math.min(2_147_483_647, Math.trunc(Number(p.seq)) || 1));
    const r = p.r === "finish" || p.r === "quit" ? p.r : "";
    const at = Math.min(t, Math.max(t - 86400, Number(p.at) | 0));
    stmts.push(
      db
        .prepare(
          `INSERT INTO rounds (sid, seq, day, game, mode, opened, started, result, again, active_s, at, taps, menu) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
           ON CONFLICT(sid, seq) DO UPDATE SET mode = CASE WHEN excluded.mode <> '' THEN excluded.mode ELSE mode END, started = MAX(started, excluded.started),
             result = CASE WHEN result = 'finish' THEN 'finish' WHEN excluded.result <> '' THEN excluded.result ELSE result END,
             active_s = MAX(active_s, excluded.active_s), taps = MAX(taps, excluded.taps), menu = excluded.menu`,
        )
        .bind(sid, seq, dayOf(at), p.g, typeof p.m === "string" ? p.m.slice(0, 16) : "", p.op ? 1 : 0, p.st ? 1 : 0, r, p.ag ? 1 : 0, Math.max(0, Math.min(86400, Number(p.act) | 0)), at, Math.max(0, Math.min(9999, Number(p.tp) | 0)), p.mn ? 1 : 0),
    );
  }
  for (const a of (Array.isArray(b.acts) ? b.acts : []).slice(0, 50)) {
    if (SPONSOR_ACTS.has(a?.k)) {
      // sponsor spots seen / clicked, rewards unlocked / worn: "<sponsor>:<place>:<game or bundle>" (server/sponsors.ts report)
      if (typeof a.g === "string" && SPONSOR_SPOT.test(a.g)) stmts.push(db.prepare("INSERT INTO visit_acts (sid, at, day, kind, game) VALUES (?, ?, ?, ?, ?)").bind(sid, t, dayOf(t), a.k, a.g));
      continue;
    }
    if (NOTICE_ACTS.has(a?.k)) {
      if (typeof a.g === "string" && /^n[0-9]{1,9}$/.test(a.g)) stmts.push(db.prepare("INSERT INTO visit_acts (sid, at, day, kind, game) VALUES (?, ?, ?, ?, ?)").bind(sid, t, dayOf(t), a.k, a.g));
      continue;
    }
    if (!ACT_KINDS.has(a?.k)) continue;
    // when it happened on the page (sent at once, but a batch can wait for the next report)
    const at = Number.isFinite(Number(a.t)) ? Math.min(t, Math.max(t - 86400, Number(a.t) | 0)) : t;
    stmts.push(
      db
        .prepare("INSERT INTO visit_acts (sid, at, day, kind, game, code, info) VALUES (?, ?, ?, ?, ?, ?, ?)")
        .bind(sid, at, dayOf(at), a.k, isId(a.g) ? a.g : "", isCode(a.c) ? a.c : "", isInfo(a.i) ? a.i : ""),
    );
  }
  for (const g of (Array.isArray(b.pg) ? b.pg : []).slice(0, 40)) {
    if (!PAGE_KINDS.has(g?.k) || typeof g.p !== "string" || !PAGE_PATH.test(g.p)) continue;
    const n = Math.max(1, Math.min(100000, Number(g.n) | 0));
    const at = Math.min(t, Math.max(t - 86400, Number(g.at) | 0));
    const ref = typeof g.r === "string" && /^[a-z0-9-]{1,100}$/.test(g.r) ? g.r : "";
    stmts.push(
      db
        .prepare(
          `INSERT INTO page_views (sid, n, day, at, path, kind, ref, locale, active_s) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
           ON CONFLICT(sid, n) DO UPDATE SET active_s = MAX(active_s, excluded.active_s)`,
        )
        .bind(sid, n, dayOf(at), at, g.p, g.k, ref, loc, Math.max(0, Math.min(86400, Number(g.act) | 0))),
    );
  }
  await db.batch(stmts);
  if (Math.random() < 0.002) {
    const cut = dayOf(t - 400 * 86400);
    await db
      .batch([
        db.prepare("DELETE FROM rounds WHERE day < ?").bind(cut),
        db.prepare("DELETE FROM visit_acts WHERE day < ?").bind(cut),
        db.prepare("DELETE FROM visits WHERE day < ?").bind(cut),
        db.prepare("DELETE FROM filtered WHERE day < ?").bind(cut),
        db.prepare("DELETE FROM page_views WHERE day < ?").bind(dayOf(t - 100 * 86400)),
      ])
      .catch(() => {});
  }
  return setCookie;
}

/* ------------------------------------------------------------------ admin */

/** Real visits: someone touched the page, not a data-centre network, not staff or tests. */
const REAL = "v.human = 1 AND v.dc = 0 AND v.staff = 0";
/** Who a visit belongs to: the account, else the browser id, else just this visit. */
const WHO = "COALESCE('u:' || v.uid, 'v:' || v.vid, 's:' || v.sid)";

export async function insights(db: D1Database, range: number) {
  const t = now();
  const today = dayOf(t);
  const since = dayOf(t - (range - 1) * 86400);
  const prevSince = dayOf(t - (2 * range - 1) * 86400);
  const all = async <T>(sql: string, ...a: (string | number)[]) => (await db.prepare(sql).bind(...a).all<T>()).results ?? [];
  const first = async <T>(sql: string, ...a: (string | number)[]) => (await db.prepare(sql).bind(...a).first<T>()) ?? ({} as T);
  const rv = `FROM visits v WHERE ${REAL} AND v.day >= ?`;

  const [kpi, prev, perDay, funnel, games, sources, countries, devices, filtered, lengths, acts, shareTop, came, sharedVisits] = await Promise.all([
    first<{ visitors: number; players: number; rounds: number; active: number; visits: number }>(
      `SELECT COUNT(DISTINCT ${WHO}) AS visitors,
              COUNT(DISTINCT CASE WHEN EXISTS (SELECT 1 FROM rounds r WHERE r.sid = v.sid AND r.started = 1) THEN ${WHO} END) AS players,
              (SELECT COUNT(*) FROM rounds r JOIN visits v2 ON v2.sid = r.sid WHERE r.started = 1 AND r.day >= ? AND v2.human = 1 AND v2.dc = 0 AND v2.staff = 0) AS rounds,
              AVG(CASE WHEN EXISTS (SELECT 1 FROM rounds r WHERE r.sid = v.sid AND r.started = 1) THEN v.active_s END) AS active,
              COUNT(*) AS visits
       ${rv}`,
      since,
      since,
    ),
    first<{ visitors: number; players: number; rounds: number; active: number }>(
      `SELECT COUNT(DISTINCT ${WHO}) AS visitors,
              COUNT(DISTINCT CASE WHEN EXISTS (SELECT 1 FROM rounds r WHERE r.sid = v.sid AND r.started = 1) THEN ${WHO} END) AS players,
              (SELECT COUNT(*) FROM rounds r JOIN visits v2 ON v2.sid = r.sid WHERE r.started = 1 AND r.day >= ? AND r.day < ? AND v2.human = 1 AND v2.dc = 0 AND v2.staff = 0) AS rounds,
              AVG(CASE WHEN EXISTS (SELECT 1 FROM rounds r WHERE r.sid = v.sid AND r.started = 1) THEN v.active_s END) AS active
       FROM visits v WHERE ${REAL} AND v.day >= ? AND v.day < ?`,
      prevSince,
      since,
      prevSince,
      since,
    ),
    all<{ d: string; visitors: number; players: number }>(
      `SELECT v.day AS d, COUNT(DISTINCT ${WHO}) AS visitors,
              COUNT(DISTINCT CASE WHEN EXISTS (SELECT 1 FROM rounds r WHERE r.sid = v.sid AND r.started = 1) THEN ${WHO} END) AS players
       ${rv} GROUP BY v.day ORDER BY v.day`,
      since,
    ),
    first<{ opened: number; started: number; finished: number; again: number; quit: number; left: number }>(
      `SELECT SUM(r.opened) AS opened, SUM(r.started) AS started, SUM(r.result = 'finish') AS finished, SUM(r.again) AS again,
              SUM(r.started = 1 AND r.result <> 'finish') AS quit, SUM(r.opened = 1 AND r.started = 0) AS left
       FROM rounds r JOIN visits v ON v.sid = r.sid WHERE ${REAL} AND r.day >= ?`,
      since,
    ),
    all<{ game: string; opened: number; started: number; finished: number; quit: number; left: number; again: number; active: number; q1: number; q5: number; qlong: number }>(
      `SELECT r.game, SUM(r.opened) AS opened, SUM(r.started) AS started, SUM(r.result = 'finish') AS finished,
              SUM(r.started = 1 AND r.result <> 'finish') AS quit, SUM(r.opened = 1 AND r.started = 0) AS left, SUM(r.again) AS again,
              AVG(CASE WHEN r.started = 1 THEN r.active_s END) AS active,
              SUM(r.started = 1 AND r.result <> 'finish' AND r.active_s < 60) AS q1,
              SUM(r.started = 1 AND r.result <> 'finish' AND r.active_s >= 60 AND r.active_s < 300) AS q5,
              SUM(r.started = 1 AND r.result <> 'finish' AND r.active_s >= 300) AS qlong
       FROM rounds r JOIN visits v ON v.sid = r.sid WHERE ${REAL} AND r.day >= ? GROUP BY r.game ORDER BY started DESC, opened DESC`,
      since,
    ),
    all<{ source: string; n: number }>(`SELECT v.source, COUNT(*) AS n ${rv} GROUP BY v.source ORDER BY n DESC`, since),
    all<{ country: string; n: number }>(`SELECT v.country, COUNT(DISTINCT ${WHO}) AS n ${rv} GROUP BY v.country ORDER BY n DESC LIMIT 12`, since),
    all<{ game: string; device: string; started: number; quit: number }>(
      `SELECT r.game, v.device, SUM(r.started) AS started, SUM(r.started = 1 AND r.result <> 'finish') AS quit
       FROM rounds r JOIN visits v ON v.sid = r.sid WHERE ${REAL} AND r.day >= ? GROUP BY r.game, v.device`,
      since,
    ),
    first<{ idle: number; dc: number; agents: number; staff: number; bots: number }>(
      `SELECT (SELECT COUNT(*) FROM visits WHERE day >= ?1 AND human = 0 AND staff = 0 AND dc = 0) AS idle,
              (SELECT COUNT(*) FROM visits WHERE day >= ?1 AND dc = 1 AND staff = 0) AS dc,
              (SELECT COUNT(*) FROM visits WHERE day >= ?1 AND dc = 2 AND staff = 0) AS agents,
              (SELECT COUNT(*) FROM visits WHERE day >= ?1 AND staff = 1) AS staff,
              (SELECT COALESCE(SUM(n), 0) FROM filtered WHERE day >= ?1 AND kind = 'bot') AS bots`,
      since,
    ),
    first<{ a: number; b: number; c: number; d: number; e: number }>(
      `SELECT SUM(v.active_s < 60) AS a, SUM(v.active_s >= 60 AND v.active_s < 300) AS b, SUM(v.active_s >= 300 AND v.active_s < 900) AS c,
              SUM(v.active_s >= 900 AND v.active_s < 1800) AS d, SUM(v.active_s >= 1800) AS e ${rv}`,
      since,
    ),
    all<{ kind: string; n: number }>(
      `SELECT a.kind, COUNT(*) AS n FROM visit_acts a JOIN visits v ON v.sid = a.sid WHERE ${REAL} AND a.day >= ? GROUP BY a.kind`,
      since,
    ),
    all<{ game: string; n: number }>(
      `SELECT a.game, COUNT(*) AS n FROM visit_acts a JOIN visits v ON v.sid = a.sid WHERE ${REAL} AND a.day >= ? AND a.kind = 'share' AND a.game <> ''
       GROUP BY a.game ORDER BY n DESC LIMIT 5`,
      since,
    ),
    // came back: people first seen in the range (at least 7 days ago) who were back within 7 days
    first<{ cohort: number; back: number }>(
      `WITH f AS (SELECT ${WHO} AS who, MIN(v.day) AS d0 FROM visits v WHERE ${REAL} AND (v.uid IS NOT NULL OR v.vid IS NOT NULL) GROUP BY who)
       SELECT COUNT(*) AS cohort,
              SUM(EXISTS (SELECT 1 FROM visits v WHERE ${REAL} AND ${WHO} = f.who AND v.day > f.d0 AND v.day <= date(f.d0, '+7 days'))) AS back
       FROM f WHERE f.d0 >= ? AND f.d0 <= date(?, '-7 days')`,
      since,
      today,
    ),
    first<{ n: number }>(`SELECT COUNT(*) AS n ${rv} AND v.source = 'shared'`, since),
  ]);

  // who leaves fast, by page language and by country: tells a translation problem (one language much worse than the
  // others) from a game problem (every language alike). Counted per visit, so one person's ten visits count ten times.
  const leaving = async (col: "locale" | "country") => {
    const [v, r, prevV, land, src] = await Promise.all([
      all<{ k: string; visits: number; short: number; played: number }>(
        `SELECT v.${col} AS k, COUNT(*) AS visits, SUM(v.active_s < 60) AS short,
                SUM(EXISTS (SELECT 1 FROM rounds r WHERE r.sid = v.sid AND r.started = 1)) AS played
         ${rv} AND v.country <> 'IL' GROUP BY v.${col} ORDER BY visits DESC LIMIT 12`,
        since,
      ),
      all<{ k: string; started: number; quit: number }>(
        `SELECT v.${col} AS k, SUM(r.started) AS started, SUM(r.started = 1 AND r.result <> 'finish') AS quit
         FROM rounds r JOIN visits v ON v.sid = r.sid WHERE ${REAL} AND r.day >= ? AND v.country <> 'IL' GROUP BY v.${col}`,
        since,
      ),
      // the period before, for the change arrows
      all<{ k: string; visits: number; short: number }>(
        `SELECT v.${col} AS k, COUNT(*) AS visits, SUM(v.active_s < 60) AS short
         FROM visits v WHERE ${REAL} AND v.day >= ? AND v.day < ? AND v.country <> 'IL' GROUP BY v.${col}`,
        prevSince,
        since,
      ),
      // why: where those visits landed and where they came from (the biggest of each, with its own under-a-minute share)
      all<{ k: string; x: string; n: number; short: number }>(
        `SELECT v.${col} AS k, v.landing AS x, COUNT(*) AS n, SUM(v.active_s < 60) AS short ${rv} AND v.country <> 'IL' GROUP BY v.${col}, v.landing`,
        since,
      ),
      all<{ k: string; x: string; n: number; short: number }>(
        `SELECT v.${col} AS k, v.source AS x, COUNT(*) AS n, SUM(v.active_s < 60) AS short ${rv} AND v.country <> 'IL' GROUP BY v.${col}, v.source`,
        since,
      ),
    ]);
    const q = new Map(r.map((x) => [x.k, x]));
    const p = new Map(prevV.map((x) => [x.k, x]));
    const top = (rows: { k: string; x: string; n: number; short: number }[], k: string) => {
      const mine = rows.filter((x) => x.k === k).sort((a, b) => b.n - a.n)[0];
      return mine ? { x: mine.x, n: mine.n, short: mine.short } : null;
    };
    return v.map((x) => ({
      ...x,
      started: q.get(x.k)?.started ?? 0,
      quit: q.get(x.k)?.quit ?? 0,
      prevVisits: p.get(x.k)?.visits ?? 0,
      prevShort: p.get(x.k)?.short ?? 0,
      land: top(land, x.k),
      src: top(src, x.k),
    }));
  };
  const [byLang, byCountry] = await Promise.all([leaving("locale"), leaving("country")]);

  const back = await returns(db, today, since);
  const newBack = await first<{ fresh: number; ret: number; median: number }>(
    `WITH w AS (SELECT ${WHO} AS who, COUNT(DISTINCT v.day) AS days, MIN(v.day) AS d0 FROM visits v WHERE ${REAL} GROUP BY who)
     SELECT (SELECT COUNT(*) FROM w WHERE d0 >= ?1) AS fresh,
            (SELECT COUNT(DISTINCT ${WHO}) FROM visits v WHERE ${REAL} AND v.day >= ?1 AND ${WHO} IN (SELECT who FROM w WHERE days >= 2)) AS ret,
            (SELECT v.active_s ${rv.replace("?", "?1")} ORDER BY v.active_s LIMIT 1 OFFSET (SELECT COUNT(*) / 2 ${rv.replace("?", "?1")})) AS median`,
    since,
  );

  // accounts with a username whose player first came in the period (admin only, so a plain count is fine)
  const at = (d: string) => Math.floor(Date.parse(`${d}T00:00:00Z`) / 1000);
  const accounts = await first<{ n: number }>("SELECT COUNT(*) AS n FROM users WHERE username IS NOT NULL AND created_at >= ?", at(since));
  // the same four numbers for the period before (KPI changes on Players and returns, 1 Dec 2026 prototype). "Returning" counts
  // people seen then who have played on 2+ days by now, so it reads a little high against the period it compares with.
  const prevRv = `FROM visits v WHERE ${REAL} AND v.day >= ?1 AND v.day < ?2`;
  const [prevNewBack, prevAccounts] = await Promise.all([
    first<{ fresh: number; ret: number; median: number }>(
      `WITH w AS (SELECT ${WHO} AS who, COUNT(DISTINCT v.day) AS days, MIN(v.day) AS d0 FROM visits v WHERE ${REAL} GROUP BY who)
       SELECT (SELECT COUNT(*) FROM w WHERE d0 >= ?1 AND d0 < ?2) AS fresh,
              (SELECT COUNT(DISTINCT ${WHO}) ${prevRv} AND ${WHO} IN (SELECT who FROM w WHERE days >= 2)) AS ret,
              (SELECT v.active_s ${prevRv} ORDER BY v.active_s LIMIT 1 OFFSET (SELECT COUNT(*) / 2 ${prevRv})) AS median`,
      prevSince,
      since,
    ),
    first<{ n: number }>("SELECT COUNT(*) AS n FROM users WHERE username IS NOT NULL AND created_at >= ? AND created_at < ?", at(prevSince), at(since)),
  ]);

  // the period before, day by day and per game, for "Compare with the period before" (1 Dec 2026, approved admin prototype)
  const [prevDays, prevGames, gameDays] = await Promise.all([
    all<{ d: string; visitors: number; players: number }>(
      `SELECT v.day AS d, COUNT(DISTINCT ${WHO}) AS visitors,
              COUNT(DISTINCT CASE WHEN EXISTS (SELECT 1 FROM rounds r WHERE r.sid = v.sid AND r.started = 1) THEN ${WHO} END) AS players
       FROM visits v WHERE ${REAL} AND v.day >= ? AND v.day < ? GROUP BY v.day ORDER BY v.day`,
      prevSince,
      since,
    ),
    all<{ game: string; started: number }>(
      `SELECT r.game, SUM(r.started) AS started FROM rounds r JOIN visits v ON v.sid = r.sid
       WHERE ${REAL} AND r.day >= ? AND r.day < ? GROUP BY r.game`,
      prevSince,
      since,
    ),
    // rounds a day per game, for the Games list's trend line
    all<{ game: string; d: string; n: number }>(
      `SELECT r.game, r.day AS d, COUNT(*) AS n FROM rounds r JOIN visits v ON v.sid = r.sid
       WHERE ${REAL} AND r.day >= ? AND r.started = 1 GROUP BY r.game, r.day`,
      since,
    ),
  ]);
  return { range, since, prevSince, today, prevDays, prevGames, gameDays, kpi, prev, perDay, funnel, games, sources, countries, devices, filtered, lengths, acts, shareTop, came, sharedVisits: sharedVisits.n ?? 0, returns: back, newBack, accounts: accounts.n ?? 0, prevNewBack, prevAccounts: prevAccounts.n ?? 0, byLang, byCountry };
}

/** The return windows on "Do they come back?": came back on a later day within this many days of their first visit. */
export const RETURN_DAYS = [1, 3, 7, 30] as const;
/** One return cell: `e` people whose window is over (the rest are still running), `b` of them came back inside it. */
export type ReturnRow = { k: string; n: number; e1: number; b1: number; e3: number; b3: number; e7: number; b7: number; e30: number; b30: number };

/**
 * "Do they come back?" (23 Nov 2026, Shoaib: weekly cohorts showed 0% for a week that had barely begun).
 * Players only (people who started a round), counted from their first visit day:
 * - a person is the account; a browser that later signed in counts as that account (its earlier visits had only the
 *   browser id, so before this they looked like a new person who never came back); else the browser id.
 * - a window counts only once it is over (`date(d0, '+N days') < today`), so a cell never shows 0% while it is still running.
 * Rows by first day (last 14 days), by the first game they played (people first seen in the last 90 days, 5+ people),
 * and everyone since the data starts.
 */
async function returns(db: D1Database, today: string, since: string) {
  const cols = RETURN_DAYS.map((n) => `SUM(date(d0, '+${n} days') < ?1) AS e${n}, SUM(date(d0, '+${n} days') < ?1 AND gap <= ${n}) AS b${n}`).join(", ");
  const x = `WITH m AS (SELECT vid, MIN(uid) AS uid FROM visits WHERE vid IS NOT NULL AND uid IS NOT NULL GROUP BY vid),
       p AS (SELECT COALESCE('u:' || v.uid, 'u:' || m.uid, 'v:' || v.vid) AS who, v.day, v.sid
             FROM visits v LEFT JOIN m ON m.vid = v.vid WHERE ${REAL} AND (v.uid IS NOT NULL OR v.vid IS NOT NULL)),
       dd AS (SELECT who, day, ROW_NUMBER() OVER (PARTITION BY who ORDER BY day) AS rn FROM (SELECT DISTINCT who, day FROM p)),
       g AS (SELECT who, MAX(CASE WHEN rn = 1 THEN day END) AS d0, MAX(CASE WHEN rn = 2 THEN day END) AS nxt FROM dd WHERE rn <= 2 GROUP BY who),
       fg AS (SELECT p.who, r.game, MIN(r.at) AS at FROM p JOIN rounds r ON r.sid = p.sid WHERE r.started = 1 GROUP BY p.who),
       x AS (SELECT g.d0, fg.game, julianday(g.nxt) - julianday(g.d0) AS gap FROM g JOIN fg ON fg.who = g.who)`;
  const all = async (sql: string, ...a: string[]) => (await db.prepare(sql).bind(today, ...a).all<ReturnRow>()).results ?? [];
  const [byDay, byGame, total] = await Promise.all([
    all(`${x} SELECT d0 AS k, COUNT(*) AS n, ${cols} FROM x WHERE d0 >= date(?1, '-13 days') GROUP BY d0 ORDER BY d0 DESC`),
    all(`${x} SELECT game AS k, COUNT(*) AS n, ${cols} FROM x WHERE d0 >= date(?1, '-90 days') GROUP BY game HAVING n >= 5 ORDER BY n DESC LIMIT 20`),
    all(`${x} SELECT 'all' AS k, COUNT(*) AS n, ${cols} FROM x`),
    // `since` is kept for a later per-period view; the windows above don't depend on the page's period
  ]).catch(() => [[], [], []] as ReturnRow[][]);
  void since;
  return { byDay, byGame, total: total[0] ?? null };
}

/* ---------------------------------------------------- one game, countries, one country (approved boards 13–16) */

const sinceOf = (range: number) => {
  const t = now();
  return { since: dayOf(t - (range - 1) * 86400), prevSince: dayOf(t - (2 * range - 1) * 86400), today: dayOf(t) };
};
const runner = (db: D1Database) => ({
  all: async <T>(sql: string, ...a: (string | number)[]) => (await db.prepare(sql).bind(...a).all<T>()).results ?? [],
  first: async <T>(sql: string, ...a: (string | number)[]) => (await db.prepare(sql).bind(...a).first<T>()) ?? ({} as T),
});
/** Rounds of real visits from `since` on (r = rounds, v = their visit). */
const RV = `FROM rounds r JOIN visits v ON v.sid = r.sid WHERE ${REAL} AND r.day >= ?`;

/** Everything about one game over the period (Admin › Games › a game). */
export async function gameInsights(db: D1Database, game: string, range: number) {
  const { since, prevSince } = sinceOf(range);
  const { all, first } = runner(db);
  const g = `${RV} AND r.game = ?`;
  const [kpi, prev, perDay, modes, wins, hours, countries, devices, locales, sources, acts, errors, top, rank, median] = await Promise.all([
    first<{ players: number; rounds: number; finished: number; opened: number; again: number; left: number; q1: number; q5: number; qlong: number; back: number; countries: number; qmenu: number; qt2: number; qt10: number; qt11: number; qtap: number }>(
      `SELECT COUNT(DISTINCT CASE WHEN r.started = 1 THEN ${WHO} END) AS players, SUM(r.started) AS rounds, SUM(r.result = 'finish') AS finished,
              SUM(r.opened) AS opened, SUM(r.again) AS again, SUM(r.opened = 1 AND r.started = 0) AS left,
              SUM(r.started = 1 AND r.result <> 'finish' AND r.active_s < 60) AS q1,
              SUM(r.started = 1 AND r.result <> 'finish' AND r.active_s >= 60 AND r.active_s < 300) AS q5,
              SUM(r.started = 1 AND r.result <> 'finish' AND r.active_s >= 300) AS qlong,
              SUM(r.result = 'quit' AND r.menu = 1) AS qmenu,
              SUM(r.result = 'quit' AND r.menu = 0 AND r.taps > 0 AND r.taps <= 2) AS qt2,
              SUM(r.result = 'quit' AND r.menu = 0 AND r.taps > 2 AND r.taps <= 10) AS qt10,
              SUM(r.result = 'quit' AND r.menu = 0 AND r.taps > 10) AS qt11,
              SUM(r.result = 'quit' AND (r.menu = 1 OR r.taps > 0)) AS qtap,
              COUNT(DISTINCT CASE WHEN r.started = 1 THEN v.country END) AS countries,
              (SELECT COUNT(*) FROM (SELECT ${WHO} AS who FROM rounds r JOIN visits v ON v.sid = r.sid WHERE ${REAL} AND r.day >= ?1 AND r.game = ?2 AND r.started = 1
                 GROUP BY who HAVING COUNT(DISTINCT r.day) >= 2)) AS back
       ${g.replace("r.day >= ?", "r.day >= ?1").replace("r.game = ?", "r.game = ?2")}`,
      since,
      game,
    ),
    first<{ players: number }>(`SELECT COUNT(DISTINCT CASE WHEN r.started = 1 THEN ${WHO} END) AS players ${RV} AND r.day < ? AND r.game = ?`, prevSince, since, game),
    all<{ d: string; opened: number; started: number }>(`SELECT r.day AS d, SUM(r.opened) AS opened, SUM(r.started) AS started ${g} GROUP BY r.day ORDER BY r.day`, since, game),
    all<{ mode: string; started: number; finished: number }>(
      `SELECT r.mode, SUM(r.started) AS started, SUM(r.result = 'finish') AS finished ${g} GROUP BY r.mode ORDER BY started DESC`,
      since,
      game,
    ),
    // wins against Hops come from the score records (games that keep wins)
    all<{ mode: string; n: number; won: number }>("SELECT mode, COUNT(*) AS n, SUM(won) AS won FROM scores WHERE game = ? AND day >= ? GROUP BY mode", game, since),
    all<{ h: number; n: number }>(`SELECT CAST(strftime('%H', r.at, 'unixepoch') AS INTEGER) AS h, SUM(r.started) AS n ${g} GROUP BY h`, since, game),
    all<{ country: string; n: number }>(
      `SELECT v.country, COUNT(DISTINCT ${WHO}) AS n ${g} AND r.started = 1 AND v.country <> 'IL' GROUP BY v.country ORDER BY n DESC LIMIT 6`,
      since,
      game,
    ),
    all<{ device: string; started: number; quit: number }>(
      `SELECT v.device, SUM(r.started) AS started, SUM(r.started = 1 AND r.result <> 'finish') AS quit ${g} GROUP BY v.device ORDER BY started DESC`,
      since,
      game,
    ),
    all<{ locale: string; n: number }>(`SELECT v.locale, COUNT(DISTINCT ${WHO}) AS n ${g} AND r.started = 1 GROUP BY v.locale ORDER BY n DESC`, since, game),
    all<{ source: string; n: number }>(`SELECT v.source, COUNT(DISTINCT ${WHO}) AS n ${g} AND r.started = 1 GROUP BY v.source ORDER BY n DESC`, since, game),
    all<{ kind: string; n: number }>(
      `SELECT a.kind, COUNT(*) AS n FROM visit_acts a JOIN visits v ON v.sid = a.sid WHERE ${REAL} AND a.day >= ? AND a.game = ? GROUP BY a.kind`,
      since,
      game,
    ),
    all<Record<string, unknown>>(
      "SELECT sig, msg, src, stack, game, page, level, devices, trail, ver, n, first_at, last_at, status FROM site_errors WHERE game = ? AND status = 'open' ORDER BY n DESC LIMIT 4",
      game,
    ).catch(() => []),
    all<{ name: string; wins: number; best: number; n: number }>(
      `SELECT u.username AS name, SUM(s.won) AS wins, MAX(s.score) AS best, COUNT(*) AS n FROM scores s JOIN users u ON u.id = s.user_id
       WHERE s.game = ? AND s.day >= ? AND u.username IS NOT NULL AND u.banned = 0 GROUP BY s.user_id ORDER BY wins DESC, best DESC LIMIT 3`,
      game,
      since,
    ),
    // where this game ranks by players among all games
    first<{ rank: number }>(
      `SELECT 1 + COUNT(*) AS rank FROM (SELECT r.game, COUNT(DISTINCT ${WHO}) AS n ${RV} AND r.started = 1 GROUP BY r.game)
       WHERE n > (SELECT COUNT(DISTINCT ${WHO}) ${RV} AND r.started = 1 AND r.game = ?)`,
      since,
      since,
      game,
    ),
    first<{ s: number }>(
      `SELECT r.active_s AS s ${g} AND r.started = 1 ORDER BY r.active_s LIMIT 1 OFFSET (SELECT COUNT(*) / 2 ${g} AND r.started = 1)`,
      since,
      game,
      since,
      game,
    ),
  ]);
  return { game, range, since, kpi, prev: prev.players ?? 0, perDay, modes, wins, hours, countries, devices, locales, sources, acts, errors, top, rank: rank.rank ?? 0, median: median.s ?? 0 };
}

/** Every country over the period (Admin › Players and returns › Countries). */
export async function countryList(db: D1Database, range: number) {
  const { since } = sinceOf(range);
  const { all } = runner(db);
  const [rows, games, langs, medians, total] = await Promise.all([
    all<{ country: string; visitors: number; players: number; fresh: number; back: number }>(
      `WITH p AS (SELECT ${WHO} AS who, v.country, v.sid FROM visits v WHERE ${REAL} AND v.day >= ?1),
            f AS (SELECT ${WHO} AS who, MIN(v.day) AS d0, COUNT(DISTINCT v.day) AS days FROM visits v WHERE ${REAL} GROUP BY who)
       SELECT p.country, COUNT(DISTINCT p.who) AS visitors,
              COUNT(DISTINCT CASE WHEN EXISTS (SELECT 1 FROM rounds r WHERE r.sid = p.sid AND r.started = 1) THEN p.who END) AS players,
              COUNT(DISTINCT CASE WHEN f.d0 >= ?1 THEN p.who END) AS fresh,
              COUNT(DISTINCT CASE WHEN f.days >= 2 THEN p.who END) AS back
       FROM p JOIN f ON f.who = p.who WHERE p.country <> 'IL' GROUP BY p.country ORDER BY visitors DESC LIMIT 250`,
      since,
    ),
    all<{ country: string; game: string; n: number }>(`SELECT v.country, r.game, SUM(r.started) AS n ${RV} GROUP BY v.country, r.game`, since),
    all<{ country: string; locale: string; n: number }>(`SELECT v.country, v.locale, COUNT(*) AS n FROM visits v WHERE ${REAL} AND v.day >= ? GROUP BY v.country, v.locale`, since),
    // the middle visit's active time per country, in one pass
    all<{ country: string; s: number }>(
      `SELECT country, active_s AS s FROM (SELECT v.country, v.active_s, ROW_NUMBER() OVER (PARTITION BY v.country ORDER BY v.active_s) AS i,
              COUNT(*) OVER (PARTITION BY v.country) AS c FROM visits v WHERE ${REAL} AND v.day >= ?) WHERE i = (c + 1) / 2`,
      since,
    ),
    // everyone once (a person seen in two countries counts once), for each country's share
    all<{ n: number }>(`SELECT COUNT(DISTINCT ${WHO}) AS n FROM visits v WHERE ${REAL} AND v.day >= ?`, since),
  ]);
  const mid = new Map(medians.map((m) => [m.country, m.s]));
  const topOf = <T extends { country: string; n: number }>(list: T[], key: (x: T) => string) => {
    const out = new Map<string, { k: string; n: number; total: number }>();
    for (const x of list) {
      const o = out.get(x.country) ?? { k: "", n: 0, total: 0 };
      o.total += x.n;
      if (x.n > o.n) (o.k = key(x)), (o.n = x.n);
      out.set(x.country, o);
    }
    return out;
  };
  const tg = topOf(games, (x) => x.game);
  const tl = topOf(langs, (x) => x.locale);
  return {
    range,
    total: total[0]?.n ?? 0,
    rows: rows.map((r) => ({
      ...r,
      active: mid.get(r.country) ?? 0,
      rounds: tg.get(r.country)?.total ?? 0,
      topGame: tg.get(r.country)?.k ?? "",
      lang: tl.get(r.country)?.k ?? "",
      langShare: tl.get(r.country)?.total ? Math.round(((tl.get(r.country)?.n ?? 0) / (tl.get(r.country)?.total ?? 1)) * 100) : 0,
    })),
  };
}

/** Everything about one country over the period (Admin › Players and returns › Countries › a country). */
export async function countryInsights(db: D1Database, cc: string, range: number) {
  const { since, prevSince } = sinceOf(range);
  const { all, first } = runner(db);
  const cv = `FROM visits v WHERE ${REAL} AND v.day >= ? AND v.country = ?`;
  const [kpi, site, prev, perDay, games, devices, locales, sources, acts, hours, median, accounts] = await Promise.all([
    first<{ visitors: number; players: number; fresh: number; back: number }>(
      `WITH f AS (SELECT ${WHO} AS who, MIN(v.day) AS d0, COUNT(DISTINCT v.day) AS days FROM visits v WHERE ${REAL} GROUP BY who)
       SELECT COUNT(DISTINCT ${WHO}) AS visitors,
              COUNT(DISTINCT CASE WHEN EXISTS (SELECT 1 FROM rounds r WHERE r.sid = v.sid AND r.started = 1) THEN ${WHO} END) AS players,
              COUNT(DISTINCT CASE WHEN f.d0 >= ?1 THEN ${WHO} END) AS fresh,
              COUNT(DISTINCT CASE WHEN f.days >= 2 THEN ${WHO} END) AS back
       FROM visits v JOIN f ON f.who = ${WHO} WHERE ${REAL} AND v.day >= ?1 AND v.country = ?2`,
      since,
      cc,
    ),
    // the whole site's return rate, to compare with
    first<{ visitors: number; back: number }>(
      `WITH f AS (SELECT ${WHO} AS who, COUNT(DISTINCT v.day) AS days FROM visits v WHERE ${REAL} GROUP BY who)
       SELECT COUNT(DISTINCT ${WHO}) AS visitors, COUNT(DISTINCT CASE WHEN f.days >= 2 THEN ${WHO} END) AS back
       FROM visits v JOIN f ON f.who = ${WHO} WHERE ${REAL} AND v.day >= ?`,
      since,
    ),
    first<{ visitors: number }>(`SELECT COUNT(DISTINCT ${WHO}) AS visitors FROM visits v WHERE ${REAL} AND v.day >= ? AND v.day < ? AND v.country = ?`, prevSince, since, cc),
    all<{ d: string; visitors: number }>(`SELECT v.day AS d, COUNT(DISTINCT ${WHO}) AS visitors ${cv} GROUP BY v.day ORDER BY v.day`, since, cc),
    all<{ game: string; n: number }>(`SELECT r.game, SUM(r.started) AS n ${RV} AND v.country = ? AND r.started = 1 GROUP BY r.game ORDER BY n DESC`, since, cc),
    all<{ device: string; n: number }>(`SELECT v.device, COUNT(DISTINCT ${WHO}) AS n ${cv} GROUP BY v.device ORDER BY n DESC`, since, cc),
    all<{ locale: string; n: number }>(`SELECT v.locale, COUNT(DISTINCT ${WHO}) AS n ${cv} GROUP BY v.locale ORDER BY n DESC`, since, cc),
    all<{ source: string; n: number }>(`SELECT v.source, COUNT(DISTINCT ${WHO}) AS n ${cv} GROUP BY v.source ORDER BY n DESC`, since, cc),
    all<{ kind: string; n: number }>(
      `SELECT a.kind, COUNT(*) AS n FROM visit_acts a JOIN visits v ON v.sid = a.sid WHERE ${REAL} AND a.day >= ? AND v.country = ? GROUP BY a.kind`,
      since,
      cc,
    ),
    all<{ h: number; n: number }>(
      `SELECT CAST(strftime('%H', r.at, 'unixepoch') AS INTEGER) AS h, SUM(r.started) AS n ${RV} AND v.country = ? GROUP BY h`,
      since,
      cc,
    ),
    first<{ s: number }>(`SELECT v.active_s AS s ${cv} ORDER BY v.active_s LIMIT 1 OFFSET (SELECT COUNT(*) / 2 ${cv})`, since, cc, since, cc),
    first<{ n: number }>(
      "SELECT COUNT(*) AS n FROM users WHERE username IS NOT NULL AND country = ? AND created_at >= ?",
      cc,
      Math.floor(Date.parse(`${since}T00:00:00Z`) / 1000),
    ),
  ]);
  const online = await first<{ n: number }>(`SELECT SUM(r.started) AS n ${RV} AND v.country = ? AND r.mode = 'online'`, since, cc);
  return { cc, range, since, kpi, site, prev: prev.visitors ?? 0, perDay, games, devices, locales, sources, acts, hours, median: median.s ?? 0, accounts: accounts.n ?? 0, online: online.n ?? 0, people: await people(db, "", 0, cc) };
}

/** Recent people (accounts and anonymous browsers), newest first; `q` finds accounts by name. */
export async function people(db: D1Database, q: string, page: number, country = "", accountsOnly = false) {
  const args: (string | number)[] = [];
  let where = REAL;
  if (accountsOnly) where += " AND v.uid IN (SELECT id FROM users WHERE username IS NOT NULL)";
  if (/^[A-Z]{2}$/.test(country)) {
    where += " AND v.country = ?";
    args.push(country);
  }
  if (q) {
    where += " AND v.uid IN (SELECT id FROM users WHERE username LIKE ? OR name LIKE ?)";
    args.push(`%${q}%`, `%${q}%`);
  }
  const rows = await db
    .prepare(
      `SELECT ${WHO} AS who, MAX(v.last_at) AS last_at, MIN(v.started_at) AS first_at, COUNT(*) AS visits, COUNT(DISTINCT v.day) AS days,
              SUM(v.active_s) AS active, MAX(v.country) AS country, MAX(v.device) AS device, MAX(v.uid) AS uid
       FROM visits v WHERE ${where} GROUP BY who ORDER BY last_at DESC LIMIT 50 OFFSET ?`,
    )
    .bind(...args, page * 50)
    .all<{ who: string; last_at: number; first_at: number; visits: number; days: number; active: number; country: string; device: string; uid: string | null }>();
  const page50 = rows.results ?? [];
  // Rounds for just these 50 people, in one indexed query. (It used to be worked out inside the list query for every
  // person on the site, by scanning all visits per person: millions of rows read each time the Players list opened.)
  const ids = { u: [] as string[], v: [] as string[], s: [] as string[] };
  for (const r of page50) {
    const k = r.who.slice(0, 1) as "u" | "v" | "s";
    if (ids[k]) ids[k].push(r.who.slice(2));
  }
  const ors: string[] = [];
  const orArgs: string[] = [];
  const inList = (col: string, list: string[], extra: string) => {
    if (!list.length) return;
    ors.push(`(${extra}v.${col} IN (${list.map(() => "?").join(",")}))`);
    orArgs.push(...list);
  };
  inList("uid", ids.u, "");
  inList("vid", ids.v, "v.uid IS NULL AND ");
  inList("sid", ids.s, "v.uid IS NULL AND v.vid IS NULL AND ");
  // rounds per person and game (for the count and their two favourite games), and the source of each person's first visit
  const [counts, firsts] = ors.length
    ? await Promise.all([
        db
          .prepare(`SELECT ${WHO} AS who, r.game, COUNT(*) AS n FROM visits v JOIN rounds r ON r.sid = v.sid AND r.started = 1 WHERE ${ors.join(" OR ")} GROUP BY who, r.game`)
          .bind(...orArgs)
          .all<{ who: string; game: string; n: number }>()
          .then((x) => x.results ?? []),
        db
          .prepare(
            `SELECT who, source FROM (SELECT ${WHO} AS who, v.source, ROW_NUMBER() OVER (PARTITION BY ${WHO} ORDER BY v.started_at) AS k
             FROM visits v WHERE ${ors.join(" OR ")}) WHERE k = 1`,
          )
          .bind(...orArgs)
          .all<{ who: string; source: string }>()
          .then((x) => x.results ?? []),
      ])
    : [[], []];
  const roundsOf = new Map<string, number>();
  const favs = new Map<string, { game: string; n: number }[]>();
  for (const c of counts) {
    roundsOf.set(c.who, (roundsOf.get(c.who) ?? 0) + c.n);
    favs.set(c.who, [...(favs.get(c.who) ?? []), { game: c.game, n: c.n }]);
  }
  const sourceOf = new Map(firsts.map((f) => [f.who, f.source]));
  const list = page50.map((r) => ({
    ...r,
    rounds: roundsOf.get(r.who) ?? 0,
    fav: (favs.get(r.who) ?? []).sort((a, b) => b.n - a.n).slice(0, 2).map((x) => x.game),
    source: sourceOf.get(r.who) ?? "",
  }));
  const uids = list.map((r) => r.uid).filter((x): x is string => !!x);
  const names = uids.length
    ? ((await db.prepare(`SELECT id, name, username FROM users WHERE id IN (${uids.map(() => "?").join(",")})`).bind(...uids).all<{ id: string; name: string; username: string | null }>()).results ?? [])
    : [];
  const byId = new Map(names.map((n) => [n.id, n]));
  return list.map((r) => ({ ...r, name: r.uid ? (byId.get(r.uid)?.username ?? byId.get(r.uid)?.name ?? null) : null, account: !!(r.uid && byId.get(r.uid)?.username) }));
}

/** Everything about one person ("u:<account id>", "v:<browser id>" or "s:<visit id>"). */
export async function person(db: D1Database, who: string) {
  const m = /^([uvs]):([0-9a-f-]{16,36})$/.exec(who);
  if (!m) return null;
  const col = m[1] === "u" ? "uid" : m[1] === "v" ? "vid" : "sid";
  const visits = (
    await db
      .prepare(
        `SELECT sid, vid, uid, day, started_at, last_at, active_s, views, country, device, os, locale, source, landing, human, dc FROM visits WHERE ${col} = ? ORDER BY started_at DESC LIMIT 200`,
      )
      .bind(m[2])
      .all<{ sid: string; day: string; started_at: number; last_at: number; active_s: number; views: number; country: string; device: string; os: string; locale: string; source: string; landing: string; uid: string | null }>()
  ).results ?? [];
  if (!visits.length) return { who, visits: [], rounds: [], acts: [], others: [], user: null };
  // rounds and acts of the latest 100 visits: D1 takes at most 100 bound values a query
  const sids = visits.slice(0, 100).map((v) => v.sid);
  const marks = sids.map(() => "?").join(",");
  const [rounds, acts] = await Promise.all([
    db.prepare(`SELECT sid, seq, day, game, mode, opened, started, result, again, active_s, at FROM rounds WHERE sid IN (${marks}) ORDER BY at DESC LIMIT 500`).bind(...sids).all(),
    db
      .prepare(`SELECT sid, at, kind, game, code, info FROM visit_acts WHERE sid IN (${marks}) ORDER BY at DESC, rowid DESC LIMIT 400`)
      .bind(...sids)
      .all<{ sid: string; at: number; kind: string; game: string; code: string; info: string }>(),
  ]);
  const uid = visits.find((v) => v.uid)?.uid ?? null;
  const user = uid
    ? await db.prepare("SELECT id, name, username, level, country, created_at, seen_at FROM users WHERE id = ?").bind(uid).first()
    : null;
  // everyone else at the same tables (who made it, opened its link, sat down or couldn't get in)
  const codes = [...new Set((acts.results ?? []).map((a) => a.code).filter(Boolean))].slice(0, 80);
  const others = codes.length ? await atTables(db, codes, new Set(sids)) : [];
  return { who, visits, rounds: rounds.results ?? [], acts: acts.results ?? [], others, user };
}

type TableAct = { who: string; name: string | null; account: boolean; sid: string; at: number; kind: string; game: string; code: string; info: string };

/** Acts at these tables by anyone, with who they were and their name (accounts and guest accounts). `skip` = visits to leave out. */
async function atTables(db: D1Database, codes: string[], skip: Set<string>): Promise<TableAct[]> {
  const rows =
    (
      await db
        .prepare(
          `SELECT ${WHO} AS who, v.uid, a.sid, a.at, a.kind, a.game, a.code, a.info FROM visit_acts a JOIN visits v ON v.sid = a.sid
           WHERE a.code IN (${codes.map(() => "?").join(",")}) AND a.code <> '' AND v.staff = 0 ORDER BY a.at, a.rowid LIMIT 2000`,
        )
        .bind(...codes)
        .all<{ who: string; uid: string | null; sid: string; at: number; kind: string; game: string; code: string; info: string }>()
    ).results ?? [];
  const keep = rows.filter((r) => !skip.has(r.sid));
  const names = await namesOf(db, keep.map((r) => r.uid));
  return keep.map(({ uid, ...r }) => ({ ...r, name: uid ? (names.get(uid)?.name ?? null) : null, account: !!(uid && names.get(uid)?.account) }));
}

/** Names of these accounts (username for real accounts, the guest name otherwise). */
async function namesOf(db: D1Database, uids: (string | null)[]) {
  const ids = [...new Set(uids.filter((x): x is string => !!x))];
  const out = new Map<string, { name: string; account: boolean }>();
  for (let i = 0; i < ids.length; i += 90) {
    const part = ids.slice(i, i + 90);
    const rs =
      (await db.prepare(`SELECT id, name, username FROM users WHERE id IN (${part.map(() => "?").join(",")})`).bind(...part).all<{ id: string; name: string; username: string | null }>())
        .results ?? [];
    for (const r of rs) out.set(r.id, { name: r.username ?? r.name, account: !!r.username });
  }
  return out;
}

/** Why a join failed on our side (a bug or an outage); every other reason is theirs (full, started, closed, own account). */
export const OUR_FAIL = new Set(["unavailable", "socket"]);

/**
 * Invites per game (Admin › Players and returns): tables made for friends and what happened to each, from the codes the pages
 * send since 25 Nov 2026. A table counts as opened when someone else opened its link or typed its code, sat down when they got
 * a seat, played when they started a round of that game afterwards in the same visit.
 */
export async function invitesByGame(db: D1Database, range: number) {
  const { since } = sinceOf(range);
  // Each step reports its own failure instead of failing the whole card (27 Nov 2026: the card said only "Could not load"
  // four releases in a row and nobody could see why). `problems` names the step and D1's own words.
  const problems: string[] = [];
  const step = async <T,>(name: string, fallback: T, fn: () => Promise<T>): Promise<T> => {
    try {
      return await fn();
    } catch (e) {
      problems.push(`${name}: ${String((e as Error)?.message ?? e).slice(0, 240)}`);
      return fallback;
    }
  };
  const made = await step("invites", [] as { game: string; code: string; who: string }[], async () =>
    (
      await db
        .prepare(
          `SELECT a.game, a.code, ${WHO} AS who FROM visit_acts a JOIN visits v ON v.sid = a.sid
           WHERE ${REAL} AND a.day >= ? AND a.kind = 'invite' AND a.code <> '' GROUP BY a.code`,
        )
        .bind(since)
        .all<{ game: string; code: string; who: string }>()
    ).results ?? []);
  type Row = { game: string; invites: number; opened: number; sat: number; played: number; ours: number; fails: Record<string, number>; never: number };
  const games = new Map<string, Row>();
  if (!made.length) return { range, games: [] as Row[], problems };
  const byCode = new Map(made.map((m) => [m.code, m]));
  const rows: { code: string; who: string; sid: string; at: number; kind: string; info: string; game: string }[] = [];
  const codes = made.map((m) => m.code);
  for (let i = 0; i < codes.length; i += 90) {
    const part = codes.slice(i, i + 90);
    await step("who came", 0, async () => rows.push(
      ...((
        await db
          .prepare(
            `SELECT a.code, ${WHO} AS who, a.sid, a.at, a.kind, a.info, a.game FROM visit_acts a JOIN visits v ON v.sid = a.sid
             WHERE a.code IN (${part.map(() => "?").join(",")}) AND a.code <> '' AND a.kind IN ('open', 'join', 'jfail') AND v.staff = 0`,
          )
          .bind(...part)
          .all<{ code: string; who: string; sid: string; at: number; kind: string; info: string; game: string }>()
      ).results ?? [])),
    );
  }
  // played: a round of that game started in the same visit after sitting down
  const sat = rows.filter((r) => r.kind === "join");
  const played = new Set<string>();
  // Rounds started in those visits, matched here. (A UNION ALL of one SELECT per seat was used until 27 Nov 2026: D1 refuses
  // compound SELECTs past a few terms, "too many terms in compound SELECT", and the whole card failed with it.)
  const sids = [...new Set(sat.map((r) => r.sid))];
  const starts = new Map<string, { game: string; at: number }[]>();
  for (let i = 0; i < sids.length; i += 90) {
    const part = sids.slice(i, i + 90);
    const rs = await step("who played", [] as { sid: string; game: string; at: number }[], async () =>
      (
        await db
          .prepare(`SELECT sid, game, at FROM rounds WHERE sid IN (${part.map(() => "?").join(",")}) AND started = 1`)
          .bind(...part)
          .all<{ sid: string; game: string; at: number }>()
      ).results ?? []);
    for (const r of rs) starts.set(r.sid, [...(starts.get(r.sid) ?? []), { game: r.game, at: r.at }]);
  }
  for (const j of sat) if ((starts.get(j.sid) ?? []).some((r) => r.game === j.game && r.at >= j.at - 60)) played.add(j.code);
  const per = new Map<string, { opened: boolean; sat: boolean; fail: string | null }>();
  for (const r of rows) {
    const m = byCode.get(r.code);
    if (!m || r.who === m.who) continue; // the host's own other tab or device doesn't count
    const p = per.get(r.code) ?? { opened: false, sat: false, fail: null };
    if (r.kind === "open") p.opened = true;
    if (r.kind === "join") p.sat = p.opened = true;
    if (r.kind === "jfail") p.fail = r.info || "error";
    per.set(r.code, p);
  }
  for (const m of made) {
    const g = games.get(m.game) ?? { game: m.game, invites: 0, opened: 0, sat: 0, played: 0, ours: 0, fails: {}, never: 0 };
    const p = per.get(m.code);
    g.invites++;
    if (!p?.opened) g.never++;
    if (p?.opened) g.opened++;
    if (p?.sat) g.sat++;
    if (p?.sat && played.has(m.code)) g.played++;
    if (p && !p.sat && p.fail) {
      g.fails[p.fail] = (g.fails[p.fail] ?? 0) + 1;
      if (OUR_FAIL.has(p.fail)) g.ours++;
    }
    games.set(m.game, g);
  }
  return { range, games: [...games.values()].sort((a, b) => b.ours - a.ours || b.invites - a.invites), problems };
}

/**
 * Who played with who (Admin › Players › Groups): people joined by the tables they shared since 25 Nov 2026. "invited" =
 * the second person got in through the first one's table (link or code), "quick" = met in a quick match or a public room,
 * "failed" / "opened" = the link reached them but they didn't sit down. Invites nobody else came to are `lonely`.
 */
export async function groups(db: D1Database, range: number) {
  const { since } = sinceOf(range);
  const rows =
    (
      await db
        .prepare(
          `SELECT ${WHO} AS who, v.uid, a.at, a.kind, a.game, a.code, a.info FROM visit_acts a JOIN visits v ON v.sid = a.sid
           WHERE ${REAL} AND a.day >= ? AND a.code <> '' AND a.kind IN ('invite', 'quick', 'join', 'jfail', 'open') ORDER BY a.at LIMIT 20000`,
        )
        .bind(since)
        .all<{ who: string; uid: string | null; at: number; kind: string; game: string; code: string; info: string }>()
    ).results ?? [];
  const names = await namesOf(db, rows.map((r) => r.uid));
  const nameOf = new Map<string, { name: string | null; account: boolean }>();
  for (const r of rows) if (!nameOf.has(r.who)) nameOf.set(r.who, { name: r.uid ? (names.get(r.uid)?.name ?? null) : null, account: !!(r.uid && names.get(r.uid)?.account) });
  type Table = { code: string; game: string; host: string | null; quick: Set<string>; sat: Set<string>; failed: Set<string>; opened: Set<string>; at: number; last: number };
  const tables = new Map<string, Table>();
  for (const r of rows) {
    const tb = tables.get(r.code) ?? { code: r.code, game: r.game, host: null, quick: new Set(), sat: new Set(), failed: new Set(), opened: new Set(), at: r.at, last: r.at };
    tb.last = Math.max(tb.last, r.at);
    if (r.kind === "invite") tb.host = r.who;
    else if (r.kind === "quick") tb.quick.add(r.who);
    else if (r.kind === "join") tb.sat.add(r.who);
    else if (r.kind === "open") tb.opened.add(r.who);
    else if (r.kind === "jfail") tb.failed.add(r.who);
    tables.set(r.code, tb);
  }
  type Link = { from: string; to: string; game: string; code: string; at: number; kind: "invited" | "quick" | "failed" | "opened" };
  const links: Link[] = [];
  for (const tb of tables.values()) {
    if (tb.host) {
      const host = tb.host;
      for (const p of tb.sat) if (p !== host) links.push({ from: host, to: p, game: tb.game, code: tb.code, at: tb.at, kind: "invited" });
      for (const p of tb.failed) if (p !== host && !tb.sat.has(p)) links.push({ from: host, to: p, game: tb.game, code: tb.code, at: tb.at, kind: "failed" });
      for (const p of tb.opened) if (p !== host && !tb.sat.has(p) && !tb.failed.has(p)) links.push({ from: host, to: p, game: tb.game, code: tb.code, at: tb.at, kind: "opened" });
    } else {
      const q = [...new Set([...tb.quick, ...tb.sat])];
      for (let i = 1; i < q.length; i++) links.push({ from: q[0], to: q[i], game: tb.game, code: tb.code, at: tb.at, kind: "quick" });
    }
  }
  // people linked by any of those tables form one group (union-find)
  const parent = new Map<string, string>();
  const find = (x: string): string => {
    let r = x;
    while (parent.has(r) && parent.get(r) !== r) r = parent.get(r) as string;
    parent.set(x, r);
    return r;
  };
  for (const l of links) {
    const a = find(l.from);
    const b = find(l.to);
    if (a !== b) parent.set(b, a);
  }
  const byRoot = new Map<string, { members: Set<string>; links: Link[]; games: Map<string, number>; tables: Set<string>; last: number }>();
  for (const l of links) {
    const r = find(l.from);
    const g = byRoot.get(r) ?? { members: new Set<string>(), links: [], games: new Map<string, number>(), tables: new Set<string>(), last: 0 };
    g.members.add(l.from).add(l.to);
    g.links.push(l);
    g.games.set(l.game, (g.games.get(l.game) ?? 0) + 1);
    g.tables.add(l.code);
    g.last = Math.max(g.last, tables.get(l.code)?.last ?? l.at);
    byRoot.set(r, g);
  }
  const person = (w: string) => ({ who: w, ...(nameOf.get(w) ?? { name: null, account: false }) });
  const list = [...byRoot.values()]
    .sort((a, b) => b.last - a.last)
    .slice(0, 200)
    .map((g) => ({
      members: [...g.members].map(person),
      links: g.links.map((l) => ({ ...l, from: person(l.from), to: person(l.to) })),
      games: [...g.games.entries()].sort((a, b) => b[1] - a[1]).map(([game]) => game),
      tables: g.tables.size,
      last: g.last,
    }));
  const linked = new Set(links.map((l) => l.code));
  const lonely = [...tables.values()]
    .filter((tb) => tb.host && !linked.has(tb.code))
    .sort((a, b) => b.last - a.last)
    .slice(0, 200)
    .map((tb) => ({ host: person(tb.host as string), game: tb.game, code: tb.code, at: tb.at }));
  return { range, groups: list, lonely };
}

/** Every source over the period (Admin › Overview › All sources): people, players, returns, time and the pages they landed on. */
export async function sourceList(db: D1Database, range: number) {
  const { since, prevSince } = sinceOf(range);
  const { all } = runner(db);
  const [rows, played, prev, landings, total] = await Promise.all([
    all<{ source: string; visitors: number; visits: number; back: number; active: number }>(
      `WITH p AS (SELECT ${WHO} AS who, v.source, v.active_s FROM visits v WHERE ${REAL} AND v.day >= ?1),
            f AS (SELECT ${WHO} AS who, COUNT(DISTINCT v.day) AS days FROM visits v WHERE ${REAL} GROUP BY who)
       SELECT p.source, COUNT(DISTINCT p.who) AS visitors, COUNT(*) AS visits,
              COUNT(DISTINCT CASE WHEN f.days >= 2 THEN p.who END) AS back, CAST(AVG(p.active_s) AS INTEGER) AS active
       FROM p JOIN f ON f.who = p.who GROUP BY p.source ORDER BY visitors DESC LIMIT 300`,
      since,
    ),
    all<{ source: string; n: number; rounds: number }>(`SELECT v.source, COUNT(DISTINCT ${WHO}) AS n, SUM(r.started) AS rounds ${RV} AND r.started = 1 GROUP BY v.source`, since),
    all<{ source: string; n: number }>(`SELECT v.source, COUNT(DISTINCT ${WHO}) AS n FROM visits v WHERE ${REAL} AND v.day >= ? AND v.day < ? GROUP BY v.source`, prevSince, since),
    all<{ source: string; landing: string; n: number }>(
      `SELECT v.source, v.landing, COUNT(*) AS n FROM visits v WHERE ${REAL} AND v.day >= ? AND v.landing <> '' GROUP BY v.source, v.landing ORDER BY n DESC LIMIT 2000`,
      since,
    ),
    all<{ n: number }>(`SELECT COUNT(DISTINCT ${WHO}) AS n FROM visits v WHERE ${REAL} AND v.day >= ?`, since),
  ]);
  const pl = new Map(played.map((x) => [x.source, x]));
  const pv = new Map(prev.map((x) => [x.source, x.n]));
  const lands = new Map<string, { path: string; n: number }[]>();
  for (const l of landings) {
    const list = lands.get(l.source) ?? [];
    if (list.length < 8) list.push({ path: l.landing, n: l.n });
    lands.set(l.source, list);
  }
  return {
    range,
    total: total[0]?.n ?? 0,
    rows: rows.map((r) => ({ ...r, players: pl.get(r.source)?.n ?? 0, rounds: pl.get(r.source)?.rounds ?? 0, prev: pv.get(r.source) ?? 0, landings: lands.get(r.source) ?? [] })),
  };
}



/* ------------------------------------------------------------------ Admin › Pages */

/** A page view the visitor left from at once: no page after it, no game started after it, under 10 active seconds. */
const LEFT = `NOT EXISTS (SELECT 1 FROM page_views q WHERE q.sid = p.sid AND q.n > p.n)
  AND NOT EXISTS (SELECT 1 FROM rounds r WHERE r.sid = p.sid AND r.started = 1 AND r.at >= p.at) AND p.active_s < 10`;
/** Went on to start a game in the same visit (on this page or a later one). */
const PLAYED = `EXISTS (SELECT 1 FROM rounds r WHERE r.sid = p.sid AND r.started = 1 AND r.at >= p.at)`;
const PV = `FROM page_views p JOIN visits v ON v.sid = p.sid WHERE ${REAL}`;

/** Every page opened in the period: views, people, arrivals, time, left at once, then played. */
export async function pagesList(db: D1Database, range: number) {
  const { since, prevSince } = sinceOf(range);
  const { all } = runner(db);
  const totals = (where: string) =>
    `SELECT COUNT(*) AS views, COUNT(DISTINCT ${WHO}) AS people, SUM(p.kind = 'g') AS guides,
            COUNT(DISTINCT CASE WHEN p.kind = 'g' THEN p.path END) AS guidePages, SUM(p.kind = 'g' AND ${PLAYED}) AS guidePlayed
     ${PV} AND ${where}`;
  const [rows, now, prev] = await Promise.all([
    all<{ path: string; kind: string; ref: string; locale: string; views: number; people: number; land: number; act: number; left: number; played: number }>(
      `SELECT p.path, MAX(p.kind) AS kind, MAX(p.ref) AS ref, MAX(p.locale) AS locale, COUNT(*) AS views, COUNT(DISTINCT ${WHO}) AS people,
              SUM(p.n = 1) AS land, CAST(AVG(p.active_s) AS INTEGER) AS act, SUM(${LEFT}) AS left, SUM(${PLAYED}) AS played
       ${PV} AND p.day >= ? GROUP BY p.path ORDER BY views DESC LIMIT 5000`,
      since,
    ),
    all<{ views: number; people: number; guides: number; guidePages: number; guidePlayed: number }>(totals("p.day >= ?"), since),
    all<{ views: number; people: number; guides: number; guidePages: number; guidePlayed: number }>(totals("p.day >= ? AND p.day < ?"), prevSince, since),
  ]);
  return { range, since, rows, now: now[0] ?? null, prev: prev[0] ?? null };
}

/** One page: views a day, where its readers came from, what they did next, and the same page in other languages. */
export async function pageDetail(db: D1Database, path: string, range: number, game: string) {
  const { since } = sinceOf(range);
  const { all } = runner(db);
  const [days, from, next, info] = await Promise.all([
    all<{ d: string; n: number }>(`SELECT p.day AS d, COUNT(*) AS n ${PV} AND p.day >= ? AND p.path = ? GROUP BY p.day ORDER BY p.day`, since, path),
    // a page reached from another GameLake page came from inside; the page a visit arrived on keeps the visit's source
    all<{ source: string; n: number }>(
      `SELECT CASE WHEN p.n = 1 THEN v.source ELSE '@inside' END AS source, COUNT(*) AS n ${PV} AND p.day >= ? AND p.path = ? GROUP BY 1 ORDER BY n DESC LIMIT 200`,
      since,
      path,
    ),
    all<{ views: number; act: number; played: number; game: number; other: number; guide: number; page: number }>(
      `SELECT COUNT(*) AS views, CAST(AVG(p.active_s) AS INTEGER) AS act, SUM(${PLAYED}) AS played,
              SUM(EXISTS (SELECT 1 FROM rounds r WHERE r.sid = p.sid AND r.started = 1 AND r.at >= p.at AND r.game = ?)) AS game,
              SUM(${PLAYED} AND NOT EXISTS (SELECT 1 FROM rounds r WHERE r.sid = p.sid AND r.started = 1 AND r.at >= p.at AND r.game = ?)) AS other,
              SUM(NOT ${PLAYED} AND EXISTS (SELECT 1 FROM page_views q WHERE q.sid = p.sid AND q.n > p.n AND q.kind = 'g')) AS guide,
              SUM(NOT ${PLAYED} AND NOT EXISTS (SELECT 1 FROM page_views q WHERE q.sid = p.sid AND q.n > p.n AND q.kind = 'g')
                  AND EXISTS (SELECT 1 FROM page_views q WHERE q.sid = p.sid AND q.n > p.n)) AS page
       ${PV} AND p.day >= ? AND p.path = ?`,
      game,
      game,
      since,
      path,
    ),
    all<{ kind: string; ref: string }>(`SELECT p.kind, p.ref FROM page_views p WHERE p.day >= ? AND p.path = ? LIMIT 1`, since, path),
  ]);
  const kind = info[0]?.kind ?? "";
  const ref = info[0]?.ref ?? "";
  const langs = ref
    ? await all<{ locale: string; path: string; n: number }>(
        `SELECT p.locale, MAX(p.path) AS path, COUNT(*) AS n FROM page_views p JOIN visits v ON v.sid = p.sid
         WHERE ${REAL} AND p.ref = ? AND p.ref <> '' AND p.day >= ? AND p.kind = ? AND p.path <> ? GROUP BY p.locale ORDER BY n DESC`,
        ref,
        since,
        kind,
        path,
      )
    : [];
  return { range, path, days, from, next: next[0] ?? null, langs };
}

/** Kinds of table in Admin › Online tables: a friend's invite, a quick match (or a public io room), a posted open challenge. */
type TableKind = "invite" | "quick" | "challenge";
type TableStep = { at: number; who: string; name: string | null; account: boolean; kind: string; info: string };
type TableOutcome = "good" | "ours" | "theirs" | "none";

/**
 * Every online table set up in the period (Admin › Online tables, 1 Dec 2026, from the approved admin prototype): what kind it
 * was, who made it, everyone's steps at it, the rounds played there and how it ended. From the acts the pages send with a table
 * code (since 25 Nov 2026) and the rounds of the visits at it. A posted challenge is an invite whose act says "post" (from
 * 1 Dec 2026; older ones read as invites). Fillers and leaving mid-round aren't recorded, so they aren't counted.
 */
export async function tablesInsights(db: D1Database, range: number) {
  const { since } = sinceOf(range);
  const problems: string[] = [];
  const step = async <T,>(name: string, fallback: T, fn: () => Promise<T>): Promise<T> => {
    try {
      return await fn();
    } catch (e) {
      problems.push(`${name}: ${String((e as Error)?.message ?? e).slice(0, 240)}`);
      return fallback;
    }
  };
  type Row = { who: string; uid: string | null; sid: string; at: number; kind: string; game: string; code: string; info: string };
  // tables set up in the period, then every act at them (a friend may open a link after the period's first day)
  const made = await step("tables", [] as { code: string }[], async () =>
    (
      await db
        .prepare(
          `SELECT a.code FROM visit_acts a JOIN visits v ON v.sid = a.sid
           WHERE ${REAL} AND a.day >= ? AND a.kind IN ('invite', 'quick') AND a.code <> '' GROUP BY a.code ORDER BY MIN(a.at) DESC LIMIT 4000`,
        )
        .bind(since)
        .all<{ code: string }>()
    ).results ?? []);
  const codes = made.map((m) => m.code);
  const rows: Row[] = [];
  for (let i = 0; i < codes.length; i += 90) {
    const part = codes.slice(i, i + 90);
    await step("steps", 0, async () =>
      rows.push(
        ...((
          await db
            .prepare(
              `SELECT ${WHO} AS who, v.uid, a.sid, a.at, a.kind, a.game, a.code, a.info FROM visit_acts a JOIN visits v ON v.sid = a.sid
               WHERE a.code IN (${part.map(() => "?").join(",")}) AND a.code <> '' AND ${REAL}`,
            )
            .bind(...part)
            .all<Row>()
        ).results ?? []),
      ),
    );
  }
  rows.sort((a, b) => a.at - b.at);
  // the rounds of every visit at those tables, in one round trip
  const sids = [...new Set(rows.map((r) => r.sid))];
  const rounds = new Map<string, { game: string; at: number; result: string; again: number }[]>();
  const stmts = [] as D1PreparedStatement[];
  for (let i = 0; i < sids.length; i += 90) {
    const part = sids.slice(i, i + 90);
    stmts.push(db.prepare(`SELECT sid, game, at, result, again FROM rounds WHERE sid IN (${part.map(() => "?").join(",")}) AND started = 1`).bind(...part));
  }
  if (stmts.length)
    await step("rounds", 0, async () => {
      for (const res of await db.batch<{ sid: string; game: string; at: number; result: string; again: number }>(stmts))
        for (const r of res.results ?? []) rounds.set(r.sid, [...(rounds.get(r.sid) ?? []), r]);
      return 0;
    });
  const byCode = new Map<string, Row[]>();
  for (const r of rows) byCode.set(r.code, [...(byCode.get(r.code) ?? []), r]);

  type Table = {
    code: string;
    game: string;
    kind: TableKind;
    at: number;
    host: string;
    people: number;
    opened: boolean;
    sat: boolean;
    started: boolean;
    finished: boolean;
    again: boolean;
    gave: number | null;
    joinedIn: number | null;
    fillers: boolean;
    fails: string[];
    outcome: TableOutcome;
    rounds: { at: number; finished: boolean }[];
    acts: Row[];
  };
  const tables: Table[] = [];
  for (const code of codes) {
    const acts = byCode.get(code) ?? [];
    const first = acts.find((a) => a.kind === "invite") ?? acts.find((a) => a.kind === "quick");
    if (!first) continue;
    const game = first.game || acts.find((a) => a.game)?.game || "";
    const kind: TableKind = first.kind === "quick" ? "quick" : first.info === "post" ? "challenge" : "invite";
    const host = first.who;
    const people = new Set(acts.filter((a) => a.kind !== "share").map((a) => a.who));
    const guests = acts.filter((a) => a.who !== host);
    const friend = acts.find((a) => a.kind === "friend");
    const sidsHere = new Set(acts.map((a) => a.sid));
    const played = [...sidsHere].flatMap((sid) => (rounds.get(sid) ?? []).filter((r) => r.game === game && r.at >= first.at - 60));
    const person = guests.some((a) => a.kind === "join" || a.kind === "quick") || !!friend;
    // A quick match or an open challenge nobody took is filled by filler players (since 29 Nov 2026): the host then plays a
    // round with no guest act at the table. That is a table that worked, not "nobody came".
    const fillers = !person && kind !== "invite" && played.length > 0;
    const sat = person || fillers;
    // whoever sat down reached the table, even when their "opened" step wasn't recorded
    const opened = kind === "quick" || sat || guests.some((a) => a.kind === "open" || a.kind === "join");
    // the person's own failures count once per person (a retry is the same story)
    const failSeen = new Set<string>();
    const fails: string[] = [];
    for (const a of guests)
      if (a.kind === "jfail" && !failSeen.has(a.who)) {
        failSeen.add(a.who);
        fails.push(a.info || "error");
      }
    const gaveAct = acts.find((a) => a.kind === "gaveup" && a.who === host);
    const roundAts = [...new Set(played.map((r) => r.at))].sort((a, b) => a - b);
    const outcome: TableOutcome = sat
      ? "good"
      : fails.some((f) => OUR_FAIL.has(f) || !(f in THEIR_FAIL))
        ? "ours"
        : fails.length
          ? "theirs"
          : "none";
    tables.push({
      code,
      game,
      kind,
      at: first.at,
      host,
      people: people.size,
      opened,
      sat,
      started: sat && played.length > 0,
      finished: sat && played.some((r) => r.result === "finish"),
      again: sat && played.some((r) => r.again === 1),
      gave: gaveAct ? Number(gaveAct.info) || 0 : null,
      joinedIn: friend ? Number(friend.info) || 0 : null,
      fillers,
      fails,
      outcome,
      rounds: roundAts.slice(0, 6).map((at) => ({ at, finished: played.some((r) => r.at === at && r.result === "finish") })),
      acts,
    });
  }

  const kpis = {
    made: tables.length,
    sat: tables.filter((t) => t.sat).length,
    ours: tables.filter((t) => t.outcome === "ours").length,
    theirs: tables.filter((t) => t.outcome === "theirs").length,
    gave: tables.filter((t) => t.outcome === "none" && t.gave !== null).length,
  };
  const funnel = (["invite", "quick", "challenge"] as TableKind[]).map((k) => {
    const ts = tables.filter((t) => t.kind === k);
    return {
      kind: k,
      steps: [ts.length, ts.filter((t) => t.opened).length, ts.filter((t) => t.sat).length, ts.filter((t) => t.started).length, ts.filter((t) => t.finished).length, ts.filter((t) => t.again).length],
    };
  });
  const why = new Map<string, number>();
  for (const t of tables) if (!t.sat) for (const f of t.fails) why.set(f, (why.get(f) ?? 0) + 1);
  const games = new Map<string, { game: string; tables: number; sat: number; ours: number; theirs: number; gave: number }>();
  for (const t of tables) {
    const g = games.get(t.game) ?? { game: t.game, tables: 0, sat: 0, ours: 0, theirs: 0, gave: 0 };
    g.tables++;
    if (t.sat) g.sat++;
    if (t.outcome === "ours") g.ours++;
    if (t.outcome === "theirs") g.theirs++;
    if (t.outcome === "none" && t.gave !== null) g.gave++;
    games.set(t.game, g);
  }
  // the log: the newest 300 tables with every step and the names of the people at them
  const logged = tables.slice(0, 300);
  const names = await step("names", new Map<string, { name: string; account: boolean }>(), () => namesOf(db, logged.flatMap((t) => t.acts.map((a) => a.uid))));
  const named = (a: Row): TableStep => ({
    at: a.at,
    who: a.who,
    name: a.uid ? (names.get(a.uid)?.name ?? null) : null,
    account: !!(a.uid && names.get(a.uid)?.account),
    kind: a.kind,
    info: a.info,
  });
  const log = logged.map((t) => {
    const host = t.acts.find((a) => a.who === t.host);
    return {
      code: t.code,
      game: t.game,
      kind: t.kind,
      at: t.at,
      host: host ? named(host) : null,
      people: t.people,
      outcome: t.outcome,
      joinedIn: t.joinedIn,
      fillers: t.fillers,
      gave: t.gave,
      fails: t.fails,
      opened: t.opened,
      rounds: t.rounds,
      steps: t.acts.slice(0, 40).map(named),
    };
  });
  return {
    range,
    kpis,
    funnel,
    why: [...why.entries()].sort((a, b) => b[1] - a[1]).map(([reason, n]) => ({ reason, n, ours: OUR_FAIL.has(reason) || !(reason in THEIR_FAIL) })),
    games: [...games.values()].sort((a, b) => b.tables - a.tables),
    log,
    capped: codes.length >= 4000,
    problems,
  };
}

/** Reasons a join failed that are about how the table was (full, started, closed, gone, the host's own account). */
const THEIR_FAIL: Record<string, true> = { full: true, started: true, closed: true, gone: true, self: true };
