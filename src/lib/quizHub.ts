import { localePath, locales, type Locale } from "./i18n";

/**
 * The quiz games hub (30 Nov 2026, Shoaib approved the canvas "GameLake quiz games page"): every quiz on one page in each market's
 * own words. Kept free of games.ts so other pages can link here cheaply.
 * Ahrefs (Wojciech workspace, 29 Nov 2026; project doc gamelake-quiz-category-research): the plain word is the head term everywhere:
 * US quiz 127K KD 82 + quiz games 4.5K KD 75 + trivia games 17K, UK quiz 170K, ES quiz 13K KD 13 (+ trivial online 7.6K), BR quiz
 * 121K KD 21, TR bilgi yarışması 11K KD 5 (+ quiz 8.3K KD 0), FR quiz 77K KD 29, DE quiz 108K KD 22, IT quiz 25K KD 2, PL quizy 96K
 * KD 43, NL quiz 17K KD 2, SE quiz 18K KD 2 (+ frågesport 4.5K), JP クイズ 121K KD 33 (+ クイズゲーム 1.1K KD 0), KR 퀴즈 6.5K KD 17.
 * Every market passes 900, so all 12 are indexed.
 * A new quiz game goes in QUIZ_IDS (and its words in quizPage.ts).
 */
export const QUIZ_IDS = ["gkquiz", "flags", "mapquiz", "footballquiz", "guessfootballer", "footballgrid", "footballbingo", "xmasquiz"] as const;
export type QuizId = (typeof QUIZ_IDS)[number];
export const isQuiz = (id: string): id is QuizId => (QUIZ_IDS as readonly string[]).includes(id);
/** what kind each quiz is: the wall's chips */
export const QUIZ_KIND: Record<QuizId, "trivia" | "geo" | "football" | "party"> = {
  gkquiz: "trivia",
  flags: "geo",
  mapquiz: "geo",
  footballquiz: "football",
  guessfootballer: "football",
  footballgrid: "football",
  footballbingo: "football",
  xmasquiz: "party",
};
/**
 * Variation pages shown on the wall after the games (each with its parent's kind): only ones with a cover of their own, and a count
 * that lets the wall's rows end full (8 games + 1 = 9 tiles, one big: 12 cells at 3, 4 and 6 columns; see bigFor).
 */
export const QUIZ_VARIANTS = ["xmasquiz-newyear"] as const;

export const quizSegment: Record<Locale, string> = {
  en: "quiz-games",
  es: "quiz",
  pt: "quiz",
  tr: "bilgi-yarismasi",
  fr: "quiz",
  de: "quiz",
  it: "quiz",
  pl: "quizy",
  nl: "quiz",
  sv: "quiz",
  ja: "quiz",
  ko: "quiz",
};
export const quizPath = (l: Locale) => localePath(l, `${quizSegment[l]}/`);
export const quizAlternates = Object.fromEntries(locales.map((l) => [l, quizPath(l)])) as Record<Locale, string>;

/** The hub's name in menus and breadcrumbs. */
export const quizNav: Record<Locale, string> = {
  en: "Quiz games",
  es: "Quiz y trivial",
  pt: "Jogos de quiz",
  tr: "Bilgi yarışması",
  fr: "Quiz",
  de: "Quiz",
  it: "Quiz",
  pl: "Quizy",
  nl: "Quiz",
  sv: "Quiz",
  ja: "クイズゲーム",
  ko: "퀴즈 게임",
};
