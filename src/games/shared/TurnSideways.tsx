"use client";

import type { CSSProperties } from "react";
import { createPortal } from "react-dom";
import type { Locale } from "@/lib/i18n";
import { TurnExit } from "./TurnExit";
import { useTurnHeld } from "./turnHold";
import s from "./turnSideways.module.css";

/**
 * Games that play on a phone held sideways only (Three-Legged Dash, Huddle Up, Cinder Cove; Shoaib, 21 Nov 2026): while a
 * touch screen is upright during play, this card covers the screen in the game's own colours. Same-device play waits behind
 * it (the game stops its clock); online can't wait, so the card only asks to turn. Pair it with `lockLandscape` on the tap
 * that starts play. Colours: `bg`, `ink`, `card`, `line` (the card's edge and shadow).
 */
const T: Record<Locale, { title: string; waits: (g: string) => string; live: string }> = {
  en: { title: "Turn your phone on its side", waits: (g) => `${g} is played sideways. The game waits for you.`, live: "The game is still going: turn your phone to play." },
  es: { title: "Gira el móvil en horizontal", waits: (g) => `${g} se juega en horizontal. El juego te espera.`, live: "La partida sigue: gira el móvil para jugar." },
  pt: { title: "Vire o celular de lado", waits: (g) => `${g} é jogado na horizontal. O jogo espera você.`, live: "A partida continua: vire o celular para jogar." },
  tr: { title: "Telefonunu yan çevir", waits: (g) => `${g} yan tutularak oynanır. Oyun seni bekliyor.`, live: "Oyun sürüyor: oynamak için telefonunu yan çevir." },
  fr: { title: "Tourne ton téléphone sur le côté", waits: (g) => `${g} se joue à l'horizontale. Le jeu t'attend.`, live: "La partie continue : tourne ton téléphone pour jouer." },
  de: { title: "Dreh dein Handy quer", waits: (g) => `${g} wird quer gespielt. Das Spiel wartet auf dich.`, live: "Das Spiel läuft weiter: Dreh dein Handy, um zu spielen." },
  pl: { title: "Obróć telefon poziomo", waits: (g) => `W grę ${g} gra się poziomo. Gra na ciebie czeka.`, live: "Gra trwa dalej: obróć telefon, żeby grać." },
  it: { title: "Gira il telefono in orizzontale", waits: (g) => `${g} si gioca in orizzontale. Il gioco ti aspetta.`, live: "La partita continua: gira il telefono per giocare." },
  nl: { title: "Draai je telefoon op z'n kant", waits: (g) => `${g} speel je liggend. Het spel wacht op je.`, live: "Het spel gaat door: draai je telefoon om te spelen." },
  sv: { title: "Vänd telefonen på sidan", waits: (g) => `${g} spelas med telefonen på sidan. Spelet väntar på dig.`, live: "Spelet fortsätter: vänd telefonen för att spela." },
  ja: { title: "スマホを横向きにしてください", waits: (g) => `${g}は横向きで遊びます。ゲームはそれまで待っています。`, live: "ゲームは続いています。横向きにして遊びましょう。" },
  ko: { title: "휴대폰을 가로로 돌려 주세요", waits: (g) => `${g} 게임은 가로로 즐겨요. 게임이 기다리고 있어요.`, live: "게임이 계속되고 있어요. 휴대폰을 가로로 돌려 주세요." },
};

export type SidewaysLook = { bg: string; ink: string; card: string; line: string; font?: string };

export function TurnSideways({ locale, name, waits, look }: { locale: Locale; name: string; waits: boolean; look: SidewaysLook }) {
  const held = useTurnHeld();
  if (typeof document === "undefined" || held) return null;
  const t = T[locale] ?? T.en;
  const style = { "--sw-bg": look.bg, "--sw-ink": look.ink, "--sw-card": look.card, "--sw-line": look.line, "--sw-font": look.font ?? "inherit" } as CSSProperties;
  return createPortal(
    <div className={s.card} style={style} role="alertdialog" aria-live="polite" aria-label={t.title}>
      <svg className={s.icon} viewBox="0 0 24 24" aria-hidden="true">
        <rect x="7" y="2" width="10" height="20" rx="2.5" />
        <path d="M11 18.5h2" />
      </svg>
      <b>{t.title}</b>
      <span>{waits ? t.waits(name) : t.live}</span>
      <TurnExit locale={locale} />
    </div>,
    document.body,
  );
}

/** On the tap that starts play on a phone: ask for a sideways screen where the browser allows it (not iPhones). */
export function lockLandscape() {
  const o = screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> };
  void o?.lock?.("landscape").catch(() => {});
}
