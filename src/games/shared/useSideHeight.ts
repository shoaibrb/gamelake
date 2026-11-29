"use client";
import { useEffect, useState, type RefObject } from "react";

/** On a computer's game page the covers column stands beside the game: this gives the height that makes the game's
 *  box end where that column ends (its top already lines up), or null where the column isn't beside it (phones,
 *  narrower pages, full screen, embeds). */
export function useSideHeight(ref: RefObject<HTMLElement | null>, off: boolean): number | null {
  const [h, setH] = useState<number | null>(null);
  useEffect(() => {
    if (off) {
      setH(null);
      return;
    }
    const side = document.querySelector<HTMLElement>("[data-game-side]");
    const box = ref.current;
    if (!side || !box) return;
    let raf = 0;
    const measure = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const a = box.getBoundingClientRect();
        const b = side.getBoundingClientRect();
        // beside = the column starts level with the game and to its right
        const beside = b.left >= a.right - 1 && Math.abs(b.top - a.top) < 40;
        const want = Math.round(b.bottom - a.top);
        setH(beside && want > 300 ? want : null);
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(side);
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [ref, off]);
  return h;
}
