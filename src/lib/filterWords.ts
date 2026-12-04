import type { Locale } from "./i18n";

/** The home page's filter panel (5 Dec 2026, approved canvas "GameLake header": the filter icon in the header's capsule). */
export type FilterWords = {
  howPlay: string;
  onlineSub: string;
  localSub: string;
  kind: string;
  anyGenre: string;
  clear: string;
  showGames: string;
  /** how many filters are picked: "3 on" */
  on: (n: number) => string;
  close: string;
  /** the summary chip over the wall: "Edit filters" / "Clear filters" for screen readers */
  edit: string;
  clearAll: string;
  group: string;
};

export const filterWords: Record<Locale, FilterWords> = {
  en: { howPlay: "How you play", onlineSub: "Play anyone", localSub: "Pass and play", kind: "Kind", anyGenre: "Any genre", clear: "Clear", showGames: "Show games", on: (n) => `${n} on`, close: "Close filters", edit: "Change filters", clearAll: "Clear filters", group: "3 or more" },
  es: { howPlay: "Cómo juegas", onlineSub: "Juega con quien sea", localSub: "Pasa el móvil", kind: "Tipo", anyGenre: "Cualquier género", clear: "Borrar", showGames: "Ver juegos", on: (n) => `${n} activos`, close: "Cerrar filtros", edit: "Cambiar filtros", clearAll: "Quitar filtros", group: "3 o más" },
  pt: { howPlay: "Como jogar", onlineSub: "Jogue com qualquer um", localSub: "Passe o aparelho", kind: "Tipo", anyGenre: "Qualquer gênero", clear: "Limpar", showGames: "Ver jogos", on: (n) => `${n} ativos`, close: "Fechar filtros", edit: "Mudar filtros", clearAll: "Tirar filtros", group: "3 ou mais" },
  tr: { howPlay: "Nasıl oynarsın", onlineSub: "Herkesle oyna", localSub: "Sırayla oyna", kind: "Tür", anyGenre: "Tüm türler", clear: "Temizle", showGames: "Oyunları göster", on: (n) => `${n} seçili`, close: "Filtreleri kapat", edit: "Filtreleri değiştir", clearAll: "Filtreleri temizle", group: "3 veya daha fazla" },
  fr: { howPlay: "Comment jouer", onlineSub: "Contre n'importe qui", localSub: "Passe l'appareil", kind: "Type", anyGenre: "Tous les genres", clear: "Effacer", showGames: "Voir les jeux", on: (n) => `${n} actifs`, close: "Fermer les filtres", edit: "Modifier les filtres", clearAll: "Effacer les filtres", group: "3 ou plus" },
  de: { howPlay: "Wie du spielst", onlineSub: "Gegen alle spielen", localSub: "Gerät weitergeben", kind: "Art", anyGenre: "Alle Genres", clear: "Löschen", showGames: "Spiele zeigen", on: (n) => `${n} aktiv`, close: "Filter schließen", edit: "Filter ändern", clearAll: "Filter löschen", group: "3 oder mehr" },
  it: { howPlay: "Come giochi", onlineSub: "Gioca con chiunque", localSub: "Passa il telefono", kind: "Tipo", anyGenre: "Tutti i generi", clear: "Cancella", showGames: "Mostra i giochi", on: (n) => `${n} attivi`, close: "Chiudi i filtri", edit: "Cambia i filtri", clearAll: "Togli i filtri", group: "3 o più" },
  pl: { howPlay: "Jak grasz", onlineSub: "Graj z każdym", localSub: "Podawaj sobie", kind: "Rodzaj", anyGenre: "Każdy gatunek", clear: "Wyczyść", showGames: "Pokaż gry", on: (n) => `Wybrane: ${n}`, close: "Zamknij filtry", edit: "Zmień filtry", clearAll: "Wyczyść filtry", group: "3 lub więcej" },
  nl: { howPlay: "Hoe je speelt", onlineSub: "Speel tegen iedereen", localSub: "Geef het door", kind: "Soort", anyGenre: "Elk genre", clear: "Wissen", showGames: "Toon spellen", on: (n) => `${n} aan`, close: "Filters sluiten", edit: "Filters wijzigen", clearAll: "Filters wissen", group: "3 of meer" },
  sv: { howPlay: "Hur du spelar", onlineSub: "Spela mot vem som helst", localSub: "Skicka runt", kind: "Typ", anyGenre: "Alla genrer", clear: "Rensa", showGames: "Visa spel", on: (n) => `${n} valda`, close: "Stäng filter", edit: "Ändra filter", clearAll: "Rensa filter", group: "3 eller fler" },
  ja: { howPlay: "遊び方", onlineSub: "だれとでも", localSub: "1台で交代", kind: "種類", anyGenre: "すべてのジャンル", clear: "クリア", showGames: "ゲームを見る", on: (n) => `${n}件`, close: "絞り込みを閉じる", edit: "絞り込みを変える", clearAll: "絞り込みを解除", group: "3人以上" },
  ko: { howPlay: "플레이 방식", onlineSub: "누구와도", localSub: "한 기기로 번갈아", kind: "종류", anyGenre: "모든 장르", clear: "지우기", showGames: "게임 보기", on: (n) => `${n}개 선택`, close: "필터 닫기", edit: "필터 바꾸기", clearAll: "필터 지우기", group: "3명 이상" },
};
