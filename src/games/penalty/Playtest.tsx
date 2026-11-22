"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";
import type { Locale } from "@/lib/i18n";
import { addFontCss } from "../shared/fontLink";
import { setSliceLocale, withSlices } from "@/lib/localeSlices";

// the shared online text is cut per language in the browser build: load the page's language with the game (like GameSwitch)
const Game = dynamic(() => withSlices(import("./Penalty")).then((m) => m.Penalty), { ssr: false });

/** The playtest page's game: Barlow Condensed for the HUD (self-hosted, /fonts/rooftop.css), then the game. */
export function PenaltyPlaytest({ locale }: { locale: Locale }) {
  setSliceLocale(locale);
  useEffect(() => addFontCss("/fonts/rooftop.css"), []);
  return <Game locale={locale} />;
}
