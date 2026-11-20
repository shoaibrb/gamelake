"use client";

import { useEffect } from "react";
import type { Locale } from "@/lib/i18n";
import { games } from "@/lib/games";
import { useBundleSponsor, type BundleId } from "@/lib/siteConfig";
import type { Brand } from "@/lib/sponsorTypes";
import { visitSponsor } from "@/lib/visit";
import { useEmbed } from "./EmbedContext";
import { useGameDeal, useGameId } from "./SponsorContext";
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
  ja: "提供",
  ko: "제공",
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
  ja: "サイトを見る",
  ko: "방문",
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
  ja: "スポンサーロゴ",
  ko: "후원사 로고",
};

/** The sponsor for this game's end card: the game's own deal, else a bundle that covers this round. */
function useEndBrand(mode?: string): { brand: Brand; where: string } | undefined {
  const game = useGameId();
  const deal = useGameDeal();
  const embed = useEmbed();
  const cat = game ? games.find((g) => g.id === game)?.category : undefined;
  const daily = useBundleSponsor("daily", !embed && mode === "daily");
  const val = useBundleSponsor("valentine", !embed && cat === "couples");
  const xmas = useBundleSponsor("xmas", !embed && !!game?.startsWith("xmasquiz"));
  if (!game) return undefined;
  if (deal?.end) return { brand: deal.brand, where: game };
  if (mode === "daily" && daily?.src) return { brand: daily, where: "daily" };
  if (cat === "couples" && val?.src) return { brand: val, where: "valentine" };
  if (xmas?.src) return { brand: xmas, where: "xmas" };
  return undefined;
}

/**
 * The sponsor on the end card (gamelake.com only): the small text (the sponsor's own, or "Presented by" in the page's
 * language), the logo, the sponsor's short line when set, and a "Visit" link. The end card styles the slot (`.endSponsor`).
 * Each time it shows counts as a view for the sponsor's report, and the Visit link as a click.
 */
export function SponsorEndBrand({ locale, mode }: { locale: Locale; mode?: string }) {
  const end = useEndBrand(mode);
  useEffect(() => {
    if (end) visitSponsor("sv", end.brand.s, "end", end.where);
  }, [end?.brand.s, end?.where]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!end?.brand.src) return null;
  const b = end.brand;
  return (
    <div className={s.endSponsor}>
      <small>{b.tag || PRESENTED[locale]}</small>
      {/* eslint-disable-next-line @next/next/no-img-element -- sponsor picture served by the API */}
      <img src={b.src} alt={SPONSOR_LOGO_ALT[locale]} />
      {b.line && <span className={m.endLine}>{b.line}</span>}
      {b.url && (
        <a className={m.endVisit} href={b.url} target="_blank" rel="sponsored noopener" onClick={() => visitSponsor("sc", b.s, "end", end.where)}>
          {VISIT[locale]}
        </a>
      )}
    </div>
  );
}

/**
 * "Presented by [logo]" chip for the game's top bar, when the deal has it on (gamelake.com only, never in embeds).
 * The small text is the sponsor's own or "Presented by" in the page's language; it links to the sponsor.
 */
export function SponsorChip({ locale, className }: { locale: Locale; className?: string }) {
  const deal = useGameDeal();
  const game = useGameId();
  const chip = deal?.chip ? deal.brand : undefined;
  useEffect(() => {
    if (chip && game) visitSponsor("sv", chip.s, "chip", game);
  }, [chip?.s, game]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!chip?.src || !game) return null;
  const cls = className ? `${m.chip} ${className}` : m.chip;
  return (
    <a className={cls} href={chip.url} target="_blank" rel="sponsored noopener" onClick={() => visitSponsor("sc", chip.s, "chip", game)}>
      <span className={m.chipText}>{chip.tag || PRESENTED[locale]}</span>
      {/* eslint-disable-next-line @next/next/no-img-element -- sponsor picture served by the API */}
      <img className={m.chipLogo} src={chip.src} alt={SPONSOR_LOGO_ALT[locale]} />
    </a>
  );
}

/**
 * A bundle's "Presented by" line for the pages it covers (Daily hub, event card, Valentine's, Christmas and New Year
 * pages). Counts a view when it shows and a click on the logo.
 */
export function BundleBrand({ id, place, locale, className }: { id: BundleId; place: "hub" | "card" | "page" | "box"; locale: Locale; className?: string }) {
  const b = useBundleSponsor(id);
  useEffect(() => {
    if (b?.src) visitSponsor("sv", b.s, place, id);
  }, [b?.s, b?.src, place, id]);
  if (!b?.src) return null;
  return (
    <a className={className ? `${m.chip} ${className}` : m.chip} href={b.url} target="_blank" rel="sponsored noopener" onClick={() => visitSponsor("sc", b.s, place, id)}>
      <span className={m.chipText}>{b.tag || PRESENTED[locale]}</span>
      {/* eslint-disable-next-line @next/next/no-img-element -- sponsor picture served by the API */}
      <img className={m.chipLogo} src={b.src} alt={SPONSOR_LOGO_ALT[locale]} />
    </a>
  );
}
