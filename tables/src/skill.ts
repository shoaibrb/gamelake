/**
 * Which filler someone meets (Shoaib approved the scale, 30 Nov 2026): it follows their own record in that game, never
 * the game in play. New to the game (fewer than 3 online games, or a guest) = Lv 1–8 fillers. After that the win rate
 * over their last 10 online games in it picks the band (winning more = stronger fillers, so people win about half),
 * and three losses in a row drop it one band. How each band plays: moveLevel in src/games/shared/persona.ts.
 */
import { bandOf, type FillPick } from "../../src/games/shared/persona";

export type { FillPick };

const DAYS = 90;

export async function bandFor(db: D1Database | undefined, uid: string | null | undefined, game: string): Promise<FillPick> {
  if (!db || !uid) return "new";
  try {
    const since = Math.floor(Date.now() / 1000) - DAYS * 86400;
    // scores_user is (user_id, created_at): this walks one person's recent rows, newest first
    const r = await db
      .prepare("SELECT won, score FROM scores WHERE user_id = ? AND created_at > ? AND game = ? AND mode = 'online' ORDER BY created_at DESC LIMIT 10")
      .bind(uid, since, game)
      .all<{ won: number; score: number }>();
    return bandOf((r.results ?? []).map((x) => (x.won ? 1 : x.score > 0 ? 0.5 : 0)));
  } catch {
    return 2;
  }
}

