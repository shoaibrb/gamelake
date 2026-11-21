"use client";

import dynamic from "next/dynamic";
import p from "./playtest.module.css";
import type { Locale } from "@/lib/i18n";
import { gameName } from "@/lib/gameNames";
import { useLoadProgress } from "../shared/loadProgress";
import { LoadRing } from "../shared/LoadRing";
import { withSlices } from "@/lib/localeSlices";

/** While the game's code (three.js and the game, ~1.3 MB) comes in: a ring with how much has arrived, not an empty box. */
function Loading() {
  const frac = useLoadProgress({ game: "rooftop", on: true });
  // next/dynamic's loading view gets no props; the page's language is on <html>
  const locale = (typeof document !== "undefined" ? document.documentElement.lang : "en") as Locale;
  return (
    <div className={p.loading}>
      <LoadRing frac={frac} label={gameName("rooftop", locale)} />
    </div>
  );
}

// its text (and the shared game words) come in the page's language only (withSlices)
const Game = dynamic(() => withSlices(import("./RooftopRush")), { ssr: false, loading: () => <Loading /> });

/** The game in its box on its page (the page draws the site frame around it). */
export function RooftopRushPlaytest({ locale }: { locale: Locale }) {
  return (
    <div className={p.stage}>
      <Game locale={locale} />
    </div>
  );
}
