"use client";

import dynamic from "next/dynamic";
import p from "./playtest.module.css";
import type { Locale } from "@/lib/i18n";

const Game = dynamic(() => import("./RooftopRush"), { ssr: false });

/** The game in its box on its page (the page draws the site frame around it). */
export function RooftopRushPlaytest({ locale, map }: { locale: Locale; map?: "day" | "neon" }) {
  return (
    <div className={p.stage}>
      <Game locale={locale} startMap={map} />
    </div>
  );
}
