"use client";

/**
 * The cozy-look games' own frame (Word Guess, Mahjong, 2048, Water Sort; Shoaib approved the start, end and full-screen mockups on the
 * "Cozy game revamps" canvas, 18 Nov 2026): like Hangman and Gomoku the game fills the shell's stage edge to edge and draws its own bar
 * (menu, stats, sound, music, Hops, full screen), its own start card and its own end card. Each game sets the look with CSS variables
 * (`--cz-*`) on a class of its own, passed as `look`.
 */

import { useCallback, useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import type { Locale } from "@/lib/i18n";
import type { EndParts } from "../GameShell";
import { HopChip } from "../HopChip";
import { isMusicOn, isMuted, setMusic, setMuted, unlock } from "../sfx";
import { useAudioSync } from "../useAudioSync";
import { COZY } from "./strings";
import cz from "./cozy.module.css";

export { cz, COZY };

/** Whether the page's full screen is on (PlayerFrame puts `gl-full` on <html>). */
function useFull(): boolean {
  const [full, setFull] = useState(false);
  useEffect(() => {
    const html = document.documentElement;
    const on = () => setFull(html.classList.contains("gl-full"));
    on();
    const mo = new MutationObserver(on);
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);
  return full;
}

/** The room a board has: the body's content box, measured whenever it changes (the root has a fixed height, so this never jitters). */
export function useBoxSize(ref: RefObject<HTMLElement | null>, ready = true) {
  const [size, setSize] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const cs = getComputedStyle(el);
      const w = Math.floor(el.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0));
      const h = Math.floor(el.clientHeight - (parseFloat(cs.paddingTop) || 0) - (parseFloat(cs.paddingBottom) || 0));
      setSize((s) => (s.w === w && s.h === h ? s : { w, h }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("gl-relayout", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("gl-relayout", measure);
    };
  }, [ref, ready]);
  return size;
}

/**
 * Full screen, sound and music for the game's own bar. In full screen the root takes exactly the stage's height (the whole screen):
 * the shell stops scaling it (`data-gl-whole`) and its own bar and Hops' line are hidden by `cz.look`.
 */
export function useCozy() {
  const full = useFull();
  const rootRef = useRef<HTMLDivElement>(null);
  const [fullH, setFullH] = useState<number | null>(null);
  const [muted, setMutedState] = useState(true);
  const [music, setMusicState] = useState(false);
  useAudioSync(setMutedState, setMusicState);
  useEffect(() => {
    setMutedState(isMuted());
    setMusicState(isMusicOn());
  }, []);
  useEffect(() => {
    if (!full) {
      setFullH(null);
      return;
    }
    const measure = () => {
      const stage = rootRef.current?.closest("[data-gl-stage]") as HTMLElement | null;
      setFullH(Math.max(320, Math.floor(stage?.clientHeight ?? window.innerHeight)));
    };
    measure();
    const raf = requestAnimationFrame(measure);
    window.addEventListener("resize", measure);
    window.visualViewport?.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", measure);
      window.visualViewport?.removeEventListener("resize", measure);
    };
  }, [full]);
  const toggleSound = useCallback(() => {
    unlock();
    setMuted(!isMuted());
    setMutedState(isMuted());
  }, []);
  const toggleMusic = useCallback(() => {
    unlock();
    setMusic(!isMusicOn());
    setMusicState(isMusicOn());
  }, []);
  const toggleFull = useCallback(() => {
    window.dispatchEvent(new Event(document.documentElement.classList.contains("gl-full") ? "gl-want-exit" : "gl-want-full"));
  }, []);
  return {
    full,
    rootRef,
    rootProps: {
      ref: rootRef,
      "data-gl-whole": full || undefined,
      style: full && fullH ? { height: fullH } : undefined,
    },
    muted,
    music,
    toggleSound,
    toggleMusic,
    toggleFull,
  };
}

const icon = (d: ReactNode, size = 20) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
);
export const ICONS = {
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  soundOn: <path d="M4 9H8L13 5V19L8 15H4ZM17 9C18.5 10.5 18.5 13.5 17 15M19.5 6.5C22.5 9.5 22.5 14.5 19.5 17.5" />,
  soundOff: <path d="M4 9H8L13 5V19L8 15H4ZM17 9L22 14M22 9L17 14" />,
  music: (
    <>
      <path d="M9 18V6l11-2v12" />
      <circle cx="6.5" cy="18" r="2.5" />
      <circle cx="17.5" cy="16" r="2.5" />
    </>
  ),
  musicOff: (
    <>
      <path d="M9 18V6l11-2v12" />
      <circle cx="6.5" cy="18" r="2.5" />
      <circle cx="17.5" cy="16" r="2.5" />
      <path d="M3 3L21 21" />
    </>
  ),
  full: <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />,
  exitFull: <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />,
  cal: (
    <>
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M4 10h16M9 3v4M15 3v4" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M16 14c2.8 0 5 2.2 5 5" />
    </>
  ),
  play: <path d="M7 4l13 8-13 8z" fill="currentColor" />,
};
export const Icon = ({ d, size }: { d: ReactNode; size?: number }) => icon(d, size);

/** The game's own bar: menu (back to the start card) with the mode, the game's stats, then sound, music, Hops and full screen. */
export function CozyBar({
  locale,
  title,
  mode,
  onMenu,
  stats,
  ctl,
}: {
  locale: Locale;
  title: string;
  /** The mode being played; with `onMenu` it becomes a pill that goes back to the start card. */
  mode?: string;
  onMenu?: () => void;
  stats?: ReactNode;
  ctl: ReturnType<typeof useCozy>;
}) {
  const t = COZY[locale];
  return (
    <header className={cz.bar}>
      <div className={cz.brand}>
        {onMenu ? (
          <button type="button" className={cz.tool} onClick={onMenu} aria-label={t.menu} title={t.menu}>
            {icon(ICONS.menu)}
          </button>
        ) : null}
        <div className={cz.titles}>
          <span className={cz.title}>{title}</span>
          {mode && <span className={cz.mode}>{mode}</span>}
        </div>
      </div>
      {stats && <div className={cz.stats}>{stats}</div>}
      <div className={cz.tools}>
        <button type="button" className={cz.tool} onClick={ctl.toggleSound} aria-pressed={!ctl.muted} aria-label={t.sound} title={t.sound}>
          {icon(ctl.muted ? ICONS.soundOff : ICONS.soundOn)}
        </button>
        <button type="button" className={`${cz.tool} ${cz.wide}`} onClick={ctl.toggleMusic} aria-pressed={ctl.music} aria-label={t.music} title={t.music}>
          {icon(ctl.music ? ICONS.music : ICONS.musicOff)}
        </button>
        <HopChip className={cz.hop} quiet />
        <button type="button" className={cz.tool} onClick={ctl.toggleFull} aria-label={ctl.full ? t.exitFull : t.full} title={ctl.full ? t.exitFull : t.full}>
          {icon(ctl.full ? ICONS.exitFull : ICONS.full)}
        </button>
      </div>
    </header>
  );
}

/** One number in the bar. */
export function CozyStat({ label, value, sub }: { label: string; value: ReactNode; sub?: ReactNode }) {
  return (
    <div className={cz.stat} title={label}>
      <b>
        {value}
        {sub}
      </b>
      <span>{label}</span>
    </div>
  );
}

export type CozyCard = { id: string; icon: ReactNode; title: string; sub: string; badge?: string; onClick: () => void };

/** The start card: the game's name and art, how hard, the daily / online cards and Play. */
export function CozyStart({
  locale,
  kicker,
  title,
  blurb,
  hero,
  diffs,
  diff,
  onDiff,
  diffLabel,
  cards,
  extra,
  playLabel,
  onPlay,
}: {
  locale: Locale;
  kicker: string;
  title: ReactNode;
  blurb: string;
  hero?: ReactNode;
  diffs?: { id: string; label: string; sub?: string; art?: ReactNode }[];
  diff?: string;
  onDiff?: (id: string) => void;
  /** The picker's label when it isn't a difficulty (Apple Game: Mode). */
  diffLabel?: string;
  cards: CozyCard[];
  /** Anything the game adds under the difficulty (Water Sort's look picker). */
  extra?: ReactNode;
  playLabel?: string;
  onPlay: () => void;
}) {
  const t = COZY[locale];
  return (
    <div className={cz.start}>
      <div className={cz.startHead}>
        <span className={cz.kicker}>{kicker}</span>
        <h2 className={cz.startTitle}>{title}</h2>
        <p className={cz.blurb}>{blurb}</p>
        {hero && <div className={cz.hero}>{hero}</div>}
      </div>
      <div className={cz.startPick}>
        {diffs && diffs.length > 0 && (
          <>
            <span className={cz.label}>{diffLabel ?? t.howHard}</span>
            <div className={cz.diffs} role="radiogroup" aria-label={diffLabel ?? t.howHard}>
              {diffs.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  role="radio"
                  aria-checked={diff === d.id}
                  className={cz.diff}
                  data-on={diff === d.id || undefined}
                  onClick={() => onDiff?.(d.id)}
                >
                  {d.art}
                  <b>{d.label}</b>
                  {d.sub && <small>{d.sub}</small>}
                </button>
              ))}
            </div>
          </>
        )}
        {extra}
        {cards.map((c) => (
          <button key={c.id} type="button" className={cz.card} onClick={c.onClick}>
            <span className={cz.cardIcon} data-k={c.id}>
              {c.icon}
            </span>
            <span className={cz.cardText}>
              <b>{c.title}</b>
              <small>{c.sub}</small>
            </span>
            {c.badge && <span className={cz.cardBadge}>{c.badge}</span>}
          </button>
        ))}
        <button type="button" className={cz.go} onClick={onPlay}>
          {icon(ICONS.play, 16)}
          {playLabel ?? t.play}
        </button>
      </div>
    </div>
  );
}

/**
 * The end card in the game's look (GameShell's `endSkin`): kicker, an optional stamp, the title, stars, the game's own lines
 * (`extra`), three numbers, then the shell's XP pills, rewards, the primary button and the secondary + share row, and the foot.
 */
export function cozyEnd(o: { kicker: string; stamp?: ReactNode; extra?: (p: EndParts) => ReactNode }) {
  const CozyEnd = (p: EndParts) => {
    const { end } = p;
    return (
      <div className={cz.endCard} data-result={end.result}>
        {o.stamp && <div className={cz.stamp}>{o.stamp}</div>}
        {end.stars !== undefined && (
          <div className={cz.stars} aria-hidden="true">
            {[1, 2, 3].map((k) => (
              <svg key={k} viewBox="0 0 24 24" data-on={k <= (end.stars ?? 0) || undefined}>
                <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.3l-5.9 3.2 1.2-6.5L2.5 9.4l6.6-.9z" />
              </svg>
            ))}
          </div>
        )}
        <span className={cz.kicker}>{o.kicker}</span>
        <h2 className={cz.endTitle}>{end.title}</h2>
        {end.body && <p className={cz.endBody}>{end.body}</p>}
        {o.extra?.(p)}
        {end.cells.length > 0 && (
          <dl className={cz.cells}>
            {end.cells.slice(0, 3).map((c) => (
              <div key={c.label}>
                <dd>{c.value}</dd>
                <dt>{c.label}</dt>
              </div>
            ))}
          </dl>
        )}
        <div className={cz.badges}>{p.badges}</div>
        {p.rewards}
        {p.goal && <p className={cz.goal}>{p.goal}</p>}
        <button type="button" className={cz.go} onClick={end.primary.onClick} autoFocus>
          {end.primary.label}
        </button>
        <div className={cz.endRow}>
          {end.secondary && (
            <button type="button" className={cz.ghost} onClick={end.secondary.onClick}>
              {end.secondary.label}
            </button>
          )}
          <span className={cz.share}>{p.share}</span>
        </div>
        <div className={cz.foot}>{p.foot}</div>
      </div>
    );
  };
  return CozyEnd;
}
