"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";
import { startVisit, visitOpen, visitStart, visitView } from "@/lib/visit";
import { keepGameInView } from "@/lib/fitView";

/**
 * Counts a page view; on game pages also counts the first tap or key press
 * inside the game as a "start". `item` names what the page is about where the page name doesn't (a guide's English slug).
 */
export function PageTracker({ page, locale, game = false, item = "" }: { page: string; locale: string; game?: boolean; item?: string }) {
  useEffect(() => {
    track(page, "view", locale);
    startVisit(locale);
    visitView(page, game, item);
    if (!game) return;
    visitOpen(page);
    const el = document.querySelector("[data-player]");
    if (!el) return;
    const start = () => {
      track(page, "start", locale);
      visitStart(page);
      el.removeEventListener("pointerdown", start);
      window.removeEventListener("keydown", start);
    };
    el.addEventListener("pointerdown", start);
    window.addEventListener("keydown", start);
    const unfit = keepGameInView(el);
    return () => {
      unfit();
      el.removeEventListener("pointerdown", start);
      window.removeEventListener("keydown", start);
    };
  }, [page, locale, game, item]);
  return null;
}
