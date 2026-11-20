import type { Locale } from "./i18n";

/**
 * Which leaderboard tabs each game really has (17 Nov 2026, Shoaib: boards for modes a game doesn't have). A board is
 * the second half of the difficulty a game records (`<game>-<mode>`). Games not listed here get Easy / Medium / Hard,
 * plus Daily when the game has a Daily (`DAILY_BITS`) and Online when it has online tables. A tab with its own label
 * carries it here in all ten languages (the game's own words for that mode); the rest use the shared Easy/Medium/Hard/
 * Daily/Online names.
 */
type L = Record<Locale, string>;
export type BoardTab = { id: string; label?: L };

const same = (s: string): L => ({ en: s, es: s, pt: s, tr: s, fr: s, de: s, pl: s, it: s, nl: s, sv: s, ja: s, ko: s });
const SOLO: L = { en: "Solo", es: "Solo", pt: "Sozinho", tr: "Tek kişi", fr: "Solo", de: "Allein", pl: "Solo", it: "Da solo", nl: "Solo", sv: "Ensam", ja: "1人用", ko: "혼자" };
const PARTY: L = { en: "Party", es: "Fiesta", pt: "Festa", tr: "Parti", fr: "Soirée", de: "Party", pl: "Impreza", it: "Festa", nl: "Feest", sv: "Party", ja: "みんなで", ko: "파티" };
const WORDS4: L = { en: "4 words", es: "4 palabras", pt: "4 palavras", tr: "4 kelime", fr: "4 mots", de: "4 Wörter", pl: "4 słowa", it: "4 parole", nl: "4 woorden", sv: "4 ord", ja: "4語", ko: "4단어" };
const WORDS8: L = { en: "8 words", es: "8 palabras", pt: "8 palavras", tr: "8 kelime", fr: "8 mots", de: "8 Wörter", pl: "8 słów", it: "8 parole", nl: "8 woorden", sv: "8 ord", ja: "8語", ko: "8단어" };
const SLOW: L = { en: "Slow", es: "Lenta", pt: "Lenta", tr: "Yavaş", fr: "Lente", de: "Langsam", pl: "Wolno", it: "Lenta", nl: "Langzaam", sv: "Långsamt", ja: "ゆっくり", ko: "느리게" };
const NORMAL: L = { en: "Normal", es: "Normal", pt: "Normal", tr: "Normal", fr: "Normale", de: "Normal", pl: "Normalnie", it: "Normale", nl: "Normaal", sv: "Normalt", ja: "ふつう", ko: "보통" };
const FAST: L = { en: "Fast", es: "Rápida", pt: "Rápida", tr: "Hızlı", fr: "Rapide", de: "Schnell", pl: "Szybko", it: "Veloce", nl: "Snel", sv: "Snabbt", ja: "はやい", ko: "빠르게" };
const STARS: L = { en: "★ Stars", es: "★ Estrellas", pt: "★ Estrelas", tr: "★ Yıldız", fr: "★ Étoiles", de: "★ Sterne", pl: "★ Gwiazdki", it: "★ Stelle", nl: "★ Sterren", sv: "★ Stjärnor", ja: "★ スター", ko: "★ 별" };
const FASTEST: L = { en: "⏱ Fastest escape", es: "⏱ Fuga más rápida", pt: "⏱ Fuga mais rápida", tr: "⏱ En hızlı kaçış", fr: "⏱ Évasion la plus rapide", de: "⏱ Schnellste Flucht", pl: "⏱ Najszybsza ucieczka", it: "⏱ Fuga più veloce", nl: "⏱ Snelste ontsnapping", sv: "⏱ Snabbaste flykten", ja: "⏱ 最速脱出", ko: "⏱ 최단 탈출" };
/** River Crossing has no difficulty to pick: its boards are its level groups (tierOf: 1–2, 3–4, 5 and up). */
const LEVELS = (from: number, to?: number): L => {
  const r = to ? `${from}–${to}` : `${from}+`;
  return { en: `Levels ${r}`, es: `Niveles ${r}`, pt: `Níveis ${r}`, tr: `Seviye ${r}`, fr: `Niveaux ${r}`, de: `Level ${r}`, pl: `Poziomy ${r}`, it: `Livelli ${r}`, nl: `Levels ${r}`, sv: `Nivåer ${r}`, ja: `レベル${r}`, ko: `레벨 ${r}` };
};
const PRACTICE: L = { en: "Practice", es: "Práctica", pt: "Treino", tr: "Pratik", fr: "Entraînement", de: "Training", pl: "Trening", it: "Allenamento", nl: "Oefenen", sv: "Övning", ja: "練習", ko: "연습" };
const CLASSIC: L = { en: "Classic", es: "Clásico", pt: "Clássico", tr: "Klasik", fr: "Classique", de: "Klassisch", pl: "Klasyczny", it: "Classica", nl: "Klassiek", sv: "Klassisk", ja: "クラシック", ko: "클래식" };
const FASTEST_MS: L = { en: "⚡ Fastest", es: "⚡ Más rápidos", pt: "⚡ Mais rápidos", tr: "⚡ En hızlılar", fr: "⚡ Les plus rapides", de: "⚡ Am schnellsten", pl: "⚡ Najszybsi", it: "⚡ I più veloci", nl: "⚡ Snelste", sv: "⚡ Snabbast", ja: "⚡ 最速", ko: "⚡ 최고 기록" };
const TYPING_SHORT: L = { en: "Sentences", es: "Frases", pt: "Frases", tr: "Cümleler", fr: "Phrases", de: "Sätze", pl: "Zdania", it: "Frasi", nl: "Zinnen", sv: "Meningar", ja: "短文", ko: "짧은 글" };
const EMH: BoardTab[] = [{ id: "easy" }, { id: "medium" }, { id: "hard" }];

export const BOARD_TABS: Record<string, BoardTab[]> = {
  // Rooftop Scramble records its races by field size (2–4, 6 or 8 runners), not by a difficulty
  rooftop: [{ id: "easy", label: same("🏃 2–4") }, { id: "medium", label: same("🏃 6") }, { id: "hard", label: same("🏃 8") }],
  // Word Quad: 4 words is recorded as medium, 8 words as hard
  wordquad: [{ id: "medium", label: WORDS4 }, { id: "hard", label: WORDS8 }, { id: "daily" }],
  // Bingo's paces
  bingo: [{ id: "easy", label: SLOW }, { id: "medium", label: NORMAL }, { id: "hard", label: FAST }],
  // the Christmas Quiz: solo, a same-device party and the Daily
  xmasquiz: [{ id: "solo", label: SOLO }, { id: "party", label: PARTY }, { id: "daily" }],
  // versus games that also have a solo game and a Daily
  memory: [...EMH, { id: "solo", label: SOLO }, { id: "daily" }],
  // Shut the Box's solo rounds stay off the boards on purpose (wins against Hops and the Daily only)
  shutthebox: [...EMH, { id: "daily" }],
  rivercrossing: [{ id: "easy", label: LEVELS(1, 2) }, { id: "medium", label: LEVELS(3, 4) }, { id: "hard", label: LEVELS(5) }, { id: "daily" }],
  // co-op games for two (17 Nov 2026): stars collected over all levels, the fastest escape (seconds, fewest first)
  heartstring: [{ id: "stars", label: STARS }],
  seesaw: [{ id: "stars", label: STARS }],
  escaperoom: [{ id: "time", label: FASTEST }],
  // Mini Golf: the three difficulties, the party with Hops and the Daily
  minigolf: [...EMH, { id: "party", label: PARTY }, { id: "daily" }],
  // Hopsketch has no bots: only the online board
  hopsketch: [],
  // Word Hive and Fruit Merge have no difficulty: the daily and the free game
  wordhive: [{ id: "daily" }, { id: "solo", label: PRACTICE }],
  fruitmerge: [{ id: "solo", label: CLASSIC }, { id: "daily" }],
  // Apple Game: Classic rounds and the Daily (Relax games keep no board)
  applegame: [{ id: "solo", label: CLASSIC }, { id: "daily" }],
  // Reaction Time: the Sight test's average in milliseconds, fastest first (Sound and Aim keep no board)
  reaction: [{ id: "ms", label: FASTEST_MS }],
  // Typing: keystrokes a minute (Korean 타수) on Short sentences and the Daily, at 95% accuracy or better
  typing: [{ id: "solo", label: TYPING_SHORT }, { id: "daily" }],
};

/** Co-op games: the table names no winner, so there is no Online board of wins. */
export const NO_ONLINE_BOARD = new Set(["duet", "heartstring", "seesaw", "escaperoom"]);
