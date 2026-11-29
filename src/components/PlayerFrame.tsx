"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { DND_WORDS } from "@/lib/dndWords";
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
  nl: ["Volledig scherm", "Volledig scherm sluiten"],
  sv: ["Helskärm", "Avsluta helskärm"],
  ja: ["全画面", "全画面を終了"],
  ko: ["전체 화면", "전체 화면 끝내기"],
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
  nl: "Terug naar spellen",
  sv: "Tillbaka till spelen",
  ja: "ゲーム一覧へ戻る",
  ko: "게임 목록으로",
};

/**
 * The box a game is played in, with a full-screen switch. Full screen lifts the whole player
 * (modes, Hops, board and every on-screen control) over the page; where the browser allows it
 * (desktop, Android) it also hides the browser bars. The same corner button, or Esc, brings it back.
 * In the Android app the game always opens full screen, and the corner button goes back to the games.
 */
export function PlayerFrame({
  locale,
  appExtra,
  children,
}: {
  locale: Locale;
  /** Buttons for the app's always-full-screen bar (the download button). */
  appExtra?: ReactNode;
  children: ReactNode;
}) {
  const [full, setFull] = useState(false);
  const [open, close] = LABEL[locale];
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

  // a game can ask for full screen itself (Duet Rhythm when a song starts): `window.dispatchEvent(new Event("gl-want-full"))`
  // from a click, so the browser's own full screen is allowed too
  const enterRef = useRef(enter);
  enterRef.current = enter;
  const exitRef = useRef(exit);
  exitRef.current = exit;
  useEffect(() => {
    const want = () => {
      if (!document.documentElement.classList.contains("gl-full")) enterRef.current();
    };
    // and leave it from its own exit button (Escape Room: the game covers the frame, so the frame's button is hidden)
    const unwant = () => {
      if (!app) exitRef.current();
    };
    window.addEventListener("gl-want-full", want);
    window.addEventListener("gl-want-exit", unwant);
    return () => {
      window.removeEventListener("gl-want-full", want);
      window.removeEventListener("gl-want-exit", unwant);
    };
  }, [app]);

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

  // Distraction-free full screen (src/lib/dnd.ts): the eye in the game's bar and the tab below are plain buttons; their code
  // loads on demand (warmed when the page is idle), so it never adds to a game page's first scripts.
  useEffect(() => {
    const load = () => import("@/lib/dnd");
    const click = (e: MouseEvent) => {
      const b = (e.target as Element | null)?.closest?.("[data-dnd-btn]");
      if (!b) return;
      e.stopPropagation();
      const hide = b.getAttribute("data-dnd-btn") === "hide";
      void load().then((m) => {
        m.setDnd(hide);
        // the pressed button has just been swapped for the other one: keep keyboard focus on the toggle
        document.querySelector<HTMLElement>(`[data-dnd-btn="${hide ? "show" : "hide"}"]`)?.focus({ preventScroll: true });
      });
    };
    document.addEventListener("click", click, true);
    const idle = window.setTimeout(() => void load(), 2500);
    return () => {
      document.removeEventListener("click", click, true);
      window.clearTimeout(idle);
    };
  }, []);

  const toLibrary = () => {
    if (document.referrer.startsWith(location.origin) && history.length > 1) history.back();
    else location.href = localePath(locale);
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
      // leaving full screen brings the game's bar back; the next full screen starts with it showing
      delete document.documentElement.dataset.dnd;
      delete document.documentElement.dataset.dndAnim;
      delete document.documentElement.dataset.dndAt;
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("fullscreenchange", onFs);
    };
  }, [full, exit]);

  // full screen: the exit button (and the app's download button) go into the game's top bar, at its end
  // (`data-player-tools`, GameShell and the own-frame games), so they line up with it and never cover the score.
  // On the page, only a game that marks its slot `data-page-tools` (its HUD is always on screen: Rooftop Scramble)
  // takes the button too, so nothing floats on the game's edge.
  const boxRef = useRef<HTMLDivElement>(null);
  const [slot, setSlot] = useState<HTMLElement | null>(null);
  useEffect(() => {
    const box = boxRef.current;
    if (!box) {
      setSlot(null);
      return;
    }
    const sel = full ? "[data-player-tools]" : "[data-player-tools][data-page-tools]";
    const find = () => {
      // the game's own slot (in its HUD or bar) comes after the shell's row in the page: the last one wins. An own-frame game
      // hides the shell's row in full screen, so without a slot of its own the button sits there unseen and the game's own
      // full-screen button is the way out (never a band or a floating button over the game)
      const all = box.querySelectorAll<HTMLElement>(sel);
      const el = all.length ? all[all.length - 1] : null;
      setSlot((cur) => (cur === el ? cur : el));
    };
    find();
    // a new mode can rebuild the frame (and its slot): look again when the DOM changes
    const mo = new MutationObserver(find);
    mo.observe(box, { childList: true, subtree: true });
    return () => mo.disconnect();
  }, [full]);

  const fullBtn = (
      <button
        type="button"
        className={`${s.fullBtn} ${full ? s.fullBtnOn : ""}`}
        data-full-toggle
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

  // drawn on <body> (above every layer a game makes), never inside the game where a transform or a card could cover it
  const dndTab =
    full &&
    createPortal(
      <button
        type="button"
        className={s.dndTab}
        data-dnd-btn="show"
        aria-label={DND_WORDS[locale][1]}
        title={DND_WORDS[locale][1]}
        onPointerDown={(e) => e.stopPropagation()}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      </button>,
      document.body,
    );

  return (
    <div ref={boxRef} className={`${s.player} ${full ? s.playerFull : ""} ${slot ? s.playerBar : ""}`} data-player>
      {dndTab}
      {slot ? (
        createPortal(
          <>
            {app && appExtra}
            {fullBtn}
          </>,
          slot,
        )
      ) : (
        // on the page every game draws its own full-screen button in its bar (none uses the old round switch on the frame's edge
        // any more, 24 Nov 2026): the frame's button is drawn only in full screen (or in the app, where it opens the library)
        (full || app) && (
          <>
            {fullBtn}
            {app && full && appExtra}
          </>
        )
      )}
      {children}
    </div>
  );
}
