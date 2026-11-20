"use client";

import { useEffect } from "react";
import { useGameSponsor } from "@/lib/siteConfig";
import { visitSponsor } from "@/lib/visit";
import type { Locale } from "@/lib/i18n";
import s from "./site.module.css";

const SPONSORED: Record<Locale, string> = { en: "Sponsored", es: "Patrocinado", pt: "Patrocinado", tr: "Sponsorlu", fr: "Sponsorisé", de: "Gesponsert", it: "Sponsorizzato", pl: "Sponsorowane", nl: "Gesponsord", sv: "Sponsrad", ja: "スポンサー", ko: "후원" };

/** The sponsor's button under a game, when its deal has the button on (admin › Sponsors).
 * The small text above the label is the sponsor's own ("Presented by", "Sponsored by"…), or "Sponsored" in the page's language.
 * Showing it counts as a view for the sponsor's report, a click as a click. */
export function SponsorButton({ locale, gameId }: { locale: Locale; gameId: string }) {
  const sp = useGameSponsor(gameId);
  const b = sp?.button ? sp.brand : undefined;
  useEffect(() => {
    if (b) visitSponsor("sv", b.s, "button", gameId);
  }, [b?.s, gameId]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!b || !sp?.button) return null;
  return (
    <a className={s.sponsorBtn} href={b.url} target="_blank" rel="sponsored noopener" onClick={() => visitSponsor("sc", b.s, "button", gameId)}>
      <small>{b.tag || SPONSORED[locale]}</small>
      <b>{sp.button.label}</b>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M7 17 L17 7 M9 7 H17 V15" />
      </svg>
    </a>
  );
}
