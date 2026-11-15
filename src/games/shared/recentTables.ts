/**
 * The online tables this browser sat at with other people, newest first (Together › Play again).
 * Only what the Together page needs: the game, who else was there (name + flair code) and the score.
 */
import type { TableView } from "./tableProtocol";

export const RECENT_TABLES_KEY = "gl-tables";
const MAX = 8;

export type RecentTable = {
  code: string;
  game: string;
  /** ms since 1970, when the table was last seen live */
  at: number;
  size: number;
  /** the other people (not Hops) */
  others: { name: string; hat: string }[];
  /** rounds won: you, then the best of the others */
  you: number;
  them: number;
};

export function recentTables(): RecentTable[] {
  try {
    const raw = JSON.parse(localStorage.getItem(RECENT_TABLES_KEY) ?? "[]");
    return Array.isArray(raw) ? (raw as RecentTable[]).filter((r) => r && typeof r.game === "string" && Array.isArray(r.others)) : [];
  } catch {
    return [];
  }
}

/** Called with every live view; writes only when something the Together page shows has changed. */
export function noteTable(v: TableView) {
  const others = v.seats
    .map((p, i) => (i !== v.you && p && !p.bot ? { name: p.name, hat: p.hat || "" } : null))
    .filter((x): x is { name: string; hat: string } => !!x);
  if (!others.length) return;
  const you = v.score[v.you] ?? 0;
  const them = Math.max(0, ...v.score.filter((_, i) => i !== v.you));
  const list = recentTables();
  const old = list.find((r) => r.code === v.code);
  if (old && old.you === you && old.them === them && old.others.length === others.length && Date.now() - old.at < 60_000) return;
  const entry: RecentTable = { code: v.code, game: v.game, at: Date.now(), size: v.size, others, you, them };
  const next = [entry, ...list.filter((r) => r.code !== v.code)].slice(0, MAX);
  try {
    localStorage.setItem(RECENT_TABLES_KEY, JSON.stringify(next));
  } catch {
    /* storage blocked: nothing to remember */
  }
}
