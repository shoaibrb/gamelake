"use client";
import { useEffect, useState } from "react";
import c from "./couples.module.css";

const KEY = "gl_couples_mood";
type Mood = "playful" | "soft";

function stored(): Mood {
  try {
    return localStorage.getItem(KEY) === "soft" ? "soft" : "playful";
  } catch {
    return "playful";
  }
}

/** Playful / Soft colour look for the couples page only (colours, never text). Remembered in this browser. */
export function MoodSwitch({ labels }: { labels: { group: string; playful: string; soft: string } }) {
  const [mood, setMood] = useState<Mood>("playful");
  useEffect(() => {
    const m = stored();
    setMood(m);
    document.querySelector("[data-couples-mood]")?.setAttribute("data-couples-mood", m);
  }, []);
  const pick = (m: Mood) => {
    setMood(m);
    document.querySelector("[data-couples-mood]")?.setAttribute("data-couples-mood", m);
    try {
      localStorage.setItem(KEY, m);
    } catch {
      /* not remembered */
    }
  };
  return (
    <div role="group" aria-label={labels.group} className={c.mood}>
      <button type="button" aria-pressed={mood === "playful"} onClick={() => pick("playful")}>{labels.playful}</button>
      <button type="button" aria-pressed={mood === "soft"} onClick={() => pick("soft")}>{labels.soft}</button>
    </div>
  );
}
