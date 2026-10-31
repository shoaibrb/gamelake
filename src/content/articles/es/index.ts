import type { TranslatedArticle } from "../types";
import howToPlayDominoes from "./how-to-play-dominoes";
import howToWinTicTacToe from "./how-to-win-tic-tac-toe";

/**
 * Guides translated into this language, in any order (pages list them in the English order).
 * Add one import and one entry per file; see ../TRANSLATING.md.
 */
export const translations: TranslatedArticle[] = [
  howToPlayDominoes,
  howToWinTicTacToe,
];
