import { numOf, suitOf, type Card } from "./engine";
import s from "./truco.module.css";

/** The four Spanish suits, drawn simply in the lake style: sword, club, coin, cup. */
export function SuitIcon({ suit, size = 22 }: { suit: number; size?: number }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", "aria-hidden": true } as const;
  if (suit === 0)
    return (
      <svg {...common}>
        <path d="M12 2.5l1.6 3v10.5h-3.2V5.5z" fill="#cfe3ea" stroke="#2c6f8a" strokeWidth="1.2" strokeLinejoin="round" />
        <rect x="7" y="16" width="10" height="2.2" rx="1.1" fill="#2c6f8a" />
        <rect x="10.9" y="18.2" width="2.2" height="3.3" rx="1" fill="#8a5a2b" />
      </svg>
    );
  if (suit === 1)
    return (
      <svg {...common}>
        <path d="M9.2 21.5l1.4-12.5c.2-2 .9-4.6 3-5.8 1.6-.9 3.4.4 2.9 2.2-.6 2-2.2 2.6-2.8 4.4L12.4 21.5z" fill="#c98a4b" stroke="#7a4a1e" strokeWidth="1.2" strokeLinejoin="round" />
        <circle cx="13.9" cy="9.6" r="1" fill="#7a4a1e" />
        <circle cx="12.9" cy="14" r="0.9" fill="#7a4a1e" />
      </svg>
    );
  if (suit === 2)
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="8.5" fill="#ffc93c" stroke="#b07a10" strokeWidth="1.4" />
        <circle cx="12" cy="12" r="4.6" fill="none" stroke="#b07a10" strokeWidth="1.2" />
        <circle cx="12" cy="12" r="1.4" fill="#b07a10" />
      </svg>
    );
  return (
    <svg {...common}>
      <path d="M5.5 4.5h13c0 5-2.4 8.2-6.5 8.6C7.9 12.7 5.5 9.5 5.5 4.5z" fill="#e35d4f" stroke="#8f2a20" strokeWidth="1.2" strokeLinejoin="round" />
      <rect x="10.8" y="13" width="2.4" height="5" fill="#d7a33a" />
      <rect x="7.5" y="18" width="9" height="2.4" rx="1.2" fill="#d7a33a" stroke="#8a6416" strokeWidth="0.8" />
    </svg>
  );
}

/** A Spanish card face: the number in two corners and the suit in the middle. */
export function TrucoCard({ c, label, small }: { c: Card; label?: string; small?: boolean }) {
  const n = numOf(c);
  const su = suitOf(c);
  return (
    <span className={`${s.face} ${small ? s.small : ""}`} data-suit={su} aria-label={label} role={label ? "img" : undefined}>
      <b className={s.num}>{n}</b>
      <span className={s.pip}>
        <SuitIcon suit={su} size={small ? 22 : 34} />
      </span>
      <b className={`${s.num} ${s.numLow}`}>{n}</b>
    </span>
  );
}

export function TrucoBack({ small }: { small?: boolean }) {
  return <span className={`${s.back} ${small ? s.small : ""}`} aria-hidden="true" />;
}
