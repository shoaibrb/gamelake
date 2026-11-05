"use client";

import { memo, type CSSProperties } from "react";
import { RANKS, isRed, rankOf, suitOf, type Card } from "../cards/cards";
import { classicFaceSvg } from "../cards/classicFace";
import { SUIT_PATHS } from "../cards/suits";
import { Face } from "../cards/Face";
import s from "./pinochle.module.css";

/**
 * A playing card for Pinochle. Lake look: the shared card face (rank above suit in the corner, which also
 * suits held cards overlapping sideways). Classic look: the shared classic face with its top index
 * swapped for a left-edge one.
 */
export function SuitIcon({ suit, className }: { suit: number; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path d={SUIT_PATHS[suit]} fill="currentColor" />
    </svg>
  );
}

const FONT = "Georgia,'Times New Roman',Times,serif";
const cache = new Map<number, { __html: string }>();
/** The classic face with a rank-over-suit index on the left edge. */
export function classicHandSvg(c: Card) {
  let html = cache.get(c);
  if (html) return html;
  const rank = RANKS[rankOf(c) - 1];
  const suit = suitOf(c);
  const raw = classicFaceSvg(c);
  // drop the shared face's top index (rank top-left, suit top-right)
  const stripped = raw.replace(/<text x="6" y="31"[^>]*>[^<]*<\/text><path transform="translate\(75\.5 9\.5\) scale\(0\.19\)" d="[^"]*"\/>/, "");
  const ten = rank === "10";
  const k = 15 / 100;
  const idx =
    `<text x="13" y="24" font-size="23" text-anchor="middle" font-family="${FONT}" font-weight="700"${ten ? ' textLength="22" lengthAdjust="spacingAndGlyphs"' : ""}>${rank}</text>` +
    `<path transform="translate(5.5 28) scale(${k})" d="${SUIT_PATHS[suit]}"/>`;
  html = { __html: stripped.replace(/<g fill="[^"]*" color="[^"]*" font-family="[^"]*" font-weight="700">/, (g) => g + idx) };
  cache.set(c, html);
  return html;
}

export const CardFace = memo(function CardFace({ c, classic, compact }: { c: Card; classic: boolean; compact?: boolean }) {
  if (classic) return <span className={s.cface} dangerouslySetInnerHTML={classicHandSvg(c)} />;
  return <Face c={c} compact={compact} />;
});

/** A whole card: face up (with colour) or a back. */
export function CardView({
  c,
  up = true,
  classic,
  className,
  style,
}: {
  c: Card;
  up?: boolean;
  classic: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span className={`${s.card} ${up ? (isRed(c) ? s.red : s.black) : s.back} ${className ?? ""}`} style={style}>
      {up ? <CardFace c={c} classic={classic} /> : <span className={s.backArt} />}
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
