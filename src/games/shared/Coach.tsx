"use client";

import { peekPlayLink } from "./playLink";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { useSwipeDown } from "@/lib/useSwipeDown";
import type { Locale } from "@/lib/i18n";
import ms from "../minesweeper/minesweeper.module.css";
import type { Hat } from "./profile";
import { useGameDeal } from "./SponsorContext";
import { PRESENTED, SPONSOR_LOGO_ALT } from "./SponsorMark";
import s from "./shell.module.css";
import { AUDIO_WORDS } from "./audioWords";
import { AUDIO_EVENT, isMusicOn, isMuted, setMusic, setMuted, sfx, unlock } from "./sfx";

/** The card's content: the game's name and its three short quick-start lines (src/content/quickstart.ts). */
export type CoachInfo = {
  id: string;
  title: string;
  /** The small label above the name ("How to play"). */
  kicker?: string;
  steps: string[];
};

const PLAY: Record<Locale, string> = {
  en: "Play",
  es: "Jugar",
  pt: "Jogar",
  tr: "Oyna",
  fr: "Jouer",
  de: "Spielen",
  it: "Gioca",
  pl: "Graj",
  nl: "Speel",
  sv: "Spela",
  ja: "遊ぶ",
  ko: "시작",
};

const FULL_RULES: Record<Locale, string> = {
  en: "Full rules",
  es: "Reglas completas",
  pt: "Regras completas",
  tr: "Tüm kurallar",
  fr: "Règles complètes",
  de: "Alle Regeln",
  it: "Regole complete",
  pl: "Pełne zasady",
  nl: "Volledige regels",
  sv: "Alla regler",
  ja: "ルール全文",
  ko: "전체 규칙",
};

/** The id of the game page's "How to play" guide section (set in GameView), where "Full rules" scrolls to. */
const RULES_ID = "how-to-play";
/** Window event that opens the card again (see openCoach). */
const OPEN_EVENT = "gl-coach-open";

/** Opens the "How to play" card of the game on the page again, e.g. from a help button in the game frame. */
export function openCoach() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

const Ctx = createContext<{ coach: CoachInfo | null; locale: Locale }>({
  coach: null,
  locale: "en",
});

/** Every game page hands its quick-start lines down to the game (GameBody). */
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

/** "Presented by [logo]" in one slim line at the foot of the card, when the game's deal has the chip on. */
function CoachSponsor({ locale }: { locale: Locale }) {
  const deal = useGameDeal();
  const logo = deal?.chip ? deal.brand : undefined;
  if (!logo?.src) return null;
  const inner = (
    <>
      <span>{logo.tag || PRESENTED[locale]}</span>
      {/* eslint-disable-next-line @next/next/no-img-element -- sponsor picture served by the API */}
      <img src={logo.src} alt={SPONSOR_LOGO_ALT[locale]} />
    </>
  );
  return logo.url ? (
    <a className={s.coachSponsor} href={logo.url} target="_blank" rel="sponsored noopener">
      {inner}
    </a>
  ) : (
    <span className={s.coachSponsor}>{inner}</span>
  );
}

/**
 * The short "How to play" card that opens by itself the first time someone plays a game
 * (once per game: `gl-coach-<id>`): the game's name, at most three short lines, Play, and a
 * "Full rules" link to the page guide under the game. It never scrolls.
 */
export function CoachHelp({
  coach: own,
  hidden,
}: {
  coach?: CoachInfo;
  /** Passed by the game frame; the card no longer draws Hops. */
  hat?: Hat;
  hidden?: boolean;
}) {
  const ctx = useContext(Ctx);
  const coach = own ?? ctx.coach;
  const locale = ctx.locale;
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [hasRules, setHasRules] = useState(false);
  const card = useRef<HTMLDivElement>(null);
  const back = useRef<Element | null>(null);
  const titleId = useId();
  const key = coach ? `gl-coach-${coach.id}` : "";
  // sound and music start off; the two small switches under Play turn them on (for every game)
  const [snd, setSnd] = useState(false);
  const [mus, setMus] = useState(false);
  useEffect(() => {
    const sync = () => {
      setSnd(!isMuted());
      setMus(isMusicOn());
    };
    sync();
    window.addEventListener(AUDIO_EVENT, sync);
    return () => window.removeEventListener(AUDIO_EVENT, sync);
  }, []);

  useEffect(() => {
    setMounted(true);
    if (!key) return;
    try {
      // a Together link (?play=…) and an invite (?table=…) go straight to the online card: a friend opening a link wants the
      // table, and the card hid it (it opens on their next visit instead)
      const invited = new URLSearchParams(window.location.search).has("table");
      if (!localStorage.getItem(key) && !peekPlayLink() && !invited) setOpen(true);
    } catch {
      /* storage unavailable */
    }
  }, [key]);

  useEffect(() => {
    if (!key) return;
    const reopen = () => {
      back.current = document.activeElement;
      setOpen(true);
    };
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, [key]);

  useEffect(() => {
    if (!open) return;
    // embeds and pages without a guide have nowhere to scroll to
    setHasRules(!!document.getElementById(RULES_ID));
  }, [open]);

  const close = useCallback(
    (restoreFocus = true) => {
      setOpen(false);
      try {
        localStorage.setItem(key, "1");
      } catch {
        /* storage unavailable */
      }
      const el = back.current;
      back.current = null;
      if (restoreFocus && el instanceof HTMLElement && el.isConnected) el.focus();
    },
    [key],
  );

  // While the card is open it has the keyboard: Escape closes it, Tab stays inside it, and no key reaches the
  // game underneath (arrows would move 2048's tiles, Escape would pause Pinball); Enter and Space still press the
  // focused button. One listener for as long as the card is open, in the capture phase: games re-render every
  // frame, and a listener swapped during a key event would miss it.
  useEffect(() => {
    if (!open || hidden) return;
    const onKey = (e: KeyboardEvent) => {
      e.stopPropagation();
      if (e.key === "Escape") {
        close();
        return;
      }
      if (e.key !== "Tab" || !card.current) return;
      const items = card.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const at = document.activeElement;
      if (e.shiftKey ? at === first || !card.current.contains(at) : at === last || !card.current.contains(at)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [open, hidden, close]);

  // swipe the card down to close it, like every sheet
  useSwipeDown(card, () => close(), mounted && open && !hidden);

  if (!coach) return null;

  const fullRules = () => {
    close(false);
    const el = document.getElementById(RULES_ID);
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" });
    el.focus({ preventScroll: true });
  };

  const steps = coach.steps.slice(0, 3);
  const sponsor = <CoachSponsor locale={locale} />;

  return (
    <>
      {mounted &&
        open &&
        !hidden &&
        createPortal(
          <div
            className={`${ms.end} ${s.coachLayer}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            onClick={(e) => e.target === e.currentTarget && close()}
          >
            <div ref={card} className={s.coach} data-coach={coach.id}>
              <div>
                {coach.kicker && <p className={s.coachKicker}>{coach.kicker}</p>}
                <h2 id={titleId} className={s.coachTitle}>
                  {coach.title}
                </h2>
              </div>
              <ol className={s.coachSteps} role="list">
                {steps.map((x, i) => (
                  <li key={i}>
                    <span className={s.coachNum} aria-hidden="true">
                      {i + 1}
                    </span>
                    <span>{x}</span>
                  </li>
                ))}
              </ol>
              <button type="button" className={s.coachPlay} onClick={() => close()} autoFocus>
                {PLAY[locale]}
              </button>
              <div className={s.coachAudio}>
                <button
                  type="button"
                  className={s.coachAudioBtn}
                  aria-pressed={snd}
                  aria-label={AUDIO_WORDS[locale].sound}
                  title={AUDIO_WORDS[locale].sound}
                  onClick={() => {
                    unlock();
                    setMuted(snd);
                    if (!snd) sfx.flag();
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={snd ? "M4 9 H8 L13 5 V19 L8 15 H4 Z M17 9 C18.5 10.5 18.5 13.5 17 15 M19.5 6.5 C22.5 9.5 22.5 14.5 19.5 17.5" : "M4 9 H8 L13 5 V19 L8 15 H4 Z M17 9 L22 14 M22 9 L17 14"} />
                  </svg>
                </button>
                <button
                  type="button"
                  className={s.coachAudioBtn}
                  aria-pressed={mus}
                  aria-label={AUDIO_WORDS[locale].music}
                  title={AUDIO_WORDS[locale].music}
                  onClick={() => setMusic(!mus)}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M9 18 V6 L20 4 V16" />
                    <circle cx="6.5" cy="18" r="2.5" />
                    <circle cx="17.5" cy="16" r="2.5" />
                    {!mus && <path d="M3 3 L21 21" />}
                  </svg>
                </button>
              </div>
              <div className={s.coachFoot}>
                {hasRules && (
                  <a
                    className={s.coachRules}
                    href={`#${RULES_ID}`}
                    onClick={(e) => {
                      e.preventDefault();
                      fullRules();
                    }}
                  >
                    {FULL_RULES[locale]}
                  </a>
                )}
                {sponsor}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
