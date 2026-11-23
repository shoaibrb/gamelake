import type { Locale } from "@/lib/i18n";
import s from "./site.module.css";

/*
  Distraction-free buttons (src/lib/dnd.ts). Plain server HTML: no script of their own on the page. PlayerFrame (already on every
  game page) listens for taps on `data-dnd-btn` and loads dnd.ts, so a game page's first scripts don't grow for them.
*/

const WORDS: Record<Locale, [hide: string, show: string]> = {
  en: ["Hide header", "Show header"],
  es: ["Ocultar cabecera", "Mostrar cabecera"],
  pt: ["Ocultar cabeçalho", "Mostrar cabeçalho"],
  tr: ["Üst çubuğu gizle", "Üst çubuğu göster"],
  fr: ["Masquer l’en-tête", "Afficher l’en-tête"],
  de: ["Kopfleiste ausblenden", "Kopfleiste einblenden"],
  it: ["Nascondi intestazione", "Mostra intestazione"],
  pl: ["Ukryj nagłówek", "Pokaż nagłówek"],
  nl: ["Kopbalk verbergen", "Kopbalk tonen"],
  sv: ["Dölj sidhuvudet", "Visa sidhuvudet"],
  ja: ["ヘッダーを隠す", "ヘッダーを表示"],
  ko: ["헤더 숨기기", "헤더 보이기"],
};

/** Header button (game pages, touch screens): hides the header, the Back pill and the game's own toolbar. */
export function DndHide({ locale }: { locale: Locale }) {
  const label = WORDS[locale][0];
  return (
    <button type="button" className={s.dndHide} data-dnd-btn="hide" aria-label={label} title={label}>
      {/* eye-off, as in the approved mockup */}
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
        <path d="M16.7 16.7A8.7 8.7 0 0 1 12 18c-3.6 0-6.6-2-9-6 1.3-2.1 2.7-3.7 4.3-4.7m2.9-1.1A9 9 0 0 1 12 6c3.6 0 6.6 2 9 6-.7 1.1-1.4 2.1-2.1 2.9" />
        <path d="M3 3l18 18" />
      </svg>
    </button>
  );
}

/** The small tab in the top-right corner that brings everything back. */
export function DndTab({ locale }: { locale: Locale }) {
  const label = WORDS[locale][1];
  return (
    <button type="button" className={s.dndTab} data-dnd-tab data-dnd-btn="show" aria-label={label} title={label}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6 9l6 6 6-6" />
      </svg>
    </button>
  );
}
