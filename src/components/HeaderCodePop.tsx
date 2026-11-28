"use client";

import { useEffect, useRef } from "react";
import type { Locale } from "@/lib/i18n";
import { useSwipeDown } from "@/lib/useSwipeDown";
import { JoinWithCode } from "./JoinWithCode";
import s from "./headerCode.module.css";

/** The header's join ticket (HeaderCode), loaded on the first press. */
export default function HeaderCodePop({ locale, label, close }: { locale: Locale; label: string; close: () => void }) {
  const card = useRef<HTMLDivElement>(null);
  useSwipeDown(card, close, true);
  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", key);
    requestAnimationFrame(() => card.current?.querySelector("input")?.focus());
    return () => window.removeEventListener("keydown", key);
  }, [close]);
  return (
    <>
      <div className={s.scrim} onClick={close} aria-hidden="true" />
      <div ref={card} className={s.card} role="dialog" aria-label={label}>
        <JoinWithCode locale={locale} stacked />
      </div>
    </>
  );
}
