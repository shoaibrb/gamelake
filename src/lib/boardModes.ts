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
const ENDLESS: L = { en: "∞ Endless", es: "∞ Sin fin", pt: "∞ Sem fim", tr: "∞ Sonsuz", fr: "∞ Sans fin", de: "∞ Endlos", pl: "∞ Bez końca", it: "∞ Infinita", nl: "∞ Eindeloos", sv: "∞ Oändlig", ja: "∞ エンドレス", ko: "∞ 무한" };
const STARS: L = { en: "★ Stars", es: "★ Estrellas", pt: "★ Estrelas", tr: "★ Yıldız", fr: "★ Étoiles", de: "★ Sterne", pl: "★ Gwiazdki", it: "★ Stelle", nl: "★ Sterren", sv: "★ Stjärnor", ja: "★ スター", ko: "★ 별" };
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
  // Endless Lingle: bonus guesses on (medium) or off (hard), the Daily run
  lingle: [{ id: "medium", label: ENDLESS }, { id: "hard", label: { en: "No bonus", es: "Sin extra", pt: "Sem extra", tr: "Bonussuz", fr: "Sans bonus", de: "Ohne Bonus", pl: "Bez bonusu", it: "Senza bonus", nl: "Zonder bonus", sv: "Utan bonus", ja: "ボーナスなし", ko: "보너스 없음" } }, { id: "daily" }],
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
  hardest: [{ id: "stars", label: STARS }],
  // Starseed: starseeds held, recorded at each supernova
  starseed: [{ id: "solo", label: SOLO }],
  candycounter: [{ id: "solo", label: SOLO }],
  lanternnight: [{ id: "solo", label: SOLO }],
  // Armory Range: missions cleared (the next mission minus one), recorded at each new mission cleared
  riftpatrol: [{ id: "solo", label: { en: "🎯 Best score", es: "🎯 Mejor puntuación", pt: "🎯 Melhor pontuação", tr: "🎯 En iyi puan", fr: "🎯 Meilleur score", de: "🎯 Bester Punktestand", pl: "🎯 Najlepszy wynik", it: "🎯 Miglior punteggio", nl: "🎯 Beste score", sv: "🎯 Bästa poäng", ja: "🎯 ベストスコア", ko: "🎯 최고 점수" } }, { id: "endless", label: ENDLESS }],
  armory: [{ id: "solo", label: { en: "🎯 Missions cleared", es: "🎯 Misiones superadas", pt: "🎯 Missões concluídas", tr: "🎯 Biten görevler", fr: "🎯 Missions réussies", de: "🎯 Geschaffte Missionen", pl: "🎯 Ukończone misje", it: "🎯 Missioni superate", nl: "🎯 Gehaalde missies", sv: "🎯 Klarade uppdrag", ja: "🎯 クリアしたミッション", ko: "🎯 깬 임무" } }],
  puddle: [{ id: "solo", label: { en: "💧 Widest lake (m)", es: "💧 Lago más ancho (m)", pt: "💧 Lago mais largo (m)", tr: "💧 En geniş göl (m)", fr: "💧 Lac le plus large (m)", de: "💧 Breitester See (m)", pl: "💧 Najszersze jezioro (m)", it: "💧 Lago più largo (m)", nl: "💧 Breedste meer (m)", sv: "💧 Bredast sjö (m)", ja: "💧 いちばん広い湖 (m)", ko: "💧 가장 넓은 호수 (m)" } }],
  // Endless: the most waves held in one game, any map
  towerdefense: [{ id: "stars", label: STARS }, { id: "endless", label: ENDLESS }],
  dirtflip: [{ id: "stars", label: STARS }, { id: "daily" }],
  cindercove: [{ id: "stars", label: STARS }],
  huddleup: [{ id: "stars", label: STARS }],
  // Goo Squad: one board, the most of the mat your squad held in a run (no difficulty)
  scribble: [{ id: "solo", label: { en: "Best win streak", es: "Mejor racha", pt: "Melhor sequência", tr: "En uzun galibiyet serisi", fr: "Meilleure série", de: "Beste Siegesserie", pl: "Najdłuższa seria zwycięstw", it: "Migliore serie", nl: "Langste winstreeks", sv: "Längsta vinstsviten", ja: "最長連勝", ko: "최다 연승" } }],
  goosquad: [{ id: "solo", label: { en: "Biggest turf", es: "Mayor terreno", pt: "Maior território", tr: "En büyük alan", fr: "Plus grand territoire", de: "Größtes Gebiet", pl: "Największy teren", it: "Territorio più grande", nl: "Grootste gebied", sv: "Största området", ja: "最大の陣地", ko: "최대 영역" } }],
  // Kite Fight: one board, the longest string you held in a run
  // Firefly Choir: one board, the biggest choir you led in a run
  dominorush: [{ id: "solo", label: { en: "Most points", es: "Más puntos", pt: "Mais pontos", tr: "En çok puan", fr: "Plus de points", de: "Meiste Punkte", it: "Più punti", pl: "Najwięcej punktów", nl: "Meeste punten", sv: "Flest poäng", ja: "最高ポイント", ko: "최고 점수" } }],
  shadowtag: [{ id: "solo", label: { en: "Brightest glow", es: "Más brillo", pt: "Maior brilho", tr: "En büyük parıltı", fr: "Plus grand éclat", de: "Hellstes Leuchten", it: "Splendore massimo", pl: "Największy blask", nl: "Felste gloed", sv: "Starkast sken", ja: "最大の光", ko: "가장 밝은 빛" } }],
  fireflychoir: [{ id: "solo", label: { en: "Biggest choir", es: "Coro más grande", pt: "Maior coro", tr: "En büyük koro", fr: "Plus grand chœur", de: "Größter Chor", pl: "Największy chór", it: "Coro più grande", nl: "Grootste koor", sv: "Största kör", ja: "最大の合唱団", ko: "최대 합창단" } }],
  kitefight: [{ id: "solo", label: { en: "Longest string", es: "Hilo más largo", pt: "Linha mais longa", tr: "En uzun ip", fr: "Fil le plus long", de: "Längste Schnur", pl: "Najdłuższa linka", it: "Filo più lungo", nl: "Langste touw", sv: "Längsta lina", ja: "最長の糸", ko: "가장 긴 연줄" } }],
  seesaw: [{ id: "stars", label: STARS }],
  // Escape Room: one board per case (fastest first escape, written by the table; serverBoards in boardGames.ts). The old mixed
  // "time" board (browser-reported, every case together) is retired.
  escaperoom: [
    { id: "clockmaker", label: { en: "1 · The Clockmaker's House", es: "1 · La casa del relojero", pt: "1 · A casa do relojoeiro", tr: "1 · Saatçinin Evi", fr: "1 · La maison de l'horloger", de: "1 · Das Haus des Uhrmachers", pl: "1 · Dom zegarmistrza", it: "1 · La casa dell'orologiaio", nl: "1 · Het huis van de klokkenmaker", sv: "1 · Urmakarens hus", ja: "1 · 時計職人の家", ko: "1 · 시계공의 집" } },
    { id: "sleeper", label: { en: "2 · The Night Sleeper", es: "2 · El coche cama", pt: "2 · O vagão-leito", tr: "2 · Gece Treni", fr: "2 · Le Train de nuit", de: "2 · Der Nachtzug", pl: "2 · Wagon sypialny", it: "2 · Il vagone letto", nl: "2 · De Nachttrein", sv: "2 · Nattåget", ja: "2 · 夜行寝台", ko: "2 · 야간 침대열차" } },
    { id: "suite", label: { en: "3 · Suite 214", es: "3 · Suite 214", pt: "3 · Suíte 214", tr: "3 · Süit 214", fr: "3 · Suite 214", de: "3 · Suite 214", pl: "3 · Apartament 214", it: "3 · Suite 214", nl: "3 · Suite 214", sv: "3 · Svit 214", ja: "3 · スイート214", ko: "3 · 스위트 214" } },
    { id: "gallery", label: { en: "4 · The Night Gallery", es: "4 · La galería nocturna", pt: "4 · A Galeria Noturna", tr: "4 · Gece Galerisi", fr: "4 · La Galerie de nuit", de: "4 · Die Nachtgalerie", pl: "4 · Nocna galeria", it: "4 · La Galleria di notte", nl: "4 · De Nachtgalerie", sv: "4 · Nattgalleriet", ja: "4 · 夜の美術館", ko: "4 · 한밤의 미술관" } },
  ],
  // Mini Golf: the three difficulties, the party with Hops and the Daily
  minigolf: [...EMH, { id: "party", label: PARTY }, { id: "daily" }],
  // Hopsketch has no bots: only the online board
  hopsketch: [],
  // Street Football: every match is against an opponent (a person or a rival), so only the Online board
  streetfootball: [],
  // Ludo: Play finds three opponents (people or fillers); only the Online board
  ludo: [],
  // Air Hockey (revamp, 3 Dec 2026): Play finds an opponent online; no difficulty levels any more
  airhockey: [],
  // Yut Nori and Word Tiles: Play finds the other players (people or fillers); only the Online board
  yutnori: [],
  wordtiles: [],
  // Football Grid: the Daily (1000 minus rarity) and matches against opponents (the Online board)
  footballgrid: [{ id: "daily" }],
  guessfootballer: [{ id: "daily" }],
  footballbingo: [{ id: "daily" }],
  footballquiz: [{ id: "daily" }],
  gkquiz: [{ id: "daily" }],
  goalkeeper: [{ id: "daily" }],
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
export const NO_ONLINE_BOARD = new Set(["towerdefense", "duet", "heartstring", "cindercove", "huddleup", "seesaw", "escaperoom", "colorbynumber"]);
