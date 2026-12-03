"use client";
import { useEffect, useState } from "react";
import type { Locale } from "./i18n";

type Words = (typeof import("./rewardsStrings"))["rewardsStrings"]["en"];
const cache: Partial<Record<Locale, Words>> = {};

/**
 * The rewards' words (names, "Level n") for one language, loaded after the page: game pages show them only on the end
 * card and the online seats, so the twelve languages stay out of every game page's first scripts (speed budget, 3 Dec 2026).
 * Null until they're in.
 */
export function useRewardsWords(locale: Locale): Words | null {
  const [w, setW] = useState<Words | null>(cache[locale] ?? null);
  useEffect(() => {
    if (cache[locale]) {
      setW(cache[locale]!);
      return;
    }
    let on = true;
    import("./rewardsStrings")
      .then((m) => {
        cache[locale] = m.rewardsStrings[locale] ?? m.rewardsStrings.en;
        if (on) setW(cache[locale]!);
      })
      .catch(() => {});
    return () => {
      on = false;
    };
  }, [locale]);
  return w;
}
