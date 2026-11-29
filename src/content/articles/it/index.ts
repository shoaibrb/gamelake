import t_general_knowledge_questions from "./general-knowledge-questions";
import t_how_to_play_101_okey from "./how-to-play-101-okey";
import t_categories_game_ideas from "./categories-game-ideas";
import t_how_to_play_color_lines from "./how-to-play-color-lines";
import t_how_to_play_color_by_number from "./how-to-play-color-by-number";
import t_how_to_play_categories_game from "./how-to-play-categories-game";
import type { TranslatedArticle } from "../types";
import t_how_to_play_gomoku from "./how-to-play-gomoku";
import t_how_to_win_gomoku from "./how-to-win-gomoku";
import t_how_to_get_better_at_rhythm_games from "./how-to-get-better-at-rhythm-games";
import t_balance_games from "./balance-games";
import t_seesaw_game_tips from "./seesaw-game-tips";
import t_online_games_for_couples from "./online-games-for-couples";
import t_christmas_word_scramble from "./christmas-word-scramble";
import t_christmas_party_games from "./christmas-party-games";
import t_christmas_riddles_with_answers from "./christmas-riddles-with-answers";
import t_christmas_trivia_questions from "./christmas-trivia-questions";
import t_mini_golf_obstacles from "./mini-golf-obstacles";
import t_crazy_eights_rules from "./crazy-eights-rules";
import t_how_to_drift from "./how-to-drift";
import t_what_is_drifting from "./what-is-drifting";
import t_best_drift_cars from "./best-drift-cars";
import t_ragdoll_fight_tips from "./ragdoll-fight-tips";
import t_how_to_play_rooftop_scramble from "./how-to-play-rooftop-scramble";
import t_parkour_race_tips from "./parkour-race-tips";
import t_endless_runner_games from "./endless-runner-games";
import t_play_rooftop_scramble_with_friends from "./play-rooftop-scramble-with-friends";
import t_what_is_a_parry from "./what-is-a-parry";
import t_what_is_ragdoll_physics from "./what-is-ragdoll-physics";
import t_36_questions_to_fall_in_love from "./36-questions-to-fall-in-love";
import t_5_letter_word_game_strategy from "./5-letter-word-game-strategy";
import t_air_hockey_history from "./air-hockey-history";
import t_air_hockey_tips from "./air-hockey-tips";
import t_anniversary_questions_for_couples from "./anniversary-questions-for-couples";
import t_asteroid_game_tips from "./asteroid-game-tips";
import t_backgammon_strategy from "./backgammon-strategy";
import t_batak_strategy from "./batak-strategy";
import t_belote_scoring from "./belote-scoring";
import t_best_cribbage_hand_and_strategy from "./best-cribbage-hand-and-strategy";
import t_best_starting_words from "./best-starting-words";
import t_block_puzzle_tips from "./block-puzzle-tips";
import t_brick_breaker_history from "./brick-breaker-history";
import t_brick_breaker_tips from "./brick-breaker-tips";
import t_bubble_shooter_tips from "./bubble-shooter-tips";
import t_card_games_for_couples from "./card-games-for-couples";
import t_castling_en_passant_stalemate from "./castling-en-passant-stalemate";
import t_checkers_rules_jumps_kings from "./checkers-rules-jumps-kings";
import t_chinese_checkers_strategy from "./chinese-checkers-strategy";
import t_cribbage_scoring from "./cribbage-scoring";
import t_crossword_tips from "./crossword-tips";
import t_date_night_ideas_at_home from "./date-night-ideas-at-home";
import t_couple_drawing_ideas from "./couple-drawing-ideas";
import t_drawing_prompts from "./drawing-prompts";
import t_hs_words from "./drawing-game-words";
import t_hs_howto from "./how-to-play-guess-the-drawing";
import t_virtual_date_ideas from "./virtual-date-ideas";
import t_date_night_questions from "./date-night-questions";
import t_deep_questions_for_couples from "./deep-questions-for-couples";
import t_dinosaur_game_high_score_tips from "./dinosaur-game-high-score-tips";
import t_dominoes_strategy from "./dominoes-strategy";
import t_farkle_rules from "./farkle-rules";
import t_farkle_scoring from "./farkle-scoring";
import t_farkle_strategy from "./farkle-strategy";
import t_first_date_questions from "./first-date-questions";
import t_flirty_questions_for_couples from "./flirty-questions-for-couples";
import t_freecell_strategy from "./freecell-strategy";
import t_golf_solitaire_strategy from "./golf-solitaire-strategy";
import t_good_hangman_words from "./good-hangman-words";
import t_hard_hangman_words from "./hard-hangman-words";
import t_hearts_strategy from "./hearts-strategy";
import t_hot_takes_questions_for_couples from "./hot-takes-questions-for-couples";
import t_how_chess_pieces_move from "./how-chess-pieces-move";
import t_how_to_beat_the_snake_game from "./how-to-beat-the-snake-game";
import t_how_to_do_a_crossword_puzzle from "./how-to-do-a-crossword-puzzle";
import t_how_to_do_a_jigsaw_puzzle from "./how-to-do-a-jigsaw-puzzle";
import t_how_to_do_a_jigsaw_puzzle_faster from "./how-to-do-a-jigsaw-puzzle-faster";
import t_how_to_find_words_in_a_word_search from "./how-to-find-words-in-a-word-search";
import t_how_to_keep_score_in_dominoes from "./how-to-keep-score-in-dominoes";
import t_how_to_play_2048 from "./how-to-play-2048";
import t_how_to_play_air_hockey from "./how-to-play-air-hockey";
import t_how_to_play_asteroid_game from "./how-to-play-asteroid-game";
import t_how_to_play_backgammon from "./how-to-play-backgammon";
import t_how_to_play_batak from "./how-to-play-batak";
import t_how_to_play_belote from "./how-to-play-belote";
import t_how_to_play_block_puzzle from "./how-to-play-block-puzzle";
import t_how_to_play_brick_breaker from "./how-to-play-brick-breaker";
import t_how_to_play_bubble_shooter from "./how-to-play-bubble-shooter";
import t_how_to_play_checkers from "./how-to-play-checkers";
import t_how_to_play_chinese_checkers from "./how-to-play-chinese-checkers";
import t_how_to_play_cribbage from "./how-to-play-cribbage";
import t_how_to_play_dinosaur_game from "./how-to-play-dinosaur-game";
import t_how_to_play_dominoes from "./how-to-play-dominoes";
import t_how_to_play_dots_and_boxes from "./how-to-play-dots-and-boxes";
import t_how_to_play_four_in_a_row from "./how-to-play-four-in-a-row";
import t_how_to_play_freecell from "./how-to-play-freecell";
import t_how_to_play_golf_solitaire from "./how-to-play-golf-solitaire";
import t_how_to_play_hangman from "./how-to-play-hangman";
import t_how_to_play_hearts from "./how-to-play-hearts";
import t_how_to_play_ludo from "./how-to-play-ludo";
import t_how_to_play_mahjong_solitaire from "./how-to-play-mahjong-solitaire";
import t_how_to_play_mancala from "./how-to-play-mancala";
import t_how_to_play_memory_card_game from "./how-to-play-memory-card-game";
import t_how_to_play_mexican_train_dominoes from "./how-to-play-mexican-train-dominoes";
import t_how_to_play_mini_golf from "./how-to-play-mini-golf";
import t_how_to_play_nine_mens_morris from "./how-to-play-nine-mens-morris";
import t_how_to_play_okey from "./how-to-play-okey";
import t_how_to_play_pinball from "./how-to-play-pinball";
import t_how_to_play_ping_pong from "./how-to-play-ping-pong";
import t_how_to_play_pinochle from "./how-to-play-pinochle";
import t_how_to_play_pyramid_solitaire from "./how-to-play-pyramid-solitaire";
import t_how_to_play_reversi from "./how-to-play-reversi";
import t_how_to_play_sea_battle from "./how-to-play-sea-battle";
import t_how_to_play_shut_the_box from "./how-to-play-shut-the-box";
import t_how_to_play_solitaire from "./how-to-play-solitaire";
import t_how_to_play_spades from "./how-to-play-spades";
import t_how_to_play_spider_solitaire from "./how-to-play-spider-solitaire";
import t_how_to_play_sudoku from "./how-to-play-sudoku";
import t_how_to_play_tripeaks_solitaire from "./how-to-play-tripeaks-solitaire";
import t_how_to_play_truco from "./how-to-play-truco";
import t_how_to_play_water_sort_puzzle from "./how-to-play-water-sort-puzzle";
import t_how_to_play_word_groups from "./how-to-play-word-groups";
import t_how_to_play_word_ladder from "./how-to-play-word-ladder";
import t_how_to_play_yatzy from "./how-to-play-yatzy";
import t_how_to_set_up_a_chess_board from "./how-to-set-up-a-chess-board";
import t_how_to_set_up_backgammon from "./how-to-set-up-backgammon";
import t_how_to_set_up_solitaire from "./how-to-set-up-solitaire";
import t_how_to_solve_nonograms from "./how-to-solve-nonograms";
import t_how_to_unscramble_words from "./how-to-unscramble-words";
import t_how_to_win_2048 from "./how-to-win-2048";
import t_how_to_win_at_reversi from "./how-to-win-at-reversi";
import t_how_to_win_checkers from "./how-to-win-checkers";
import t_how_to_win_chess_in_4_moves from "./how-to-win-chess-in-4-moves";
import t_how_to_win_connect_4 from "./how-to-win-connect-4";
import t_how_to_win_dots_and_boxes from "./how-to-win-dots-and-boxes";
import t_how_to_win_minesweeper from "./how-to-win-minesweeper";
import t_how_to_win_solitaire from "./how-to-win-solitaire";
import t_how_to_win_tic_tac_toe from "./how-to-win-tic-tac-toe";
import t_how_well_do_you_know_me_questions from "./how-well-do-you-know-me-questions";
import t_how_well_do_you_know_your_partner from "./how-well-do-you-know-your-partner";
import t_is_sudoku_good_for_your_brain from "./is-sudoku-good-for-your-brain";
import t_long_distance_relationship_games from "./long-distance-relationship-games";
import t_long_distance_relationship_questions from "./long-distance-relationship-questions";
import t_love_language_quiz_for_couples from "./love-language-quiz-for-couples";
import t_ludo_strategy from "./ludo-strategy";
import t_mahjong_solitaire_strategy from "./mahjong-solitaire-strategy";
import t_mancala_strategy from "./mancala-strategy";
import t_memory_game_tips from "./memory-game-tips";
import t_minesweeper_patterns from "./minesweeper-patterns";
import t_minesweeper_rules_and_history from "./minesweeper-rules-and-history";
import t_mini_golf_tips from "./mini-golf-tips";
import t_missionaries_and_cannibals_solution from "./missionaries-and-cannibals-solution";
import t_most_likely_to_questions_for_couples from "./most-likely-to-questions-for-couples";
import t_never_have_i_ever_questions_for_couples from "./never-have-i-ever-questions-for-couples";
import t_nine_mens_morris_strategy from "./nine-mens-morris-strategy";
import t_nonogram_techniques from "./nonogram-techniques";
import t_okey_strategy from "./okey-strategy";
import t_pinball_tips from "./pinball-tips";
import t_ping_pong_tips from "./ping-pong-tips";
import t_ping_pong_vs_table_tennis from "./ping-pong-vs-table-tennis";
import t_pinochle_bidding_strategy from "./pinochle-bidding-strategy";
import t_pinochle_scoring_and_meld from "./pinochle-scoring-and-meld";
import t_play_4_in_a_row_online_with_friends from "./play-4-in-a-row-online-with-friends";
import t_play_chess_online_with_friends from "./play-chess-online-with-friends";
import t_play_ludo_online_with_friends from "./play-ludo-online-with-friends";
import t_play_sea_battle_online_with_friends from "./play-sea-battle-online-with-friends";
import t_pyramid_solitaire_strategy from "./pyramid-solitaire-strategy";
import t_questions_to_ask_your_boyfriend from "./questions-to-ask-your-boyfriend";
import t_questions_to_ask_your_crush from "./questions-to-ask-your-crush";
import t_questions_to_ask_your_girlfriend from "./questions-to-ask-your-girlfriend";
import t_red_flag_green_flag_game from "./red-flag-green-flag-game";
import t_relationship_questions_for_couples from "./relationship-questions-for-couples";
import t_sea_battle_strategy from "./sea-battle-strategy";
import t_shooting_the_moon_hearts from "./shooting-the-moon-hearts";
import t_shut_the_box_strategy from "./shut-the-box-strategy";
import t_snake_game_history from "./snake-game-history";
import t_spades_scoring from "./spades-scoring";
import t_spades_strategy from "./spades-strategy";
import t_spider_solitaire_strategy from "./spider-solitaire-strategy";
import t_sudoku_when_stuck from "./sudoku-when-stuck";
import t_this_or_that_questions from "./this-or-that-questions";
import t_this_or_that_questions_for_couples from "./this-or-that-questions-for-couples";
import t_tic_tac_toe_strategy from "./tic-tac-toe-strategy";
import t_tripeaks_solitaire_strategy from "./tripeaks-solitaire-strategy";
import t_truco_strategy from "./truco-strategy";
import t_how_to_play_burraco from "./how-to-play-burraco";
import t_burraco_rules from "./burraco-rules";
import t_burraco_scoring from "./burraco-scoring";
import t_burraco_strategy from "./burraco-strategy";
import t_how_to_play_scala_40 from "./how-to-play-scala-40";
import t_scala_40_rules from "./scala-40-rules";
import t_scala_40_strategy from "./scala-40-strategy";
import t_how_to_play_machiavelli from "./how-to-play-machiavelli";
import t_machiavelli_rules from "./machiavelli-rules";
import t_machiavelli_strategy from "./machiavelli-strategy";
import t_briscola_rules from "./briscola-rules";
import t_how_to_play_briscola from "./how-to-play-briscola";
import t_briscola_strategy from "./briscola-strategy";
import t_countries_of_africa from "./countries-of-africa";
import t_central_american_countries from "./central-american-countries";
import t_south_american_countries from "./south-american-countries";
import t_flags_that_look_alike from "./flags-that-look-alike";
import t_how_to_learn_flags_of_the_world from "./how-to-learn-flags-of-the-world";
import t_guess_the_country_by_shape from "./guess-the-country-by-shape";
import t_how_to_play_word_guess_quad from "./how-to-play-word-guess-quad";
import t_word_guess_quad_strategy from "./word-guess-quad-strategy";
import t_eight_word_guess_tips from "./8-word-guess-tips";
import t_tressette_rules from "./tressette-rules";
import t_how_to_play_tressette from "./how-to-play-tressette";
import t_tressette_strategy from "./tressette-strategy";
import t_scopa_rules from "./scopa-rules";
import t_how_to_play_scopa from "./how-to-play-scopa";
import t_scopa_strategy from "./scopa-strategy";
import t_truth_or_dare_questions_for_couples from "./truth-or-dare-questions-for-couples";
import t_water_sort_puzzle_tips from "./water-sort-puzzle-tips";
import t_whack_a_mole_tips from "./whack-a-mole-tips";
import t_what_is_whack_a_mole from "./what-is-whack-a-mole";
import t_word_groups_strategy from "./word-groups-strategy";
import t_word_ladder_examples from "./word-ladder-examples";
import t_word_ladder_tips from "./word-ladder-tips";
import t_word_search_for_kids from "./word-search-for-kids";
import t_would_you_rather_questions_for_couples from "./would-you-rather-questions-for-couples";
import t_yatzy_strategy from "./yatzy-strategy";
import t_never_have_i_ever_questions from "./never-have-i-ever-questions";
import t_would_you_rather_questions from "./would-you-rather-questions";
import t_whos_most_likely_to_questions from "./whos-most-likely-to-questions";
import t_flirty_questions_to_ask_a_girl from "./flirty-questions-to-ask-a-girl";
import t_flirty_questions_to_ask_a_guy from "./flirty-questions-to-ask-a-guy";
import t_new_years_eve_party_games from "./new-years-eve-party-games";
import t_new_year_trivia_questions from "./new-year-trivia-questions";
import t_two_truths_and_a_lie_ideas from "./two-truths-and-a-lie-ideas";
import t_how_to_play_two_truths_and_a_lie from "./how-to-play-two-truths-and-a-lie";
import t_escape_room_puzzles from "./escape-room-puzzles";
import t_escape_room_tips from "./escape-room-tips";

/** Italian guides, written for the Italian market (slugs from the Italian searches). */
import t_how_to_solve_star_battle from "./how-to-solve-star-battle";
import t_logic_puzzles_for_adults from "./logic-puzzles-for-adults";
import t_what_is_a_tangram from "./what-is-a-tangram";
import t_tangram_shapes from "./tangram-shapes";
import t_what_is_a_pangram from "./what-is-a-pangram";
import t_word_hive_tips from "./word-hive-tips";
import t_watermelon_game_tips from "./watermelon-game-tips";
import t_fruit_merge_fruit_order from "./fruit-merge-fruit-order";

export const translations: TranslatedArticle[] = [
  t_general_knowledge_questions,
  t_how_to_play_101_okey,
  t_how_to_solve_star_battle,
  t_logic_puzzles_for_adults,
  t_what_is_a_tangram,
  t_tangram_shapes,
  t_what_is_a_pangram,
  t_word_hive_tips,
  t_watermelon_game_tips,
  t_fruit_merge_fruit_order,
  t_how_to_play_gomoku,
  t_how_to_win_gomoku,
  t_how_to_get_better_at_rhythm_games,
  t_balance_games,
  t_seesaw_game_tips,
  t_online_games_for_couples,
  t_christmas_party_games,
  t_new_year_trivia_questions,
  t_new_years_eve_party_games,
  t_christmas_riddles_with_answers,
  t_christmas_trivia_questions,
  t_36_questions_to_fall_in_love,
  t_5_letter_word_game_strategy,
  t_air_hockey_history,
  t_air_hockey_tips,
  t_anniversary_questions_for_couples,
  t_asteroid_game_tips,
  t_backgammon_strategy,
  t_batak_strategy,
  t_belote_scoring,
  t_best_cribbage_hand_and_strategy,
  t_best_starting_words,
  t_block_puzzle_tips,
  t_brick_breaker_history,
  t_brick_breaker_tips,
  t_bubble_shooter_tips,
  t_card_games_for_couples,
  t_castling_en_passant_stalemate,
  t_checkers_rules_jumps_kings,
  t_chinese_checkers_strategy,
  t_cribbage_scoring,
  t_crossword_tips,
  t_date_night_ideas_at_home,
  t_couple_drawing_ideas,
  t_drawing_prompts,
  t_hs_howto,
  t_hs_words,
  t_virtual_date_ideas,
  t_date_night_questions,
  t_deep_questions_for_couples,
  t_dinosaur_game_high_score_tips,
  t_dominoes_strategy,
  t_farkle_rules,
  t_farkle_scoring,
  t_farkle_strategy,
  t_first_date_questions,
  t_flirty_questions_for_couples,
  t_freecell_strategy,
  t_golf_solitaire_strategy,
  t_good_hangman_words,
  t_hard_hangman_words,
  t_hearts_strategy,
  t_hot_takes_questions_for_couples,
  t_how_chess_pieces_move,
  t_how_to_beat_the_snake_game,
  t_how_to_do_a_crossword_puzzle,
  t_how_to_do_a_jigsaw_puzzle,
  t_how_to_do_a_jigsaw_puzzle_faster,
  t_how_to_find_words_in_a_word_search,
  t_how_to_keep_score_in_dominoes,
  t_how_to_play_2048,
  t_how_to_play_air_hockey,
  t_how_to_play_asteroid_game,
  t_how_to_play_backgammon,
  t_how_to_play_batak,
  t_how_to_play_belote,
  t_how_to_play_block_puzzle,
  t_how_to_play_brick_breaker,
  t_how_to_play_bubble_shooter,
  t_how_to_play_checkers,
  t_how_to_play_chinese_checkers,
  t_how_to_play_cribbage,
  t_how_to_play_dinosaur_game,
  t_how_to_play_dominoes,
  t_how_to_play_dots_and_boxes,
  t_how_to_play_four_in_a_row,
  t_how_to_play_freecell,
  t_how_to_play_golf_solitaire,
  t_how_to_play_hangman,
  t_how_to_play_hearts,
  t_how_to_play_ludo,
  t_how_to_play_mahjong_solitaire,
  t_how_to_play_mancala,
  t_how_to_play_memory_card_game,
  t_how_to_play_mexican_train_dominoes,
  t_how_to_play_mini_golf,
  t_how_to_play_nine_mens_morris,
  t_how_to_play_okey,
  t_how_to_play_pinball,
  t_how_to_play_ping_pong,
  t_how_to_play_pinochle,
  t_how_to_play_pyramid_solitaire,
  t_how_to_play_reversi,
  t_how_to_play_sea_battle,
  t_how_to_play_shut_the_box,
  t_how_to_play_solitaire,
  t_how_to_play_spades,
  t_how_to_play_spider_solitaire,
  t_how_to_play_sudoku,
  t_how_to_play_tripeaks_solitaire,
  t_how_to_play_truco,
  t_how_to_play_water_sort_puzzle,
  t_how_to_play_word_groups,
  t_how_to_play_word_ladder,
  t_how_to_play_yatzy,
  t_how_to_set_up_a_chess_board,
  t_how_to_set_up_backgammon,
  t_how_to_set_up_solitaire,
  t_how_to_solve_nonograms,
  t_christmas_word_scramble,
  t_how_to_unscramble_words,
  t_how_to_win_2048,
  t_how_to_win_at_reversi,
  t_how_to_win_checkers,
  t_how_to_win_chess_in_4_moves,
  t_how_to_win_connect_4,
  t_how_to_win_dots_and_boxes,
  t_how_to_win_minesweeper,
  t_how_to_win_solitaire,
  t_how_to_win_tic_tac_toe,
  t_how_well_do_you_know_me_questions,
  t_how_well_do_you_know_your_partner,
  t_is_sudoku_good_for_your_brain,
  t_long_distance_relationship_games,
  t_long_distance_relationship_questions,
  t_love_language_quiz_for_couples,
  t_ludo_strategy,
  t_mahjong_solitaire_strategy,
  t_mancala_strategy,
  t_memory_game_tips,
  t_minesweeper_patterns,
  t_minesweeper_rules_and_history,
  t_mini_golf_tips,
  t_missionaries_and_cannibals_solution,
  t_most_likely_to_questions_for_couples,
  t_never_have_i_ever_questions_for_couples,
  t_nine_mens_morris_strategy,
  t_nonogram_techniques,
  t_okey_strategy,
  t_pinball_tips,
  t_ping_pong_tips,
  t_ping_pong_vs_table_tennis,
  t_pinochle_bidding_strategy,
  t_pinochle_scoring_and_meld,
  t_play_4_in_a_row_online_with_friends,
  t_play_chess_online_with_friends,
  t_play_ludo_online_with_friends,
  t_play_sea_battle_online_with_friends,
  t_pyramid_solitaire_strategy,
  t_questions_to_ask_your_boyfriend,
  t_questions_to_ask_your_crush,
  t_questions_to_ask_your_girlfriend,
  t_red_flag_green_flag_game,
  t_relationship_questions_for_couples,
  t_sea_battle_strategy,
  t_shooting_the_moon_hearts,
  t_shut_the_box_strategy,
  t_snake_game_history,
  t_spades_scoring,
  t_spades_strategy,
  t_spider_solitaire_strategy,
  t_sudoku_when_stuck,
  t_this_or_that_questions,
  t_this_or_that_questions_for_couples,
  t_tic_tac_toe_strategy,
  t_tripeaks_solitaire_strategy,
  t_truco_strategy,
  t_how_to_play_burraco,
  t_burraco_rules,
  t_burraco_scoring,
  t_burraco_strategy,
  t_how_to_play_scala_40,
  t_scala_40_rules,
  t_scala_40_strategy,
  t_how_to_play_machiavelli,
  t_machiavelli_rules,
  t_machiavelli_strategy,
  t_scopa_rules,
  t_how_to_play_scopa,
  t_scopa_strategy,
  t_tressette_rules,
  t_how_to_play_tressette,
  t_tressette_strategy,
  t_how_to_play_word_guess_quad,
  t_word_guess_quad_strategy,
  t_eight_word_guess_tips,
  t_flags_that_look_alike,
  t_how_to_learn_flags_of_the_world,
  t_guess_the_country_by_shape,
  t_countries_of_africa,
  t_central_american_countries,
  t_south_american_countries,
  t_briscola_rules,
  t_how_to_play_briscola,
  t_briscola_strategy,
  t_truth_or_dare_questions_for_couples,
  t_water_sort_puzzle_tips,
  t_whack_a_mole_tips,
  t_what_is_whack_a_mole,
  t_word_groups_strategy,
  t_word_ladder_examples,
  t_word_ladder_tips,
  t_word_search_for_kids,
  t_would_you_rather_questions_for_couples,
  t_yatzy_strategy,
  t_never_have_i_ever_questions,
  t_would_you_rather_questions,
  t_whos_most_likely_to_questions,
  t_flirty_questions_to_ask_a_girl,
  t_flirty_questions_to_ask_a_guy,
  t_how_to_drift,
  t_what_is_drifting,
  t_best_drift_cars,
  t_ragdoll_fight_tips,
  t_how_to_play_rooftop_scramble,
  t_parkour_race_tips,
  t_endless_runner_games,
  t_play_rooftop_scramble_with_friends,
  t_what_is_a_parry,
  t_what_is_ragdoll_physics,
  t_crazy_eights_rules,
  t_mini_golf_obstacles,
  t_two_truths_and_a_lie_ideas,
  t_how_to_play_two_truths_and_a_lie,
  t_escape_room_puzzles,
  t_escape_room_tips,
  t_how_to_play_categories_game,
  t_how_to_play_color_by_number,
  t_how_to_play_color_lines,
  t_categories_game_ideas,
];
