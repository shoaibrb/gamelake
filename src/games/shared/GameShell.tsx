"use client";

import { useAudioSync } from "./useAudioSync";

import { useSwipeDown } from "@/lib/useSwipeDown";
import { TeachButton, type TeachControl } from "./TeachButton";
import { SponsorChip, SponsorEndBrand } from "./SponsorMark";
import { SceneBackdrop } from "./SceneBackdrop";
import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type Ref,
} from "react";
import type { Locale } from "@/lib/i18n";
import ms from "../minesweeper/minesweeper.module.css";
import { chrome } from "./gameStrings";
import { dailyNumber } from "./dailies";
import type { Mood } from "./Mascot";
import { HopFace } from "./HopFace";
import { CoachHelp, type CoachInfo } from "./Coach";
import { lookOf, PeekBar, SeeBoardButton, useEndPeek } from "./EndPeek";
import { ACH_EVENT } from "./achievements";
import { retentionStrings } from "@/lib/retentionStrings";
import { embedBarStrings } from "@/lib/embedBarStrings";
import { EndReportLink } from "./ReportLink";
import { useEmbed } from "./EmbedContext";
import {
  levelFromXp,
  nextHatGoal,
  noteTeach,
  type Hat,
  type Profile,
} from "./profile";
import {
  currentMusicTrack,
  isMuted,
  isMusicOn,
  releaseMusic,
  requestMusic,
  setMuted,
  setMusic,
  setMusicTrack,
} from "./sfx";
import { gameTrack } from "./gameMusic";
import { useGameId } from "./SponsorContext";
import s from "./shell.module.css";
import { ModeSeg } from "./ModeSeg";
import { HopsBadge } from "@/components/HopsBadge";
import { HopsBubble } from "./HopsBubble";
import { RewardUnlock, newRewards } from "./RewardUnlock";
import dynamic from "next/dynamic";
import { HopHide, HopShow, useHopFold } from "./HopFold";
import { HopChipContext } from "./HopChip";
import { RoomFrame, roomCss, roomEnd, roomQuiet, roomStyle, type RoomSpec } from "./cardroom/RoomFrame";
import { VelvetFrame, velvetFrameCss, type VelvetFrameSpec } from "./velvet/VelvetFrame";
import { cz } from "./cozy/Cozy";
import { useRoomData, type RoomData } from "./scenePack";
// only on end cards: its words, the push code and the game names load when a card first shows
const ComeBack = dynamic(() => import("./ComeBack").then((m) => m.ComeBack), { ssr: false });
// phones: the start card's Play pinned above the tab bar while it waits below the screen (loads after the page)
const PlayDock = dynamic(() => import("./ComeBack").then((m) => m.PlayDock), { ssr: false });

export type EndCard = {
  result: "won" | "lost" | "draw";
  title: string;
  body?: string;
  stars?: number;
  cells: { label: string; value: string }[];
  xp: number;
  hats: Hat[];
  leveled: boolean;
  newBest?: boolean;
  /** Spoiler-free text to share instead of the title + numbers (e.g. a grid of coloured squares). */
  share?: string;
  primary: { label: string; onClick: () => void };
  secondary?: { label: string; onClick: () => void };
};

type Props = {
  locale: Locale;
  scene: string;
  /** The backdrop's own scene id, when a page needs a different one from its game (Christmas Solitaire). */
  sceneGame?: string;
  modes: { id: string; label: string; daily?: boolean; done?: boolean }[];
  mode: string;
  onMode: (id: string) => void;
  stats: ReactNode;
  mood: Mood;
  quip: string;
  profile: Profile | null;
  onProfile: (p: Profile) => void;
  stageRef?: Ref<HTMLDivElement>;
  shake?: boolean;
  /** Progress bar across the top of the lake, 0–100. */
  progress?: number;
  children: ReactNode;
  overlay?: ReactNode;
  end: EndCard | null;
  below?: ReactNode;
  help: string;
  /** Tailored "How to play" steps; without them the page guide's steps are used. */
  coach?: CoachInfo;
  /** "Teach me": Hops' explanation of the move he's highlighting (Hops says it in his bubble; counts for Good student). */
  lesson?: string | null;
  /** The "Teach me" button, drawn by the shell in the same spot on every game. Leave out where it doesn't apply (online). */
  teach?: TeachControl | null;
  /** Couples games: nobody wins, so goals and the shared result are worded for two people playing together. */
  together?: boolean;
  /** The game fills the frame edge to edge (no inner margin): for games that draw their own full scene. */
  edge?: boolean;
  /** The game draws its own menu (app mode): keep the How to play card closed. */
  noCoach?: boolean;
  /** A class on the frame that restyles its cards and buttons (the game's own colours through the theme tokens). */
  look?: string;
  /** CSS variables for that look (the couples games' theme colours), set on the frame so its cards inherit them. */
  lookStyle?: CSSProperties;
  /** The game picks its mode on its own screen (Ragdoll Ruckus' title menu): no mode switch in the top bar. */
  hideModes?: boolean;
  /** The game has its own sound and music switches: none under the game. */
  noAudio?: boolean;
  /** No background music at all for this game (Gomoku, Hangman: Shoaib, 18 Nov 2026): the lake music is never asked for. */
  noMusic?: boolean;
  /**
   * The game draws Hops itself (`<HopChip />` in its HUD): no Hops line above the frame, and the top row only shows in
   * the page's full screen (where the exit button lives) and the app.
   */
  hopInside?: boolean;
  /**
   * Draw the end card in the game's own look (the couples games): the shell still works out XP, badges,
   * rewards, share and the sponsor line and hands them over as ready-made parts.
   */
  endSkin?: (parts: EndParts) => ReactNode;
  /**
   * A card game in the card-room frame (cardroom/RoomFrame.tsx): the shell draws the walnut bar, start card, felt and end card
   * round the game, from its own modes, stats and `below`, and plays the table's own music.
   */
  room?: RoomSpec;
  /**
   * A couples game in its own Velvet frame (velvet/VelvetFrame.tsx): one bar inside the game with the title, the mode, the stats,
   * Hops, sound and full screen; no mode row, Hops line or level bar above it. `onMenu` = back to the game's start card.
   */
  velvet?: VelvetFrameSpec;
};

/** A card game's props as the frame needs them: own bar, own start and end cards, everything inside the felt. */
function inRoom(q: Props, data: RoomData): Props {
  const room = q.room;
  if (!room) return q;
  const label = q.modes.find((m) => m.id === q.mode)?.label ?? "";
  return {
    ...q,
    edge: true,
    noCoach: true,
    hideModes: true,
    hopInside: true,
    noAudio: true,
    noMusic: q.noMusic || roomQuiet(data),
    stats: null,
    below: undefined,
    look: `${roomCss.look}${q.look ? ` ${q.look}` : ""}`,
    lookStyle: { ...roomStyle(room, data), ...q.lookStyle },
    endSkin: q.endSkin ?? roomEnd(label),
    children: (
      <RoomFrame
        locale={q.locale}
        room={room}
        modes={q.modes}
        mode={q.mode}
        onMode={q.onMode}
        stats={q.stats}
        below={q.below}
        ended={!!q.end}
        help={q.help}
      >
        {q.children}
      </RoomFrame>
    ),
  };
}

/** A couples game's props as its own frame needs them (see `velvet`). */
function inVelvet(q: Props, gameId: string): Props {
  if (!q.velvet) return q;
  return {
    ...q,
    edge: true,
    noCoach: true,
    hideModes: true,
    hopInside: true,
    noAudio: true,
    stats: null,
    look: `${cz.look} ${velvetFrameCss.look}${q.look ? ` ${q.look}` : ""}`,
    children: (
      <VelvetFrame locale={q.locale} gameId={gameId} modes={q.modes} mode={q.mode} onMode={q.onMode} stats={q.stats} spec={q.velvet}>
        {q.children}
      </VelvetFrame>
    ),
  };
}

/** The pieces of the end card for a game that draws its own (`endSkin`). */
export type EndParts = {
  end: EndCard;
  /** XP, level-up, new best and badge pills. */
  badges: ReactNode;
  /** A new reward, if one was unlocked. */
  rewards: ReactNode;
  share: ReactNode;
  /** See the board, sponsor, report and embed credit. */
  foot: ReactNode;
  /** The next goal line, if any. */
  goal: string | null;
};

/** The notch and home-bar space (top + bottom) that the full-screen root leaves free, measured with a probe. */
function safeInsets(): number {
  const probe = document.createElement("div");
  probe.style.cssText =
    "position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)";
  document.body.appendChild(probe);
  const cs = getComputedStyle(probe);
  const px = (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0);
  probe.remove();
  return px;
}

/** The frame every GameLake game shares: modes, stats, Hops, the painted lake, the end card and sound. */
/** The smallest a game is shrunk to in full screen; below this the page scrolls instead. */
const MIN_FIT = 0.6;

export function GameShell(props: Props) {
  const gid = useGameId();
  const roomData = useRoomData(props.room?.id);
  const p = inVelvet(inRoom(props, roomData), gid ?? "");
  const t = chrome(p.locale);
  const noMusic = !!p.noMusic;
  const [muted, setMutedState] = useState(false);
  const [music, setMusicState] = useState(false);
  useAudioSync(setMutedState, setMusicState);
  const [phone, setPhone] = useState(false);
  // the game's own music instead of the old lake tune (games with a soundtrack of their own set it first, in their own effects);
  // declared before the effect that asks for music, so no lake bar ever starts
  useEffect(() => {
    if (noMusic || !gid || currentMusicTrack()) return;
    const own = gameTrack(gid) ?? gameTrack(gid.split("-")[0]);
    if (!own) return;
    setMusicTrack(own);
    return () => {
      if (currentMusicTrack() === own) setMusicTrack(null);
    };
  }, [gid, noMusic]);
  useEffect(() => {
    setMutedState(isMuted());
    setMusicState(isMusicOn());
    const mq = window.matchMedia("(max-width: 640px)");
    setPhone(mq.matches);
    const on = () => setPhone(mq.matches);
    mq.addEventListener("change", on);
    if (!noMusic) requestMusic();
    return () => {
      mq.removeEventListener("change", on);
      if (!noMusic) releaseMusic();
    };
  }, [noMusic]);

  // achievements unlocked this round, shown as chips on the end card
  const [roundAch, setRoundAch] = useState<string[]>([]);
  useEffect(() => {
    const on = (e: Event) => {
      const ids = (e as CustomEvent<string[]>).detail ?? [];
      setRoundAch((cur) => [...cur, ...ids.filter((x) => !cur.includes(x))]);
    };
    window.addEventListener(ACH_EVENT, on);
    return () => window.removeEventListener(ACH_EVENT, on);
  }, []);
  const hadEnd = useRef(false);
  useEffect(() => {
    if (hadEnd.current && !p.end) setRoundAch([]);
    hadEnd.current = !!p.end;
  }, [p.end]);

  // every new "Teach me" lesson counts towards the Good student achievement
  const lastLesson = useRef<string | null>(null);
  const { lesson, profile, onProfile } = p;
  useEffect(() => {
    const l = lesson ?? null;
    if (l && l !== lastLesson.current && profile) onProfile(noteTeach(profile));
    lastLesson.current = l;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson]);
  const achNames = retentionStrings[p.locale].ach.items;

  // on a phone the mode row scrolls sideways: keep the chosen mode in view
  const segRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const seg = segRef.current;
    const on = seg?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!seg || !on || seg.scrollWidth <= seg.clientWidth) return;
    const left = on.getBoundingClientRect().left - seg.getBoundingClientRect().left + seg.scrollLeft;
    if (left < seg.scrollLeft || left + on.offsetWidth > seg.scrollLeft + seg.clientWidth)
      seg.scrollTo({ left: left - 8, behavior: "smooth" });
  }, [p.mode, p.modes.length]);

  const [peeking, setPeeking] = useEndPeek(p.end);
  // the bar that brings the results back wears the end card's colours (read just before it is put aside)
  const [peekLook, setPeekLook] = useState<CSSProperties>();

  // full screen: Hops' line folds away for more room
  const [hopOff, toggleHop] = useHopFold();

  // full screen: the game fills the space under the bar; if it's a little taller than the screen it is
  // shrunk to fit (never stretched), so nothing scrolls
  const fitRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const fit = fitRef.current;
    const stage = fit?.parentElement;
    if (!fit || !stage) return;
    const html = document.documentElement;
    let raf = 0;
    const apply = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        // only touch the page when something changes: this runs on every class change of <html>, so an
        // unchanged remove/set would trigger itself again every frame
        // a game that takes the whole screen itself (Ragdoll Ruckus in the app: `data-gl-whole`) is never scaled:
        // a transform here would also pin its fixed layer to this box instead of the screen
        const whole = !!fit.querySelector("[data-gl-whole]");
        if (fit.style.transform !== (whole ? "none" : "")) fit.style.transform = whole ? "none" : "";
        if (whole || !html.classList.contains("gl-full")) {
          if (fit.style.getPropertyValue("--fit")) fit.style.removeProperty("--fit");
          if (fit.style.getPropertyValue("--gl-avail-h")) fit.style.removeProperty("--gl-avail-h");
          if (html.classList.contains("gl-tall")) html.classList.remove("gl-tall");
          return;
        }
        const root = stage.parentElement;
        const cs = getComputedStyle(stage);
        // the room the game has: the window, less the bar, Hops' line and the controls under the lake
        // (worked out from the window, not the lake, so it gives the same answer in either layout below)
        const others = root ? root.getBoundingClientRect().height - stage.getBoundingClientRect().height : 0;
        // the root is as tall as the window less the notch / home bar (see shell.module.css), so those count too
        const insets = safeInsets();
        const availH =
          window.innerHeight - insets - 12 - others - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
        const availW = stage.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
        // games that fill the frame (edge) size their root from this, so they match the room exactly and are
        // never shrunk with a gap round them: `min-height: var(--gl-avail-h, …)` under html.gl-full
        const avail = `${Math.max(240, Math.floor(availH))}px`;
        if (fit.style.getPropertyValue("--gl-avail-h") !== avail) fit.style.setProperty("--gl-avail-h", avail);
        // DOM boards may also grow (up to 1.4×) to use a big screen; canvas games only shrink, since they draw
        // at their own size and would blur
        const canvas = [...fit.querySelectorAll("canvas")].some((c) => c.offsetWidth * c.offsetHeight > 40000);
        const kW = availW / Math.max(1, fit.scrollWidth);
        const k = Math.min(canvas ? 1 : 1.4, availH / Math.max(1, fit.scrollHeight), kW);
        // a very short window (a small laptop zoomed in, a phone on its side): shrinking any further would make
        // the game too small to play, so it keeps a playable size and the page scrolls instead of cutting it off
        // a phone on its side is short but close to the eyes: games may shrink a little further before scrolling
        const minFit = window.matchMedia("(orientation: landscape) and (max-height: 500px)").matches ? 0.48 : MIN_FIT;
        const tall = k < minFit;
        if (html.classList.contains("gl-tall") !== tall) html.classList.toggle("gl-tall", tall);
        const kk = tall ? Math.min(1, kW) : k;
        const v = String(Math.max(tall ? 0.5 : minFit, Math.floor(kk * 1000) / 1000));
        if (fit.style.getPropertyValue("--fit") !== v) fit.style.setProperty("--fit", v);
      });
    };
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(stage);
    ro.observe(fit);
    const mo = new MutationObserver(apply);
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("gl-relayout", apply);
    window.addEventListener("resize", apply);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      mo.disconnect();
      window.removeEventListener("gl-relayout", apply);
      window.removeEventListener("resize", apply);
      html.classList.remove("gl-tall");
    };
  }, []);

  // a panel on the board (the online lobby, a game's setup card) never scrolls inside the lake: when the lake is
  // shorter than the panel, the lake grows to fit it
  const grownFrom = useRef(0);
  useEffect(() => {
    const stage = fitRef.current?.parentElement;
    if (!stage) return;
    let raf = 0;
    const grow = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        let need = 0;
        for (const ov of stage.querySelectorAll<HTMLElement>(`:scope > .${ms.end}`)) {
          if (ov.dataset.fixed !== undefined || ov.classList.contains(ms.endSheet)) continue;
          const card = ov.firstElementChild as HTMLElement | null;
          if (card) need = Math.max(need, card.scrollHeight + 32);
        }
        // a game's own setup panel on a layer over the lake (Dots and Boxes, Yatzy, …)
        // (a card that scrolls itself says so with data-own-scroll and is left alone)
        const cur0 = parseFloat(stage.style.minHeight) || 0;
        for (const d of stage.querySelectorAll<HTMLElement>("[role=dialog]")) {
          const layer = d.parentElement;
          if (!layer || layer === stage || d.classList.contains(ms.end) || layer.classList.contains(ms.end)) continue;
          if (d.dataset.ownScroll !== undefined) continue;
          // measured against the lake's height before this grew it: a layer that doesn't grow with the lake would
          // otherwise stop counting once the lake is taller, the lake would shrink back, and so on every frame
          const base = cur0 && Math.round(stage.clientHeight) <= Math.ceil(cur0) ? Math.min(stage.clientHeight, grownFrom.current || stage.clientHeight) : stage.clientHeight;
          if (getComputedStyle(layer).position !== "absolute" || layer.offsetHeight < base * 0.8) continue;
          need = Math.max(need, d.scrollHeight + 32);
        }
        // a little room to spare, and never shrink by just a few pixels: a card on the edge of needing a
        // scrollbar would otherwise rewrap, change height and make the lake (and everything under it) bounce
        let px = need > 0 ? Math.ceil(need) + 8 : 0;
        const cur = parseFloat(stage.style.minHeight) || 0;
        if (px && cur && px < cur && cur - px < 48) px = cur;
        const want = px ? `${px}px` : "";
        if (!cur && want) grownFrom.current = stage.clientHeight;
        if (!want) grownFrom.current = 0;
        if (stage.style.minHeight !== want) stage.style.minHeight = want;
      });
    };
    grow();
    const mo = new MutationObserver(grow);
    mo.observe(stage, { childList: true, subtree: true });
    const ro = new ResizeObserver(grow);
    ro.observe(stage);
    return () => {
      cancelAnimationFrame(raf);
      mo.disconnect();
      ro.disconnect();
    };
  }, []);

  // the end card never scrolls: when the lake is shorter than the card, lay it over the window instead
  const endRef = useRef<HTMLDivElement>(null);
  // the end card is a bottom sheet on phones: swiping it down shows the board (Back brings it up again)
  const peek = () => {
    setPeekLook(lookOf(endRef.current?.firstElementChild));
    setPeeking(true);
  };
  useSwipeDown(endRef, peek, !!p.end && !peeking, true);
  const [endFixed, setEndFixed] = useState(false);
  const showEnd = !!(p.end && p.profile && !peeking);
  const skinned = !!p.endSkin;
  useLayoutEffect(() => {
    const el = endRef.current;
    if (!showEnd || !el) {
      setEndFixed(false);
      return;
    }
    const card = el.firstElementChild as HTMLElement | null;
    const stage = el.parentElement;
    if (!card || !stage) return;
    const fit = () => setEndFixed(stage.clientHeight < card.offsetHeight + 24);
    fit();
    // a themed card: the shell's own parts on it (the new reward, its button, pills) take the card's colours, so no
    // site navy or lime shows on a game's own paper (a game can still set these itself on its card)
    if (skinned) {
      const look = lookOf(card) as Record<string, string> | undefined;
      const accent = look?.["--peek-accent"];
      const ink = look?.["--peek-ink"];
      if (accent && ink) {
        const soft = `color-mix(in srgb, ${ink} 7%, transparent)`;
        el.style.setProperty("--splash", accent);
        el.style.setProperty("--on-splash", look["--peek-on"] ?? "#fff");
        el.style.setProperty("--splash-text", accent);
        el.style.setProperty("--ink", ink);
        el.style.setProperty("--ink-muted", `color-mix(in srgb, ${ink} 65%, transparent)`);
        el.style.setProperty("--surface-raised", soft);
        el.style.setProperty("--unlock-bg", soft);
      }
    }
    // bring the card into view when the lake is taller than the window
    requestAnimationFrame(() => {
      const r = card.getBoundingClientRect();
      if (r.top < 0 || r.bottom > window.innerHeight) card.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
    const ro = new ResizeObserver(fit);
    ro.observe(stage);
    return () => ro.disconnect();
  }, [showEnd, skinned]);


  // the online card's ×: switch to the game's normal mode (Medium if it has one)
  const { modes, onMode } = p;
  useEffect(() => {
    const back = () => {
      const plain = modes.filter((m) => m.id !== "online" && m.id !== "race" && !m.daily);
      const to = plain.find((m) => m.id === "medium") ?? plain[0];
      if (to) onMode(to.id);
    };
    window.addEventListener("gl-online-close", back);
    return () => window.removeEventListener("gl-online-close", back);
  }, [modes, onMode]);

  // Phones: a long press or a drag on the game must never start a text selection or open the copy /
  // look-up menu (CSS alone doesn't stop it in every browser, e.g. Chrome on iPhone)
  const rootRef = useRef<HTMLDivElement>(null);
  // the game's code is running (hydrated): the start button stops showing the load fill (GameLoading, globals.css [data-gl-play])
  useEffect(() => {
    rootRef.current?.setAttribute("data-gl-live", "");
  }, []);
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const typing = (t: EventTarget | null) => t instanceof HTMLElement && !!t.closest("input, textarea, [contenteditable='true']");
    const stop = (e: Event) => {
      if (!typing(e.target)) e.preventDefault();
    };
    el.addEventListener("selectstart", stop);
    el.addEventListener("contextmenu", stop);
    return () => {
      el.removeEventListener("selectstart", stop);
      el.removeEventListener("contextmenu", stop);
    };
  }, []);

  const lvl = levelFromXp(p.profile?.xp ?? 0);
  const hat = p.profile?.hat ?? "none";
  const hopChip = useMemo(
    () => ({ mood: p.mood, hat, quip: p.quip, teach: p.teach ?? null, teachLabel: t.teachBtn, levelLabel: t.level, level: lvl.level }),
    [p.mood, hat, p.quip, p.teach, t.teachBtn, t.level, lvl.level],
  );
  const goal = p.profile ? nextHatGoal(p.profile, p.locale, p.together) : null;

  // sound and music: under the game, and in full screen on wider screens in the top bar
  const audio = (
    <>
      <button
        type="button"
        className={ms.icon}
        aria-pressed={!muted}
        aria-label={t.sound}
        onClick={() => {
          setMuted(!muted);
          setMutedState(!muted);
        }}
      >
        {muted ? (
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 9 H8 L13 5 V19 L8 15 H4 Z M17 9 L22 14 M22 9 L17 14" />
          </svg>
        ) : (
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 9 H8 L13 5 V19 L8 15 H4 Z M17 9 C18.5 10.5 18.5 13.5 17 15 M19.5 6.5 C22.5 9.5 22.5 14.5 19.5 17.5" />
          </svg>
        )}
      </button>
      <button
        type="button"
        className={ms.icon}
        aria-pressed={music}
        aria-label={t.music}
        onClick={() => {
          setMusic(!music);
          setMusicState(!music);
        }}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M9 18 V6 L20 4 V16" />
          <circle cx="6.5" cy="18" r="2.5" />
          <circle cx="17.5" cy="16" r="2.5" />
          {!music && <path d="M3 3 L21 21" />}
        </svg>
      </button>
    </>
  );

  return (
    <div
      ref={rootRef}
      data-gl-game
      className={`${ms.root} ${s.root}${p.look ? ` ${p.look}` : ""}`}
      data-hop-off={hopOff || undefined}
      data-hop-in={p.hopInside || undefined}
      style={p.lookStyle}
    >
      <div className={`${p.hideModes && !p.stats ? `${ms.top} ${s.topSlim}` : ms.top}${p.hopInside ? ` ${s.topIn}` : ""}`}>
        {p.hideModes ? <div ref={segRef} /> : <ModeSeg segRef={segRef} modes={p.modes} mode={p.mode} onMode={p.onMode} label={t.difficulty} />}
        <div className={ms.stats}>
          {!p.hopInside && <HopShow locale={p.locale} onClick={toggleHop} />}
          <SponsorChip locale={p.locale} />
          {p.stats}
        </div>
        {/* full screen: the bar ends with sound, music (wider screens) and the exit button (PlayerFrame puts it in data-player-tools) */}
        {!p.noAudio && <div className={s.barAudio}>{audio}</div>}
        <span data-player-tools />
      </div>

{!p.hopInside && (
      <div className={`${ms.hopRow} ${s.hop}${p.hideModes && !p.stats ? ` ${s.hopSlim}` : ""}`} data-hop-row>
        <HopFace mood={p.mood} size={phone ? 34 : 40} />
        <HopsBubble text={p.quip} more={t.moreBtn} />
        <div className={ms.playerStrip}>
          {p.teach && <TeachButton label={t.teachBtn} teach={p.teach} />}
          <span className={ms.levelPill}>
            {t.level} <b>{lvl.level}</b>
          </span>
          <span className={ms.xpBar} aria-hidden="true">
            <span
              style={{ width: `${Math.round((lvl.into / lvl.need) * 100)}%` }}
            />
          </span>
          <HopHide locale={p.locale} onClick={toggleHop} />
        </div>
      </div>
      )}

      <div
        ref={p.stageRef}
        data-gl-stage
        className={`${ms.stage} ${s.stage} ${p.edge ? s.stageEdge : ""} ${p.shake ? ms.shake : ""}`}
      >
        <div className={ms.water} aria-hidden="true">
          <SceneBackdrop scene={p.scene} game={p.sceneGame} />
        </div>
        {p.progress !== undefined && (
          <div className={ms.progress} aria-hidden="true">
            <span style={{ width: `${p.progress}%` }} />
          </div>
        )}
        <div ref={fitRef} className={s.fit} data-gl-fit>
          {p.hopInside ? <HopChipContext.Provider value={hopChip}>{p.children}</HopChipContext.Provider> : p.children}
        </div>
        {p.overlay}

        {p.end && p.profile && peeking && (
          <PeekBar floating bottom look={peekLook} locale={p.locale} onBack={() => setPeeking(false)} primary={p.end.primary} />
        )}
        {p.end && p.profile && !peeking && p.endSkin && (
          <div ref={endRef} className={`${ms.end} ${ms.endSheet}`} role="dialog" aria-label={p.end.title} data-fixed={endFixed || undefined} data-skin>
            {p.endSkin({
              end: p.end,
              goal: goal ? t.nextHat(goal) : null,
              badges: (
                <div className={ms.badges} data-skin-badges>
                  <span className={ms.xpBadge}>{t.xpGained(p.end.xp)}</span>
                  {p.end.leveled && <span className={ms.hotBadge}>{t.levelUp(lvl.level)}</span>}
                  {p.end.newBest && <span className={ms.hotBadge}>{t.newBest}</span>}
                  {roundAch.map((id) => (
                    <span key={id} className={ms.hatBadge}>
                      {achNames[id]?.[0] ?? id}
                    </span>
                  ))}
                </div>
              ),
              rewards: (
                <>
                  <RewardUnlock key={p.end.title} locale={p.locale} items={newRewards(p.profile?.xp ?? 0, p.end.xp, roundAch)} />
                  <ComeBack locale={p.locale} win={p.end.result === "won"} best={!!p.end.newBest} />
                </>
              ),
              share: (
                <ShareButton
                  locale={p.locale}
                  end={p.end}
                  together={p.together}
                  modeLabel={p.mode === "daily" ? t.dailyTitle(dailyNumber()) : (p.modes.find((m) => m.id === p.mode)?.label ?? "")}
                />
              ),
              foot: (
                <div className={s.endFoot} data-skin-foot>
                  <SeeBoardButton locale={p.locale} onClick={peek} />
                  <SponsorEndBrand locale={p.locale} mode={p.mode} />
                  <EndReportLink locale={p.locale} />
                  <EmbedEndBrand locale={p.locale} />
                </div>
              ),
            })}
          </div>
        )}
        {p.end && p.profile && !peeking && !p.endSkin && (
          <div ref={endRef} className={`${ms.end} ${ms.endSheet}`} role="dialog" aria-label={p.end.title} data-fixed={endFixed || undefined}>
            <div className={`${ms.card} ${ms.endCard}`} data-result={p.end.result === "won" ? "won" : "lost"}>
              <div className={s.endTitleRow}>
                <h2 className={ms.endTitle}>{p.end.title}</h2>
                {p.end.stars !== undefined && p.end.result === "won" && (
                  <div className={ms.starsRow} aria-label={`${t.stars}: ${p.end.stars}`}>
                    {[1, 2, 3].map((k) => (
                      <svg
                        key={k}
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        className={k <= (p.end?.stars ?? 0) ? ms.starOn : ms.starOff}
                        aria-hidden="true"
                      >
                        <path
                          d="M12 2 l2.9 6.3 6.9 .7 -5.2 4.6 1.5 6.8 -6.1 -3.5 -6.1 3.5 1.5 -6.8 -5.2 -4.6 6.9 -.7 z"
                          fill="currentColor"
                        />
                      </svg>
                    ))}
                  </div>
                )}
              </div>
              {p.end.body && !(p.end.stars !== undefined && p.end.result === "won") && (
                <p className={ms.endBody}>{p.end.body}</p>
              )}
              {p.end.cells.length > 0 && (
                <div className={ms.endGrid}>
                  {p.end.cells.slice(0, 4).map((c) => (
                    <span key={c.label}>
                      <small>{c.label}</small>
                      <b>{c.value}</b>
                    </span>
                  ))}
                </div>
              )}
              <div className={ms.badges}>
                <span className={ms.xpBadge}>{t.xpGained(p.end.xp)}</span>
                {p.end.leveled && <span className={ms.hotBadge}>{t.levelUp(lvl.level)}</span>}
                {p.end.newBest && <span className={ms.hotBadge}>{t.newBest}</span>}
                {p.end.hats.length > 0 && <span className={ms.hatBadge}>{t.newHat}</span>}
                {roundAch.map((id) => (
                  <span key={id} className={ms.hatBadge}>
                    {achNames[id]?.[0] ?? id}
                  </span>
                ))}
              </div>
              <RewardUnlock key={p.end.title} locale={p.locale} items={newRewards(p.profile?.xp ?? 0, p.end.xp, roundAch)} />
              <ComeBack locale={p.locale} win={p.end.result === "won"} best={!!p.end.newBest} />
              {goal && <p className={ms.nextHat}>{t.nextHat(goal)}</p>}
              <div className={ms.endActions}>
                <ShareButton
                  locale={p.locale}
                  end={p.end}
                  together={p.together}
                  modeLabel={
                    p.mode === "daily"
                      ? t.dailyTitle(dailyNumber())
                      : (p.modes.find((m) => m.id === p.mode)?.label ?? "")
                  }
                />
                {p.end.secondary && (
                  <button type="button" className={ms.ghost} onClick={p.end.secondary.onClick}>
                    {p.end.secondary.label}
                  </button>
                )}
                <button type="button" className={ms.play} onClick={p.end.primary.onClick} autoFocus>
                  {p.end.primary.label}
                </button>
              </div>
              <div className={s.endFoot}>
                <SeeBoardButton locale={p.locale} onClick={peek} />
                <SponsorEndBrand locale={p.locale} mode={p.mode} />
                <EndReportLink locale={p.locale} />
                <EmbedEndBrand locale={p.locale} />
              </div>
            </div>
          </div>
        )}
      </div>


      {p.below && <div className={s.below}>{p.below}</div>}
      <PlayDock />

      {/* own-frame games (no coach, sound in their own bar) show no line under the game: the game is its own
          container, its help is on its start card and in How to play below */}
      {!(p.noCoach && p.noAudio) && (
        <div className={`${ms.footerRow} ${s.foot}`}>
          <p className={ms.hint}>
            <CoachHelp coach={p.coach} hat={hat} hidden={!!p.end || !!p.noCoach} />
            {p.help}
          </p>
          {!p.noAudio && <div className={`${ms.audio} ${s.footAudio}`}>{audio}</div>}
        </div>
      )}
    </div>
  );
}

/** Embedded on another site: the GameLake credit is part of the end card too. Renders nothing on gamelake.com. */
export function EmbedEndBrand({ locale }: { locale: Locale }) {
  const embed = useEmbed();
  if (!embed) return null;
  const b = embedBarStrings[locale];
  return (
    <a className={s.endBrand} href={embed.homeUrl} target="_blank" rel="noopener">
      <HopsBadge size={16} /> {b.playedOn} · <b>{b.playMore} ↗</b>
    </a>
  );
}

export function Stat({
  label,
  children,
  hot,
}: {
  label: string;
  children: ReactNode;
  hot?: boolean;
}) {
  return (
    <span className={`${ms.stat} ${hot ? ms.comboHot : ""}`} title={label}>
      <span className="sr-only">{label}: </span>
      {children}
    </span>
  );
}

export const ClockIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="13" r="8" />
    <path d="M12 9 V13 L15 15 M9 2 H15" />
  </svg>
);
export const StarIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 2 l2.9 6.3 6.9 .7 -5.2 4.6 1.5 6.8 -6.1 -3.5 -6.1 3.5 1.5 -6.8 -5.2 -4.6 6.9 -.7 z" />
  </svg>
);

/**
 * Spoiler-free result to share: game, level, stars and the numbers from the end card.
 * Opens the phone's share sheet, or copies to the clipboard on a computer.
 */
function ShareButton({
  locale,
  end,
  modeLabel,
  together,
}: {
  locale: Locale;
  end: EndCard;
  modeLabel: string;
  together?: boolean;
}) {
  const t = chrome(locale);
  const embed = useEmbed();
  const [copied, setCopied] = useState(false);
  const share = async () => {
    const game =
      document.querySelector("main h1")?.textContent?.trim() ||
      document.title.split("|")[0].trim();
    // from an embed, share the game's page on GameLake, not the embed address
    const url = embed ? embed.gameUrl.split("?")[0] : `${location.origin}${location.pathname}`;
    const stars = end.stars
      ? `${"⭐".repeat(end.stars)} `
      : end.result === "won"
        ? together
          ? "💞 "
          : "🏆 "
        : "";
    const numbers = end.cells.map((c) => `${c.label} ${c.value}`).join(" · ");
    const text = `GameLake · ${game} · ${modeLabel}\n${end.share ?? `${end.title}\n${stars}${numbers}`}`;
    try {
      if (
        navigator.share &&
        /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)
      ) {
        await navigator.share({ text, url });
        return;
      }
      await navigator.clipboard.writeText(`${text}\n${url}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* share sheet closed */
    }
  };
  return (
    <button type="button" className={ms.ghost} onClick={share} aria-label={t.share} title={t.share}>
      {copied ? (
        t.copied
      ) : (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 11V2M5.5 5.5 9 2l3.5 3.5M3 10v5h12v-5" />
        </svg>
      )}
    </button>
  );
}
