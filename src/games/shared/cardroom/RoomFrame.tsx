"use client";

/**
 * The card games' own frame (Shoaib approved the "Card games: own frame" canvas, 21 Nov 2026).
 * GameShell draws it for any game that passes `room`: a walnut bar (Menu, Hops,
 * the game's name and mode, its stats, its actions, the one sound button with the table's own track, full screen), the start card
 * (how hard, the daily deal, online / challenge, Play) over the dealt table, the table itself in a wooden rail on the game's own felt,
 * and the end card in the same wood and brass. The games keep their modes, stats and buttons; this only places them.
 */

import { inkOn } from "@/lib/contrast";
import { peekPlayLink } from "../playLink";
import { DndEye } from "../DndEye";
import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";
import type { Locale } from "@/lib/i18n";
import type { EndParts } from "../GameShell";
import { AudioMenu } from "../AudioMenu";
import { HopChip } from "../HopChip";
import { addFontCss } from "../fontLink";
import { setMusicTrack } from "../sfx";
import { COZY, cozyEnd, Icon, ICONS, useCozy } from "../cozy/Cozy";
import { toggleFull, useSideways, useUprightPhone } from "../edgeFrame";
import { lockLandscape, TurnSideways } from "../TurnSideways";
import { MenuClose, useBlockGameKeys } from "../MenuClose";
import type { RoomId } from "./rooms";
import { useRoomData, type RoomData } from "../scenePack";

/** The Christmas pages' pine felt (same as rooms.ts XMAS_FELT, kept here so pages don't load the rooms table). */
const XMAS_FELT: [string, string] = ["#2c6b45", "#123323"];
import { ROOM_STRINGS } from "./strings";
import type { MusicTrack } from "../sfx";
import { lazyTrack } from "../lazyTrack";
import r from "./room.module.css";
import { TurnExit } from "../TurnExit";
import { useTurnHeld } from "../turnHold";
import { RoomSlotsContext } from "../roomSlots";

export { r as roomCss };

export type RoomSpec = {
  id: RoomId;
  /** Extra words after the mode in the bar's subtitle ("to 100 · boneyard 14"); the game's live state, so it may change. */
  modeSub?: string;
  /** The game's name, in the page's language. */
  title: string;
  /** The game's `below` (Undo, New game …) goes in the bar instead of under the table (the patience games). */
  barBelow?: boolean;
  /** A Christmas page: the festive felt. */
  xmas?: boolean;
  /** The game's own setup choices (players, game length …), shown on the start card under How hard. */
  options?: RoomOption[];
  /** Deals with the picked mode and options (the games with a setup step); without it Play switches mode. */
  onPlay?: (mode: string) => void;
  /** A hand is going: Play with the same mode and options just goes back to it. */
  inPlay?: boolean;
  /** The game wants its setup (after New game, or at the end of a match): the start card opens. */
  ask?: boolean | number;
  /** A board game (Chess, Ludo …): "Daily puzzle" wording, and its own upright card covers sideways phones. */
  board?: boolean;
  /** The start card's picture when it isn't the game's cover (Bingo's festive and caller pages). */
  icon?: string;
  /** A dice game: the daily card says "Daily dice". */
  dice?: boolean;
  /** The label over the mode tiles when they aren't difficulties (Christmas Quiz: Solo / Party under "Players"). */
  modesLabel?: string;
  /** Other modes shown as side cards (with a line under the name) instead of How hard tiles (Bingo's Caller). */
  /** The game's field IS the table (Table Tennis 3D, Ping Pong): no wooden rail, rounded felt or outline round it, so nothing
   *  boxes the game in inside the frame (Shoaib, 22 Nov 2026: "the game is the container"). */
  flat?: boolean;
  /** Phones play it sideways only (Okey's 15-column rack): an upright phone gets the turn-sideways card while playing, Play
   *  goes full screen on a phone and full screen locks landscape where the browser allows it (Shoaib, 23 Nov 2026). */
  landscape?: boolean;
  /** No bar strip (4 in a Row, Shoaib approved its canvas 30 Nov 2026): the bar's round buttons float over the game's corners and
   *  its stats sit in the top middle; the name stays for screen readers only. The game leaves room for them at its top. */
  floatBar?: boolean;
  /** The game puts Hops' face in its own HUD (Minesweeper's console between the counters): the bar shows none. */
  hopInGame?: boolean;
  sides?: { id: string; sub: string; /** the card's icon: SVG shapes on a 24 × 24 stroked grid (like ICONS); people by default */ icon?: ReactNode }[];
  /** The game draws its own start screen on the game itself (Dominoes, Shoaib approved 30 Nov 2026, like Street Football and
   *  Rooftop Scramble): no bar and no card while it shows. Without it the room's start card shows as before. */
  startScreen?: (api: RoomStartApi) => ReactNode;
};
/** What a game's own start screen gets from the frame: the difficulty pick, Play, the online card, Menu's way back. */
export type RoomStartApi = {
  modes: { id: string; label: string }[];
  pick: string;
  choose: (id: string) => void;
  play: () => void;
  /** null: no online mode here (embeds, no table server) */
  goOnline: (() => void) | null;
  /** null: no "2 players on this device" mode */
  goTwo: (() => void) | null;
  /** opened from Menu over a hand in progress: show a ✕ back to it */
  peek: boolean;
  close: () => void;
  full: boolean;
  toggleFull: () => void;
};
/** `locked` = why an item can't be picked yet (a reward look: "Level 8"); the tile shows it and stays shut. */
export type RoomOption = { label: string; items: { id: string; label: string; locked?: string }[]; value: string; onPick: (id: string) => void };

type Mode = { id: string; label: string; daily?: boolean; done?: boolean };
const SPECIAL = new Set(["online", "race", "2p"]);

/** One track a table, made once. */
/** The tables' band (tunes.ts) is fetched when the first bar is due: music starts off, so pages don't carry it. */
type Tunes = typeof import("./tunes");
let tunes: Tunes | null = null;
let tunesLoading: Promise<Tunes> | null = null;
const loadTunes = () => (tunesLoading ??= import("./tunes").then((m) => (tunes = m)));
const tracks = new Map<RoomId, MusicTrack>();
const trackOf = (id: RoomId, data: RoomData) => {
  let t = tracks.get(id);
  const tune = data.tune;
  if (!tune) return null;
  if (!t) tracks.set(id, (t = lazyTrack(() => tunes, loadTunes, (m) => m.tableTrack(tune), tune.gain, (60 / tune.bpm) * tune.meter)));
  return t;
};

/** A table with no music (the concentration board games): the shell asks for no music and the speaker card is Sound only. */
/** `data` = the room's look (useRoomData). */
export const roomQuiet = (data: RoomData) => !data.tune && !data.ownMusic;

/** The felt colours as CSS variables, set on the shell's root with the look class. */
export function roomStyle(room: RoomSpec, data: RoomData): CSSProperties {
  const [a, b] = room.xmas ? XMAS_FELT : data.felt;
  const v: Record<string, string> = { "--felt-a": a, "--felt-b": b };
  const t = data.theme;
  if (t) {
    // a board game's own frame: the walnut, brass and cream tokens take its colours
    Object.assign(v, {
      "--wal-a": t.bar[0], "--wal-b": t.bar[1], "--wal-deep": t.card[1],
      "--rail-a": t.bar[0], "--rail-b": t.bar[1], "--card-a": t.card[0], "--card-b": t.card[1],
      "--brass": t.line, "--brass-deep": `color-mix(in srgb, ${t.line} 72%, #000)`,
      "--cream": t.ink, "--cream-muted": t.muted, "--serif": t.serif,
      "--glass": t.light ? "rgba(255, 255, 255, 0.55)" : "rgba(0, 0, 0, 0.25)",
      "--surface-sunken": t.light ? "#f3e6c8" : `color-mix(in srgb, ${t.card[1]} 80%, #000)`,
      // the text on the accent (Play, the online card's first choice) must read: a few rooms' bar colour didn't
      "--on-splash": inkOn(t.line, t.bar[1]),
      "--cz-btn-ink": inkOn(t.line, t.bar[1]),
    });
    if (t.title) v["--cz-title"] = t.title;
    if (t.titleSize) Object.assign(v, { "--cz-end-title-size": t.titleSize, "--cz-end-title-lh": "1.45" });
  }
  return v as CSSProperties;
}

/** The end card in the room's own wood and brass (no Hops on it: Shoaib, 21 Nov 2026, "simpler, matching their themes"). */
export function roomEnd(kicker: string) {
  return cozyEnd({ kicker });
}

/** Links that open a game straight into a mode (a table code, the daily from the hub, a Together invite) skip the start card. */
function linkedIn() {
  if (typeof window === "undefined") return false;
  const q = new URLSearchParams(window.location.search);
  return q.has("table") || q.has("play") || window.location.hash === "#daily" || window.location.hash === "#host";
}

export function RoomFrame({
  locale,
  room,
  modes,
  mode,
  onMode,
  stats,
  below,
  ended,
  help,
  children,
}: {
  locale: Locale;
  room: RoomSpec;
  modes: Mode[];
  mode: string;
  onMode: (id: string) => void;
  stats: ReactNode;
  below: ReactNode;
  /** The end card is up (the start card never shows over it). */
  ended: boolean;
  help: string;
  children: ReactNode;
}) {
  const t = ROOM_STRINGS[locale];
  const data = useRoomData(room.id);
  // a phone on its side has too little height for a card table: ask for it upright (Shoaib, 21 Nov 2026)
  const { touch, sideways } = useSideways();
  const turnHeld = useTurnHeld();
  const upright = useUprightPhone();
  const c = COZY[locale];
  const ctl = useCozy();

  // the table's own music (heard only once the player turns music on)
  useEffect(() => {
    addFontCss("/fonts/cardroom.css");
    const font = data.theme?.font;
    if (font) addFontCss(font);
    // a game with its own soundtrack sets it itself
    if (data.ownMusic) return;
    setMusicTrack(trackOf(room.id, data));
    return () => setMusicTrack(null);
  }, [room.id, data]);

  const plain = useMemo(() => modes.filter((m) => !m.daily && !SPECIAL.has(m.id) && !room.sides?.some((x) => x.id === m.id)), [modes, room.sides]);
  const extra = (room.sides ?? []).flatMap((x) => {
    const m = modes.find((mm) => mm.id === x.id);
    return m ? [{ ...x, label: m.label }] : [];
  });
  const daily = modes.find((m) => m.daily);
  const online = modes.find((m) => m.id === "online");
  const race = modes.find((m) => m.id === "race");
  const two = modes.find((m) => m.id === "2p");
  const current = modes.find((m) => m.id === mode);

  // the start card: first thing on the page, and again from Menu
  const [open, setOpen] = useState(true);
  // opened from Menu with a hand on the table: the card gets a ✕ (and Escape) back to it, untouched
  const [fromMenu, setFromMenu] = useState(false);
  const pickKey = `gl-room-pick-${room.id}`;
  const [pick, setPick] = useState(() => plain.find((m) => m.id === mode)?.id ?? plain.find((m) => m.id === "medium")?.id ?? plain[0]?.id ?? mode);
  useEffect(() => {
    if (linkedIn()) setOpen(false);
    try {
      const saved = localStorage.getItem(pickKey);
      if (saved && plain.some((m) => m.id === saved)) setPick(saved);
    } catch {
      /* private mode: the pick just isn't kept */
    }
    // the first paint only
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // a mode switched from outside the card (an online invite, the daily from the hub) closes it
  const lastMode = useRef(mode);
  useEffect(() => {
    if (mode !== lastMode.current && (SPECIAL.has(mode) || daily?.id === mode)) setOpen(false);
    lastMode.current = mode;
  }, [mode, daily]);
  useEffect(() => {
    if (room.ask) {
      setOpen(true);
      setFromMenu(false);
    }
  }, [room.ask]);
  // a Together link (?play=…) opens the online card as soon as the table server has answered (the mode row that
  // does this for other games is hidden in the room)
  const linkMode = online?.id ?? race?.id;
  const linkUsed = useRef(false);
  useEffect(() => {
    if (linkUsed.current || !linkMode || !peekPlayLink()) return;
    linkUsed.current = true;
    setOpen(false);
    if (mode !== linkMode) onMode(linkMode);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [linkMode]);
  const showStart = open && !ended;
  const peek = showStart && fromMenu;
  const startRef = useRef<HTMLElement>(null);
  useBlockGameKeys(peek, startRef);
  useEffect(() => {
    if (!open) setFromMenu(false);
  }, [open]);

  const go = (id: string) => {
    if (id !== "online" && id !== "race") wantSideways();
    setOpen(false);
    // a game with its own setup starts "2 players" straight away with the options on the card (switching the mode alone
    // used to reopen this card, and its Play then dealt a game against Hops again)
    if (id === "2p" && room.onPlay) room.onPlay(id);
    else if (id !== mode) onMode(id);
  };
  // the game's own choices changed on the card: Play deals again even in the same mode
  const [changed, setChanged] = useState(false);
  useEffect(() => {
    if (open) setChanged(false);
  }, [open]);
  /** A sideways-only table: a phone goes full screen, sideways, from the tap that starts play. */
  const wantSideways = () => {
    if (!room.landscape || !touch) return;
    if (!ctl.full) toggleFull(false, true, "landscape");
    lockLandscape();
  };
  const play = () => {
    wantSideways();
    const id = plain.some((m) => m.id === pick) ? pick : mode;
    setOpen(false);
    const same = id === mode && !changed;
    if (room.onPlay && !(same && room.inPlay)) room.onPlay(id);
    else if (id !== mode) onMode(id);
  };
  const choose = (id: string) => {
    setPick(id);
    try {
      localStorage.setItem(pickKey, id);
    } catch {
      /* not kept */
    }
  };

  const modeLabel = [current?.label ?? "", room.modeSub ?? ""].filter(Boolean).join(" · ");
  // The room the table really has, for boards that size themselves in full screen (--room-w / --room-h on the table;
  // only read under html.gl-full, where the table's height is fixed, so it never feeds back into itself).
  const tableRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = tableRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect;
      el.style.setProperty("--room-w", `${Math.round(width)}px`);
      el.style.setProperty("--room-h", `${Math.round(height)}px`);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // On a computer's game page the covers column stands beside the game: the board games size their box from a CSS guess
  // of that column's height (`--gh` … - 65px), which misses by the bar strip (floating bars have none) and by every change
  // to the column. --side-fix carries what's left over, measured, so the frame ends exactly where the column ends. It
  // adds up the misses (each measure sees the box after the last fix), so it settles at 0 and never swings.
  const rootRef = ctl.rootProps.ref;
  useEffect(() => {
    const box = rootRef.current;
    const side = document.querySelector<HTMLElement>("[data-game-side]");
    if (!box || !side || typeof ResizeObserver === "undefined") return;
    let fix = 0;
    let raf = 0;
    const set = (v: number) => {
      if (v === fix) return;
      fix = v;
      if (v) box.style.setProperty("--side-fix", `${v}px`);
      else box.style.removeProperty("--side-fix");
    };
    const measure = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (document.documentElement.classList.contains("gl-full") || window.innerWidth < 1100) return set(0);
        const a = box.getBoundingClientRect();
        const b = side.getBoundingClientRect();
        if (b.left < a.right - 1 || Math.abs(b.top - a.top) > 40) return set(0);
        const d = Math.round(b.bottom - a.bottom);
        if (Math.abs(d) >= 1) set(Math.max(-320, Math.min(320, fix + d)));
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(side);
    ro.observe(box);
    const mo = new MutationObserver(measure);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      mo.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [rootRef]);

  // the online table's score, chat and menu in the bar, and its chat panel beside the table (OnlineBar `plates`)
  const [toolsEl, setToolsEl] = useState<HTMLElement | null>(null);
  const [chatEl, setChatEl] = useState<HTMLElement | null>(null);
  const slots = useMemo(() => ({ tools: toolsEl, chat: chatEl }), [toolsEl, chatEl]);

  return (
    <RoomSlotsContext.Provider value={slots}>
    <div {...ctl.rootProps} className={r.room} data-room={room.id} data-own-start={showStart && room.startScreen ? "" : undefined}>
      <header className={r.bar} data-gl-bar data-float={room.floatBar || undefined}>
        <div className={r.brand}>
          <button type="button" className={r.tool} data-gl-menu-btn="" onClick={() => {
              setFromMenu(true);
              setOpen(true);
            }} aria-label={c.menu} title={c.menu} disabled={showStart}>
            <Icon d={ICONS.menu} />
          </button>
          {!room.hopInGame && <HopChip className={r.hop} quiet />}
          <div className={r.titles}>
            <span className={r.title}>{room.title}</span>
            {modeLabel && <span className={r.mode}>{modeLabel}</span>}
          </div>
        </div>
        {!showStart && stats ? <div className={r.stats}>{stats}</div> : null}
        {!showStart && room.barBelow && below ? <div className={r.acts}>{below}</div> : null}
        <div className={r.tools}>
          <span ref={setToolsEl} className={r.online} data-room-online="" />
          <AudioMenu locale={locale} className={r.tool} track={t.tracks[room.id]} noMusic={roomQuiet(data)} />
          <DndEye locale={locale} className={r.tool} />
          <button type="button" className={`${r.tool} ${r.fullBtn}`} onClick={() => toggleFull(ctl.full, touch, room.landscape ? "landscape" : "portrait")} aria-label={ctl.full ? c.exitFull : c.full} title={ctl.full ? c.exitFull : c.full}>
            <Icon d={ctl.full ? ICONS.exitFull : ICONS.full} />
          </button>
        </div>
      </header>

      <div className={r.rail} data-flat={room.flat || undefined}>
        <div className={r.felt} data-start={showStart || undefined}>
          <div ref={tableRef} className={r.table} data-room-table data-board={room.board || undefined} data-landscape={room.landscape || undefined} inert={showStart || undefined}>
            {children}
          </div>
          {showStart && room.startScreen && (
            <div className={r.ownStart}>
              {room.startScreen({
                modes: plain.map((m) => ({ id: m.id, label: m.label })),
                pick,
                choose,
                play,
                goOnline: online ? () => go("online") : null,
                goTwo: two ? () => go("2p") : null,
                peek,
                close: () => setOpen(false),
                full: ctl.full,
                toggleFull: () => toggleFull(ctl.full, touch, room.landscape ? "landscape" : "portrait"),
              })}
            </div>
          )}
          {showStart && !room.startScreen && (
            <div className={r.startLayer}>
              <section ref={startRef} className={r.start} aria-label={room.title} onKeyDown={peek ? (e) => e.stopPropagation() : undefined}>
                {peek && <MenuClose locale={locale} className={r.close} onClose={() => setOpen(false)} />}
                <div className={r.startHead}>
                  {room.board || room.icon ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img className={r.boardIcon} src={room.icon ?? `/covers/${room.id}.webp`} alt="" width={64} height={64} />
                  ) : (
                    <span className={r.fan} aria-hidden="true">
                      <span className={r.mini} data-s="s">
                        A<i>♠&#xFE0E;</i>
                      </span>
                      <span className={r.mini} data-s="h">
                        K<i>♥&#xFE0E;</i>
                      </span>
                    </span>
                  )}
                  <div>
                    <h2 className={r.startTitle}>{room.title}</h2>
                    <p className={r.blurb}>{help}</p>
                  </div>
                </div>
                {plain.length > 1 && (
                  <div className={r.group}>
                    <span className={r.label}>{room.modesLabel ?? c.howHard}</span>
                    <div className={r.tiles} role="radiogroup" aria-label={room.modesLabel ?? c.howHard}>
                      {plain.map((m) => (
                        <button key={m.id} type="button" role="radio" aria-checked={pick === m.id} className={r.tile} onClick={() => choose(m.id)}>
                          {m.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {room.options?.map((o) => (
                  <div key={o.label} className={r.group}>
                    <span className={r.label}>{o.label}</span>
                    <div className={r.tiles} role="radiogroup" aria-label={o.label}>
                      {o.items.map((it) => (
                        <button
                          key={it.id}
                          type="button"
                          role="radio"
                          aria-checked={o.value === it.id}
                          aria-disabled={it.locked ? true : undefined}
                          className={r.tile}
                          data-locked={it.locked ? true : undefined}
                          onClick={() => {
                            if (it.locked) return;
                            o.onPick(it.id);
                            setChanged(true);
                          }}
                        >
                          {it.label}
                          {it.locked && (
                            <small className={r.lock}>
                              <Icon d={ICONS.lock} size={13} />
                              {it.locked}
                            </small>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
                {(daily || online || race || two || extra.length > 0) && (
                  <div className={r.sides}>
                    {extra.map((x) => (
                      <button key={x.id} type="button" className={r.side} onClick={() => go(x.id)}>
                        <span className={r.sideIcon}>
                          <Icon d={x.icon ?? ICONS.users} />
                        </span>
                        <span className={r.sideText}>
                          <b>{x.label}</b>
                          <small>{x.sub}</small>
                        </span>
                      </button>
                    ))}
                    {daily && (
                      <button type="button" className={r.side} onClick={() => go(daily.id)}>
                        <span className={r.sideIcon}>
                          <Icon d={ICONS.cal} />
                        </span>
                        <span className={r.sideText}>
                          <b>{room.dice ? t.dailyDice : room.board ? c.daily : t.daily}</b>
                          <small>{room.dice ? t.dailyDiceSub : room.board ? c.dailySub : t.dailySub}</small>
                        </span>
                        {daily.done && <span className={r.badge}>{c.dailyDone}</span>}
                      </button>
                    )}
                    {two && (
                      <button type="button" className={r.side} onClick={() => go("2p")}>
                        <span className={r.sideIcon}>
                          <Icon d={ICONS.users} />
                        </span>
                        <span className={r.sideText}>
                          <b>{two.label}</b>
                          <small>{t.twoSub}</small>
                        </span>
                      </button>
                    )}
                    {online && (
                      <button type="button" className={r.side} onClick={() => go("online")}>
                        <span className={r.sideIcon}>
                          <Icon d={ICONS.users} />
                        </span>
                        <span className={r.sideText}>
                          <b>{t.online}</b>
                          <small>{t.onlineSub}</small>
                        </span>
                      </button>
                    )}
                    {race && (
                      <button type="button" className={r.side} onClick={() => go("race")}>
                        <span className={r.sideIcon}>
                          <Icon d={ICONS.users} />
                        </span>
                        <span className={r.sideText}>
                          <b>{race.label}</b>
                          <small>{t.raceSub}</small>
                        </span>
                      </button>
                    )}
                  </div>
                )}
                <button type="button" className={r.play} onClick={play} data-gl-play="">
                  <Icon d={ICONS.play} size={16} />
                  {c.play}
                </button>
              </section>
            </div>
          )}
        </div>
        <aside ref={setChatEl} className={r.chatSlot} data-room-chat="" />
      </div>

      {/* the dock holds the game's buttons under the table: never under the start card (Shoaib, 29 Nov 2026), and online only
          while it has something to say (OnlineBar `plates` keeps only notices there) */}
      {!room.barBelow && below && !showStart ? <div className={r.dock} data-room-dock>{below}</div> : null}
      {room.landscape && upright && (
        <TurnSideways
          locale={locale}
          name={room.title}
          waits={mode !== "online"}
          look={{ bg: "linear-gradient(180deg, #2a190c, #120a05)", ink: "#f6ead2", card: "#3d2614", line: "#d9a85b" }}
        />
      )}
      {sideways && !turnHeld &&
        !room.board &&
        !room.landscape &&
        createPortal(
          <div className={r.turnCard} role="dialog" aria-label={t.turnTitle}>
            <svg viewBox="0 0 24 24" className={r.turnIcon} aria-hidden="true">
              <rect x="7" y="2" width="10" height="20" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <path d="M11 18h2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            <b>{t.turnTitle}</b>
            <span>{t.turnSub}</span>
            <TurnExit locale={locale} />
          </div>,
          document.body,
        )}
    </div>
    </RoomSlotsContext.Provider>
  );
}
