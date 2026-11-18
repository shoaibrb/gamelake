"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { chrome } from "./gameStrings";
import { isMusicOn, isMuted, setMusic, setMuted } from "./sfx";
import { useAudioSync } from "./useAudioSync";
import a from "./audioMenu.module.css";

/**
 * Sound and music for games that draw their own bar (GameShell `noAudio`): one speaker button in the game's HUD that opens a
 * small card with both switches, so they stay inside the game in full screen. Colours come from the game:
 * --am-bg, --am-ink, --am-muted, --am-line, --am-accent, --am-on on any parent.
 */
export function AudioMenu({ locale, className }: { locale: Locale; className: string }) {
  const t = chrome(locale);
  const [open, setOpen] = useState(false);
  const [muted, setMutedState] = useState(true);
  const [music, setMusicState] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useAudioSync(setMutedState, setMusicState);
  useEffect(() => {
    setMutedState(isMuted());
    setMusicState(isMusicOn());
  }, []);
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", key);
    };
  }, [open]);
  const silent = muted && !music;
  return (
    <div ref={box} className={a.wrap}>
      <button type="button" className={className} aria-label={`${t.sound} · ${t.music}`} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {silent ? (
            <path d="M4 9 H8 L13 5 V19 L8 15 H4 Z M17 9 L22 14 M22 9 L17 14" />
          ) : (
            <path d="M4 9 H8 L13 5 V19 L8 15 H4 Z M17 9 C18.5 10.5 18.5 13.5 17 15 M19.5 6.5 C22.5 9.5 22.5 14.5 19.5 17.5" />
          )}
        </svg>
      </button>
      {open && (
        <div className={a.card} role="group" aria-label={`${t.sound} · ${t.music}`}>
          <button
            type="button"
            className={a.row}
            role="switch"
            aria-checked={!muted}
            onClick={() => {
              setMuted(!muted);
              setMutedState(!muted);
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 9 H8 L13 5 V19 L8 15 H4 Z M17 9 C18.5 10.5 18.5 13.5 17 15" />
            </svg>
            <span>{t.sound}</span>
            <i className={a.knob} aria-hidden="true" />
          </button>
          <button
            type="button"
            className={a.row}
            role="switch"
            aria-checked={music}
            onClick={() => {
              setMusic(!music);
              setMusicState(!music);
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 18 V6 L20 4 V16" />
              <circle cx="6.5" cy="18" r="2.5" />
              <circle cx="17.5" cy="16" r="2.5" />
            </svg>
            <span>{t.music}</span>
            <i className={a.knob} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
