import type { Locale } from "./i18n";

/** Words on the GameLake bar inside every embedded game, and on its end card. */
export type EmbedBarStrings = {
  fullScreen: string;
  moreGames: string;
  loading: string;
  /** End card line: "Played on GameLake". */
  playedOn: string;
  playMore: string;
};

export const embedBarStrings: Record<Locale, EmbedBarStrings> = {
  en: { fullScreen: "Play full screen", moreGames: "More games", loading: "Loading…", playedOn: "Played on GameLake", playMore: "More free games" },
  es: { fullScreen: "Pantalla completa", moreGames: "Más juegos", loading: "Cargando…", playedOn: "Jugado en GameLake", playMore: "Más juegos gratis" },
  pt: { fullScreen: "Tela cheia", moreGames: "Mais jogos", loading: "Carregando…", playedOn: "Jogado no GameLake", playMore: "Mais jogos grátis" },
  tr: { fullScreen: "Tam ekran oyna", moreGames: "Daha fazla oyun", loading: "Yükleniyor…", playedOn: "GameLake'te oynandı", playMore: "Daha fazla ücretsiz oyun" },
  fr: { fullScreen: "Plein écran", moreGames: "Plus de jeux", loading: "Chargement…", playedOn: "Joué sur GameLake", playMore: "Plus de jeux gratuits" },
  de: { fullScreen: "Im Vollbild spielen", moreGames: "Mehr Spiele", loading: "Lädt …", playedOn: "Gespielt auf GameLake", playMore: "Mehr kostenlose Spiele" },
  it: { fullScreen: "Gioca a schermo intero", moreGames: "Altri giochi", loading: "Caricamento…", playedOn: "Giocato su GameLake", playMore: "Altri giochi gratis" },
  pl: { fullScreen: "Pełny ekran", moreGames: "Więcej gier", loading: "Ładowanie…", playedOn: "Zagrano na GameLake", playMore: "Więcej darmowych gier" },
  nl: { fullScreen: "Volledig scherm", moreGames: "Meer spellen", loading: "Laden…", playedOn: "Gespeeld op GameLake", playMore: "Meer gratis spellen" },
  sv: { fullScreen: "Spela i helskärm", moreGames: "Fler spel", loading: "Laddar…", playedOn: "Spelat på GameLake", playMore: "Fler gratisspel" },
  ja: { fullScreen: "全画面で遊ぶ", moreGames: "ほかのゲーム", loading: "読み込み中…", playedOn: "GameLakeで遊べます", playMore: "無料ゲームをもっと" },
  ko: { fullScreen: "전체 화면으로 하기", moreGames: "게임 더 보기", loading: "불러오는 중…", playedOn: "GameLake에서 플레이", playMore: "무료 게임 더 하기" },
};
