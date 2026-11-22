"use client";

/**
 * The ✕ on a start card opened from Menu while a game is going (Shoaib, 22 Nov 2026: a mis-tap on Menu left Play on the same
 * choice as the only way back). It closes the card and returns to the game exactly as it was; Escape does the same. The first
 * start card of a visit (nothing in progress) never shows it. Colours come from the card it sits on (currentColor).
 */

import { useEffect, useRef, useState, type ReactNode } from "react";
import mc from "./menuClose.module.css";
import type { Locale } from "@/lib/i18n";

const WORDS: Record<Locale, string> = {
  en: "Back to the game",
  es: "Volver al juego",
  pt: "Voltar ao jogo",
  tr: "Oyuna dön",
  fr: "Retour au jeu",
  de: "Zurück zum Spiel",
  it: "Torna al gioco",
  pl: "Wróć do gry",
  nl: "Terug naar het spel",
  sv: "Tillbaka till spelet",
  ja: "ゲームに戻る",
  ko: "게임으로 돌아가기",
};

export const backToGame = (locale: Locale) => WORDS[locale] ?? WORDS.en;

/** Escape closes the card: caught first (capture) so the game's own Escape (pause, exit) doesn't also run. */
export function useEscapeClose(onClose: (() => void) | undefined) {
  const cb = useRef(onClose);
  cb.current = onClose;
  const on = !!onClose;
  useEffect(() => {
    if (!on) return;
    const h = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !cb.current) return;
      // a sheet or menu opened over the card (the sound card) closes first
      if (document.querySelector("[data-am-open]")) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      cb.current();
    };
    window.addEventListener("keydown", h, true);
    return () => window.removeEventListener("keydown", h, true);
  }, [on]);
}

export function MenuClose({ locale, onClose, className }: { locale: Locale; onClose: () => void; className?: string }) {
  className = className ?? mc.close;
  useEscapeClose(onClose);
  const label = backToGame(locale);
  return (
    <button type="button" className={className} onClick={onClose} aria-label={label} title={label} data-menu-close>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
        <path d="M6 6l12 12M18 6L6 18" />
      </svg>
    </button>
  );
}

/**
 * While a start card is laid over a game in progress, the game's own keys (letters, arrows, Space) must not reach it: keys aimed
 * at the card stop there, any other key is swallowed before the game's window listeners see it.
 */
export function useBlockGameKeys(on: boolean, card: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!on) return;
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Tab") return;
      const t = e.target as Node | null;
      if (t && card.current?.contains(t)) return;
      // typing in another box on the page (the table chat, search) is left alone
      if (t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      e.stopImmediatePropagation();
    };
    window.addEventListener("keydown", h, true);
    window.addEventListener("keyup", h, true);
    return () => {
      window.removeEventListener("keydown", h, true);
      window.removeEventListener("keyup", h, true);
    };
  }, [on, card]);
}

/** A tap that picks something on the card (a tile, a switch, a tab) rather than starting or leaving. */
const isChoice = (b: HTMLElement) =>
  b.hasAttribute("aria-pressed") ||
  b.hasAttribute("aria-checked") ||
  b.hasAttribute("aria-expanded") ||
  b.hasAttribute("data-stay") ||
  b.hasAttribute("data-menu-close") ||
  /^(radio|tab|switch|checkbox|option)$/.test(b.getAttribute("role") ?? "");

/**
 * Menu without losing the game, for games that draw their own start card: `peek` is the state ("the card is open over a game in
 * progress"), the game renders its card inside `MenuLayer` while it's on. Any real choice on the card (Play, a mode card, a level)
 * first runs the game's `leave` (its old toMenu: leave the table, stop timers) and then the choice itself.
 */
export function useOwnPeek(playing: boolean) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!playing) setOn(false);
  }, [playing]);
  return { on: on && playing, open: () => setOn(true), close: () => setOn(false) };
}

export function MenuLayer({
  locale,
  onClose,
  onLeave,
  className,
  closeClass,
  belowPrev,
  children,
}: {
  locale: Locale;
  onClose: () => void;
  /** Runs before a real choice's own handler (capture), then the layer closes. */
  onLeave?: () => void;
  className?: string;
  closeClass?: string;
  /** An overlay placed right after the game's bar: it starts under that bar (measured), so the bar stays in sight. */
  belowPrev?: boolean;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useBlockGameKeys(true, ref);
  const [top, setTop] = useState<number | undefined>(undefined);
  useEffect(() => {
    const el = ref.current;
    const prev = el?.previousElementSibling as HTMLElement | null;
    const parent = el?.parentElement;
    if (!belowPrev || !el || !prev || !parent) return;
    const measure = () => setTop(Math.round(prev.getBoundingClientRect().bottom - parent.getBoundingClientRect().top));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(prev);
    ro.observe(parent);
    return () => ro.disconnect();
  }, [belowPrev]);
  return (
    <div
      ref={ref}
      className={className ?? mc.layer}
      style={top !== undefined ? { top } : undefined}
      onKeyDown={(e) => e.stopPropagation()}
      onClickCapture={(e) => {
        const b = (e.target as Element).closest("button, a[href]") as HTMLElement | null;
        if (!b || !ref.current?.contains(b) || (b as HTMLButtonElement).disabled || isChoice(b)) return;
        if (b.closest("[data-am-open]") || b.closest("[aria-haspopup]")) return;
        onClose();
        onLeave?.();
      }}
    >
      <MenuClose locale={locale} className={closeClass ?? mc.close} onClose={onClose} />
      {children}
    </div>
  );
}
