import { memo } from "react";
import { CARDS } from "./engine";

/**
 * A hanafuda card drawn in SVG (60 × 96): a red border, the month's paper colour and its flower, plus the card's mark
 * (bright = a red sun / moon, ribbon = a red, poem or blue strip, animal = the month's creature) and a tiny month number
 * in the corner for new players. Original drawings for GameLake, built on the approved "漆と金" mockup.
 */
const PAL: [string, string][] = [
  ["#ece3c8", "#2f6b3a"], // 1 pine
  ["#f1e5d1", "#c4233a"], // 2 plum
  ["#f6e6e6", "#e58fa8"], // 3 cherry
  ["#eee8dc", "#7a5aa6"], // 4 wisteria
  ["#e7ece6", "#3f5fae"], // 5 iris
  ["#f0e4dd", "#c8323e"], // 6 peony
  ["#eee9d6", "#b4487a"], // 7 bush clover
  ["#e9e2cb", "#5c4a2e"], // 8 pampas
  ["#f0ead2", "#d9a521"], // 9 chrysanthemum
  ["#f2e1cf", "#c2452a"], // 10 maple
  ["#e0e3e5", "#3b4a52"], // 11 willow
  ["#ece4ef", "#6b4f8f"], // 12 paulownia
];

function flower(m: number, ink: string) {
  switch (m) {
    case 0:
      return (
        <>
          <path d="M30 18 L11 52 L49 52Z" fill={ink} />
          <path d="M30 36 L7 74 L53 74Z" fill={ink} opacity=".9" />
          <rect x="27" y="72" width="6" height="18" fill="#6b4423" />
        </>
      );
    case 4:
      return (
        <>
          <path d="M14 92 C18 54 22 34 18 16 M30 92 C32 56 36 34 34 12 M46 92 C44 60 48 38 50 20" stroke="#3a7a3a" strokeWidth="3" fill="none" />
          <ellipse cx="34" cy="22" rx="8" ry="11" fill={ink} />
          <ellipse cx="18" cy="28" rx="6" ry="9" fill={ink} />
          <ellipse cx="50" cy="28" rx="5" ry="8" fill={ink} opacity=".85" />
        </>
      );
    case 7:
      return (
        <>
          <path d="M0 66 Q30 48 60 66 V96 H0Z" fill={ink} />
          <path d="M6 64 L20 26 M24 62 L30 20 M40 62 L48 30 M52 62 L56 40" stroke="#b8a46a" strokeWidth="2" />
        </>
      );
    case 9:
      return (
        <>
          {[
            [18, 24],
            [42, 34],
            [22, 52],
            [44, 64],
            [28, 82],
          ].map(([x, y], i) => (
            <path key={i} d={`M${x} ${y - 9} l3 6 7-2-4 6 6 4-7 1 1 7-6-4-6 4 1-7-7-1 6-4-4-6 7 2Z`} fill={ink} />
          ))}
        </>
      );
    case 10:
      return (
        <>
          <path d="M10 6 C20 30 14 60 22 94 M32 4 C40 34 34 64 42 94 M48 8 C54 36 50 60 56 92" stroke="#4c7a3b" strokeWidth="3" fill="none" />
          <path d="M0 0 L60 96" stroke={ink} strokeWidth="1" opacity=".4" />
        </>
      );
    case 11:
      return (
        <>
          <path d="M30 30 C14 30 8 50 20 60 C10 70 20 86 30 78 C40 86 50 70 40 60 C52 50 46 30 30 30Z" fill={ink} />
          <path d="M30 60 V94" stroke="#4c7a3b" strokeWidth="4" />
        </>
      );
    default: {
      const r = m === 3 ? 5 : 7;
      return (
        <>
          {m === 3 && <path d="M30 4 v44 M16 4 v30 M44 4 v34" stroke={ink} strokeWidth="2.5" opacity=".7" />}
          {[
            [18, 30],
            [40, 42],
            [24, 60],
            [44, 72],
            [16, 82],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r={r} fill={ink} />
              <circle cx={x} cy={y} r={2.4} fill="#f6d36b" />
            </g>
          ))}
        </>
      );
    }
  }
}

function mark(id: number) {
  const c = CARDS[id];
  const m = c.month;
  if (c.kind === "bright") {
    if (c.special === "moon") return <circle cx="30" cy="24" r="13" fill="#f7f0df" stroke="#c9a24a" strokeWidth="2" />;
    if (c.special === "curtain")
      return (
        <>
          <rect x="6" y="40" width="48" height="16" rx="2" fill="#b8302e" />
          <path d="M6 48 H54" stroke="#e3bb63" strokeWidth="1.5" />
          <circle cx="30" cy="24" r="10" fill="#e8b23a" />
        </>
      );
    if (c.special === "rain")
      return (
        <>
          <circle cx="30" cy="24" r="11" fill="#d9342b" />
          <path d="M22 56 q8 -18 16 0 v18 h-16z" fill="#2a2420" />
          <path d="M18 54 q12 -8 24 0" stroke="#c9402e" strokeWidth="4" fill="none" />
        </>
      );
    return (
      <>
        <circle cx="30" cy="26" r="13" fill="#d9342b" />
        <path d="M18 60 q12 -16 24 0 q-12 8 -24 0Z" fill={m === 11 ? "#c49a3a" : "#f2efe8"} stroke="#2a2420" strokeWidth="1.2" />
      </>
    );
  }
  if (c.kind === "ribbon") {
    const col = c.special === "blue" ? "#2f4fa0" : "#cf2b2b";
    return (
      <g transform="rotate(-12 26 47)">
        <rect x="20" y="18" width="12" height="58" rx="2" fill={col} />
        {c.special !== "plain" && <path d="M26 26 v8 M26 40 v8 M26 54 v8" stroke="#f3e4c0" strokeWidth="2.2" strokeLinecap="round" />}
      </g>
    );
  }
  if (c.kind === "tane") {
    switch (c.special) {
      case "sake":
        return (
          <>
            <path d="M14 50 h32 l-6 16 h-20z" fill="#b8302e" />
            <path d="M24 66 h12 v6 h-12z" fill="#8a2420" />
            <text x="30" y="61" textAnchor="middle" fontSize="9" fill="#e3bb63" fontFamily="serif">
              寿
            </text>
          </>
        );
      case "butterfly":
        return (
          <>
            <path d="M30 56 C14 40 10 60 22 64 C12 72 26 78 30 64 C34 78 48 72 38 64 C50 60 46 40 30 56Z" fill="#e6a63a" stroke="#5a2318" strokeWidth="1" />
          </>
        );
      case "clover":
        // July's animal card (drawn as a full bush-clover spray with a gold moon: no boar, GameLake's content rule)
        return (
          <>
            <circle cx="40" cy="58" r="12" fill="none" stroke="#e3bb63" strokeWidth="2.4" />
            <path d="M10 92 C18 70 26 60 44 50 M22 92 C26 76 34 68 50 64" stroke="#5a7a3a" strokeWidth="2.4" fill="none" />
            {[
              [16, 76],
              [22, 68],
              [30, 62],
              [38, 56],
              [46, 52],
              [30, 76],
              [38, 70],
              [46, 66],
            ].map(([x, y], i) => (
              <ellipse key={i} cx={x} cy={y} rx="4.2" ry="2.8" fill="#b4487a" stroke="#5a2318" strokeWidth=".6" transform={`rotate(-30 ${x} ${y})`} />
            ))}
          </>
        );
      case "deer":
        return (
          <>
            <ellipse cx="30" cy="62" rx="15" ry="8" fill="#b06a32" />
            <circle cx="44" cy="52" r="5" fill="#b06a32" />
            <path d="M44 47 l-3 -9 M44 47 l4 -9 M41 40 l-4 -3 M48 40 l3 -4" stroke="#5a3a1e" strokeWidth="1.6" />
            <path d="M20 68 v12 M38 68 v12" stroke="#5a3a1e" strokeWidth="2.4" />
          </>
        );
      default:
        return (
          <>
            <path d="M14 60 q16 -22 32 0 q-16 12 -32 0Z" fill="#7a4b2a" />
            <path d="M46 60 l8 -4 -2 6z" fill="#d9a521" />
            <circle cx="40" cy="56" r="2" fill="#fff" />
          </>
        );
    }
  }
  return null;
}

export const HCard = memo(function HCard({ id, w }: { id: number; w?: number }) {
  const m = CARDS[id].month;
  const [bg, ink] = PAL[m];
  return (
    <svg viewBox="0 0 60 96" width={w} height={w ? Math.round(w * 1.6) : undefined} aria-hidden="true" focusable="false">
      <rect x="0" y="0" width="60" height="96" rx="5" fill="#b8302e" />
      <rect x="3" y="3" width="54" height="90" rx="3" fill={bg} />
      <svg x="3" y="3" width="54" height="90" viewBox="3 3 54 90" overflow="hidden">
        {flower(m, ink)}
        {mark(id)}
      </svg>
      <text x="53" y="90" textAnchor="end" fontSize="8" fill="#5a2318" opacity=".6" fontFamily="system-ui, sans-serif">
        {m + 1}
      </text>
    </svg>
  );
});

export function HBack({ w }: { w?: number }) {
  return (
    <svg viewBox="0 0 60 96" width={w} height={w ? Math.round(w * 1.6) : undefined} aria-hidden="true" focusable="false">
      <rect width="60" height="96" rx="5" fill="#2a1a14" />
      <rect x="3" y="3" width="54" height="90" rx="3" fill="#5a2318" />
      <circle cx="30" cy="48" r="13" fill="none" stroke="#d6a54b" strokeWidth="2" />
      <circle cx="30" cy="48" r="6" fill="none" stroke="#d6a54b" strokeWidth="1" opacity=".6" />
    </svg>
  );
}
