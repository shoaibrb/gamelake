"use client";

/**
 * The cozy-look games' own frame (Word Guess, Mahjong, 2048, Water Sort; Shoaib approved the start, end and full-screen mockups on the
 * "Cozy game revamps" canvas, 18 Nov 2026): like Hangman and Gomoku the game fills the shell's stage edge to edge and draws its own bar
 * (menu, stats, sound, music, Hops, full screen), its own start card and its own end card. Each game sets the look with CSS variables
 * (`--cz-*`) on a class of its own, passed as `look`.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";
import { DndEye } from "../DndEye";
import type { Locale } from "@/lib/i18n";
import type { EndParts } from "../GameShell";
import { HopChip } from "../HopChip";
import { AudioMenu } from "../AudioMenu";
import { COZY } from "./strings";
import cz from "./cozy.module.css";
import { useFull, useFullHeight } from "../edgeFrame";
import { MenuClose, useBlockGameKeys } from "../MenuClose";

export { cz, COZY };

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
 * Full screen for the game's own bar (sound and music are the shared AudioMenu in the bar). In full screen the root takes exactly the stage's height (the whole screen):
 * the shell stops scaling it (`data-gl-whole`) and its own bar and Hops' line are hidden by `cz.look`.
 */
export function useCozy() {
  const full = useFull();
  const rootRef = useRef<HTMLDivElement>(null);
  // follows the stage itself, not just window resizes: an iPhone turned sideways fires resize before the page re-lays out,
  // and a height read then kept the upright one (Cinder Cove, Huddle Up and the Dash showed only their sky, 21 Nov 2026)
  const fullH = useFullHeight(rootRef, full);
  // on the page (not full screen), a button that swaps the screen (Start, Play, Next level) can leave the game's top above the
  // window: the new screen is shorter and the page stays scrolled. Bring the game's top back into view (21 Nov 2026: on phones the
  // first card of a couples game opened with its bar and "Player 1, your answer" off screen)
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (document.documentElement.classList.contains("gl-full")) return;
      const btn = (e.target as Element | null)?.closest?.("button");
      if (!btn || !rootRef.current?.contains(btn)) return;
      setTimeout(() => {
        if (btn.isConnected || !rootRef.current) return;
        if (rootRef.current.getBoundingClientRect().top < -4) rootRef.current.scrollIntoView({ block: "start", behavior: "smooth" });
      }, 120);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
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
  lock: (
    <>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </>
  ),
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
  track,
  noMusic,
  slot,
}: {
  locale: Locale;
  title: string;
  /** Online: where the table's score, reactions, chat and menu go (OnlineBar `plates`), before the sound button. */
  slot?: (el: HTMLElement | null) => void;
  /** The mode being played; with `onMenu` it becomes a pill that goes back to the start card. */
  mode?: string;
  onMenu?: () => void;
  stats?: ReactNode;
  ctl: ReturnType<typeof useCozy>;
  /** The music this game plays, named in the sound card (Water Sort's looks). */
  track?: string;
  /** A game without music (word games, thinking games): the sound card shows Sound only. */
  noMusic?: boolean;
}) {
  const t = COZY[locale];
  return (
    <header className={cz.bar} data-gl-bar>
      <div className={cz.brand}>
        {onMenu ? (
          <button type="button" className={cz.tool} data-gl-menu-btn="" onClick={onMenu} aria-label={t.menu} title={t.menu}>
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
        {slot && <span ref={slot} className={cz.olTools} data-room-online="" />}
        <AudioMenu locale={locale} className={cz.tool} track={track} noMusic={noMusic} />
        <HopChip className={cz.hop} quiet />
        <DndEye locale={locale} className={cz.tool} />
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

/** `stay`: the card changes the start card itself (Shogi's puzzle menu), so it doesn't leave the game behind it. */
export type CozyCard = { id: string; icon: ReactNode; title: string; sub: string; badge?: string; onClick: () => void; stay?: boolean };

/** A start card laid over a game in progress (opened from Menu): ✕ / Escape go back to it; any real choice first leaves it. */
export type PeekProps = { onClose?: () => void; onLeave?: () => void };

/**
 * Menu without losing the game (Shoaib, 22 Nov 2026): Menu opens the start card OVER the game, which stays as it is. ✕ and
 * Escape close the card; Play or a card first runs the game's own `toMenu` (leave the table, clear timers) and then the choice.
 * `playing` = a game is on screen (the card shuts by itself when that ends).
 */
export function useMenuPeek(playing: boolean, toMenu: () => void) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!playing) setOn(false);
  }, [playing]);
  const leave = useRef(toMenu);
  leave.current = toMenu;
  const live = on && playing;
  return {
    on: live,
    open: () => setOn(true),
    close: () => setOn(false),
    props: (live
      ? {
          onClose: () => setOn(false),
          onLeave: () => {
            setOn(false);
            leave.current();
          },
        }
      : {}) as PeekProps,
  };
}

/** The layer that holds a peeked start card: over the game, under the bar, the game blurred behind it. */
export function CozyPeek({
  children,
  onClose,
  closeOnButton,
  locale,
}: {
  children: ReactNode;
  /** For a layer that isn't a CozyStart (a level list): its own ✕. */
  onClose?: () => void;
  /** Any button in it (a level) is a choice that closes the layer. */
  closeOnButton?: boolean;
  locale?: Locale;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState(0);
  useBlockGameKeys(true, ref);
  useEffect(() => {
    const el = ref.current;
    const root = el?.parentElement;
    const bar = root?.querySelector(":scope > header");
    if (!el || !root || !bar) return;
    const measure = () => setTop(Math.round(bar.getBoundingClientRect().bottom - root.getBoundingClientRect().top));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(bar);
    ro.observe(root);
    return () => ro.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={cz.peek}
      style={{ top }}
      onKeyDown={(e) => e.stopPropagation()}
      onClick={
        closeOnButton && onClose
          ? (e) => {
              const b = (e.target as Element).closest("button");
              if (b && !b.disabled && !b.hasAttribute("data-menu-close")) onClose();
            }
          : undefined
      }
    >
      <div className={cz.peekIn}>
        {onClose && <MenuClose locale={locale ?? "en"} className={cz.close} onClose={onClose} />}
        {children}
      </div>
    </div>
  );
}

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
  loading,
  cardRow,
  noPlay,
  onClose,
  onLeave,
}: PeekProps & {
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
  /** 0–1 while something Play needs is still downloading (the game's data): the button fills; null/undefined = ready. */
  loading?: number | null;
  /** On narrow cards the cards sit side by side as small tiles (title only), so a game with several keeps Play in view. */
  cardRow?: boolean;
  /** The game's `extra` already holds every way to start (a pair card's Play here): no second Play button. */
  noPlay?: boolean;
}) {
  const t = COZY[locale];
  const act = (fn: () => void, stay?: boolean) => () => {
    if (!stay) onLeave?.();
    fn();
  };
  return (
    <div className={cz.start} data-peek={onClose ? true : undefined}>
      {onClose && <MenuClose locale={locale} className={cz.close} onClose={onClose} />}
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
        {(() => {
          const list = cards.map((c) => (
            <button key={c.id} type="button" className={cz.card} onClick={act(c.onClick, c.stay)}>
              <span className={cz.cardIcon} data-k={c.id}>
                {c.icon}
              </span>
              <span className={cz.cardText}>
                <b>{c.title}</b>
                <small>{c.sub}</small>
              </span>
              {c.badge && <span className={cz.cardBadge}>{c.badge}</span>}
            </button>
          ));
          return cardRow && cards.length > 1 ? <div className={cz.cardRow}>{list}</div> : list;
        })()}
        {!noPlay && <button
          type="button"
          className={loading != null ? `${cz.go} gl-fill` : cz.go}
          style={loading != null ? ({ "--p": loading } as CSSProperties) : undefined}
          data-gl-play=""
          onClick={act(onPlay)}
        >
          {icon(ICONS.play, 16)}
          {playLabel ?? t.play}
        </button>}
      </div>
    </div>
  );
}

/**
 * The end card in the game's look (GameShell's `endSkin`): kicker, an optional stamp, the title, stars, the game's own lines
 * (`extra`), three numbers, then the shell's XP pills, rewards, the primary button and the secondary + share row, and the foot.
 */
export function cozyEnd(o: {
  kicker: string;
  stamp?: ReactNode;
  extra?: (p: EndParts) => ReactNode;
  /** Wide games: the card splits in two on any landscape screen up to 900 px tall and tightens further on short ones, so it
   * fits without scrolling (`data-split` rules in cozy.module.css). */
  split?: boolean;
}) {
  const CozyEnd = (p: EndParts) => {
    const { end } = p;
    return (
      <div className={cz.endCard} data-result={end.result} data-split={o.split || undefined}>
        {/* two halves (display: contents normally): side by side on a short sideways screen, so the card fits it */}
        <div className={cz.endMain}>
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
                  {/* a word value (a rank, a name) gets a smaller size so it never breaks mid-word */}
                  <dd className={String(c.value).length > 6 && /\p{L}{5}/u.test(String(c.value)) ? cz.long : undefined}>{c.value}</dd>
                  <dt>{c.label}</dt>
                </div>
              ))}
            </dl>
          )}
          <div className={cz.badges}>{p.badges}</div>
        </div>
        <div className={cz.endActs}>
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
      </div>
    );
  };
  return CozyEnd;
}
