import { numOf, suitOf, type Card } from "./engine";
import s from "./truco.module.css";
import { faceUrl, SUIT_INK } from "../shared/napoletane/deck";

/** Truco's suits (swords, clubs, coins, cups) on the Neapolitan deck's (coins, cups, swords, batons). */
const NAP_SUIT = [2, 3, 0, 1];
const napRank = (n: number) => (n <= 7 ? n : n - 2);

/** A Spanish card: the Neapolitan picture (the same four suits) with the Spanish number in the corner. */
export function TrucoCard({ c, label, small }: { c: Card; label?: string; small?: boolean }) {
  const n = numOf(c);
  const su = suitOf(c);
  const ns = NAP_SUIT[su];
  return (
    <span className={`${s.face} ${small ? s.small : ""}`} data-suit={su} aria-label={label} role={label ? "img" : undefined}>
      <svg viewBox="0 0 100 170" aria-hidden="true">
        <image href={faceUrl(ns, napRank(n))} x="0" y="0" width="100" height="170" preserveAspectRatio="none" />
        <rect x="2.5" y="2.5" width={n >= 10 ? 25 : 18} height="20" rx="5" fill="#fbf6e6" stroke={SUIT_INK[ns]} strokeWidth="1.4" />
        <text x={2.5 + (n >= 10 ? 12.5 : 9)} y="17.6" fontSize="15" fontWeight="800" fontFamily="var(--font-display), sans-serif" fill={SUIT_INK[ns]} textAnchor="middle">{n}</text>
      </svg>
    </span>
  );
}

export function TrucoBack({ small }: { small?: boolean }) {
  return <span className={`${s.back} ${small ? s.small : ""}`} aria-hidden="true" />;
}
