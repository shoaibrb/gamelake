import { useId } from "react";

/** Metal and ribbon colours per badge tier (common bronze, rare silver, epic violet, legendary gold). */
const METAL = {
  c: ["#f2b380", "#b0612c", "#5a2a0a"],
  r: ["#f2f5fa", "#a9b3c2", "#5a6474"],
  e: ["#e2d6ff", "#8a6aff", "#3a1d90"],
  l: ["#fff1a8", "#ffc533", "#9a6200"],
} as const;
const RIBBON = { c: ["#83ee80", "#3fa85a"], r: ["#6aa8ff", "#1e4fb0"], e: ["#c3a3ff", "#5a3cd0"], l: ["#ffe48f", "#c98a0c"] } as const;

/** The raised emblem on the medal, by what the badge is for. */
const EMBLEM: Record<string, string> = {
  star: "M50 34 L54 45 L66 45 L56 52 L60 64 L50 57 L40 64 L44 52 L34 45 L46 45Z",
  flame: "M50 32 C56 42 62 46 60 56 C59 62 54 66 50 66 C46 66 41 62 40 56 C39 50 44 47 46 42 C47 48 50 49 51 46 C52 42 49 38 50 32Z",
  bolt: "M53 32 L40 52 H50 L46 68 L61 46 H51Z",
  crown: "M36 60 L34 40 L43 48 L50 36 L57 48 L66 40 L64 60Z",
  cal: "M38 42 H62 V64 H38Z",
};
export function emblemFor(id: string): keyof typeof EMBLEM {
  if (id.startsWith("streak") || id === "win-streak-5") return "flame";
  if (id.startsWith("daily") || id === "perfect-day") return "cal";
  if (id.startsWith("level") || id === "teach-10" || id === "sol-fast") return "bolt";
  if (id === "games-all" || id === "hats-5" || id === "beat-hop") return "crown";
  return "star";
}

/** Each trophy's metal: legendary for the long hauls, epic for the hard ones, rare for steady play, common for firsts. */
export const MEDAL_TIER: Record<string, "c" | "r" | "e" | "l"> = {
  "streak-30": "l", "wins-50": "l", "games-all": "l",
  "streak-7": "e", "win-streak-5": "e", "hard-win": "e", "level-10": "e", "perfect-day": "e",
  "wins-10": "r", "streak-3": "r", "teach-10": "r", "daily-cats": "r", "hats-5": "r", "sol-fast": "r",
};

/** A badge as a 3D medal on a ribbon (Shoaib approved the "Rewards collection" canvas, 3 Dec 2026). Locked ones are grey. */
export function Medal({ tier, emblem, locked, size = 72 }: { tier: "c" | "r" | "e" | "l"; emblem: keyof typeof EMBLEM; locked?: boolean; size?: number }) {
  const u = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const M = METAL[tier];
  const R = RIBBON[tier];
  const d = EMBLEM[emblem];
  return (
    <svg
      viewBox="0 0 100 130"
      width={(size * 100) / 130}
      height={size}
      aria-hidden="true"
      style={{ display: "block", filter: locked ? "grayscale(1) brightness(.55)" : "drop-shadow(0 6px 8px rgba(0,0,0,.5))" }}
    >
      <defs>
        <radialGradient id={`${u}a`} cx="35%" cy="30%" r="80%">
          <stop offset="0" stopColor={M[0]} />
          <stop offset=".5" stopColor={M[1]} />
          <stop offset="1" stopColor={M[2]} />
        </radialGradient>
        <linearGradient id={`${u}b`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={M[0]} />
          <stop offset=".5" stopColor={M[2]} />
          <stop offset="1" stopColor={M[1]} />
        </linearGradient>
        <linearGradient id={`${u}r`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={R[1]} />
          <stop offset=".5" stopColor={R[0]} />
          <stop offset="1" stopColor={R[1]} />
        </linearGradient>
      </defs>
      <path d="M30 0 H46 L56 44 L40 48Z" fill={`url(#${u}r)`} />
      <path d="M70 0 H54 L44 44 L60 48Z" fill={`url(#${u}r)`} opacity=".92" />
      <circle cx="50" cy="84" r="34" fill={`url(#${u}b)`} />
      <circle cx="50" cy="84" r="28" fill={`url(#${u}a)`} />
      <g transform="translate(0 34)">
        <path d={d} fill={M[2]} opacity=".55" transform="translate(1.2 1.6)" />
        <path d={d} fill={M[0]} />
      </g>
      <ellipse cx="38" cy="70" rx="11" ry="5" fill="#fff" opacity=".45" transform="rotate(-35 38 70)" />
    </svg>
  );
}
