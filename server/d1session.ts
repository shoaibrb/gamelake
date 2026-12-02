/**
 * D1 read replication through the Sessions API (Stage 2 of "bring data closer to players", 19 Nov 2026).
 *
 * Without a session every query goes to the primary (Western Europe after Stage 3, Hong Kong before). A session may answer
 * reads from a nearby read-only copy, and keeps "sequential consistency": every query in it sees at least everything the
 * session's bookmark had seen. The page sends the latest bookmark back (header `x-d1-bookmark`, kept per tab in
 * sessionStorage by src/lib/account.ts), so a player always sees their own latest score, sign-up or settings.
 *
 * - Public reads with no bookmark start "first-unconstrained" (any copy).
 * - Reads tied to a signed-in player (me, history) with no bookmark start "first-primary".
 * - Writes always start "first-primary": D1 sends every write to the primary anyway; going through the session gives the
 *   response a bookmark that includes the write, which is what makes "save a score, open the leaderboard" show it.
 * - Admin routes, the start-up schema check and the cron key route stay on plain env.DB (primary), as does the tables Worker.
 *
 * With replication switched off a session behaves exactly like env.DB, so the dashboard switch (D1 → gamelake → Settings →
 * Read replication) is this stage's on/off. Runtimes without the Sessions API (older local wrangler) get plain env.DB.
 */
export const BOOKMARK_HEADER = "x-d1-bookmark";

/** What the route does with the database: decides where a session without a bookmark starts. */
export type DbUse = "primary" | "public" | "player" | "write";

/** API paths that read data tied to the signed-in player (start on the primary when the page has no bookmark yet). */
const PLAYER_READS = new Set(["me", "history", "save"]);
/** Paths kept on plain env.DB: the admin portal, the cron's manual trigger and Patreon's sign-in return and webhook (they write). */
const PRIMARY_ONLY = (path: string) => path === "admin" || path.startsWith("admin/") || path === "push/tick" || path.startsWith("patreon/") || path.startsWith("auth/");

export function dbUse(path: string, method: string): DbUse {
  if (PRIMARY_ONLY(path)) return "primary";
  if (method !== "GET" && method !== "HEAD") return "write";
  return PLAYER_READS.has(path) ? "player" : "public";
}

/** D1 bookmarks are hex groups (e.g. 0000002a-00000001-00004fbc-<hash>). Anything else is ignored, never passed on. */
const BOOKMARK = /^[0-9a-f]{8}-[0-9a-f]{8}-[0-9a-f]{8}-[0-9a-f]{16,64}$/i;
export const validBookmark = (b: string | null | undefined): b is string => !!b && b.length <= 120 && BOOKMARK.test(b);

type SessionDb = D1Database & { withSession?: (c?: string) => D1DatabaseSession };

export type DbSession = {
  /** Use this like env.DB (prepare / batch). */
  db: D1Database;
  /** The bookmark to send back, once a query has run; null when there is nothing to send. */
  bookmark: () => string | null;
};

export function openSession(env: D1Database, req: Request, use: DbUse): DbSession {
  const raw = env as SessionDb;
  if (use === "primary" || typeof raw.withSession !== "function") return { db: env, bookmark: () => null };
  const sent = req.headers.get(BOOKMARK_HEADER);
  const start = use === "write" ? "first-primary" : validBookmark(sent) ? sent : use === "player" ? "first-primary" : "first-unconstrained";
  const session = raw.withSession(start);
  return {
    // a session has prepare() and batch(), which is all the API and server/* use
    db: session as unknown as D1Database,
    bookmark: () => {
      const b = session.getBookmark();
      return validBookmark(b) ? b : null;
    },
  };
}

/** Puts the session's bookmark on a response meant only for this player (never on a shared, cacheable one). */
export function withBookmark(res: Response, s: DbSession): Response {
  const b = s.bookmark();
  if (!b || !/no-store/.test(res.headers.get("cache-control") ?? "")) return res;
  try {
    res.headers.set(BOOKMARK_HEADER, b);
    return res;
  } catch {
    // immutable headers (a response from fetch or the cache): copy it
    const out = new Response(res.body, res);
    out.headers.set(BOOKMARK_HEADER, b);
    return out;
  }
}
