import type { TranslatedArticle } from "../types";
import castlingEnPassantStalemate from "./castling-en-passant-stalemate";
import howChessPiecesMove from "./how-chess-pieces-move";
import howToPlayDominoes from "./how-to-play-dominoes";
import howToSetUpAChessBoard from "./how-to-set-up-a-chess-board";
import howToWinChessIn4Moves from "./how-to-win-chess-in-4-moves";
import howToWinConnect4 from "./how-to-win-connect-4";
import howToWinTicTacToe from "./how-to-win-tic-tac-toe";

/**
 * Guides translated into this language, in any order (pages list them in the English order).
 * Add one import and one entry per file; see ../TRANSLATING.md.
 */
export const translations: TranslatedArticle[] = [
  castlingEnPassantStalemate,
  howChessPiecesMove,
  howToPlayDominoes,
  howToSetUpAChessBoard,
  howToWinChessIn4Moves,
  howToWinConnect4,
  howToWinTicTacToe,
];
