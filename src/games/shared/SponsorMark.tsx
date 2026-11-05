"use client";

import type { CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import { useSponsorLogo } from "./SponsorContext";
import s from "./shell.module.css";

const PRESENTED: Record<Locale, string> = {
  en: "Presented by",
  es: "Presentado por",
  pt: "Apresentado por",
  tr: "Sponsor",
  fr: "Présenté par",
  de: "Präsentiert von",
};
export const SPONSOR_LOGO_ALT: Record<Locale, string> = {
  en: "Sponsor logo",
  es: "Logotipo del patrocinador",
  pt: "Logotipo do patrocinador",
  tr: "Sponsor logosu",
  fr: "Logo du sponsor",
  de: "Sponsorlogo",
};

/**
 * "Presented by [logo]" on the end card of every game, when the game has a sponsor logo (gamelake.com only).
 * The small text is the sponsor's own (the button's small text) or "Presented by" in the page's language;
 * the logo links to the sponsor's button link when there is one.
 */
export function SponsorEndBrand({ locale }: { locale: Locale }) {
  const logo = useSponsorLogo();
  if (!logo) return null;
  const inner = (
    <>
      <small>{logo.tag || PRESENTED[locale]}</small>
      {/* eslint-disable-next-line @next/next/no-img-element -- sponsor picture served by the API */}
      <img src={logo.src} alt={SPONSOR_LOGO_ALT[locale]} />
    </>
  );
  return logo.url ? (
    <a className={s.endSponsor} href={logo.url} target="_blank" rel="sponsored noopener">
      {inner}
    </a>
  ) : (
    <div className={s.endSponsor}>{inner}</div>
  );
}

/**
 * The sponsor's logo printed faintly in the middle of a board (Ludo, Mancala, Checkers, 4 in a Row, Reversi,
 * Tic-Tac-Toe, Mahjong). Put it as the first child of the board, which must be `position: relative`; it never
 * takes clicks. `size` is the share of the board's shorter side the logo may fill.
 */
export function SponsorBoardMark({ locale, size = 0.42, opacity = 0.22, z = 0 }: { locale: Locale; size?: number; opacity?: number; z?: number }) {
  const logo = useSponsorLogo();
  if (!logo) return null;
  return (
    <span className={s.boardMark} style={{ "--mark-size": `${Math.round(size * 100)}%`, opacity, zIndex: z } as CSSProperties} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element -- sponsor picture served by the API */}
      <img src={logo.src} alt={SPONSOR_LOGO_ALT[locale]} />
    </span>
  );
}
