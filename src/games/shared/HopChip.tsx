"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { Mascot, type Mood } from "./Mascot";
import type { TeachControl } from "./TeachButton";
import type { Hat } from "./profile";
import c from "./hopChip.module.css";

/**
 * Hops inside the game frame (Pool, 17 Nov 2026, Shoaib: no rows above the game): a small chip with Hops' face, your level
 * as a badge and Teach me; what Hops says pops out of it as a bubble over the table for a few seconds (tap Hops to see it again).
 * GameShell provides the values when the game asks for `hopInside` and skips its own Hops line; the game puts `<HopChip />`
 * where it fits its HUD.
 */
export type HopChipInfo = {
  mood: Mood;
  hat: Hat;
  quip: string;
  teach: TeachControl | null;
  teachLabel: string;
  levelLabel: string;
  level: number;
};

export const HopChipContext = createContext<HopChipInfo | null>(null);

const SHOW_MS = 6000;

/**
 * `quiet` (Hangman in full screen, Shoaib 18 Nov: "the icon is enough"): Hops' face without the level badge, Teach me as an icon
 * only, and Hops' lines don't pop out by themselves: only after a tap on Teach me (or on Hops, to see the last line).
 */
export function HopChip({ className, quiet }: { className?: string; quiet?: boolean }) {
  const h = useContext(HopChipContext);
  const [open, setOpen] = useState(false);
  const asked = useRef(false);
  const quip = h?.quip ?? "";
  useEffect(() => {
    if (!quip) return;
    const show = !quiet || asked.current;
    asked.current = false;
    setOpen(show);
  }, [quip, quiet]);
  // whatever opened it, the bubble closes by itself after a few seconds
  useEffect(() => {
    if (!open) return;
    const id = window.setTimeout(() => setOpen(false), SHOW_MS);
    return () => window.clearTimeout(id);
  }, [open, quip]);
  if (!h) return null;
  return (
    <div className={`${c.chip}${quiet ? ` ${c.quiet}` : ""}${className ? ` ${className}` : ""}`}>
      <button type="button" className={c.face} onClick={() => setOpen((v) => !v)} aria-label={`Hops · ${h.levelLabel} ${h.level}`} aria-expanded={open}>
        <Mascot mood={h.mood} size={34} hat={h.hat} />
        {!quiet && (
          <span className={c.lv} aria-hidden="true">
            {h.level}
          </span>
        )}
      </button>
      {h.teach && (
        <>
          <span className={c.sep} aria-hidden="true" />
          <button
            type="button"
            className={c.teach}
            data-teach
            onClick={() => {
              asked.current = true;
              h.teach?.onClick();
              if (quiet) setOpen(true);
            }}
            title={quiet ? h.teachLabel : undefined}
            disabled={h.teach.disabled}
            aria-label={h.teachLabel}
            aria-pressed={h.teach.on === undefined ? undefined : h.teach.on}
            aria-busy={h.teach.busy || undefined}
            data-on={h.teach.on || undefined}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M2 9.5 L12 5 L22 9.5 L12 14 Z" />
              <path d="M6.5 11.6 V16 C6.5 17.6 9 19 12 19 C15 19 17.5 17.6 17.5 16 V11.6" />
              <path d="M22 9.5 V14.5" />
            </svg>
            {!quiet && <span>{h.teachLabel}</span>}
          </button>
        </>
      )}
      {open && quip && (
        <p className={c.bubble} role="status" aria-live="polite" onClick={() => setOpen(false)}>
          {quip}
        </p>
      )}
    </div>
  );
}
