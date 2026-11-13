"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { localePath, type Locale } from "@/lib/i18n";
import { useAppMode } from "@/lib/appMode";
import s from "./site.module.css";

const LABEL: Record<Locale, [open: string, close: string]> = {
  en: ["Full screen", "Exit full screen"],
  es: ["Pantalla completa", "Salir de pantalla completa"],
  pt: ["Tela cheia", "Sair da tela cheia"],
  tr: ["Tam ekran", "Tam ekrandan çık"],
  fr: ["Plein écran", "Quitter le plein écran"],
  de: ["Vollbild", "Vollbild beenden"],
  it: ["Schermo intero", "Esci da schermo intero"],
  pl: ["Pełny ekran", "Zamknij pełny ekran"],
};

/** The Android app's way out of a game, back to the game list. */
const LIBRARY: Record<Locale, string> = {
  en: "Back to games",
  es: "Volver a los juegos",
  pt: "Voltar aos jogos",
  tr: "Oyunlara dön",
  fr: "Retour aux jeux",
  de: "Zurück zu den Spielen",
  it: "Torna ai giochi",
  pl: "Wróć do gier",
};

/**
 * The box a game is played in, with a full-screen switch. Full screen lifts the whole player
 * (modes, Hops, board and every on-screen control) over the page; where the browser allows it
 * (desktop, Android) it also hides the browser bars. The same corner button, or Esc, brings it back.
 * In the Android app the game always opens full screen, and the corner button goes back to the games.
 */
export function PlayerFrame({
  locale,
  extra,
  appExtra,
  children,
}: {
  locale: Locale;
  /** More corner buttons beside full screen (the Embed button), hidden in full screen. */
  extra?: ReactNode;
  /** Buttons for the app's always-full-screen bar (the download button). */
  appExtra?: ReactNode;
  children: ReactNode;
}) {
  const [full, setFull] = useState(false);
  const [open, close] = LABEL[locale];
  // the game's top row has a spot for these buttons (`data-player-tools`, GameShell and the own-frame games): put them
  // there, in line with the modes and stats; games without one keep them on the player's top-right corner
  const boxRef = useRef<HTMLDivElement>(null);
  const [slot, setSlot] = useState<HTMLElement | null>(null);
  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    let cur: HTMLElement | null = null;
    const find = () => {
      if (cur?.isConnected) return;
      cur = box.querySelector<HTMLElement>("[data-player-tools]");
      setSlot(cur);
    };
    find();
    const mo = new MutationObserver(find);
    mo.observe(box, { childList: true, subtree: true });
    return () => mo.disconnect();
  }, []);
  const app = useAppMode();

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

  // the app: straight into full screen (the app window already has no browser bars)
  useEffect(() => {
    if (!app) return;
    setFull(true);
    requestAnimationFrame(() => window.dispatchEvent(new Event("gl-relayout")));
  }, [app]);

  // iPhone Safari ignores the viewport lock, so while a game is open the page itself refuses pinch zoom
  // (touch-action on the root is the rule iOS follows; the listeners cover the rest). Game pages only, never embeds.
  useEffect(() => {
    const stop = (e: Event) => e.preventDefault();
    const pinch = (e: TouchEvent) => {
      if (e.touches.length > 1) e.preventDefault();
    };
    document.documentElement.classList.add("gl-nozoom");
    document.addEventListener("gesturestart", stop);
    document.addEventListener("gesturechange", stop);
    document.addEventListener("touchmove", pinch, { passive: false });
    return () => {
      document.documentElement.classList.remove("gl-nozoom");
      document.removeEventListener("gesturestart", stop);
      document.removeEventListener("gesturechange", stop);
      document.removeEventListener("touchmove", pinch);
    };
  }, []);

  const toLibrary = () => {
    if (document.referrer.startsWith(location.origin) && history.length > 1)
      history.back();
    else location.href = localePath(locale);
  };

  // full screen: the exit, sound, music and download buttons are fixed in the corner; centre them on the game's top
  // row, measured, because that row's height changes with the game, the screen and the phone's orientation
  useEffect(() => {
    if (!full) return;
    const root = document.documentElement;
    let row: HTMLElement | null = null;
    const ro = new ResizeObserver(() => place());
    const place = () => {
      const box = boxRef.current;
      const next = box?.querySelector<HTMLElement>("[data-gl-game] > :first-child, [data-gl-frame] > :first-child") ?? null;
      if (next !== row) {
        if (row) ro.unobserve(row);
        row = next;
        if (row) ro.observe(row);
      }
      if (!row) {
        root.style.removeProperty("--bar-btn-top-abs");
        root.style.removeProperty("--bar-btn-size");
        return;
      }
      // the row's first visible line (a phone's row can wrap onto two)
      const first = [...row.children].find((c) => c.getBoundingClientRect().height > 0) ?? row;
      const r = first.getBoundingClientRect();
      if (!r.height) return;
      // a game shrunk to fit (a phone on its side) has a short row: the buttons shrink with it (not below 28 px)
      const size = Math.round(Math.min(36, Math.max(28, r.height + 4)));
      const mid = r.top + r.height / 2;
      root.style.setProperty("--bar-btn-size", `${size}px`);
      root.style.setProperty("--bar-btn-top-abs", `${Math.max(0, Math.round(mid - size / 2))}px`);
    };
    place();
    const t = window.setTimeout(place, 300);
    window.addEventListener("resize", place);
    window.addEventListener("orientationchange", place);
    window.addEventListener("gl-relayout", place);
    return () => {
      window.clearTimeout(t);
      ro.disconnect();
      window.removeEventListener("resize", place);
      window.removeEventListener("orientationchange", place);
      window.removeEventListener("gl-relayout", place);
      root.style.removeProperty("--bar-btn-top-abs");
      root.style.removeProperty("--bar-btn-size");
    };
  }, [full]);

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

  const fullBtn = (
    <button
      type="button"
      className={`${s.fullBtn} ${full ? s.fullBtnOn : ""}`}
      onClick={app ? toLibrary : full ? exit : enter}
      aria-label={app ? LIBRARY[locale] : full ? close : open}
      title={app ? LIBRARY[locale] : full ? close : open}
      aria-pressed={app ? undefined : full}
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
        {app ? (
          <path d="M4 4h6.5v6.5H4z M13.5 4H20v6.5h-6.5z M4 13.5h6.5V20H4z M13.5 13.5H20V20h-6.5z" />
        ) : full ? (
          <path d="M9 4v5H4 M15 4v5h5 M9 20v-5H4 M15 20v-5h5" />
        ) : (
          <path d="M4 9V4h5 M20 9V4h-5 M4 15v5h5 M20 15v5h-5" />
        )}
      </svg>
    </button>
  );
  const inRow = !full && !app && slot;

  return (
    <div
      ref={boxRef}
      className={`${s.player} ${full ? s.playerFull : ""} ${inRow ? s.playerRow : ""}`}
      data-player
    >
      {inRow ? (
        createPortal(
          <>
            {extra}
            {fullBtn}
          </>,
          slot,
        )
      ) : (
        <>
          {fullBtn}
          {!full && extra}
        </>
      )}
      {app && full && appExtra}
      {children}
    </div>
  );
}
