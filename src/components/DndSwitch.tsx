import type { Locale } from "@/lib/i18n";
import s from "./site.module.css";

/*
  Distraction-free buttons (src/lib/dnd.ts). Plain server HTML: no script of their own on the page. PlayerFrame (already on every
  game page) listens for taps on `data-dnd-btn` and loads dnd.ts, so a game page's first scripts don't grow for them.
*/

const WORDS: Record<Locale, [hide: string, show: string]> = {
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

/** Header buttons (game pages with their own toolbar, touch screens): hide / show that toolbar. CSS shows one of the two. */
export function DndHide({ locale }: { locale: Locale }) {
  const label = WORDS[locale][0];
  return (
    <button type="button" className={s.dndHide} data-dnd-btn="hide" aria-label={label} title={label}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
        <path d="M16.7 16.7A8.7 8.7 0 0 1 12 18c-3.6 0-6.6-2-9-6 1.3-2.1 2.7-3.7 4.3-4.7m2.9-1.1A9 9 0 0 1 12 6c3.6 0 6.6 2 9 6-.7 1.1-1.4 2.1-2.1 2.9" />
        <path d="M3 3l18 18" />
      </svg>
    </button>
  );
}

export function DndShow({ locale }: { locale: Locale }) {
  const label = WORDS[locale][1];
  return (
    <button type="button" className={s.dndShow} data-dnd-btn="show" aria-label={label} title={label}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 12c2.4-4 5.4-6 9-6s6.6 2 9 6c-2.4 4-5.4 6-9 6s-6.6-2-9-6z" />
        <circle cx="12" cy="12" r="2.6" />
      </svg>
    </button>
  );
}
