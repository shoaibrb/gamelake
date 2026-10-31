"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { chrome } from "./gameStrings";
import s from "./shell.module.css";

/**
 * "See the board": the end card can be put aside to look at the finished puzzle or the last move,
 * and brought back. `key` is anything that changes when a new end card appears (the card itself, a
 * round number); peeking resets then, so a new result always shows first.
 */
export function useEndPeek(key: unknown) {
  const [peeking, setPeeking] = useState(false);
  useEffect(() => setPeeking(false), [key]);
  return [peeking, setPeeking] as const;
}

/** The quiet link under an end card's buttons. */
export function SeeBoardButton({ locale, onClick }: { locale: Locale; onClick: () => void }) {
  return (
    <button type="button" className={s.seeBoard} onClick={onClick}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
      {chrome(locale).seeBoard}
    </button>
  );
}

/**
 * While peeking: a small bar to bring the results back (and play on). By default it sits in the page
 * flow right under the board, so it covers nothing; `floating` pins it to the top of the board instead,
 * for games that can only draw it inside their board area.
 */
export function PeekBar({
  locale,
  onBack,
  primary,
  floating,
}: {
  locale: Locale;
  onBack: () => void;
  primary?: { label: string; onClick: () => void };
  floating?: boolean;
}) {
  return (
    <div className={`${s.peekBar} ${floating ? s.peekFloat : ""}`} role="group">
      <button type="button" className={s.peekBack} onClick={onBack} autoFocus>
        {chrome(locale).backToResults}
      </button>
      {primary && (
        <button type="button" className={s.peekPlay} onClick={primary.onClick}>
          {primary.label}
        </button>
      )}
    </div>
  );
}
