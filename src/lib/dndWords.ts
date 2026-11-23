import type { Locale } from "@/lib/i18n";

/** Distraction-free (src/lib/dnd.ts): the eye in a game's bar, and the tab that brings the bar back. */
export const DND_WORDS: Record<Locale, [hide: string, show: string]> = {
  en: ["Hide game toolbar", "Show game toolbar"],
  es: ["Ocultar barra del juego", "Mostrar barra del juego"],
  pt: ["Ocultar barra do jogo", "Mostrar barra do jogo"],
  tr: ["Oyun çubuğunu gizle", "Oyun çubuğunu göster"],
  fr: ["Masquer la barre du jeu", "Afficher la barre du jeu"],
  de: ["Spielleiste ausblenden", "Spielleiste einblenden"],
  it: ["Nascondi barra del gioco", "Mostra barra del gioco"],
  pl: ["Ukryj pasek gry", "Pokaż pasek gry"],
  nl: ["Spelbalk verbergen", "Spelbalk tonen"],
  sv: ["Dölj spelets verktygsfält", "Visa spelets verktygsfält"],
  ja: ["ゲームのバーを隠す", "ゲームのバーを表示"],
  ko: ["게임 도구 모음 숨기기", "게임 도구 모음 보이기"],
};
