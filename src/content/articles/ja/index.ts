import type { TranslatedArticle } from "../types";
import t_how_to_play_pool from "./how-to-play-pool";
import t_escape_room_puzzles from "./escape-room-puzzles";

/**
 * Japanese strategy guides: only the ones Japan searches for (Ahrefs JP). GameLake Japan started with the games
 * themselves (Shoaib, 17 Nov 2026); the first guide is pool rules (ビリヤード ルール 3.4K, KD 0, 18 Nov 2026); then escape room puzzles
 * (謎解き 問題 2.0K, KD 31; the game page itself aims at 脱出ゲーム 無料 2.6K KD 7).
 */
export const translations: TranslatedArticle[] = [t_how_to_play_pool, t_escape_room_puzzles];
