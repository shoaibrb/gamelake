"use client";

import type { Locale } from "@/lib/i18n";
import { holdGame } from "./turnHold";
import s from "./turnExit.module.css";

/**
 * The way out of every "turn your phone" card (Shoaib, 23–24 Nov 2026): leaves full screen and shows the game's own page with
 * the game paused where it can pause (turnHold.ts). It never leaves the page: the site's own Back to games does that.
 */
const T: Record<Locale, string> = {
  en: "Back",
  es: "Volver",
  pt: "Voltar",
  tr: "Geri",
  fr: "Retour",
  de: "Zurück",
  it: "Indietro",
  pl: "Wróć",
  nl: "Terug",
  sv: "Tillbaka",
  ja: "戻る",
  ko: "돌아가기",
};

export function TurnExit({ locale }: { locale: Locale }) {
  return (
    <button type="button" className={s.exit} onClick={holdGame}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M15 5l-7 7 7 7" />
      </svg>
      {T[locale] ?? T.en}
    </button>
  );
}
