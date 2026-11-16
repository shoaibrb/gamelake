"use client";

import { createContext, memo, useContext, type CSSProperties } from "react";
import { RANKS, isRed, rankOf, suitOf, type Card } from "../cards/cards";
import { SUIT_PATHS } from "../cards/suits";
import { Face } from "../cards/Face";
import s from "./klaverjassen.module.css";

/** Rank letters as Dutch players know them: Boer, Vrouw, Heer (B V H) for J Q K. */
export const NL_RANKS = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "B", "V", "H"] as const;
/** The rank letters the cards on this page use. */
export const RankCtx = createContext<readonly string[]>(RANKS);

export function SuitIcon({ suit, className }: { suit: number; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path d={SUIT_PATHS[suit]} fill="currentColor" />
    </svg>
  );
}

export const CardFace = memo(function CardFace({ c, compact }: { c: Card; compact?: boolean }) {
  return <Face c={c} compact={compact} ranks={useContext(RankCtx)} />;
});

/** A whole card: face up (with colour) or a back. */
export function CardView({ c, up = true, className, style }: { c: Card; up?: boolean; className?: string; style?: CSSProperties }) {
  return (
    <span className={`${s.card} ${up ? (isRed(c) ? s.red : s.black) : s.back} ${className ?? ""}`} style={style}>
      {up ? <CardFace c={c} /> : <span className={s.backArt} />}
    </span>
  );
}

/** Card text for messages, e.g. "Q♠" or "V♠" (the variation selector keeps iPhones from drawing an emoji). */
export const cardText = (c: Card, ranks: readonly string[] = RANKS) => `${ranks[rankOf(c) - 1]}${["♠", "♥", "♦", "♣"][suitOf(c)]}︎`;
