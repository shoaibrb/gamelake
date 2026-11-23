"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";

/**
 * Helpers for games that fill the frame edge to edge with their own cards (Gomoku, Hangman, Star Battle, …):
 * whether the page is in full screen, whether a touch screen is held on its side, and the stage's exact height
 * in full screen (the root carries `data-gl-whole` so the shell stops scaling it).
 */
export function useFull(): boolean {
  const [full, setFull] = useState(false);
  useEffect(() => {
    const html = document.documentElement;
    const on = () => setFull(html.classList.contains("gl-full"));
    on();
    const mo = new MutationObserver(on);
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);
  return full;
}

/** A touch screen on its side: these games play upright (like Pool) and show "Turn your phone upright". */
export function useSideways(): { touch: boolean; sideways: boolean } {
  const [st, setSt] = useState({ touch: false, sideways: false });
  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)");
    const land = window.matchMedia("(orientation: landscape) and (max-height: 540px)");
    const on = () => setSt({ touch: coarse.matches, sideways: coarse.matches && land.matches });
    on();
    coarse.addEventListener("change", on);
    land.addEventListener("change", on);
    return () => {
      coarse.removeEventListener("change", on);
      land.removeEventListener("change", on);
    };
  }, []);
  return st;
}

/** The stage's height in full screen (null otherwise), measured from the closest `[data-gl-stage]`. */
export function useFullHeight(root: RefObject<HTMLElement | null>, full: boolean): number | null {
  const [h, setH] = useState<number | null>(null);
  useEffect(() => {
    if (!full) {
      setH(null);
      return;
    }
    const measure = () => {
      const stage = root.current?.closest("[data-gl-stage]") as HTMLElement | null;
      setH(Math.max(320, Math.floor(stage?.clientHeight ?? window.innerHeight)));
    };
    measure();
    const raf = requestAnimationFrame(measure);
    // the stage settles into full screen after this first frame (21 Nov 2026: Star Battle's start card stopped short of the
    // screen's bottom), so follow the stage itself as well as the window
    const stage = root.current?.closest("[data-gl-stage]");
    const ro = stage && typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    if (stage) ro?.observe(stage);
    // a phone turning: iOS sends its events before the new layout, so look again once it has settled
    const timers: number[] = [];
    const turned = () => {
      measure();
      for (const ms of [120, 350, 800]) timers.push(window.setTimeout(measure, ms));
    };
    window.addEventListener("resize", turned);
    window.addEventListener("orientationchange", turned);
    window.visualViewport?.addEventListener("resize", turned);
    return () => {
      cancelAnimationFrame(raf);
      ro?.disconnect();
      timers.forEach((t) => clearTimeout(t));
      window.removeEventListener("resize", turned);
      window.removeEventListener("orientationchange", turned);
      window.visualViewport?.removeEventListener("resize", turned);
    };
  }, [full, root]);
  return h;
}

/** The game's own full-screen button: asks the player frame, and on touch screens locks the screen upright where allowed. */
export function toggleFull(full: boolean, touch: boolean, orient: "portrait" | "landscape" = "portrait") {
  window.dispatchEvent(new Event(full ? "gl-want-exit" : "gl-want-full"));
  if (!full && touch) {
    const o = screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> };
    void o?.lock?.(orient).catch(() => {});
  }
}

/** A phone held upright (touch screen, portrait, narrow): the sideways-only games show their turn card. */
export function useUprightPhone(): boolean {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(pointer: coarse) and (orientation: portrait) and (max-width: 600px)");
    const set = () => setOn(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);
  return on;
}

/**
 * A callback ref that writes the box's own size as `--bw` / `--bh` (px). Boards size from these instead of `cqh`:
 * Chrome resolves `cqh` to 0 for a flex item whose height comes only from `flex: 1` on the page (the board collapsed).
 */
export function useBoxVars(): (el: HTMLElement | null) => void {
  const ro = useRef<ResizeObserver | null>(null);
  return useCallback((el: HTMLElement | null) => {
    ro.current?.disconnect();
    ro.current = null;
    if (!el) return;
    const set = () => {
      el.style.setProperty("--bw", `${el.clientWidth}px`);
      el.style.setProperty("--bh", `${el.clientHeight}px`);
    };
    set();
    ro.current = new ResizeObserver(set);
    ro.current.observe(el);
  }, []);
}
