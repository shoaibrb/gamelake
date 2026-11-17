"use client";

import { useId } from "react";
import { useSponsorSpot } from "../shared/SponsorContext";
import s from "./hangman.module.css";

export type BoardState = "play" | "won" | "lost";

/**
 * The chalk drawing on a little wooden board by the water: a post with a pennant, a diving plank,
 * and a stick figure standing on it, one stroke per miss. On the last miss the figure tips off the
 * plank into the lake with a splash, then bobs up in a swim ring, smiling. On a win he cheers.
 * Harder levels start with the post (and the plank) already drawn.
 */
export function Chalkboard({
  strokes,
  missed,
  state,
  worried,
  label,
  width,
}: {
  /** Strokes drawn, 0 to 8. */
  strokes: number;
  /** Letters tried that are not in the word. */
  missed: string[];
  state: BoardState;
  /** One miss left: the figure looks a bit worried. */
  worried: boolean;
  label: string;
  width: number;
}) {
  const raw = useId();
  const id = raw.replace(/[^a-zA-Z0-9_-]/g, "");
  const logo = useSponsorSpot();
  const won = state === "won";
  const lost = state === "lost";
  const part = (n: number) => strokes >= n;
  const P = (n: number, d: string) => part(n) && <path className={s.draw} d={d} pathLength={1} />;
  const mouth = won ? "M144 59 Q150 66 156 59" : worried ? "M145.5 62.5 Q150 59.5 154.5 62.5" : "M145 60 Q150 64.5 155 60";
  const missLetters = missed.slice(0, 8);
  return (
    <svg
      className={s.chalk}
      viewBox="0 0 320 200"
      width={width}
      height={Math.round((width * 200) / 320)}
      role="img"
      aria-label={label}
    >
      <defs>
        <linearGradient id={`${id}w`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#B07A45" />
          <stop offset="1" stopColor="#7B4F27" />
        </linearGradient>
        <radialGradient id={`${id}b`} cx="40%" cy="35%" r="80%">
          <stop offset="0" stopColor="#2C4F48" />
          <stop offset="1" stopColor="#173430" />
        </radialGradient>
        <filter id={`${id}c`} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="1.3" numOctaves="1" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="1.5" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>

      {/* the wooden frame, with a chalk ledge along the bottom */}
      <rect x="0" y="4" width="320" height="196" rx="16" fill="#4A2E14" />
      <rect x="0" y="0" width="320" height="194" rx="16" fill={`url(#${id}w)`} />
      {[30, 96, 150].map((y) => (
        <path key={y} d={`M8 ${y} q60 -5 120 1 t180 -2`} stroke="#6B4320" strokeWidth="1.4" fill="none" opacity=".45" />
      ))}
      <rect x="12" y="11" width="296" height="164" rx="9" fill={`url(#${id}b)`} />
      <rect x="12" y="11" width="296" height="164" rx="9" fill="none" stroke="#0F2421" strokeWidth="2" opacity=".6" />
      {/* faint smudges of old chalk */}
      <path d="M40 40 q40 -10 80 6 M200 128 q30 -8 70 4" stroke="#F4F1E6" strokeWidth="9" opacity=".05" strokeLinecap="round" fill="none" />
      <rect x="218" y="179" width="30" height="7" rx="3.5" fill="#F4F1E6" />
      <rect x="256" y="180" width="18" height="6" rx="3" fill="#FFC9A8" />

      <g filter={`url(#${id}c)`} fill="none" stroke="#F4F1E6" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
        {/* the lake, always there */}
        <path className={s.water} d="M22 152 q9 -6 18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t14 0" />
        <path className={s.water} d="M44 164 q9 -5 18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0" opacity=".6" />

        {/* the sun, or the sponsor's logo in a chalk frame */}
        {logo ? (
          <g className={s.logo}>
            <rect x="234" y="20" width="62" height="40" rx="6" strokeWidth="2" opacity=".7" />
            <image href={logo.src} x="238" y="23" width="54" height="34" preserveAspectRatio="xMidYMid meet" stroke="none" />
          </g>
        ) : (
          <g opacity=".75">
            <circle cx="272" cy="38" r="10" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
              const r = (a * Math.PI) / 180;
              const c = Math.cos(r);
              const n = Math.sin(r);
              return <path key={a} d={`M${272 + c * 15} ${38 + n * 15} L${272 + c * 20} ${38 + n * 20}`} strokeWidth="2.4" />;
            })}
          </g>
        )}

        {/* letters that missed */}
        <g stroke="none" fill="#F4F1E6" className={s.missed}>
          {missLetters.map((ch, i) => (
            <text key={ch} x={96 + i * 16} y={33} textAnchor="middle" className={s.missLetter}>
              {ch}
            </text>
          ))}
        </g>

        {/* 1: the post with its pennant; 2: the diving plank */}
        {P(1, "M70 160 V44")}
        {part(1) && <path className={s.draw} d="M70 44 L90 51 L70 58" strokeWidth="2.6" pathLength={1} />}
        {P(2, "M70 104 H170")}
        {part(2) && <path className={s.draw} d="M70 126 L94 104" strokeWidth="2.6" pathLength={1} />}

        {/* the little figure: falls into the lake on the last miss, cheers on a win */}
        <g className={`${s.figure} ${lost ? s.fall : ""} ${won ? s.cheer : ""}`}>
          {part(3) && (
            <g>
              <circle className={s.draw} cx="150" cy="54" r="11" pathLength={1} />
              <g className={s.face}>
                <circle cx="146" cy="52" r="1.3" fill="#F4F1E6" stroke="none" />
                <circle cx="154" cy="52" r="1.3" fill="#F4F1E6" stroke="none" />
                <path d={mouth} strokeWidth="2" />
              </g>
            </g>
          )}
          {P(4, "M150 65 V86")}
          {P(5, won ? "M150 72 L134 63" : "M150 71 L139 82")}
          {P(6, won ? "M150 72 L166 63" : "M150 71 L161 82")}
          {P(7, "M150 86 L143 103")}
          {P(8, "M150 86 L157 103")}
        </g>

        {lost && (
          <>
            <g className={s.splash}>
              <path d="M174 152 Q168 138 172 128" strokeWidth="2.6" />
              <path d="M188 148 V128" strokeWidth="2.6" />
              <path d="M202 152 Q208 138 204 128" strokeWidth="2.6" />
              <circle cx="166" cy="128" r="2" fill="#F4F1E6" />
              <circle cx="210" cy="126" r="2" fill="#F4F1E6" />
              <circle cx="188" cy="120" r="2.2" fill="#F4F1E6" />
            </g>
            <g transform="translate(190 150) scale(1.3) translate(-190 -150)">
            <g className={s.bob}>
              <circle cx="190" cy="140" r="7.5" />
              <circle cx="187.3" cy="139" r="1" fill="#F4F1E6" stroke="none" />
              <circle cx="192.7" cy="139" r="1" fill="#F4F1E6" stroke="none" />
              <path d="M187 142.5 Q190 145 193 142.5" strokeWidth="1.6" />
              <ellipse cx="190" cy="151" rx="15" ry="5.5" stroke="#FF9A5A" strokeWidth="4.5" />
              <path d="M180 149 L181 153 M200 149 L199 153" stroke="#F4F1E6" strokeWidth="2.4" />
            </g>
            </g>
          </>
        )}
        {won && (
          <g className={s.sparkles} strokeWidth="2.2">
            <path d="M124 40 v8 M120 44 h8" />
            <path d="M178 34 v8 M174 38 h8" />
            <path d="M184 70 v6 M181 73 h6" />
          </g>
        )}
      </g>
    </svg>
  );
}
