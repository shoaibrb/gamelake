"use client";

import { useLayoutEffect, useRef, useState } from "react";
import ms from "../minesweeper/minesweeper.module.css";
import s from "./shell.module.css";

/**
 * Hops' line. It always takes the height of two lines, so a longer message never makes the row grow and
 * push the board down. A message longer than two lines is cut there with a small "more" tap that opens the
 * whole text in a card floating over the board (it takes no room in the layout).
 */
export function HopsBubble({ text, more }: { text: string; more: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [cut, setCut] = useState(false);
  const [open, setOpen] = useState(false);

  useLayoutEffect(() => {
    setOpen(false);
    const el = ref.current;
    if (!el) return;
    const check = () => setCut(el.scrollHeight > el.clientHeight + 1);
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, [text]);

  return (
    <div className={`${ms.bubbleCol} ${s.bubbleCol}`}>
      <p className={`${ms.bubble} ${s.bubbleBox}`} aria-live="polite">
        <span ref={ref} className={s.bubbleText}>
          {text}
        </span>
      </p>
      {cut && !open && (
        <button type="button" className={s.bubbleMore} aria-expanded="false" onClick={() => setOpen(true)}>
          {more} …
        </button>
      )}
      {open && (
        <button type="button" className={s.bubbleFull} aria-expanded="true" onClick={() => setOpen(false)}>
          {text}
        </button>
      )}
    </div>
  );
}
