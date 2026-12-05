"use client";

import { useEffect, useState, type ReactNode } from "react";
import g from "./guides.module.css";

/**
 * Phones: the Play button that stays above the tab bar. It shows only once the game card at the top has scrolled away
 * and hides again over the "Now try it" band, so there is never a second Play button on screen.
 */
export function GuideStickyPlay({ children }: { children: ReactNode }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const seen = new Map<Element, boolean>();
    const targets = [...document.querySelectorAll("[data-guide-play]")];
    if (!targets.length) return;
    const io = new IntersectionObserver((list) => {
      for (const e of list) seen.set(e.target, e.isIntersecting);
      const card = targets[0];
      const cardGone = !seen.get(card) && card.getBoundingClientRect().bottom < 0;
      setOn(cardGone && !targets.some((t) => seen.get(t)));
    });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);
  return (
    <div className={g.stickyPlay} data-on={on ? "" : undefined}>
      {children}
    </div>
  );
}
