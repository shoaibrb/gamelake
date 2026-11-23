"use client";

import { localePath, type Locale } from "@/lib/i18n";
import s from "./turnExit.module.css";

/**
 * The way out of every "turn your phone" card (Shoaib, 23 Nov 2026: someone who only wanted to leave was stuck behind the card
 * until they turned the phone, tapped back and turned it again). Leaves full screen and goes back to where the player came from
 * (or the games list). Drawn in the card's own ink.
 */
const T: Record<Locale, string> = {
  en: "Back to games",
  es: "Volver a los juegos",
  pt: "Voltar aos jogos",
  tr: "Oyunlara dön",
  fr: "Retour aux jeux",
  de: "Zurück zu den Spielen",
  it: "Torna ai giochi",
  pl: "Wróć do gier",
  nl: "Terug naar spellen",
  sv: "Tillbaka till spelen",
  ja: "ゲーム一覧へ戻る",
  ko: "게임 목록으로",
};

export function leaveGame(locale: Locale) {
  try {
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
  } catch {
    /* no browser full screen (iPhones) */
  }
  window.dispatchEvent(new Event("gl-want-exit"));
  if (document.referrer.startsWith(location.origin) && history.length > 1) history.back();
  else location.href = localePath(locale);
}

export function TurnExit({ locale }: { locale: Locale }) {
  return (
    <button type="button" className={s.exit} onClick={() => leaveGame(locale)}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M15 5l-7 7 7 7" />
      </svg>
      {T[locale] ?? T.en}
    </button>
  );
}
