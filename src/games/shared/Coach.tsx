"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import type { Locale } from "@/lib/i18n";
import ms from "../minesweeper/minesweeper.module.css";
import { Mascot } from "./Mascot";
import type { Hat } from "./profile";
import s from "./shell.module.css";

export type CoachInfo = {
  id: string;
  title: string;
  kicker?: string;
  steps: string[];
  ok?: string;
};

const OK: Record<Locale, string> = {
  en: "Let's play!",
  es: "¡A jugar!",
  pt: "Bora jogar!",
  tr: "Hadi oynayalım!",
  fr: "C'est parti !",
  de: "Los geht's!",
};

const Ctx = createContext<{ coach: CoachInfo | null; locale: Locale }>({
  coach: null,
  locale: "en",
});

/** Every game page hands its "How to play" steps (from the page guide) down to the game. */
export function CoachProvider({
  coach,
  locale,
  children,
}: {
  coach: CoachInfo | null;
  locale: Locale;
  children: ReactNode;
}) {
  return <Ctx.Provider value={{ coach, locale }}>{children}</Ctx.Provider>;
}

/**
 * The round "?" next to a game's help line, and the "How to play" card it opens.
 * The card also opens by itself the first time someone plays the game.
 * A game can pass its own tailored steps; otherwise the page guide's steps are used.
 */
export function CoachHelp({
  coach: own,
  hat,
  hidden,
}: {
  coach?: CoachInfo;
  hat?: Hat;
  hidden?: boolean;
}) {
  const ctx = useContext(Ctx);
  const coach = own ?? ctx.coach;
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const key = coach ? `gl-coach-${coach.id}` : "";
  useEffect(() => {
    setMounted(true);
    if (!key) return;
    try {
      if (!localStorage.getItem(key)) setOpen(true);
    } catch {
      /* storage unavailable */
    }
  }, [key]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  if (!coach) return null;
  const close = () => {
    setOpen(false);
    try {
      localStorage.setItem(key, "1");
    } catch {
      /* storage unavailable */
    }
  };
  return (
    <>
      <button
        type="button"
        className={s.coachBtn}
        onClick={() => setOpen(true)}
        aria-label={
          coach.kicker ? `${coach.kicker}: ${coach.title}` : coach.title
        }
      >
        ?
      </button>
      {mounted &&
        open &&
        !hidden &&
        createPortal(
          <div
            className={`${ms.end} ${s.coachLayer}`}
            role="dialog"
            aria-modal="true"
            aria-label={coach.title}
            onClick={(e) => e.target === e.currentTarget && close()}
          >
            <div className={`${ms.card} ${s.coach}`}>
              <Mascot mood="happy" size={80} hat={hat} />
              {coach.kicker && (
                <span className={s.coachKicker}>{coach.kicker}</span>
              )}
              <h2 className={s.coachTitle}>{coach.title}</h2>
              <ol className={s.coachSteps}>
                {coach.steps.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ol>
              <button
                type="button"
                className={ms.play}
                onClick={close}
                autoFocus
              >
                {coach.ok ?? OK[ctx.locale]}
              </button>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
