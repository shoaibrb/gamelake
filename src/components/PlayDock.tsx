"use client";

import { useEffect, useRef, useState } from "react";
import { useEmbed } from "@/games/shared/EmbedContext";
import s from "./playDock.module.css";

type Look = { label: string; bg: string; color: string; radius: string; font: string; bottom: number };

/** The phone's bottom tab bar (or nothing), which covers the bottom of the screen. */
function coveredBottom(): number {
  const bar = document.querySelector<HTMLElement>("nav[data-tabbar]");
  if (!bar) return 0;
  const r = bar.getBoundingClientRect();
  return r.height > 0 && r.top < innerHeight ? innerHeight - r.top : 0;
}

/**
 * A copy of the start card's Play button, pinned just above the phone's tab bar while the real one is below the screen.
 * Measured 23 Nov 2026: on a 390 × 844 phone 49 of 142 start cards had Play under the tab bar or below the screen (every
 * Cozy card at the bottom edge, the quizzes, dice and bingo further down), and those games lost most rounds within a
 * minute: people picked options, saw no Play and left. Phones only; it goes as soon as the real button is in view, the
 * game starts or the page is in full screen. It wears the real button's colours, so it fits every game's look.
 */
export function PlayDock() {
  const [look, setLook] = useState<Look | null>(null);
  const target = useRef<HTMLElement | null>(null);
  const embed = !!useEmbed();

  useEffect(() => {
    if (embed) return;
    const phone = matchMedia("(max-width: 760px)");
    let shownAt = 0;
    const read = () => {
      const btn = document.querySelector<HTMLElement>("[data-player] [data-gl-play]");
      target.current = btn;
      if (!phone.matches || !btn || document.documentElement.classList.contains("gl-full") || btn.closest("[hidden]")) return setLook(null);
      const r = btn.getBoundingClientRect();
      if (r.width === 0) return setLook(null);
      // only while it waits BELOW the screen: never for a button the visitor has already scrolled past
      const cover = coveredBottom();
      // only when the whole button is out of sight: a Play button already on screen (even partly) never gets a twin
      const below = r.top > innerHeight - cover - 8;
      if (!below) return setLook(null);
      if (!shownAt) shownAt = performance.now();
      const cs = getComputedStyle(btn);
      setLook({
        label: (btn.textContent ?? "").trim(),
        bg: cs.backgroundImage !== "none" ? `${cs.backgroundImage}, ${cs.backgroundColor}` : cs.backgroundColor,
        color: cs.color,
        radius: cs.borderRadius,
        font: cs.fontFamily,
        bottom: cover + 12,
      });
    };
    let raf = 0;
    const soon = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(read);
    };
    const mo = new MutationObserver(soon);
    const root = document.querySelector("[data-player]") ?? document.body;
    mo.observe(root, { subtree: true, childList: true, attributes: true, attributeFilter: ["class", "hidden", "data-gl-live"] });
    addEventListener("scroll", soon, { passive: true });
    addEventListener("resize", soon);
    phone.addEventListener("change", soon);
    const first = setTimeout(read, 400);
    return () => {
      clearTimeout(first);
      cancelAnimationFrame(raf);
      mo.disconnect();
      removeEventListener("scroll", soon);
      removeEventListener("resize", soon);
      phone.removeEventListener("change", soon);
    };
  }, [embed]);

  if (!look || !look.label) return null;
  return (
    <div className={s.dock} style={{ bottom: look.bottom }}>
      <button
        type="button"
        className={s.btn}
        style={{ background: look.bg, color: look.color, borderRadius: look.radius, fontFamily: look.font }}
        onClick={() => {
          const btn = target.current;
          if (!btn) return;
          btn.click();
          // the game opens where its card was: bring its top to the top of the screen
          requestAnimationFrame(() => document.querySelector("[data-player]")?.scrollIntoView({ block: "start", behavior: "smooth" }));
        }}
      >
        {look.label}
      </button>
    </div>
  );
}
