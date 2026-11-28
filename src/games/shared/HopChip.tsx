"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { Mood } from "./Mascot";
import { HopFace } from "./HopFace";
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
  /** Set while an online round or a Challenge is on: tapping Hops says this instead of teaching (no help against people). */
  noHelp?: string | null;
};

/** What Hops says when tapped during a Challenge or an online round (Shoaib, 29 Nov 2026). */
export const NO_HELP: Record<string, string> = {
  en: "Can't help you in a challenge!",
  es: "¡No puedo ayudarte en un desafío!",
  pt: "Não posso te ajudar num desafio!",
  tr: "Kapışmada sana yardım edemem!",
  fr: "Je ne peux pas t'aider pendant un défi !",
  de: "Im Duell kann ich dir nicht helfen!",
  pl: "Nie mogę ci pomóc w wyzwaniu!",
  it: "Non posso aiutarti in una sfida!",
  nl: "In een uitdaging kan ik je niet helpen!",
  sv: "Jag kan inte hjälpa dig i en utmaning!",
  ja: "対戦中は手伝えないよ！",
  ko: "대결 중에는 도와줄 수 없어!",
};

export const HopChipContext = createContext<HopChipInfo | null>(null);

const SHOW_MS = 6000;

/**
 * `quiet` (Hangman, Shoaib 18 Nov: "just Hops' icon with the text floating over it"): only Hops' face, no level badge and no Teach me
 * pill; tapping Hops IS Teach me (or shows his last line again when there's nothing to teach), and his lines float out only then.
 */
export function HopChip({ className, quiet }: { className?: string; quiet?: boolean }) {
  const h = useContext(HopChipContext);
  const [open, setOpen] = useState(false);
  const [noHelp, setNoHelp] = useState(false);
  const asked = useRef(false);
  const said = h?.quip ?? "";
  const quip = noHelp && h?.noHelp ? h.noHelp : said;
  useEffect(() => {
    if (!said) return;
    setNoHelp(false);
    const show = !quiet || asked.current;
    asked.current = false;
    setOpen(show);
  }, [said, quiet]);
  // whatever opened it, the bubble closes by itself after a few seconds
  useEffect(() => {
    if (!open) {
      setNoHelp(false);
      return;
    }
    const id = window.setTimeout(() => setOpen(false), SHOW_MS);
    return () => window.clearTimeout(id);
  }, [open, quip]);
  if (!h) return null;
  return (
    <div className={`${c.chip}${quiet ? ` ${c.quiet}` : ""}${className ? ` ${className}` : ""}`}>
      <button
        type="button"
        className={c.face}
        onClick={() => {
          if (h.noHelp) {
            setNoHelp(true);
            setOpen(true);
          } else if (quiet && h.teach && !h.teach.disabled) {
            asked.current = true;
            h.teach.onClick();
            setOpen(true);
          } else setOpen((v) => !v);
        }}
        aria-label={quiet && h.teach ? `Hops · ${h.teachLabel}` : `Hops · ${h.levelLabel} ${h.level}`}
        title={quiet && h.teach ? h.teachLabel : undefined}
        data-teach={quiet && h.teach ? true : undefined}
        aria-expanded={open}
      >
        <HopFace mood={h.mood} size={quiet ? 40 : 32} />
        {!quiet && (
          <span className={c.lv} aria-hidden="true">
            {h.level}
          </span>
        )}
      </button>
      {h.teach && !quiet && (
        <>
          <span className={c.sep} aria-hidden="true" />
          <button
            type="button"
            className={c.teach}
            data-teach
            onClick={() => {
              asked.current = true;
              h.teach?.onClick();
            }}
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
            <span>{h.teachLabel}</span>
          </button>
        </>
      )}
      {open && quip && (
        <p className={c.bubble} role="status" aria-live="polite">
          {quip}
        </p>
      )}
    </div>
  );
}
