import type { TranslatedArticle } from "../types";
import checkersRulesJumpsKings from "./checkers-rules-jumps-kings";
import howToPlayCheckers from "./how-to-play-checkers";
import howToPlayDominoes from "./how-to-play-dominoes";
import howToPlayLudo from "./how-to-play-ludo";
import howToWinCheckers from "./how-to-win-checkers";
import howToWinTicTacToe from "./how-to-win-tic-tac-toe";

/**
 * Guides translated into this language, in any order (pages list them in the English order).
 * Add one import and one entry per file; see ../TRANSLATING.md.
 */
export const translations: TranslatedArticle[] = [
  checkersRulesJumpsKings,
  howToPlayCheckers,
  howToPlayDominoes,
  howToPlayLudo,
  howToWinCheckers,
  howToWinTicTacToe,
];
