"use client";

import { useGameSponsor } from "@/lib/siteConfig";
import type { Locale } from "@/lib/i18n";
import s from "./site.module.css";

const SPONSORED: Record<Locale, string> = { en: "Sponsored", es: "Patrocinado", pt: "Patrocinado", tr: "Sponsorlu", fr: "Sponsorisé", de: "Gesponsert", it: "Sponsorizzato", pl: "Sponsorowane", nl: "Gesponsord", sv: "Sponsrad" };

/** The sponsor's button under a game, when one is switched on for it in the admin portal.
 * The small text above the label is the sponsor's own ("Presented by", "Sponsored by"…), or "Sponsored" in the page's language. */
export function SponsorButton({ locale, gameId }: { locale: Locale; gameId: string }) {
  const sp = useGameSponsor(gameId);
  if (!sp?.button) return null;
  return (
    <a className={s.sponsorBtn} href={sp.button.url} target="_blank" rel="sponsored noopener">
      <small>{sp.button.tag || SPONSORED[locale]}</small>
      <b>{sp.button.label}</b>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M7 17 L17 7 M9 7 H17 V15" />
      </svg>
    </a>
  );
}
