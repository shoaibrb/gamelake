"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { chrome } from "./gameStrings";
import { isMusicOn, isMuted, setMusic, setMuted, unlock } from "./sfx";
import { useAudioSync } from "./useAudioSync";
import a from "./audioMenu.module.css";

/** The line under the switches: both start off, and the choice is kept for every game. */
const NOTE: Record<Locale, { both: string; one: string }> = {
  en: { both: "Both start off. Your choice is kept for every game.", one: "Sound starts off. Your choice is kept for every game." },
  es: { both: "Ambos empiezan apagados. Tu elección se guarda para todos los juegos.", one: "El sonido empieza apagado. Tu elección se guarda para todos los juegos." },
  pt: { both: "Os dois começam desligados. Sua escolha vale para todos os jogos.", one: "O som começa desligado. Sua escolha vale para todos os jogos." },
  tr: { both: "İkisi de kapalı başlar. Seçimin tüm oyunlarda geçerli olur.", one: "Ses kapalı başlar. Seçimin tüm oyunlarda geçerli olur." },
  fr: { both: "Les deux sont coupés au départ. Ton choix vaut pour tous les jeux.", one: "Le son est coupé au départ. Ton choix vaut pour tous les jeux." },
  de: { both: "Beides ist zuerst aus. Deine Wahl gilt für alle Spiele.", one: "Der Ton ist zuerst aus. Deine Wahl gilt für alle Spiele." },
  pl: { both: "Oba są na start wyłączone. Twój wybór obowiązuje we wszystkich grach.", one: "Dźwięk jest na start wyłączony. Twój wybór obowiązuje we wszystkich grach." },
  it: { both: "Partono entrambi spenti. La tua scelta vale per tutti i giochi.", one: "Il suono parte spento. La tua scelta vale per tutti i giochi." },
  nl: { both: "Allebei staan eerst uit. Je keuze geldt voor elk spel.", one: "Geluid staat eerst uit. Je keuze geldt voor elk spel." },
  sv: { both: "Båda är avstängda från början. Ditt val gäller i alla spel.", one: "Ljudet är avstängt från början. Ditt val gäller i alla spel." },
  ja: { both: "最初はどちらもオフです。設定はすべてのゲームで保存されます。", one: "サウンドは最初オフです。設定はすべてのゲームで保存されます。" },
  ko: { both: "처음에는 둘 다 꺼져 있어요. 설정은 모든 게임에 저장돼요.", one: "효과음은 처음에 꺼져 있어요. 설정은 모든 게임에 저장돼요." },
};

/**
 * Sound and music for games that draw their own bar (GameShell `noAudio`): one speaker button in the game's HUD that opens a
 * small card with both switches, so they stay inside the game in full screen. Every own-frame game uses this one button
 * (Shoaib, 21 Nov 2026), never separate sound and music buttons. Colours come from the game:
 * --am-bg, --am-ink, --am-muted, --am-line, --am-accent, --am-on on any parent. `track` names the music now playing (a line
 * under Music); `noMusic` is for games with no music at all (Hangman, Gomoku, Pool): the card then has only Sound.
 */
export function AudioMenu({
  locale,
  className,
  track,
  noMusic,
  icon,
}: {
  locale: Locale;
  className: string;
  track?: string;
  noMusic?: boolean;
  /** The game's own speaker drawing (Air Hockey's approved canvas); `silent` = sound and music both off. */
  icon?: (silent: boolean) => ReactNode;
}) {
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
  const silent = muted && (noMusic || !music);
  return (
    <div ref={box} className={a.wrap}>
      <button type="button" className={className} aria-label={noMusic ? t.sound : `${t.sound} · ${t.music}`} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {icon ? icon(silent) : (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {silent ? (
            <path d="M4 9 H8 L13 5 V19 L8 15 H4 Z M17 9 L22 14 M22 9 L17 14" />
          ) : (
            <path d="M4 9 H8 L13 5 V19 L8 15 H4 Z M17 9 C18.5 10.5 18.5 13.5 17 15 M19.5 6.5 C22.5 9.5 22.5 14.5 19.5 17.5" />
          )}
        </svg>
        )}
      </button>
      {open && (
        <div className={a.card} data-am-open role="group" aria-label={noMusic ? t.sound : `${t.sound} · ${t.music}`}>
          <button
            type="button"
            className={a.row}
            role="switch"
            aria-checked={!muted}
            onClick={() => {
              unlock();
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
          {!noMusic && (
          <button
            type="button"
            className={a.row}
            role="switch"
            aria-checked={music}
            onClick={() => {
              unlock();
              setMusic(!music);
              setMusicState(!music);
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 18 V6 L20 4 V16" />
              <circle cx="6.5" cy="18" r="2.5" />
              <circle cx="17.5" cy="16" r="2.5" />
            </svg>
            <span className={a.label}>
              {t.music}
              {track && <small>{track}</small>}
            </span>
            <i className={a.knob} aria-hidden="true" />
          </button>
          )}
          <p className={a.note}>{noMusic ? NOTE[locale].one : NOTE[locale].both}</p>
        </div>
      )}
    </div>
  );
}
