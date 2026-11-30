"use client";

/**
 * Lantern Night: an idle clicker about chain reactions (approved 27 Nov 2026, mockup "Lantern Night: idle game 4"). A canal
 * town on festival night: tap one lantern and its glow lights every lantern within reach, which light the next ones. Every
 * lantern lit pays light; buy more lanterns, a longer glow and lamplighters (who keep lighting while you're away); long chains
 * send sky lanterns up, and when the sky is full the festival moves to a new town. The town (town2d.ts: Blender-rendered pictures with the lanterns drawn over them) comes in
 * with import() on mount behind the start card; Play fills as it arrives and a press before it's ready is kept.
 */
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { gameName } from "@/lib/gameNames";
import { GameShell, type EndCard } from "../shared/GameShell";
import { HopChip } from "../shared/HopChip";
import { AudioMenu } from "../shared/AudioMenu";
import { cozyEnd, useCozy, ICONS } from "../shared/cozy/Cozy";
import cz from "../shared/cozy/cozy.module.css";
import type { Mood } from "../shared/Mascot";
import { loadProfile, recordGame, noteTeach, type Profile } from "../shared/profile";
import { loadCloud, saveCloud, flushCloud } from "@/lib/cloudSave";
import { ACCOUNT_EVENT } from "@/lib/account";
import { useLoadProgress } from "../shared/loadProgress";
import { tierFor, saveTier } from "../shared/gpuTier";
import { No3d } from "../shared/No3d";
import { unlock, haptic } from "../shared/sfx";
import { addFontCss } from "../shared/fontLink";
import {
  BOOK_N, KIND, KINDS, MAX_HELPERS, SKY_GOAL, TOWNS, TOWN_BONUS, UPS, advise, buy as buyKind, buyUp, canBuy, canHire, canUp, chainFrom, tapFrom,
  chainK, costOf, festivalDone, fmt, further, helpGap, helperCost, hire, isLit, litFor, moveOn, newState, offline, opened, ownedSpots,
  gift, room, sanitize, skyCount, skyShare, step, tap, upCost, type Advice, type Chain, type HelperTap, type Kind, type State, type TownId,
  type UpId,
} from "./engine";
import { town as townOf } from "./towns";
import { lanternSfx as sfx } from "./audio";
import { EmoteBubble, OnlineOverlay, RaceCountdown, RaceStrip, useRaceClock, useOnlineClose } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { peekPlayLink } from "../shared/playLink";
import { useEmbed } from "../shared/EmbedContext";
import { RACE_S, TAP, HIRE, apply, buyCode, clone, decodeLog, encodeAct, upCode, type Act } from "./race";
import { lanternStrings, fill } from "./strings";
import { FX } from "./fx";
import type { Scene2D } from "./town2d";
import s from "./lanternnight.module.css";

const SAVE = "gl-lanternnight";
const SAVE_GAME = "lanternnight";
const QUALITY = "gl-lanternnight-q";
/** The files the town waits for: the lantern sheet and the first town's pictures (wide, or square on upright phones). */
const ART = ["/lanternnight/lanterns.webp", ...[0, 1, 2].map((l) => `/lanternnight/river_w${l}.webp`)];
const ART_M = ["/lanternnight/lanterns.webp", ...[0, 1, 2].map((l) => `/lanternnight/river_p${l}.webp`)];
const TOWN_UPS: UpId[] = ["glow", "bright", "burn", "drum"];
const HELP_UPS: UpId[] = ["quick", "night"];

type Pop = { id: number; x: number; y: number; n: number; got: string };
type Toast = { id: number; kind: "sky" | "find" | "fest"; text: string; sub?: string };
/** one effect on the fx layer, in the game box's pixels: a flame flying to the counter, a spark, a ring, a "Lv n", a sky
 *  lantern rising, a firework spark, a lamplighter's torch */
type Fx = { id: number; k: "fly" | "sp" | "ring" | "lv" | "sky" | "fw" | "torch"; x: number; y: number; dx?: number; dy?: number; up?: number; d: number; end: number; delay: number; gold?: boolean; w?: number; n?: string; c?: string; landed?: boolean };
type Firefly = { id: number; x: number; y: number; dx: number; d: number; end: number };
const MAX_FX = 110;
/** a golden firefly: the first one 30–50 s into play, then every 60–120 s; it pays FF_PAY_S seconds of light (solo only) */
const FF_FIRST: [number, number] = [30, 50];
const FF_GAP: [number, number] = [60, 120];
const FF_PAY_S = 60;
const STEP_S = 0.085; // town2d's gap between one lantern and the next in a chain
const TORCH_S = 0.5; // a lamplighter's flame flies this long before the chain starts
const FW_COLS = ["#ff6a4a", "#ffcf86", "#7fe0d0", "#ff8ac0", "#ffe27a", "#a8b8ff"];
const rnd = (a: number, b: number) => a + Math.random() * (b - a);

function load(): { st: State; at: number } | null {
  try {
    const raw = localStorage.getItem(SAVE);
    if (!raw) return null;
    const j = JSON.parse(raw) as { s?: unknown; at?: number };
    return { st: sanitize(j.s, (Math.random() * 2 ** 31) >>> 0), at: typeof j.at === "number" ? j.at : Date.now() };
  } catch {
    return null;
  }
}
function save(st: State) {
  const data = { s: st, at: Date.now() };
  try {
    localStorage.setItem(SAVE, JSON.stringify(data));
  } catch {
    /* storage full or blocked */
  }
  // a signed-in player's town follows them to their other devices (src/lib/cloudSave.ts)
  saveCloud(SAVE_GAME, data);
}
const fmtX = (m: number, locale: Locale) => new Intl.NumberFormat(locale, { maximumFractionDigits: 2, minimumFractionDigits: 2 }).format(m);

/** a lantern design of the book: two paper colours from its number */
const designOf = (i: number): CSSProperties => {
  const h1 = (i * 47 + 8) % 360, h2 = (h1 + 30 + ((i * 13) % 50)) % 360;
  const stripes = i % 3 === 0;
  return {
    background: stripes
      ? `repeating-linear-gradient(0deg, hsl(${h1} 80% 58%) 0 14%, hsl(${h2} 85% 70%) 14% 22%)`
      : `radial-gradient(circle at 50% 40%, hsl(${h2} 95% 82%), hsl(${h1} 80% 52%) 70%)`,
    boxShadow: `0 0 16px hsl(${h1} 90% 60% / .55)`,
  };
};

const Flame = ({ size = 16 }: { size?: number }) => (
  <svg className={s.flame} width={size * 0.8} height={size} viewBox="0 0 20 26" aria-hidden="true">
    <path d="M10 1C12 7 18 10 18 17a8 8 0 0 1-16 0c0-5 4-7 5-11 1 3 3 4 3 7 2-2 2-6 0-12z" fill="#ffb54a" />
    <path d="M10 12c1 3 4 4 4 7a4 4 0 0 1-8 0c0-2 2-3 2-5 1 1 2 1 2-2z" fill="#fff1c8" />
  </svg>
);
const KIND_ICON: Record<Kind, ReactNode> = {
  paper: <><ellipse cx="12" cy="13" rx="7" ry="8" fill="#e5533c" /><path d="M5.5 10.5h13M5.5 15.5h13" stroke="#ffb07a" strokeWidth="1" /><rect x="9" y="3.5" width="6" height="2" fill="#3a2418" /><rect x="9" y="20.5" width="6" height="2" fill="#3a2418" /></>,
  post: <><rect x="11" y="13" width="2" height="10" fill="#4a3424" /><rect x="7.5" y="4" width="9" height="10" rx="1" fill="#ffcf86" /><path d="M7.5 9h9M12 4v10" stroke="#9a6a3a" strokeWidth="1" /><rect x="6.5" y="2.5" width="11" height="2" fill="#3a2418" /></>,
  bridge: <><path d="M2 20c5-7 15-7 20 0" stroke="#8b8378" strokeWidth="2.4" fill="none" /><circle cx="6" cy="12" r="2.6" fill="#ff9a4a" /><circle cx="12" cy="9.5" r="2.6" fill="#ffcf86" /><circle cx="18" cy="12" r="2.6" fill="#ff9a4a" /></>,
  river: <><path d="M2 19c3 2 6-2 10 0s7-2 10 0" stroke="#5a7ab0" strokeWidth="1.6" fill="none" /><path d="M6 16h12l-2 3H8z" fill="#5a3a24" /><rect x="8.5" y="8" width="7" height="8" rx="1" fill="#ffd9a0" /></>,
  kite: <><path d="M12 2l7 9-7 11-7-11z" fill="#ffc35a" /><path d="M12 2v20M5 11h14" stroke="#b5702a" strokeWidth="1" /><path d="M12 22c-2 1 1 2-1 3" stroke="#f3e6cc" strokeWidth="1" fill="none" /></>,
  great: <><ellipse cx="12" cy="13" rx="9.5" ry="9" fill="#ff7a3a" /><path d="M3 10h18M3 16h18M12 4v18" stroke="#ffd2a0" strokeWidth="1" /><rect x="8" y="2.5" width="8" height="2" fill="#3a2418" /><circle cx="12" cy="13" r="4" fill="#fff1c8" opacity=".7" /></>,
};
const UP_ICON: Record<UpId, ReactNode> = {
  glow: <><circle cx="12" cy="12" r="4" fill="#ffb54a" /><circle cx="12" cy="12" r="8" fill="none" stroke="#ffb54a" strokeWidth="1.4" strokeDasharray="2 2" /><circle cx="12" cy="12" r="11" fill="none" stroke="#ffb54a" strokeWidth="1" opacity=".5" /></>,
  bright: <><path d="M6 4h12l-1 16H7z" fill="#fff1c8" /><path d="M6.5 9h11M7 15h10" stroke="#e5a050" strokeWidth="1" /></>,
  burn: <path d="M12 2c2 6 7 8 7 14a7 7 0 0 1-14 0c0-4 3-6 4-9 1 2 2 3 3 5 1-3 1-6 0-10z" fill="#ff8a3a" />,
  drum: <><ellipse cx="12" cy="8" rx="8" ry="3" fill="#e5533c" /><path d="M4 8v8c0 2 4 3 8 3s8-1 8-3V8" fill="#8a3a24" /><path d="M4 8c0 2 4 3 8 3s8-1 8-3" fill="none" stroke="#f3e6cc" strokeWidth="1" /></>,
  quick: <path d="M4 18c4 0 6-3 8-6s4-6 8-6M14 6h6v6" stroke="#ffcf86" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />,
  night: <path d="M15 3a8 8 0 1 0 6 12A7 7 0 0 1 15 3z" fill="#e7d9bf" />,
};
const HELPER_ICON = (
  <><circle cx="10" cy="6" r="3" fill="#e7d9bf" /><path d="M6 22l2-9h4l2 9" fill="#3a4a7a" /><path d="M12 12l6-4" stroke="#8a6a44" strokeWidth="1.6" /><circle cx="19" cy="7" r="2.4" fill="#ffb54a" /></>
);

export function LanternNight({ locale }: { locale: Locale }) {
  const t = lanternStrings[locale];
  const ctl = useCozy();
  const host = useRef<HTMLDivElement>(null);
  const sc = useRef<Scene2D | null>(null);
  const scTown = useRef<TownId>("river");
  const scOwnKey = useRef("");
  const st = useRef<State>(newState(1));
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [phone, setPhone] = useState(false);
  const progress = useLoadProgress({ game: "lanternnight", files: phone ? ART_M : ART, on: !ready });
  const [phase, setPhase] = useState<"menu" | "play">("menu");
  const [menuOver, setMenuOver] = useState(false);
  const [hasSave, setHasSave] = useState(false);
  const [, setTick] = useState(0);
  const [tab, setTab] = useState<0 | 1 | 2>(0);
  const [pops, setPops] = useState<Pop[]>([]);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [book, setBook] = useState(false);
  const [rules, setRules] = useState(false);
  const [away, setAway] = useState<number | null>(null);
  const [hint, setHint] = useState<Advice | null>(null);
  const [hintAt, setHintAt] = useState<{ x: number; y: number } | null>(null);
  const [firstAt, setFirstAt] = useState<{ x: number; y: number } | null>(null);
  const [sure, setSure] = useState(false);
  const [festCard, setFestCard] = useState(false);
  const [pick, setPick] = useState<TownId>("harbour");
  const [last, setLast] = useState<{ n: number; x: number } | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.tagline);
  const fx = FX[locale];
  const fxList = useRef<Fx[]>([]);
  const fxId = useRef(0);
  const lightRef = useRef<HTMLSpanElement>(null);
  const meterRef = useRef<HTMLDivElement>(null);
  const helpRef = useRef<HTMLDivElement>(null);
  const shown = useRef(-1);
  const [bump, setBump] = useState(0);
  const combo = useRef({ v: 0, last: 0 });
  const [ff, setFF] = useState<Firefly | null>(null);
  const nextFF = useRef(0);
  const [flash, setFlash] = useState(0);
  const [stamp, setStamp] = useState(0);
  const [glint, setGlint] = useState(0);
  const queued = useRef(false);
  const popId = useRef(0);
  const lastFinds = useRef(0);
  const festSeen = useRef(false);
  const taughtUsed = useRef(false);
  const helpSeen = useRef(0);
  const samples = useRef<[number, number][]>([]);
  const topRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const dockRef = useRef<HTMLDivElement>(null);
  const cardEdges = (el: HTMLElement) => {
    el.toggleAttribute("data-l", el.scrollLeft > 2);
    el.toggleAttribute("data-r", el.scrollLeft + el.clientWidth < el.scrollWidth - 2);
  };
  const cardsRO = useRef<ResizeObserver | null>(null);
  const cardsRef = useCallback((el: HTMLDivElement | null) => {
    cardsRO.current?.disconnect();
    cardsRO.current = null;
    if (!el) return;
    const ro = new ResizeObserver(() => cardEdges(el));
    ro.observe(el);
    for (const k of Array.from(el.children)) ro.observe(k);
    cardsRO.current = ro;
    el.addEventListener("wheel", (e) => {
      if (el.scrollWidth <= el.clientWidth || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      const max = el.scrollWidth - el.clientWidth;
      if ((e.deltaY < 0 && el.scrollLeft <= 0) || (e.deltaY > 0 && el.scrollLeft >= max - 1)) return;
      e.preventDefault();
      el.scrollLeft += e.deltaY;
    }, { passive: false });
  }, []);
  const fitRef = useRef<() => void>(() => undefined);
  const embedded = !!useEmbed();
  const o = onlineStrings[locale];

  // ---- Challenge: a fresh Riverside Quay each for 3 minutes; the page sends its log of actions, the table replays it
  const [mode, setMode] = useState<"solo" | "race">("solo");
  const race = mode === "race";
  const solo = useRef<State | null>(null);
  const raceBase = useRef<State>(newState(1));
  const raceLog = useRef("");
  const raceLastT = useRef(0);
  const raceRound = useRef(0);
  const sentAt = useRef(0);
  const sentN = useRef(-1);
  const [raceEnd, setRaceEnd] = useState<EndCard | null>(null);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);
  const table = useTable({
    game: "lanternnight",
    locale,
    onNoOpponent: () => toSolo(),
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
  });
  const round = useOnlineRound({ table, locale, game: "lanternnight", active: race, profile, setProfile, setEnd: setRaceEnd, say });
  const view = round.view;
  const clock = useRaceClock(table, race);
  const racePub = clock.race?.pub as { seed: number } | undefined;
  const raceLive = race && round.live && clock.running && (clock.left ?? 1) > 0;
  const raceNow = () => (clock.race ? Math.max(0, Math.min(RACE_S, (Date.now() - table.local(clock.race.startsAt)) / 1000)) : 0);
  const raceNowRef = useRef(raceNow);
  raceNowRef.current = raceNow;
  const sendLog = (force?: boolean) => {
    const now = performance.now();
    if (!force && raceLog.current.length === sentN.current && now - sentAt.current < 2000) return;
    if (!force && now - sentAt.current < 350) return;
    sentAt.current = now;
    sentN.current = raceLog.current.length;
    table.send({ t: "race", d: { log: raceLog.current } });
  };

  /** what the town should show: the town, the lanterns owned, the sky; `jump` copies every lantern's state at once */
  const show = (jump?: boolean) => {
    const g = st.current, v = sc.current;
    if (!v) return;
    if (scTown.current !== g.town) {
      scTown.current = g.town;
      scOwnKey.current = "";
      v.setTown(g.town);
      jump = true;
    }
    const key = KINDS.map((k) => g.lv[k]).join(",");
    if (key !== scOwnKey.current) {
      scOwnKey.current = key;
      const own = new Uint8Array(townOf(g.town).spots.length);
      for (const i of ownedSpots(g)) own[i] = 1;
      v.setOwned(own);
    }
    if (jump) v.setLit(g.lit);
    v.setSky(skyCount(g), skyShare(g));
  };
  /** a spot's place on screen, in the game box's own pixels (screenOf gives the window's) */
  const spotAt = (i: number) => {
    const p = sc.current?.screenOf(i), b = host.current?.getBoundingClientRect();
    return p && b ? { x: p.x - b.left, y: p.y - b.top } : null;
  };
  /** the lamplighters' chains since the last frame, drawn once each */
  const fireHelpers = (out: HelperTap[]) => {
    let any = false;
    for (const h of out) {
      if (h.at <= helpSeen.current) continue;
      helpSeen.current = h.at;
      // the lamplighter's flame arcs to the lantern first, then the wave runs (looks only: the light is already counted)
      sc.current?.fire(h.chain.order, h.chain.depth, h.at + TORCH_S, h.at + TORCH_S + litFor(st.current));
      torchTo(h.spot);
      chainFx(h.chain, TORCH_S);
      any = true;
    }
    if (any) {
      sfx.match();
      setTimeout(() => sfx.helper(), TORCH_S * 1000);
    }
  };

  useEffect(() => {
    if (!race || !racePub || !view || view.round === raceRound.current) return;
    raceRound.current = view.round;
    const had = (view.race?.mine as { log?: string } | undefined)?.log ?? "";
    const acts = decodeLog(had) ?? [];
    raceLog.current = acts.length ? had : "";
    raceLastT.current = acts.length ? acts[acts.length - 1][0] : 0;
    sentN.current = -1;
    raceBase.current = newState(racePub.seed);
    for (const x of acts) apply(raceBase.current, x);
    st.current = clone(raceBase.current);
    helpSeen.current = st.current.st;
    samples.current = [];
    show(true);
    say("think", o.getReady);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, view?.round, racePub]);
  const wasCounting = useRef(false);
  useEffect(() => {
    if (wasCounting.current && !clock.counting && race && view?.status === "playing") {
      say("happy", o.go);
      sfx.find();
    }
    wasCounting.current = clock.counting;
  }, [clock.counting, race, view?.status, say, o.go]);

  // ---- the town loads behind the start card
  useEffect(() => {
    addFontCss("/fonts/letterpress.css");
    setProfile(loadProfile());
    const saved = load();
    if (saved) {
      st.current = saved.st;
      setHasSave(saved.st.total > 0 || saved.st.towns > 0);
    } else st.current = newState((Math.random() * 2 ** 31) >>> 0);
    lastFinds.current = st.current.found.length;
    festSeen.current = festivalDone(st.current);
    helpSeen.current = st.current.st;
    const touch = matchMedia("(pointer: coarse)").matches;
    const small = Math.min(screen.width, screen.height) < 600 && touch;
    setPhone(small);
    let cancelled = false;
    let made: Scene2D | null = null;
    import("./town2d")
      .then((m) =>
        host.current
          ? m.mountTown(host.current, {
              tier: tierFor(QUALITY, touch),
              phone: small,
              clock: () => st.current.st,
              onTap: (spot, x, y) => onTapRef.current(spot, x, y),
              onSlow: (tr) => saveTier(QUALITY, tr),
            }, st.current.town)
          : null,
      )
      .then((v) => {
        if (!v) return;
        if (cancelled) return v.dispose();
        made = v;
        sc.current = v;
        scTown.current = st.current.town;
        scOwnKey.current = "";
        show(true);
        setReady(true);
        if (queued.current) begin();
      })
      .catch(() => !cancelled && setFailed(true));
    const sync = () =>
      loadCloud<{ s?: unknown; at?: number }>(SAVE_GAME).then((cloud) => {
        if (cancelled || raceRef.current) return;
        const theirs = cloud?.s ? sanitize(cloud.s, st.current.seed) : null;
        if (theirs && further(theirs, st.current)) {
          st.current = theirs;
          try {
            localStorage.setItem(SAVE, JSON.stringify({ s: theirs, at: typeof cloud?.at === "number" ? cloud.at : Date.now() }));
          } catch {
            /* storage full or blocked */
          }
          lastFinds.current = theirs.found.length;
          festSeen.current = festivalDone(theirs);
          helpSeen.current = theirs.st;
          setHasSave(true);
          show(true);
        } else if (st.current.total > 0) saveCloud(SAVE_GAME, { s: st.current, at: Date.now() });
      });
    void sync();
    addEventListener(ACCOUNT_EVENT, sync);
    return () => {
      cancelled = true;
      removeEventListener(ACCOUNT_EVENT, sync);
      made?.dispose();
      sc.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // test runs only (window.__GL_TEST__): where lanterns are on screen, and the state
  useEffect(() => {
    const w = window as unknown as { __GL_TEST__?: boolean; __ln?: unknown };
    if (!w.__GL_TEST__) return;
    w.__ln = {
      at: (spot: number) => sc.current?.screenOf(spot) ?? null,
      st: () => st.current,
      owned: () => ownedSpots(st.current),
      ff: () => (nextFF.current = 1),
      fest: () => festRef.current(),
      give: (n: number) => {
        st.current.light += n;
        st.current.total += n;
        st.current.life += n;
      },
    };
  }, []);

  // keep the town between the HUD's top and its dock
  useEffect(() => {
    const fit = () => {
      const root = host.current?.getBoundingClientRect();
      if (!root) return;
      let top = 0, bot = 0;
      if (phase === "play" && topRef.current) for (const el of Array.from(topRef.current.parentElement!.querySelectorAll<HTMLElement>("[data-ln-top]"))) top = Math.max(top, el.getBoundingClientRect().bottom - root.top);
      if (phase === "play" && dockRef.current) bot = root.bottom - dockRef.current.getBoundingClientRect().top;
      sc.current?.insets(Math.max(0, top), Math.max(0, bot));
    };
    fit();
    fitRef.current = fit;
    const ro = new ResizeObserver(fit);
    if (host.current) ro.observe(host.current);
    if (topRef.current) ro.observe(topRef.current);
    if (dockRef.current) ro.observe(dockRef.current);
    return () => ro.disconnect();
  }, [phase, ready, menuOver]);

  // ---- the clock: the engine steps 10 times a second, the HUD redraws with it; saves every 5 s and when hidden
  useEffect(() => {
    if (phase !== "play") return;
    let last = performance.now(), lastSave = last, ticks = 0;
    const id = window.setInterval(() => {
      const now = performance.now();
      const dt = Math.min(5, (now - last) / 1000);
      last = now;
      const out: HelperTap[] = [];
      if (raceRef.current) {
        const v = clone(raceBase.current);
        const at = raceNowRef.current();
        if (at > v.t) step(v, at - v.t, out);
        st.current = v;
        fireHelpers(out);
        show();
        if (raceLiveRef.current) sendLog(at >= RACE_S - 0.3);
      } else {
        const g = st.current;
        step(g, dt, out);
        fireHelpers(out);
        show();
        if (g.found.length > lastFinds.current) {
          lastFinds.current = g.found.length;
          sfx.find();
          pushToast({ kind: "find", text: t.newDesign, sub: fill(t.found, { n: g.found.length, m: BOOK_N }) });
        }
        if (!festSeen.current && festivalDone(g)) {
          festSeen.current = true;
          festFx();
          sfx.festival();
          haptic(40);
          pushToast({ kind: "fest", text: t.festDone, sub: t.skyFull });
          say("win", t.skyFull);
        }
        if (now - lastSave > 5000) {
          lastSave = now;
          save(g);
        }
      }
      // light a second: the last 10 s of light gathered
      const sm = samples.current;
      sm.push([now, st.current.total]);
      while (sm.length > 2 && now - sm[0][0] > 10000) sm.shift();
      if (++ticks % 10 === 0) fitRef.current();
      stepFxRef.current();
      if (hintRef.current?.kind === "tap") setHintAt(spotAt(hintRef.current.spot));
      if (st.current.taps === 0 && !raceRef.current) {
        const first = ownedSpots(st.current).find((j) => !isLit(st.current, j));
        setFirstAt(first !== undefined ? spotAt(first) : null);
      } else setFirstAt(null);
      setTick((k) => (k + 1) % 1e9);
    }, 100);
    const hide = () => {
      if (!document.hidden || raceRef.current) return;
      save(st.current);
      flushCloud(SAVE_GAME);
    };
    document.addEventListener("visibilitychange", hide);
    addEventListener("pagehide", hide);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", hide);
      removeEventListener("pagehide", hide);
      if (!raceRef.current) save(st.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const pushToast = (x: Omit<Toast, "id">) => {
    const id = ++popId.current;
    setToasts((ts) => [...ts.slice(-2), { ...x, id }]);
    setTimeout(() => setToasts((ts) => ts.filter((y) => y.id !== id)), 4200);
  };
  const busy = () => phase !== "play" || menuOver || book || away !== null || festCard || (race && !raceLive);

  // ---- effects (30 Nov 2026, the approved "more happening" mockup): looks only, the light always comes from the engine
  const addFx = (f: Omit<Fx, "id" | "end" | "delay">, delay = 0) => {
    const list = fxList.current;
    if (list.length >= MAX_FX) list.splice(0, list.length - MAX_FX + 1);
    list.push({ ...f, delay, id: ++fxId.current, end: performance.now() + (f.d + delay) * 1000 + 60 });
  };
  const boxAt = (el: HTMLElement | null) => {
    const b = host.current?.getBoundingClientRect(), c = el?.getBoundingClientRect();
    return b && c ? { x: c.left - b.left + c.width / 2, y: c.top - b.top + c.height / 2 } : null;
  };
  /** a flame leaves (x, y) after `delay` and arcs into the light counter */
  const flyIn = (x: number, y: number, n: number, gold?: boolean, spread = 0, delay = 0) => {
    const to = boxAt(lightRef.current);
    if (!to) return;
    for (let i = 0; i < n; i++) {
      const sx = x + (Math.random() - 0.5) * spread, sy = y + (Math.random() - 0.5) * spread;
      const dx = to.x - sx, dy = to.y - sy;
      addFx({ k: "fly", x: sx, y: sy, dx, dy, up: -Math.min(90, 30 + Math.abs(dx) * 0.15), d: rnd(0.75, 1.05), gold }, delay + i * 0.04);
    }
  };
  const burst = (x: number, y: number, n: number, gold?: boolean, far = 30, delay = 0) => {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + Math.random() * 0.6, r = far * rnd(0.55, 1.1);
      addFx({ k: "sp", x, y, dx: Math.cos(a) * r, dy: Math.sin(a) * r * 0.8 + 14, up: Math.sin(a) * r * 0.5 - 12, d: 0.6, gold }, delay);
    }
  };
  const ringAt = (x: number, y: number, w: number, d = 0.7, gold?: boolean, delay = 0) => addFx({ k: "ring", x, y, w, d, gold }, delay);
  const textAt = (x: number, y: number, n: string, gold?: boolean, delay = 0) => addFx({ k: "lv", x, y, n, d: 1.2, gold }, delay);
  /** a chain's wave: each lantern throws a flame into the counter as it lights; a long one sends a sky lantern up */
  const chainFx = (c: Chain, delay = 0) => {
    const n = c.order.length, every = Math.max(1, Math.ceil(n / 36));
    let lastP: { x: number; y: number } | null = null, deep = 0;
    c.order.forEach((j, k) => {
      const p = spotAt(j);
      if (!p) return;
      const d0 = delay + c.depth[k] * STEP_S;
      if (c.depth[k] >= deep) {
        deep = c.depth[k];
        lastP = p;
      }
      if (k === 0) ringAt(p.x, p.y, 56, 0.6, false, d0);
      if (k % every) return;
      burst(p.x, p.y, k === 0 ? 6 : 2, false, 22, d0);
      flyIn(p.x, p.y, 1, false, 0, d0 + 0.05);
    });
    const lp = lastP as { x: number; y: number } | null;
    if (c.sky && lp) {
      const m = boxAt(meterRef.current), at = delay + deep * STEP_S + 0.15;
      const to = m ?? { x: lp.x, y: 30 };
      addFx({ k: "sky", x: lp.x, y: lp.y, dx: to.x - lp.x, dy: to.y - lp.y, d: 3.4 }, at);
      setTimeout(() => {
        setGlint((v) => v + 1);
        if (m) ringAt(m.x, m.y, 70, 0.6, true);
      }, (at + 3.2) * 1000);
    }
  };
  /** a lamplighter's match: a flame arcs from the Lamplighters card (or the town's edge) to the lantern */
  const torchTo = (spot: number) => {
    const p = spotAt(spot);
    if (!p) return;
    const o = boxAt(helpRef.current) ?? { x: 0, y: p.y - 60 };
    addFx({ k: "torch", x: o.x, y: o.y, dx: p.x - o.x, dy: p.y - o.y, up: -50, d: TORCH_S });
    ringAt(p.x, p.y, 48, 0.6, false, TORCH_S);
  };
  /** the festival is complete: fireworks over the town, every lantern lights, the stamp */
  const festFx = () => {
    const b = host.current?.getBoundingClientRect();
    setFlash((f) => f + 1);
    setStamp((v) => v + 1);
    setTimeout(() => setStamp(0), 3200);
    const g = st.current;
    sc.current?.fire(ownedSpots(g), ownedSpots(g).map(() => 0), g.st, g.st + 4);
    if (!b) return;
    for (let k = 0; k < 6; k++) {
      const x = b.width * rnd(0.15, 0.85), y = b.height * rnd(0.12, 0.34), c = FW_COLS[k], far = Math.min(150, b.width * 0.14), at = k * 0.45;
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2, r = far * rnd(0.6, 1);
        addFx({ k: "fw", x, y, dx: Math.cos(a) * r, dy: Math.sin(a) * r, d: 1.5, c }, at);
      }
      ringAt(x, y, far * 2.2, 0.9, true, at);
      setTimeout(() => sfx.boom(), at * 1000);
    }
  };
  /** one step of the effects, from the 10 Hz clock */
  const stepFx = () => {
    const now = performance.now();
    const g = st.current;
    let landed = false;
    for (const f of fxList.current) {
      if (f.k === "fly" && !f.landed && now >= f.end - 60) {
        f.landed = true;
        landed = true;
      }
    }
    if (landed) {
      sfx.land();
      setBump((v) => v + 1);
    }
    fxList.current = fxList.current.filter((f) => f.end > now);
    // the counter rolls up to the light (and drops straight to it after a buy)
    if (shown.current < 0 || g.light < shown.current || g.light - shown.current < 1) shown.current = g.light;
    else shown.current += (g.light - shown.current) * 0.35;
    if (raceRef.current) return;
    // solo only: the tap combo cools down, a golden firefly drifts along the water now and then
    if (now - combo.current.last > 800) combo.current.v = Math.max(0, combo.current.v - 0.05);
    if (!nextFF.current) nextFF.current = now + rnd(...FF_FIRST) * 1000;
    if (now >= nextFF.current && !busy()) {
      nextFF.current = now + rnd(...FF_GAP) * 1000;
      const b = host.current?.getBoundingClientRect();
      const ys = ownedSpots(g).map((j) => spotAt(j)?.y).filter((y): y is number => y !== undefined);
      if (b && ys.length) {
        const ltr = Math.random() < 0.5, d = rnd(7, 9);
        const y = Math.max(90, Math.min(b.height - 220, ys.reduce((a, v) => a + v, 0) / ys.length - 16));
        setFF({ id: ++fxId.current, x: ltr ? -30 : b.width + 30, y, dx: (ltr ? 1 : -1) * (b.width + 60), d, end: now + d * 1000 });
        sfx.firefly();
      }
    }
    setFF((f) => (f && now > f.end ? null : f));
  };
  const festRef = useRef(festFx);
  festRef.current = festFx;
  const stepFxRef = useRef(stepFx);
  stepFxRef.current = stepFx;
  const onFirefly = (e: { clientX: number; clientY: number }) => {
    if (busy() || !ff || raceRef.current) return;
    unlock();
    setFF(null);
    const g = st.current;
    const sm = samples.current;
    const perS = sm.length > 1 ? Math.max(0, (sm[sm.length - 1][1] - sm[0][1]) / Math.max(1, (sm[sm.length - 1][0] - sm[0][0]) / 1000)) : 0;
    const got = Math.max(perS * FF_PAY_S, 30);
    gift(g, got);
    show();
    sfx.catchFly();
    haptic(20);
    const b = host.current?.getBoundingClientRect();
    if (b) {
      const x = e.clientX - b.left, y = e.clientY - b.top;
      burst(x, y, 14, true, 44);
      ringAt(x, y, 90, 0.8, true);
      flyIn(x, y, 10, true, 28);
      textAt(x, y - 14, "+" + fmt(got), true);
      textAt(x, y + 18, fill(fx.secs, { n: FF_PAY_S }));
    }
  };

  /** One action in the race: logged with its time and applied to what the log built (the table does the same). */
  const raceAct = (code: number, val?: number): boolean => {
    const b = raceBase.current;
    const a: Act = [Math.max(raceLastT.current, Math.min(RACE_S * 10, Math.ceil(raceNow() * 10))), code];
    if (val !== undefined) a.push(val);
    const probe = clone(b);
    const key = (x: State) => JSON.stringify([x.lv, x.up, x.helpers, x.taps]);
    const k0 = key(probe);
    apply(probe, a);
    if (key(probe) === k0) return false;
    raceBase.current = probe;
    raceLog.current += encodeAct(a, raceLastT.current);
    raceLastT.current = a[0];
    const v = clone(probe);
    const at = raceNow();
    if (at > v.t) step(v, at - v.t);
    st.current = v;
    sendLog();
    return true;
  };

  // ---- taps
  const onTap = (spot: number, x: number, y: number) => {
    if (busy() || spot < 0) return;
    unlock();
    let c: Chain | null;
    if (race) {
      const g = st.current;
      // the same tap on the state the log builds at this moment (what the table will replay)
      const probe = clone(raceBase.current);
      const at = Math.max(raceLastT.current, Math.ceil(raceNow() * 10)) / 10;
      if (at > probe.t) step(probe, at - probe.t);
      c = tapFrom(probe, spot);
      if (!c || !raceAct(TAP, spot)) return;
    } else {
      c = tap(st.current, spot);
      if (!c) return;
      // the combo: quick taps climb ×2…×5 (solo only, paid through gift so a Challenge keeps the engine's rules)
      const cb = combo.current;
      cb.v = Math.min(1, cb.v + 0.08);
      cb.last = performance.now();
      const mult = 1 + Math.floor(cb.v * 4);
      if (mult > 1) {
        gift(st.current, c.got * (mult - 1));
        c = { ...c, got: c.got * mult };
      }
    }
    const g = st.current;
    const at0 = spotAt(spot);
    if (c.spark) {
      // a tap on a lit lantern: a small spark of its own (every tap pays; chains still start from dark ones)
      sc.current?.fire([spot], [0], g.st, g.lit[spot] > g.st ? g.lit[spot] : g.st + litFor(g));
      sfx.spark(Math.floor(combo.current.v * 8));
      if (at0) {
        burst(at0.x, at0.y, 6, true, 22);
        flyIn(at0.x, at0.y, 1);
      }
      const box = host.current?.getBoundingClientRect();
      if (box) {
        const id = ++popId.current;
        setPops((ps) => [...ps.slice(-5), { id, x: x - box.left, y: y - box.top, n: 0, got: fmt(c.got) }]);
        setTimeout(() => setPops((ps) => ps.filter((p) => p.id !== id)), 1200);
      }
      return;
    }
    sc.current?.fire(c.order, c.depth, g.st, g.lit[spot] > g.st ? g.lit[spot] : g.st + litFor(g));
    sfx.chain(c.depth, STEP_S);
    chainFx(c);
    if (c.fresh >= 8) haptic(15);
    setLast({ n: c.fresh, x: 1 + chainK(g) * Math.max(0, c.fresh - 1) });
    const box = host.current?.getBoundingClientRect();
    if (box && c.fresh >= 2) {
      const id = ++popId.current;
      setPops((ps) => [...ps.slice(-5), { id, x: x - box.left, y: y - box.top, n: c.fresh, got: fmt(c.got) }]);
      setTimeout(() => setPops((ps) => ps.filter((p) => p.id !== id)), 2300);
    }
    if (c.sky) {
      setTimeout(() => sfx.sky(), 150 + c.depth[c.depth.length - 1] * 85);
      pushToast({ kind: "sky", text: t.skyUp, sub: fill(t.chain, { n: c.fresh }) });
    }
    if (hint?.kind === "tap") {
      setHint(null);
      setHintAt(null);
    }
  };
  const raceRef = useRef(race);
  raceRef.current = race;
  const raceLiveRef = useRef(raceLive);
  raceLiveRef.current = raceLive;
  const onTapRef = useRef(onTap);
  onTapRef.current = onTap;
  const hintRef = useRef(hint);
  hintRef.current = hint;

  // ---- start
  const begin = () => {
    queued.current = false;
    unlock();
    setPhase("play");
    setMenuOver(false);
    const saved = load();
    if (saved && saved.st.total > 0) {
      const got = offline(st.current, (Date.now() - saved.at) / 1000);
      if (got > 0) setAway(got);
    }
    show(true);
    setQuip(t.tapHint);
  };
  const toSolo = () => {
    if (solo.current) st.current = solo.current;
    solo.current = null;
    setMode("solo");
    setRaceEnd(null);
    helpSeen.current = st.current.st;
    samples.current = [];
    show(true);
  };
  const startRace = () => {
    unlock();
    if (!race) {
      save(st.current);
      solo.current = st.current;
    }
    raceRound.current = 0;
    raceLog.current = "";
    raceLastT.current = 0;
    raceBase.current = newState(1);
    st.current = clone(raceBase.current);
    helpSeen.current = 0;
    samples.current = [];
    setRaceEnd(null);
    setMode("race");
    setPhase("play");
    setMenuOver(false);
    setHint(null);
    show(true);
    say("idle", t.race.help);
  };
  const toMenu = () => {
    if (race) {
      table.leave();
      toSolo();
    }
    setMenuOver(true);
  };
  useOnlineClose(toMenu);
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      startRace();
      void table.join(code.toUpperCase());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (phase !== "menu" || !table.available || embedded) return;
    if (peekPlayLink()) startRace();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table.available]);
  const play = () => {
    if (race) {
      table.leave();
      toSolo();
    }
    if (!ready) {
      queued.current = true;
      return;
    }
    if (phase === "play") setMenuOver(false);
    else begin();
  };
  const startOver = () => {
    st.current = newState((Math.random() * 2 ** 31) >>> 0);
    st.current.born = Date.now();
    lastFinds.current = 0;
    festSeen.current = false;
    helpSeen.current = 0;
    samples.current = [];
    save(st.current);
    show(true);
    setSure(false);
    setLast(null);
    setHasSave(false);
    setPhase("play");
    setMenuOver(false);
  };
  const openFest = () => {
    const g = st.current;
    if (!festivalDone(g)) return;
    const i = TOWNS.indexOf(g.town);
    setPick(TOWNS[(i + 1) % TOWNS.length]);
    setFestCard(true);
  };
  const goTown = () => {
    const g = st.current;
    if (!festivalDone(g)) return;
    const n = moveOn(g, pick);
    st.current = n;
    festSeen.current = false;
    helpSeen.current = 0;
    samples.current = [];
    lastFinds.current = n.found.length;
    save(n);
    show(true);
    setFestCard(false);
    setHint(null);
    setLast(null);
    sfx.festival();
    say("happy", fill(t.festN, { n: n.towns + 1 }));
    const p = profile ?? loadProfile();
    recordGame(p, { won: true, score: n.towns, difficulty: "lanternnight-solo", practice: taughtUsed.current });
    setProfile({ ...p });
  };

  // ---- buying
  const buy = (kind: "kind" | "up" | "hire", id?: Kind | UpId) => {
    if (busy()) return;
    let ok = false;
    const g = st.current;
    const had = new Set(ownedSpots(g));
    if (race) {
      const code = kind === "kind" ? buyCode(KINDS.indexOf(id as Kind)) : kind === "up" ? upCode(UPS.findIndex((u) => u.id === id)) : HIRE;
      ok = raceAct(code);
    } else if (kind === "kind") ok = buyKind(g, id as Kind);
    else if (kind === "up") ok = buyUp(g, id as UpId);
    else ok = hire(g);
    if (ok) {
      sfx.buy();
      haptic(10);
      show();
      // the new lantern hangs on the string with a ring and a glint; "Lv n" rises over its card, in front of the dock
      const n = st.current;
      if (kind === "kind")
        for (const j of ownedSpots(n)) {
          if (had.has(j)) continue;
          const p = spotAt(j);
          if (p) {
            ringAt(p.x, p.y, 64, 0.8, true, 0.25);
            burst(p.x, p.y, 8, true, 26, 0.25);
          }
          if (!isLit(n, j)) sc.current?.fire([j], [0], n.st + 0.25, n.st + 1.1);
        }
      const b = host.current?.getBoundingClientRect();
      const card = dockRef.current?.querySelector<HTMLElement>(`[data-ln-card="${kind === "hire" ? "hire" : id}"]`)?.getBoundingClientRect();
      if (b && card) {
        const lv = kind === "kind" ? n.lv[id as Kind] : kind === "up" ? n.up[id as UpId] : n.helpers;
        textAt(card.left - b.left + card.width / 2, card.top - b.top + 4, `Lv ${lv}`, true);
      }
      if (hint && (hint.kind === "hire" ? kind === "hire" : hint.kind === "buy" ? kind === "kind" && hint.k === id : hint.kind === "up" && kind === "up" && hint.id === id)) setHint(null);
      setTick((k) => k + 1);
    } else sfx.nope();
  };

  // ---- Teach me
  const teach = () => {
    const g = st.current;
    const a = advise(g);
    setHint(a);
    taughtUsed.current = true;
    setProfile(noteTeach(profile));
    let line = t.teach.wait;
    if (a.kind === "tap") {
      line = t.teach.tap;
      sc.current?.look(a.spot);
      setHintAt(spotAt(a.spot));
    } else if (a.kind === "buy") {
      line = fill(t.teach.buy, { x: t.kinds[a.k][0] });
      setTab(0);
    } else if (a.kind === "up") {
      line = fill(t.teach.up, { x: t.ups[a.id][0] });
      setTab(TOWN_UPS.includes(a.id) ? 1 : 2);
    } else if (a.kind === "hire") {
      line = t.teach.hire;
      setTab(2);
    } else if (a.kind === "move") {
      line = t.teach.move;
      openFest();
    }
    setMood("think");
    setQuip(line);
    return line;
  };

  // keys: 1–3 the dock's tabs, + − zoom
  useEffect(() => {
    if (phase !== "play") return;
    const k = (e: KeyboardEvent) => {
      const tg = e.target as HTMLElement | null;
      if (tg && (tg.tagName === "INPUT" || tg.tagName === "TEXTAREA")) return;
      if (e.key === "1" || e.key === "2" || e.key === "3") setTab((Number(e.key) - 1) as 0 | 1 | 2);
      else if (e.key === "+" || e.key === "=") sc.current?.zoom(0.85);
      else if (e.key === "-") sc.current?.zoom(1.18);
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [phase]);

  const g = st.current;
  const own = ownedSpots(g);
  const litNow = own.reduce((a, j) => a + (isLit(g, j) ? 1 : 0), 0);
  const sky = skyCount(g);
  const share = skyShare(g);
  const done = festivalDone(g);
  const sm = samples.current;
  const comboX = race ? 1 : 1 + Math.floor(combo.current.v * 4);
  const rate = sm.length > 1 ? Math.max(0, (sm[sm.length - 1][1] - sm[0][1]) / Math.max(1, (sm[sm.length - 1][0] - sm[0][0]) / 1000)) : 0;
  const endSkin = useMemo(() => cozyEnd({ kicker: t.tagline }), [t.tagline]);
  const showCard = phase === "menu" || menuOver;
  const raceOk = onlineMode(table, embedded, "race", o.race).length > 0;
  const townName = t.towns[g.town][0];
  const gap = helpGap(g);
  const nextHelp = g.helpers > 0 && isFinite(gap) ? Math.min(1, Math.max(0, 1 - (g.nextHelp - g.st) / gap)) : 0;

  type Card = { key: string; icon: ReactNode; name: string; does: string; lv?: number; cost: string; can: boolean; locked?: boolean; owned?: boolean; onBuy: () => void; hinted: boolean };
  const cards: Card[] = [];
  const upCard = (id: UpId) => {
    const u = UPS.find((x) => x.id === id)!;
    const lv = g.up[id], max = lv >= u.max;
    cards.push({
      key: id, icon: <svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true">{UP_ICON[id]}</svg>, name: t.ups[id][0], does: t.ups[id][1],
      lv, cost: max ? t.maxed : fmt(upCost(id, lv)), can: !max && canUp(g, id), owned: max, onBuy: () => buy("up", id), hinted: hint?.kind === "up" && hint.id === id,
    });
  };
  if (tab === 0) {
    let lockedShown = false;
    for (const k of KINDS) {
      const isOpen = opened(g, k);
      if (!isOpen && lockedShown) break;
      if (!isOpen) lockedShown = true;
      const lv = g.lv[k], full = lv >= room(g, k);
      cards.push({
        key: k, icon: <svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true">{KIND_ICON[k]}</svg>, name: t.kinds[k][0],
        does: isOpen ? t.kinds[k][1] : fill(t.opensAt, { n: fmt(KIND[k].open) }), lv, cost: full ? t.allPlaced : fmt(costOf(k, lv)), can: isOpen && canBuy(g, k),
        locked: !isOpen, owned: full, onBuy: () => buy("kind", k), hinted: hint?.kind === "buy" && hint.k === k,
      });
    }
  } else if (tab === 1) TOWN_UPS.forEach(upCard);
  else {
    const full = g.helpers >= MAX_HELPERS;
    cards.push({
      key: "hire", icon: <svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true">{HELPER_ICON}</svg>, name: t.helper[0], does: t.helper[1], lv: g.helpers,
      cost: full ? t.maxed : fmt(helperCost(g.helpers)), can: !full && canHire(g), owned: full, onBuy: () => buy("hire"), hinted: hint?.kind === "hire",
    });
    HELP_UPS.forEach(upCard);
  }

  if (failed) return <No3d locale={locale} />;

  return (
    <GameShell
      locale={locale}
      scene="lanternnight"
      modes={[{ id: "solo", label: t.play }]}
      mode="solo"
      onMode={() => undefined}
      hideModes
      stats={null}
      edge
      noCoach
      noAudio
      hopInside
      look={`${cz.look} ${s.look}`}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      end={race ? raceEnd : null}
      endSkin={endSkin}
      help={race ? t.race.help : t.rules.join(" ")}
      overlay={
        phase === "play" && race && !raceEnd && !menuOver ? (
          table.phase !== "live" ? (
            <OnlineOverlay table={table} locale={locale} game="lanternnight" look={cz.online} />
          ) : (
            <RaceCountdown table={table} locale={locale} game="lanternnight" />
          )
        ) : undefined
      }
      teach={phase === "play" && !showCard && !race ? { onClick: teach } : null}
    >
      <div {...ctl.rootProps} className={`${cz.root} ${s.root}`}>
        <div ref={host} className={s.space} aria-label={gameName("lanternnight", locale)} role="img" />

        {phase === "play" && !showCard && (!race || (table.phase === "live" && !clock.counting)) && (
          <div className={s.hud}>
            <div ref={topRef} className={s.top} data-gl-bar="">
              <div className={s.tl} data-ln-top="">
                <button type="button" className={s.ib} aria-label={t.menu} title={t.menu} onClick={() => (race ? toMenu() : setMenuOver(true))}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">{ICONS.menu}</svg>
                </button>
                <HopChip quiet className={s.hop} />
                <div className={`${s.dust} ${s.lightBox}`} data-ln-top="">
                  <div className={s.lightRow}>
                    <Flame size={22} />
                    <span ref={lightRef} className={`${s.big} ${bump ? (bump % 2 ? s.bumpA : s.bumpB) : ""}`}>
                      {fmt(shown.current >= 0 ? shown.current : g.light)}
                      {comboX > 1 && (
                        <span key={comboX} className={s.combo}>
                          ×{comboX}
                        </span>
                      )}
                    </span>
                  </div>
                  <div className={s.rate}>
                    <b>{t.light}</b> <span>{fill(t.perSec, { n: fmt(rate) })}</span>
                  </div>
                </div>
              </div>
              <div className={s.tr} data-ln-top="">
                <button type="button" className={s.ib} aria-label={`${t.book}, ${fill(t.found, { n: g.found.length, m: BOOK_N })}`} title={t.book} onClick={() => setBook(true)}>
                  <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h7a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-5a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h5z" fill="none" stroke="#ffcf86" strokeWidth="1.8" strokeLinejoin="round" /></svg>
                  {g.found.length > 0 && <span className={s.count}>{g.found.length}</span>}
                </button>
                <AudioMenu locale={locale} className={s.ib} />
                <button type="button" className={s.ib} aria-label="Full screen" onClick={ctl.toggleFull}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ctl.full ? ICONS.exitFull : ICONS.full}</svg>
                </button>
              </div>
            </div>
            <div className={s.fest} data-ln-top="">
              <div className={s.k}>
                {townName}
                {g.towns > 0 && <> · {fill(t.festN, { n: g.towns + 1 })}</>}
              </div>
              <div className={s.festT}>{sky > 0 ? fill(t.sky, { n: sky, m: SKY_GOAL }) : fill(t.lit, { n: litNow, m: own.length })}</div>
              <div ref={meterRef} className={s.meter}>
                <i key={glint} className={glint ? s.glint : ""} style={{ width: `${Math.max(2, share * 100)}%` }} />
              </div>
              {race && (
                <div className={s.raceBox}>
                  <RaceStrip table={table} locale={locale} emotes />
                </div>
              )}
            </div>

            {g.helpers > 0 && (
              <div ref={helpRef} className={`${s.panel} ${s.left} ${s.helpers}`}>
                <div className={s.k}>{t.helpers}</div>
                <div className={s.hrow}>
                  {Array.from({ length: Math.min(g.helpers, 8) }, (_, i) => <span key={i} className={s.hdot} />)}
                  {g.helpers > 8 && <span>+{g.helpers - 8}</span>}
                </div>
                <div className={s.hrow}>
                  <span className={s.hbar}>
                    <i style={{ width: `${nextHelp * 100}%` }} />
                  </span>
                </div>
              </div>
            )}
            {last && last.n >= 2 && (
              <div className={`${s.panel} ${s.right} ${s.side}`}>
                <div className={s.k}>{t.thisChain}</div>
                <div className={s.row}>
                  <span>{t.chainLit}</span>
                  <b>{last.n}</b>
                </div>
                <div className={s.row}>
                  <span>{t.bonus}</span>
                  <b>×{fmtX(last.x, locale)}</b>
                </div>
                <div className={s.row}>
                  <span>{t.best}</span>
                  <b>{g.bestChain}</b>
                </div>
              </div>
            )}

            {firstAt && (
              <>
                <div className={s.tapRing} style={{ left: firstAt.x, top: firstAt.y }} />
                <div className={s.tapNote} style={{ left: firstAt.x, top: firstAt.y }}>
                  <b>{t.tapHint}</b>
                  <span>{t.tapSub}</span>
                </div>
              </>
            )}
            {hint?.kind === "tap" && hintAt && <div className={s.tapRing} style={{ left: hintAt.x, top: hintAt.y }} />}
            {pops.map((p) => (
              <div key={p.id} className={s.chainPop} style={{ left: p.x, top: p.y - 24 }} aria-hidden="true">
                {p.n > 0 && <b>{fill(t.chain, { n: p.n })}</b>}
                <small>+{p.got} {t.light}</small>
              </div>
            ))}

            <div className={s.toasts} role="status">
              {toasts.map((x) => (
                <div key={x.id} className={`${s.toast} ${x.kind === "fest" ? s.t_flare : x.kind === "find" ? s.t_life : ""}`}>
                  <small>{x.text}</small>
                  {x.sub && <b>{x.sub}</b>}
                </div>
              ))}
            </div>

            {/* bottom: the shop dock */}
            <div ref={dockRef} className={s.dock}>
              <div className={s.tabs} role="tablist">
                {t.tabs.map((name, i) => (
                  <button key={name} type="button" role="tab" aria-selected={tab === i} className={tab === i ? s.tabOn : ""} onClick={() => setTab(i as 0 | 1 | 2)}>
                    {name}
                  </button>
                ))}
              </div>
              <div key={tab} className={s.cards} ref={cardsRef} onScroll={(e) => cardEdges(e.currentTarget)}>
                {cards.map((c) => (
                  <button
                    key={c.key}
                    data-ln-card={c.key}
                    type="button"
                    className={`${s.card} ${c.can ? s.can : ""} ${c.locked ? s.locked : ""} ${c.owned ? s.owned : ""} ${c.hinted ? s.hinted : ""}`}
                    disabled={!!c.locked || c.owned}
                    onClick={c.onBuy}
                    title={c.does}
                  >
                    {!!c.lv && <span className={s.lv}>Lv {c.lv}</span>}
                    <span className={s.cIcon}>{c.icon}</span>
                    <span className={s.cName}>{c.name}</span>
                    <span className={s.cDoes}>{c.does}</span>
                    <span className={s.cCost}>
                      {!c.owned && !c.locked && <Flame size={12} />} {c.locked ? "" : c.cost}
                    </span>
                  </button>
                ))}
              </div>
              {!race && (
                <button type="button" className={`${s.festBox} ${done ? s.festReady : ""} ${hint?.kind === "move" ? s.hinted : ""}`} onClick={openFest} disabled={!done}>
                  <small>{t.nextFest}</small>
                  <em>{done ? t.skyFull : fill(t.skyPct, { p: Math.floor(share * 100) })}</em>
                </button>
              )}
            </div>

            <div className={s.fx} aria-hidden="true">
              {fxList.current.map((f) => {
                const base = { left: f.x, top: f.y, "--dx": `${f.dx ?? 0}px`, "--dy": `${f.dy ?? 0}px`, "--up": `${f.up ?? 0}px`, "--d": `${f.d}s`, animationDelay: `${f.delay}s` } as CSSProperties;
                const inner = { animationDelay: `${f.delay}s` };
                if (f.k === "fly" || f.k === "torch")
                  return (
                    <span key={f.id} className={s.fly} style={base}>
                      <span style={inner}>
                        <span className={f.k === "torch" ? s.torch : f.gold ? s.flameGold : s.flame2} />
                      </span>
                    </span>
                  );
                if (f.k === "sp" || f.k === "fw")
                  return (
                    <span key={f.id} className={f.k === "fw" ? s.fw : s.sp} style={base}>
                      <span className={s.ember} style={f.c ? ({ "--c": f.c } as CSSProperties) : f.gold ? ({ "--c": "#ffe27a" } as CSSProperties) : undefined} />
                    </span>
                  );
                if (f.k === "ring") return <span key={f.id} className={`${s.fxRing} ${f.gold ? s.fxRingGold : ""}`} style={{ ...base, width: f.w, height: f.w }} />;
                if (f.k === "sky")
                  return (
                    <span key={f.id} className={s.skyUp} style={base}>
                      <span className={s.skyLamp} />
                    </span>
                  );
                return (
                  <span key={f.id} className={`${s.lvPop} ${f.gold ? s.lvGold : ""}`} style={base}>
                    {f.n}
                  </span>
                );
              })}
              {flash > 0 && <span key={flash} className={s.flash} />}
              {stamp > 0 && (
                <div key={stamp} className={s.stamp}>
                  <b>{t.festDone}</b>
                  <span>{t.skyFull}</span>
                </div>
              )}
            </div>
            {ff && !race && (
              <span key={ff.id} className={s.ffWrap} style={{ left: ff.x, top: ff.y, "--dx": `${ff.dx}px`, "--d": `${ff.d}s` } as CSSProperties}>
                <span className={s.ffBob}>
                  <button type="button" className={s.ff} aria-label={fx.firefly} title={fx.firefly} onClick={onFirefly}>
                    <i />
                  </button>
                </span>
              </span>
            )}
          </div>
        )}

        {race && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}

        {/* welcome back */}
        {away !== null && phase === "play" && (
          <div className={s.wrap}>
            <div className={s.box} role="dialog" data-own-scroll="" aria-label={t.away}>
              <div className={s.k}>{t.away}</div>
              <div className={s.awayGot}>{fill(t.awayGot, { n: fmt(away) })}</div>
              <button type="button" className={s.b1} onClick={() => setAway(null)}>
                {t.collect}
              </button>
            </div>
          </div>
        )}

        {/* the festival is complete: take the glow to the next town */}
        {festCard && done && !showCard && (
          <div className={s.wrap} onClick={() => setFestCard(false)}>
            <div className={`${s.box} ${s.festCard}`} role="dialog" data-own-scroll="" aria-label={t.festDone} onClick={(e) => e.stopPropagation()}>
              <button type="button" className={s.close} aria-label={t.back} onClick={() => setFestCard(false)}>
                ×
              </button>
              <div className={s.k}>{t.festDone}</div>
              <h2 className={s.h2}>{t.skyFull}</h2>
              <p className={s.p}>{fill(t.litTonight, { town: townName, n: own.length })}</p>
              <div className={s.stats3}>
                <div>
                  <b>×{g.bestChain}</b>
                  <span>{t.best}</span>
                </div>
                <div>
                  <b>+{Math.round((g.towns + 1) * TOWN_BONUS * 100)}%</b>
                  <span>{t.kept}</span>
                </div>
                <div>
                  <b>
                    {g.found.length} / {BOOK_N}
                  </b>
                  <span>{t.book}</span>
                </div>
              </div>
              <div className={s.k}>{t.pickTown}</div>
              <div className={s.towns}>
                {TOWNS.filter((id) => id !== g.town).map((id) => (
                  <button key={id} type="button" className={`${s.townBtn} ${pick === id ? s.townOn : ""}`} aria-pressed={pick === id} onClick={() => setPick(id)}>
                    <b>{t.towns[id][0]}</b>
                    <span>{t.towns[id][1]}</span>
                  </button>
                ))}
              </div>
              <button type="button" className={s.b1} onClick={goTown}>
                {fill(t.goTo, { town: t.towns[pick][0] })}
              </button>
            </div>
          </div>
        )}

        {/* the lantern book */}
        {book && (
          <div className={s.wrap} onClick={() => setBook(false)}>
            <div className={`${s.box} ${s.bookBox}`} role="dialog" data-own-scroll="" aria-label={t.book} onClick={(e) => e.stopPropagation()}>
              <button type="button" className={s.close} aria-label={t.back} onClick={() => setBook(false)}>
                ×
              </button>
              <h2 className={s.h2}>{t.book}</h2>
              <p className={s.p}>{fill(t.found, { n: g.found.length, m: BOOK_N })}</p>
              <p className={s.small}>{t.bookNote}</p>
              <div className={s.bookGrid}>
                {Array.from({ length: BOOK_N }, (_, i) => (
                  <span key={i} className={`${s.design} ${g.found.includes(i) ? "" : s.designOff}`} style={g.found.includes(i) ? designOf(i) : undefined} />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* start card (also Menu during play) */}
        {showCard && (
          <div className={`${s.wrap} ${s.startWrap}`}>
            <div ref={cardRef} className={`${s.box} ${s.start}`} role="dialog" data-own-scroll="" aria-label={gameName("lanternnight", locale)}>
              {menuOver && (
                <button type="button" className={s.close} aria-label={t.back} title={t.back} onClick={() => setMenuOver(false)}>
                  ×
                </button>
              )}
              <div className={s.k}>Idle · {t.towns.river[0]}</div>
              <h1 className={s.logo}>{gameName("lanternnight", locale)}</h1>
              <p className={s.p}>{t.tagline}</p>
              {(hasSave || phase === "play") && (
                <div className={s.saveLine}>
                  <Flame size={22} />
                  <span>
                    <b>
                      {townName} · {fill(t.festN, { n: g.towns + 1 })}
                    </b>
                    <small>
                      {fmt(g.light)} {t.light} · {fill(t.sky, { n: sky, m: SKY_GOAL })}
                    </small>
                  </span>
                </div>
              )}
              <button type="button" data-gl-play="" className={`${s.b1} ${s.play} gl-fill`} style={{ "--p": ready ? 0 : (progress ?? 0.06) } as CSSProperties} onClick={play}>
                {ready ? (hasSave || phase === "play" ? t.carryOn : t.play) : t.loading}
              </button>
              <div className={s.row}>
                {raceOk && (
                  <button type="button" className={s.b2} onClick={startRace}>
                    {t.race.title}
                  </button>
                )}
                <button type="button" className={s.b2} onClick={() => setRules(true)}>
                  {t.howTo}
                </button>
              </div>
              {raceOk && <p className={s.small}>{t.race.sub}</p>}
              {(hasSave || phase === "play") && (
                <button type="button" className={s.link} onClick={() => setSure(true)}>
                  {t.startOver}
                </button>
              )}
              {sure && (
                <div className={s.sure}>
                  <p>{t.sure}</p>
                  <div>
                    <button type="button" className={s.danger} onClick={startOver}>
                      {t.startOver}
                    </button>
                    <button type="button" className={s.link} onClick={() => setSure(false)}>
                      {t.back}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
        {rules && (
          <div className={s.wrap} onClick={() => setRules(false)}>
            <div className={s.box} role="dialog" data-own-scroll="" aria-label={t.howTo} onClick={(e) => e.stopPropagation()}>
              <h2 className={s.h2}>{t.howTo}</h2>
              <ol className={s.rules}>
                {t.rules.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ol>
              <button type="button" className={s.b1} onClick={() => setRules(false)}>
                {t.gotIt}
              </button>
            </div>
          </div>
        )}
      </div>
    </GameShell>
  );
}
