"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { valentineNow, valentineWords } from "@/lib/valentineHub";

/**
 * Turns on the couples hub's Valentine's look (html[data-cp-season="valentine"]) after hydration when it's the
 * season or the address has ?season=valentine, and shows the countdown chip. Static pages can't know the date.
 */
export function CouplesSeason({ locale, className }: { locale: Locale; className?: string }) {
  const [days, setDays] = useState<number | null>(null);
  useEffect(() => {
    const v = valentineNow(locale, new Date(), window.location.search);
    if (!v.on) return;
    document.documentElement.dataset.cpSeason = "valentine";
    setDays(v.days);
    return () => {
      delete document.documentElement.dataset.cpSeason;
    };
  }, [locale]);
  if (days === null) return null;
  const w = valentineWords[locale];
  return <span className={className}>{days === 0 ? w.today : w.days.replace("{n}", String(days))}</span>;
}
