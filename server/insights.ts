/**
 * First-party visit analytics for the admin (client: src/lib/visit.ts → POST /api/visit). No cookies, no IPs.
 *
 * visits      one row per tab session: who (anonymous browser id `vid` where allowed, account id `uid`),
 *             day, active seconds, pages, country, device, source, and the flags that keep it out of the
 *             numbers: human = 0 (nobody ever touched the page), dc = 1 (a data-centre network, not a home
 *             or phone connection), staff = 1 (owner, staff, test browsers).
 * rounds      one row per game round in a visit: opened (came from opening the page), started, result
 *             (finish / quit / '' = left mid-game without the page saying so), play again, active seconds.
 * visit_acts  shares, invites, joins, quick matches, rematches.
 * filtered    daily count of requests dropped as bots by their user agent.
 * Rows older than 400 days are deleted.
 */
import { deviceSummary } from "./contributions";

export const INSIGHTS_SCHEMA = [
  `CREATE TABLE IF NOT EXISTS visits (
    sid TEXT PRIMARY KEY,
    vid TEXT, uid TEXT,
    day TEXT NOT NULL,
    started_at INTEGER NOT NULL, last_at INTEGER NOT NULL,
    active_s INTEGER NOT NULL DEFAULT 0, views INTEGER NOT NULL DEFAULT 0,
    country TEXT NOT NULL DEFAULT 'XX', device TEXT NOT NULL DEFAULT '', os TEXT NOT NULL DEFAULT '',
    locale TEXT NOT NULL DEFAULT 'en', source TEXT NOT NULL DEFAULT 'direct',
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
    PRIMARY KEY (sid, seq)
  )`,
  `CREATE INDEX IF NOT EXISTS rounds_day ON rounds (day, game)`,
  `CREATE TABLE IF NOT EXISTS visit_acts (
    sid TEXT NOT NULL, at INTEGER NOT NULL, day TEXT NOT NULL, kind TEXT NOT NULL, game TEXT NOT NULL DEFAULT ''
  )`,
  `CREATE INDEX IF NOT EXISTS visit_acts_day ON visit_acts (day)`,
  `CREATE INDEX IF NOT EXISTS visit_acts_sid ON visit_acts (sid)`,
  `CREATE TABLE IF NOT EXISTS filtered (day TEXT NOT NULL, kind TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (day, kind))`,
];

const now = () => Math.floor(Date.now() / 1000);
const dayOf = (t: number) => new Date(t * 1000).toISOString().slice(0, 10);
const hex = (x: unknown, n: number) => (typeof x === "string" && new RegExp(`^[0-9a-f]{${n}}$`).test(x) ? x : null);
const isId = (x: unknown): x is string => typeof x === "string" && /^[a-z0-9]{2,24}$/.test(x);
const ACT_KINDS = new Set(["share", "invite", "join", "quick", "rematch"]);
const SPONSOR_ACTS = new Set(["sv", "sc", "sr", "sw"]);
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

export async function countFiltered(db: D1Database, kind: string) {
  await db
    .prepare("INSERT INTO filtered (day, kind, n) VALUES (?, ?, 1) ON CONFLICT(day, kind) DO UPDATE SET n = n + 1")
    .bind(dayOf(now()), kind)
    .run()
    .catch(() => {});
}

type VisitBody = {
  sid?: string; c?: number; uid?: string; h?: number; staff?: number; src?: string; loc?: string; views?: number; act?: number;
  plays?: { seq: number; g: string; m: string; op: number; st: number; r: string; ag: number; act: number; at: number }[];
  acts?: { k: string; g: string }[];
};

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
  const src = typeof b.src === "string" ? b.src.slice(0, 70) : "direct";
  const loc = typeof b.loc === "string" && /^[a-z]{2}$/.test(b.loc) ? b.loc : "en";
  const views = Math.max(0, Math.min(10000, Number(b.views) | 0));
  const act = Math.max(0, Math.min(86400, Number(b.act) | 0));
  const human = b.h ? 1 : 0;
  const dc = isDataCentre(req) ? 1 : 0;
  const stmts: D1PreparedStatement[] = [
    db
      .prepare(
        `INSERT INTO visits (sid, vid, uid, day, started_at, last_at, active_s, views, country, device, os, locale, source, human, dc)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(sid) DO UPDATE SET vid = COALESCE(excluded.vid, vid), uid = COALESCE(excluded.uid, uid), last_at = excluded.last_at,
           active_s = MAX(active_s, excluded.active_s), views = MAX(views, excluded.views), human = MAX(human, excluded.human), dc = MAX(dc, excluded.dc)`,
      )
      .bind(sid, vid, uid, dayOf(t), t, t, act, views, country, device ?? "", os ?? "", loc, src, human, dc),
  ];
  for (const p of (Array.isArray(b.plays) ? b.plays : []).slice(0, 60)) {
    if (!isId(p?.g)) continue;
    const seq = Math.max(1, Math.min(100000, Number(p.seq) | 0));
    const r = p.r === "finish" || p.r === "quit" ? p.r : "";
    const at = Math.min(t, Math.max(t - 86400, Number(p.at) | 0));
    stmts.push(
      db
        .prepare(
          `INSERT INTO rounds (sid, seq, day, game, mode, opened, started, result, again, active_s, at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
           ON CONFLICT(sid, seq) DO UPDATE SET mode = CASE WHEN excluded.mode <> '' THEN excluded.mode ELSE mode END, started = MAX(started, excluded.started),
             result = CASE WHEN result = 'finish' THEN 'finish' WHEN excluded.result <> '' THEN excluded.result ELSE result END,
             active_s = MAX(active_s, excluded.active_s)`,
        )
        .bind(sid, seq, dayOf(at), p.g, typeof p.m === "string" ? p.m.slice(0, 16) : "", p.op ? 1 : 0, p.st ? 1 : 0, r, p.ag ? 1 : 0, Math.max(0, Math.min(86400, Number(p.act) | 0)), at),
    );
  }
  for (const a of (Array.isArray(b.acts) ? b.acts : []).slice(0, 50)) {
    if (SPONSOR_ACTS.has(a?.k)) {
      // sponsor spots seen / clicked, rewards unlocked / worn: "<sponsor>:<place>:<game or bundle>" (server/sponsors.ts report)
      if (typeof a.g === "string" && SPONSOR_SPOT.test(a.g)) stmts.push(db.prepare("INSERT INTO visit_acts (sid, at, day, kind, game) VALUES (?, ?, ?, ?, ?)").bind(sid, t, dayOf(t), a.k, a.g));
      continue;
    }
    if (!ACT_KINDS.has(a?.k)) continue;
    stmts.push(db.prepare("INSERT INTO visit_acts (sid, at, day, kind, game) VALUES (?, ?, ?, ?, ?)").bind(sid, t, dayOf(t), a.k, isId(a.g) ? a.g : ""));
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
    first<{ visitors: number; players: number }>(
      `SELECT COUNT(DISTINCT ${WHO}) AS visitors,
              COUNT(DISTINCT CASE WHEN EXISTS (SELECT 1 FROM rounds r WHERE r.sid = v.sid AND r.started = 1) THEN ${WHO} END) AS players
       FROM visits v WHERE ${REAL} AND v.day >= ? AND v.day < ?`,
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
    first<{ idle: number; dc: number; staff: number; bots: number }>(
      `SELECT (SELECT COUNT(*) FROM visits WHERE day >= ?1 AND human = 0 AND staff = 0 AND dc = 0) AS idle,
              (SELECT COUNT(*) FROM visits WHERE day >= ?1 AND dc = 1 AND staff = 0) AS dc,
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

  // weekly return grid (always the last 6 weeks, Monday weeks)
  const cohorts = await all<{ wk: string; n: number; w1: number; w2: number; w3: number; w4: number }>(
    `WITH f AS (SELECT ${WHO} AS who, MIN(v.day) AS d0 FROM visits v WHERE ${REAL} AND (v.uid IS NOT NULL OR v.vid IS NOT NULL) GROUP BY who),
          c AS (SELECT who, date(d0, '-' || ((CAST(strftime('%w', d0) AS INTEGER) + 6) % 7) || ' days') AS wk FROM f),
          d AS (SELECT DISTINCT ${WHO} AS who, v.day FROM visits v WHERE ${REAL})
     SELECT c.wk, COUNT(DISTINCT c.who) AS n,
            COUNT(DISTINCT CASE WHEN d.day >= date(c.wk, '+7 days') AND d.day < date(c.wk, '+14 days') THEN c.who END) AS w1,
            COUNT(DISTINCT CASE WHEN d.day >= date(c.wk, '+14 days') AND d.day < date(c.wk, '+21 days') THEN c.who END) AS w2,
            COUNT(DISTINCT CASE WHEN d.day >= date(c.wk, '+21 days') AND d.day < date(c.wk, '+28 days') THEN c.who END) AS w3,
            COUNT(DISTINCT CASE WHEN d.day >= date(c.wk, '+28 days') AND d.day < date(c.wk, '+35 days') THEN c.who END) AS w4
     FROM c LEFT JOIN d ON d.who = c.who WHERE c.wk >= date(?, '-42 days') GROUP BY c.wk ORDER BY c.wk`,
    today,
  );
  const newBack = await first<{ fresh: number; ret: number; median: number }>(
    `WITH w AS (SELECT ${WHO} AS who, COUNT(DISTINCT v.day) AS days, MIN(v.day) AS d0 FROM visits v WHERE ${REAL} GROUP BY who)
     SELECT (SELECT COUNT(*) FROM w WHERE d0 >= ?1) AS fresh,
            (SELECT COUNT(DISTINCT ${WHO}) FROM visits v WHERE ${REAL} AND v.day >= ?1 AND ${WHO} IN (SELECT who FROM w WHERE days >= 2)) AS ret,
            (SELECT v.active_s ${rv.replace("?", "?1")} ORDER BY v.active_s LIMIT 1 OFFSET (SELECT COUNT(*) / 2 ${rv.replace("?", "?1")})) AS median`,
    since,
  );

  // accounts with a username whose player first came in the period (admin only, so a plain count is fine)
  const accounts = await first<{ n: number }>("SELECT COUNT(*) AS n FROM users WHERE username IS NOT NULL AND created_at >= ?", Math.floor(Date.parse(`${since}T00:00:00Z`) / 1000));

  return { range, since, today, kpi, prev, perDay, funnel, games, sources, countries, devices, filtered, lengths, acts, shareTop, came, sharedVisits: sharedVisits.n ?? 0, cohorts, newBack, accounts: accounts.n ?? 0 };
}

/** Recent people (accounts and anonymous browsers), newest first; `q` finds accounts by name. */
export async function people(db: D1Database, q: string, page: number) {
  const args: (string | number)[] = [];
  let where = REAL;
  if (q) {
    where += " AND v.uid IN (SELECT id FROM users WHERE username LIKE ? OR name LIKE ?)";
    args.push(`%${q}%`, `%${q}%`);
  }
  const rows = await db
    .prepare(
      `SELECT ${WHO} AS who, MAX(v.last_at) AS last_at, MIN(v.started_at) AS first_at, COUNT(*) AS visits, COUNT(DISTINCT v.day) AS days,
              SUM(v.active_s) AS active, MAX(v.country) AS country, MAX(v.device) AS device, MAX(v.uid) AS uid,
              (SELECT COUNT(*) FROM rounds r WHERE r.sid IN (SELECT sid FROM visits x WHERE COALESCE('u:' || x.uid, 'v:' || x.vid, 's:' || x.sid) = ${WHO}) AND r.started = 1) AS rounds
       FROM visits v WHERE ${where} GROUP BY who ORDER BY last_at DESC LIMIT 50 OFFSET ?`,
    )
    .bind(...args, page * 50)
    .all<{ who: string; last_at: number; first_at: number; visits: number; days: number; active: number; country: string; device: string; uid: string | null; rounds: number }>();
  const list = rows.results ?? [];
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
        `SELECT sid, vid, uid, day, started_at, last_at, active_s, views, country, device, os, locale, source, human, dc FROM visits WHERE ${col} = ? ORDER BY started_at DESC LIMIT 200`,
      )
      .bind(m[2])
      .all<{ sid: string; day: string; started_at: number; last_at: number; active_s: number; views: number; country: string; device: string; os: string; locale: string; source: string; uid: string | null }>()
  ).results ?? [];
  if (!visits.length) return { who, visits: [], rounds: [], acts: [], user: null };
  const sids = visits.map((v) => v.sid);
  const marks = sids.map(() => "?").join(",");
  const [rounds, acts] = await Promise.all([
    db.prepare(`SELECT sid, seq, day, game, mode, opened, started, result, again, active_s, at FROM rounds WHERE sid IN (${marks}) ORDER BY at DESC LIMIT 500`).bind(...sids).all(),
    db.prepare(`SELECT sid, at, kind, game FROM visit_acts WHERE sid IN (${marks}) ORDER BY at DESC LIMIT 200`).bind(...sids).all(),
  ]);
  const uid = visits.find((v) => v.uid)?.uid ?? null;
  const user = uid
    ? await db.prepare("SELECT id, name, username, level, country, created_at, seen_at FROM users WHERE id = ?").bind(uid).first()
    : null;
  return { who, visits, rounds: rounds.results ?? [], acts: acts.results ?? [], user };
}
