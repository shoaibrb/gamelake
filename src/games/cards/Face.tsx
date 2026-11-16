"use client";

import { memo, type CSSProperties } from "react";
import { RANKS, isRed, rankOf, suitOf, type Card } from "./cards";
import { courtSvg } from "./courts";
import s from "./cards.module.css";
import { SUIT_PATHS } from "./suits";

/** A suit symbol with a soft gloss (fill follows the card's colour). */
function Suit({ suit, className, style }: { suit: number; className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden="true">
      <path d={SUIT_PATHS[suit]} fill="currentColor" />
      <path d="M28 30 Q34 20 44 17" stroke="#fff" strokeOpacity=".42" strokeWidth="6" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/** Where the pips sit on number cards, in % of the pip area (left, top). Lower-half pips are drawn upside down. */
const PIPS: Record<number, [number, number][]> = {
  2: [[50, 0], [50, 100]],
  3: [[50, 0], [50, 50], [50, 100]],
  4: [[0, 0], [100, 0], [0, 100], [100, 100]],
  5: [[0, 0], [100, 0], [50, 50], [0, 100], [100, 100]],
  6: [[0, 0], [100, 0], [0, 50], [100, 50], [0, 100], [100, 100]],
  7: [[0, 0], [100, 0], [50, 25], [0, 50], [100, 50], [0, 100], [100, 100]],
  8: [[0, 0], [100, 0], [50, 25], [0, 50], [100, 50], [50, 75], [0, 100], [100, 100]],
  9: [[0, 0], [100, 0], [0, 33.3], [100, 33.3], [50, 50], [0, 66.7], [100, 66.7], [0, 100], [100, 100]],
  10: [[0, 0], [100, 0], [50, 16.7], [0, 33.3], [100, 33.3], [0, 66.7], [100, 66.7], [50, 83.3], [0, 100], [100, 100]],
};

/**
 * A face-up card in the lake look: the rank over its suit in the top-left corner (and upside down in the
 * bottom-right), a suit in the top-right corner so a card overlapped from below still shows its suit, and in the
 * middle real pip layouts, a big Ace or a double-ended court portrait. `compact` (narrow phone cards) swaps the
 * pip layout for one big suit, which reads better at that size, and drops the upside-down index it would cover.
 */
export const Face = memo(function Face({ c, compact, ranks }: { c: Card; compact?: boolean; /** Rank letters in the player's language (Dutch B V H for J Q K). */ ranks?: readonly string[] }) {
  const r = rankOf(c);
  const suit = suitOf(c);
  const label = (ranks ?? RANKS)[r - 1];
  const ten = label.length > 1;
  return (
    <>
      <span className={s.ci}>
        <b className={ten ? s.ciTen : undefined}>{label}</b>
        <Suit suit={suit} className={s.ciSuit} />
      </span>
      <Suit suit={suit} className={s.cornerSuit} />
      {!compact && (
        <span className={`${s.ci} ${s.ciFlip}`}>
          <b className={ten ? s.ciTen : undefined}>{label}</b>
          <Suit suit={suit} className={s.ciSuit} />
        </span>
      )}
      {r === 1 ? (
        <span className={s.ace}>
          <Suit suit={suit} className={s.aceSuit} />
        </span>
      ) : r > 10 ? (
        <span className={s.portrait} dangerouslySetInnerHTML={courtSvg(r, isRed(c))} />
      ) : compact ? (
        <Suit suit={suit} className={s.bigPip} />
      ) : (
        <span className={s.pips}>
          {PIPS[r].map(([x, y], i) => (
            <Suit key={i} suit={suit} className={`${s.pipOne} ${y > 55 ? s.pipDown : ""}`} style={{ left: `${x}%`, top: `${y}%` }} />
          ))}
        </span>
      )}
    </>
  );
});
