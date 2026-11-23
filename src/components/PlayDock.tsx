"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useEmbed } from "@/games/shared/EmbedContext";
import s from "./playDock.module.css";

type Look = { label: string; bg: string; color: string; radius: string; font: string; bottom: number; fill: string | null };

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
 * game starts or the page is in full screen. While the copy shows, the real one is hidden (`data-gl-docked`), so there is
 * never more than one Play on screen (Shoaib, 23 Nov 2026: two Play buttons on an iPhone). It wears the real button's colours, so it fits every game's look.
 */
export function PlayDock() {
  const [look, setLook] = useState<Look | null>(null);
  const target = useRef<HTMLElement | null>(null);
  const embed = !!useEmbed();

  useEffect(() => {
    if (embed) return;
    const phone = matchMedia("(max-width: 760px)");
    let docked: HTMLElement | null = null;
    const setDocked = (btn: HTMLElement | null, on: boolean) => {
      if (docked && docked !== btn) docked.removeAttribute("data-gl-docked");
      docked = on && btn ? btn : null;
      if (docked) docked.setAttribute("data-gl-docked", "");
      else btn?.removeAttribute("data-gl-docked");
    };
    const off = (btn: HTMLElement | null) => {
      setDocked(btn, false);
      setLook(null);
    };
    const read = () => {
      const btn = document.querySelector<HTMLElement>("[data-player] [data-gl-play]");
      target.current = btn;
      if (!phone.matches || !btn || document.documentElement.classList.contains("gl-full") || btn.closest("[hidden]")) return off(btn);
      // a card that isn't showing yet (still fading in, or behind the loading card) gets no copy either
      if (btn.checkVisibility && !btn.checkVisibility({ opacityProperty: true, visibilityProperty: false } as CheckVisibilityOptions)) return off(btn);
      const r = btn.getBoundingClientRect();
      if (r.width === 0) return off(btn);
      // what of the button can be seen: the screen above the tab bar, cut by every box round it that clips (a scrolling card)
      const cover = coveredBottom();
      let top = Math.max(r.top, 0);
      let bottom = Math.min(r.bottom, innerHeight - cover);
      for (let el = btn.parentElement; el && el !== document.body; el = el.parentElement) {
        const cs = getComputedStyle(el);
        if (cs.display === "contents" || (cs.overflowY === "visible" && cs.overflowX === "visible")) continue;
        const b = el.getBoundingClientRect();
        if (b.width === 0 && b.height === 0) continue;
        top = Math.max(top, b.top);
        bottom = Math.min(bottom, b.bottom);
      }
      // any of it in sight = no copy (never two Play buttons at once); a button the visitor scrolled past gets none either
      if (bottom - top > 4 || r.bottom < 0) return off(btn);
      const cs = getComputedStyle(btn);
      setDocked(btn, true);
      setLook({
        label: (btn.textContent ?? "").trim(),
        bg: cs.backgroundImage !== "none" ? `${cs.backgroundImage}, ${cs.backgroundColor}` : cs.backgroundColor,
        color: cs.color,
        radius: cs.borderRadius,
        font: cs.fontFamily,
        bottom: cover + 12,
        fill: btn.classList.contains("gl-fill") ? cs.getPropertyValue("--p") || "0" : null,
      });
    };
    let raf = 0;
    const soon = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(read);
    };
    const mo = new MutationObserver(soon);
    const root = document.querySelector("[data-player]") ?? document.body;
    mo.observe(root, { subtree: true, childList: true, attributes: true, attributeFilter: ["class", "hidden", "data-gl-live", "style"] });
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
      docked?.removeAttribute("data-gl-docked");
    };
  }, [embed]);

  if (!look || !look.label) return null;
  return (
    <div className={s.dock} style={{ bottom: look.bottom }}>
      <button
        type="button"
        className={look.fill != null ? `${s.btn} gl-fill` : s.btn}
        style={{ background: look.bg, color: look.color, borderRadius: look.radius, fontFamily: look.font, ...(look.fill != null ? { "--p": look.fill } : {}) } as CSSProperties}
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
