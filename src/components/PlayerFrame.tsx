"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import s from "./site.module.css";

const LABEL: Record<Locale, [open: string, close: string]> = {
  en: ["Full screen", "Exit full screen"],
  es: ["Pantalla completa", "Salir de pantalla completa"],
  pt: ["Tela cheia", "Sair da tela cheia"],
  tr: ["Tam ekran", "Tam ekrandan çık"],
  fr: ["Plein écran", "Quitter le plein écran"],
  de: ["Vollbild", "Vollbild beenden"],
};

/**
 * The box a game is played in, with a full-screen switch. Full screen lifts the whole player
 * (modes, Hops, board and every on-screen control) over the page; where the browser allows it
 * (desktop, Android) it also hides the browser bars. The same corner button, or Esc, brings it back.
 */
export function PlayerFrame({
  locale,
  extra,
  children,
}: {
  locale: Locale;
  /** More corner buttons beside full screen (the Embed button), hidden in full screen. */
  extra?: ReactNode;
  children: ReactNode;
}) {
  const [full, setFull] = useState(false);
  const [open, close] = LABEL[locale];

  const relayout = () =>
    requestAnimationFrame(() => window.dispatchEvent(new Event("gl-relayout")));

  const exit = useCallback(() => {
    setFull(false);
    try {
      if (document.fullscreenElement) void document.exitFullscreen();
    } catch {
      /* not supported */
    }
    relayout();
  }, []);

  const enter = () => {
    setFull(true);
    try {
      const el = document.documentElement as HTMLElement & {
        webkitRequestFullscreen?: () => void;
      };
      if (el.requestFullscreen)
        void el.requestFullscreen({ navigationUI: "hide" }).catch(() => {});
      else el.webkitRequestFullscreen?.();
    } catch {
      /* iPhone Safari: the page-level full screen below still applies */
    }
    relayout();
  };

  useEffect(() => {
    if (!full) return;
    document.documentElement.classList.add("gl-full");
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && exit();
    // leaving the browser's full screen (Esc, back gesture) also collapses ours
    const onFs = () => !document.fullscreenElement && exit();
    window.addEventListener("keydown", onKey);
    document.addEventListener("fullscreenchange", onFs);
    return () => {
      document.documentElement.classList.remove("gl-full");
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("fullscreenchange", onFs);
    };
  }, [full, exit]);

  return (
    <div className={`${s.player} ${full ? s.playerFull : ""}`} data-player>
      <button
        type="button"
        className={`${s.fullBtn} ${full ? s.fullBtnOn : ""}`}
        onClick={full ? exit : enter}
        aria-label={full ? close : open}
        title={full ? close : open}
        aria-pressed={full}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {full ? (
            <path d="M9 4v5H4 M15 4v5h5 M9 20v-5H4 M15 20v-5h5" />
          ) : (
            <path d="M4 9V4h5 M20 9V4h-5 M4 15v5h5 M20 15v5h-5" />
          )}
        </svg>
      </button>
      {!full && extra}
      {children}
    </div>
  );
}
