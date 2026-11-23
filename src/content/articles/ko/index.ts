import t_how_to_play_101_okey from "./how-to-play-101-okey";
import t_categories_game_ideas from "./categories-game-ideas";
import t_how_to_play_color_lines from "./how-to-play-color-lines";
import t_how_to_play_color_by_number from "./how-to-play-color-by-number";
import t_how_to_play_categories_game from "./how-to-play-categories-game";
import type { TranslatedArticle } from "../types";
import t_would_you_rather_questions from "./would-you-rather-questions";
import t_truth_or_dare_questions_for_couples from "./truth-or-dare-questions-for-couples";
import t_relationship_questions_for_couples from "./relationship-questions-for-couples";
import t_how_chess_pieces_move from "./how-chess-pieces-move";
import t_how_to_win_gomoku from "./how-to-win-gomoku";
import t_how_to_play_solitaire from "./how-to-play-solitaire";
import t_minesweeper_rules_and_history from "./minesweeper-rules-and-history";
import t_escape_room_puzzles from "./escape-room-puzzles";
import t_tangram_shapes from "./tangram-shapes";
import t_how_to_play_sudoku from "./how-to-play-sudoku";

/**
 * Korean strategy guides: only the ones Korea searches for (Ahrefs KR, 20 Nov 2026): 진실게임 질문 1.5K KD 5, 체스 규칙 1.2K
 * (+ 체스 기물 300, 체스 하는법 150), 커플 질문 400 (+ 연인 질문, 커플 대화 주제), 솔리테어 규칙/하는법 550, 밸런스 게임 질문 300
 * (head term 밸런스게임 11K), 방탈출 문제 300, 지뢰찾기 하는법 100, 칠교놀이 도안 + 탱그램 200, 스도쿠 공식 100, 오목 필승법 60.
 */
export const translations: TranslatedArticle[] = [
  t_how_to_play_101_okey,
  t_would_you_rather_questions,
  t_truth_or_dare_questions_for_couples,
  t_relationship_questions_for_couples,
  t_how_chess_pieces_move,
  t_how_to_win_gomoku,
  t_how_to_play_solitaire,
  t_minesweeper_rules_and_history,
  t_escape_room_puzzles,
  t_tangram_shapes,
  t_how_to_play_sudoku,
  t_how_to_play_categories_game,
  t_how_to_play_color_by_number,
  t_how_to_play_color_lines,
  t_categories_game_ideas,
];
