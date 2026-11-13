"use client";

import { useEffect, useRef, type RefObject } from "react";

/**
 * Bottom sheets close with a swipe down: a finger dragged down on the sheet (from its top, or anywhere once the
 * sheet's own content is scrolled to the top) moves it with the finger; let go past 90 px, or with a quick flick,
 * and `onClose` runs. Touch only: a mouse has the × and a tap outside. A tap still taps.
 */
export function useSwipeDown(ref: RefObject<HTMLElement | null>, onClose: () => void, on = true) {
  const close = useRef(onClose);
  close.current = onClose;
  useEffect(() => {
    const el = ref.current;
    if (!el || !on) return;
    let startY = 0;
    let startT = 0;
    let dy = 0;
    let tracking = false;
    let dragging = false;
    const scrolledDown = (t: EventTarget | null) => {
      for (let n = t as HTMLElement | null; n && n !== el.parentElement; n = n.parentElement) {
        if (n.scrollTop > 0 && n.scrollHeight > n.clientHeight + 1) return true;
      }
      return false;
    };
    const start = (e: TouchEvent) => {
      if (e.touches.length !== 1 || scrolledDown(e.target)) return;
      tracking = true;
      dragging = false;
      startY = e.touches[0].clientY;
      startT = performance.now();
      dy = 0;
    };
    const move = (e: TouchEvent) => {
      if (!tracking) return;
      dy = e.touches[0].clientY - startY;
      if (!dragging) {
        if (dy < -6) {
          tracking = false; // scrolling up the sheet's content: not a close
          return;
        }
        if (dy > 10) {
          dragging = true;
          el.style.transition = "none";
        }
      }
      if (dragging) {
        el.style.transform = `translateY(${Math.max(0, dy - 10)}px)`;
        if (e.cancelable) e.preventDefault();
      }
    };
    const end = () => {
      if (!tracking) return;
      tracking = false;
      if (!dragging) return;
      const fast = dy / Math.max(1, performance.now() - startT) > 0.6;
      el.style.transition = "transform 0.2s ease";
      if (dy > 90 || (fast && dy > 30)) {
        el.style.transform = "translateY(110%)";
        window.setTimeout(() => {
          el.style.transform = "";
          el.style.transition = "";
          close.current();
        }, 190);
      } else {
        el.style.transform = "";
        window.setTimeout(() => (el.style.transition = ""), 220);
      }
    };
    el.addEventListener("touchstart", start, { passive: true });
    el.addEventListener("touchmove", move, { passive: false });
    el.addEventListener("touchend", end);
    el.addEventListener("touchcancel", end);
    return () => {
      el.removeEventListener("touchstart", start);
      el.removeEventListener("touchmove", move);
      el.removeEventListener("touchend", end);
      el.removeEventListener("touchcancel", end);
    };
  }, [ref, on]);
}
