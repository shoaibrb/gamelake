"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useSwipeDown } from "@/lib/useSwipeDown";
import m from "./me.module.css";

/** A bottom sheet on phones, a centred card on wide screens. Closes with ×, Escape, a tap outside or a swipe down. */
export function Sheet({
  open,
  onClose,
  title,
  closeLabel,
  children,
  hideTitle,
  aside,
  footer,
  look,
  wide,
  small,
  size,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  closeLabel: string;
  children: ReactNode;
  /** The title is still read out but the sheet draws its own heading. */
  hideTitle?: boolean;
  /** A short muted note beside the title (Rewards: "40 of 55"). */
  aside?: ReactNode;
  /** Stays under the scrolling body (Rewards: the Wear button). */
  footer?: ReactNode;
  /** Me's sheets wear the Abyss + Limint look (approved 3 Dec 2026); every other sheet stays as it is. */
  look?: "abyss";
  /** A wider card on a computer (Settings: menu beside the section). */
  wide?: boolean;
  /** medium: a roomier card for tables (the leaderboard's rules); locker: Rewards, a big three-part window on a computer. */
  size?: "medium" | "locker";
  /** A narrow card on a computer (Add friend). */
  small?: boolean;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  useSwipeDown(box, onClose, open);
  // The latest onClose without re-running the effect: callers pass a new arrow every render, and a re-run
  // focused the sheet again (pages that re-render every second closed selects and threw focus out of inputs).
  const close = useRef(onClose);
  close.current = onClose;
  useEffect(() => {
    if (!open) return;
    const back = document.activeElement as HTMLElement | null;
    const key = (e: KeyboardEvent) => e.key === "Escape" && close.current();
    document.addEventListener("keydown", key);
    const html = document.documentElement;
    const was = html.style.overflow;
    html.style.overflow = "hidden";
    box.current?.focus();
    return () => {
      document.removeEventListener("keydown", key);
      html.style.overflow = was;
      back?.focus?.();
    };
  }, [open]);
  if (!mounted || !open) return null;
  return createPortal(
    <div className={`${m.scrim} ${look ? m.scrimAbyss : ""}`} onClick={onClose}>
      <div ref={box} className={`${m.sheet} ${look ? m.sheetAbyss : ""} ${wide ? m.sheetWide : ""} ${small ? m.sheetSmall : ""} ${size === "medium" ? m.sheetMedium : size === "locker" ? m.sheetLocker : ""}`} role="dialog" aria-modal="true" aria-label={title} tabIndex={-1} onClick={(e) => e.stopPropagation()}>
        <div className={m.handle} aria-hidden="true">
          <span />
        </div>
        <div className={m.sheetHead}>
          {hideTitle ? (
            <span />
          ) : (
            <h2 className={m.sheetTitle}>
              {title}
              {aside && <span className={m.sheetAside}>{aside}</span>}
            </h2>
          )}
          <button type="button" className={m.close} onClick={onClose} aria-label={closeLabel}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <div className={m.sheetBody}>{children}</div>
        {footer && <div className={m.sheetFoot}>{footer}</div>}
      </div>
    </div>,
    document.body,
  );
}
