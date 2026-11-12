"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Phones: while a game's answer box has focus, its card becomes a full-width view over exactly the part of the screen
 * the on-screen keyboard leaves (Flag Quiz, Map Quiz). Returns that area ({ top, h }) or null.
 *
 * - The keyboard's size is read from visualViewport and window size, and polled for a moment after focus, because some
 *   Android browsers (and full screen) report it late. Same idea whether the page shrinks for the keyboard (Android,
 *   the app) or only the visible area does (iPhone).
 * - Android's keyboard can carry a strip of autofill shortcuts (passwords, cards, addresses) that the browser does
 *   not count as keyboard (Redmi, Samsung and others): the view keeps ANDROID_STRIP px clear above it, or the
 *   answer box ends up under that strip.
 * - When the keyboard goes away (back button, swipe) the box loses focus, so the view closes with it.
 * - `cls` goes on <html> while the view is open; the game hides everything else with it (nothing may paint on top).
 * - A transformed parent (full screen scales the game to fit) would pin a "fixed" view to itself, so those transforms
 *   are lifted while typing. Only the properties we change are put back afterwards (never a stale copy of the whole
 *   style, which would undo the shell's newer full-screen fit), and the shell is asked to lay out again.
 */
/** Room kept free above an Android keyboard for its autofill strip, which visualViewport doesn't report. */
const ANDROID_STRIP = 56;

export function useTypingView(
  focus: boolean,
  phone: boolean,
  input: RefObject<HTMLInputElement | null>,
  card: RefObject<HTMLElement | null>,
  cls: string,
) {
  const [vv, setVv] = useState<{ top: number; h: number } | null>(null);

  useEffect(() => {
    if (!focus || !phone) {
      setVv(null);
      return;
    }
    const v = window.visualViewport;
    const fullH = Math.max(v?.height ?? 0, window.innerHeight, document.documentElement.clientHeight);
    const android = /Android/i.test(navigator.userAgent);
    let up = false;
    let last = "";
    const fit = () => {
      const seen = Math.round(Math.min(v?.height ?? window.innerHeight, window.innerHeight));
      // Android with the keyboard up: keep its autofill strip's height clear too
      const h = android && seen < fullH * 0.85 ? seen - ANDROID_STRIP : seen;
      const top = Math.round(v?.offsetTop ?? 0);
      const key = `${top}/${h}`;
      if (key !== last) {
        last = key;
        setVv({ top, h });
      }
      if (seen < fullH * 0.85) up = true;
      else if (up && seen > fullH * 0.93) input.current?.blur();
    };
    fit();
    // some browsers tell us about the keyboard late: keep looking for a moment after focus
    let raf = 0;
    const until = performance.now() + 1500;
    const poll = () => {
      fit();
      if (performance.now() < until) raf = requestAnimationFrame(poll);
    };
    raf = requestAnimationFrame(poll);
    // and now and then while typing (a keyboard that changes height without telling anyone)
    const slow = setInterval(fit, 400);
    v?.addEventListener("resize", fit);
    v?.addEventListener("scroll", fit);
    window.addEventListener("resize", fit);
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(slow);
      v?.removeEventListener("resize", fit);
      v?.removeEventListener("scroll", fit);
      window.removeEventListener("resize", fit);
    };
  }, [focus, phone, input]);

  const open = focus && phone && !!vv;
  useEffect(() => {
    if (!open) return;
    document.documentElement.classList.add(cls);
    const props = ["transform", "filter", "perspective", "contain", "will-change", "backdrop-filter"] as const;
    const lifted: [HTMLElement, Record<string, [string, string]>][] = [];
    for (let el = card.current?.parentElement ?? null; el && el !== document.body; el = el.parentElement) {
      const cs = getComputedStyle(el);
      const needs =
        cs.transform !== "none" ||
        cs.filter !== "none" ||
        cs.perspective !== "none" ||
        /paint|layout|strict|content/.test(cs.contain) ||
        cs.willChange.includes("transform") ||
        (cs.getPropertyValue("backdrop-filter") || "none") !== "none";
      if (!needs) continue;
      const saved: Record<string, [string, string]> = {};
      for (const p of props) {
        saved[p] = [el.style.getPropertyValue(p), el.style.getPropertyPriority(p)];
        el.style.setProperty(p, p === "will-change" ? "auto" : "none", "important");
      }
      lifted.push([el, saved]);
    }
    return () => {
      document.documentElement.classList.remove(cls);
      for (const [el, saved] of lifted)
        for (const [p, [val, prio]] of Object.entries(saved)) {
          if (val) el.style.setProperty(p, val, prio);
          else el.style.removeProperty(p);
        }
      // let the shell fit the game to the screen again now that the keyboard is gone
      requestAnimationFrame(() => {
        window.dispatchEvent(new Event("gl-relayout"));
        window.dispatchEvent(new Event("resize"));
      });
    };
  }, [open, cls, card]);

  return open ? vv : null;
}
