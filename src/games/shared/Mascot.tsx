"use client";

import { useId } from "react";
import type { Hat } from "./profile";
import s from "./mascot.module.css";

export type Mood = "idle" | "think" | "nervous" | "happy" | "win" | "lost";

/**
 * Hop, the GameLake frog. Drawn in layered SVG with soft lighting so he reads as a
 * character, not an icon. Mood changes his eyes, brows, mouth, cheeks and pose.
 */
export function Mascot({ mood, size = 120, hat = "none" }: { mood: Mood; size?: number; hat?: Hat }) {
  const uid = useId().replace(/:/g, "");
  const id = (n: string) => `${n}-${uid}`;
  const up = mood === "win" || mood === "happy";

  return (
    <div className={`${s.wrap} ${s[mood]}`} style={{ width: size, height: size }} aria-hidden="true">
      <svg viewBox="0 0 200 200" width={size} height={size} className={s.svg}>
        <defs>
          <radialGradient id={id("skin")} cx="42%" cy="32%" r="75%">
            <stop offset="0%" stopColor="#E9FF8F" />
            <stop offset="45%" stopColor="#B6E836" />
            <stop offset="100%" stopColor="#5E9A12" />
          </radialGradient>
          <radialGradient id={id("belly")} cx="50%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#FFFDE8" />
            <stop offset="100%" stopColor="#E4EFA9" />
          </radialGradient>
          <radialGradient id={id("eye")} cx="40%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#DCE8E0" />
          </radialGradient>
          <radialGradient id={id("pupil")} cx="35%" cy="30%" r="80%">
            <stop offset="0%" stopColor="#2A4A5C" />
            <stop offset="100%" stopColor="#06151E" />
          </radialGradient>
          <radialGradient id={id("pad")} cx="50%" cy="40%" r="65%">
            <stop offset="0%" stopColor="#3FAE6A" />
            <stop offset="100%" stopColor="#1B6B3E" />
          </radialGradient>
          <linearGradient id={id("hat")} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FF8A57" />
            <stop offset="100%" stopColor="#E0461A" />
          </linearGradient>
        </defs>

        {/* lily pad he sits on */}
        <ellipse cx="100" cy="182" rx="78" ry="14" fill="#06151E" opacity=".35" />
        <path d="M24 176 a76 18 0 1 0 152 0 a76 18 0 0 0 -70 -18 L100 176 Z" fill={`url(#${id("pad")})`} />
        <path d="M40 174 q60 -10 120 0" stroke="#5FCB86" strokeWidth="2" fill="none" opacity=".6" />

        <g className={s.body}>
          {/* back legs */}
          <ellipse cx="52" cy="160" rx="26" ry="15" fill="#7DB91F" />
          <ellipse cx="148" cy="160" rx="26" ry="15" fill="#7DB91F" />
          <path d="M30 168 q-6 6 2 9 M38 170 q-2 7 6 8 M170 168 q6 6 -2 9 M162 170 q2 7 -6 8" stroke="#5E9A12" strokeWidth="4" strokeLinecap="round" fill="none" />

          {/* body */}
          <ellipse cx="100" cy="128" rx="58" ry="48" fill={`url(#${id("skin")})`} />
          <ellipse cx="100" cy="140" rx="36" ry="30" fill={`url(#${id("belly")})`} />
          <circle cx="70" cy="110" r="5" fill="#8CC83A" opacity=".7" />
          <circle cx="134" cy="102" r="4" fill="#8CC83A" opacity=".7" />
          <circle cx="128" cy="150" r="3.5" fill="#8CC83A" opacity=".7" />

          {/* arms */}
          <g className={s.armL}>
            <path d={up ? "M58 124 q-22 -18 -24 -42" : "M60 132 q-14 14 -8 30"} stroke="#9AD12B" strokeWidth="13" strokeLinecap="round" fill="none" />
            <circle cx={up ? 34 : 52} cy={up ? 80 : 162} r="8" fill="#B6E836" />
          </g>
          <g className={s.armR}>
            <path d={up ? "M142 124 q22 -18 24 -42" : "M140 132 q14 14 8 30"} stroke="#9AD12B" strokeWidth="13" strokeLinecap="round" fill="none" />
            <circle cx={up ? 166 : 148} cy={up ? 80 : 162} r="8" fill="#B6E836" />
          </g>

          {/* head */}
          <ellipse cx="100" cy="88" rx="62" ry="40" fill={`url(#${id("skin")})`} />

          {/* eyes */}
          {[68, 132].map((x, k) => (
            <g key={x}>
              <circle cx={x} cy="56" r="25" fill={`url(#${id("skin")})`} />
              <g className={s.eye}>
                <circle cx={x} cy="56" r="18" fill={`url(#${id("eye")})`} />
                {mood === "lost" ? (
                  <path d={`M${x - 9} ${47} l18 18 M${x + 9} ${47} l-18 18`} stroke="#06151E" strokeWidth="5" strokeLinecap="round" />
                ) : mood === "win" ? (
                  <path d={`M${x - 10} 60 q10 -14 20 0`} stroke="#06151E" strokeWidth="5" strokeLinecap="round" fill="none" />
                ) : (
                  <g className={s.pupil}>
                    <circle cx={x + (mood === "think" ? (k ? -3 : 3) : 2)} cy={mood === "nervous" ? 60 : 58} r={mood === "nervous" ? 7 : 9.5} fill={`url(#${id("pupil")})`} />
                    <circle cx={x + 5} cy="53" r="3.6" fill="#FFFFFF" />
                    <circle cx={x - 1} cy="62" r="1.6" fill="#FFFFFF" opacity=".8" />
                  </g>
                )}
              </g>
              {/* brows */}
              {mood === "nervous" && <path d={k ? `M${x - 12} 30 q12 -8 20 2` : `M${x - 8} 32 q8 -10 20 -2`} stroke="#3D6E0C" strokeWidth="4" strokeLinecap="round" fill="none" />}
              {mood === "think" && <path d={k ? `M${x - 12} 30 l22 -4` : `M${x - 10} 28 l22 4`} stroke="#3D6E0C" strokeWidth="4" strokeLinecap="round" />}
            </g>
          ))}

          {/* cheeks */}
          <ellipse cx="54" cy="96" rx="11" ry="7" fill="#FF7AA8" opacity={up ? 0.75 : 0.45} />
          <ellipse cx="146" cy="96" rx="11" ry="7" fill="#FF7AA8" opacity={up ? 0.75 : 0.45} />
          <circle cx="90" cy="80" r="2.2" fill="#3D6E0C" />
          <circle cx="110" cy="80" r="2.2" fill="#3D6E0C" />

          {/* mouth */}
          {mood === "idle" && <path d="M78 98 q22 16 44 0" stroke="#3D6E0C" strokeWidth="4.5" strokeLinecap="round" fill="none" />}
          {mood === "think" && <path d="M86 102 q8 -4 14 0 t14 0" stroke="#3D6E0C" strokeWidth="4.5" strokeLinecap="round" fill="none" />}
          {mood === "nervous" && <path d="M80 104 q5 -6 10 0 t10 0 t10 0 t10 0" stroke="#3D6E0C" strokeWidth="4" strokeLinecap="round" fill="none" />}
          {(mood === "happy" || mood === "win") && (
            <g>
              <path d="M72 94 q28 34 56 0 z" fill="#7A1E2E" />
              <path d="M84 106 q16 12 32 0 q-16 -6 -32 0 z" fill="#FF6B8B" />
              <path d="M72 94 q28 34 56 0" stroke="#3D6E0C" strokeWidth="4" strokeLinecap="round" fill="none" />
            </g>
          )}
          {mood === "lost" && <ellipse cx="100" cy="104" rx="11" ry="9" fill="#7A1E2E" stroke="#3D6E0C" strokeWidth="4" />}

          {/* hat: the party hat on a win, otherwise the one the player chose */}
          {(mood === "win" || hat === "party") && (
            <g className={mood === "win" ? s.hat : undefined}>
              <path d="M84 38 L100 0 L116 38 Z" fill={`url(#${id("hat")})`} />
              <path d="M88 28 l24 0 M92 18 l16 0" stroke="#FFC93C" strokeWidth="3" />
              <circle cx="100" cy="0" r="6" fill="#FFC93C" />
            </g>
          )}
          {mood !== "win" && hat === "crown" && (
            <g>
              <path d="M74 36 L80 12 L92 26 L100 6 L108 26 L120 12 L126 36 Z" fill="#FFC93C" stroke="#C98A00" strokeWidth="2.5" strokeLinejoin="round" />
              <rect x="74" y="34" width="52" height="8" rx="3" fill="#FFD75E" stroke="#C98A00" strokeWidth="2" />
              <circle cx="80" cy="12" r="3.5" fill="#FF6B2C" />
              <circle cx="100" cy="6" r="4" fill="#1FD1C1" />
              <circle cx="120" cy="12" r="3.5" fill="#FF6B2C" />
            </g>
          )}
          {mood !== "win" && hat === "shades" && (
            <g>
              <rect x="46" y="44" width="42" height="24" rx="10" fill="#06151E" />
              <rect x="112" y="44" width="42" height="24" rx="10" fill="#06151E" />
              <path d="M88 52 h24" stroke="#06151E" strokeWidth="5" strokeLinecap="round" />
              <path d="M52 50 q10 -4 18 0" stroke="#5FD8F0" strokeWidth="3" strokeLinecap="round" opacity=".8" />
              <path d="M118 50 q10 -4 18 0" stroke="#5FD8F0" strokeWidth="3" strokeLinecap="round" opacity=".8" />
            </g>
          )}
          {mood !== "win" && hat === "snorkel" && (
            <g>
              <path d="M36 54 q0 -22 32 -22 h64 q32 0 32 22 v10 q0 10 -10 10 H46 q-10 0 -10 -10 Z" fill="none" stroke="#FF6B2C" strokeWidth="7" strokeLinejoin="round" />
              <path d="M44 56 q0 -16 24 -16 h64 q24 0 24 16 v8 H44 Z" fill="#8FE8FF" opacity=".35" />
              <path d="M158 44 v-30 q0 -8 8 -8 h4" stroke="#1FD1C1" strokeWidth="8" strokeLinecap="round" fill="none" />
            </g>
          )}
          {mood !== "win" && hat === "wizard" && (
            <g>
              <path d="M70 40 L100 -18 L130 40 Z" fill="#5B3FB8" stroke="#3B2680" strokeWidth="2.5" strokeLinejoin="round" />
              <ellipse cx="100" cy="40" rx="40" ry="8" fill="#6D4FD1" stroke="#3B2680" strokeWidth="2.5" />
              <path d="M96 10 l3 -6 l3 6 l6 1 l-5 4 l1 6 l-5 -3 l-5 3 l1 -6 l-5 -4 z" fill="#FFC93C" />
              <circle cx="112" cy="26" r="2.5" fill="#FFC93C" />
            </g>
          )}
          {/* sweat drop when nervous, water drops when lost */}
          {mood === "nervous" && <path className={s.sweat} d="M160 40 q8 12 0 18 q-8 -6 0 -18 z" fill="#8FE8FF" />}
          {mood === "lost" && (
            <g className={s.drips}>
              <path d="M40 30 q7 11 0 16 q-7 -5 0 -16 z" fill="#8FE8FF" />
              <path d="M166 26 q7 11 0 16 q-7 -5 0 -16 z" fill="#8FE8FF" />
              <path d="M100 12 q6 10 0 14 q-6 -4 0 -14 z" fill="#8FE8FF" />
            </g>
          )}
        </g>
      </svg>
    </div>
  );
}
