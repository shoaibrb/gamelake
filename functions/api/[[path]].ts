/**
 * GameLake API — Cloudflare Pages Function backed by a D1 database bound as `DB`.
 *
 * Players start as silent guests (a random token kept on the device) so scores
 * and leaderboards work with no sign-up. A guest can be claimed with a username
 * and password, which lets the same progress load on any device.
 */

import { openSession, dbUse, withBookmark } from "../../server/d1session";
import { nameAllowed } from "../../server/names";
import { allowedEndpoint, sendDueReminders, vapidKeys } from "../../server/push";
import { isTableGame } from "../../src/games/shared/tableProtocol";
import { browserOnline, scoreGames, serverBoards, vsGames } from "../../src/lib/boardGames";
import { EMBED_BLOCKS_SCHEMA, embedBlocks, findBlock, invalidateEmbedBlocks } from "../../server/embedBlocks";
import { VISITOR_SCHEMA, visitorId } from "../../server/visitors";
import { ANALYTICS_MIGRATIONS, ANALYTICS_SCHEMA, analytics, countryOf, migrateCounters, recordEvent } from "../../server/analytics";
import { REWARDS, TITLE_ACH, cleanEquip, flairCode } from "../../src/lib/rewards";
import { BUNDLES, MAX_IMAGE_CHARS, SPONSOR_SCHEMA, cleanDates, cleanHex, cleanLabel, cleanLink, deleteArt, isDay, isGameId, isSponsorId, parseImage, publicSponsors, randomId, readReportToken, readSponsors, reportToken, saveArt, serveArt, sponsorReport, writeSponsors, type Bundle, type Placement, type Sponsor } from "../../server/sponsors";
import { repoOf } from "../../src/lib/repoUrl";
import { REPORT_KINDS, REPORT_SCHEMA, REPORT_STATUSES, deviceSummary } from "../../server/contributions";
import { SOCIAL_MIGRATIONS, SOCIAL_SCHEMA, deleteSocialRows, nextNote, socialRoutes } from "../../server/social";
import { LEAGUE_SCHEMA, deleteLeagueRows, leagueRoutes } from "../../server/league";
import { categoryOf as gameCategory } from "../../src/lib/gameNames";
import { INSIGHTS_MIGRATIONS, INSIGHTS_SCHEMA, countFiltered, countryInsights, countryList, gameInsights, groups, insights, invitesByGame, pageDetail, pagesList, people, person, recordVisit, sourceList, tablesInsights } from "../../server/insights";
import { HEALTH_SCHEMA, healthRoutes, readSwitches, recordError } from "../../server/health";
import { chatAppeal, moderationRoutes } from "../../server/moderation";
import { ACCOUNT_SCHEMA, accountRoutes } from "../../server/account";
import { ensureChat } from "../../server/chat";
import { mailRoutes } from "../../server/mail";
import type { Locale } from "../../src/lib/i18n";
import { AUTH_MIGRATIONS, AUTH_SCHEMA, cleanBack as authBack, cleanEmailAddr, confirmEmail, deleteAuthRows, finishAuth, isProvider, methodsOf, providerReady, sendCheck, sendReset, startAuth, takeHandoff, waysIn, type AuthEnv } from "../../server/auth";
import { NOTICE_SCHEMA, liveNotices, noticeRoutes } from "../../server/notices";
import { cleanAds, parseAds, publicAds, type AdSettings } from "../../src/lib/adSettings";
import { FLOOR, advertiseOn, advertiseStats, publicStats, setAdvertise } from "../../server/advertise";
import { anyGame, fitsRow, isRow } from "../../src/lib/homeSettings";
import { cleanWall, parseWall, type WallSetting, cleanRows, parseRows, type RowsSetting } from "../../src/lib/homeWall";
import { cleanFeatured, parseFeatured } from "../../src/lib/featuredSettings";
import type { FeaturedSetting } from "../../src/lib/featured";
import { indexingRoutes, releasedForBuild } from "../../server/indexWatch";
import { authorRoutes, photoKey, readAuthors } from "../../server/authors";
import { guideDateRoutes, readGuideDates } from "../../server/guideDates";
import { isAuthorId } from "../../src/lib/authorsData";
import { PERMS, STAFF_SCHEMA, cleanPerms, cleanRole, isOwnerName, ownerNames, permFor, sessionCutoff, staffFor, type Staff } from "../../server/staff";
import { isOwnSite, normalizeHost, siteFromRaw, siteOf } from "../../src/lib/embedHost";
import { MAX_CENTS, MIN_CENTS, SUPPORT_PIECES, cleanSupport, publicSupport } from "../../src/lib/supportSettings";
import {
  SUPPORT_MIGRATIONS,
  SUPPORT_SCHEMA,
  cleanBack,
  deleteSupportRows,
  finishSignIn,
  patreonReady,
  readPatreon,
  readSupport,
  setWall,
  startSignIn,
  supportNumbers,
  supportOf,
  unlink,
  wall,
  webhook,
  writeSupport,
} from "../../server/support";

interface Env {
  DB?: D1Database;
  /** The tables Worker's Lobby class (bound on the Pages project); its "mailer" instance sends Admin › Inbox mail. */
  LOBBY?: DurableObjectNamespace;
  /** Comma-separated usernames allowed into /admin, set in Cloudflare. */
  ADMIN_USERNAMES?: string;
  /** Shared with the hourly GitHub job (secret CRON_KEY in both places). */
  CRON_KEY?: string;
  /** GameLake's Patreon client (patreon.com/portal; encrypted Pages env vars): the supporter program's sign-in (server/support.ts). */
  PATREON_CLIENT_ID?: string;
  PATREON_CLIENT_SECRET?: string;
  /** Sign in with Google / Discord (server/auth.ts): clients made 2 Dec 2026, ids and secrets as Pages env vars. */
  GOOGLE_CLIENT_ID?: string;
  GOOGLE_CLIENT_SECRET?: string;
  DISCORD_CLIENT_ID?: string;
  DISCORD_CLIENT_SECRET?: string;
}

type User = {
  id: string;
  name: string;
  username: string | null;
  banned: number;
  hat: string;
  level: number;
  created_at: number;
  country?: string | null;
  /** when this request's session signed in (team rights need a recent one: staffFor) */
  sess_at?: number;
};

/** Two-letter country from Cloudflare for a player's profile (never the IP or a city); null when unknown. */
function playerCountry(req: Request): string | null {
  const c = countryOf(req);
  return c === "XX" || c === "T1" ? null : c;
}

/** EU/EEA, UK, Switzerland (ePrivacy/GDPR), plus Türkiye and Brazil (our Turkish and Portuguese readers' laws). */
const CONSENT_REGIONS = new Set("AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO GB CH TR BR".split(" "));
/** EU/EEA, UK and Switzerland: where Google's consent banner (IAB TCF) asks, if switched on (src/lib/adSettings.ts `cmp`). */
const GDPR_REGIONS = new Set("AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO GB CH".split(" "));

/** Guests with no games and not seen for this long can be cleaned up from the admin Players tab. */
const EMPTY_GUEST_DAYS = 30;
/** The WHERE of Admin › Accounts' list for one filter chip (and an optional search). Fixed fragments only; values are bound. */
async function playersWhere(db: D1Database, filter: string, q: string, emails = true): Promise<{ where: string; args: (string | number)[] }> {
  let where = "1 = 1";
  const args: (string | number)[] = [];
  if (q && emails) {
    where += " AND (u.name LIKE ? OR u.username LIKE ? OR u.email LIKE ? OR u.id = ? OR u.id IN (SELECT user_id FROM user_logins WHERE email LIKE ?))";
    args.push(`%${q}%`, `%${q}%`, `%${q}%`, q, `%${q}%`);
  } else if (q) {
    // without the "accounts" permission emails are neither shown nor searchable (a search would tell whether one is ours)
    where += " AND (u.name LIKE ? OR u.username LIKE ? OR u.id = ?)";
    args.push(`%${q}%`, `%${q}%`, q);
  }
  // Guests who never finished a game (a new device, cleared storage, a bot) are clutter, not players:
  // they are kept out of "All" and "Guests" and listed under "Empty guests" instead.
  const noPlays = "NOT EXISTS (SELECT 1 FROM scores s WHERE s.user_id = u.id)";
  if (filter === "all") where += ` AND NOT (u.username IS NULL AND ${noPlays})`;
  if (filter === "accounts") where += " AND u.username IS NOT NULL";
  if (filter === "guests") where += ` AND u.username IS NULL AND NOT ${noPlays}`;
  if (filter === "empty") where += ` AND u.username IS NULL AND ${noPlays}`;
  if (filter === "banned") where += " AND u.banned = 1";
  // the team flagged them for a look (latest flag/unflag is a flag) / an age sign since the team last decided (server/account.ts)
  if (filter === "flagged")
    where += ` AND (SELECT kind FROM account_reviews r WHERE r.uid = u.id AND r.kind IN ('flag', 'unflag') ORDER BY r.at DESC, r.id DESC LIMIT 1) = 'flag'`;
  if (filter === "agesigns") {
    await ensureChat(db);
    where += ` AND u.id IN (SELECT uid FROM chat_log WHERE flag = 'age' AND at >= ? UNION SELECT uid FROM chat_reports WHERE reason = 'young' AND at >= ?)
      AND NOT EXISTS (SELECT 1 FROM account_reviews r WHERE r.uid = u.id AND r.kind IN ('young', 'ask', 'clear')
        AND r.at >= COALESCE((SELECT MAX(at) FROM chat_log c WHERE c.uid = u.id AND c.flag = 'age'), 0)
        AND r.at >= COALESCE((SELECT MAX(at) FROM chat_reports c WHERE c.uid = u.id AND c.reason = 'young'), 0))`;
    args.push(now() - 365 * 86400, now() - 365 * 86400);
  }
  return { where, args };
}

/** One word for each listed player's state (Admin › Accounts' Status column): banned, held, muted, flagged, age signs,
 *  empty guest or fine. A few queries for the ≤ 50 ids on the page, matched in code (no per-row subqueries). */
async function playerStatus(db: D1Database, rows: { id: string; username: string | null; banned: number; plays: number }[]): Promise<Map<string, string>> {
  const out = new Map<string, string>();
  const ids = rows.map((r) => r.id);
  const muted = new Map<string, string>();
  const flagged = new Set<string>();
  const signAt = new Map<string, number>();
  const decidedAt = new Map<string, number>();
  if (ids.length) {
    const marks = ids.map(() => "?").join(",");
    const year = now() - 365 * 86400;
    const safe = async <T,>(sql: string, ...a: (string | number)[]) => {
      try {
        return (await db.prepare(sql).bind(...a).all<T>()).results ?? [];
      } catch {
        return [] as T[];
      }
    };
    const [mutes, reviews, ageLines, ageReports] = await Promise.all([
      safe<{ uid: string; kind: string }>(`SELECT uid, kind FROM chat_mutes WHERE uid IN (${marks}) AND until > ?`, ...ids, now()),
      safe<{ uid: string; kind: string; at: number }>(
        `SELECT uid, kind, at FROM account_reviews WHERE uid IN (${marks}) AND kind IN ('flag', 'unflag', 'young', 'ask', 'clear') ORDER BY at, id`,
        ...ids,
      ),
      safe<{ uid: string; at: number }>(`SELECT uid, MAX(at) AS at FROM chat_log WHERE uid IN (${marks}) AND flag = 'age' AND at >= ? GROUP BY uid`, ...ids, year),
      safe<{ uid: string; at: number }>(`SELECT uid, MAX(at) AS at FROM chat_reports WHERE uid IN (${marks}) AND reason = 'young' AND at >= ? GROUP BY uid`, ...ids, year),
    ]);
    for (const x of mutes) muted.set(x.uid, x.kind === "held" ? "held" : "muted");
    for (const x of reviews) {
      if (x.kind === "flag") flagged.add(x.uid);
      else if (x.kind === "unflag") flagged.delete(x.uid);
      else decidedAt.set(x.uid, Math.max(decidedAt.get(x.uid) ?? 0, x.at));
    }
    for (const x of [...ageLines, ...ageReports]) signAt.set(x.uid, Math.max(signAt.get(x.uid) ?? 0, x.at));
  }
  for (const r of rows) {
    const sign = signAt.get(r.id);
    out.set(
      r.id,
      r.banned
        ? "banned"
        : muted.get(r.id) ??
            (flagged.has(r.id) ? "flagged" : sign && (decidedAt.get(r.id) ?? -1) < sign ? "agesigns" : !r.username && !r.plays ? "empty" : "fine"),
    );
  }
  return out;
}

const EMPTY_GUESTS_SQL = (() => {
  const from = "FROM users u WHERE u.username IS NULL AND u.banned = 0 AND u.seen_at < ? AND NOT EXISTS (SELECT 1 FROM scores s WHERE s.user_id = u.id)";
  return { count: `SELECT COUNT(*) AS n ${from}`, ids: `SELECT u.id ${from}` };
})();

const SCHEMA = [
  // Football Grid: how many people named each player in each square of a day's grid (rarity). No people, only counts.
  `CREATE TABLE IF NOT EXISTS fgrid_picks (day TEXT NOT NULL, cell INTEGER NOT NULL, p INTEGER NOT NULL, n INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (day, cell, p))`,
  `CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    username TEXT UNIQUE COLLATE NOCASE,
    pass_hash TEXT,
    pass_salt TEXT,
    hat TEXT NOT NULL DEFAULT 'none',
    level INTEGER NOT NULL DEFAULT 1,
    profile TEXT,
    profile_at INTEGER,
    created_at INTEGER NOT NULL,
    seen_at INTEGER NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS sessions (
    token_hash TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    created_at INTEGER NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS sessions_user ON sessions(user_id)`,
  `CREATE TABLE IF NOT EXISTS scores (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id TEXT NOT NULL,
    game TEXT NOT NULL,
    mode TEXT NOT NULL,
    score INTEGER NOT NULL,
    won INTEGER NOT NULL,
    day TEXT NOT NULL,
    created_at INTEGER NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS scores_board ON scores(game, mode, day, score)`,
  `CREATE INDEX IF NOT EXISTS scores_user ON scores(user_id, created_at)`,
  `CREATE TABLE IF NOT EXISTS attempts (
    key TEXT NOT NULL,
    at INTEGER NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS attempts_key ON attempts(key, at)`,
  `CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL,
    updated_at INTEGER NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS scores_time ON scores(created_at)`,
  // Site-wide leaderboard: each player's XP at the start of a week (base) and now (xp). Points this week = xp - base.
  `CREATE TABLE IF NOT EXISTS xp_weeks (
    user_id TEXT NOT NULL,
    week TEXT NOT NULL,
    base INTEGER NOT NULL,
    xp INTEGER NOT NULL,
    PRIMARY KEY (user_id, week)
  )`,
  `CREATE INDEX IF NOT EXISTS xp_weeks_week ON xp_weeks(week)`,
  // A game's own save for a signed-in account, so progress follows the player between devices (src/lib/cloudSave.ts).
  `CREATE TABLE IF NOT EXISTS game_saves (
    user_id TEXT NOT NULL,
    game TEXT NOT NULL,
    data TEXT NOT NULL,
    at INTEGER NOT NULL,
    PRIMARY KEY (user_id, game)
  )`,
  // Anonymous daily counters: no user, no IP, nothing personal.
  `CREATE TABLE IF NOT EXISTS counters (
    day TEXT NOT NULL,
    page TEXT NOT NULL,
    kind TEXT NOT NULL,
    locale TEXT NOT NULL,
    device TEXT NOT NULL,
    n INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (day, page, kind, locale, device)
  )`,
];

// Games sent in through the developers page, for the owner to review in /admin.
const DEV_SCHEMA = [
  `CREATE TABLE IF NOT EXISTS game_submissions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    play_url TEXT NOT NULL,
    source_url TEXT,
    category TEXT NOT NULL,
    languages TEXT NOT NULL,
    locale TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'new',
    created_at INTEGER NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS game_submissions_time ON game_submissions(created_at)`,
  // Embedded games: loads per day, game and embedding site. Websites only, nothing about players.
  // "host" holds the site's registrable domain (example.co.uk), or "?" when the site hides its address.
  `CREATE TABLE IF NOT EXISTS embed_counters (
    day TEXT NOT NULL,
    game TEXT NOT NULL,
    host TEXT NOT NULL,
    n INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (day, game, host)
  )`,
  // Each site and game: when it was first and last seen, all-time loads, and the last full hostname.
  `CREATE TABLE IF NOT EXISTS embed_sites (
    site TEXT NOT NULL,
    game TEXT NOT NULL,
    first_seen INTEGER NOT NULL,
    last_seen INTEGER NOT NULL,
    loads INTEGER NOT NULL DEFAULT 0,
    host TEXT NOT NULL,
    PRIMARY KEY (site, game)
  )`,
  `CREATE INDEX IF NOT EXISTS embed_sites_seen ON embed_sites(last_seen)`,
  // Sites the owner archived in /admin (hidden from the lists until they load a game again).
  `CREATE TABLE IF NOT EXISTS embed_site_state (
    site TEXT PRIMARY KEY,
    archived_at INTEGER
  )`,
  EMBED_BLOCKS_SCHEMA,
  // One-time "choose a new password" links made in Admin › Accounts (owners only): only the SHA-256 of the token is kept.
  `CREATE TABLE IF NOT EXISTS pass_resets (
    token_hash TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    created_by TEXT NOT NULL,
    created_at INTEGER NOT NULL,
    expires_at INTEGER NOT NULL,
    used_at INTEGER
  )`,
  `CREATE INDEX IF NOT EXISTS pass_resets_user ON pass_resets(user_id)`,
  // What an owner changed on a player's account (password link, score edits, XP, badges, rewards), shown in the player's drawer.
  `CREATE TABLE IF NOT EXISTS admin_log (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    at INTEGER NOT NULL,
    actor TEXT NOT NULL,
    user_id TEXT NOT NULL,
    action TEXT NOT NULL,
    detail TEXT NOT NULL DEFAULT ''
  )`,
  `CREATE INDEX IF NOT EXISTS admin_log_user ON admin_log(user_id, at)`,
  ...VISITOR_SCHEMA,
  ...ANALYTICS_SCHEMA,
  ...ACCOUNT_SCHEMA,
];
const SUBMISSION_CATEGORIES = new Set(["puzzle", "word", "board", "cards", "arcade", "other"]);
const SUBMISSION_STATUSES = new Set(["new", "reviewing", "accepted", "declined"]);

const PUSH_SCHEMA = `CREATE TABLE IF NOT EXISTS push_subs (
    endpoint TEXT PRIMARY KEY,
    locale TEXT NOT NULL,
    tz INTEGER NOT NULL,
    last_day TEXT,
    created_at INTEGER NOT NULL,
    fails INTEGER NOT NULL DEFAULT 0
  )`;

const EVENT_KINDS = new Set(["view", "start", "finish"]);
const PAGES = new Set(["streetfootball", "hidden", "home", "duet", "me", "leaderboard", "cat-board", "cat-cards", "cat-puzzle", "cat-word", "cat-arcade", "battleship", "solitaire", "spider", "freecell", "mahjong", "2048", "minesweeper", "sudoku", "wordsearch", "crossword", "snake", "tictactoe", "connect4", "gomoku", "koikoi", "daifugo", "tarot", "karuta", "shogi", "go", "chess", "bubbleshooter", "blockpuzzle", "checkers", "jigsaw", "wordguess", "lingle", "wordquad", "flags", "mapquiz", "reversi", "isolation", "goose", "towerdefense", "dirtflip", "ludo", "watersort", "nonograms", "starbattle", "wordhive", "tangram", "fruitmerge", "applegame", "spotdiff", "reaction", "typing", "maze", "hardest", "puddle", "starseed", "candycounter", "lanternnight", "wordchain", "wordtiles", "stop", "colorbynumber", "colorlines", "footballgrid", "guessfootballer", "footballbingo", "footballquiz", "gkquiz", "goalkeeper", "yutnori", "janggi", "dominoes", "spacerocks", "minigolf", "pool", "penalty", "brickbreaker", "pinball", "whackamole", "fireworks", "airhockey", "dinorun", "pingpong", "tabletennis", "drift", "rooftop", "stickragdoll", "scribble", "armory", "mancala", "scramble", "groups", "hearts", "crazyeights", "spades", "pyramid", "belote", "klaverjassen", "toepen", "plump", "chinesecheckers", "batak", "farkle", "okey", "okey101", "wordladder", "rivercrossing", "golf", "tripeaks", "backgammon", "hangman", "yatzy", "dotsandboxes", "cribbage", "memory", "pinochle", "shutthebox", "morris", "truco", "burraco", "scala40", "machiavelli", "briscola", "scopa", "tressette", "thisorthat", "drawtogether", "hopsketch", "xmasquiz", "bingo", "datenight", "deepquestions", "fallinlove", "firstdate", "flirty", "hottakes", "knowme", "longdistance", "memories", "mostlikely", "neverhaveiever", "redgreen", "truthordare", "wouldyourather", "lovelanguage", "compatibility", "twentyone", "lovetester", "minddial", "mash", "fortune", "coupleshow", "twotruths", "escaperoom", "heartstring", "cindercove", "huddleup", "goosquad", "kitefight", "fireflychoir", "shadowtag", "dominorush", "threelegged", "seesaw", "daily", "couples", "christmas", "newyear", "valentine", "parkour", "io", "friends", "twoplayer", "idle", "guide", "guides", "legal", "contribute", "developers"]);
const LOCALES = new Set(["en", "es", "pt", "tr", "fr", "de", "pl", "it", "nl", "sv", "ja", "ko"]);

/** Columns added after launch; each is applied once and ignored if present. */
const MIGRATIONS = [`ALTER TABLE push_subs ADD COLUMN fails INTEGER NOT NULL DEFAULT 0`, `ALTER TABLE push_subs ADD COLUMN off INTEGER NOT NULL DEFAULT 0`, `ALTER TABLE game_submissions ADD COLUMN note TEXT`, `ALTER TABLE game_submissions ADD COLUMN reviewed_at INTEGER`, `ALTER TABLE embed_sites ADD COLUMN how TEXT NOT NULL DEFAULT 'ref'`, `ALTER TABLE embed_site_state ADD COLUMN partner INTEGER NOT NULL DEFAULT 0`, `ALTER TABLE embed_site_state ADD COLUMN reviewed_at INTEGER`, `ALTER TABLE users ADD COLUMN wall INTEGER NOT NULL DEFAULT 0`, `ALTER TABLE users ADD COLUMN banned INTEGER NOT NULL DEFAULT 0`, `ALTER TABLE users ADD COLUMN country TEXT`, ...ANALYTICS_MIGRATIONS, ...INSIGHTS_MIGRATIONS, ...SUPPORT_MIGRATIONS, ...SOCIAL_MIGRATIONS, ...AUTH_MIGRATIONS];

/** Ad placements the site knows how to render; the admin portal switches them on and off. */

/** Games whose leaderboard ranks by best score; the rest rank by wins against Hops. */
// the same lists the site uses (src/lib/boardGames.ts), so a game can't have a board here and not there (Pool and Tressette did, 17 Nov 2026)
const SCORE_GAMES = new Set<string>(scoreGames);
const VS_GAMES = new Set<string>(vsGames);
// solo and party: Memory / Shut the Box solo games, the Christmas Quiz solo and party, Mini Golf's party (17 Nov 2026: their
// scores used to be refused, so their boards were always empty); stars: Heartstring and Seesaw (stars collected); time: Escape Room
// (seconds, the fewest first)
/** Typing Practice: the highest believable speed, keystrokes a minute (also checked in the game before it records). */
const TYPING_MAX = 1800;
const MODES = new Set(["easy", "medium", "hard", "daily", "solo", "party", "stars", "time", "ms", "endless"]);
/** Games whose every board is a time (fewest seconds first): Maze ranks the fastest escape on each size and the Daily, Spot the Difference the fastest level. */
/** Games whose browser posts their Online board (a rival who looks like a player: `browserOnline` in boardGames). */
const BOT_ONLINE = new Set<string>(browserOnline);
const TIME_GAMES = new Set(["maze", "spotdiff", "hidden", "colorbynumber", "arrowwords"]);
/** Games whose Daily board alone is a time (fewest seconds first); their other boards are scores or stars. */
const DAILY_TIME_GAMES = new Set(["dirtflip"]);
const MAX_SCORE = 1_000_000;
const GUEST_WORDS = [
  "Lily",
  "Pebble",
  "Ripple",
  "Reed",
  "Splash",
  "Lotus",
  "Comet",
  "Mango",
  "Pixel",
  "Drift",
  "Breeze",
  "Maple",
  "Otter",
  "Kiwi",
  "Nova",
  "Puddle",
];

let ready = false;

/**
 * Every fresh server copy used to re-run the whole schema (CREATE … IF NOT EXISTS + every ALTER) before answering:
 * ~13 round trips to D1, ~1,700 times a day. When the path to D1 slowed down (19 Nov 2026) that became 10–20 s
 * stalls on sign-in, guests and tables. Now the copy reads one fingerprint of the schema lists and skips the
 * set-up when it matches. The fingerprint is made from the SQL itself, so adding a table or column changes it
 * and the next copy runs the set-up once: nothing to remember to bump.
 */
const ALL_SCHEMA = [...SCHEMA, PUSH_SCHEMA, STAFF_SCHEMA, SPONSOR_SCHEMA, ...DEV_SCHEMA, ...REPORT_SCHEMA, ...HEALTH_SCHEMA, ...INSIGHTS_SCHEMA, ...SUPPORT_SCHEMA, ...NOTICE_SCHEMA, ...SOCIAL_SCHEMA, ...AUTH_SCHEMA, ...LEAGUE_SCHEMA];
let printMemo: Promise<string> | null = null;
function schemaPrint() {
  printMemo ??= crypto.subtle
    .digest("SHA-256", new TextEncoder().encode(JSON.stringify([ALL_SCHEMA, MIGRATIONS, "xp-v1"])))
    .then((d) => Array.from(new Uint8Array(d), (b) => b.toString(16).padStart(2, "0")).join(""));
  return printMemo;
}
async function schemaUpToDate(db: D1Database) {
  try {
    const row = await db.prepare("SELECT value FROM settings WHERE key = 'schema_fp'").first<{ value: string }>();
    return row?.value === (await schemaPrint());
  } catch {
    return false; // no settings table yet: run the set-up
  }
}

/**
 * Admins also get an HttpOnly cookie scoped to /admin, so the server can refuse
 * to serve the admin page itself to anyone else (functions/admin/_middleware.ts).
 */
const adminCookie = (token: string) => ({ "set-cookie": `gl_admin=${token}; Path=/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=2592000` });
const clearAdminCookie = { "set-cookie": "gl_admin=; Path=/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=0" };
const bearer = (req: Request) => (req.headers.get("authorization") ?? "").replace(/^Bearer /, "");

const now = () => Math.floor(Date.now() / 1000);
/** The rival's newest best this week that tops yours in the same game and board ("Lina beat your Space Rocks best"):
 * score boards only (higher is better), never vs, online or time boards. Two indexed queries on scores_user. */
async function rivalBeat(db: D1Database, rival: string, me: string): Promise<{ game: string; score: number } | null> {
  const theirs = ((await db
    .prepare(`SELECT game, mode, MAX(score) AS s, MAX(created_at) AS at FROM scores WHERE user_id = ? AND created_at > ? GROUP BY game, mode ORDER BY at DESC LIMIT 12`)
    .bind(rival, now() - 7 * 86_400)
    .all()).results ?? []) as { game: string; mode: string; s: number }[];
  const fit = theirs.filter((r) => SCORE_GAMES.has(r.game) && !VS_GAMES.has(r.game) && !TIME_GAMES.has(r.game) && r.mode !== "online" && r.mode !== "time" && r.mode !== "ms" && !serverBoards[r.game]?.includes(r.mode));
  if (!fit.length) return null;
  const games = [...new Set(fit.map((r) => r.game))].slice(0, 12);
  const mine = ((await db
    .prepare(`SELECT game, mode, MAX(score) AS s FROM scores WHERE user_id = ? AND game IN (${games.map(() => "?").join(",")}) GROUP BY game, mode`)
    .bind(me, ...games)
    .all()).results ?? []) as { game: string; mode: string; s: number }[];
  for (const r of fit) {
    const b = mine.find((x) => x.game === r.game && x.mode === r.mode);
    if (b && r.s > b.s) return { game: r.game, score: r.s };
  }
  return null;
}

const utcDay = (t = Date.now()) => new Date(t).toISOString().slice(0, 10);
/** Monday (UTC) of the week holding t: the site-wide leaderboard's week. */
const weekKey = (t = Date.now()) => {
  const d = new Date(t);
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  return d.toISOString().slice(0, 10);
};
/** A jump bigger than this in one save (a sign-in merging another device, a tampered profile) doesn't count as points this week. */
const WEEK_JUMP = 10_000;
/** Only people with an account show on leaderboards (Shoaib, 14 Nov 2026); guests are invited to sign up. */
const ON_BOARDS = "username IS NOT NULL AND banned = 0";
const ON_BOARDS_U = "u.username IS NOT NULL AND u.banned = 0";
/** Content rule (9 Nov 2026): that country's name or flag is never shown, so it has no row or flag on the boards. */
const HIDDEN_COUNTRIES = "'IL'";
const shownCountry = (c: string | null) => (c && c !== "IL" ? c : null);

function json(
  data: unknown,
  status = 200,
  headers: Record<string, string> = {},
) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      ...headers,
    },
  });
}
const fail = (status: number, error: string) => json({ error }, status);
/** The admin's period in days: the four presets, or a custom start (the admin's "Custom", 1 Dec 2026) up to a year back. */
const rangeOf = (v: string | null, fallback: number) => {
  const n = Number(v ?? fallback);
  return Number.isInteger(n) && n >= 1 && n <= 365 ? n : fallback;
};

function b64url(bytes: ArrayBuffer | Uint8Array) {
  const u = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  let s = "";
  for (const b of u) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function randomToken(n = 32) {
  return b64url(crypto.getRandomValues(new Uint8Array(n)));
}
async function sha256hex(text: string) {
  const d = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)));
  return [...d].map((x) => x.toString(16).padStart(2, "0")).join("");
}
async function sha256(text: string) {
  return b64url(
    await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)),
  );
}
async function hashPassword(password: string, salt: string) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const bits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      hash: "SHA-256",
      salt: new TextEncoder().encode(salt),
      iterations: 100_000,
    },
    key,
    256,
  );
  return b64url(bits);
}
function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

function cleanName(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const name = raw.normalize("NFC").replace(/\s+/g, " ").trim();
  if (name.length < 2 || name.length > 20) return null;
  // letters (any script), numbers, spaces and a few separators
  if (!/^[\p{L}\p{N} _.\-']+$/u.test(name)) return null;
  return nameAllowed(name) ? name : null;
}
function cleanUsername(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const u = raw.trim();
  return /^[A-Za-z0-9_]{3,20}$/.test(u) && nameAllowed(u) ? u : null;
}

/** Free text from a form: NFC, no control characters (newlines kept if `multiline`), trimmed, within limits. */
function cleanText(raw: unknown, min: number, max: number, multiline = false): string | null {
  if (typeof raw !== "string") return null;
  let t = raw.normalize("NFC").replace(/\r\n?/g, "\n");
  t = multiline ? t.replace(/[^\P{Cc}\n]/gu, "").replace(/\n{3,}/g, "\n\n") : t.replace(/\p{Cc}/gu, " ").replace(/\s+/g, " ");
  t = t.trim();
  return t.length >= min && t.length <= max ? t : null;
}
function cleanEmail(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const e = raw.trim();
  return e.length <= 254 && /^[^\s@<>()",;:\\]+@[^\s@<>()",;:\\]+\.[A-Za-z]{2,}$/.test(e) ? e : null;
}
/** An https link to a public-looking host, without credentials, at most 300 characters. */
/**
 * Whether a submitted repository can be opened by anyone: false when the host says it isn't there (404/410) or sends a
 * visitor to sign in (a private repository), null when we can't tell (timeout, host down): those go on to review.
 */
async function repoReachable(url: string): Promise<boolean | null> {
  try {
    const res = await fetch(url, { method: "GET", redirect: "manual", signal: AbortSignal.timeout(4000), headers: { "user-agent": "GameLake submission check (+https://gamelake.com/developers/)" } });
    res.body?.cancel().catch(() => {});
    if (res.status === 404 || res.status === 410) return false;
    if (res.status >= 300 && res.status < 400 && /sign_in|login|signin/i.test(res.headers.get("location") ?? "")) return false;
    return res.ok || (res.status >= 300 && res.status < 400) ? true : null;
  } catch {
    return null;
  }
}

function cleanHttpsUrl(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const v = raw.trim();
  if (v.length > 300) return null;
  try {
    const u = new URL(v);
    if (u.protocol !== "https:" || u.username || u.password) return null;
    if (!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(u.hostname)) return null;
    return u.toString();
  } catch {
    return null;
  }
}
const badField = (field: string) => json({ error: "bad_field", field }, 400);

async function body<T>(req: Request, max = 16_384): Promise<Partial<T>> {
  const len = Number(req.headers.get("content-length") ?? 0);
  if (len > max) throw new Error("too large");
  const text = await req.text();
  if (text.length > max) throw new Error("too large");
  if (!text) return {};
  const v = JSON.parse(text) as unknown;
  return v && typeof v === "object" ? (v as Partial<T>) : {};
}

async function currentUser(db: D1Database, req: Request): Promise<User | null> {
  const auth = req.headers.get("authorization") ?? "";
  const m = /^Bearer ([A-Za-z0-9_-]{20,100})$/.exec(auth);
  if (!m) return null;
  const row = await db
    .prepare(
      "SELECT u.id, u.name, u.username, u.banned, u.hat, u.level, u.created_at, u.country, s.created_at AS sess_at FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ? AND (u.username IS NULL OR s.created_at > ?)",
    )
    .bind(await sha256(m[1]), sessionCutoff())
    .first<User>();
  return row ?? null;
}

async function newSession(db: D1Database, userId: string) {
  const token = randomToken();
  await db
    .prepare(
      "INSERT INTO sessions (token_hash, user_id, created_at) VALUES (?, ?, ?)",
    )
    .bind(await sha256(token), userId, now())
    .run();
  return token;
}

/**
 * Public data that is the same for everyone (leaderboard rows, site config) is kept in this data centre's edge cache
 * for a few seconds, so most visitors get an answer without waiting on the database at all. The key is a made-up URL
 * on our own site; the stored copy is internal (it may hold ids) and never goes to a browser as it is.
 */
async function edgeCached<T>(ctx: EventContext<Env, string, unknown>, key: string, ttl: number, make: () => Promise<T>): Promise<T> {
  const cache = (caches as unknown as { default?: Cache }).default;
  const req = new Request(new URL(`/api/_c/${key}`, ctx.request.url).toString());
  if (cache) {
    try {
      const hit = await cache.match(req);
      if (hit) return (await hit.json()) as T;
    } catch {
      /* no cache here (local dev): work it out */
    }
  }
  const data = await make();
  if (cache) {
    const res = new Response(JSON.stringify(data), { headers: { "content-type": "application/json", "cache-control": `public, max-age=${ttl}` } });
    ctx.waitUntil(cache.put(req, res).catch(() => {}));
  }
  return data;
}

/** Sliding-window limit stored in D1; returns false once `max` hits happen within `windowSec`. */
async function allow(
  db: D1Database,
  key: string,
  max: number,
  windowSec: number,
) {
  // Keys often hold an IP address: store only a hash of the key (kept 24 hours), never the address itself.
  key = (await sha256hex(`rl|${key}`)).slice(0, 32);
  const since = now() - windowSec;
  const row = await db
    .prepare("SELECT COUNT(*) AS n FROM attempts WHERE key = ? AND at > ?")
    .bind(key, since)
    .first<{ n: number }>();
  if ((row?.n ?? 0) >= max) return false;
  await db.batch([
    db.prepare("INSERT INTO attempts (key, at) VALUES (?, ?)").bind(key, now()),
    db.prepare("DELETE FROM attempts WHERE at < ?").bind(now() - 86_400),
  ]);
  return true;
}

/** Everything stored about one account, removed together (account deletion, admin delete). Contributions stay
 *  (they are text people sent in for the site) but lose the link to the account. */
function deleteUserRows(db: D1Database, id: string) {
  return [
    db.prepare("DELETE FROM scores WHERE user_id = ?").bind(id),
    db.prepare("DELETE FROM sessions WHERE user_id = ?").bind(id),
    db.prepare("DELETE FROM xp_weeks WHERE user_id = ?").bind(id),
    db.prepare("DELETE FROM game_saves WHERE user_id = ?").bind(id),
    db.prepare("DELETE FROM staff WHERE user_id = ?").bind(id),
    db.prepare("DELETE FROM pass_resets WHERE user_id = ?").bind(id),
    db.prepare("DELETE FROM admin_log WHERE user_id = ?").bind(id),
    db.prepare("UPDATE contributions SET user_id = NULL WHERE user_id = ?").bind(id),
    db.prepare("DELETE FROM rounds WHERE sid IN (SELECT sid FROM visits WHERE uid = ?)").bind(id),
    db.prepare("DELETE FROM visit_acts WHERE sid IN (SELECT sid FROM visits WHERE uid = ?)").bind(id),
    db.prepare("DELETE FROM visits WHERE uid = ?").bind(id),
    ...deleteSupportRows(db, id),
    ...deleteSocialRows(db, id),
    ...deleteLeagueRows(db, id),
    ...deleteAuthRows(db, id),
    db.prepare("DELETE FROM users WHERE id = ?").bind(id),
  ];
}

const publicUser = (u: User) => ({
  id: u.id,
  name: u.name,
  username: u.username,
  claimed: !!u.username,
  hat: u.hat,
  level: u.level,
});

/** Games whose own save follows the account (src/lib/cloudSave.ts), the largest save kept and the shortest gap between writes. */
const SAVE_GAMES = new Set(["puddle", "starseed", "candycounter", "lanternnight", "scribble", "armory"]);
const SAVE_MAX = 6000;
// a stampbook keeps up to 30 drawings (packed to ~4 characters a point), so it gets more room than an idle game's numbers
const SAVE_MAX_FOR: Record<string, number> = { scribble: 48000 };
const SAVE_GAP_S = 10;

/** XP never shrinks and badges / owner gifts (`ach`) are never lost when a device saves an older profile. */
function keepGrown(incoming: unknown, storedText: string | null, storedXp: number) {
  if (!incoming || typeof incoming !== "object") return;
  const p = incoming as { xp?: unknown; ach?: unknown };
  if (typeof p.xp === "number" && Number.isFinite(p.xp) && p.xp < storedXp) p.xp = storedXp;
  if (!storedText) return;
  try {
    const s = JSON.parse(storedText) as { ach?: unknown };
    if (s.ach && typeof s.ach === "object") p.ach = { ...(s.ach as object), ...(p.ach && typeof p.ach === "object" ? (p.ach as object) : {}) };
  } catch {
    /* an unreadable stored profile is simply replaced */
  }
}

/** Badges an owner may give (the achievement ids) and rewards (`kind:id`, not the starters everyone has). */
const BADGE_IDS = new Set<string>(TITLE_ACH);
const GIFT_IDS = new Set(REWARDS.filter((r) => !("start" in r.unlock)).map((r) => `${r.kind}:${r.id}`));
const RESET_HOURS = 24;

function profileColumns(
  profile: unknown,
): { hat: string; level: number; xp: number; text: string } | null {
  if (!profile || typeof profile !== "object") return null;
  const text = JSON.stringify(profile);
  if (text.length > 8_000) return null;
  const p = profile as { xp?: unknown; ach?: unknown; eq?: unknown; ev?: unknown };
  // same curve as the client: 150 + 90 per level
  let xp =
    typeof p.xp === "number" && Number.isFinite(p.xp)
      ? Math.max(0, Math.min(p.xp, 10_000_000))
      : 0;
  const total = Math.floor(xp);
  let level = 1;
  while (xp >= 150 + (level - 1) * 90) {
    xp -= 150 + (level - 1) * 90;
    level++;
  }
  // the `hat` column now holds what others see of you: "frame~title" (src/lib/rewards.ts), only rewards you own
  const ach = p.ach && typeof p.ach === "object" ? (p.ach as Record<string, unknown>) : {};
  const eq = p.eq && typeof p.eq === "object" ? (p.eq as Record<string, string>) : null;
  const ev = p.ev && typeof p.ev === "object" ? (p.ev as Record<string, string[]>) : null;
  const hat = flairCode(cleanEquip(eq, { level, ach, ev }));
  return { hat, level, xp: total, text };
}

/** League prize XP into the saved profile (like an owner's gift: the week's XP base moves with it). */
async function grantXp(db: D1Database, id: string, xp: number) {
  const target = await db.prepare("SELECT profile FROM users WHERE id = ?").bind(id).first<{ profile: string | null }>();
  if (!target) return;
  let p: Record<string, unknown> = {};
  try {
    p = target.profile ? (JSON.parse(target.profile) as Record<string, unknown>) : {};
  } catch {
    p = {};
  }
  p.xp = Math.max(0, Number(p.xp) || 0) + xp;
  const cols = profileColumns(p);
  if (!cols) return;
  await db.batch([
    db.prepare("UPDATE users SET profile = ?, profile_at = ?, hat = ? || CASE WHEN sup = 1 THEN '~s' ELSE '' END, level = ?, xp = ? WHERE id = ?").bind(cols.text, now(), cols.hat, cols.level, cols.xp, id),
    db.prepare("UPDATE xp_weeks SET base = base + ?, xp = xp + ? WHERE user_id = ? AND week = ?").bind(xp, xp, id, weekKey()),
  ]);
}

export const onRequest: PagesFunction<Env> = async (ctx) => {
  const { request: req, env } = ctx;
  const primary = env.DB;
  if (!primary) return fail(503, "accounts_offline");
  // the start-up schema check and set-up always talk to the primary. A server copy that starts fresh first asks this
  // data centre's cache whether this exact schema was already confirmed (the key is the schema's print, so new code
  // with new tables never matches an old answer), which saves a trip to the primary on most cold starts.
  const schemaKey = ready ? null : new Request(new URL(`/api/_c/schema/${await schemaPrint()}`, req.url).toString());
  const edge = (caches as unknown as { default?: Cache }).default;
  if (!ready && schemaKey && edge) ready = !!(await edge.match(schemaKey).catch(() => undefined));
  if (!ready) {
    ready = await schemaUpToDate(primary);
    if (ready && schemaKey && edge) ctx.waitUntil(edge.put(schemaKey, new Response("ok", { headers: { "cache-control": "public, max-age=86400" } })).catch(() => {}));
  }
  if (!ready) {
    const db = primary;
    await db.batch(ALL_SCHEMA.map((s) => db.prepare(s)));
    for (const m of MIGRATIONS) {
      try {
        await db.prepare(m).run();
      } catch {
        /* already applied */
      }
    }
    try {
      // total XP as its own column for the site-wide leaderboard; filled once from the saved profiles
      await db.prepare(`ALTER TABLE users ADD COLUMN xp INTEGER NOT NULL DEFAULT 0`).run();
      await db
        .prepare(`UPDATE users SET xp = MIN(10000000, MAX(0, CAST(COALESCE(json_extract(profile, '$.xp'), 0) AS INTEGER))) WHERE profile IS NOT NULL`)
        .run();
    } catch {
      /* already there */
    }
    await migrateEmbedSites(db);
    await migrateCounters(db).catch(() => {});
    await db
      .prepare("INSERT INTO settings (key, value, updated_at) VALUES ('schema_fp', ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at")
      .bind(await schemaPrint(), now())
      .run();
    ready = true;
  }

  const url = new URL(req.url);
  const path = url.pathname.replace(/^\/api\/?/, "").replace(/\/$/, "");
  const method = req.method;
  // Reads may come from a nearby read-only copy of D1 (server/d1session.ts); writes, admin and the cron key stay on the
  // primary. The bookmark that comes back keeps a player's own latest writes in view on their next call.
  const session = openSession(primary, req, dbUse(path, method));
  const res = await handle(ctx, session.db, url, path, method);
  return withBookmark(res, session);
};

async function handle(ctx: EventContext<Env, string, unknown>, db: D1Database, url: URL, path: string, method: string): Promise<Response> {
  const { request: req, env } = ctx;
  const ip = req.headers.get("cf-connecting-ip") ?? "local";

  // Only same-origin browsers may write.
  if (method !== "GET") {
    const origin = req.headers.get("origin");
    if (origin && origin !== url.origin) return fail(403, "bad_origin");
  }

  try {
    // ---- guest -------------------------------------------------------------
    if (path === "guest" && method === "POST") {
      if (!(await allow(db, `guest:${ip}`, 30, 3600)))
        return fail(429, "slow_down");
      const id = crypto.randomUUID();
      const name = `${GUEST_WORDS[Math.floor(Math.random() * GUEST_WORDS.length)]}${100 + Math.floor(Math.random() * 900)}`;
      await db
        .prepare(
          "INSERT INTO users (id, name, created_at, seen_at, country) VALUES (?, ?, ?, ?, ?)",
        )
        .bind(id, name, now(), now(), playerCountry(req))
        .run();
      const token = await newSession(db, id);
      return json({
        token,
        user: {
          id,
          name,
          username: null,
          claimed: false,
          hat: "none",
          level: 1,
        },
        profile: null,
      });
    }

    // ---- one-time password links (Admin › Accounts, owners only) ----------------------------
    if ((path === "reset/check" || path === "reset") && method === "POST") {
      if (!(await allow(db, `reset:${ip}`, 20, 3600))) return fail(429, "slow_down");
      const b = await body<{ token: string; password: string; keep?: boolean }>(req);
      const tok = typeof b.token === "string" && /^[A-Za-z0-9_-]{30,80}$/.test(b.token) ? b.token : null;
      if (!tok) return fail(400, "bad_link");
      const hash = await sha256(tok);
      const row = await db
        .prepare(
          `SELECT r.user_id, u.username, u.banned FROM pass_resets r JOIN users u ON u.id = r.user_id
           WHERE r.token_hash = ? AND r.used_at IS NULL AND r.expires_at > ?`,
        )
        .bind(hash, now())
        .first<{ user_id: string; username: string | null; banned: number }>();
      if (!row || !row.username || row.banned) return fail(404, "bad_link");
      if (path === "reset/check") return json({ ok: true, username: row.username });
      if (typeof b.password !== "string" || b.password.length < 8 || b.password.length > 200) return fail(400, "bad_password");
      const salt = randomToken();
      // used first, so the same link can't be spent twice by two requests at once
      const spent = await db.prepare("UPDATE pass_resets SET used_at = ? WHERE token_hash = ? AND used_at IS NULL").bind(now(), hash).run();
      if (!spent.meta.changes) return fail(404, "bad_link");
      await db.batch([
        db.prepare("UPDATE users SET pass_hash = ?, pass_salt = ? WHERE id = ?").bind(await hashPassword(b.password, salt), salt, row.user_id),
        // every other device is signed out (unless the person untick "Sign me out on other devices"); this one signs in below
        ...(b.keep === true ? [] : [db.prepare("DELETE FROM sessions WHERE user_id = ?").bind(row.user_id)]),
        db.prepare("INSERT INTO admin_log (at, actor, user_id, action, detail) VALUES (?, ?, ?, 'reset_used', '')").bind(now(), row.username, row.user_id),
      ]);
      const u = await db.prepare("SELECT id, name, username, hat, level, created_at, profile, profile_at FROM users WHERE id = ?").bind(row.user_id).first<User & { profile: string | null; profile_at: number | null }>();
      if (!u) return fail(404, "bad_link");
      const token = await newSession(db, u.id);
      const team = await staffFor(db, env.ADMIN_USERNAMES, u);
      return json(
        { token, user: { ...publicUser(u), ...(team ? { staff: team.role } : {}) }, profile: u.profile ? JSON.parse(u.profile) : null, profileAt: u.profile_at },
        200,
        team ? adminCookie(token) : clearAdminCookie,
      );
    }

    // ---- sign in with Google / Discord, and "Forgot password?" (server/auth.ts) ----------------
    if (path === "auth/start" && method === "POST") {
      if (!(await allow(db, `auth:${ip}`, 30, 3600))) return fail(429, "slow_down");
      const b = await body<{ provider: string; back: string; link: boolean }>(req);
      if (!isProvider(b.provider)) return fail(400, "bad_provider");
      if (!providerReady(env as AuthEnv, b.provider)) return fail(503, "not_ready");
      const me = await currentUser(db, req);
      if (me?.banned) return fail(403, "banned");
      const link = b.link === true;
      if (link && !me?.username) return fail(403, "needs_account");
      return json({ url: await startAuth(db, env as AuthEnv, url.origin, b.provider, link ? "link" : "in", me?.id ?? "", authBack(b.back)) });
    }
    const ab = /^auth\/(google|discord)\/back$/.exec(path);
    if (ab && method === "GET") {
      const p = ab[1] as "google" | "discord";
      const to = !providerReady(env as AuthEnv, p) || !(await allow(db, `auth-back:${ip}`, 30, 3600)) ? "/me/#gl-auth-err=failed" : await finishAuth(db, env as AuthEnv, url, p, playerCountry(req));
      return new Response(null, { status: 302, headers: { location: to, "cache-control": "no-store", "referrer-policy": "no-referrer" } });
    }
    if (path === "auth/finish" && method === "POST") {
      if (!(await allow(db, `auth-fin:${ip}`, 30, 3600))) return fail(429, "slow_down");
      const b = await body<{ code: string }>(req);
      const hand = await takeHandoff(db, b.code);
      if (!hand) return fail(404, "expired");
      const u = await db
        .prepare("SELECT id, name, username, banned, hat, level, created_at, profile, profile_at FROM users WHERE id = ?")
        .bind(hand.uid)
        .first<User & { profile: string | null; profile_at: number | null }>();
      if (!u?.username || u.banned) return fail(404, "expired");
      const token = await newSession(db, u.id);
      const team = await staffFor(db, env.ADMIN_USERNAMES, u);
      return json(
        { token, fresh: hand.fresh, user: { ...publicUser(u), ...(team ? { staff: team.role } : {}) }, profile: u.profile ? JSON.parse(u.profile) : null, profileAt: u.profile_at },
        200,
        team ? adminCookie(token) : clearAdminCookie,
      );
    }
    if (path === "auth/forgot" && method === "POST") {
      const b = await body<{ email: string; locale: string }>(req);
      const email = cleanEmailAddr(b.email);
      if (!email) return fail(400, "bad_email");
      if (!(await allow(db, `forgot:${ip}`, 8, 3600)) || !(await allow(db, `forgot-e:${email}`, 3, 3600))) return fail(429, "slow_down");
      const lobby = env.LOBBY;
      const mailer = lobby ? lobby.get(lobby.idFromName("mailer")) : null;
      const loc = typeof b.locale === "string" && LOCALES.has(b.locale) ? (b.locale as Locale) : "en";
      // the same answer whether or not there is an account with this email; the mail goes out after the answer
      ctx.waitUntil(sendReset(env.DB!, mailer, url.origin, email, loc).catch(() => {}));
      return json({ ok: true });
    }
    if (path === "auth/email/confirm" && method === "GET") {
      if (!(await allow(db, `confirm:${ip}`, 30, 3600))) return fail(429, "slow_down");
      const to = await confirmEmail(db, url.searchParams.get("t"), url.searchParams.get("l") ?? "");
      return new Response(null, { status: 302, headers: { location: to, "cache-control": "no-store", "referrer-policy": "no-referrer" } });
    }

    // ---- login -------------------------------------------------------------
    if (path === "login" && method === "POST") {
      const b = await body<{ username: string; password: string }>(req);
      // a username, or the account's confirmed email (server/auth.ts)
      const byEmail = typeof b.username === "string" && b.username.includes("@") ? cleanEmailAddr(b.username) : null;
      const username = byEmail ?? cleanUsername(b.username);
      if (!username || typeof b.password !== "string")
        return fail(400, "bad_login");
      if (
        !(await allow(db, `login:${ip}`, 20, 900)) ||
        !(await allow(db, `login-u:${username.toLowerCase()}`, 10, 900))
      )
        return fail(429, "slow_down");
      const row = await db
        .prepare(
          byEmail
            ? "SELECT id, name, username, hat, level, created_at, pass_hash, pass_salt, profile, profile_at FROM users WHERE email = ? COLLATE NOCASE AND email_ok = 1"
            : "SELECT id, name, username, hat, level, created_at, pass_hash, pass_salt, profile, profile_at FROM users WHERE username = ?",
        )
        .bind(username)
        .first<
          User & {
            pass_hash: string;
            pass_salt: string;
            profile: string | null;
            profile_at: number | null;
          }
        >();
      if (
        !row ||
        !row.pass_hash ||
        !safeEqual(await hashPassword(b.password, row.pass_salt), row.pass_hash)
      )
        return fail(401, "bad_login");
      // Signing in on a device that already plays as a guest: that guest is this same person.
      // Fold its games into the account and remove it, instead of leaving a second "player" behind.
      const guest = await currentUser(db, req);
      if (guest && !guest.username && !guest.banned && guest.id !== row.id) {
        await db.batch([
          db.prepare("UPDATE scores SET user_id = ? WHERE user_id = ?").bind(row.id, guest.id),
          db.prepare("UPDATE visits SET uid = ? WHERE uid = ?").bind(row.id, guest.id),
          db.prepare("DELETE FROM xp_weeks WHERE user_id = ?").bind(guest.id),
          db.prepare("DELETE FROM sessions WHERE user_id = ?").bind(guest.id),
          db.prepare("DELETE FROM users WHERE id = ?").bind(guest.id),
        ]);
      }
      const token = await newSession(db, row.id);
      const team = await staffFor(db, env.ADMIN_USERNAMES, row);
      return json(
        {
          token,
          user: { ...publicUser(row), ...(team ? { staff: team.role } : {}) },
          profile: row.profile ? JSON.parse(row.profile) : null,
          profileAt: row.profile_at,
        },
        200,
        team ? adminCookie(token) : clearAdminCookie,
      );
    }

    // ---- site-wide leaderboards: league points (server/league.ts) by player or by country --------
    if (path === "ranks" && method === "GET") {
      const board = url.searchParams.get("board") === "countries" ? "countries" : "players";
      const week = url.searchParams.get("period") !== "all";
      const wk = weekKey();
      // value per player: points this week, or total XP
      const src = week
        ? `SELECT u.id, u.name, u.hat, u.level, u.country, w.pts AS v FROM league_weeks w JOIN users u ON u.id = w.user_id WHERE w.week = ? AND ${ON_BOARDS_U} AND w.pts > 0`
        : `SELECT u.id, u.name, u.hat, u.level, u.country, p.total AS v FROM league_players p JOIN users u ON u.id = p.user_id WHERE ${ON_BOARDS_U} AND p.total > 0`;
      // the week's key once per copy of `src` in a statement
      const wks = (n: number) => (week ? Array<string>(n).fill(wk) : []);
      const reset = Date.parse(`${wk}T00:00:00Z`) + 7 * 86_400_000;
      const lastWk = weekKey(Date.now() - 7 * 86_400_000);
      type Top = { id: string; name: string; hat: string; level: number; country: string | null; v: number };
      const topQ = () => db.prepare(`SELECT * FROM (${src}) ORDER BY v DESC, id ASC LIMIT 20`).bind(...wks(1));
      // last week's top 3 wear the crown (gold frame) this week
      const crownQ = () =>
        db
          .prepare(`SELECT w.user_id AS id FROM league_weeks w JOIN users u ON u.id = w.user_id WHERE w.week = ? AND ${ON_BOARDS_U} AND w.pts > 0 ORDER BY w.pts DESC, w.at ASC LIMIT 3`)
          .bind(lastWk);
      const countriesQ = () =>
        db
          .prepare(`SELECT country, SUM(v) AS v, COUNT(*) AS n FROM (${src}) WHERE country IS NOT NULL AND country NOT IN (${HIDDEN_COUNTRIES}) GROUP BY country ORDER BY v DESC LIMIT 30`)
          .bind(...wks(1));
      // Guests never appear on these boards, so everyone who isn't signed in shares one copy for 30 s. A signed-in player
      // gets the boards read fresh (with their bookmark), so their own new points show at once.
      const pub = edgeCached(ctx, `ranks/${board}/${week ? wk : "all"}`, 30, async () => {
        if (board === "countries") return { countries: (await countriesQ().all<{ country: string; v: number; n: number }>()).results ?? [], top: [] as Top[], crown: [] as string[] };
        const [t, c] = await db.batch([topQ(), crownQ()]);
        return { countries: [], top: (t.results ?? []) as Top[], crown: ((c.results ?? []) as { id: string }[]).map((r) => r.id) };
      });
      pub.catch(() => {}); // a signed-in player never waits on it
      const me = await currentUser(db, req);
      if (board === "countries") {
        const rows = me?.username ? (await countriesQ().all<{ country: string; v: number; n: number }>()).results ?? [] : (await pub).countries;
        const mine = me ? shownCountry(me.country ?? null) : null;
        return json({
          rows: rows.map((r, i) => ({ rank: i + 1, country: r.country, value: r.v, players: r.n, me: r.country === mine })),
          country: mine,
          reset: week ? reset : null,
        });
      }
      let top: Top[];
      let crown: string[];
      let mine: { rank: number; value: number; level: number; country: string | null; next: { name: string; value: number; hat: string; level: number; country: string | null; beat?: { game: string; score: number } } | null } | null = null;
      if (me?.username) {
        // one round trip: the board, the crowns, and where this player stands
        const myV = `(SELECT v FROM (${src}) WHERE id = ?)`;
        const [t, c, my, above, next] = await db.batch([
          topQ(),
          crownQ(),
          db.prepare(`SELECT * FROM (${src}) WHERE id = ?`).bind(...wks(1), me.id),
          db.prepare(`SELECT COUNT(*) AS n FROM (${src}) WHERE v > ${myV}`).bind(...wks(2), me.id),
          db.prepare(`SELECT id, name, hat, level, country, v FROM (${src}) WHERE v > ${myV} ORDER BY v ASC LIMIT 1`).bind(...wks(2), me.id),
        ]);
        top = (t.results ?? []) as Top[];
        crown = ((c.results ?? []) as { id: string }[]).map((r) => r.id);
        const m = (my.results?.[0] ?? null) as { v: number; level: number; country: string | null } | null;
        const a = (above.results?.[0] ?? null) as { n: number } | null;
        const nx = (next.results?.[0] ?? null) as { id: string; name: string; hat: string; level: number; country: string | null; v: number } | null;
        if (m) mine = { rank: (a?.n ?? 0) + 1, value: m.v, level: m.level, country: shownCountry(m.country), next: nx ? { name: nx.name, value: nx.v, hat: nx.hat, level: nx.level, country: shownCountry(nx.country) } : null };
        if (mine?.next && nx) mine.next.beat = (await rivalBeat(db, nx.id, me.id)) ?? undefined;
      } else {
        ({ top, crown } = await pub);
      }
      // last week's place (1–3): gold, silver or bronze crown
      const crowned = new Map(crown.map((id, i) => [id, i + 1]));
      return json({
        rows: top.map((r, i) => ({ rank: i + 1, name: r.name, hat: r.hat, crown: crowned.get(r.id) ?? 0, level: r.level, country: shownCountry(r.country), value: r.v, me: r.id === me?.id })),
        me: mine,
        claimed: !!me?.username,
        reset: week ? reset : null,
      });
    }

    // ---- public leaderboard ------------------------------------------------
    if (path === "leaderboard" && method === "GET") {
      const game = url.searchParams.get("game") ?? "";
      const mode = url.searchParams.get("mode") ?? "";
      const period = url.searchParams.get("period") ?? "all";
      // "online" boards are read-only here: the table server writes those results, never the browser
      const online = mode === "online" && isTableGame(game);
      // a board the table writes (Escape Room: one per case, its mode is the case id)
      const served = !!serverBoards[game]?.includes(mode);
      if (!online && !served && (!(SCORE_GAMES.has(game) || VS_GAMES.has(game)) || !MODES.has(mode)))
        return fail(400, "bad_board");
      const vs = VS_GAMES.has(game) || online;
      // a time board keeps each player's fastest (fewest seconds, or milliseconds for Reaction Time) and ranks the smallest first
      const time = !vs && (mode === "time" || mode === "ms" || served || TIME_GAMES.has(game) || (mode === "daily" && DAILY_TIME_GAMES.has(game)));
      const agg = vs ? "SUM(won)" : time ? "MIN(score)" : "MAX(score)";
      let where = "game = ? AND mode = ?";
      const args: (string | number)[] = [game, mode];
      let span = "all"; // the cache key's time part (a week board's cut-off moves every second, its key doesn't)
      if (mode === "daily" || period === "today") {
        const day = url.searchParams.get("day") ?? utcDay();
        if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return fail(400, "bad_day");
        where += " AND day = ?";
        args.push(day);
        span = day;
      } else if (period === "week") {
        where += " AND created_at > ?";
        args.push(now() - 7 * 86_400);
        span = "week";
      }
      if (vs) where += " AND won = 1";
      where += ` AND user_id IN (SELECT id FROM users WHERE ${ON_BOARDS})`;
      type Row = { user_id: string; v: number; name: string; hat: string; level: number };
      const topQ = () =>
        db
          .prepare(
            `SELECT b.user_id, b.v, u.name, u.hat, u.level FROM (SELECT user_id, ${agg} AS v, MIN(created_at) AS t FROM scores WHERE ${where} GROUP BY user_id) b
           JOIN users u ON u.id = b.user_id WHERE b.v > 0 ORDER BY b.v ${time ? "ASC" : "DESC"}, b.t ASC LIMIT 20`,
          )
          .bind(...args);
      // Same as the site-wide boards: guests share one copy per data centre for 30 s, signed-in players read fresh.
      const key = `lb/${encodeURIComponent(game)}/${encodeURIComponent(mode)}/${span}`;
      const pub = edgeCached(ctx, key, 30, async () => (await topQ().all<Row>()).results ?? []);
      pub.catch(() => {});
      const me = await currentUser(db, req);
      let rows: Row[];
      let mine: { rank: number; value: number } | null = null;
      if (me?.username) {
        // one round trip: the board, this player's best and how many are ahead of it
        const myV = `(SELECT ${agg} FROM scores WHERE ${where} AND user_id = ?)`;
        const [t, my] = await db.batch([
          topQ(),
          db
            .prepare(
              `SELECT ${myV} AS v, (SELECT COUNT(*) FROM (SELECT user_id, ${agg} AS v FROM scores WHERE ${where} GROUP BY user_id) WHERE ${time ? `v > 0 AND v < ${myV}` : `v > ${myV}`}) AS n`,
            )
            .bind(...args, me.id, ...args, ...args, me.id),
        ]);
        rows = (t.results ?? []) as Row[];
        const m = (my.results?.[0] ?? null) as { v: number | null; n: number } | null;
        if (m?.v) mine = { rank: (m.n ?? 0) + 1, value: m.v };
      } else {
        rows = await pub;
      }
      return json(
        {
          kind: vs ? "wins" : mode === "ms" ? "ms" : time ? "time" : mode === "stars" ? "stars" : "score",
          rows: rows.map((r, i) => ({
            rank: i + 1,
            name: r.name,
            hat: r.hat,
            level: r.level,
            value: r.v,
            me: r.user_id === me?.id,
          })),
          me: mine,
        },
        200,
      );
    }

    // ---- anonymous usage counters -------------------------------------------
    if (path === "event" && method === "POST") {
      const b = await body<{ page: string; kind: string; locale: string }>(req);
      const page = String(b.page ?? "");
      const kind = String(b.kind ?? "");
      const locale = String(b.locale ?? "");
      if (!PAGES.has(page) || !EVENT_KINDS.has(kind) || !LOCALES.has(locale)) return fail(400, "bad_event");
      // skip obvious bots
      const ua = req.headers.get("user-agent") ?? "";
      if (/bot|crawl|spider|slurp|headless|lighthouse|preview/i.test(ua)) {
        await countFiltered(db, "bot");
        return json({ ok: true });
      }
      const device = /Mobi|Android|iPhone|iPod/i.test(ua) ? "phone" : /iPad|Tablet/i.test(ua) ? "tablet" : "desktop";
      // daily totals by page/language/device/country, plus today's and this month's anonymous visitor ids
      // (server/analytics.ts), so reloads and return visits within the month aren't new visitors
      await recordEvent(db, req, utcDay(), { page, kind, locale, device });
      return json({ ok: true });
    }

    // ---- first-party visits for the admin (server/insights.ts, src/lib/visit.ts) ----------
    if (path === "visit" && method === "POST") {
      const ua = req.headers.get("user-agent") ?? "";
      if (/bot|crawl|spider|slurp|headless|lighthouse|preview/i.test(ua)) {
        await countFiltered(db, "bot");
        return json({ ok: true });
      }
      const b = await body<Parameters<typeof recordVisit>[3]>(req, 32768);
      const cookie = await recordVisit(db, req, countryOf(req), b as Parameters<typeof recordVisit>[3]);
      return json({ ok: true }, 200, cookie ? { "set-cookie": cookie, "cache-control": "no-store" } : { "cache-control": "no-store" });
    }

    // ---- browser errors for the admin Health section (server/health.ts) ------------
    if (path === "err" && method === "POST") {
      const ua = req.headers.get("user-agent") ?? "";
      if (/bot|crawl|spider|slurp|headless|lighthouse|preview/i.test(ua)) return json({ ok: true });
      const b = await body<{ msg: string; src: string; stack: string; game: string; page: string; level: string; ver: string; trail: string[] }>(req, 8192);
      if (!(await allow(db, `err:${ip}`, 30, 3600)) || !(await allow(db, "err:all", 3000, 3600))) return json({ ok: true });
      await recordError(db, req, b);
      return json({ ok: true });
    }

    // ---- developers: game submissions ---------------------------------------
    if (path === "submissions" && method === "POST") {
      const b = await body<{
        name: string; email: string; title: string; description: string; play_url: string; source_url: string;
        category: string; languages: string[]; rights: boolean; consent: boolean; website: string; locale: string; elapsed: number;
      }>(req);
      // bots: a filled-in honeypot or a form sent within 3 seconds gets a polite "ok" and is dropped
      if ((typeof b.website === "string" && b.website.trim()) || (typeof b.elapsed === "number" && b.elapsed < 3000)) return json({ ok: true });
      const name = cleanText(b.name, 2, 80);
      if (!name) return badField("name");
      const email = cleanEmail(b.email);
      if (!email) return badField("email");
      const title = cleanText(b.title, 2, 80);
      if (!title) return badField("title");
      const description = cleanText(b.description, 20, 600, true);
      if (!description) return badField("description");
      const playUrl = cleanHttpsUrl(b.play_url);
      if (!playUrl) return badField("play_url");
      // the source code is required, as a public repository on a known code host (not a profile, a zip or a site of their own)
      const repo = repoOf(b.source_url);
      if (!repo) return badField("source_url");
      const category = String(b.category ?? "");
      if (!SUBMISSION_CATEGORIES.has(category)) return badField("category");
      const langs = Array.isArray(b.languages) ? [...new Set(b.languages.map(String))] : [];
      if (!langs.length || langs.length > 7 || langs.some((l) => !LOCALES.has(l) && l !== "other")) return badField("languages");
      if (b.rights !== true) return badField("rights");
      if (b.consent !== true) return badField("consent");
      const locale = LOCALES.has(String(b.locale)) ? String(b.locale) : "en";
      if (!(await allow(db, `submit:${ip}`, 5, 3600)) || !(await allow(db, "submit:all", 300, 86_400))) return fail(429, "slow_down");
      if ((await repoReachable(repo.url)) === false) return badField("source_url");
      const sourceUrl = repo.url;
      await db
        .prepare(
          "INSERT INTO game_submissions (name, email, title, description, play_url, source_url, category, languages, locale, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
        )
        .bind(name, email, title, description, playUrl, sourceUrl, category, langs.join(","), locale, now())
        .run();
      return json({ ok: true });
    }

    // ---- "Report a problem" on game pages (ReportSheet.tsx): bugs, wrong translations or rules, anything else ----
    // /contributions is the old address: pages still open from before 27 Nov 2026 send there
    if ((path === "reports" || path === "contributions") && method === "POST") {
      const b = await body<{ kind: string; locale: string; text: string; game: string; page: string; website: string; elapsed: number }>(req, 8192);
      // bots: a filled-in honeypot or a report sent within 2 seconds gets a polite "ok" and is dropped
      if ((typeof b.website === "string" && b.website.trim()) || (typeof b.elapsed === "number" && b.elapsed < 2000)) return json({ ok: true });
      const kind = String(b.kind ?? "");
      if (!REPORT_KINDS.has(kind)) return badField("kind");
      const locale = LOCALES.has(String(b.locale)) ? String(b.locale) : "en";
      const text = cleanText(b.text, 5, 1200, true);
      if (!text) return badField("text");
      const game = cleanText(b.game, 1, 160);
      if (!game) return badField("game");
      const user = await currentUser(db, req);
      if (user?.banned) return json({ ok: true });
      if (!(await allow(db, `contrib:${ip}`, 30, 3600)) || !(await allow(db, "contrib:all", 1500, 86_400))) return fail(429, "slow_down");
      const page = typeof b.page === "string" && b.page.startsWith("/") ? b.page.slice(0, 160) : null;
      await db
        .prepare("INSERT INTO contributions (kind, locale, ref, text, user_id, device, page, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
        .bind(kind, locale, game, text, user && user.username ? user.id : null, deviceSummary(req.headers.get("user-agent") ?? ""), page, now())
        .run();
      return json({ ok: true });
    }

    // ---- developers: embed loads per host site ---------------------------------
    if (path === "embed" && method === "POST") {
      // host: the page the frame sits in; ancestors: every page above it (location.ancestorOrigins,
      // Chrome and Safari), so a blocked site can't launder the frame through a page of its own.
      const b = await body<{ game: string; host: string; ancestors: string[]; ref: string | null }>(req);
      const game = String(b.game ?? "");
      if (!PAGES.has(game) || game === "home" || game === "me") return fail(400, "bad_event");
      const ancestors = Array.isArray(b.ancestors) ? b.ancestors.slice(0, 10).map(String) : [];
      const host = normalizeHost(typeof b.host === "string" ? b.host : null) ?? normalizeHost(ancestors[0]);
      if (findBlock(await embedBlocks(db), [host, ...ancestors])) return json({ ok: true, blocked: true });
      if (host && isOwnSite(host)) return json({ ok: true, blocked: false });
      const ua = req.headers.get("user-agent") ?? "";
      if (/bot|crawl|spider|slurp|headless|lighthouse|preview/i.test(ua)) return json({ ok: true, blocked: false });
      if (!(await allow(db, `embed:${ip}`, 60, 3600))) return json({ ok: true, blocked: false });
      // "?" collects loads from frames whose page hides its address and the browser can't tell us either (Firefox, sandboxed pages)
      const site = host ? siteOf(host) : "?";
      // the page hid its address (no Referer) but location.ancestorOrigins named it: a site that tried not to be seen
      const sent = normalizeHost(typeof b.ref === "string" ? b.ref : null);
      const how = host && !sent && "ref" in b ? "hidden" : "ref";
      const today = utcDay();
      const vid = await visitorId(db, req, today, "embed");
      const stmts = [
        db.prepare("INSERT INTO embed_counters (day, game, host, n) VALUES (?, ?, ?, 1) ON CONFLICT(day, game, host) DO UPDATE SET n = n + 1").bind(today, game, site),
        db.prepare("INSERT OR IGNORE INTO embed_viewers (day, site, game, vid) VALUES (?, ?, ?, ?)").bind(today, site, game, vid),
      ];
      if (host)
        stmts.push(
          db
            .prepare(
              `INSERT INTO embed_sites (site, game, first_seen, last_seen, loads, host, how) VALUES (?, ?, ?, ?, 1, ?, ?)
               ON CONFLICT(site, game) DO UPDATE SET last_seen = excluded.last_seen, loads = loads + 1, host = excluded.host,
                 how = CASE WHEN excluded.how = 'hidden' THEN 'hidden' ELSE embed_sites.how END`,
            )
            .bind(site, game, now(), now(), host, how),
        );
      await db.batch(stmts);
      return json({ ok: true, blocked: false });
    }

    // ---- Football Grid: how often each player was named in each square of a day's grid (the rarity on the squares) ----------
    // Only counts per day, square and player are kept; nothing about who named them. Players are indexes into the
    // game's player list (public/footballgrid/players.json, version in `v`).
    if (path === "fgrid" && method === "GET") {
      const day = url.searchParams.get("day") ?? "";
      if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return json({ error: "day" }, 400);
      const c = await edgeCached(ctx, `fgrid/${day}`, 60, async () => {
        const r = await db.prepare("SELECT cell, p, n FROM fgrid_picks WHERE day = ? ORDER BY n DESC LIMIT 4000").bind(day).all<{ cell: number; p: number; n: number }>();
        return (r.results ?? []).map((x) => [x.cell, x.p, x.n]);
      });
      return json({ c });
    }
    if (path === "fgrid" && method === "POST") {
      const b = (await req.json().catch(() => null)) as { day?: unknown; cell?: unknown; p?: unknown } | null;
      const day = typeof b?.day === "string" ? b.day : "";
      const cell = Number(b?.cell), p = Number(b?.p);
      const today = utcDay();
      const near = [today, new Date(Date.now() - 86_400_000).toISOString().slice(0, 10), new Date(Date.now() + 86_400_000).toISOString().slice(0, 10)];
      if (!near.includes(day) || !Number.isInteger(cell) || cell < 0 || cell > 8 || !Number.isInteger(p) || p < 0 || p > 60000) return json({ error: "bad" }, 400);
      if (/bot|crawl|spider|headless/i.test(req.headers.get("user-agent") ?? "")) return json({ ok: true });
      if (!(await allow(db, `fgrid:${ip}:${day}`, 12, 86_400))) return json({ ok: true });
      const stmts = [db.prepare("INSERT INTO fgrid_picks (day, cell, p, n) VALUES (?, ?, ?, 1) ON CONFLICT(day, cell, p) DO UPDATE SET n = n + 1").bind(day, cell, p)];
      if (Math.random() < 0.01) stmts.push(db.prepare("DELETE FROM fgrid_picks WHERE day < ?").bind(new Date(Date.now() - 45 * 86_400_000).toISOString().slice(0, 10)));
      await db.batch(stmts);
      return json({ ok: true });
    }

    // ---- copies of our game files running on someone else's server --------------------------
    // The site's own code sends this one GET (an image request, so it works from any origin) when it finds itself on a host that
    // isn't GameLake's (src/lib/copySeen.ts). Only the site's address is kept, never anything about its visitors.
    if (path === "copyseen" && method === "GET") {
      const pixel = () => new Response(null, { status: 204, headers: { "cache-control": "no-store" } });
      const host = normalizeHost(url.searchParams.get("h"));
      const refHost = normalizeHost(req.headers.get("referer"));
      const ua = req.headers.get("user-agent") ?? "";
      if (!host || isOwnSite(host) || /^(localhost|127\.|10\.|192\.168\.)|\.(local|test|localhost)$/.test(host)) return pixel();
      // translation and cache proxies show our own page to a real reader (pages built before 28 Nov 2026 still report them)
      if (/(^|\.)(translate\.goog|googleusercontent\.com|translate\.google\.com|translate\.yandex\.(net|com))$/.test(host)) return pixel();
      // a page that names a host must be on that host (else anyone could fill the list with made-up sites)
      if (refHost && refHost !== host) return pixel();
      if (/bot|crawl|spider|slurp|headless|lighthouse|preview/i.test(ua)) return pixel();
      if (!(await allow(db, `copy:${ip}`, 30, 3600))) return pixel();
      const site = siteOf(host);
      await db.batch([
        db.prepare("INSERT INTO embed_counters (day, game, host, n) VALUES (?, '_copy', ?, 1) ON CONFLICT(day, game, host) DO UPDATE SET n = n + 1").bind(utcDay(), site),
        db
          .prepare(
            `INSERT INTO embed_sites (site, game, first_seen, last_seen, loads, host, how) VALUES (?, '_copy', ?, ?, 1, ?, 'copy')
             ON CONFLICT(site, game) DO UPDATE SET last_seen = excluded.last_seen, loads = loads + 1, host = excluded.host, how = 'copy'`,
          )
          .bind(site, now(), now(), host),
      ]);
      return pixel();
    }

    // ---- daily reminders (web push) ----------------------------------------
    if (path === "push/key" && method === "GET") {
      return json({ key: (await vapidKeys(db)).publicKey }, 200, { "cache-control": "public, max-age=3600" });
    }
    if (path === "push/subscribe" && method === "POST") {
      const b = await body<{ endpoint: string; locale: string; tz: number; off?: number }>(req);
      const endpoint = allowedEndpoint(b.endpoint);
      const locale = LOCALES.has(String(b.locale)) ? String(b.locale) : "en";
      // kinds of notification this browser turned off (Me › Settings): 1 daily puzzles, 2 friends' challenges, 4 open challenges
      const off = (Math.round(Number(b.off) || 0) & 31) >>> 0;
      const tz = Math.max(-840, Math.min(840, Math.round(Number(b.tz) || 0)));
      if (!endpoint) return fail(400, "bad_endpoint");
      if (!(await allow(db, `push:${ip}`, 20, 3600))) return fail(429, "slow_down");
      // a signed-in browser's notifications also carry its account (friends' challenges reach it); a guest's stay anonymous
      const who = await currentUser(db, req).catch(() => null);
      const uid = who?.username && !who.banned ? who.id : null;
      await db
        .prepare("INSERT INTO push_subs (endpoint, locale, tz, created_at, uid, off) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(endpoint) DO UPDATE SET locale = excluded.locale, tz = excluded.tz, uid = excluded.uid, off = excluded.off")
        .bind(endpoint, locale, tz, now(), uid, off)
        .run();
      return json({ ok: true });
    }
    // the service worker, on a push: what to show (a friend's challenge, a taken challenge) or nothing (= the daily reminder)
    if (path === "push/next" && method === "POST") {
      const b = await body<{ endpoint: string }>(req);
      const endpoint = allowedEndpoint(b.endpoint);
      if (!endpoint) return fail(400, "bad_endpoint");
      if (!(await allow(db, `pushnext:${ip}`, 60, 3600))) return fail(429, "slow_down");
      return json({ note: await nextNote(env.DB!, endpoint) });
    }
    if (path === "push/unsubscribe" && method === "POST") {
      const b = await body<{ endpoint: string }>(req);
      const endpoint = allowedEndpoint(b.endpoint);
      if (endpoint) await db.prepare("DELETE FROM push_subs WHERE endpoint = ?").bind(endpoint).run();
      return json({ ok: true });
    }
    if (path === "push/tick" && method === "POST") {
      // manual trigger; the tables Worker cron (every 15 minutes) calls sendDueReminders directly
      const key = req.headers.get("x-cron-key") ?? "";
      if (!env.CRON_KEY || env.CRON_KEY.length < 20 || !safeEqual(await sha256hex(key), await sha256hex(env.CRON_KEY))) return fail(404, "not_found");
      return json(await sendDueReminders(db));
    }

    // ---- public site config (ad placements) ----------------------------------
    if (path === "config" && method === "GET") {
      // every page asks for this, so the answer is kept 30 s per data centre (an admin change shows within about a minute)
      const conf = await edgeCached(ctx, `config/${utcDay()}`, 30, async () => {
        const [ads, sp, health, adv, wall, rows, featured, support, notices] = await Promise.all([readAds(db), readSponsors(db), readSwitches(db), advertiseOn(db), readWall(db), readRows(db), readFeatured(db), readSupport(db), liveNotices(db)]);
        const sponsors = publicSponsors(sp, utcDay());
        // games switched off for repairs and detailed logging (server/health.ts); adv = the Advertise page is switched on
        // ads = guide ads (null while off) and cmp = Google's consent banner (src/lib/adSettings.ts)
        const pub = publicAds(ads);
        // wall = the home page's wall of covers: Admin › Home spotlight › Game wall pins (src/lib/homeWall.ts)
        // rows = the first covers of each home page row: Admin › Home spotlight › Home rows (src/lib/homeWall.ts)
        // featured = each category page's picked game and its label (src/lib/featured.ts); none = the most played
        // sup = the supporter program's pieces that show (src/lib/supportSettings.ts), null while it is switched off
        return { ads: pub.ads, cmp: pub.cmp, sponsors, off: health.off, debug: health.debug, tags: health.tags, adv, wall, rows, featured, sup: publicSupport(support), notices };
      });
      return json(conf, 200, { "cache-control": "public, max-age=60" });
    }
    // This week's most played games, ranked by game starts, and each game's plays over the year. Read before every build
    // (scripts/popular.mjs) to order category pages; cached for an hour.
    if (path === "popular" && method === "GET") {
      const cache = (caches as unknown as { default: Cache }).default;
      const key = new Request(new URL("/api/popular", req.url).toString());
      const hit = await cache.match(key);
      if (hit) return hit;
      const since = new Date(Date.now() - 7 * 86400000).toISOString().slice(0, 10);
      const rows = await db
        .prepare("SELECT page FROM traffic WHERE kind = 'start' AND day >= ? GROUP BY page ORDER BY SUM(n) DESC LIMIT 300")
        .bind(since)
        .all<{ page: string }>();
      // plays: game starts over the last year (the home page shows them under each cover's name)
      const all = await db
        .prepare("SELECT page, SUM(n) AS n FROM traffic WHERE kind = 'start' AND day >= ? GROUP BY page")
        .bind(new Date(Date.now() - 365 * 86400000).toISOString().slice(0, 10))
        .all<{ page: string; n: number }>();
      const plays: Record<string, number> = {};
      for (const r of all.results ?? []) {
        if (PAGES.has(r.page) && r.n > 0) plays[r.page] = r.n;
      }
      const res = json({ updated: utcDay(), ids: (rows.results ?? []).map((r) => r.page).filter((p) => PAGES.has(p)), plays }, 200, {
        "cache-control": "public, max-age=3600",
      });
      await cache.put(key, res.clone());
      return res;
    }
    // Where the law asks for an opt-in before analytics cookies. Nothing is stored; the country is not kept.
    if (path === "region" && method === "GET") {
      // gdpr: where Google's consent banner (TCF) applies, when Admin › Ads switches it on
      const cc = countryOf(req);
      return json({ ask: CONSENT_REGIONS.has(cc) || cc === "XX", gdpr: GDPR_REGIONS.has(cc) || cc === "XX" }, 200, { "cache-control": "no-store" });
    }
    // a sponsor's report from a share link (admin › Sponsors › Report › Copy share link); numbers only, no players
    if (path === "sponsor-report" && method === "GET") {
      if (!(await allow(db, `report:${ip}`, 60, 3600))) return fail(429, "slow_down");
      const tok = await readReportToken(db, url.searchParams.get("t") ?? "");
      if (!tok) return fail(404, "not_found");
      const v = await readSponsors(db);
      const sp = v.sponsors[tok.sid];
      if (!sp) return fail(404, "not_found");
      const r = await sponsorReport(db, tok.sid, tok.from, tok.to);
      return json({ sponsor: sp.name, from: tok.from, to: tok.to, ...r }, 200, { "cache-control": "private, max-age=300" });
    }
    // the Advertise page's numbers (server/advertise.ts): only while it is switched on; counted once an hour per data centre
    if (path === "advertise" && method === "GET") {
      if (!(await advertiseOn(db))) return fail(404, "not_found");
      const cache = (caches as unknown as { default: Cache }).default;
      const key = new Request(new URL("/api/advertise", req.url).toString());
      const hit = await cache.match(key);
      if (hit) return hit;
      const res = json(publicStats(await advertiseStats(db)), 200, { "cache-control": "public, max-age=3600" });
      await cache.put(key, res.clone());
      return res;
    }
    const art = /^sponsor-(?:art|back)\/([a-z0-9:]{2,40})$/.exec(path);
    if (art && method === "GET") return await serveArt(db, art[1]);

    // What each build reads before it starts (scripts/indexing/pull.mjs): the index plan's released steps
    // (Admin › Search indexing, server/indexWatch.ts), the guide authors (Admin › Authors, server/authors.ts) and the guide
    // dates (Admin › Publish dates, server/guideDates.ts).
    // Builds only, a few a day; nothing private in it.
    if (path === "sitedata" && method === "GET") {
      // kept 30 s per data centre (a build starts minutes after a change), so nobody can make it a database load
      const data = await edgeCached(ctx, "sitedata", 30, async () => {
        const [indexing, authors, dates] = await Promise.all([releasedForBuild(db), readAuthors(db), readGuideDates(db)]);
        return { indexing, authors, dates };
      });
      return json(data, 200, { "cache-control": "no-store" });
    }
    // an author's photo (Admin › Authors); the address carries a version, so it is cached for good
    const ap = /^author-photo\/([a-z0-9-]{1,40})$/.exec(path);
    if (ap && method === "GET" && isAuthorId(ap[1])) return await serveArt(db, photoKey(ap[1]));

    // ---- the supporter program (server/support.ts): Patreon's way back, its webhook and the public wall ----
    if (path === "patreon/back" && method === "GET") {
      if (!patreonReady(env)) return fail(404, "not_found");
      if (!(await allow(db, `patreon:${ip}`, 30, 3600))) return fail(429, "slow_down");
      return new Response(null, { status: 302, headers: { location: await finishSignIn(db, env, url), "cache-control": "no-store", "referrer-policy": "no-referrer" } });
    }
    if (path === "patreon/hook" && method === "POST") return await webhook(db, req);
    if (path === "support/wall" && method === "GET") {
      const s = await readSupport(db);
      if (!s.on || !s.page || !s.wall) return fail(404, "not_found");
      const w = await edgeCached(ctx, "support-wall", 60, () => wall(db));
      return json(w, 200, { "cache-control": "public, max-age=60" });
    }

    // ---- everything below needs a session ----------------------------------
    const user = await currentUser(db, req);
    if (!user) return fail(401, "no_session");

    if (path === "me" && method === "GET") {
      // last seen is bookkeeping: written to the primary after the answer, so this read can come from a nearby copy
      ctx.waitUntil(
        env.DB!.prepare("UPDATE users SET seen_at = ?, country = COALESCE(?, country) WHERE id = ?")
          .bind(now(), playerCountry(req), user.id)
          .run()
          .catch(() => {}),
      );
      const row = await db
        .prepare("SELECT profile, profile_at, age FROM users WHERE id = ?")
        .bind(user.id)
        .first<{ profile: string | null; profile_at: number | null; age: number | null }>();
      const [team, support] = await Promise.all([staffFor(db, env.ADMIN_USERNAMES, user), supportOf(db, user.id)]);
      return json(
        {
          // `staff` (only ever sent to the person themself) puts the Admin button on their Me page
          // `age` (0 not asked, 1 = 13+, 2 = under 13): only to the person themself, for the chat and Friends age check
          user: { ...publicUser(user), age: row?.age === 3 ? 0 : (row?.age ?? 0), ...(row?.age === 3 ? { ageAsk: 1 } : {}), ...(team ? { staff: team.role } : {}) },
          profile: row?.profile ? JSON.parse(row.profile) : null,
          profileAt: row?.profile_at ?? null,
          // the person's own Patreon link (null when never linked): ad-free, the Me card and the wall switch read it
          support,
        },
        200,
        team ? adminCookie(bearer(req)) : clearAdminCookie,
      );
    }

    // ---- the supporter program: to Patreon and back (only while it is switched on, accounts only) ----
    // friends, the chat age check, privacy choices and blocks (server/social.ts); writes go to the primary
    if (path === "league" || path.startsWith("league/")) {
      if (path === "league/earn" && !(await allow(db, `league:${user.id}`, 240, 3600))) return fail(429, "slow_down");
      return await leagueRoutes(db, env.DB!, path, method, req, user, json, (id, xp) => grantXp(env.DB!, id, xp), (g) => !!gameCategory(g));
    }
    if (path === "social" || path.startsWith("social/")) return await socialRoutes((path === "social" || path === "social/count") && method === "GET" ? db : env.DB!, path, method, req, user, json);

    if (path === "support/start" && method === "POST") {
      const b = await body<{ cents: number; back: string; mode: string }>(req);
      const s = await readSupport(db);
      const staff = s.on ? null : await staffFor(db, env.ADMIN_USERNAMES, user);
      // while off, only the team can try it (Admin › Supporters › Open preview)
      if (!s.on && !staff) return fail(404, "not_found");
      if (!patreonReady(env) || !(await readPatreon(db))) return fail(503, "not_connected");
      if (!user.username || user.banned) return fail(403, "needs_account");
      if (!(await allow(db, `sup-start:${user.id}`, 20, 3600))) return fail(429, "slow_down");
      const mode = b.mode === "link" ? "link" : "join";
      const cents = typeof b.cents === "number" && Number.isInteger(b.cents) ? b.cents : 0;
      if (mode === "join" && (cents < MIN_CENTS || cents > MAX_CENTS)) return fail(400, "bad_amount");
      return json({ url: await startSignIn(db, env, url.origin, mode, user.id, cleanBack(b.back), cents) });
    }
    if (path === "support/me" && method === "PATCH") {
      const b = await body<{ wall: boolean; unlink: boolean }>(req);
      if (b.unlink === true) await unlink(db, user.id);
      else if (typeof b.wall === "boolean") await setWall(db, user.id, b.wall);
      else return fail(400, "bad_request");
      return json({ support: await supportOf(db, user.id) });
    }

    if (path === "me" && method === "PATCH") {
      const b = await body<{ name: string }>(req);
      const name = cleanName(b.name);
      if (!name) return fail(400, "bad_name");
      await db
        .prepare("UPDATE users SET name = ? WHERE id = ?")
        .bind(name, user.id)
        .run();
      return json({ user: publicUser({ ...user, name }) });
    }

    if (path === "me" && method === "DELETE") {
      await db.batch(deleteUserRows(db, user.id));
      return json({ ok: true });
    }

    // a player appeals a chat mute or ban (once per step; Admin › Moderation reads it)
    if (path === "chat/appeal" && method === "POST") {
      if (!user.username) return fail(403, "no_account");
      if (!(await allow(db, `appeal:${user.id}`, 5, 3600))) return fail(429, "slow_down");
      return await chatAppeal(db, user.id, await body<{ action?: unknown; text?: unknown }>(req));
    }

    if (path === "register" && method === "POST") {
      if (user.username) return fail(409, "already_claimed");
      const b = await body<{ username: string; password: string }>(req);
      const username = cleanUsername(b.username);
      if (!username) return fail(400, "bad_username");
      if (isOwnerName(env.ADMIN_USERNAMES, username)) return fail(409, "username_taken");
      if (
        typeof b.password !== "string" ||
        b.password.length < 8 ||
        b.password.length > 200
      )
        return fail(400, "bad_password");
      if (!(await allow(db, `register:${ip}`, 10, 3600)))
        return fail(429, "slow_down");
      const taken = await db
        .prepare("SELECT 1 FROM users WHERE username = ?")
        .bind(username)
        .first();
      if (taken) return fail(409, "username_taken");
      const salt = randomToken(16);
      // the name others see becomes the chosen username (not the random guest name the account started with)
      const name = cleanName(username) ?? user.name;
      await db
        .prepare(
          "UPDATE users SET username = ?, name = ?, pass_hash = ?, pass_salt = ? WHERE id = ?",
        )
        .bind(username, name, await hashPassword(b.password, salt), salt, user.id)
        .run();
      // a guest's session may be months old: it becomes an account's session now, so its time starts now
      const tok = /^Bearer ([A-Za-z0-9_-]{20,100})$/.exec(req.headers.get("authorization") ?? "")?.[1];
      if (tok) await db.prepare("UPDATE sessions SET created_at = ? WHERE token_hash = ?").bind(now(), await sha256(tok)).run();
      return json({ user: publicUser({ ...user, username, name }) });
    }

    // ---- the person's own ways in: Me › Sign-in methods (server/auth.ts) ----
    if (path === "auth/methods" && method === "GET") {
      const m = await methodsOf(db, user.id);
      return m ? json(m) : fail(403, "needs_account");
    }
    if (path === "auth/unlink" && method === "POST") {
      const b = await body<{ provider: string }>(req);
      if (!isProvider(b.provider)) return fail(400, "bad_provider");
      const m = await methodsOf(db, user.id);
      if (!m) return fail(403, "needs_account");
      if (!m[b.provider]) return json(m);
      // never the last way in
      if (waysIn(m) <= 1) return fail(409, "last_way");
      await db.prepare("DELETE FROM user_logins WHERE user_id = ? AND provider = ?").bind(user.id, b.provider).run();
      return json(await methodsOf(db, user.id));
    }
    if (path === "auth/email" && method === "POST") {
      if (!user.username) return fail(403, "needs_account");
      const b = await body<{ email: string; locale: string }>(req);
      const email = cleanEmailAddr(b.email);
      if (!email) return fail(400, "bad_email");
      if (!(await allow(db, `email-add:${user.id}`, 5, 3600))) return fail(429, "slow_down");
      const lobby = env.LOBBY;
      const mailer = lobby ? lobby.get(lobby.idFromName("mailer")) : null;
      const loc = typeof b.locale === "string" && LOCALES.has(b.locale) ? (b.locale as Locale) : "en";
      const r = await sendCheck(db, mailer, url.origin, user.id, email, loc);
      if (r === "taken") return fail(409, "email_taken");
      if (r === "failed") return fail(502, "send_failed");
      return json({ ok: true });
    }
    if (path === "auth/username" && method === "POST") {
      // a new Google/Discord account may pick its own username once ("Pick your player name")
      const row = await db.prepare("SELECT uname_auto FROM users WHERE id = ?").bind(user.id).first<{ uname_auto: number }>();
      if (!user.username || !row?.uname_auto) return fail(403, "not_now");
      const b = await body<{ username: string }>(req);
      const username = cleanUsername(b.username);
      if (!username) return fail(400, "bad_username");
      if (username.toLowerCase() !== user.username.toLowerCase()) {
        if (isOwnerName(env.ADMIN_USERNAMES, username)) return fail(409, "username_taken");
        if (!(await allow(db, `uname:${user.id}`, 20, 3600))) return fail(429, "slow_down");
        const taken = await db.prepare("SELECT 1 FROM users WHERE username = ? AND id != ?").bind(username, user.id).first();
        if (taken) return fail(409, "username_taken");
      }
      const name = cleanName(username) ?? user.name;
      try {
        await db.prepare("UPDATE users SET username = ?, name = ?, uname_auto = 0 WHERE id = ?").bind(username, name, user.id).run();
      } catch {
        return fail(409, "username_taken");
      }
      return json({ user: publicUser({ ...user, username, name }) });
    }
    if (path === "auth/username/free" && method === "GET") {
      const username = cleanUsername(url.searchParams.get("u"));
      if (!username) return json({ free: false, bad: true });
      if (!(await allow(db, `ufree:${user.id}`, 120, 3600))) return fail(429, "slow_down");
      const taken = isOwnerName(env.ADMIN_USERNAMES, username) || (await db.prepare("SELECT 1 FROM users WHERE username = ? AND id != ?").bind(username, user.id).first());
      return json({ free: !taken });
    }
    if (path === "auth/password" && method === "POST") {
      if (!user.username) return fail(403, "needs_account");
      const b = await body<{ password: string; old: string }>(req);
      if (typeof b.password !== "string" || b.password.length < 8 || b.password.length > 200) return fail(400, "bad_password");
      if (!(await allow(db, `pw:${user.id}`, 10, 3600))) return fail(429, "slow_down");
      const row = await db.prepare("SELECT pass_hash, pass_salt FROM users WHERE id = ?").bind(user.id).first<{ pass_hash: string | null; pass_salt: string | null }>();
      // changing a password needs the old one; an account made with Google/Discord sets its first one freely
      if (row?.pass_hash && (typeof b.old !== "string" || !row.pass_salt || !safeEqual(await hashPassword(b.old, row.pass_salt), row.pass_hash))) return fail(401, "bad_login");
      const salt = randomToken(16);
      await db.prepare("UPDATE users SET pass_hash = ?, pass_salt = ? WHERE id = ?").bind(await hashPassword(b.password, salt), salt, user.id).run();
      return json(await methodsOf(db, user.id));
    }

    if (path === "logout" && method === "POST") {
      const token = (req.headers.get("authorization") ?? "").slice(7);
      await db
        .prepare("DELETE FROM sessions WHERE token_hash = ?")
        .bind(await sha256(token))
        .run();
      return json({ ok: true }, 200, clearAdminCookie);
    }

    // a game's save for this account (accounts only: a guest is one device anyway). One row per game, at most one
    // write every SAVE_GAP_S: the UPDATE only lands when the stored copy is older, so no separate rate-limit write.
    if (path === "save" && (method === "GET" || method === "PUT")) {
      if (!user.username) return fail(403, "needs_account");
      if (method === "GET") {
        const game = url.searchParams.get("g") ?? "";
        if (!SAVE_GAMES.has(game)) return fail(400, "bad_game");
        const row = await db.prepare("SELECT data, at FROM game_saves WHERE user_id = ? AND game = ?").bind(user.id, game).first<{ data: string; at: number }>();
        return json({ data: row ? JSON.parse(row.data) : null, at: row?.at ?? null });
      }
      const b = await body<{ g?: unknown; data?: unknown }>(req);
      const game = typeof b.g === "string" ? b.g : "";
      if (!SAVE_GAMES.has(game) || !b.data || typeof b.data !== "object") return fail(400, "bad_save");
      const text = JSON.stringify(b.data);
      if (text.length > (SAVE_MAX_FOR[game] ?? SAVE_MAX)) return fail(400, "too_big");
      const t = now();
      await db
        .prepare(
          `INSERT INTO game_saves (user_id, game, data, at) VALUES (?, ?, ?, ?)
           ON CONFLICT (user_id, game) DO UPDATE SET data = excluded.data, at = excluded.at WHERE game_saves.at <= ?`,
        )
        .bind(user.id, game, text, t, t - SAVE_GAP_S)
        .run();
      return json({ ok: true, at: t });
    }

    if (path === "profile" && method === "PUT") {
      const b = await body<{ profile: unknown }>(req);
      const stored = await db.prepare("SELECT xp, profile FROM users WHERE id = ?").bind(user.id).first<{ xp: number; profile: string | null }>();
      const old = stored?.xp ?? 0;
      // XP and badges only ever grow: keep what the account already has (an owner's grant in Admin › Accounts, or another
      // device's progress) even when this device sends an older copy before it has heard of it
      keepGrown(b.profile, stored?.profile ?? null, old);
      const cols = profileColumns(b.profile);
      if (!cols) return fail(400, "bad_profile");
      const jump = cols.xp - old;
      await db.batch([
        db
          .prepare(
            // a supporter's badge rides on the flair code as "~s" (server/support.ts withSup)
            "UPDATE users SET profile = ?, profile_at = ?, hat = ? || CASE WHEN sup = 1 THEN '~s' ELSE '' END, level = ?, xp = ?, seen_at = ?, country = COALESCE(?, country) WHERE id = ?",
          )
          .bind(cols.text, now(), cols.hat, cols.level, cols.xp, now(), playerCountry(req), user.id),
        // this week's points: a normal gain counts; a big jump or a drop moves the base instead
        db
          .prepare(
            `INSERT INTO xp_weeks (user_id, week, base, xp) VALUES (?, ?, ?, ?)
             ON CONFLICT (user_id, week) DO UPDATE SET
               base = xp_weeks.base + CASE WHEN excluded.xp < xp_weeks.xp OR excluded.xp - xp_weeks.xp > ${WEEK_JUMP} THEN excluded.xp - xp_weeks.xp ELSE 0 END,
               xp = excluded.xp`,
          )
          .bind(user.id, weekKey(), jump >= 0 && jump <= WEEK_JUMP ? old : cols.xp, cols.xp),
      ]);
      return json({ ok: true, hat: cols.hat, level: cols.level });
    }

    if (path === "score" && method === "POST") {
      const b = await body<{
        game: string;
        mode: string;
        score: number;
        won: boolean;
        day: string;
      }>(req);
      // banned players are told "ok" but nothing is stored
      if (user.banned) return json({ ok: true });
      const game = String(b.game ?? "");
      const mode = String(b.mode ?? "");
      const score = Math.round(Number(b.score));
      if (
        !(SCORE_GAMES.has(game) || VS_GAMES.has(game)) ||
        // these boards are written by the table server only (a time the browser reports can't be trusted)
        serverBoards[game] ||
        !(MODES.has(mode) || (mode === "online" && BOT_ONLINE.has(game))) ||
        !Number.isFinite(score) ||
        score < 0 ||
        score > MAX_SCORE ||
        // a reaction under 100 ms is a guess (or a forged score), never a reaction
        (mode === "ms" && score < 100) ||
        // typing speed in keystrokes a minute: past the fastest typists on record (Korean 타수 included) is pasted text
        (game === "typing" && score > TYPING_MAX)
      )
        return fail(400, "bad_score");
      if (!(await allow(db, `score:${user.id}`, 120, 3600)))
        return fail(429, "slow_down");
      // daily puzzles use the player's local date; accept it only within a day of UTC
      let day = utcDay();
      if (typeof b.day === "string" && /^\d{4}-\d{2}-\d{2}$/.test(b.day)) {
        const diff = Math.abs(Date.parse(`${b.day}T12:00:00Z`) - Date.now());
        if (diff < 40 * 3600 * 1000) day = b.day;
      }
      await db
        .prepare(
          "INSERT INTO scores (user_id, game, mode, score, won, day, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
        )
        .bind(user.id, game, mode, score, b.won ? 1 : 0, day, now())
        .run();
      return json({ ok: true });
    }

    if (path === "history" && method === "GET") {
      const rows = await db
        .prepare(
          "SELECT game, mode, score, won, created_at AS at FROM scores WHERE user_id = ? ORDER BY created_at DESC LIMIT 30",
        )
        .bind(user.id)
        .all<{
          game: string;
          mode: string;
          score: number;
          won: number;
          at: number;
        }>();
      const totals = await db
        .prepare(
          "SELECT game, COUNT(*) AS played, SUM(won) AS won, MAX(score) AS best FROM scores WHERE user_id = ? GROUP BY game",
        )
        .bind(user.id)
        .all<{ game: string; played: number; won: number; best: number }>();
      return json({ recent: rows.results ?? [], totals: totals.results ?? [] });
    }

    // ---- admin --------------------------------------------------------------
    if (path.startsWith("admin/")) {
      const staff = await staffFor(db, env.ADMIN_USERNAMES, user);
      if (!staff) return fail(404, "not_found");
      const sub = path.slice(6);
      const need = permFor(sub);
      if (need && !staff.perms.includes(need)) return fail(403, "no_permission");
      try {
        return await admin(db, sub, method, url, req, user, staff, env);
      } catch (e) {
        if (e instanceof SyntaxError || (e instanceof Error && e.message === "too large")) throw e;
        // the team sees the real cause (27 Nov 2026: a bare "server_error" hid a broken card through four releases)
        console.error(e);
        return json({ error: "server_error", detail: String((e as Error)?.message ?? e).slice(0, 300) }, 500);
      }
    }

    return fail(404, "not_found");
  } catch (e) {
    if (
      e instanceof SyntaxError ||
      (e instanceof Error && e.message === "too large")
    )
      return fail(400, "bad_request");
    console.error(e);
    return fail(500, "server_error");
  }
};

/**
 * Once: embed counts from before host clean-up were keyed by the raw hostname
 * (www.example.com, example.com and games.example.com as three sites). Fold them into
 * one row per registrable domain and fill embed_sites with first/last-seen days.
 */
async function migrateEmbedSites(db: D1Database) {
  const flag = "migrated:embed_sites_v1";
  if (await db.prepare("SELECT 1 FROM settings WHERE key = ?").bind(flag).first()) return;
  // claim the job first so two fresh isolates can't both fold the same rows
  const claimed = await db.prepare("INSERT OR IGNORE INTO settings (key, value, updated_at) VALUES (?, '1', ?)").bind(flag, now()).run();
  if (!claimed.meta.changes) return;
  const rows = await db
    .prepare("SELECT host, game, MIN(day) AS first, MAX(day) AS last, SUM(n) AS n FROM embed_counters GROUP BY host, game")
    .all<{ host: string; game: string; first: string; last: string; n: number }>();
  const stmts: D1PreparedStatement[] = [];
  const dayStart = (d: string) => Math.floor(Date.parse(`${d}T00:00:00Z`) / 1000);
  for (const r of rows.results ?? []) {
    const host = normalizeHost(r.host);
    const site = host ? siteOf(host) : null;
    if (site !== r.host) {
      // move the daily rows to the clean key (or drop junk like "null")
      if (site)
        stmts.push(
          db
            .prepare(
              "INSERT INTO embed_counters (day, game, host, n) SELECT day, game, ?, n FROM embed_counters WHERE host = ? AND game = ? ON CONFLICT(day, game, host) DO UPDATE SET n = n + excluded.n",
            )
            .bind(site, r.host, r.game),
        );
      stmts.push(db.prepare("DELETE FROM embed_counters WHERE host = ? AND game = ?").bind(r.host, r.game));
    }
    if (site && host && !isOwnSite(host))
      stmts.push(
        db
          .prepare(
            `INSERT INTO embed_sites (site, game, first_seen, last_seen, loads, host) VALUES (?, ?, ?, ?, ?, ?)
             ON CONFLICT(site, game) DO UPDATE SET first_seen = MIN(first_seen, excluded.first_seen), last_seen = MAX(last_seen, excluded.last_seen),
             loads = loads + excluded.loads`,
          )
          .bind(site, r.game, dayStart(r.first), dayStart(r.last) + 43_200, r.n, host),
      );
  }
  try {
    for (let i = 0; i < stmts.length; i += 50) await db.batch(stmts.slice(i, i + 50));
  } catch (e) {
    await db.prepare("DELETE FROM settings WHERE key = ?").bind(flag).run();
    throw e;
  }
}

/** Admin › Home spotlight › Game wall: pinned games and sizes on the home page's wall (src/lib/homeWall.ts). */
async function readWall(db: D1Database): Promise<WallSetting> {
  const row = await db.prepare("SELECT value FROM settings WHERE key = 'wall'").first<{ value: string }>();
  return parseWall(row?.value, anyGame);
}

/** Admin › Home spotlight › Home rows: the first covers of each home page row (src/lib/homeWall.ts). */
async function readRows(db: D1Database): Promise<RowsSetting> {
  const row = await db.prepare("SELECT value FROM settings WHERE key = 'rows'").first<{ value: string }>();
  return parseRows(row?.value, isRow, fitsRow);
}

/** Admin › Home spotlight › Home rows: the featured game of each category page. */
async function readFeatured(db: D1Database): Promise<FeaturedSetting> {
  const row = await db.prepare("SELECT value FROM settings WHERE key = 'featured'").first<{ value: string }>();
  return parseFeatured(row?.value);
}

async function readAds(db: D1Database): Promise<AdSettings> {
  const row = await db.prepare("SELECT value FROM settings WHERE key = 'ads'").first<{ value: string }>();
  return parseAds(row?.value);
}

async function admin(db: D1Database, path: string, method: string, url: URL, req: Request, me: User, staff: Staff, env: Env): Promise<Response> {
  if (path === "me" && method === "GET") return json({ ok: true, username: me.username, role: staff.role, perms: staff.perms });

  // ---- Supporters (perm support): the program's switches, the Patreon link and its numbers (server/support.ts) ----
  if (path === "support") {
    if (method === "PUT") {
      const b = (await req.json().catch(() => null)) as Record<string, unknown> | null;
      if (!b || typeof b !== "object") return fail(400, "bad_request");
      const cur = await readSupport(db);
      const next = cleanSupport({ ...cur, ...Object.fromEntries(["on", ...SUPPORT_PIECES].filter((k) => typeof b[k] === "boolean").map((k) => [k, b[k]])) });
      await writeSupport(db, next);
    } else if (method !== "GET") return fail(405, "method");
    const [set, link, nums] = await Promise.all([readSupport(db), readPatreon(db), supportNumbers(db)]);
    return json({ set, ready: patreonReady(env), patreon: link ? { name: link.name, at: link.at } : null, nums });
  }
  if (path === "support/connect" && method === "POST") {
    // the creator page belongs to the business: owners only
    if (staff.role !== "owner") return fail(403, "no_permission");
    if (!patreonReady(env)) return fail(503, "no_client");
    return json({ url: await startSignIn(db, env, url.origin, "creator", me.id, "/admin/") });
  }
  if (path === "support/disconnect" && method === "POST") {
    if (staff.role !== "owner") return fail(403, "no_permission");
    await db.prepare("DELETE FROM settings WHERE key = 'patreon'").run();
    return json({ ok: true });
  }

  // ---- the Advertise page: its switch and a preview of exactly what it would show (perm sponsors) ----
  if (path === "sponsors/advertise") {
    if (method === "PUT") {
      const b = (await req.json().catch(() => null)) as { on?: unknown } | null;
      if (!b || typeof b.on !== "boolean") return fail(400, "bad_request");
      await setAdvertise(db, b.on);
    } else if (method !== "GET") return fail(405, "method");
    const [on, s] = await Promise.all([advertiseOn(db), advertiseStats(db)]);
    return json({ on, floor: FLOOR, raw: s, shown: publicStats(s) });
  }
  // ---- sponsors: card backs and buttons ----
  if (path.startsWith("sponsors")) return await sponsorRoutes(db, path, method, req, staff);

  // ---- inbox: hello@gamelake.com (server/mail.ts) ----
  if (path === "mail" || path.startsWith("mail/")) {
    const lobby = env.LOBBY;
    const mailer = lobby ? lobby.get(lobby.idFromName("mailer")) : null;
    return await mailRoutes(db, path, method, url, req, me.username ?? me.id, mailer);
  }

  // ---- moderation: chat reports, stopped lines, mutes, appeals (server/moderation.ts) ----
  if (path.startsWith("players/")) {
    const r = await accountRoutes(db, path, method, url, req, me.username ?? me.id, staff.perms);
    if (r) return r;
  }
  if (path === "moderation" || path.startsWith("moderation/")) return await moderationRoutes(db, path, method, url, req, me.username ?? me.id);

  // ---- Search indexing (the index plan, server/indexWatch.ts) and guide authors (server/authors.ts): perm seo ----
  if (path === "indexing" || path.startsWith("indexing/")) return await indexingRoutes(db, path, method, req, me.username ?? me.id);
  if (path === "authors" || path.startsWith("authors/")) return await authorRoutes(db, path, method, req, me.username ?? me.id);
  if (path === "guide-dates" || path.startsWith("guide-dates/")) return await guideDateRoutes(db, path, method, req, me.username ?? me.id);

  // ---- notifications: the bell on Me and the floating card (server/notices.ts) ----
  if (path === "notices" || path.startsWith("notices/")) return await noticeRoutes(db, path, method, req, me.username ?? me.id);

  // ---- health: errors, games switched off, detailed logging ----
  if (path === "health" || path.startsWith("health/")) return await healthRoutes(db, path, method, url, req);

  // ---- team: admins and moderators ----
  if (path.startsWith("staff")) return await staffRoutes(db, path, method, req, me, staff, env);

  if (path === "insights" && method === "GET") {
    return json(await insights(db, rangeOf(url.searchParams.get("range"), 7)));
  }
  if (path.startsWith("insights/") && method === "GET") {
    const range = rangeOf(url.searchParams.get("range"), 30);
    if (path === "insights/game") {
      const id = url.searchParams.get("id") ?? "";
      if (!/^[a-z0-9-]{2,40}$/.test(id)) return fail(400, "bad_game");
      return json(await gameInsights(db, id, range));
    }
    if (path === "insights/countries") return json(await countryList(db, range));
    if (path === "insights/pages") return json(await pagesList(db, range));
    if (path === "insights/page") {
      const p = url.searchParams.get("path") ?? "";
      const g = url.searchParams.get("game") ?? "";
      if (!/^\/[\w\-.~%/]{0,99}$/.test(p) || (g && !/^[a-z0-9]{2,24}$/.test(g))) return fail(400, "bad_page");
      return json(await pageDetail(db, p, range, g));
    }
    if (path === "insights/sources") return json(await sourceList(db, range));
    if (path === "insights/invites") return json(await invitesByGame(db, range));
    if (path === "insights/groups") return json(await groups(db, range));
    if (path === "insights/tables") return json(await tablesInsights(db, range));
    if (path === "insights/country") {
      const cc = (url.searchParams.get("cc") ?? "").toUpperCase();
      // the hidden country (content rule) has no page
      if (!/^[A-Z]{2}$/.test(cc) || cc === "IL") return fail(400, "bad_country");
      return json(await countryInsights(db, cc, range));
    }
    return fail(404, "not_found");
  }
  if (path === "people" && method === "GET") {
    const cc = (url.searchParams.get("country") ?? "").toUpperCase();
    return json({ rows: await people(db, (url.searchParams.get("q") ?? "").trim().slice(0, 40), Math.max(0, Number(url.searchParams.get("page") ?? 0) | 0), /^[A-Z]{2}$/.test(cc) ? cc : "", url.searchParams.get("accounts") === "1") });
  }
  if (path === "person" && method === "GET") {
    const p = await person(db, url.searchParams.get("who") ?? "");
    return p ? json(p) : fail(404, "not_found");
  }

  if (path === "stats" && method === "GET") {
    const n = Number(url.searchParams.get("range") ?? 30);
    return json(await analytics(db, [7, 30, 90].includes(n) ? n : 30, ownerNames(env.ADMIN_USERNAMES)));
  }

  if (path === "players" && method === "GET") {
    const q = (url.searchParams.get("q") ?? "").trim().slice(0, 40);
    const filter = url.searchParams.get("filter") ?? "all";
    const page = Math.max(0, Math.min(2000, Number(url.searchParams.get("page") ?? 0) | 0));
    // players' emails are for people with the "accounts" permission (owners, or staff an owner ticked), 4 Dec 2026
    const emails = staff.perms.includes("accounts");
    const { where, args } = await playersWhere(db, filter, q, emails);
    const rows = await db
      .prepare(
        `SELECT u.id, u.name, u.username, u.level, u.hat, u.banned, u.country, u.created_at, u.seen_at, u.age, u.email, u.email_ok,
          (SELECT COUNT(*) FROM scores s WHERE s.user_id = u.id) AS plays
         FROM users u WHERE ${where} ORDER BY u.seen_at DESC LIMIT 50 OFFSET ?`,
      )
      .bind(...args, page * 50)
      .all<{ id: string; username: string | null; banned: number; plays: number }>();
    const list = rows.results ?? [];
    const total = (await db.prepare(`SELECT COUNT(*) AS n FROM users u WHERE ${where}`).bind(...args).first<{ n: number }>())?.n ?? 0;
    const emptyIdle = (await db.prepare(EMPTY_GUESTS_SQL.count).bind(now() - EMPTY_GUEST_DAYS * 86400).first<{ n: number }>())?.n ?? 0;
    const status = await playerStatus(db, list);
    // Google / Discord sign-ins of the ≤ 50 listed players (one IN query; their emails stand in when the account has none)
    const logins = new Map<string, { provider: string; email: string | null }[]>();
    if (list.length) {
      const got = await db
        .prepare(`SELECT user_id, provider, email FROM user_logins WHERE user_id IN (${list.map(() => "?").join(",")})`)
        .bind(...list.map((r) => r.id))
        .all<{ user_id: string; provider: string; email: string | null }>()
        .catch(() => null);
      for (const l of got?.results ?? []) logins.set(l.user_id, [...(logins.get(l.user_id) ?? []), { provider: l.provider, email: l.email }]);
    }
    const hide = <T extends object>(r: T) => (emails ? r : { ...r, email: null, email_ok: 0 });
    return json({
      rows: list.map((r) => ({ ...hide(r), status: status.get(r.id) ?? "fine", logins: (logins.get(r.id) ?? []).map(hide) })),
      total,
      emptyIdle,
    });
  }

  // how many players each filter holds (Admin › Accounts' chips); asked once when the page opens, not per keystroke
  if (path === "players/counts" && method === "GET") {
    const filters = ["all", "accounts", "guests", "empty", "banned", "flagged", "agesigns"];
    const out: Record<string, number> = {};
    for (const f of filters) {
      const { where, args } = await playersWhere(db, f, "");
      try {
        out[f] = (await db.prepare(`SELECT COUNT(*) AS n FROM users u WHERE ${where}`).bind(...args).first<{ n: number }>())?.n ?? 0;
      } catch {
        out[f] = 0;
      }
    }
    return json({ counts: out });
  }

  // Removes guests who never finished a game and haven't been seen for a while (the privacy policy says idle guests may be removed).
  if (path === "players/cleanup" && method === "POST") {
    const cutoff = now() - EMPTY_GUEST_DAYS * 86400;
    const n = (await db.prepare(EMPTY_GUESTS_SQL.count).bind(cutoff).first<{ n: number }>())?.n ?? 0;
    await db.batch([
      db.prepare(`DELETE FROM sessions WHERE user_id IN (${EMPTY_GUESTS_SQL.ids})`).bind(cutoff),
      db.prepare(`DELETE FROM users WHERE id IN (${EMPTY_GUESTS_SQL.ids})`).bind(cutoff),
    ]);
    return json({ ok: true, removed: n });
  }

  // ---- account tools (owners, or staff given "accounts"): password link, score edits, XP, badges, rewards ----
  const am = /^players\/([0-9a-f-]{36})\/(reset|grant|log|scores\/(\d+))$/.exec(path);
  if (am) {
    if (!staff.perms.includes("accounts")) return fail(403, "no_permission");
    const id = am[1];
    const target = await db.prepare("SELECT id, username, banned, profile FROM users WHERE id = ?").bind(id).first<{ id: string; username: string | null; banned: number; profile: string | null }>();
    if (!target) return fail(404, "not_found");
    // only owners may change another member of the team
    if (staff.role !== "owner" && (await staffFor(db, env.ADMIN_USERNAMES, { ...target, banned: 0 }))) return fail(403, "protected");
    const actor = me.username ?? me.id;
    const log = (action: string, detail: string) => db.prepare("INSERT INTO admin_log (at, actor, user_id, action, detail) VALUES (?, ?, ?, ?, ?)").bind(now(), actor, id, action, detail.slice(0, 300));

    if (am[2] === "log" && method === "GET") {
      const rows = await db.prepare("SELECT at, actor, action, detail FROM admin_log WHERE user_id = ? ORDER BY at DESC LIMIT 50").bind(id).all();
      return json({ rows: rows.results ?? [] });
    }
    if (am[2] === "reset" && method === "POST") {
      if (!target.username) return fail(400, "guest");
      if (target.banned) return fail(400, "user_banned");
      const token = randomToken();
      await db.batch([
        // one live link per player: a new one replaces any older one
        db.prepare("DELETE FROM pass_resets WHERE user_id = ? AND used_at IS NULL").bind(id),
        db.prepare("INSERT INTO pass_resets (token_hash, user_id, created_by, created_at, expires_at) VALUES (?, ?, ?, ?, ?)").bind(await sha256(token), id, actor, now(), now() + RESET_HOURS * 3600),
        log("reset_link", `${RESET_HOURS} h link`),
      ]);
      return json({ ok: true, link: `${url.origin}/reset-password/#t=${token}`, hours: RESET_HOURS });
    }
    if (am[3] && method === "PATCH") {
      const b = await body<{ score: number; won: boolean }>(req);
      const sid = Number(am[3]);
      const old = await db.prepare("SELECT game, mode, score, won FROM scores WHERE id = ? AND user_id = ?").bind(sid, id).first<{ game: string; mode: string; score: number; won: number }>();
      if (!old) return fail(404, "not_found");
      const score = Number(b.score);
      if (!Number.isFinite(score) || score < 0 || score > 1e9) return fail(400, "bad_score");
      const won = typeof b.won === "boolean" ? (b.won ? 1 : 0) : old.won;
      await db.batch([
        db.prepare("UPDATE scores SET score = ?, won = ? WHERE id = ?").bind(score, won, sid),
        log("score", `${old.game} ${old.mode}: ${old.score} → ${score}${won !== old.won ? (won ? ", now a win" : ", now not a win") : ""}`),
      ]);
      return json({ ok: true });
    }
    if (am[2] === "grant" && method === "POST") {
      const b = await body<{ xp: number; badge: string; reward: string }>(req);
      const xp = b.xp === undefined ? 0 : Math.round(Number(b.xp));
      const badge = typeof b.badge === "string" && b.badge ? b.badge : null;
      const reward = typeof b.reward === "string" && b.reward ? b.reward : null;
      // XP only goes up: a device keeps the highest XP it has seen, so taking some away would come back on its next save
      if (!Number.isFinite(xp) || xp < 0 || xp > 100_000) return fail(400, "bad_xp");
      if (badge && !BADGE_IDS.has(badge)) return fail(400, "bad_badge");
      if (reward && !GIFT_IDS.has(reward)) return fail(400, "bad_reward");
      if (!xp && !badge && !reward) return fail(400, "nothing");
      let p: Record<string, unknown> = {};
      try {
        p = target.profile ? (JSON.parse(target.profile) as Record<string, unknown>) : {};
      } catch {
        p = {};
      }
      const day = new Date().toISOString().slice(0, 10);
      const ach = { ...((p.ach as Record<string, string>) ?? {}) };
      if (badge) ach[badge] = ach[badge] ?? day;
      // a gift reads as owned everywhere the rewards are worked out (`owns` in src/lib/rewards.ts)
      if (reward) ach[`gift:${reward}`] = day;
      p.ach = ach;
      p.xp = Math.max(0, Number(p.xp) || 0) + xp;
      const cols = profileColumns(p);
      if (!cols) return fail(400, "bad_profile");
      const what = [xp ? `+${xp} XP` : "", badge ? `badge ${badge}` : "", reward ? `reward ${reward}` : ""].filter(Boolean).join(", ");
      await db.batch([
        db.prepare("UPDATE users SET profile = ?, profile_at = ?, hat = ? || CASE WHEN sup = 1 THEN '~s' ELSE '' END, level = ?, xp = ? WHERE id = ?").bind(cols.text, now(), cols.hat, cols.level, cols.xp, id),
        // given XP is not this week's play: move the week's base with it so the weekly board doesn't count it
        db.prepare("UPDATE xp_weeks SET base = base + ?, xp = xp + ? WHERE user_id = ? AND week = ?").bind(xp, xp, id, weekKey()),
        log("grant", what),
      ]);
      return json({ ok: true, level: cols.level, xp: cols.xp });
    }
    return fail(405, "method");
  }

  const pm = /^players\/([0-9a-f-]{36})$/.exec(path);
  if (pm) {
    const id = pm[1];
    if (method === "GET") {
      const u = await db.prepare("SELECT id, name, username, level, hat, banned, country, created_at, seen_at, xp, json_extract(profile, '$.ach') AS ach FROM users WHERE id = ?").bind(id).first<Record<string, unknown>>();
      if (!u) return fail(404, "not_found");
      // badges and owner gifts, for Admin › Accounts (only ids: nothing else of the saved progress leaves the server)
      let ach: string[] = [];
      try {
        ach = u.ach ? Object.keys(JSON.parse(String(u.ach)) as object) : [];
      } catch {
        ach = [];
      }
      u.ach = ach;
      const scores = await db.prepare("SELECT id, game, mode, score, won, created_at FROM scores WHERE user_id = ? ORDER BY created_at DESC LIMIT 50").bind(id).all();
      return json({ user: u, scores: scores.results ?? [] });
    }
    if (method === "PATCH" || method === "DELETE") {
      // only owners may act on another member of the team
      const target = await db.prepare("SELECT id, username, banned FROM users WHERE id = ?").bind(id).first<{ id: string; username: string | null; banned: number }>();
      if (target && staff.role !== "owner" && (await staffFor(db, env.ADMIN_USERNAMES, { ...target, banned: 0 }))) return fail(403, "protected");
    }
    if (method === "PATCH") {
      const b = await body<{ banned: boolean; resetName: boolean; name: string }>(req);
      if (id === me.id && b.banned) return fail(400, "cannot_ban_self");
      if (typeof b.banned === "boolean") {
        await db.prepare("UPDATE users SET banned = ? WHERE id = ?").bind(b.banned ? 1 : 0, id).run();
        // a ban also signs the player out everywhere
        if (b.banned) await db.prepare("DELETE FROM sessions WHERE user_id = ?").bind(id).run();
      }
      if (b.resetName) {
        await db.prepare("UPDATE users SET name = ? WHERE id = ?").bind(`Player${100 + Math.floor(Math.random() * 900)}`, id).run();
      } else if (b.name !== undefined) {
        const name = cleanName(b.name);
        if (!name) return fail(400, "bad_name");
        await db.prepare("UPDATE users SET name = ? WHERE id = ?").bind(name, id).run();
      }
      return json({ ok: true });
    }
    if (method === "DELETE") {
      if (id === me.id) return fail(400, "cannot_delete_self");
      await db.batch(deleteUserRows(db, id));
      return json({ ok: true });
    }
  }

  if (path === "scores" && method === "GET") {
    const game = url.searchParams.get("game") ?? "";
    const sort = url.searchParams.get("sort") === "top" ? "s.score DESC" : "s.created_at DESC";
    let where = "1 = 1";
    const args: string[] = [];
    if (SCORE_GAMES.has(game) || VS_GAMES.has(game)) {
      where += " AND s.game = ?";
      args.push(game);
    }
    const rows = await db
      .prepare(
        `SELECT s.id, s.game, s.mode, s.score, s.won, s.created_at, s.user_id, u.name, u.username, u.banned
         FROM scores s JOIN users u ON u.id = s.user_id WHERE ${where} ORDER BY ${sort} LIMIT 100`,
      )
      .bind(...args)
      .all<{ id: number; game: string; mode: string; score: number; user_id: string }>();
    const list = rows.results ?? [];
    // "Looks wrong": the board's best that is at least twice as good as the next player's best (half the time on a
    // time board). A hint for a person to look at, never acted on by itself. One query per board on the page (≤ 30).
    const boards = [...new Set(list.filter((r) => !VS_GAMES.has(r.game)).map((r) => `${r.game}\t${r.mode}`))].slice(0, 30);
    const timeBoard = (game: string, mode: string) => mode === "time" || mode === "ms" || !!serverBoards[game]?.includes(mode) || TIME_GAMES.has(game) || (mode === "daily" && DAILY_TIME_GAMES.has(game));
    const best = new Map<string, { uid: string; v: number; next: number }>();
    if (boards.length) {
      const res = await db.batch(
        boards.map((b) => {
          const [game, mode] = b.split("\t");
          const time = timeBoard(game, mode);
          return db
            .prepare(
              `SELECT user_id, ${time ? "MIN" : "MAX"}(score) AS v FROM scores WHERE game = ? AND mode = ? AND score > 0
               GROUP BY user_id ORDER BY v ${time ? "ASC" : "DESC"} LIMIT 2`,
            )
            .bind(game, mode);
        }),
      );
      res.forEach((r, i) => {
        const top = (r.results ?? []) as { user_id: string; v: number }[];
        if (top.length === 2) best.set(boards[i], { uid: top[0].user_id, v: top[0].v, next: top[1].v });
      });
    }
    const odd = (r: (typeof list)[number]) => {
      const b = best.get(`${r.game}\t${r.mode}`);
      if (!b || b.uid !== r.user_id || r.score !== b.v || b.next <= 0) return false;
      return timeBoard(r.game, r.mode) ? r.score * 2 <= b.next : r.score >= b.next * 2;
    };
    return json({ rows: list.map((r) => ({ ...r, odd: odd(r) })) });
  }

  const sm = /^scores\/(\d+)$/.exec(path);
  if (sm && method === "DELETE") {
    await db.prepare("DELETE FROM scores WHERE id = ?").bind(Number(sm[1])).run();
    return json({ ok: true });
  }

  // the review queue (23 Nov 2026, Shoaib: the list grew into one endless page): one status at a time, 25 a page, search, counts per status
  if (path === "submissions" && method === "GET") {
    const status = url.searchParams.get("status") ?? "";
    const q = (url.searchParams.get("q") ?? "").trim().slice(0, 60);
    const page = Math.max(0, Math.min(400, Number(url.searchParams.get("page") ?? 0) | 0));
    const where: string[] = [];
    const args: (string | number)[] = [];
    if (SUBMISSION_STATUSES.has(status)) (where.push("status = ?"), args.push(status));
    if (q) (where.push("(title LIKE ? OR name LIKE ? OR email LIKE ?)"), args.push(`%${q}%`, `%${q}%`, `%${q}%`));
    const w = where.length ? `WHERE ${where.join(" AND ")}` : "";
    const [rows, counts] = await db.batch([
      db.prepare(`SELECT * FROM game_submissions ${w} ORDER BY created_at DESC LIMIT 26 OFFSET ?`).bind(...args, page * 25),
      db.prepare("SELECT status, COUNT(*) AS n FROM game_submissions GROUP BY status"),
    ]);
    const list = (rows.results ?? []) as unknown[];
    return json({ rows: list.slice(0, 25), more: list.length > 25, counts: Object.fromEntries(((counts.results ?? []) as { status: string; n: number }[]).map((c) => [c.status, c.n])) });
  }
  const subm = /^submissions\/(\d+)$/.exec(path);
  if (subm && method === "PATCH") {
    const b = await body<{ status: string; note: string }>(req);
    if (b.status !== undefined && !SUBMISSION_STATUSES.has(String(b.status))) return fail(400, "bad_status");
    if (b.note !== undefined && (typeof b.note !== "string" || b.note.length > 1000)) return fail(400, "bad_note");
    if (b.status !== undefined) await db.prepare("UPDATE game_submissions SET status = ?, reviewed_at = ? WHERE id = ?").bind(String(b.status), now(), Number(subm[1])).run();
    if (b.note !== undefined) await db.prepare("UPDATE game_submissions SET note = ? WHERE id = ?").bind(b.note.trim(), Number(subm[1])).run();
    return json({ ok: true });
  }
  if (subm && method === "DELETE") {
    await db.prepare("DELETE FROM game_submissions WHERE id = ?").bind(Number(subm[1])).run();
    return json({ ok: true });
  }
  // ---- Admin › Player reports: what players send with "Report a problem" (rows of the contributions table) ----
  if (path === "contributions" && method === "GET") {
    const kind = url.searchParams.get("kind") ?? "";
    const status = url.searchParams.get("status") ?? "";
    const lang = url.searchParams.get("lang") ?? "";
    const where: string[] = [];
    const args: string[] = [];
    if (REPORT_KINDS.has(kind)) (where.push("c.kind = ?"), args.push(kind));
    if (REPORT_STATUSES.has(status)) (where.push("c.status = ?"), args.push(status));
    if (LOCALES.has(lang)) (where.push("c.locale = ?"), args.push(lang));
    const rows = await db
      .prepare(
        `SELECT c.id, c.kind, c.status, c.locale, c.ref, c.text, c.email, c.device, c.page, c.assignee, c.note, c.created_at, c.user_id,
                u.name AS user_name, u.username AS username
         FROM contributions c LEFT JOIN users u ON u.id = c.user_id
         ${where.length ? `WHERE ${where.join(" AND ")}` : ""} ORDER BY c.created_at DESC LIMIT 200`,
      )
      .bind(...args)
      .all();
    const counts = await db
      .prepare("SELECT kind, COUNT(*) AS n FROM contributions WHERE status = 'new' GROUP BY kind")
      .all<{ kind: string; n: number }>();
    return json({ rows: rows.results ?? [], newByKind: Object.fromEntries((counts.results ?? []).map((r) => [r.kind, r.n])) });
  }
  const contrib = /^contributions\/(\d+)$/.exec(path);
  if (contrib && method === "PATCH") {
    const b = await body<{ status: string; assign: boolean; note: string }>(req);
    const id = Number(contrib[1]);
    const sets: string[] = [];
    const args: (string | number | null)[] = [];
    if (b.status !== undefined) {
      if (!REPORT_STATUSES.has(String(b.status))) return fail(400, "bad_status");
      sets.push("status = ?");
      args.push(String(b.status));
    }
    if (b.assign === true) {
      sets.push("assignee = ?");
      args.push(me.username ?? me.name);
    }
    if (b.note !== undefined) {
      sets.push("note = ?");
      args.push(cleanText(b.note, 0, 600, true) ?? "");
    }
    if (!sets.length) return fail(400, "nothing_to_change");
    await db.prepare(`UPDATE contributions SET ${sets.join(", ")} WHERE id = ?`).bind(...args, id).run();
    return json({ ok: true });
  }
  if (contrib && method === "DELETE") {
    await db.prepare("DELETE FROM contributions WHERE id = ?").bind(Number(contrib[1])).run();
    return json({ ok: true });
  }
  if (path === "embeds" && method === "GET") {
    // One row per embedding site (registrable domain), with its games, first/last seen,
    // loads (every time the frame opens) and viewers (anonymous daily ids, summed over days).
    const since = utcDay(Date.now() - 29 * 86_400_000);
    const [games30, sites, loads30, viewers30, viewersGame30, states, blocks, totals] = await Promise.all([
      db
        .prepare("SELECT game, SUM(n) AS n FROM embed_counters WHERE day >= ? AND host != '?' AND game != '_copy' GROUP BY game")
        .bind(since)
        .all<{ game: string; n: number }>(),
      db
        .prepare("SELECT site, game, first_seen, last_seen, loads, host, how FROM embed_sites ORDER BY last_seen DESC LIMIT 2000")
        .all<{ site: string; game: string; first_seen: number; last_seen: number; loads: number; host: string; how: string }>(),
      db
        .prepare("SELECT host AS site, game, SUM(n) AS n FROM embed_counters WHERE day >= ? GROUP BY host, game")
        .bind(since)
        .all<{ site: string; game: string; n: number }>(),
      db
        .prepare("SELECT site, COUNT(DISTINCT day || vid) AS n FROM embed_viewers WHERE day >= ? GROUP BY site")
        .bind(since)
        .all<{ site: string; n: number }>(),
      db
        .prepare("SELECT game, COUNT(DISTINCT day || vid) AS n FROM embed_viewers WHERE day >= ? AND site != '?' GROUP BY game")
        .bind(since)
        .all<{ game: string; n: number }>(),
      db.prepare("SELECT site, archived_at, partner, reviewed_at FROM embed_site_state").all<{ site: string; archived_at: number | null; partner: number | null; reviewed_at: number | null }>(),
      db.prepare("SELECT host, reason, created_at FROM embed_blocks ORDER BY created_at DESC").all<{ host: string; reason: string; created_at: number }>(),
      db
        .prepare("SELECT (SELECT COALESCE(SUM(n), 0) FROM embed_counters WHERE day >= ?1) AS loads, (SELECT COUNT(DISTINCT day || vid) FROM embed_viewers WHERE day >= ?1) AS viewers")
        .bind(since)
        .first<{ loads: number; viewers: number }>(),
    ]);
    type SiteRow = {
      site: string;
      hosts: string[];
      first_seen: number;
      last_seen: number;
      loads: number;
      loads30: number;
      viewers30: number;
      archived_at: number | null;
      partner: boolean;
      reviewed_at: number | null;
      /** How we know the site: "ref" its page named itself, "hidden" its page hid its address and the browser told us anyway,
       *  "copy" our game files run on its own server (the strongest wins). */
      how: string;
      games: { game: string; first_seen: number; last_seen: number; loads: number; loads30: number }[];
    };
    const HOW_RANK: Record<string, number> = { ref: 0, hidden: 1, copy: 2 };
    const bySite = new Map<string, SiteRow>();
    const l30 = new Map((loads30.results ?? []).map((r) => [`${r.site} ${r.game}`, r.n]));
    for (const r of sites.results ?? []) {
      let s = bySite.get(r.site);
      if (!s) {
        s = { site: r.site, hosts: [], first_seen: r.first_seen, last_seen: r.last_seen, loads: 0, loads30: 0, viewers30: 0, archived_at: null, partner: false, reviewed_at: null, how: "ref", games: [] };
        bySite.set(r.site, s);
      }
      if ((HOW_RANK[r.how] ?? 0) > (HOW_RANK[s.how] ?? 0)) s.how = r.how;
      if (!s.hosts.includes(r.host)) s.hosts.push(r.host);
      s.first_seen = Math.min(s.first_seen, r.first_seen);
      s.last_seen = Math.max(s.last_seen, r.last_seen);
      s.loads += r.loads;
      const g30 = l30.get(`${r.site} ${r.game}`) ?? 0;
      s.loads30 += g30;
      s.games.push({ game: r.game, first_seen: r.first_seen, last_seen: r.last_seen, loads: r.loads, loads30: g30 });
    }
    for (const v of viewers30.results ?? []) {
      const s = bySite.get(v.site);
      if (s) s.viewers30 = v.n;
    }
    for (const st of states.results ?? []) {
      const s = bySite.get(st.site);
      if (s) Object.assign(s, { archived_at: st.archived_at, partner: !!st.partner, reviewed_at: st.reviewed_at });
    }
    const vg = new Map((viewersGame30.results ?? []).map((r) => [r.game, r.n]));
    const unknownLoads = (loads30.results ?? []).filter((r) => r.site === "?").reduce((a, r) => a + r.n, 0);
    return json({
      sites: [...bySite.values()],
      blocks: blocks.results ?? [],
      perGame: (games30.results ?? []).map((g) => ({ ...g, viewers: vg.get(g.game) ?? 0 })).sort((a, b) => b.n - a.n),
      unknown: { loads: unknownLoads, viewers: (viewers30.results ?? []).find((v) => v.site === "?")?.n ?? 0 },
      totals: { loads: totals?.loads ?? 0, viewers: totals?.viewers ?? 0 },
      now: now(),
      activeDays: 7,
    });
  }

  // archive a site (hide it from the lists until it loads a game again) or bring it back
  // a site's own state in the Embeds page: archived (hidden until it loads a game again), partner, reviewed ("Allow" on a new site)
  if (path === "embeds/sites" && method === "PUT") {
    const b = await body<{ site: string; archived: boolean; partner: boolean; reviewed: boolean }>(req);
    const site = siteFromRaw(b.site);
    if (!site) return fail(400, "bad_host");
    const set: string[] = [];
    const args: (number | null)[] = [];
    if (typeof b.archived === "boolean") (set.push("archived_at = ?"), args.push(b.archived ? now() : null));
    if (typeof b.partner === "boolean") (set.push("partner = ?"), args.push(b.partner ? 1 : 0));
    if (typeof b.reviewed === "boolean") (set.push("reviewed_at = ?"), args.push(b.reviewed ? now() : null));
    if (!set.length) return fail(400, "nothing");
    await db.prepare("INSERT INTO embed_site_state (site) VALUES (?) ON CONFLICT(site) DO NOTHING").bind(site).run();
    await db.prepare(`UPDATE embed_site_state SET ${set.join(", ")} WHERE site = ?`).bind(...args, site).run();
    return json({ ok: true });
  }

  // block a site (and its subdomains) from embedding; unblock it again
  if (path === "embeds/blocks" && (method === "POST" || method === "DELETE")) {
    const b = await body<{ host: string; reason: string }>(req);
    const host = normalizeHost(b.host);
    if (!host) return fail(400, "bad_host");
    if (method === "DELETE") {
      await db.prepare("DELETE FROM embed_blocks WHERE host = ?").bind(host).run();
    } else {
      if (isOwnSite(host)) return fail(400, "own_site");
      const reason = cleanText(b.reason ?? "", 0, 200) ?? "";
      await db
        .prepare("INSERT INTO embed_blocks (host, reason, created_at) VALUES (?, ?, ?) ON CONFLICT(host) DO UPDATE SET reason = excluded.reason")
        .bind(host, reason, now())
        .run();
    }
    invalidateEmbedBlocks();
    return json({ ok: true, host });
  }

  // ---- the home page's game wall (src/lib/homeWall.ts) ----
  if (path === "wall" && method === "GET") return json({ wall: await readWall(db) });
  if (path === "wall" && method === "PUT") {
    const wall = cleanWall(await req.json().catch(() => null), anyGame);
    if (typeof wall === "string") return fail(400, wall);
    await db
      .prepare("INSERT INTO settings (key, value, updated_at) VALUES ('wall', ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at")
      .bind(JSON.stringify(wall), now())
      .run();
    return json({ wall: await readWall(db) });
  }

  // ---- the home page's rows (src/lib/homeWall.ts) ----
  if (path === "rows" && method === "GET") return json({ rows: await readRows(db) });
  if (path === "rows" && method === "PUT") {
    const rows = cleanRows(await req.json().catch(() => null), isRow, fitsRow);
    if (typeof rows === "string") return fail(400, rows);
    await db
      .prepare("INSERT INTO settings (key, value, updated_at) VALUES ('rows', ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at")
      .bind(JSON.stringify(rows), now())
      .run();
    return json({ rows: await readRows(db) });
  }

  // ---- category pages' featured games (src/lib/featured.ts) ----
  if (path === "featured" && method === "GET") return json({ featured: await readFeatured(db) });
  if (path === "featured" && method === "PUT") {
    const featured = cleanFeatured(await req.json().catch(() => null));
    if (typeof featured === "string") return fail(400, featured);
    await db
      .prepare("INSERT INTO settings (key, value, updated_at) VALUES ('featured', ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at")
      .bind(JSON.stringify(featured), now())
      .run();
    return json({ featured: await readFeatured(db) });
  }

  // ---- guide ads (src/lib/adSettings.ts) ----
  if (path === "ads" && method === "GET") return json({ ads: await readAds(db) });

  if (path === "ads" && method === "PUT") {
    const ads = cleanAds(await req.json().catch(() => null));
    if (typeof ads === "string") return fail(400, ads);
    await db
      .prepare("INSERT INTO settings (key, value, updated_at) VALUES ('ads', ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at")
      .bind(JSON.stringify(ads), now())
      .run();
    return json({ ads });
  }

  return fail(404, "not_found");
}

/* ---------------- team (admins and moderators) ---------------- */

type StaffRow = { user_id: string; role: string; perms: string; created_at: number; username: string | null; name: string; seen_at: number };

/**
 * List, add, change and remove team members. Nobody can give out a permission they don't have
 * themselves, change their own access, or touch an owner (owners are set in ADMIN_USERNAMES).
 */
async function staffRoutes(db: D1Database, path: string, method: string, req: Request, me: User, staff: Staff, env: Env): Promise<Response> {
  const owners = (env.ADMIN_USERNAMES ?? "").split(",").map((x) => x.trim()).filter(Boolean);
  const mine = new Set(staff.perms);
  const within = (perms: string[]) => staff.role === "owner" || perms.every((p) => mine.has(p as (typeof PERMS)[number]));
  // every change to the team goes in admin_log (shown on that person's account page), 4 Dec 2026 security audit
  const logStaff = (uid: string, action: string, detail: string) =>
    db.prepare("INSERT INTO admin_log (at, actor, user_id, action, detail) VALUES (?, ?, ?, ?, ?)").bind(now(), me.username ?? me.id, uid, action, detail.slice(0, 300));

  if (path === "staff" && method === "GET") {
    const rows = await db
      .prepare("SELECT s.user_id, s.role, s.perms, s.created_at, u.username, u.name, u.seen_at FROM staff s JOIN users u ON u.id = s.user_id ORDER BY s.created_at")
      .all<StaffRow>();
    return json({
      owners,
      perms: PERMS,
      you: { id: me.id, role: staff.role, perms: staff.perms },
      rows: (rows.results ?? []).map((r) => ({ id: r.user_id, username: r.username, name: r.name, role: r.role, perms: cleanPerms(safeParse(r.perms)), since: r.created_at, seen: r.seen_at })),
    });
  }

  if ((path === "staff" || path === "staff/new") && method === "POST") {
    const b = await body<{ username: string; password?: string; role: string; perms: string[] }>(req);
    const role = cleanRole(b.role);
    const perms = cleanPerms(b.perms);
    if (!role) return fail(400, "bad_role");
    if (!within(perms)) return fail(403, "perm_not_yours");
    const username = cleanUsername(b.username);
    if (!username) return fail(400, "bad_username");
    if (owners.some((o) => o.toLowerCase() === username.toLowerCase())) return fail(409, "is_owner");
    let userId: string;
    if (path === "staff/new") {
      // a brand-new account for someone joining the team
      if (typeof b.password !== "string" || b.password.length < 8 || b.password.length > 200) return fail(400, "bad_password");
      if (await db.prepare("SELECT 1 FROM users WHERE username = ?").bind(username).first()) return fail(409, "username_taken");
      userId = crypto.randomUUID();
      const salt = randomToken(16);
      await db
        .prepare("INSERT INTO users (id, name, username, pass_hash, pass_salt, created_at, seen_at) VALUES (?, ?, ?, ?, ?, ?, ?)")
        .bind(userId, username, username, await hashPassword(b.password, salt), salt, now(), now())
        .run();
    } else {
      const u = await db.prepare("SELECT id, banned FROM users WHERE username = ?").bind(username).first<{ id: string; banned: number }>();
      if (!u) return fail(404, "no_such_user");
      if (u.banned) return fail(400, "user_banned");
      userId = u.id;
    }
    if (userId === me.id) return fail(400, "not_yourself");
    if (await db.prepare("SELECT 1 FROM staff WHERE user_id = ?").bind(userId).first()) return fail(409, "already_staff");
    await db.batch([
      db.prepare("INSERT INTO staff (user_id, role, perms, created_by, created_at) VALUES (?, ?, ?, ?, ?)").bind(userId, role, JSON.stringify(perms), me.id, now()),
      logStaff(userId, "staff:add", `${role}: ${perms.join(", ")}`),
    ]);
    return json({ ok: true, id: userId });
  }

  const m = /^staff\/([0-9a-f-]{36})$/.exec(path);
  if (m) {
    const id = m[1];
    if (id === me.id) return fail(400, "not_yourself");
    const row = await db.prepare("SELECT role, perms FROM staff WHERE user_id = ?").bind(id).first<{ role: string; perms: string }>();
    if (!row) return fail(404, "not_found");
    // you can only manage people whose access you could have given them
    if (!within(cleanPerms(safeParse(row.perms)))) return fail(403, "perm_not_yours");
    if (method === "PATCH") {
      const b = await body<{ role: string; perms: string[] }>(req);
      const role = cleanRole(b.role);
      const perms = cleanPerms(b.perms);
      if (!role) return fail(400, "bad_role");
      if (!within(perms)) return fail(403, "perm_not_yours");
      await db.batch([
        db.prepare("UPDATE staff SET role = ?, perms = ? WHERE user_id = ?").bind(role, JSON.stringify(perms), id),
        logStaff(id, "staff:change", `${row.role} → ${role}: ${perms.join(", ")}`),
      ]);
      return json({ ok: true });
    }
    if (method === "DELETE") {
      await db.batch([db.prepare("DELETE FROM staff WHERE user_id = ?").bind(id), logStaff(id, "staff:remove", row.role)]);
      return json({ ok: true });
    }
  }
  return fail(404, "not_found");
}

function safeParse(raw: string): unknown {
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

/* ---------------- sponsors (server/sponsors.ts) ---------------- */

async function sponsorRoutes(db: D1Database, path: string, method: string, req: Request, staff: Staff): Promise<Response> {
  const v = await readSponsors(db);
  const save = async () => {
    await writeSponsors(db, v, now());
    return json(v);
  };
  const image = async () => parseImage((await body<{ image: string }>(req, MAX_IMAGE_CHARS + 200)).image);
  const dates = (b: { from?: unknown; to?: unknown }): { from?: string; to?: string } | null => {
    const from = b.from ? (isDay(b.from) ? b.from : null) : undefined;
    const to = b.to ? (isDay(b.to) ? b.to : null) : undefined;
    if (from === null || to === null || (from && to && to < from)) return null;
    return { ...(from ? { from } : {}), ...(to ? { to } : {}) };
  };
  if (path === "sponsors" && method === "GET") return json(v);

  // the sponsors themselves: name, link, button label, small text, end-card line, internal contact, logo
  if (path === "sponsors/sponsor" && method === "POST") {
    if (Object.keys(v.sponsors).length >= 200) return fail(400, "too_many");
    const id = randomId();
    v.sponsors[id] = { id, name: "", link: "", label: "" };
    const r = await editSponsor(v.sponsors[id], req);
    if (r) {
      delete v.sponsors[id];
      return r;
    }
    return await save();
  }
  const sm = /^sponsors\/sponsor\/([a-z0-9]{6,12})(\/logo)?$/.exec(path);
  if (sm) {
    const sp = v.sponsors[sm[1]];
    if (!sp) return fail(404, "not_found");
    if (!sm[2] && method === "PUT") return (await editSponsor(sp, req)) ?? (await save());
    if (!sm[2] && method === "DELETE") {
      if (sp.logo) await deleteArt(db, sp.logo.key);
      delete v.sponsors[sp.id];
      for (const [g, d] of Object.entries(v.games)) if (d.sponsor === sp.id) delete v.games[g];
      for (const b of BUNDLES) if (v.bundles[b]?.sponsor === sp.id) delete v.bundles[b];
      for (const j of v.jigsaw) if (j.sponsor === sp.id) delete j.sponsor;
      return await save();
    }
    if (sm[2] && method === "PUT") {
      const img = await image();
      if (!img) return fail(400, "bad_image");
      if (sp.logo && sp.logo.key !== `slogo:${sp.id}`) await deleteArt(db, sp.logo.key);
      await saveArt(db, `slogo:${sp.id}`, img, now());
      sp.logo = { key: `slogo:${sp.id}`, v: now() };
      return await save();
    }
    if (sm[2] && method === "DELETE") {
      if (sp.logo) await deleteArt(db, sp.logo.key);
      delete sp.logo;
      return await save();
    }
  }

  // a game's deal: sponsor, dates and placements; its reward; and the same for the bundles
  const dm = /^sponsors\/(game|bundle)\/([a-z0-9]{2,24})(\/reward(?:\/pic)?)?$/.exec(path);
  if (dm) {
    const [, kind, id, sub] = dm;
    if (kind === "game" ? !isGameId(id) : !(BUNDLES as readonly string[]).includes(id)) return fail(400, "bad_target");
    const holder = kind === "game" ? v.games : (v.bundles as Record<string, Bundle>);
    const rKind: "back" | "ball" = id === "minigolf" ? "ball" : "back";
    if (!sub && method === "PUT") {
      const b = await body<{ sponsor: string; from: string; to: string } & Record<Placement, boolean>>(req);
      if (!isSponsorId(b.sponsor) || !v.sponsors[b.sponsor]) return fail(400, "bad_sponsor");
      const d = dates(b);
      if (!d) return fail(400, "bad_dates");
      const old = holder[id];
      const base = { sponsor: b.sponsor, ...d, ...(old?.reward ? { reward: old.reward } : {}) };
      if (kind === "game") v.games[id] = { ...base, end: !!b.end, button: !!b.button, chip: !!b.chip, spot: !!b.spot };
      else (v.bundles as Record<string, Bundle>)[id] = base;
      return await save();
    }
    if (!sub && method === "DELETE") {
      const pic = holder[id]?.reward?.pic;
      if (pic) await deleteArt(db, pic.key);
      delete holder[id];
      return await save();
    }
    const deal = holder[id];
    if (!deal) return fail(400, "no_deal");
    if (sub === "/reward" && method === "PUT") {
      const b = await body<{ on: boolean; name: string; plays: number; days: number; color: string; glow: string }>(req);
      const name = cleanLabel(b.name, 30);
      if (b.on && !name) return fail(400, "need_name");
      const plays = kind === "game" ? Math.max(1, Math.min(50, Math.round(Number(b.plays) || 5))) : undefined;
      const days = kind === "bundle" ? Math.max(1, Math.min(31, Math.round(Number(b.days) || 3))) : undefined;
      const color = b.color ? cleanHex(b.color) : null;
      const glow = b.glow ? cleanHex(b.glow) : null;
      if ((b.color && !color) || (b.glow && !glow)) return fail(400, "bad_color");
      if (b.on && rKind === "ball" && !color) return fail(400, "need_color");
      if (b.on && rKind === "back" && !deal.reward?.pic) return fail(400, "need_picture");
      deal.reward = {
        on: !!b.on,
        name,
        kind: rKind,
        ...(plays ? { plays } : {}),
        ...(days ? { days } : {}),
        ...(deal.reward?.pic ? { pic: deal.reward.pic } : {}),
        ...(color ? { color } : {}),
        ...(glow ? { glow } : {}),
      };
      return await save();
    }
    if (sub === "/reward/pic" && method === "PUT") {
      const img = await image();
      if (!img) return fail(400, "bad_image");
      const key = `rback:${id}`;
      await saveArt(db, key, img, now());
      deal.reward = { on: false, name: "", kind: "back", ...deal.reward, pic: { key, v: now() } };
      return await save();
    }
  }

  // sponsor jigsaw pictures
  if (path === "sponsors/jigsaw" && method === "POST") {
    const raw = await body<{ image: string; title: string; url: string; sponsor: string }>(req, MAX_IMAGE_CHARS + 600);
    const img = parseImage(raw.image);
    if (!img) return fail(400, "bad_image");
    const title = cleanLabel(raw.title, 60);
    if (!title) return fail(400, "need_title");
    const url = raw.url ? cleanLink(raw.url) : "";
    if (raw.url && !url) return fail(400, "bad_url");
    if (raw.sponsor && !v.sponsors[raw.sponsor]) return fail(400, "bad_sponsor");
    if (v.jigsaw.length >= 40) return fail(400, "too_many");
    const id = randomId();
    await saveArt(db, `jig:${id}`, img, now());
    v.jigsaw.push({ id, title, url: url ?? "", on: true, v: now(), ...(raw.sponsor ? { sponsor: raw.sponsor } : {}) });
    return await save();
  }
  const jm = /^sponsors\/jigsaw\/([a-z0-9]{6,16})$/.exec(path);
  if (jm) {
    const j = v.jigsaw.find((x) => x.id === jm[1]);
    if (!j) return fail(404, "not_found");
    if (method === "PATCH") {
      const b = await body<{ title: string; url: string; on: boolean; dates: string[]; sponsor: string }>(req);
      if (b.title !== undefined) {
        const t = cleanLabel(b.title, 60);
        if (!t) return fail(400, "need_title");
        j.title = t;
      }
      if (b.url !== undefined) {
        const u = b.url ? cleanLink(b.url) : "";
        if (b.url && !u) return fail(400, "bad_url");
        j.url = u ?? "";
      }
      if (b.sponsor !== undefined) {
        if (b.sponsor && !v.sponsors[b.sponsor]) return fail(400, "bad_sponsor");
        if (b.sponsor) j.sponsor = b.sponsor;
        else delete j.sponsor;
      }
      if (typeof b.on === "boolean") j.on = b.on;
      if (b.dates !== undefined) {
        const d = cleanDates(b.dates);
        if (!d) return fail(400, "bad_dates");
        // one sponsor puzzle per day: a date another puzzle already has moves to this one
        for (const o of v.jigsaw) if (o !== j && o.dates) o.dates = o.dates.filter((x) => !d.includes(x));
        j.dates = d;
      }
      return await save();
    }
    if (method === "DELETE") {
      await deleteArt(db, `jig:${j.id}`);
      v.jigsaw = v.jigsaw.filter((x) => x !== j);
      return await save();
    }
  }

  // what a sponsor got: views, people and clicks per placement between two days
  // every sponsor's numbers at once, for All deals (the same counting as one sponsor's report)
  if (path === "sponsors/overview" && method === "GET") {
    const u = new URL(req.url);
    const from = u.searchParams.get("from") ?? "";
    const to = u.searchParams.get("to") ?? "";
    if (!isDay(from) || !isDay(to) || to < from) return fail(400, "bad_report");
    return json(await sponsorReport(db, "", from, to));
  }
  if (path === "sponsors/report" && method === "GET") {
    const u = new URL(req.url);
    const sid = u.searchParams.get("s") ?? "";
    const from = u.searchParams.get("from") ?? "";
    const to = u.searchParams.get("to") ?? "";
    // a share link takes the numbers out of the admin: needs the export permission
    if (u.searchParams.get("link") === "1" && !staff.perms.includes("export")) return fail(403, "no_permission");
    if (!isSponsorId(sid) || !isDay(from) || !isDay(to) || to < from) return fail(400, "bad_report");
    if (u.searchParams.get("link") === "1") {
      return json({ token: await reportToken(db, sid, from, to) });
    }
    return json(await sponsorReport(db, sid, from, to));
  }
  return fail(404, "not_found");
}

/** Fill a sponsor from a request; returns an error response, or null when it's fine. */
async function editSponsor(sp: Sponsor, req: Request): Promise<Response | null> {
  const b = await body<{ name: string; link: string; label: string; tag: string; line: string; contact: string }>(req);
  const name = cleanLabel(b.name, 40);
  if (!name) return fail(400, "need_name");
  const link = b.link ? cleanLink(b.link) : "";
  if (b.link && !link) return fail(400, "bad_url");
  sp.name = name;
  sp.link = link ?? "";
  sp.label = cleanLabel(b.label, 40);
  const tag = cleanLabel(b.tag, 30);
  const line = cleanLabel(b.line, 60);
  const contact = cleanLabel(b.contact, 120);
  if (tag) sp.tag = tag;
  else delete sp.tag;
  if (line) sp.line = line;
  else delete sp.line;
  if (contact) sp.contact = contact;
  else delete sp.contact;
  return null;
}
