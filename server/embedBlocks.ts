/**
 * Sites that may no longer embed GameLake games (they broke the embedding rules).
 * Managed from /admin, enforced by functions/embed/_middleware.ts (the iframe request)
 * and by the embed page itself (POST /api/embed answers { blocked }).
 *
 * The list is tiny and read on every embed load, so each isolate keeps it in memory
 * for a short while instead of asking D1 every time.
 */
import { hostMatches, normalizeHost } from "../src/lib/embedHost";

export const EMBED_BLOCKS_SCHEMA = `CREATE TABLE IF NOT EXISTS embed_blocks (
    host TEXT PRIMARY KEY,
    reason TEXT NOT NULL DEFAULT '',
    created_at INTEGER NOT NULL
  )`;

export type EmbedBlock = { host: string; reason: string; created_at: number };

/** How long an isolate trusts its copy of the list. Admin changes reach every edge within this time. */
export const BLOCKS_TTL_MS = 30_000;

let cache: { at: number; list: EmbedBlock[] } | null = null;

export async function embedBlocks(db: D1Database): Promise<EmbedBlock[]> {
  if (cache && Date.now() - cache.at < BLOCKS_TTL_MS) return cache.list;
  try {
    const rows = await db.prepare("SELECT host, reason, created_at FROM embed_blocks").all<EmbedBlock>();
    cache = { at: Date.now(), list: rows.results ?? [] };
  } catch {
    // table not made yet (fresh database) or D1 hiccup: fail open, try again soon
    cache = { at: Date.now() - BLOCKS_TTL_MS + 5_000, list: cache?.list ?? [] };
  }
  return cache.list;
}

/** Forget the cached list (this isolate only); the admin API calls it after a change. */
export function invalidateEmbedBlocks() {
  cache = null;
}

/** The block that covers any of these hosts (raw or clean), or null. */
export function findBlock(list: EmbedBlock[], hosts: (string | null | undefined)[]): EmbedBlock | null {
  if (!list.length) return null;
  for (const raw of hosts) {
    const h = normalizeHost(raw);
    if (!h) continue;
    const b = list.find((x) => hostMatches(h, x.host));
    if (b) return b;
  }
  return null;
}
