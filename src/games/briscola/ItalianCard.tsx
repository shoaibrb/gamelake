import type { CSSProperties } from "react";
import { rankOf, suitOf, type Card } from "./engine";
import s from "./briscola.module.css";
import { BACK_URL, faceUrl, SUIT_INK } from "../shared/napoletane/deck";

/** One suit mark, drawn around (0,0) in a box about 100 wide. */
export function Mark({ suit }: { suit: number }) {
  if (suit === 0)
    return (
      <>
        <circle r="44" fill="#B87A0C" />
        <circle r="41" fill="#F5C842" />
        <circle r="30" fill="none" stroke="#B87A0C" strokeWidth="3" />
        <path d="M0 -22 L6 -7 L22 -7 L9 3 L14 19 L0 9 L-14 19 L-9 3 L-22 -7 L-6 -7Z" fill="#E9A81C" stroke="#B87A0C" strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="-16" cy="-24" r="6" fill="#fff" opacity=".5" />
      </>
    );
  if (suit === 1)
    return (
      <>
        <path d="M-38 -36 H38 C38 6 16 20 6 22 V38 H24 V50 H-24 V38 H-6 V22 C-16 20 -38 6 -38 -36Z" fill="#E7B53A" stroke="#8A5A0A" strokeWidth="3" strokeLinejoin="round" />
        <path d="M-38 -36 H38 V-26 H-38Z" fill="#C8392B" />
        <path d="M-26 -18 C-26 0 -14 10 -4 14" stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" opacity=".55" />
      </>
    );
  if (suit === 2)
    return (
      <g transform="rotate(35)">
        <path d="M0 -58 L9 -44 V22 H-9 V-44Z" fill="#CFE0F2" stroke="#4A6C8F" strokeWidth="3" strokeLinejoin="round" />
        <path d="M0 -52 V18" stroke="#fff" strokeWidth="3" opacity=".7" />
        <rect x="-26" y="22" width="52" height="9" rx="4.5" fill="#E9A81C" stroke="#8A5A0A" strokeWidth="2.5" />
        <rect x="-5" y="31" width="10" height="22" rx="4" fill="#8A3B1C" />
        <circle cy="58" r="7" fill="#E9A81C" stroke="#8A5A0A" strokeWidth="2.5" />
      </g>
    );
  return (
    <g transform="rotate(-35)">
      <path d="M-9 -56 Q0 -64 9 -56 L14 30 Q0 40 -14 30Z" fill="#8A5A2B" stroke="#4E3016" strokeWidth="3" strokeLinejoin="round" />
      <path d="M-9 -30 L-20 -38 M9 -10 L22 -18 M-9 8 L-22 2" stroke="#3F8F3A" strokeWidth="7" strokeLinecap="round" />
      <circle cx="-4" cy="-8" r="4" fill="#B98A52" />
      <circle cx="3" cy="14" r="3.5" fill="#B98A52" />
    </g>
  );
}

const numeral = (r: number) => String(r);

/** The drawing on a face-up card, in a box 100 wide and 170 tall (also used by the guide diagrams): the
 *  Neapolitan picture and a small index in the top corner so the value reads at a glance. `label` replaces the
 *  index (Truco shows 10, 11, 12 on the figures). */
export function CardArt({ c, label }: { c: Card; label?: string }) {
  const su = suitOf(c);
  const r = rankOf(c);
  const txt = label ?? numeral(r);
  const w = txt.length > 1 ? 25 : 18;
  return (
    <>
      <image href={faceUrl(su, r)} x="0" y="0" width="100" height="170" preserveAspectRatio="none" />
      <rect x="2.5" y="2.5" width={w} height="20" rx="5" fill="#fbf6e6" stroke={SUIT_INK[su]} strokeWidth="1.4" />
      <text x={2.5 + w / 2} y="17.6" fontSize="15" fontWeight="800" fontFamily="var(--font-display), sans-serif" fill={SUIT_INK[su]} textAnchor="middle">{txt}</text>
    </>
  );
}

/** A face-up Italian card. `cw` is its width in px; the height is 1.7 times that. */
export function ItalianCard({ c, cw, hint }: { c: Card; cw: number; hint?: boolean }) {
  return (
    <span className={s.face} style={{ "--cw": `${cw}px` } as CSSProperties} data-hint={hint || undefined}>
      <svg viewBox="0 0 100 170" aria-hidden="true">
        <CardArt c={c} />
      </svg>
    </span>
  );
}

export function ItalianBack({ cw, sponsor }: { cw: number; sponsor?: string | null }) {
  return (
    <span className={s.back} style={{ "--cw": `${cw}px`, backgroundImage: `url(${sponsor || BACK_URL})`, backgroundSize: "cover" } as CSSProperties} />
  );
}

/** A small suit mark for labels. */
export function SuitIcon({ suit, size }: { suit: number; size: number }) {
  return (
    <svg viewBox="-60 -66 120 132" width={size} height={size} aria-hidden="true" style={{ verticalAlign: "middle" }}>
      <Mark suit={suit} />
    </svg>
  );
}
