import type { CSSProperties } from "react";
import { rankOf, suitOf, type Card } from "./engine";
import s from "./briscola.module.css";

const COL = ["#B87A0C", "#C8392B", "#2B6CB0", "#3F8F3A"];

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

const PIPS: Record<number, [number, number][]> = {
  2: [[50, 38], [50, 102]],
  3: [[50, 30], [50, 70], [50, 110]],
  4: [[30, 40], [70, 40], [30, 100], [70, 100]],
  5: [[30, 40], [70, 40], [50, 70], [30, 100], [70, 100]],
  6: [[30, 34], [70, 34], [30, 70], [70, 70], [30, 106], [70, 106]],
  7: [[30, 34], [70, 34], [50, 52], [30, 70], [70, 70], [30, 106], [70, 106]],
};

/** A figure for the knave, knight and king: a hat, a helmet or a crown above the suit mark. */
function Figure({ rank, col }: { rank: number; col: string }) {
  if (rank === 10)
    return (
      <g transform="translate(0 -52)">
        <path d="M-22 10 L-26 -12 L-11 -2 L0 -18 L11 -2 L26 -12 L22 10Z" fill="#FFD23B" stroke="#8A5A0A" strokeWidth="3" strokeLinejoin="round" />
        <rect x="-22" y="8" width="44" height="8" rx="3" fill="#FFD23B" stroke="#8A5A0A" strokeWidth="3" />
        <circle cy="-18" r="4" fill={col} />
      </g>
    );
  if (rank === 9)
    return (
      <g transform="translate(0 -52)">
        <path d="M-24 14 C-24 -14 -8 -22 4 -22 C16 -22 26 -12 26 14Z" fill="#CFD8E3" stroke="#4A6C8F" strokeWidth="3" strokeLinejoin="round" />
        <path d="M-4 -22 C-4 -34 12 -36 20 -28" stroke={col} strokeWidth="6" strokeLinecap="round" fill="none" />
        <rect x="-26" y="12" width="52" height="7" rx="3" fill="#8A97A8" stroke="#4A6C8F" strokeWidth="2.5" />
      </g>
    );
  return (
    <g transform="translate(0 -50)">
      <path d="M-24 16 L0 -20 L24 16Z" fill={col} stroke="#222" strokeOpacity=".4" strokeWidth="3" strokeLinejoin="round" />
      <rect x="-26" y="14" width="52" height="8" rx="4" fill="#fff" stroke="#222" strokeOpacity=".35" strokeWidth="2.5" />
      <circle cx="0" cy="-22" r="5" fill="#FFD23B" />
    </g>
  );
}

const numeral = (r: number) => String(r);

/** The drawing on a face-up card, in a box 100 wide and 170 tall (also used by the guide diagrams). */
export function CardArt({ c }: { c: Card }) {
  const su = suitOf(c);
  const r = rankOf(c);
  const col = COL[su];
  return (
    <>
      <rect x="3" y="3" width="94" height="164" rx="9" fill="none" stroke={col} strokeWidth="1.8" opacity=".5" />
      <text x="14" y="21" fontSize="19" fontWeight="800" fontFamily="var(--font-display), sans-serif" fill={col}>{numeral(r)}</text>
      <text x="86" y="160" fontSize="19" fontWeight="800" fontFamily="var(--font-display), sans-serif" fill={col} textAnchor="end">{numeral(r)}</text>
      {r === 1 && (
        <g transform="translate(50 85) scale(1.1)">
          <Mark suit={su} />
        </g>
      )}
      {r >= 2 && r <= 7 &&
        PIPS[r].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y + 15}) scale(.34)`}>
            <Mark suit={su} />
          </g>
        ))}
      {r >= 8 && (
        <>
          <g transform="translate(50 85)">
            <Figure rank={r} col={col} />
          </g>
          <g transform="translate(50 108) scale(.62)">
            <Mark suit={su} />
          </g>
        </>
      )}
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
    <span className={s.back} style={{ "--cw": `${cw}px`, ...(sponsor ? { backgroundImage: `url(${sponsor})`, backgroundSize: "cover" } : null) } as CSSProperties}>
      {!sponsor && (
        <svg viewBox="0 0 100 170" aria-hidden="true">
          <rect x="9" y="9" width="82" height="152" rx="7" fill="none" stroke="#F5C842" strokeWidth="2" opacity=".85" />
          <circle cx="50" cy="85" r="22" fill="none" stroke="#F5C842" strokeWidth="2" opacity=".85" />
          <circle cx="50" cy="85" r="8" fill="#F5C842" opacity=".85" />
        </svg>
      )}
    </span>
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
