"use client";

import { useEffect } from "react";
import { AUDIO_EVENT, isMusicOn, isMuted } from "./sfx";

/** Keeps a game's sound and music buttons in step when they are switched somewhere else (the How to play card). */
export function useAudioSync(setMuted: (v: boolean) => void, setMusic: (v: boolean) => void) {
  useEffect(() => {
    const sync = () => {
      setMuted(isMuted());
      setMusic(isMusicOn());
    };
    window.addEventListener(AUDIO_EVENT, sync);
    return () => window.removeEventListener(AUDIO_EVENT, sync);
  }, [setMuted, setMusic]);
}
