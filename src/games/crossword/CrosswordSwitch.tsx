"use client";

import dynamic from "next/dynamic";
import type { Locale } from "@/lib/i18n";
import { withSlices } from "@/lib/localeSlices";

/**
 * The Crossword page plays the Highlighter game (CrosswordFull); the Christmas and Valentine pages keep the older
 * newspaper game (Crossword). Each is its own file, so a page downloads only the one it shows.
 */
const Full = dynamic(() => withSlices(import("./CrosswordFull")).then((m) => m.CrosswordFull));
const Seasonal = dynamic(() => withSlices(import("./Crossword")).then((m) => m.Crossword));

export function CrosswordSwitch({ locale, variant }: { locale: Locale; variant?: string }) {
  if (variant === "crossword-christmas" || variant === "crossword-valentine")
    return <Seasonal locale={locale} xmas={variant === "crossword-christmas"} val={variant === "crossword-valentine"} />;
  return <Full locale={locale} />;
}
