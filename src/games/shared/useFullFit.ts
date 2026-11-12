"use client";

import { useEffect, type RefObject } from "react";

/**
 * Full screen, for games that draw their own frame (Minesweeper, Sudoku, Word Search): when the whole game is a
 * little taller than the screen, scale it down to fit (never up), so the full-screen view doesn't scroll.
 * GameShell does the same for the board alone.
 */
export function useFullFit(ref: RefObject<HTMLElement | null>, ready = true) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const html = document.documentElement;
    let raf = 0;
    const reset = () => {
      el.style.removeProperty("transform");
      el.style.removeProperty("transform-origin");
      el.style.removeProperty("margin-bottom");
    };
    const apply = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        reset();
        if (!html.classList.contains("gl-full")) return;
        const player = el.closest<HTMLElement>("[data-player]");
        if (!player) return;
        const pad = parseFloat(getComputedStyle(player).paddingBottom) || 0;
        const top = el.getBoundingClientRect().top - player.getBoundingClientRect().top + player.scrollTop;
        const avail = player.clientHeight - top - pad;
        const h = el.offsetHeight;
        if (h <= avail || h <= 0) return;
        const k = Math.max(window.matchMedia("(orientation: landscape) and (max-height: 500px)").matches ? 0.48 : 0.6, avail / h);
        el.style.transformOrigin = "50% 0";
        el.style.transform = `scale(${k})`;
        el.style.marginBottom = `${-(1 - k) * h}px`;
      });
    };
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(el);
    const mo = new MutationObserver(apply);
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("resize", apply);
    window.addEventListener("gl-relayout", apply);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      mo.disconnect();
      window.removeEventListener("resize", apply);
      window.removeEventListener("gl-relayout", apply);
      reset();
    };
  }, [ref, ready]);
}
