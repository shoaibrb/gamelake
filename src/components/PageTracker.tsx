"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";

/**
 * Counts a page view; on game pages also counts the first tap or key press
 * inside the game as a "start".
 */
export function PageTracker({ page, locale, game = false }: { page: string; locale: string; game?: boolean }) {
  useEffect(() => {
    track(page, "view", locale);
    if (!game) return;
    const el = document.querySelector("[data-player]");
    if (!el) return;
    const start = () => {
      track(page, "start", locale);
      el.removeEventListener("pointerdown", start);
      window.removeEventListener("keydown", start);
    };
    el.addEventListener("pointerdown", start);
    window.addEventListener("keydown", start);
    return () => {
      el.removeEventListener("pointerdown", start);
      window.removeEventListener("keydown", start);
    };
  }, [page, locale, game]);
  return null;
}
