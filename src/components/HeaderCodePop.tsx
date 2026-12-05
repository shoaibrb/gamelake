"use client";

import { useCallback, useEffect, useRef, type RefObject } from "react";
import { createPortal } from "react-dom";
import type { Locale } from "@/lib/i18n";
import { useSwipeDown } from "@/lib/useSwipeDown";
import { DoorCode } from "./DoorCode";
import s from "./headerCode.module.css";

/** The header's join ticket (HeaderCode), loaded on the first press. */
export default function HeaderCodePop({ locale, label, close, anchor }: { locale: Locale; label: string; close: () => void; anchor: RefObject<HTMLDivElement | null> }) {
  const card = useRef<HTMLDivElement>(null);
  const wasTyping = useRef(false);
  // Phones (4 Dec 2026, players couldn't see what they typed, and hiding the keyboard closed the box): a tap on the dim or
  // a swipe down while the keyboard is up only puts the keyboard away; the next one closes the box.
  const typing = useCallback(() => {
    const a = document.activeElement;
    return !!(a && card.current?.contains(a) && a.tagName === "INPUT");
  }, []);
  const soft = useCallback(() => {
    if (typing()) (document.activeElement as HTMLElement).blur();
    else close();
  }, [close, typing]);
  useSwipeDown(card, soft, true, false, typing);
  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", key);
    requestAnimationFrame(() => card.current?.querySelector("input")?.focus());
    // The bottom sheet sits on the keyboard, not behind it: phones shrink only the visual viewport when it opens.
    const vv = window.visualViewport;
    const lift = () => {
      const el = card.current;
      if (!el || !vv) return;
      const kb = Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop));
      el.style.setProperty("--kb", `${kb}px`);
      if (kb > 0) el.dataset.kb = "";
      else delete el.dataset.kb;
    };
    // Rendered under <body> (5 Dec 2026: inside the header capsule, whose backdrop-filter made "fixed" mean "fixed to the
    // capsule", the phone sheet sat cut off behind the header): on computers it is placed under the button by hand.
    const place = () => {
      const el = card.current;
      const r = anchor.current?.getBoundingClientRect();
      if (!el || !r) return;
      el.style.setProperty("--top", `${Math.round(r.bottom + 10)}px`);
      el.style.setProperty("--right", `${Math.max(8, Math.round(window.innerWidth - r.right))}px`);
    };
    const both = () => {
      lift();
      place();
    };
    both();
    vv?.addEventListener("resize", both);
    vv?.addEventListener("scroll", both);
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, { passive: true });
    return () => {
      window.removeEventListener("keydown", key);
      vv?.removeEventListener("resize", both);
      vv?.removeEventListener("scroll", both);
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place);
    };
  }, [close, anchor]);
  return createPortal(
    <>
      <div
        className={s.scrim}
        // a tap takes focus away before its click: decide on press whether the keyboard was up
        onPointerDown={(e) => {
          if (typing()) {
            e.preventDefault();
            wasTyping.current = true;
          }
        }}
        onClick={() => {
          if (wasTyping.current) {
            wasTyping.current = false;
            (document.activeElement as HTMLElement | null)?.blur();
          } else close();
        }}
        aria-hidden="true"
      />
      <div ref={card} className={s.card} role="dialog" aria-label={label}>
        <DoorCode locale={locale} />
      </div>
    </>,
    document.body,
  );
}
