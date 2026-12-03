/**
 * Leagues (3 Dec 2026, from the approved leaderboard design).
 *
 * League points are NOT XP. XP gave a win the game's score ÷ 10, so one Drift race (166,751) was worth more than a week of
 * Sudoku and the browser decided the amount. League points are the same for every game, the server works them out, and
 * caps keep one game or one long day from deciding a week:
 * - a finished round 10 Easy · 15 Medium · 20 Hard, a win the same again; Teach me practice and rounds under MIN_GAP_S
 *   after the last one earn nothing; one game earns at most GAME_CAP a day from rounds
 * - an online game against a person (written by the table server) 60 win · 30 draw · 15 loss
 * - a daily 50, +25 solved (once a game a day); a new best +25 (once a game a day); a game never played before +30
 * - at most DAY_CAP a day in all (UTC day)
 *
 * Every account with points this week sits in a group of up to GROUP players of its league (filled in the order people
 * start their week). On Monday (tables cron, `leagueRollover`) each group's top UP[league] go up (with NEED points at
 * least), the bottom DOWN[league] go down, the top 3 win XP (claimed the next time they open the site: `claimPrizes`).
 * Missing a whole week puts a player one league lower when they come back (`join`).
 */

import { areFriends, notify } from "./social";

export const LEAGUES = ["bronze", "silver", "gold", "platinum", "diamond", "emerald", "legend"] as const;
export type LeagueId = (typeof LEAGUES)[number];
export const GROUP = 30;
/** How many of a full group go up / down, per league (scaled to the group's size). Legend has no league above. */
export const UP = [10, 7, 6, 5, 4, 3, 0];
export const DOWN = [0, 5, 5, 5, 6, 7, 10];
/** Points a player needs to go up at all (a quiet group never lifts someone with almost nothing). */
export const NEED = [100, 300, 600, 1000, 1500, 2200, 0];
/** XP for 1st, 2nd and 3rd of a group. */
export const PRIZES = [
  [150, 100, 60],
  [225, 150, 90],
  [300, 200, 120],
  [375, 250, 150],
  [450, 300, 180],
  [600, 400, 240],
  [750, 500, 300],
];
export const GAME_CAP = 200;
export const DAY_CAP = 1500;
export const MIN_GAP_S = 20;
export const ROUND = { easy: 10, medium: 15, hard: 20 } as Record<string, number>;
export const ONLINE = { win: 60, draw: 30, loss: 15 };
export const DAILY = 50;
export const DAILY_SOLVED = 25;
export const BEST = 25;
export const FIRST = 30;

const now = () => Math.floor(Date.now() / 1000);

export const weekKey = (t = Date.now()) => {
  const d = new Date(t);
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  return d.toISOString().slice(0, 10);
};
export const weekEnds = (wk = weekKey()) => Date.parse(`${wk}T00:00:00Z`) + 7 * 86_400_000;
/** 0 Monday … 6 Sunday (UTC), the bit of `days`. */
const dayBit = (t = Date.now()) => 1 << ((new Date(t).getUTCDay() + 6) % 7);

export const LEAGUE_SCHEMA = [
  // where each account stands between weeks: its league, best league, weeks played, points ever, the last week played
  `CREATE TABLE IF NOT EXISTS league_players (
    user_id TEXT PRIMARY KEY,
    league INTEGER NOT NULL DEFAULT 0,
    best INTEGER NOT NULL DEFAULT 0,
    weeks INTEGER NOT NULL DEFAULT 0,
    total INTEGER NOT NULL DEFAULT 0,
    last_week TEXT,
    last_at INTEGER NOT NULL DEFAULT 0
  )`,
  `CREATE INDEX IF NOT EXISTS league_players_total ON league_players(total)`,
  // one row a player a week: the league and group they race in, points, days with points (bits Mon…Sun), when they last scored
  `CREATE TABLE IF NOT EXISTS league_weeks (
    week TEXT NOT NULL,
    user_id TEXT NOT NULL,
    league INTEGER NOT NULL,
    grp INTEGER NOT NULL,
    pts INTEGER NOT NULL DEFAULT 0,
    days INTEGER NOT NULL DEFAULT 0,
    at INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (week, user_id)
  )`,
  `CREATE INDEX IF NOT EXISTS league_weeks_group ON league_weeks(week, league, grp, pts)`,
  `CREATE INDEX IF NOT EXISTS league_weeks_pts ON league_weeks(week, pts)`,
  // the group being filled in each league this week
  `CREATE TABLE IF NOT EXISTS league_fill (week TEXT NOT NULL, league INTEGER NOT NULL, grp INTEGER NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (week, league))`,
  // today's points per game (caps), with flags: 1 daily counted, 2 best counted
  `CREATE TABLE IF NOT EXISTS league_day (user_id TEXT NOT NULL, day TEXT NOT NULL, game TEXT NOT NULL, pts INTEGER NOT NULL DEFAULT 0, flags INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (user_id, day, game))`,
  // games an account ever earned points in ("try a game you never played")
  `CREATE TABLE IF NOT EXISTS league_seen (user_id TEXT NOT NULL, game TEXT NOT NULL, PRIMARY KEY (user_id, game))`,
  // how each finished week ended: kept for the Hall of fame and "your line"
  `CREATE TABLE IF NOT EXISTS league_hist (
    week TEXT NOT NULL,
    user_id TEXT NOT NULL,
    league INTEGER NOT NULL,
    grp INTEGER NOT NULL,
    place INTEGER NOT NULL,
    pts INTEGER NOT NULL,
    move INTEGER NOT NULL,
    PRIMARY KEY (week, user_id)
  )`,
  `CREATE INDEX IF NOT EXISTS league_hist_user ON league_hist(user_id, week)`,
  `CREATE INDEX IF NOT EXISTS league_hist_top ON league_hist(league, place, week)`,
  // prizes waiting to be added to the player's XP (claimed by GET /api/league)
  `CREATE TABLE IF NOT EXISTS league_prizes (user_id TEXT NOT NULL, week TEXT NOT NULL, league INTEGER NOT NULL, place INTEGER NOT NULL, xp INTEGER NOT NULL, claimed INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (user_id, week))`,
  // nudges between friends: one a pair a day
  `CREATE TABLE IF NOT EXISTS league_nudges (a TEXT NOT NULL, b TEXT NOT NULL, day TEXT NOT NULL, PRIMARY KEY (a, b, day))`,
];

export type Earn =
  | { kind: "round"; game: string; mode: string; won: boolean; practice?: boolean; daily?: boolean; best?: boolean }
  | { kind: "online"; game: string; result: "win" | "draw" | "loss" };

/** The points a finished round is worth before caps (what the rules card shows). */
export function basePoints(e: Earn): { round: number; daily: number; best: number } {
  if (e.kind === "online") return { round: ONLINE[e.result], daily: 0, best: 0 };
  if (e.practice) return { round: 0, daily: 0, best: 0 };
  if (e.daily) return { round: 0, daily: DAILY + (e.won ? DAILY_SOLVED : 0), best: e.best ? BEST : 0 };
  // same-device games and browser rivals count as a medium round; a win only counts against someone
  const r = ROUND[e.mode] ?? 15;
  const won = e.won && e.mode !== "2p";
  return { round: won ? r * 2 : r, daily: 0, best: e.best ? BEST : 0 };
}

/**
 * Adds a finished round's league points for `uid` (an account with a username, not banned: checked here).
 * Returns the points added (0 when a cap or the gap rule stopped them). Never throws.
 */
export async function earn(db: D1Database, uid: string, e: Earn, at = Date.now()): Promise<number> {
  try {
    const day = new Date(at).toISOString().slice(0, 10);
    const wk = weekKey(at);
    const game = e.game.slice(0, 40);
    const [u, pl, gd, dd, seen, me] = await db.batch([
      db.prepare("SELECT username, banned FROM users WHERE id = ?").bind(uid),
      db.prepare("SELECT league, last_week, last_at FROM league_players WHERE user_id = ?").bind(uid),
      db.prepare("SELECT pts, flags FROM league_day WHERE user_id = ? AND day = ? AND game = ?").bind(uid, day, game),
      db.prepare("SELECT COALESCE(SUM(pts), 0) AS pts FROM league_day WHERE user_id = ? AND day = ?").bind(uid, day),
      db.prepare("SELECT 1 AS x FROM league_seen WHERE user_id = ? AND game = ?").bind(uid, game),
      db.prepare("SELECT league, grp FROM league_weeks WHERE week = ? AND user_id = ?").bind(wk, uid),
    ]);
    const user = u.results?.[0] as { username: string | null; banned: number } | undefined;
    if (!user?.username || user.banned) return 0;
    const p = pl.results?.[0] as { league: number; last_week: string | null; last_at: number } | undefined;
    const g = (gd.results?.[0] as { pts: number; flags: number } | undefined) ?? { pts: 0, flags: 0 };
    const today = Number((dd.results?.[0] as { pts: number } | undefined)?.pts ?? 0);
    const isNew = !seen.results?.length;
    const t = Math.floor(at / 1000);

    const b = basePoints(e);
    let round = b.round;
    // a round right after the last one is too quick to be a real round (online games are timed by the table)
    if (e.kind === "round" && p && t - p.last_at < MIN_GAP_S) round = 0;
    // one game's solo rounds earn at most GAME_CAP a day; online games aren't capped per game
    if (e.kind === "round") round = Math.max(0, Math.min(round, GAME_CAP - g.pts));
    let flags = g.flags;
    let daily = 0;
    if (b.daily && !(flags & 1)) {
      daily = b.daily;
      flags |= 1;
    }
    let best = 0;
    if (b.best && !(flags & 2)) {
      best = b.best;
      flags |= 2;
    }
    const first = isNew && (round > 0 || daily > 0 || e.kind === "online") ? FIRST : 0;
    let pts = round + daily + best + first;
    pts = Math.max(0, Math.min(pts, DAY_CAP - today));

    const st: D1PreparedStatement[] = [
      db
        .prepare(
          "INSERT INTO league_players (user_id, last_at) VALUES (?, ?) ON CONFLICT(user_id) DO UPDATE SET last_at = CASE WHEN ? THEN excluded.last_at ELSE league_players.last_at END",
        )
        .bind(uid, t, e.kind === "round" ? 1 : 0),
    ];
    if (pts <= 0) {
      await db.batch(st);
      return 0;
    }
    // the per-game row only counts round points towards the game cap
    st.push(
      db
        .prepare(
          "INSERT INTO league_day (user_id, day, game, pts, flags) VALUES (?, ?, ?, ?, ?) ON CONFLICT(user_id, day, game) DO UPDATE SET pts = league_day.pts + excluded.pts, flags = excluded.flags",
        )
        .bind(uid, day, game, pts, flags),
    );
    if (isNew) st.push(db.prepare("INSERT OR IGNORE INTO league_seen (user_id, game) VALUES (?, ?)").bind(uid, game));
    if (!me.results?.length) {
      // first points this week: back from a missed week = one league lower, then a seat in the group being filled
      let league = p?.league ?? 0;
      const last = weekKey(at - 7 * 86_400_000);
      if (p?.last_week && p.last_week < last) league = Math.max(0, league - 1);
      const grp = await db
        .prepare(
          `INSERT INTO league_fill (week, league, grp, n) VALUES (?, ?, 1, 1)
           ON CONFLICT(week, league) DO UPDATE SET grp = CASE WHEN league_fill.n >= ${GROUP} THEN league_fill.grp + 1 ELSE league_fill.grp END,
             n = CASE WHEN league_fill.n >= ${GROUP} THEN 1 ELSE league_fill.n + 1 END
           RETURNING grp`,
        )
        .bind(wk, league)
        .first<{ grp: number }>();
      st.push(
        db
          .prepare("INSERT OR IGNORE INTO league_weeks (week, user_id, league, grp, pts, days, at) VALUES (?, ?, ?, ?, 0, 0, 0)")
          .bind(wk, uid, league, grp?.grp ?? 1),
        db.prepare("UPDATE league_players SET league = ?, last_week = ?, weeks = weeks + 1 WHERE user_id = ?").bind(league, wk, uid),
      );
    }
    st.push(
      db.prepare("UPDATE league_weeks SET pts = pts + ?, days = days | ?, at = ? WHERE week = ? AND user_id = ?").bind(pts, dayBit(at), t, wk, uid),
      db.prepare("UPDATE league_players SET total = total + ? WHERE user_id = ?").bind(pts, uid),
    );
    await db.batch(st);
    return pts;
  } catch {
    return 0;
  }
}

/** How many of a group of `n` go up / down in `league` (scaled from a full group; small groups move fewer). */
export function moves(league: number, n: number) {
  const scale = (k: number) => (k <= 0 || n < 2 ? 0 : Math.max(1, Math.round((k * n) / GROUP)));
  const up = league >= LEAGUES.length - 1 ? 0 : scale(UP[league]);
  const down = n < 5 || league === 0 ? 0 : scale(DOWN[league]);
  // never move the same player both ways
  return { up: Math.min(up, n), down: Math.min(down, Math.max(0, n - up)) };
}

/**
 * Monday: last week's groups are settled once (settings `league_rolled`). Leagues move, the Hall of fame gets the week,
 * the top 3 get prizes, and each player gets one note ("You moved up to Platinum"). Returns what it did.
 */
export async function leagueRollover(
  db: D1Database,
  note: (uid: string, kind: "up" | "down" | "stay", league: number, place: number) => Promise<void>,
  at = Date.now(),
) {
  const last = weekKey(at - 7 * 86_400_000);
  const done = await db.prepare("SELECT value FROM settings WHERE key = 'league_rolled'").first<{ value: string }>();
  if (done?.value === last) return { week: last, skipped: true };
  await db
    .prepare("INSERT INTO settings (key, value, updated_at) VALUES ('league_rolled', ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at")
    .bind(last, now())
    .run();
  const rows =
    (
      await db
        .prepare(
          "SELECT w.user_id AS id, w.league, w.grp, w.pts, w.at FROM league_weeks w JOIN users u ON u.id = w.user_id WHERE w.week = ? AND u.banned = 0 ORDER BY w.league, w.grp, w.pts DESC, w.at ASC",
        )
        .bind(last)
        .all<{ id: string; league: number; grp: number; pts: number; at: number }>()
    ).results ?? [];
  const groups = new Map<string, typeof rows>();
  for (const r of rows) {
    const k = `${r.league}:${r.grp}`;
    const g = groups.get(k);
    if (g) g.push(r);
    else groups.set(k, [r]);
  }
  const st: D1PreparedStatement[] = [];
  const notes: [string, "up" | "down" | "stay", number, number][] = [];
  let up = 0;
  let down = 0;
  for (const g of groups.values()) {
    const L = g[0].league;
    const m = moves(L, g.length);
    g.forEach((r, i) => {
      const place = i + 1;
      let move = 0;
      if (place <= m.up && r.pts >= NEED[L]) move = 1;
      else if (place > g.length - m.down) move = -1;
      const next = Math.max(0, Math.min(LEAGUES.length - 1, L + move));
      if (move > 0) up++;
      if (move < 0) down++;
      st.push(
        db.prepare("INSERT OR REPLACE INTO league_hist (week, user_id, league, grp, place, pts, move) VALUES (?, ?, ?, ?, ?, ?, ?)").bind(last, r.id, L, r.grp, place, r.pts, move),
        db.prepare("UPDATE league_players SET league = ?, best = MAX(best, ?) WHERE user_id = ?").bind(next, next, r.id),
      );
      if (place <= 3 && r.pts > 0)
        st.push(db.prepare("INSERT OR IGNORE INTO league_prizes (user_id, week, league, place, xp) VALUES (?, ?, ?, ?, ?)").bind(r.id, last, L, place, PRIZES[L][place - 1]));
      notes.push([r.id, move > 0 ? "up" : move < 0 ? "down" : "stay", next, place]);
    });
  }
  for (let i = 0; i < st.length; i += 90) await db.batch(st.slice(i, i + 90));
  // notes after the moves are stored (each is its own write; a failure never stops the rest)
  for (const [id, kind, league, place] of notes) await note(id, kind, league, place).catch(() => {});
  return { week: last, players: rows.length, groups: groups.size, up, down };
}

/** Prizes not yet added to the player's XP: the caller adds them to the saved profile and marks them claimed. */
export async function pendingPrizes(db: D1Database, uid: string) {
  return (
    (await db.prepare("SELECT week, league, place, xp FROM league_prizes WHERE user_id = ? AND claimed = 0 ORDER BY week LIMIT 10").bind(uid).all<{ week: string; league: number; place: number; xp: number }>())
      .results ?? []
  );
}

export const deleteLeagueRows = (db: D1Database, id: string) => [
  db.prepare("DELETE FROM league_players WHERE user_id = ?").bind(id),
  db.prepare("DELETE FROM league_weeks WHERE user_id = ?").bind(id),
  db.prepare("DELETE FROM league_day WHERE user_id = ?").bind(id),
  db.prepare("DELETE FROM league_seen WHERE user_id = ?").bind(id),
  db.prepare("DELETE FROM league_hist WHERE user_id = ?").bind(id),
  db.prepare("DELETE FROM league_prizes WHERE user_id = ?").bind(id),
  db.prepare("DELETE FROM league_nudges WHERE a = ? OR b = ?").bind(id, id),
];

/** Old per-day rows (caps) after 3 days, nudges after 2. */
export async function cleanLeague(db: D1Database, at = Date.now()) {
  const day = new Date(at - 3 * 86_400_000).toISOString().slice(0, 10);
  await db.batch([
    db.prepare("DELETE FROM league_day WHERE day < ?").bind(day),
    db.prepare("DELETE FROM league_nudges WHERE day < ?").bind(new Date(at - 2 * 86_400_000).toISOString().slice(0, 10)),
    db.prepare("DELETE FROM league_fill WHERE week < ?").bind(weekKey(at - 14 * 86_400_000)),
  ]);
  return { ok: true };
}

// ---- the API ---------------------------------------------------------------------------------------------------

type Me = { id: string; name: string; username: string | null; banned?: number; country?: string | null };
type J = (x: unknown, status?: number) => Response;
/** Content rule (9 Nov 2026): that country is never shown. */
const shown = (c: string | null | undefined) => (c && c !== "IL" ? c : null);
const ROWS_U = "u.username IS NOT NULL AND u.banned = 0";

type Row = { id: string; name: string; hat: string; level: number; country: string | null; pts: number; days: number; at: number };

/** Where a player stands now: this week's row, or their league (one lower after a missed week) before they've scored. */
async function standing(db: D1Database, uid: string, at = Date.now()) {
  const wk = weekKey(at);
  const [w, p] = await db.batch([
    db.prepare("SELECT league, grp, pts FROM league_weeks WHERE week = ? AND user_id = ?").bind(wk, uid),
    db.prepare("SELECT league, best, weeks, last_week FROM league_players WHERE user_id = ?").bind(uid),
  ]);
  const row = w.results?.[0] as { league: number; grp: number; pts: number } | undefined;
  const pl = p.results?.[0] as { league: number; best: number; weeks: number; last_week: string | null } | undefined;
  let league = row?.league ?? pl?.league ?? 0;
  if (!row && pl?.last_week && pl.last_week < weekKey(at - 7 * 86_400_000)) league = Math.max(0, league - 1);
  return { wk, row, league, best: Math.max(pl?.best ?? 0, league), weeks: pl?.weeks ?? 0 };
}

/**
 * /api/league/*: `read` is the request's database session (reads), `db` the primary (writes and prize claims).
 * `grant(uid, xp)` adds prize XP to the saved profile the way an owner's gift does (functions/api owns that code).
 */
export async function leagueRoutes(
  read: D1Database,
  db: D1Database,
  path: string,
  method: string,
  req: Request,
  user: Me,
  json: J,
  grant: (uid: string, xp: number) => Promise<void>,
  valid: (game: string) => boolean,
): Promise<Response> {
  const fail = (s: number, e: string) => json({ error: e }, s);
  if (!user.username) return json({ guest: true });

  // a finished round from the browser (online games against people are added by the table server)
  if (path === "league/earn" && method === "POST") {
    const b = (await req.json().catch(() => ({}))) as Record<string, unknown>;
    const game = String(b.game ?? "");
    const mode = String(b.mode ?? "");
    if (!valid(game) || !/^[a-z0-9]{1,16}$/.test(mode)) return fail(400, "bad_round");
    if (user.banned) return json({ pts: 0 });
    const pts = await earn(db, user.id, { kind: "round", game, mode, won: b.won === true, practice: b.practice === true, daily: b.daily === true, best: b.best === true });
    return json({ pts });
  }

  // your group this week
  if (path === "league" && method === "GET") {
    const st = await standing(read, user.id);
    // prizes from last week go into the saved XP once (on the primary)
    const prizes = await pendingPrizes(db, user.id);
    for (const p of prizes) {
      const done = await db.prepare("UPDATE league_prizes SET claimed = 1 WHERE user_id = ? AND week = ? AND claimed = 0").bind(user.id, p.week).run();
      if (done.meta?.changes) await grant(user.id, p.xp);
    }
    const lastWk = weekKey(Date.now() - 7 * 86_400_000);
    const last = await read.prepare("SELECT league, place, pts, move FROM league_hist WHERE week = ? AND user_id = ?").bind(lastWk, user.id).first<{ league: number; place: number; pts: number; move: number }>();
    let rows: Row[] = [];
    if (st.row) {
      rows =
        (
          await read
            .prepare(
              `SELECT u.id, u.name, u.hat, u.level, u.country, w.pts, w.days, w.at FROM league_weeks w JOIN users u ON u.id = w.user_id
               WHERE w.week = ? AND w.league = ? AND w.grp = ? AND ${ROWS_U} ORDER BY w.pts DESC, w.at ASC LIMIT 40`,
            )
            .bind(st.wk, st.row.league, st.row.grp)
            .all<Row>()
        ).results ?? [];
    }
    // last week's group winners wear the crown
    const ids = rows.map((r) => r.id);
    const crowned = new Set<string>();
    if (ids.length) {
      const r = await read
        .prepare(`SELECT user_id FROM league_hist WHERE week = ? AND place = 1 AND user_id IN (${ids.map(() => "?").join(",")})`)
        .bind(lastWk, ...ids)
        .all<{ user_id: string }>();
      for (const x of r.results ?? []) crowned.add(x.user_id);
    }
    // what happens to this group on Monday, as it stands now (small groups move fewer)
    const m = moves(st.league, rows.length);
    return json({
      week: st.wk,
      ends: weekEnds(st.wk),
      league: st.league,
      best: st.best,
      grp: st.row?.grp ?? 0,
      up: m.up,
      down: m.down,
      size: rows.length,
      need: NEED[st.league],
      prizes: PRIZES[st.league],
      rows: rows.map((r, i) => ({ rank: i + 1, name: r.name, hat: r.hat, level: r.level, country: shown(r.country), pts: r.pts, days: r.days, crown: crowned.has(r.id) ? 1 : 0, me: r.id === user.id, key: r.id.slice(0, 8) })),
      last: last ?? null,
      won: prizes.map((p) => ({ league: p.league, place: p.place, xp: p.xp })),
    });
  }

  // you and your friends this week
  if (path === "league/friends" && method === "GET") {
    const wk = weekKey();
    const fr = ((await read.prepare("SELECT b FROM friends WHERE a = ? LIMIT 200").bind(user.id).all<{ b: string }>()).results ?? []).map((r) => r.b);
    const ids = [user.id, ...fr];
    const out: (Row & { w: number; l: number; seen: number })[] = [];
    for (let i = 0; i < ids.length; i += 45) {
      const part = ids.slice(i, i + 45);
      const q = part.map(() => "?").join(",");
      const r = await read
        .prepare(
          `SELECT u.id, u.name, u.hat, u.level, u.country, u.seen_at AS seen, COALESCE(w.pts, 0) AS pts, COALESCE(w.days, 0) AS days, COALESCE(w.at, 0) AS at,
             COALESCE((SELECT SUM(h.w) FROM h2h h WHERE h.a = ? AND h.b = u.id), 0) AS w, COALESCE((SELECT SUM(h.l) FROM h2h h WHERE h.a = ? AND h.b = u.id), 0) AS l
           FROM users u LEFT JOIN league_weeks w ON w.user_id = u.id AND w.week = ? WHERE u.id IN (${q}) AND u.banned = 0`,
        )
        .bind(user.id, user.id, wk, ...part)
        .all<Row & { w: number; l: number; seen: number }>();
      out.push(...(r.results ?? []));
    }
    out.sort((a, b) => b.pts - a.pts || a.at - b.at);
    const today = new Date().toISOString().slice(0, 10);
    const nudged = new Set(((await read.prepare("SELECT b FROM league_nudges WHERE a = ? AND day = ?").bind(user.id, today).all<{ b: string }>()).results ?? []).map((r) => r.b));
    return json({
      week: wk,
      rows: out.map((r, i) => ({ rank: i + 1, id: r.id, name: r.name, hat: r.hat, level: r.level, country: shown(r.country), pts: r.pts, days: r.days, at: r.at, seen: r.seen, w: r.w, l: r.l, me: r.id === user.id, nudged: nudged.has(r.id) })),
    });
  }

  // a friend who's behind gets a nudge: one a pair a day, to their inbox and (when they allow it) their phone
  if (path === "league/nudge" && method === "POST") {
    const b = (await req.json().catch(() => ({}))) as Record<string, unknown>;
    const to = String(b.to ?? "");
    if (!/^[0-9a-f-]{36}$/.test(to) || to === user.id) return fail(400, "bad_friend");
    if (!(await areFriends(read, user.id, to))) return fail(403, "not_friends");
    const day = new Date().toISOString().slice(0, 10);
    const r = await db.prepare("INSERT OR IGNORE INTO league_nudges (a, b, day) VALUES (?, ?, ?)").bind(user.id, to, day).run();
    if (!r.meta?.changes) return json({ ok: true, again: true });
    await notify(db, to, "nudge", user.name, "", "/leaderboard/");
    return json({ ok: true });
  }

  // the Hall of fame: champions, records and firsts (the same for everyone) and your own line
  if (path === "league/hall" && method === "GET") {
    const [champ, most, legend, wins, first, mine] = await read.batch([
      read.prepare(`SELECT h.week, h.league, h.pts, u.name, u.hat, u.country FROM league_hist h JOIN users u ON u.id = h.user_id WHERE h.place = 1 AND ${ROWS_U} ORDER BY h.week DESC, h.league DESC, h.pts DESC LIMIT 80`),
      read.prepare(`SELECT h.week, h.pts, u.name, u.hat, u.country FROM league_hist h JOIN users u ON u.id = h.user_id WHERE ${ROWS_U} ORDER BY h.pts DESC LIMIT 1`),
      read.prepare(`SELECT u.name, u.hat, u.country, COUNT(*) AS n FROM league_hist h JOIN users u ON u.id = h.user_id WHERE h.league = 6 AND ${ROWS_U} GROUP BY h.user_id ORDER BY n DESC LIMIT 1`),
      read.prepare(`SELECT u.name, u.hat, u.country, COUNT(*) AS n FROM league_hist h JOIN users u ON u.id = h.user_id WHERE h.place = 1 AND ${ROWS_U} GROUP BY h.user_id ORDER BY n DESC LIMIT 1`),
      read.prepare(`SELECT h.week, u.name, u.hat, u.country FROM league_hist h JOIN users u ON u.id = h.user_id WHERE h.league = 5 AND h.move = 1 AND ${ROWS_U} ORDER BY h.week ASC, h.place ASC LIMIT 1`),
      read.prepare("SELECT week, league, place, pts, move FROM league_hist WHERE user_id = ? ORDER BY week ASC LIMIT 520").bind(user.id),
    ]);
    // one champion a week: 1st of the highest league that week
    const seen = new Set<string>();
    const champions: { week: string; league: number; pts: number; name: string; hat: string; country: string | null }[] = [];
    for (const r of (champ.results ?? []) as { week: string; league: number; pts: number; name: string; hat: string; country: string | null }[]) {
      if (seen.has(r.week)) continue;
      seen.add(r.week);
      champions.push({ ...r, country: shown(r.country) });
      if (champions.length === 8) break;
    }
    const one = <T extends { country?: string | null }>(x: unknown) => {
      const r = (x as { results?: T[] }).results?.[0];
      return r ? { ...r, country: shown(r.country) } : null;
    };
    const hist = (mine.results ?? []) as { week: string; league: number; place: number; pts: number; move: number }[];
    const per = LEAGUES.map((_, i) => hist.filter((h) => h.league === i).length);
    const bestLeague = hist.reduce((m, h) => Math.max(m, h.league + Math.max(0, h.move)), 0);
    const bestPlace = hist.filter((h) => h.league === hist.reduce((m, x) => Math.max(m, x.league), 0)).reduce((m, h) => Math.min(m, h.place), 99);
    return json({
      champions,
      most: one(most),
      legend: one(legend),
      wins: one(wins),
      first: one(first),
      mine: { weeks: hist.length, best: bestLeague, place: hist.length ? bestPlace : 0, per, top: Math.max(0, ...hist.map((h) => h.pts)) },
    });
  }

  return fail(404, "not_found");
}
