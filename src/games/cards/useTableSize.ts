"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

/**
 * Width of the card table and the screen height it may use. On phones the
 * browser bar grows and shrinks while you play, which changes the window
 * height; reacting to that would re-size the table on every touch, so height
 * changes only count when the width changes too, or when they're large
 * (rotating the phone, resizing a desktop window).
 */
export function useTableSize(ref: RefObject<HTMLElement | null>, ready: boolean) {
  const [size, setSize] = useState({ w: 0, avail: 600 });
  const last = useRef({ w: 0, avail: 0 });
  useEffect(() => {
    const stage = ref.current;
    if (!stage) return;
    // in the card-room frame the table sits inside a wooden rail, narrower than the stage: measure the felt's own box
    const el = stage.querySelector<HTMLElement>("[data-room-table]") ?? stage;
    const measure = () => {
      // content width: the padding isn't room for the table
      const cs = getComputedStyle(el);
      const w = Math.floor(el.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0));
      const h = window.innerHeight;
      const prev = last.current;
      if (w === prev.w && Math.abs(h - prev.avail) < 150) return;
      last.current = { w, avail: h };
      setSize({ w, avail: h });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    // entering or leaving full screen: always measure again
    const force = () => {
      last.current = { w: 0, avail: 0 };
      measure();
    };
    window.addEventListener("gl-relayout", force);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("gl-relayout", force);
    };
  }, [ref, ready]);
  return size;
}
