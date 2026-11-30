"use client";

/**
 * Starseed: an idle clicker in a real-looking 3D star system (approved 26 Nov 2026, canvas "Idle game 2: Starseed, start to
 * finish"). Tap to pull in stardust, build worlds that mine it, drag their orbits into 2 : 1 and 3 : 2 resonance, tap the star
 * as the tuned worlds line up, catch comets, go supernova for starseeds. The system (system.ts, three.js) comes in with import()
 * on mount behind the start card; Play fills as it arrives and a press before it's ready is kept.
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
  BOOSTS, FINDS, GOOD_S, SHOP_ORDER, UPS, WORLDS, advise, buyMoon, buyUp, buyWorld, canBuyMoon, canBuyUp, canBuyWorld, canNova,
  catchComet, costOf, fmt, moonCost, newState, nova, offline, pairs, resonance, sanitize, seedMult, seedsFor, setOrbit,
  snapOrbit, stage, stageAt, step, tap, gift, owned, tapValue, totalRate, tuned, upCost, fireBoost, wdef, SEED_BONUS, type Advice, type BoostId,
  type FindId, type State, type UpId, type WorldId,
} from "./engine";
import { starSfx as sfx } from "./audio";
import { EmoteBubble, OnlineOverlay, RaceCountdown, RaceStrip, useRaceClock, useOnlineClose } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { peekPlayLink } from "../shared/playLink";
import { useEmbed } from "../shared/EmbedContext";
import { RACE_S, COMET, TAP, apply, boostCode, clone, decodeLog, encodeAct, moonCode, orbitCode, upCode, worldCode, type Act } from "./race";
import { starseedStrings, fill } from "./strings";
import { FX } from "./fx";
import type { System, Look } from "./system";
import s from "./starseed.module.css";

const SAVE = "gl-starseed";
const SAVE_GAME = "starseed";
const QUALITY = "gl-starseed-q";
/** The files the system waits for (also listed in system.ts; not imported from there, that would pull three.js in). */
const NAMES = ["sun", "rocky", "ocean", "night", "clouds", "ice", "gas", "ring", "giant", "deep", "moon", "sky"];
const ART = NAMES.map((n) => `/starseed/${n}.webp`);
const ART_M = NAMES.map((n) => `/starseed/m/${n}.webp`);
const ICON: Record<WorldId | "moon", string> = {
  rocky: "/starseed/icon_rocky.webp", ocean: "/starseed/icon_ocean.webp", ice: "/starseed/icon_ice.webp", gas: "/starseed/icon_gas.webp",
  giant: "/starseed/icon_giant.webp", deep: "/starseed/icon_deep.webp", moon: "/starseed/icon_moon.webp",
};
const STAGE_COL = ["#ff6a3d", "#ffbf5a", "#fff2d6", "#8fb4ff", "#ffffff"];

type Pop = { id: number; x: number; y: number; n: string; big?: boolean };
/** one effect on the fx layer, in the HUD's pixels: a sparkle flying to the counter, a burst, a ring, a "Lv n" */
type Fx = { id: number; k: "fly" | "sp" | "ring" | "lv"; x: number; y: number; dx?: number; dy?: number; up?: number; d: number; end: number; delay?: number; gold?: boolean; w?: number; n?: string; landed?: boolean };
type Shoot = { id: number; x: number; y: number; dx: number; dy: number; d: number; end: number };
const SHOOT_FIRST: [number, number] = [20, 35];
const SHOOT_GAP: [number, number] = [30, 50];
const SHOOT_PAY_S = 20;
const MAX_FX = 90;
const rnd = (a: number, b: number) => a + Math.random() * (b - a);
type Toast = { id: number; kind: "stage" | "life" | "boost" | "flare"; text: string; sub?: string };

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
  // a signed-in player's star follows them to their other devices (src/lib/cloudSave.ts)
  saveCloud(SAVE_GAME, data);
}
/** which of two saves to keep across devices: the later Start over, then more supernovas, then more mass */
const further = (a: State, b: State) => (a.born !== b.born ? a.born > b.born : a.systems !== b.systems ? a.systems > b.systems : a.mass > b.mass);
const fmtX = (m: number, locale: Locale) => new Intl.NumberFormat(locale, { maximumFractionDigits: 1, minimumFractionDigits: m % 1 ? 1 : 0 }).format(m);

const Dust = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z" fill="#ffd58a" />
  </svg>
);
const Seed = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="5" fill="#c9b8ff" />
    <circle cx="12" cy="12" r="9.5" fill="none" stroke="#c9b8ff" strokeWidth="1.6" strokeDasharray="3 3" />
  </svg>
);
const UP_ICON: Record<UpId, ReactNode> = {
  pull: <path d="M12 3v10M7 9l5 5 5-5M5 20h14" stroke="#ffd58a" strokeWidth="2" fill="none" strokeLinecap="round" />,
  corona: <><circle cx="12" cy="12" r="4" fill="#ffb46a" />{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <path key={a} d="M12 3v3" transform={`rotate(${a} 12 12)`} stroke="#ffb46a" strokeWidth="2" strokeLinecap="round" />)}</>,
  gravity: <><circle cx="15" cy="9" r="3" fill="#bfe6ff" /><path d="M13 11L4 20" stroke="#9fd8ff" strokeWidth="2" strokeLinecap="round" /></>,
  harmony: <><circle cx="12" cy="12" r="3" fill="#d6caff" /><circle cx="12" cy="12" r="7" fill="none" stroke="#d6caff" strokeWidth="1.5" /><circle cx="12" cy="12" r="10.5" fill="none" stroke="#d6caff" strokeWidth="1.2" strokeDasharray="2 2" /></>,
  night: <path d="M15 3a8 8 0 1 0 6 12A7 7 0 0 1 15 3z" fill="#cfd8ff" />,
};
const BOOST_LOOK: Record<BoostId, { bg: string; glow: string; icon: ReactNode }> = {
  flare: { bg: "radial-gradient(#ffe6a8,#e8892e)", glow: "rgba(255,170,80,.5)", icon: <path d="M12 2l2 6 6-2-4 5 5 3-6 1 1 6-4-4-4 4 1-6-6-1 5-3-4-5 6 2z" fill="#fff6e0" /> },
  shower: { bg: "radial-gradient(#d9f3ff,#4f9ad6)", glow: "rgba(120,200,255,.45)", icon: <><circle cx="16" cy="8" r="3" fill="#fff" /><path d="M14 10L5 19M11 6L3 14" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" /></> },
  warp: { bg: "radial-gradient(#e7dcff,#7b62d6)", glow: "rgba(170,140,255,.45)", icon: <path d="M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" /> },
  lock: { bg: "radial-gradient(#d8ffe9,#2f9f78)", glow: "rgba(110,230,180,.4)", icon: <><circle cx="12" cy="12" r="3" fill="#fff" /><ellipse cx="12" cy="12" rx="9" ry="4" fill="none" stroke="#fff" strokeWidth="1.6" /></> },
};

export function Starseed({ locale }: { locale: Locale }) {
  const t = starseedStrings[locale];
  const stName = (i: number) => (i < 4 ? t.stages[i] : t.novaReady);
  const ctl = useCozy();
  const host = useRef<HTMLDivElement>(null);
  const sys = useRef<System | null>(null);
  const st = useRef<State>(newState(1));
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [phone, setPhone] = useState(false);
  const progress = useLoadProgress({ game: "starseed", files: phone ? ART_M : ART, on: !ready });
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
  const [sure, setSure] = useState(false);
  const [novaCard, setNovaCard] = useState(false);
  const [born, setBorn] = useState<number | null>(null);
  const [dragTip, setDragTip] = useState<{ id: WorldId; r: number; tunedNow: boolean } | null>(null);
  const [cometAt, setCometAt] = useState<{ x: number; y: number } | null>(null);
  const [starAt, setStarAt] = useState<{ x: number; y: number; r: number } | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.tagline);
  const queued = useRef(false);
  const fx = FX[locale];
  const fxList = useRef<Fx[]>([]);
  const fxId = useRef(0);
  const dustRef = useRef<HTMLDivElement>(null);
  const shown = useRef(-1);
  const [bump, setBump] = useState(0);
  const combo = useRef({ v: 0, last: 0 });
  const [shoot, setShoot] = useState<Shoot | null>(null);
  const nextShoot = useRef(0);
  const emitAt = useRef<Partial<Record<WorldId, number>>>({});
  const tickSec = useRef(-1);
  const [flash, setFlash] = useState(0);
  const [stamp, setStamp] = useState<{ id: number; x: number } | null>(null);
  const [cele, setCele] = useState<{ id: number; title: string; sub?: string } | null>(null);
  const popId = useRef(0);
  const lastStage = useRef(0);
  const lastFinds = useRef(0);
  const taughtUsed = useRef(false);
  const topRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const dockRef = useRef<HTMLDivElement>(null);
  // the card row scrolls sideways when its cards don't fit (a supernova box or a narrow window): faded edges say there's
  // more, and a mouse wheel over it scrolls it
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

  // ---- Challenge: a new red dwarf each for 3 minutes; the page sends its log of actions, the table replays it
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
    game: "starseed",
    locale,
    onNoOpponent: () => toSolo(),
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
  });
  const round = useOnlineRound({ table, locale, game: "starseed", active: race, profile, setProfile, setEnd: setRaceEnd, say });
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

  /** what the 3D system should show */
  const lookOf = (g: State): Look => {
    const tu = new Set<WorldId>(), off = new Set<WorldId>();
    for (const p of pairs(g)) for (const w of [p.a, p.b]) (p.k !== null ? tu : off).add(w);
    return { stage: stage(g), lv: g.lv, r: g.r, moon: g.moon, tuned: [...tu], full: [...tu].filter((w) => !off.has(w)), systems: g.systems };
  };
  const show = (jump?: boolean) => {
    const g = st.current;
    sys.current?.setLook(lookOf(g), jump);
    sys.current?.setClock(g.st, g.comet, g.alignLeft, g.flareLeft);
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
    lastStage.current = 0;
    show(true);
    say("think", o.getReady);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, view?.round, racePub]);
  const wasCounting = useRef(false);
  useEffect(() => {
    if (wasCounting.current && !clock.counting && race && view?.status === "playing") {
      say("happy", o.go);
      sfx.grow();
    }
    wasCounting.current = clock.counting;
  }, [clock.counting, race, view?.status, say, o.go]);

  // ---- the system loads behind the start card
  useEffect(() => {
    addFontCss("/fonts/terrazzo.css");
    setProfile(loadProfile());
    const saved = load();
    if (saved) {
      st.current = saved.st;
      setHasSave(saved.st.mass > 0 || saved.st.systems > 0);
    } else st.current = newState((Math.random() * 2 ** 31) >>> 0);
    lastStage.current = stage(st.current);
    lastFinds.current = st.current.found.length;
    const touch = matchMedia("(pointer: coarse)").matches;
    const small = Math.min(screen.width, screen.height) < 600 && touch;
    setPhone(small);
    let cancelled = false;
    let made: System | null = null;
    import("./system")
      .then((m) =>
        host.current
          ? m.mountSystem(host.current, {
              tier: tierFor(QUALITY, touch),
              phone: small,
              onTap: (x, y) => onTapRef.current(x, y),
              onComet: (x, y) => onCometRef.current(x, y),
              onDrag: (id, r, done) => onDragRef.current(id, r, done),
              onPick: (id) => onPickRef.current(id),
              onSlow: (tr) => saveTier(QUALITY, tr),
            })
          : null,
      )
      .then((v) => {
        if (!v) return;
        if (cancelled) return v.dispose();
        made = v;
        sys.current = v;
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
          lastStage.current = stage(theirs);
          lastFinds.current = theirs.found.length;
          setHasSave(true);
          show(true);
        } else if (st.current.mass > 0) saveCloud(SAVE_GAME, { s: st.current, at: Date.now() });
      });
    void sync();
    addEventListener(ACCOUNT_EVENT, sync);
    return () => {
      cancelled = true;
      removeEventListener(ACCOUNT_EVENT, sync);
      made?.dispose();
      sys.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // test runs only (window.__GL_TEST__): where things are on screen, and the state
  useEffect(() => {
    const w = window as unknown as { __GL_TEST__?: boolean; __ss?: unknown };
    if (!w.__GL_TEST__) return;
    w.__ss = {
      at: (what: WorldId | "star" | "comet") => sys.current?.screenOf(what) ?? null,
      st: () => st.current,
      shoot: () => (nextShoot.current = 1),
      perfect: () => perfectRef.current(),
    };
  }, []);

  // keep the system centred between the HUD's top and its dock
  useEffect(() => {
    const fit = () => {
      const root = host.current?.getBoundingClientRect();
      if (!root) return;
      // the HUD's lowest top piece (on phones the stardust and the ladder sit under the buttons) and its highest bottom piece
      let top = 0, bot = 0;
      if (phase === "play" && topRef.current) for (const el of Array.from(topRef.current.querySelectorAll<HTMLElement>(":scope > *, :scope > * > *"))) top = Math.max(top, el.getBoundingClientRect().bottom - root.top);
      if (phase === "play" && dockRef.current) {
        let up = dockRef.current.getBoundingClientRect().top;
        // phones stack the side panels just above the dock, whose height changes (the Supernova row): 27 Nov 2026 the
        // alignment card sat hidden behind it
        host.current!.parentElement!.style.setProperty("--dockH", `${Math.round(root.bottom - up)}px`);
        for (const el of Array.from(host.current!.parentElement!.querySelectorAll<HTMLElement>("[data-ss-low]"))) {
          const r = el.getBoundingClientRect();
          if (r.top > root.top + root.height / 2) up = Math.min(up, r.top);
        }
        bot = root.bottom - up;
      }
      // the start card stands on the right of wide frames: centre the system in the room left of it
      let right = 0;
      const card = cardRef.current?.getBoundingClientRect();
      if (card && card.width && card.left > root.left + root.width * 0.3 && card.top < root.top + root.height / 2) right = root.right - card.left + 24;
      sys.current?.insets(Math.max(0, top), Math.max(0, bot), right);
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
      if (raceRef.current) {
        const v = clone(raceBase.current);
        const at = raceNowRef.current();
        if (at > v.t) step(v, at - v.t);
        st.current = v;
        show();
        if (raceLiveRef.current) sendLog(at >= RACE_S - 0.3);
      } else {
        const g = st.current;
        step(g, dt);
        show();
        const sg = stage(g);
        if (sg > lastStage.current) {
          lastStage.current = sg;
          sfx.grow();
          haptic(30);
          const id = ++fxId.current;
          if (sg < 4) {
            setCele({ id, title: t.newStage, sub: stName(sg) });
            say("win", stName(sg));
          } else {
            setCele({ id, title: t.novaReady });
            say("win", t.novaReady);
          }
          setTimeout(() => setCele((c) => (c?.id === id ? null : c)), 3600);
          const sp = sys.current?.screenOf("star");
          if (sp) {
            for (let i = 0; i < 3; i++) ringAt(sp.x, sp.y, 260 + i * 120, 1.2, true, i * 0.2);
            burst(sp.x, sp.y, 18, true, 120);
          }
        }
        if (g.found.length > lastFinds.current) {
          lastFinds.current = g.found.length;
          sfx.find();
          pushToast({ kind: "life", text: t.newLife, sub: t.finds[g.found[g.found.length - 1]] });
        }
        if (now - lastSave > 5000) {
          lastSave = now;
          save(g);
        }
      }
      stepFxRef.current();
      if (++ticks % 10 === 0) fitRef.current();
      setCometAt(sys.current?.screenOf("comet") ?? null);
      setStarAt(sys.current?.screenOf("star") ?? null);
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
  const pop = (x: number, y: number, n: string, big?: boolean) => {
    const id = ++popId.current;
    setPops((ps) => [...ps.slice(-14), { id, x, y, n, big }]);
    setTimeout(() => setPops((ps) => ps.filter((p) => p.id !== id)), 900);
  };
  // ---- effects (30 Nov 2026, the approved "more happening" mockup): looks only, the stardust always comes from the engine
  const addFx = (f: Omit<Fx, "id" | "end">, delay = 0) => {
    const list = fxList.current;
    if (list.length >= MAX_FX) list.splice(0, list.length - MAX_FX + 1);
    list.push({ ...f, delay, id: ++fxId.current, end: performance.now() + (f.d + delay) * 1000 + 60 });
  };
  /** the counter's middle in the HUD's pixels */
  const counterAt = () => {
    const b = host.current?.getBoundingClientRect(), c = dustRef.current?.getBoundingClientRect();
    if (!b || !c) return null;
    return { x: c.left - b.left + Math.min(c.width, 90) / 2, y: c.top - b.top + c.height / 2 };
  };
  /** stardust leaves (x, y) and arcs into the counter */
  const flyIn = (x: number, y: number, n: number, gold?: boolean, spread = 0) => {
    const to = counterAt();
    if (!to) return;
    for (let i = 0; i < n; i++) {
      const sx = x + (Math.random() - 0.5) * spread, sy = y + (Math.random() - 0.5) * spread;
      const dx = to.x - sx, dy = to.y - sy;
      addFx({ k: "fly", x: sx, y: sy, dx, dy, up: -Math.min(90, 30 + Math.abs(dx) * 0.18), d: rnd(0.8, 1.15), gold });
    }
  };
  const burst = (x: number, y: number, n: number, gold?: boolean, far = 46) => {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + Math.random() * 0.6, r = far * rnd(0.55, 1.1);
      addFx({ k: "sp", x, y, dx: Math.cos(a) * r, dy: Math.sin(a) * r * 0.8 + 18, up: Math.sin(a) * r * 0.5 - 14, d: 0.6, gold });
    }
  };
  const ringAt = (x: number, y: number, w: number, d = 0.7, gold?: boolean, delay = 0) => addFx({ k: "ring", x, y, w, d, gold }, delay);
  const worldAt = (id: WorldId | "star") => sys.current?.screenOf(id) ?? null;
  /** one step of the effects, from the 10 Hz clock */
  const stepFx = () => {
    const now = performance.now();
    const g = st.current;
    // what has landed: the counter bumps with a glassy tick
    let landed = false;
    for (const f of fxList.current) {
      if (f.k === "fly" && !f.landed && now >= f.end - 60) {
        f.landed = true;
        landed = true;
      }
    }
    if (landed) {
      sfx.land();
      setBump((b) => b + 1);
    }
    fxList.current = fxList.current.filter((f) => f.end > now);
    // every world sends its stardust in: more levels, more often
    const flare = g.alignLeft > 0 || g.flareLeft > 0;
    for (const id of owned(g)) {
      const at = emitAt.current[id] ?? now + rnd(0, 1500);
      if (now < at) {
        emitAt.current[id] = at;
        continue;
      }
      emitAt.current[id] = now + Math.max(650, 2300 - Math.log2(1 + g.lv[id]) * 320) * (flare ? 0.6 : 1) * rnd(0.85, 1.15);
      const p = worldAt(id);
      if (!p) continue;
      ringAt(p.x, p.y, Math.max(26, p.r * 3), 0.6, flare);
      flyIn(p.x, p.y, 1 + (g.lv[id] >= 25 ? 1 : 0), flare, p.r);
    }
    // the last 3 s before an alignment tick
    if (tuned(g) > 0 && g.alignLeft <= 0) {
      const sec = Math.ceil(g.nextAlign - g.st);
      if (sec >= 1 && sec <= 3 && sec !== tickSec.current) {
        tickSec.current = sec;
        sfx.tick(sec === 1);
      }
    }
    // the counter rolls up to the stardust (and drops straight to it after a buy)
    if (shown.current < 0 || g.dust < shown.current || g.dust - shown.current < 1) shown.current = g.dust;
    else shown.current += (g.dust - shown.current) * 0.35;
    if (raceRef.current) return;
    // solo only: the tap combo cools down, shooting stars cross the sky
    if (now - combo.current.last > 700) combo.current.v = Math.max(0, combo.current.v - 0.05);
    if (!nextShoot.current) nextShoot.current = now + rnd(...SHOOT_FIRST) * 1000;
    if (now >= nextShoot.current && !busy()) {
      nextShoot.current = now + rnd(...SHOOT_GAP) * 1000;
      const b = host.current?.getBoundingClientRect();
      if (b) {
        const ltr = Math.random() < 0.5, d = rnd(2.4, 3.2);
        const x = ltr ? b.width * rnd(0.05, 0.25) : b.width * rnd(0.75, 0.95), y = b.height * rnd(0.16, 0.3);
        setShoot({ id: ++fxId.current, x, y, dx: (ltr ? 1 : -1) * b.width * rnd(0.45, 0.6), dy: b.height * rnd(0.14, 0.24), d, end: now + d * 1000 });
        sfx.shoot();
      }
    }
    setShoot((sh) => (sh && now > sh.end ? null : sh));
  };
  const stepFxRef = useRef(stepFx);
  stepFxRef.current = stepFx;
  const onShoot = (e: { clientX: number; clientY: number }) => {
    if (busy() || !shoot || raceRef.current) return;
    unlock();
    const b = host.current?.getBoundingClientRect();
    setShoot(null);
    const g = st.current;
    const got = Math.max(totalRate(g) * SHOOT_PAY_S, tapValue(g) * 10);
    gift(g, got);
    show();
    sfx.catchStar();
    haptic(20);
    if (b) {
      const x = e.clientX - b.left, y = e.clientY - b.top;
      burst(x, y, 12, true);
      ringAt(x, y, 90, 0.7, true);
      flyIn(x, y, 6, true, 30);
      pop(x, y, "+" + fmt(got), true);
      pop(x, y + 34, fill(fx.secs, { n: SHOOT_PAY_S }));
    }
  };
  /** a perfect alignment: a flash, rings out of the star and round every world, the stamp */
  const perfectFx = () => {
    const sp = worldAt("star");
    sfx.perfect();
    setFlash((f) => f + 1);
    setStamp({ id: ++fxId.current, x: st.current.alignX });
    setTimeout(() => setStamp(null), 2600);
    if (sp) {
      const big = Math.max(host.current?.clientWidth ?? 800, 400) * 0.8;
      for (let i = 0; i < 3; i++) ringAt(sp.x, sp.y, big, 1.4, false, i * 0.18);
      burst(sp.x, sp.y, 14, true, 90);
    }
    for (const id of owned(st.current)) {
      const p = worldAt(id);
      if (p) ringAt(p.x, p.y, 80, 0.9, true);
    }
  };
  const perfectRef = useRef(perfectFx);
  perfectRef.current = perfectFx;
  const busy = () => phase !== "play" || menuOver || book || away !== null || novaCard || born !== null || (race && !raceLive);

  /** One action in the race: logged with its time and applied to what the log built (the table does the same). */
  const raceAct = (code: number, val?: number): { ok: boolean; before: State } => {
    const b = raceBase.current;
    const before = clone(st.current);
    const a: Act = [Math.max(raceLastT.current, Math.min(RACE_S * 10, Math.ceil(raceNow() * 10))), code];
    if (val !== undefined) a.push(val);
    const probe = clone(b);
    const key = (x: State) => JSON.stringify([x.lv, x.moon, x.up, x.boosts, x.r, x.comets, x.taps]);
    const k0 = key(probe);
    apply(probe, a);
    if (key(probe) === k0) return { ok: false, before };
    raceBase.current = probe;
    raceLog.current += encodeAct(a, raceLastT.current);
    raceLastT.current = a[0];
    const v = clone(probe);
    const at = raceNow();
    if (at > v.t) step(v, at - v.t);
    st.current = v;
    sendLog();
    return { ok: true, before };
  };

  // ---- taps, comets, orbits
  const onTap = (x: number, y: number) => {
    if (busy()) return;
    unlock();
    const g0 = st.current;
    const flareBefore = g0.alignLeft;
    let got = 0, flare: 0 | 1 | undefined;
    if (race) {
      const v0 = tapValue(g0);
      if (!raceAct(TAP).ok) return;
      got = v0;
      if (st.current.alignLeft > flareBefore + 1) flare = st.current.alignX >= 10 ? 0 : 1;
    } else {
      const r = tap(g0);
      got = r.got;
      flare = r.flare;
      // the combo: quick taps climb ×2…×5 (solo only, paid through gift so a race keeps the engine's rules)
      const c = combo.current;
      c.v = Math.min(1, c.v + 0.09);
      c.last = performance.now();
      const mult = 1 + Math.floor(c.v * 4);
      if (mult > 1) {
        gift(g0, got * (mult - 1));
        got *= mult;
      }
    }
    sfx.tap();
    const box = host.current?.getBoundingClientRect();
    const hot = st.current.alignLeft > 0 || st.current.flareLeft > 0;
    if (box) {
      const px = x - box.left, py = y - box.top;
      pop(px, py, "+" + fmt(got), hot || combo.current.v >= 0.25);
      burst(px, py, 4, hot, 34);
      flyIn(px, py, 3, hot, 20);
    }
    sys.current?.pulse(x, y, flare !== undefined);
    if (flare !== undefined) {
      sfx.flare(flare === 0);
      sys.current?.beam(flare === 0);
      haptic(40);
      if (flare === 0) perfectFx();
      else pushToast({ kind: "flare", text: fill(t.flare, { x: st.current.alignX }), sub: t.close });
      say("win", flare === 0 ? t.perfect : t.close);
      if (hint?.kind === "align") setHint(null);
    }
    if (hint?.kind === "tap") setHint(null);
  };
  const onComet = (x: number, y: number) => {
    if (busy()) return;
    unlock();
    let got = 0, boost: BoostId | undefined;
    if (race) {
      const before = st.current;
      const pay = before.comet >= 0;
      const had = { ...raceBase.current.boosts };
      if (!pay || !raceAct(COMET).ok) return onTap(x, y);
      got = Math.max(0, st.current.mass - before.mass);
      boost = BOOSTS.find((b) => st.current.boosts[b.id] > had[b.id])?.id;
    } else {
      const r = catchComet(st.current);
      if (!r) return onTap(x, y);
      got = r.got;
      boost = r.boost;
    }
    sfx.comet();
    haptic(20);
    const box = host.current?.getBoundingClientRect();
    if (box) {
      pop(x - box.left, y - box.top, "+" + fmt(got), true);
      burst(x - box.left, y - box.top, 10, true);
      flyIn(x - box.left, y - box.top, 5, true, 24);
    }
    if (boost) {
      setTimeout(() => sfx.boost(), 250);
      pushToast({ kind: "boost", text: fill(t.boostGot, { x: t.boosts[boost][0] }) });
    }
    if (hint?.kind === "comet") setHint(null);
  };
  const onDrag = (id: WorldId, r: number, done: boolean) => {
    if (busy()) {
      sys.current?.ghost(null);
      setDragTip(null);
      return;
    }
    const g = st.current;
    const snap = snapOrbit(g, id, r);
    const probe = { ...g, r: { ...g.r, [id]: snap } };
    const tunedNow = pairs(probe).some((p) => p.k !== null && (p.a === id || p.b === id));
    if (!done) {
      sys.current?.ghost(id, snap, tunedNow);
      setDragTip({ id, r: snap, tunedNow });
      return;
    }
    sys.current?.ghost(null);
    setDragTip(null);
    const before = tuned(g);
    const ok = race ? raceAct(orbitCode(WORLDS.findIndex((w) => w.id === id)), Math.round(snap * 1000)).ok : setOrbit(g, id, r);
    show();
    if (ok && tuned(st.current) > before) {
      sfx.tune();
      haptic(20);
    }
    if (hint?.kind === "tune") {
      setHint(null);
      sys.current?.hint(null);
    }
  };
  const onPick = (id: WorldId) => {
    if (busy()) return;
    say("think", `${t.worlds[id]}: ${t.dragHint}`);
  };
  const raceRef = useRef(race);
  raceRef.current = race;
  const raceLiveRef = useRef(raceLive);
  raceLiveRef.current = raceLive;
  const onTapRef = useRef(onTap);
  onTapRef.current = onTap;
  const onCometRef = useRef(onComet);
  onCometRef.current = onComet;
  const onDragRef = useRef(onDrag);
  onDragRef.current = onDrag;
  const onPickRef = useRef(onPick);
  onPickRef.current = onPick;

  // ---- start
  const begin = () => {
    queued.current = false;
    unlock();
    setPhase("play");
    setMenuOver(false);
    const saved = load();
    if (saved && saved.st.mass > 0) {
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
    lastStage.current = stage(st.current);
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
    lastStage.current = 0;
    lastFinds.current = 0;
    save(st.current);
    show(true);
    setSure(false);
    setHasSave(false);
    setPhase("play");
    setMenuOver(false);
  };
  const goNova = () => {
    const g = st.current;
    if (!canNova(g)) return;
    const gotSeeds = seedsFor(g);
    sys.current?.nova();
    sfx.nova();
    haptic(80);
    setNovaCard(false);
    setTimeout(() => {
      const n = nova(st.current);
      st.current = n;
      lastStage.current = 0;
      save(n);
      show(true);
      setBorn(gotSeeds);
      const p = profile ?? loadProfile();
      recordGame(p, { won: true, score: n.seeds, difficulty: "starseed-solo", practice: taughtUsed.current });
      setProfile({ ...p });
    }, 1600);
  };

  // ---- buying
  const buy = (kind: "world" | "moon" | "up" | "boost", id: WorldId | UpId | BoostId) => {
    if (busy()) return;
    let ok = false;
    const g = st.current;
    if (race) {
      const code =
        kind === "world" ? worldCode(WORLDS.findIndex((w) => w.id === id)) : kind === "moon" ? moonCode(WORLDS.findIndex((w) => w.id === id)) : kind === "up" ? upCode(UPS.findIndex((u) => u.id === id)) : boostCode(BOOSTS.findIndex((b) => b.id === id));
      ok = raceAct(code).ok;
    } else if (kind === "world") ok = buyWorld(g, id as WorldId);
    else if (kind === "moon") ok = buyMoon(g, id as WorldId);
    else if (kind === "up") ok = buyUp(g, id as UpId);
    else ok = fireBoost(g, id as BoostId);
    if (ok) {
      if (kind === "boost") sfx.boost();
      else {
        sfx.buy();
        sfx.level();
      }
      haptic(10);
      show();
      // the world lights its orbit and bursts; "Lv n" rises over its card, in front of the dock
      if (kind === "world" || kind === "moon") {
        sys.current?.lightUp(id as WorldId);
        const p = worldAt(id as WorldId);
        if (p) {
          burst(p.x, p.y, 10, true, 40);
          ringAt(p.x, p.y, Math.max(60, p.r * 6), 0.8, true);
        }
      }
      const b = host.current?.getBoundingClientRect();
      const card = dockRef.current?.querySelector<HTMLElement>(`[data-ss-card="${kind === "moon" ? "moon-" : ""}${id}"]`)?.getBoundingClientRect();
      if (b && card && kind !== "boost") {
        const n = kind === "world" ? `Lv ${st.current.lv[id as WorldId]}` : kind === "moon" ? t.moon : `Lv ${st.current.up[id as UpId]}`;
        addFx({ k: "lv", x: card.left - b.left + card.width / 2, y: card.top - b.top + 4, d: 1.1, n });
      }
      if (hint && hint.kind === kind && "id" in hint && hint.id === id) setHint(null);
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
    let line = t.teach.tap;
    sys.current?.hint(null);
    if (a.kind === "comet") line = t.teach.comet;
    else if (a.kind === "align") line = t.teach.align;
    else if (a.kind === "nova") {
      line = t.teach.nova;
      setNovaCard(true);
    } else if (a.kind === "world") {
      line = fill(t.teach.buy, { x: t.worlds[a.id] });
      setTab(0);
    } else if (a.kind === "moon") {
      line = fill(t.teach.moon, { x: t.worlds[a.id] });
      setTab(0);
    } else if (a.kind === "up") {
      line = fill(t.teach.up, { x: t.ups[a.id][0] });
      setTab(1);
    } else if (a.kind === "tune") {
      line = fill(t.teach.tune, { x: t.worlds[a.id], y: t.worlds[a.with], k: a.k === 0 ? "2 : 1" : "3 : 2" });
      sys.current?.hint(a.id, a.r);
    }
    setMood("think");
    setQuip(line);
    return line;
  };

  // keys: Space / Enter tap the star, C comet, + − zoom
  useEffect(() => {
    if (phase !== "play") return;
    const k = (e: KeyboardEvent) => {
      const tg = e.target as HTMLElement | null;
      if (tg && (tg.tagName === "INPUT" || tg.tagName === "TEXTAREA" || tg.tagName === "BUTTON")) return;
      const b = host.current?.getBoundingClientRect();
      if (!b) return;
      if (e.code === "Space" || e.code === "Enter") {
        e.preventDefault();
        const c = sys.current?.screenOf("star");
        if (c) onTap(b.left + c.x + (Math.random() - 0.5) * c.r, b.top + c.y + (Math.random() - 0.5) * c.r);
      } else if (e.code === "KeyC") {
        const c = sys.current?.screenOf("comet");
        if (c) onComet(b.left + c.x, b.top + c.y);
      } else if (e.key === "+" || e.key === "=") sys.current?.zoom(0.85);
      else if (e.key === "-") sys.current?.zoom(1.18);
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  });

  const g = st.current;
  const sg = stage(g);
  const prs = pairs(g);
  const res = resonance(g);
  const nTuned = prs.filter((p) => p.k !== null).length;
  const nextAt = sg < 4 ? stageAt(g, sg + 1) : null;
  const toAlign = g.nextAlign - g.st;
  const alignNow = nTuned > 0 && g.alignLeft <= 0 && Math.abs(toAlign) <= GOOD_S;
  const urgent = nTuned > 0 && g.alignLeft <= 0 && toAlign > -GOOD_S && toAlign <= 3;
  const comboX = race ? 1 : 1 + Math.floor(combo.current.v * 4);
  const endSkin = useMemo(() => cozyEnd({ kicker: t.tagline }), [t.tagline]);
  const showCard = phase === "menu" || menuOver;
  const raceOk = onlineMode(table, embedded, "race", o.race).length > 0;
  const fmtSec = (x: number) => `${Math.floor(x / 60)}:${String(Math.max(0, Math.floor(x % 60))).padStart(2, "0")}`;
  const novaFrac = Math.min(1, g.mass / stageAt(g, 4));

  type Card = { key: string; icon: ReactNode; name: string; does: string; lv?: number; cost: string; can: boolean; locked?: boolean; owned?: boolean; onBuy: () => void; hinted: boolean; seed?: boolean;
    /** a world's moon, bought from a strip on the world's own card (12 cards in a row never fit: half the shop hid off screen) */
    moon?: { cost: string; can: boolean; onBuy: () => void; hinted: boolean; does: string } };
  const cards: Card[] = [];
  if (tab === 0) {
    let lockedShown = false;
    for (const id of SHOP_ORDER) {
      const w = wdef(id);
      const open = sg >= w.stage;
      if (!open && lockedShown) break;
      if (!open) lockedShown = true;
      const lv = g.lv[id];
      cards.push({
        key: id, icon: <span className={s.pic} style={{ backgroundImage: `url(${ICON[id]})` }} />, name: t.worlds[id],
        does: open ? t.does[id] : fill(t.opensAt, { stage: stName(w.stage) }), lv, cost: fmt(costOf(id, lv)), can: open && canBuyWorld(g, id), locked: !open,
        onBuy: () => buy("world", id), hinted: hint?.kind === "world" && hint.id === id,
        moon: lv > 0 && !g.moon.includes(id)
          ? { cost: fmt(moonCost(id)), can: canBuyMoon(g, id), onBuy: () => buy("moon", id), hinted: hint?.kind === "moon" && hint.id === id, does: fill(t.moonDoes, { x: t.worlds[id] }) }
          : undefined,
      });
    }
  } else if (tab === 1) {
    for (const u of UPS) {
      const lv = g.up[u.id], max = lv >= u.max;
      cards.push({
        key: u.id, icon: <svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true">{UP_ICON[u.id]}</svg>, name: t.ups[u.id][0], does: t.ups[u.id][1],
        lv, cost: max ? t.maxed : fmt(upCost(u.id, lv)), can: !max && canBuyUp(g, u.id), owned: max, onBuy: () => buy("up", u.id), hinted: hint?.kind === "up" && hint.id === u.id,
      });
    }
  }
  const boostLeft = (b: BoostId) => (b === "flare" ? g.flareLeft : b === "shower" ? g.showerLeft : b === "lock" ? g.lockLeft : 0);

  if (failed) return <No3d locale={locale} />;

  return (
    <GameShell
      locale={locale}
      scene="starseed"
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
            <OnlineOverlay table={table} locale={locale} game="starseed" look={cz.online} />
          ) : (
            <RaceCountdown table={table} locale={locale} game="starseed" />
          )
        ) : undefined
      }
      teach={phase === "play" && !showCard && !race ? { onClick: teach } : null}
    >
      <div {...ctl.rootProps} className={`${cz.root} ${s.root}`}>
        <div ref={host} className={s.space} aria-label={gameName("starseed", locale)} role="img" />

        {phase === "play" && !showCard && (!race || (table.phase === "live" && !clock.counting)) && (
          <div className={s.hud}>
            <div ref={topRef} className={s.top}>
              <div className={s.tl}>
                <button type="button" className={s.ib} aria-label={t.menu} title={t.menu} onClick={() => (race ? toMenu() : setMenuOver(true))}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">{ICONS.menu}</svg>
                </button>
                <HopChip quiet className={s.hop} />
                <div className={s.dust}>
                  <div ref={dustRef} className={`${s.big} ${bump ? (bump % 2 ? s.bumpA : s.bumpB) : ""}`}>
                    {fmt(shown.current >= 0 ? shown.current : g.dust)}
                    {comboX > 1 && (
                      <span key={comboX} className={s.combo}>
                        ×{comboX}
                      </span>
                    )}
                  </div>
                  <div className={s.rate}>
                    <Dust /> <b>{t.dust}</b> <span>{fill(t.perSec, { n: fmt(totalRate(g)) })}</span>
                  </div>
                  {g.seeds > 0 && (
                    <span className={s.seedChip}>
                      <Seed /> {fill(t.seeds, { n: g.seeds })} · +{Math.round(g.seeds * SEED_BONUS * 100)}%
                    </span>
                  )}
                </div>
              </div>
              <div className={s.ladder}>
                <div className={s.kicker}>
                  {stName(sg)}
                  {g.systems > 0 && <> · {fill(t.systemN, { n: g.systems + 1 })}</>}
                </div>
                <div className={s.bars}>
                  {[0, 1, 2, 3, 4].map((i) => (
                    <span key={i} className={i < sg ? s.barDone : i === sg ? s.barNow : s.bar} style={{ "--c": STAGE_COL[i] } as CSSProperties} />
                  ))}
                </div>
                <div className={s.next}>{nextAt ? fill(t.next, { stage: stName(sg + 1), n: fmt(nextAt) }) : `${fmt(g.mass)} ${t.mass}`}</div>
                {race && (
                  <div className={s.raceBox}>
                    <RaceStrip table={table} locale={locale} emotes />
                  </div>
                )}
              </div>
              <div className={s.tr}>
                <button type="button" className={s.ib} aria-label={`${t.life}, ${fill(t.found, { n: g.found.length, m: FINDS.length })}`} title={t.life} onClick={() => setBook(true)}>
                  <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21V10M12 13c-4 0-6-3-6-7 4 0 6 3 6 7zM12 11c3 0 6-2 6-6-4 0-6 3-6 6z" fill="#9ff0c2" /></svg>
                  {g.found.length > 0 && <span className={s.count}>{g.found.length}</span>}
                </button>
                <AudioMenu locale={locale} className={s.ib} />
                <button type="button" className={s.ib} aria-label="Full screen" onClick={ctl.toggleFull}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ctl.full ? ICONS.exitFull : ICONS.full}</svg>
                </button>
              </div>
            </div>

            {/* left: resonance; right: the next alignment */}
            {owned2(g) && (
              <div className={`${s.panel} ${s.left}`} data-ss-low="">
                <div className={s.k}>{t.resonance}</div>
                {prs.map((p) => (
                  <div key={p.a + p.b} className={s.prow}>
                    <span className={s.pair} title={`${t.worlds[p.a]} · ${t.worlds[p.b]}`}>
                      <span className={s.dot} style={{ backgroundImage: `url(${ICON[p.a]})` }} />
                      <i aria-hidden="true">↔</i>
                      <span className={s.dot} style={{ backgroundImage: `url(${ICON[p.b]})` }} />
                      <span className="sr-only">
                        {t.worlds[p.a]}, {t.worlds[p.b]}
                      </span>
                    </span>
                    {p.k !== null ? <b className={s.inTune}>{p.k === 0 ? "2 : 1" : "3 : 2"} · ×{fmtX(p.x, locale)}</b> : <i>{t.offTune}</i>}
                  </div>
                ))}
                <div className={s.ptotal}>
                  <span>{t.total}</span>
                  <b>×{fmtX(res, locale)}</b>
                </div>
                {nTuned === 0 && <p className={s.tip}>{t.tuneTip}</p>}
              </div>
            )}
            {nTuned > 0 && (
              <div className={`${s.panel} ${s.right} ${urgent ? s.alignNow : ""}`} data-ss-low="">
                {g.alignLeft > 0 ? (
                  <>
                    <div className={s.k}>{fill(t.flare, { x: g.alignX })}</div>
                    <div className={s.clockBig}>{Math.ceil(g.alignLeft)}s</div>
                  </>
                ) : alignNow ? (
                  <div className={s.now}>{t.alignNow}</div>
                ) : (
                  <>
                    <div className={s.k}>{t.alignIn}</div>
                    <div className={s.clockBig}>{fmtSec(Math.max(0, toAlign))}</div>
                    {urgent && <div className={s.tapNow}>{fx.tapNow}</div>}
                  </>
                )}
              </div>
            )}

            {starAt && g.taps < 20 && !urgent && (
              <div className={s.ring} style={{ left: starAt.x, top: starAt.y, width: Math.max(120, starAt.r * 3.4), height: Math.max(120, starAt.r * 3.4) }}>
                <span className={s.ringLab}>{t.tapHint}</span>
              </div>
            )}
            {urgent && starAt && <div className={s.pulseRing} style={{ left: starAt.x, top: starAt.y, width: Math.max(120, starAt.r * 3.2), height: Math.max(120, starAt.r * 3.2) }} />}
            {cometAt && (
              <button type="button" className={`${s.comet} ${hint?.kind === "comet" ? s.hinted : ""}`} style={{ left: cometAt.x, top: cometAt.y }} onClick={(e) => onComet(e.clientX, e.clientY)}>
                <span>{t.comet}</span>
              </button>
            )}
            {dragTip && (
              <div className={`${s.dragTip} ${dragTip.tunedNow ? s.dragOk : ""}`}>
                {t.worlds[dragTip.id]} · {dragTip.tunedNow ? t.inTune : t.offTune}
              </div>
            )}
            {pops.map((p) => (
              <span key={p.id} className={`${s.pop} ${p.big ? s.popBig : ""}`} style={{ left: p.x, top: p.y }} aria-hidden="true">
                {p.n}
              </span>
            ))}

            <div className={s.fx} aria-hidden="true">
              {fxList.current.map((f) =>
                f.k === "fly" ? (
                  <span key={f.id} className={s.fly} style={{ left: f.x, top: f.y, "--dx": `${f.dx}px`, "--dy": `${f.dy}px`, "--up": `${f.up}px`, "--d": `${f.d}s` } as CSSProperties}>
                    <span className={f.gold ? s.sparkGold : s.spark} />
                  </span>
                ) : f.k === "sp" ? (
                  <span key={f.id} className={s.sp} style={{ left: f.x, top: f.y, "--dx": `${f.dx}px`, "--dy": `${f.dy}px`, "--up": `${f.up}px` } as CSSProperties}>
                    <span className={f.gold ? s.sparkGold : s.spark} />
                  </span>
                ) : f.k === "ring" ? (
                  <span key={f.id} className={`${s.fxRing} ${f.gold ? s.fxRingGold : ""}`} style={{ left: f.x, top: f.y, width: f.w, height: f.w, "--d": `${f.d}s`, animationDelay: `${f.delay ?? 0}s` } as CSSProperties} />
                ) : (
                  <span key={f.id} className={s.lvPop} style={{ left: f.x, top: f.y }}>
                    {f.n}
                  </span>
                ),
              )}
              {flash > 0 && <span key={flash} className={s.flash} />}
              {stamp && (
                <div key={stamp.id} className={s.stamp}>
                  <b>{t.perfect}</b>
                  <span>{fill(t.flare, { x: stamp.x })}</span>
                </div>
              )}
              {cele && (
                <div key={cele.id} className={s.cele}>
                  <b>{cele.title}</b>
                  {cele.sub && <span>{cele.sub}</span>}
                </div>
              )}
            </div>
            {shoot && (
              <button
                key={shoot.id}
                type="button"
                className={s.shoot}
                style={{ left: shoot.x, top: shoot.y, "--dx": `${shoot.dx}px`, "--dy": `${shoot.dy}px`, "--d": `${shoot.d}s`, "--ang": `${(Math.atan2(shoot.dy, shoot.dx) * 180) / Math.PI}deg` } as CSSProperties}
                aria-label={fx.shoot}
                title={fx.shoot}
                onClick={onShoot}
              >
                <span>
                  <i />
                </span>
              </button>
            )}
            <div className={s.toasts} role="status">
              {toasts.map((x) => (
                <div key={x.id} className={`${s.toast} ${s["t_" + x.kind]}`}>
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
                    {i === 2 && BOOSTS.reduce((a, b) => a + g.boosts[b.id], 0) > 0 && <span className={s.tabCount}>{BOOSTS.reduce((a, b) => a + g.boosts[b.id], 0)}</span>}
                  </button>
                ))}
              </div>
              <div key={tab} className={s.cards} ref={cardsRef} onScroll={(e) => cardEdges(e.currentTarget)}>
                {tab < 2 &&
                  cards.map((c) => (
                    <div key={c.key} className={s.slot}>
                    <button
                      type="button"
                      data-ss-card={c.key}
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
                        {!c.owned && !c.locked && <Dust size={12} />} {c.locked ? "" : c.cost}
                      </span>
                    </button>
                    {c.moon && (
                      <button
                        type="button"
                        data-ss-card={`moon-${c.key}`}
                        className={`${s.moonBtn} ${c.moon.can ? s.can : ""} ${c.moon.hinted ? s.hinted : ""}`}
                        disabled={!c.moon.can}
                        onClick={c.moon.onBuy}
                        title={`${t.moon}: ${c.moon.does}`}
                        aria-label={`${t.moon}: ${c.moon.does}`}
                      >
                        <span className={s.moonPic} style={{ backgroundImage: `url(${ICON.moon})` }} />
                        <span className={s.moonCost}>
                          <Dust size={10} /> {c.moon.cost}
                        </span>
                      </button>
                    )}
                    </div>
                  ))}
                {tab === 2 && (
                  <>
                    {BOOSTS.map((b) => {
                      const left = boostLeft(b.id);
                      const n = g.boosts[b.id];
                      return (
                        <button key={b.id} type="button" className={`${s.card} ${s.boost} ${n > 0 && !left ? s.can : ""}`} disabled={n <= 0 || left > 0} onClick={() => buy("boost", b.id)} title={t.boosts[b.id][1]}>
                          <span className={s.lv}>× {n}</span>
                          <span className={s.bIcon} style={{ background: BOOST_LOOK[b.id].bg, boxShadow: `0 0 16px ${BOOST_LOOK[b.id].glow}` }}>
                            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">{BOOST_LOOK[b.id].icon}</svg>
                          </span>
                          <span className={s.cName}>{t.boosts[b.id][0]}</span>
                          <span className={s.cDoes}>{t.boosts[b.id][1]}</span>
                          <span className={s.cCost}>{left > 0 ? `${Math.ceil(left)}s` : t.use}</span>
                        </button>
                      );
                    })}
                    {!BOOSTS.some((b) => g.boosts[b.id] > 0) && <p className={s.boostNote}>{t.noBoosts}</p>}
                  </>
                )}
              </div>
              {!race && sg >= 3 && (
                <button type="button" className={`${s.nova} ${canNova(g) ? s.novaReady : ""} ${hint?.kind === "nova" ? s.hinted : ""}`} onClick={() => canNova(g) && setNovaCard(true)} disabled={!canNova(g)}>
                  <small>{canNova(g) ? t.novaReady : t.goNova}</small>
                  {!canNova(g) && <em>{Math.floor(novaFrac * 100)}%</em>}
                  <span className={s.novaBar}>
                    <i style={{ width: `${novaFrac * 100}%` }} />
                  </span>
                  {canNova(g) && <b>{fill(t.seedsGet, { n: seedsFor(g) })}</b>}
                </button>
              )}
            </div>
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

        {/* supernova */}
        {novaCard && canNova(g) && !showCard && (
          <div className={s.wrap} onClick={() => setNovaCard(false)}>
            <div className={`${s.box} ${s.novaBox}`} role="dialog" data-own-scroll="" aria-label={t.novaTitle} onClick={(e) => e.stopPropagation()}>
              <div className={s.k}>{t.stages[3]} · {fmt(g.mass)} {t.mass}</div>
              <h2 className={s.h2}>{t.novaTitle}</h2>
              <p className={s.p}>{t.novaBody}</p>
              <div className={s.two}>
                <div className={s.get}>
                  <div className={s.k}>{t.youGet}</div>
                  <b>{fill(t.seedsGet, { n: seedsFor(g) })}</b>
                  <span>{fill(t.seedsBonus, { p: Math.round(seedsFor(g) * SEED_BONUS * 100) })}</span>
                </div>
                <div className={s.keep}>
                  <div className={s.k}>{t.youKeep}</div>
                  <span>{t.keepList}</span>
                </div>
              </div>
              <p className={s.small}>{t.novaReset}</p>
              <button type="button" className={`${s.b1} ${s.white}`} onClick={goNova}>
                {t.goNova}
              </button>
              <button type="button" className={s.b2} onClick={() => setNovaCard(false)}>
                {t.notYet}
              </button>
            </div>
          </div>
        )}
        {born !== null && (
          <div className={s.wrap} onClick={() => setBorn(null)}>
            <div className={s.box} role="dialog" data-own-scroll="" aria-label={t.born} onClick={(e) => e.stopPropagation()}>
              <div className={s.k}>{t.born}</div>
              <h2 className={s.h2}>{fill(t.systemN, { n: g.systems + 1 })}</h2>
              <div className={s.seedLine}>
                <Seed size={22} /> {fill(t.seedsGet, { n: born })}
              </div>
              <p className={s.p}>{fill(t.seedsBonus, { p: Math.round((seedMult(g) - 1) * 100) })}</p>
              <button type="button" className={s.b1} onClick={() => setBorn(null)}>
                {t.play}
              </button>
            </div>
          </div>
        )}

        {/* life found on ocean worlds */}
        {book && (
          <div className={s.wrap} onClick={() => setBook(false)}>
            <div className={`${s.box} ${s.bookBox}`} role="dialog" data-own-scroll="" aria-label={t.life} onClick={(e) => e.stopPropagation()}>
              <button type="button" className={s.close} aria-label={t.back} onClick={() => setBook(false)}>
                ×
              </button>
              <h2 className={s.h2}>{t.life}</h2>
              <p className={s.p}>{fill(t.found, { n: g.found.length, m: FINDS.length })}</p>
              <p className={s.small}>{t.lifeNote}</p>
              <div className={s.grid}>
                {FINDS.map((f: FindId) => (
                  <div key={f} className={`${s.find} ${g.found.includes(f) ? "" : s.unfound}`}>
                    {g.found.includes(f) ? t.finds[f] : t.hidden}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* start card (also Menu during play) */}
        {showCard && (
          <div className={`${s.wrap} ${s.startWrap}`}>
            <div ref={cardRef} className={`${s.box} ${s.start}`} role="dialog" data-own-scroll="" aria-label={gameName("starseed", locale)}>
              {menuOver && (
                <button type="button" className={s.close} aria-label={t.back} title={t.back} onClick={() => setMenuOver(false)}>
                  ×
                </button>
              )}
              <div className={s.k}>Idle · Space</div>
              <h1 className={s.logo}>{gameName("starseed", locale)}</h1>
              <p className={s.p}>{t.tagline}</p>
              {(hasSave || phase === "play") && (
                <div className={s.saveLine}>
                  <span className={s.saveStar} style={{ "--c": STAGE_COL[Math.min(3, sg)] } as CSSProperties} />
                  <span>
                    <b>
                      {stName(sg)} · {fill(t.systemN, { n: g.systems + 1 })}
                    </b>
                    <small>
                      {fmt(g.mass)} {t.mass}
                      {g.seeds > 0 && <> · {fill(t.seeds, { n: g.seeds })}</>}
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

/** two or more worlds: the resonance panel has something to show */
const owned2 = (g: State) => WORLDS.filter((w) => g.lv[w.id] > 0).length >= 2;
