"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import type { Locale } from "@/lib/i18n";
import { TurnExit } from "./TurnExit";
import { useTurnHeld } from "./turnHold";
import { useSideways } from "./edgeFrame";
import s from "./upright.module.css";

/**
 * Games that play better upright (boards, word games with a keyboard, tall arcade fields; Shoaib, 21 Nov 2026): a touch
 * screen held on its side gets "Turn your phone upright" over the whole page instead of a squashed game, like Pool and
 * Gomoku, and full screen locks the screen upright where the browser allows it. Drop `<Upright />` anywhere in the game.
 */
const T: Record<Locale, [string, string, string]> = {
  en: ["Turn your phone upright", "{g} plays standing up.", "This game plays standing up."],
  es: ["Pon el móvil en vertical", "{g} se juega en vertical.", "Este juego se juega en vertical."],
  pt: ["Deixe o celular em pé", "{g} se joga na vertical.", "Este jogo se joga na vertical."],
  tr: ["Telefonunu dik tut", "{g} dikey oynanır.", "Bu oyun dikey oynanır."],
  fr: ["Tenez votre téléphone droit", "{g} se joue en vertical.", "Ce jeu se joue en vertical."],
  de: ["Halte dein Handy aufrecht", "{g} spielt man hochkant.", "Dieses Spiel spielt man hochkant."],
  it: ["Tieni il telefono in verticale", "{g} si gioca in verticale.", "Questo gioco si gioca in verticale."],
  pl: ["Obróć telefon pionowo", "W grę {g} grasz w pionie.", "W tę grę grasz w pionie."],
  nl: ["Houd je telefoon rechtop", "{g} speel je staand.", "Dit spel speel je staand."],
  sv: ["Håll telefonen upprätt", "{g} spelas stående.", "Det här spelet spelas stående."],
  ja: ["スマホを縦にしてください", "{g}は縦向きで遊びます。", "このゲームは縦向きで遊びます。"],
  ko: ["휴대폰을 세로로 돌려 주세요", "{g}은(는) 세로 화면으로 플레이해요.", "이 게임은 세로 화면으로 플레이해요."],
};

export function Upright({ locale, name, bg, ink }: { locale: Locale; name?: string; bg?: string; ink?: string }) {
  const { sideways } = useSideways();
  const held = useTurnHeld();
  useEffect(() => {
    // the player frame asks the browser for full screen; once it is granted, keep the phone upright
    const lock = () => {
      if (!document.fullscreenElement || !window.matchMedia("(pointer: coarse)").matches) return;
      const o = screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> };
      void o?.lock?.("portrait").catch(() => {});
    };
    document.addEventListener("fullscreenchange", lock);
    return () => document.removeEventListener("fullscreenchange", lock);
  }, []);
  if (!sideways || held) return null;
  const [title, named, plain] = T[locale] ?? T.en;
  return createPortal(
    <div className={s.turn} role="dialog" aria-label={title} style={{ background: bg, color: ink }}>
      <svg viewBox="0 0 24 24" className={s.icon} aria-hidden="true">
        <rect x="7" y="2" width="10" height="20" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="18.5" r="0.9" fill="currentColor" />
      </svg>
      <b>{title}</b>
      <span>{name ? named.replace("{g}", name) : plain}</span>
      <TurnExit locale={locale} />
    </div>,
    document.body,
  );
}
