import t_general_knowledge_questions from "./general-knowledge-questions";
import t_how_to_play_101_okey from "./how-to-play-101-okey";
import t_categories_game_ideas from "./categories-game-ideas";
import t_how_to_play_color_lines from "./how-to-play-color-lines";
import t_how_to_play_color_by_number from "./how-to-play-color-by-number";
import t_how_to_play_categories_game from "./how-to-play-categories-game";
import type { TranslatedArticle } from "../types";
import t_how_to_play_pool from "./how-to-play-pool";
import t_escape_room_puzzles from "./escape-room-puzzles";

/**
 * Japanese strategy guides: only the ones Japan searches for (Ahrefs JP). GameLake Japan started with the games
 * themselves (Shoaib, 17 Nov 2026); the first guide is pool rules (ビリヤード ルール 3.4K, KD 0, 18 Nov 2026); then escape room puzzles
 * (謎解き 問題 2.0K, KD 31; the game page itself aims at 脱出ゲーム 無料 2.6K KD 7); 18 Nov: ロジックパズル 4.2K, タングラム 問題,
 * スイカゲーム コツ 6.0K / 順番 (Fruit Merge; the brand only once in the body).
 */
import t_logic_puzzles_for_adults from "./logic-puzzles-for-adults";
import t_tangram_shapes from "./tangram-shapes";
import t_watermelon_game_tips from "./watermelon-game-tips";
import t_fruit_merge_fruit_order from "./fruit-merge-fruit-order";
// 21 Nov 2026 (Koi-Koi): 花札 ルール 7.0K KD 8, 花札 役一覧 6.3K KD 0 (+役 3.2K), 花札 月 2.0K KD 0 (+種類 1.0K).
import t_hanafuda_rules from "./hanafuda-rules";
import t_hanafuda_yaku from "./hanafuda-yaku";
import t_hanafuda_cards from "./hanafuda-cards";
// 大富豪 ルール 6.0K KD 1 (+ルール 一覧 2.0K, ローカルルール 800)
import t_daifugo_rules from "./president-card-game-rules";
// 百人一首一覧 13K KD 8 (+一覧 5.7K), 百人一首 覚え方 6.9K KD 0 (+暗記 2.3K, 覚え方 1.8K)
import t_hyakunin_list from "./hyakunin-isshu-list";
import t_hyakunin_memorize from "./how-to-memorize-hyakunin-isshu";
import t_shogi_rules from "./shogi-rules";
import t_shogi_koma from "./shogi-no-koma";
import t_tsume from "./tsume-shogi-toha";
import t_igo_rules from "./igo-rules";

export const translations: TranslatedArticle[] = [
  t_general_knowledge_questions,
  t_how_to_play_101_okey,
  t_how_to_play_pool,
  t_escape_room_puzzles,
  t_logic_puzzles_for_adults,
  t_tangram_shapes,
  t_watermelon_game_tips,
  t_fruit_merge_fruit_order,
  t_hanafuda_rules,
  t_hanafuda_yaku,
  t_hanafuda_cards,
  t_daifugo_rules,
  t_hyakunin_list,
  t_hyakunin_memorize,
  t_shogi_rules,
  t_shogi_koma,
  t_igo_rules,
  t_tsume,
  t_how_to_play_categories_game,
  t_how_to_play_color_by_number,
  t_how_to_play_color_lines,
  t_categories_game_ideas,
];
