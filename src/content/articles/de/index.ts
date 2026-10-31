import type { TranslatedArticle } from "../types";
import castlingEnPassantStalemate from "./castling-en-passant-stalemate";
import checkersRulesJumpsKings from "./checkers-rules-jumps-kings";
import howChessPiecesMove from "./how-chess-pieces-move";
import howToPlayCheckers from "./how-to-play-checkers";
import howToPlayDominoes from "./how-to-play-dominoes";
import howToPlayLudo from "./how-to-play-ludo";
import howToSetUpAChessBoard from "./how-to-set-up-a-chess-board";
import howToWinAtReversi from "./how-to-win-at-reversi";
import howToWinCheckers from "./how-to-win-checkers";
import howToWinChessIn4Moves from "./how-to-win-chess-in-4-moves";
import howToWinConnect4 from "./how-to-win-connect-4";
import howToWinTicTacToe from "./how-to-win-tic-tac-toe";

/**
 * Guides translated into this language, in any order (pages list them in the English order).
 * Add one import and one entry per file; see ../TRANSLATING.md.
 */
export const translations: TranslatedArticle[] = [
  castlingEnPassantStalemate,
  checkersRulesJumpsKings,
  howChessPiecesMove,
  howToPlayCheckers,
  howToPlayDominoes,
  howToPlayLudo,
  howToSetUpAChessBoard,
  howToWinAtReversi,
  howToWinCheckers,
  howToWinChessIn4Moves,
  howToWinConnect4,
  howToWinTicTacToe,
];
