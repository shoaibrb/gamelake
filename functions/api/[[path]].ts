/**
 * GameLake API — Cloudflare Pages Function backed by a D1 database bound as `DB`.
 *
 * Players start as silent guests (a random token kept on the device) so scores
 * and leaderboards work with no sign-up. A guest can be claimed with a username
 * and password, which lets the same progress load on any device.
 */

interface Env {
  DB?: D1Database;
}

type User = {
  id: string;
  name: string;
  username: string | null;
  hat: string;
  level: number;
  created_at: number;
};

const SCHEMA = [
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
];

/** Games whose leaderboard ranks by best score; the rest rank by wins against Hop. */
const SCORE_GAMES = new Set([
  "minesweeper",
  "sudoku",
  "wordsearch",
  "crossword",
  "snake",
]);
const VS_GAMES = new Set(["tictactoe", "connect4", "chess"]);
const MODES = new Set(["easy", "medium", "hard", "daily"]);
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
  "Tadpole",
  "Breeze",
  "Maple",
  "Otter",
  "Kiwi",
  "Nova",
  "Puddle",
];

let ready = false;

const now = () => Math.floor(Date.now() / 1000);
const utcDay = (t = Date.now()) => new Date(t).toISOString().slice(0, 10);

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

function b64url(bytes: ArrayBuffer | Uint8Array) {
  const u = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  let s = "";
  for (const b of u) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function randomToken(n = 32) {
  return b64url(crypto.getRandomValues(new Uint8Array(n)));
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
  return name;
}
function cleanUsername(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const u = raw.trim();
  return /^[A-Za-z0-9_]{3,20}$/.test(u) ? u : null;
}

async function body<T>(req: Request): Promise<Partial<T>> {
  const len = Number(req.headers.get("content-length") ?? 0);
  if (len > 16_384) throw new Error("too large");
  const text = await req.text();
  if (text.length > 16_384) throw new Error("too large");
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
      "SELECT u.id, u.name, u.username, u.hat, u.level, u.created_at FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ?",
    )
    .bind(await sha256(m[1]))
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

/** Sliding-window limit stored in D1; returns false once `max` hits happen within `windowSec`. */
async function allow(
  db: D1Database,
  key: string,
  max: number,
  windowSec: number,
) {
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

const publicUser = (u: User) => ({
  id: u.id,
  name: u.name,
  username: u.username,
  claimed: !!u.username,
  hat: u.hat,
  level: u.level,
});

function profileColumns(
  profile: unknown,
): { hat: string; level: number; text: string } | null {
  if (!profile || typeof profile !== "object") return null;
  const text = JSON.stringify(profile);
  if (text.length > 8_000) return null;
  const p = profile as { hat?: unknown; xp?: unknown };
  const hat =
    typeof p.hat === "string" && /^[a-z]{2,12}$/.test(p.hat) ? p.hat : "none";
  // same curve as the client: 150 + 90 per level
  let xp =
    typeof p.xp === "number" && Number.isFinite(p.xp)
      ? Math.max(0, Math.min(p.xp, 10_000_000))
      : 0;
  let level = 1;
  while (xp >= 150 + (level - 1) * 90) {
    xp -= 150 + (level - 1) * 90;
    level++;
  }
  return { hat, level, text };
}

export const onRequest: PagesFunction<Env> = async (ctx) => {
  const { request: req, env } = ctx;
  const db = env.DB;
  if (!db) return fail(503, "accounts_offline");
  if (!ready) {
    await db.batch(SCHEMA.map((s) => db.prepare(s)));
    ready = true;
  }

  const url = new URL(req.url);
  const path = url.pathname.replace(/^\/api\/?/, "").replace(/\/$/, "");
  const method = req.method;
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
          "INSERT INTO users (id, name, created_at, seen_at) VALUES (?, ?, ?, ?)",
        )
        .bind(id, name, now(), now())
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

    // ---- login -------------------------------------------------------------
    if (path === "login" && method === "POST") {
      const b = await body<{ username: string; password: string }>(req);
      const username = cleanUsername(b.username);
      if (!username || typeof b.password !== "string")
        return fail(400, "bad_login");
      if (
        !(await allow(db, `login:${ip}`, 20, 900)) ||
        !(await allow(db, `login-u:${username.toLowerCase()}`, 10, 900))
      )
        return fail(429, "slow_down");
      const row = await db
        .prepare(
          "SELECT id, name, username, hat, level, created_at, pass_hash, pass_salt, profile, profile_at FROM users WHERE username = ?",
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
      const token = await newSession(db, row.id);
      return json({
        token,
        user: publicUser(row),
        profile: row.profile ? JSON.parse(row.profile) : null,
        profileAt: row.profile_at,
      });
    }

    // ---- public leaderboard ------------------------------------------------
    if (path === "leaderboard" && method === "GET") {
      const game = url.searchParams.get("game") ?? "";
      const mode = url.searchParams.get("mode") ?? "";
      const period = url.searchParams.get("period") ?? "all";
      if (!(SCORE_GAMES.has(game) || VS_GAMES.has(game)) || !MODES.has(mode))
        return fail(400, "bad_board");
      const vs = VS_GAMES.has(game);
      const agg = vs ? "SUM(won)" : "MAX(score)";
      let where = "game = ? AND mode = ?";
      const args: (string | number)[] = [game, mode];
      if (mode === "daily" || period === "today") {
        const day = url.searchParams.get("day") ?? utcDay();
        if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return fail(400, "bad_day");
        where += " AND day = ?";
        args.push(day);
      } else if (period === "week") {
        where += " AND created_at > ?";
        args.push(now() - 7 * 86_400);
      }
      if (vs) where += " AND won = 1";
      const top = await db
        .prepare(
          `SELECT b.user_id, b.v, u.name, u.hat, u.level FROM (SELECT user_id, ${agg} AS v, MIN(created_at) AS t FROM scores WHERE ${where} GROUP BY user_id) b
           JOIN users u ON u.id = b.user_id WHERE b.v > 0 ORDER BY b.v DESC, b.t ASC LIMIT 20`,
        )
        .bind(...args)
        .all<{
          user_id: string;
          v: number;
          name: string;
          hat: string;
          level: number;
        }>();
      const me = await currentUser(db, req);
      let mine: { rank: number; value: number } | null = null;
      if (me) {
        const my = await db
          .prepare(
            `SELECT ${agg} AS v FROM scores WHERE ${where} AND user_id = ?`,
          )
          .bind(...args, me.id)
          .first<{ v: number | null }>();
        if (my?.v) {
          const above = await db
            .prepare(
              `SELECT COUNT(*) AS n FROM (SELECT user_id, ${agg} AS v FROM scores WHERE ${where} GROUP BY user_id) WHERE v > ?`,
            )
            .bind(...args, my.v)
            .first<{ n: number }>();
          mine = { rank: (above?.n ?? 0) + 1, value: my.v };
        }
      }
      return json(
        {
          kind: vs ? "wins" : "score",
          rows: (top.results ?? []).map((r, i) => ({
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

    // ---- everything below needs a session ----------------------------------
    const user = await currentUser(db, req);
    if (!user) return fail(401, "no_session");

    if (path === "me" && method === "GET") {
      await db
        .prepare("UPDATE users SET seen_at = ? WHERE id = ?")
        .bind(now(), user.id)
        .run();
      const row = await db
        .prepare("SELECT profile, profile_at FROM users WHERE id = ?")
        .bind(user.id)
        .first<{ profile: string | null; profile_at: number | null }>();
      return json({
        user: publicUser(user),
        profile: row?.profile ? JSON.parse(row.profile) : null,
        profileAt: row?.profile_at ?? null,
      });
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
      await db.batch([
        db.prepare("DELETE FROM scores WHERE user_id = ?").bind(user.id),
        db.prepare("DELETE FROM sessions WHERE user_id = ?").bind(user.id),
        db.prepare("DELETE FROM users WHERE id = ?").bind(user.id),
      ]);
      return json({ ok: true });
    }

    if (path === "register" && method === "POST") {
      if (user.username) return fail(409, "already_claimed");
      const b = await body<{ username: string; password: string }>(req);
      const username = cleanUsername(b.username);
      if (!username) return fail(400, "bad_username");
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
      await db
        .prepare(
          "UPDATE users SET username = ?, pass_hash = ?, pass_salt = ? WHERE id = ?",
        )
        .bind(username, await hashPassword(b.password, salt), salt, user.id)
        .run();
      return json({ user: publicUser({ ...user, username }) });
    }

    if (path === "logout" && method === "POST") {
      const token = (req.headers.get("authorization") ?? "").slice(7);
      await db
        .prepare("DELETE FROM sessions WHERE token_hash = ?")
        .bind(await sha256(token))
        .run();
      return json({ ok: true });
    }

    if (path === "profile" && method === "PUT") {
      const b = await body<{ profile: unknown }>(req);
      const cols = profileColumns(b.profile);
      if (!cols) return fail(400, "bad_profile");
      await db
        .prepare(
          "UPDATE users SET profile = ?, profile_at = ?, hat = ?, level = ?, seen_at = ? WHERE id = ?",
        )
        .bind(cols.text, now(), cols.hat, cols.level, now(), user.id)
        .run();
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
      const game = String(b.game ?? "");
      const mode = String(b.mode ?? "");
      const score = Math.round(Number(b.score));
      if (
        !(SCORE_GAMES.has(game) || VS_GAMES.has(game)) ||
        !MODES.has(mode) ||
        !Number.isFinite(score) ||
        score < 0 ||
        score > MAX_SCORE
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
