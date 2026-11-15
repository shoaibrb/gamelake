"use client";

import type { CSSProperties } from "react";
import { useEffect, useState } from "react";
import type { Hat } from "./profile";
import { seasonHat } from "./seasonHat";
import s from "./mascot.module.css";

export type Mood = "idle" | "think" | "nervous" | "happy" | "win" | "lost";

const MOODS: Mood[] = ["idle", "think", "nervous", "happy", "win", "lost"];

/**
 * Where Hops' head is in each render (percent of the square image), measured
 * from scripts/mascot (pose crop x 40–360, y 84–404), so hats sit on his head
 * in every pose. `top` is where a hat's brim goes, `eyes` where eyewear sits.
 * In "lost" he is inside his shell, so hats sit on the shell.
 */
const HEAD: Record<Mood, { top: number; cx: number; w: number; eyes: number }> = {
  idle: { top: 20, cx: 50, w: 58.8, eyes: 31 },
  think: { top: 20.5, cx: 48.5, w: 58.8, eyes: 31.5 },
  nervous: { top: 27, cx: 50, w: 58.8, eyes: 38 },
  happy: { top: 20, cx: 49, w: 58.8, eyes: 31 },
  win: { top: 17.5, cx: 50, w: 58.8, eyes: 28.6 },
  lost: { top: 11.5, cx: 50, w: 62, eyes: 60 },
};

/**
 * Hops, the GameLake turtle (drawn by scripts/mascot). All six moods are
 * stacked and cross-faded so a mood change never flickers.
 */
export function Mascot({
  mood,
  size = 120,
  hat = "none",
}: {
  mood: Mood;
  size?: number;
  hat?: Hat;
}) {
  // players no longer pick hats (15 Nov 2026): Hops wears the party hat when you win, otherwise the season's
  // (set after mount so the static page and the browser agree). The `hat` prop is kept for old callers.
  void hat;
  const [season, setSeason] = useState<Hat>("none");
  useEffect(() => setSeason(seasonHat()), []);
  const shown: Hat = mood === "win" ? "party" : season;
  const h = HEAD[mood];
  return (
    <div
      className={`${s.wrap} ${s[mood]}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <div className={s.body}>
        {MOODS.map((m) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={m}
            src={`/hop/${m}.webp`}
            alt="Hops"
            width={size}
            height={size}
            className={`${s.img} ${m === mood ? s.on : ""}`}
            draggable={false}
            decoding="async"
          />
        ))}
        {shown !== "none" && (
          <HatArt hat={shown} head={h} wobble={mood === "win"} />
        )}
      </div>
    </div>
  );
}

function HatArt({
  hat,
  head,
  wobble,
}: {
  hat: Hat;
  head: { top: number; cx: number; w: number; eyes: number };
  wobble: boolean;
}) {
  // Hats sit on top of the head; eyewear sits across the eyes.
  const eyewear = hat === "shades" || hat === "snorkel";
  const w = eyewear ? head.w * 0.98 : head.w * (hat === "wizard" ? 0.78 : 0.62);
  const ratio = eyewear ? 0.42 : hat === "wizard" ? 0.95 : 0.68;
  const hgt = w * ratio;
  const style: CSSProperties = eyewear
    ? {
        left: `${head.cx - w / 2}%`,
        top: `${head.eyes - 2}%`,
        width: `${w}%`,
        height: `${hgt}%`,
      }
    : {
        left: `${head.cx - w / 2}%`,
        top: `${head.top + 9 - hgt}%`,
        width: `${w}%`,
        height: `${hgt}%`,
      };
  return (
    <svg
      className={`${s.hat} ${wobble ? s.hatWobble : ""}`}
      style={style}
      viewBox={
        eyewear ? "0 0 100 42" : hat === "wizard" ? "0 0 100 95" : "0 0 100 68"
      }
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="gl-hat-party" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FF9A6B" />
          <stop offset="100%" stopColor="#E0461A" />
        </linearGradient>
        <linearGradient id="gl-hat-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFE07A" />
          <stop offset="100%" stopColor="#E3A20B" />
        </linearGradient>
        <linearGradient id="gl-hat-wiz" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8C6CF0" />
          <stop offset="100%" stopColor="#4A2FA8" />
        </linearGradient>
      </defs>
      {hat === "party" && (
        <g>
          <path
            d="M28 64 L50 6 L72 64 Z"
            fill="url(#gl-hat-party)"
            stroke="#A8360A"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M36 46 L64 46 M42 30 L58 30"
            stroke="#FFC93C"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle
            cx="50"
            cy="7"
            r="7"
            fill="#FFC93C"
            stroke="#C98A00"
            strokeWidth="2"
          />
          <path
            d="M44 14 L41 20"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            opacity=".6"
          />
        </g>
      )}
      {hat === "santa" && (
        <g>
          <path
            d="M14 54 C18 30 34 10 60 8 C74 7 84 14 88 22 C80 18 72 18 68 22 C76 32 82 44 86 54 Z"
            fill="#E8343F"
            stroke="#9E1621"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M30 30 C40 20 52 16 62 16" stroke="#FF6F78" strokeWidth="4" strokeLinecap="round" fill="none" opacity=".7" />
          <rect x="8" y="50" width="84" height="16" rx="8" fill="#FFFFFF" stroke="#D6DEE6" strokeWidth="2" />
          <circle cx="88" cy="22" r="8" fill="#FFFFFF" stroke="#D6DEE6" strokeWidth="2" />
        </g>
      )}
      {hat === "crown" && (
        <g>
          <path
            d="M8 58 L14 16 L32 38 L50 8 L68 38 L86 16 L92 58 Z"
            fill="url(#gl-hat-gold)"
            stroke="#9A6A00"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <rect
            x="8"
            y="52"
            width="84"
            height="12"
            rx="4"
            fill="#FFD75E"
            stroke="#9A6A00"
            strokeWidth="2.5"
          />
          <circle cx="14" cy="16" r="5" fill="#FF6B2C" />
          <circle cx="50" cy="8" r="6" fill="#1FD1C1" />
          <circle cx="86" cy="16" r="5" fill="#FF6B2C" />
          <circle cx="32" cy="58" r="3.5" fill="#1FD1C1" />
          <circle cx="68" cy="58" r="3.5" fill="#1FD1C1" />
        </g>
      )}
      {hat === "wizard" && (
        <g>
          <path
            d="M18 82 L54 4 Q60 0 62 8 L82 82 Z"
            fill="url(#gl-hat-wiz)"
            stroke="#2E1A78"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <ellipse
            cx="50"
            cy="82"
            rx="48"
            ry="10"
            fill="#6D4FD1"
            stroke="#2E1A78"
            strokeWidth="2.5"
          />
          <path
            d="M48 36 l4 -9 l4 9 l9 1 l-7 6 l2 9 l-8 -5 l-8 5 l2 -9 l-7 -6 z"
            fill="#FFC93C"
          />
          <circle cx="64" cy="58" r="3" fill="#FFC93C" />
          <circle cx="38" cy="64" r="2.4" fill="#FFC93C" />
        </g>
      )}
      {hat === "shades" && (
        <g>
          <path
            d="M4 10 Q4 4 12 4 H42 Q48 4 47 12 L44 28 Q42 36 32 36 H18 Q8 36 6 26 Z"
            fill="#0A1F2B"
          />
          <path
            d="M96 10 Q96 4 88 4 H58 Q52 4 53 12 L56 28 Q58 36 68 36 H82 Q92 36 94 26 Z"
            fill="#0A1F2B"
          />
          <path
            d="M46 10 Q50 6 54 10"
            stroke="#0A1F2B"
            strokeWidth="5"
            fill="none"
          />
          <path
            d="M12 12 Q22 8 30 12 M62 12 Q72 8 80 12"
            stroke="#5FD8F0"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity=".85"
          />
        </g>
      )}
      {hat === "snorkel" && (
        <g>
          <rect
            x="4"
            y="4"
            width="92"
            height="32"
            rx="14"
            fill="#8FE8FF"
            fillOpacity=".35"
            stroke="#FF6B2C"
            strokeWidth="6"
          />
          <path
            d="M14 12 Q24 8 34 12"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            opacity=".7"
          />
          <path
            d="M92 18 V2"
            stroke="#1FD1C1"
            strokeWidth="8"
            strokeLinecap="round"
          />
        </g>
      )}
    </svg>
  );
}
