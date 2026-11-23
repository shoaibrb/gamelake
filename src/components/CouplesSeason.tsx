"use client";

import { IntentLink as Link } from "@/components/IntentLink";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { valentineNow, valentineWords } from "@/lib/valentineHub";
import { valentinePath, valentineWords as pageWords } from "@/lib/valentine";

/**
 * In the Valentine's season (or with ?season=valentine) the couples page shows one slim pink banner to the Valentine's Day
 * page, with the days left (16 Nov 2026: the page keeps its own look; everything Valentine's lives on its own page).
 * Static pages can't know the date, so this runs after hydration.
 */
export function CouplesSeason({ locale, className }: { locale: Locale; className?: string }) {
  const [days, setDays] = useState<number | null>(null);
  useEffect(() => {
    const v = valentineNow(locale, new Date(), window.location.search);
    if (v.on) setDays(v.days);
  }, [locale]);
  if (days === null) return null;
  const w = valentineWords[locale];
  return (
    <Link href={valentinePath(locale)} className={className}>
      <span aria-hidden="true">💘</span>
      <b>{pageWords[locale].nav}</b>
      <span>{days === 0 ? w.today : w.days.replace("{n}", String(days))}</span>
      <span aria-hidden="true">→</span>
    </Link>
  );
}
