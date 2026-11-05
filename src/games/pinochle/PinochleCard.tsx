"use client";

import { memo, type CSSProperties } from "react";
import { RANKS, isRed, rankOf, suitOf, type Card } from "../cards/cards";
import { SUIT_PATHS } from "../cards/suits";
import { Face } from "../cards/Face";
import s from "./pinochle.module.css";

/**
 * A playing card for Pinochle. Lake look: the shared card face (rank above suit in the corner, which also
 * suits held cards overlapping sideways).
 */
export function SuitIcon({ suit, className }: { suit: number; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path d={SUIT_PATHS[suit]} fill="currentColor" />
    </svg>
  );
}

export const CardFace = memo(function CardFace({ c, compact }: { c: Card; compact?: boolean }) {
  return <Face c={c} compact={compact} />;
});

/** A whole card: face up (with colour) or a back. */
export function CardView({
  c,
  up = true,
  className,
  style,
}: {
  c: Card;
  up?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span className={`${s.card} ${up ? (isRed(c) ? s.red : s.black) : s.back} ${className ?? ""}`} style={style}>
      {up ? <CardFace c={c} /> : <span className={s.backArt} />}
    </span>
  );
}

/** Card text for messages, e.g. "Q♠" (the variation selector keeps iPhones from drawing an emoji). */
export const cardText = (c: Card) => `${RANKS[rankOf(c) - 1]}${["♠", "♥", "♦", "♣"][suitOf(c)]}︎`;

/** A small card for the meld display: the rank over its suit. */
export function MiniCard({ c }: { c: Card }) {
  return (
    <span className={`${s.mini} ${isRed(c) ? s.miniRed : s.miniBlack}`}>
      <b>{RANKS[rankOf(c) - 1]}</b>
      <SuitIcon suit={suitOf(c)} />
    </span>
  );
}
