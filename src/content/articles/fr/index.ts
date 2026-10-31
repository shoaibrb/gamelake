import type { TranslatedArticle } from "../types";
import howToPlayDominoes from "./how-to-play-dominoes";
import howToPlayLudo from "./how-to-play-ludo";
import howToWinConnect4 from "./how-to-win-connect-4";
import howToWinMinesweeper from "./how-to-win-minesweeper";
import howToWinTicTacToe from "./how-to-win-tic-tac-toe";
import minesweeperRulesAndHistory from "./minesweeper-rules-and-history";

/**
 * Guides translated into this language, in any order (pages list them in the English order).
 * Add one import and one entry per file; see ../TRANSLATING.md.
 */
export const translations: TranslatedArticle[] = [
  howToPlayDominoes,
  howToPlayLudo,
  howToWinConnect4,
  howToWinMinesweeper,
  howToWinTicTacToe,
  minesweeperRulesAndHistory,
];
