"use client";

import type { CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import { useSponsorChipData, useSponsorLogo } from "./SponsorContext";
import s from "./shell.module.css";
import m from "./sponsorMark.module.css";

export const PRESENTED: Record<Locale, string> = {
  en: "Presented by",
  es: "Presentado por",
  pt: "Apresentado por",
  tr: "Sponsor",
  fr: "Présenté par",
  de: "Präsentiert von",
  it: "Presentato da",
  pl: "Prezentuje",
  nl: "Aangeboden door",
  sv: "Presenteras av",
};
/** The end card's link to the sponsor. */
const VISIT: Record<Locale, string> = {
  en: "Visit",
  es: "Visitar",
  pt: "Visitar",
  tr: "Ziyaret et",
  fr: "Visiter",
  de: "Besuchen",
  it: "Visita",
  pl: "Odwiedź",
  nl: "Bezoek",
  sv: "Besök",
};
export const SPONSOR_LOGO_ALT: Record<Locale, string> = {
  en: "Sponsor logo",
  es: "Logotipo del patrocinador",
  pt: "Logotipo do patrocinador",
  tr: "Sponsor logosu",
  fr: "Logo du sponsor",
  de: "Sponsorlogo",
  it: "Logo dello sponsor",
  pl: "Logo sponsora",
  nl: "Logo van sponsor",
  sv: "Sponsorlogotyp",
};

/**
 * The sponsor on the end card of every game, when the game has a sponsor logo (gamelake.com only): the small text
 * (the sponsor's own, or "Presented by" in the page's language), the logo, the sponsor's short line when set, and a
 * "Visit" link to the sponsor's link when there is one. The end card styles the slot (`.endSponsor`).
 */
export function SponsorEndBrand({ locale }: { locale: Locale }) {
  const logo = useSponsorLogo();
  if (!logo) return null;
  return (
    <div className={s.endSponsor}>
      <small>{logo.tag || PRESENTED[locale]}</small>
      {/* eslint-disable-next-line @next/next/no-img-element -- sponsor picture served by the API */}
      <img src={logo.src} alt={SPONSOR_LOGO_ALT[locale]} />
      {logo.line && <span className={m.endLine}>{logo.line}</span>}
      {logo.url && (
        <a className={m.endVisit} href={logo.url} target="_blank" rel="sponsored noopener">
          {VISIT[locale]}
        </a>
      )}
    </div>
  );
}

/**
 * "Presented by [logo]" chip for the game's top bar, when the sponsor has it switched on (and has a logo;
 * gamelake.com only, never in embeds). The small text is the sponsor's own (the button's small text) or
 * "Presented by" in the page's language; it links to the sponsor's link when there is one.
 */
export function SponsorChip({ locale, className }: { locale: Locale; className?: string }) {
  const chip = useSponsorChipData();
  if (!chip) return null;
  const cls = className ? `${m.chip} ${className}` : m.chip;
  const inner = (
    <>
      <span className={m.chipText}>{chip.tag || PRESENTED[locale]}</span>
      {/* eslint-disable-next-line @next/next/no-img-element -- sponsor picture served by the API */}
      <img className={m.chipLogo} src={chip.src} alt={SPONSOR_LOGO_ALT[locale]} />
    </>
  );
  return chip.url ? (
    <a className={cls} href={chip.url} target="_blank" rel="sponsored noopener">
      {inner}
    </a>
  ) : (
    <span className={cls}>{inner}</span>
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
