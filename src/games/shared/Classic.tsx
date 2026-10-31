"use client";

import { useCallback, useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import s from "./shell.module.css";

const LABEL: Record<Locale, string> = {
  en: "Classic look",
  es: "Aspecto clásico",
  pt: "Visual clássico",
  tr: "Klasik görünüm",
  fr: "Look classique",
  de: "Klassischer Look",
};

/** Whether a game is shown in its retro "classic" skin; remembered per game on this device. */
export function useClassic(gameId: string): [boolean, () => void] {
  const key = `gl-classic-${gameId}`;
  const [on, setOn] = useState(false);
  useEffect(() => {
    try {
      setOn(localStorage.getItem(key) === "1");
    } catch {
      /* storage unavailable */
    }
  }, [key]);
  const toggle = useCallback(() => {
    setOn((v) => {
      try {
        localStorage.setItem(key, v ? "0" : "1");
      } catch {
        /* storage unavailable */
      }
      return !v;
    });
  }, [key]);
  return [on, toggle];
}

/** The small switch next to the sound buttons that flips a game between the lake look and its classic look. */
export function ClassicSwitch({
  locale,
  on,
  onToggle,
}: {
  locale: Locale;
  on: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      className={`${s.classicBtn} ${on ? s.classicOn : ""}`}
      aria-pressed={on}
      onClick={onToggle}
      title={LABEL[locale]}
    >
      <span className={s.classicKnob} aria-hidden="true" />
      {LABEL[locale]}
    </button>
  );
}

/* ---------- Retro lettering shared by the classic skins (our own pixel and LED drawings) ---------- */

/** A chunky 5×7 pixel font for digits and the minus sign. */
const PIXEL_FONT: Record<string, string[]> = {
  "0": [".###.", "##.##", "##.##", "##.##", "##.##", "##.##", ".###."],
  "1": ["..##.", ".###.", "..##.", "..##.", "..##.", "..##.", ".####"],
  "2": [".###.", "##.##", "...##", "..##.", ".##..", "##...", "#####"],
  "3": ["####.", "...##", "...##", ".###.", "...##", "...##", "####."],
  "4": ["##.##", "##.##", "##.##", "#####", "...##", "...##", "...##"],
  "5": ["#####", "##...", "####.", "...##", "...##", "##.##", ".###."],
  "6": [".###.", "##...", "##...", "####.", "##.##", "##.##", ".###."],
  "7": ["#####", "...##", "...##", "..##.", "..##.", ".##..", ".##.."],
  "8": [".###.", "##.##", "##.##", ".###.", "##.##", "##.##", ".###."],
  "9": [".###.", "##.##", "##.##", ".####", "...##", "...##", ".###."],
  "-": [".....", ".....", ".....", "#####", ".....", ".....", "....."],
};

/** Digits drawn as square pixels (crisp at any size); size it with a CSS height. */
export function PixelText({ text, className }: { text: string; className?: string }) {
  const chars = [...text].filter((ch) => PIXEL_FONT[ch]);
  let d = "";
  chars.forEach((ch, k) => {
    PIXEL_FONT[ch].forEach((row, y) => {
      [...row].forEach((px, x) => {
        if (px === "#") d += `M${k * 6 + x} ${y}h1v1h-1z`;
      });
    });
  });
  const w = Math.max(1, chars.length * 6 - 1);
  return (
    <svg
      className={className}
      viewBox={`0 0 ${w} 7`}
      shapeRendering="crispEdges"
      aria-hidden="true"
      style={{ aspectRatio: `${w} / 7` }}
    >
      <path d={d} fill="currentColor" />
    </svg>
  );
}

const SEG: Record<string, string> = {
  a: "1.6,1 10.4,1 8.6,2.9 3.4,2.9",
  b: "11,1.6 11,10.4 9.1,9.4 9.1,3.4",
  c: "11,11.6 11,20.4 9.1,18.6 9.1,12.6",
  d: "3.4,19.1 8.6,19.1 10.4,21 1.6,21",
  e: "1,11.6 2.9,12.6 2.9,18.6 1,20.4",
  f: "1,1.6 2.9,3.4 2.9,9.4 1,10.4",
  g: "1.9,11 3.4,10.05 8.6,10.05 10.1,11 8.6,11.95 3.4,11.95",
};
const LIT: Record<string, string> = {
  "0": "abcdef",
  "1": "bc",
  "2": "abged",
  "3": "abgcd",
  "4": "fgbc",
  "5": "afgcd",
  "6": "afgedc",
  "7": "abc",
  "8": "abcdefg",
  "9": "abcdfg",
  "-": "g",
};

/** A three-digit seven-segment counter (red lit segments, dark unlit ones). */
export function LedNumber({ value, className }: { value: number; className?: string }) {
  const v = Math.max(-99, Math.min(999, Math.round(value)));
  const text = v < 0 ? `-${String(-v).padStart(2, "0")}` : String(v).padStart(3, "0");
  return (
    <svg className={className} viewBox="0 0 39 22" aria-hidden="true">
      {[...text].map((ch, k) => (
        <g key={k} transform={`translate(${k * 13 + 0.5} 0)`}>
          {Object.entries(SEG).map(([name, pts]) => (
            <polygon key={name} points={pts} fill={LIT[ch]?.includes(name) ? "#ff1a0d" : "#2a0503"} />
          ))}
        </g>
      ))}
    </svg>
  );
}
