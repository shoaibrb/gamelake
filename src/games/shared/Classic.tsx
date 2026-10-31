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
