"use client";

import { useEffect, useState, type CSSProperties } from "react";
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
 * The end card's own colours, read off it just before it is put aside, so the bar that brings it back matches
 * the game's look (a themed card's paper, ink, main button and font) instead of the site's navy and lime.
 */
export function lookOf(card: Element | null | undefined): CSSProperties | undefined {
  if (!(card instanceof HTMLElement)) return undefined;
  const fill = (el: HTMLElement) => {
    const cs = getComputedStyle(el);
    const c = cs.backgroundColor;
    if (c && !/^rgba\([^)]*,\s*0\)$|^transparent$/.test(c)) return c;
    return cs.backgroundImage.match(/rgba?\([^)]*\)|#[0-9a-f]{3,8}\b/i)?.[0] ?? "";
  };
  const cs = getComputedStyle(card);
  // the main button is the biggest filled one on the card
  let main: HTMLElement | null = null;
  let area = 0;
  for (const b of card.querySelectorAll<HTMLElement>("button")) {
    if (!fill(b)) continue;
    const r = b.getBoundingClientRect();
    if (r.width * r.height > area) {
      area = r.width * r.height;
      main = b;
    }
  }
  const v: Record<string, string> = { "--peek-ink": cs.color, "--peek-back": `color-mix(in srgb, ${cs.color} 12%, transparent)` };
  const bg = fill(card);
  if (bg) v["--peek-bg"] = bg;
  if (main) {
    const ms = getComputedStyle(main);
    v["--peek-accent"] = fill(main);
    v["--peek-on"] = ms.color;
    v["--peek-font"] = ms.fontFamily;
  }
  return v as CSSProperties;
}

/**
 * While peeking: a small bar to bring the results back (and play on). By default it sits in the page
 * flow right under the board, so it covers nothing; `floating` pins it to the top of the board instead,
 * for games that can only draw it inside their board area, and `bottom` to the board's bottom edge.
 * `look` (from `lookOf`) dresses it in the end card's colours.
 */
export function PeekBar({
  locale,
  onBack,
  primary,
  floating,
  bottom,
  look,
}: {
  locale: Locale;
  onBack: () => void;
  primary?: { label: string; onClick: () => void };
  floating?: boolean;
  bottom?: boolean;
  look?: CSSProperties;
}) {
  return (
    <div className={`${s.peekBar} ${floating ? s.peekFloat : ""} ${bottom ? s.peekBottom : ""}`} role="group" style={look} data-end-peek>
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
