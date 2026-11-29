/**
 * Words for home's "More ways to play" strip (30 Nov 2026, Shoaib approved): links to the hub pages (football games,
 * 2 player games, parkour, daily puzzles, quiz games) right after the kinds of game, so people and crawlers find them from home,
 * not only from the footer. The hub names come from each hub's own file; this holds the heading and the short lines.
 */
import type { Locale } from "./i18n";

type Words = {
  title: string;
  football: (n: number) => string;
  two: (n: number) => string;
  parkour: (n: number) => string;
  daily: (n: number) => string;
  quiz: (n: number) => string;
  /** the game page's link to the football hub beside "Play next" */
  allFootball: string;
};

export const homeHubs: Record<Locale, Words> = {
  en: {
    title: "More ways to play",
    football: (n) => `${n} games: penalties, goalkeeping, quizzes`,
    two: (n) => `${n} games to play with a friend`,
    parkour: (n) => `${n} games: run, jump, flip`,
    daily: (n) => `${n} new puzzles every day`,
    quiz: (n) => `${n} quizzes: flags, maps, football`,
    allFootball: "All football games",
  },
  es: {
    title: "Más formas de jugar",
    football: (n) => `${n} juegos: penaltis, porteros, quizzes`,
    two: (n) => `${n} juegos para jugar con un amigo`,
    parkour: (n) => `${n} juegos: corre, salta, gira`,
    daily: (n) => `${n} puzles nuevos cada día`,
    quiz: (n) => `${n} quiz: banderas, mapas, fútbol`,
    allFootball: "Todos los juegos de fútbol",
  },
  pt: {
    title: "Mais jeitos de jogar",
    football: (n) => `${n} jogos: pênaltis, goleiro, quizzes`,
    two: (n) => `${n} jogos para jogar com um amigo`,
    parkour: (n) => `${n} jogos: corra, pule, gire`,
    daily: (n) => `${n} desafios novos todo dia`,
    quiz: (n) => `${n} quiz: bandeiras, mapas, futebol`,
    allFootball: "Todos os jogos de futebol",
  },
  tr: {
    title: "Daha fazla oyun yolu",
    football: (n) => `${n} oyun: penaltı, kalecilik, bilgi yarışması`,
    two: (n) => `Arkadaşınla oynayacağın ${n} oyun`,
    parkour: (n) => `${n} oyun: koş, zıpla, takla at`,
    daily: (n) => `Her gün ${n} yeni bulmaca`,
    quiz: (n) => `${n} yarışma: bayrak, harita, futbol`,
    allFootball: "Tüm futbol oyunları",
  },
  fr: {
    title: "D'autres façons de jouer",
    football: (n) => `${n} jeux : penalties, gardien, quiz`,
    two: (n) => `${n} jeux à jouer avec un ami`,
    parkour: (n) => `${n} jeux : cours, saute, fais des figures`,
    daily: (n) => `${n} nouveaux défis chaque jour`,
    quiz: (n) => `${n} quiz : drapeaux, cartes, foot`,
    allFootball: "Tous les jeux de foot",
  },
  de: {
    title: "Noch mehr Spielarten",
    football: (n) => `${n} Spiele: Elfmeter, Torwart, Quiz`,
    two: (n) => `${n} Spiele für dich und einen Freund`,
    parkour: (n) => `${n} Spiele: rennen, springen, flippen`,
    daily: (n) => `${n} neue Rätsel jeden Tag`,
    quiz: (n) => `${n} Quiz: Flaggen, Karten, Fußball`,
    allFootball: "Alle Fußballspiele",
  },
  it: {
    title: "Altri modi di giocare",
    football: (n) => `${n} giochi: rigori, portiere, quiz`,
    two: (n) => `${n} giochi da fare con un amico`,
    parkour: (n) => `${n} giochi: corri, salta, ribaltati`,
    daily: (n) => `${n} nuovi rompicapi ogni giorno`,
    quiz: (n) => `${n} quiz: bandiere, mappe, calcio`,
    allFootball: "Tutti i giochi di calcio",
  },
  pl: {
    title: "Więcej sposobów na grę",
    football: (n) => `${n} gier: karne, bramkarz, quizy`,
    two: (n) => `${n} gier do grania ze znajomym`,
    parkour: (n) => `${n} gier: biegaj, skacz, rób salta`,
    daily: (n) => `${n} nowych łamigłówek każdego dnia`,
    quiz: (n) => `${n} quizów: flagi, mapy, piłka`,
    allFootball: "Wszystkie gry piłkarskie",
  },
  nl: {
    title: "Meer manieren om te spelen",
    football: (n) => `${n} spellen: penalty's, keepen, quizzen`,
    two: (n) => `${n} spellen om met een vriend te spelen`,
    parkour: (n) => `${n} spellen: rennen, springen, flippen`,
    daily: (n) => `${n} nieuwe puzzels elke dag`,
    quiz: (n) => `${n} quizzen: vlaggen, kaarten, voetbal`,
    allFootball: "Alle voetbalspelletjes",
  },
  sv: {
    title: "Fler sätt att spela",
    football: (n) => `${n} spel: straffar, målvakt, frågesport`,
    two: (n) => `${n} spel att spela med en vän`,
    parkour: (n) => `${n} spel: spring, hoppa, volta`,
    daily: (n) => `${n} nya pussel varje dag`,
    quiz: (n) => `${n} quiz: flaggor, kartor, fotboll`,
    allFootball: "Alla fotbollsspel",
  },
  ja: {
    title: "ほかの遊び方",
    football: (n) => `${n}個のゲーム：PK、キーパー、クイズ`,
    two: (n) => `友だちと遊べる${n}個のゲーム`,
    parkour: (n) => `${n}個のゲーム：走る、跳ぶ、宙返り`,
    daily: (n) => `毎日${n}個の新しいパズル`,
    quiz: (n) => `${n}個のクイズ：国旗、地図、サッカー`,
    allFootball: "サッカーゲームをすべて見る",
  },
  ko: {
    title: "더 많은 플레이 방법",
    football: (n) => `게임 ${n}개: 승부차기, 골키퍼, 퀴즈`,
    two: (n) => `친구와 함께하는 게임 ${n}개`,
    parkour: (n) => `게임 ${n}개: 달리고, 뛰고, 뒤집기`,
    daily: (n) => `매일 새로운 퍼즐 ${n}개`,
    quiz: (n) => `퀴즈 ${n}개: 국기, 지도, 축구`,
    allFootball: "모든 축구게임",
  },
};
