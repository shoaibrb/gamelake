"use client";

import type { Mood } from "./Mascot";
import s from "./hopFace.module.css";

const MOODS: Mood[] = ["idle", "think", "nervous", "happy", "win", "lost"];

/**
 * Hops inside the games (21 Nov 2026, Shoaib picked the canvas "Hops as the logo"): the GameLake logo tile with his
 * face in each mood, no body and no frame. The SVGs are drawn by scripts/mascot/hops_logo_faces.py (it writes
 * public/hop/face-<mood>.svg). All moods are stacked and cross-faded so a change never flickers.
 */
export function HopFace({ mood, size = 40 }: { mood: Mood; size?: number }) {
  return (
    <span className={s.face} style={{ width: size, height: size }} aria-hidden="true">
      {MOODS.map((m) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={m} src={`/hop/face-${m}.svg`} alt="" width={size} height={size} draggable={false} data-on={m === mood || undefined} />
      ))}
    </span>
  );
}
