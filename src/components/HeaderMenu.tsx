"use client";

import { useEffect, useRef, type ReactNode } from "react";
import s from "./site.module.css";

/**
 * A header pop-up menu (Games, Language). Built on <details>, so it works and its links
 * are crawlable before any script runs; the script only closes it on an outside tap,
 * Escape, or when one of its links is chosen.
 */
export function HeaderMenu({
  summary,
  label,
  align = "left",
  className,
  children,
}: {
  summary: ReactNode;
  /** Accessible name of the button when `summary` is only an icon/code. */
  label?: string;
  align?: "left" | "right";
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const close = () => {
      if (ref.current) ref.current.open = false;
    };
    const onDown = (e: PointerEvent) => {
      const d = ref.current;
      if (d?.open && !d.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      const d = ref.current;
      if (e.key !== "Escape" || !d?.open) return;
      close();
      d.querySelector("summary")?.focus();
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    window.addEventListener("hashchange", close);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("hashchange", close);
    };
  }, []);
  return (
    <details ref={ref} className={`${s.menu} ${className ?? ""}`}>
      <summary className={s.menuBtn} aria-label={label}>
        {summary}
        <svg className={s.menuCaret} width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
          <path d="M2.5 4.5 L6 8 L9.5 4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </summary>
      <div
        className={`${s.menuPop} ${align === "right" ? s.menuRight : ""}`}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a") && ref.current) ref.current.open = false;
        }}
      >
        {children}
      </div>
    </details>
  );
}
