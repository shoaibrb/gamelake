"use client";

/**
 * Puddle to Sea: an idle clicker in a real-looking 3D valley (approved 26 Nov 2026: the land fills the screen, the camera
 * pulls back as the water grows, a game HUD with outlined numbers, round buttons and an upgrade bar). Tap the cloud to
 * rain; spend drops on rain that falls by itself and on sights for the valley. The valley (valley.ts, three.js) comes in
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
import { addFontCss } from "../shared/fontLink";
import { unlock, haptic } from "../shared/sfx";
import {
  SOURCES, SIGHTS, FINDS, STAGE_AT, STORM_S, advise, buyCloud, buySight, buySource, cloudCost, costOf, fmt, fmtWidth, newState,
  offline, rate, sanitize, newValley, gift, catchFish, canNewValley, seaMult, SEA_BONUS, stage, step, storm, tap, tapValue, width, baseRate, type Advice, type FindDef, type SightId, type SourceId, type State,
} from "./engine";
import { puddleSfx as sfx } from "./audio";
import { EmoteBubble, OnlineOverlay, RaceCountdown, RaceStrip, useRaceClock, useOnlineClose } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { peekPlayLink } from "../shared/playLink";
import { useEmbed } from "../shared/EmbedContext";
import { RACE_S, CLOUD, STORM, TAP, apply, clone, decodeLog, encodeAct, sightCode, sourceCode, type Act } from "./race";
import { puddleStrings, fill } from "./strings";
import type { Spot, Valley } from "./valley";
import s from "./puddle.module.css";

const SAVE = "gl-puddle";
const QUALITY = "gl-puddle-q";
/** The files the valley waits for (also listed in valley.ts; not imported from there, that would pull three.js in). */
const ART = ["/puddle/imp.webp", "/puddle/grass.webp", "/puddle/mud.webp", "/puddle/sand.webp", "/puddle/canopy.webp", "/puddle/props.glb"];
const ART_M = ["/puddle/imp_m.webp", "/puddle/grass_m.webp", "/puddle/mud_m.webp", "/puddle/sand_m.webp", "/puddle/canopy_m.webp", "/puddle/props_m.glb"];

type Pop = { id: number; x: number; y: number; n: string; big?: boolean; lv?: boolean };
type Toast = { id: number; find: FindDef };
/** effects in the HUD's top layer: a drop falling or spilling into the water, a drop flying up to the counter, a splash */
type Fx = { id: number; k: "fall" | "arc" | "fly" | "sp"; x: number; y: number; dx: number; dy: number; up: number; d: number; born: number; gold?: boolean; landed?: boolean; spot?: Spot };
type Catch = { id: number; x: number; y: number; from: number; born: number; spot: Spot };
const secs = () => performance.now() / 1000;
/** how each kind of rain reaches the water: from the sky, spilling in from the shore, or welling up */
const HOW: Record<SourceId, "fall" | "arc" | "up"> = { drizzle: "fall", dew: "arc", stream: "arc", spring: "up", river: "arc", waterfall: "fall", glacier: "arc", monsoon: "fall", tide: "arc" };
const FISH_S = 1.5;
/** how high a jumping fish goes (px) */
const FISH_UP = 90;
const GOLD_S = 8;
const CATCH_S = 2.4;
const MAX_CATCHES = 24;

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
  // a signed-in player's valley follows them to their other devices (src/lib/cloudSave.ts)
  saveCloud(SAVE_GAME, data);
}
const SAVE_GAME = "puddle";
/** which of two valleys to keep across devices: the later Start over / New valley, then more seas reached, then more water */
const further = (a: State, b: State) => (a.born !== b.born ? a.born > b.born : a.seas !== b.seas ? a.seas > b.seas : a.total > b.total);

/** a rain multiplier in the page's language: 1.5, 1,5, 2 */
const fmtMult = (m: number, locale: Locale) => new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(m);

// ------------------------------------------------------------------------------------------------ icons
const I = (d: ReactNode, size = 40) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    {d}
  </svg>
);
const INK = "#0d3437";
const SRC_ICON: Record<SourceId | "cloud", ReactNode> = {
  cloud: I(<><path d="M7 14a5 5 0 1 1 1.6-9.7A6 6 0 0 1 19 8a4 4 0 0 1-1 6z" fill="#fff" stroke={INK} strokeWidth="1.5" /><path d="M8 17l-1 3M12 17l-1 3M16 17l-1 3" stroke="#1d8fbf" strokeWidth="2.2" strokeLinecap="round" /></>),
  drizzle: I(<><path d="M5 9a4 4 0 0 1 7.6-1.7A3.5 3.5 0 1 1 17 13H6.5A3 3 0 0 1 5 9z" fill="#dfe9f2" stroke={INK} strokeWidth="1.4" /><path d="M8 16l-.6 2M12 16l-.6 2M16 16l-.6 2" stroke="#3fc0de" strokeWidth="1.6" strokeLinecap="round" /></>),
  dew: I(<><path d="M4 18c3-5 6-8 8-12 2 4 5 7 8 12" fill="#8fc56a" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" /><circle cx="12" cy="13" r="2.2" fill="#bff3ff" stroke={INK} strokeWidth="1.2" /></>),
  stream: I(<><path d="M2 9l5-5 4 3 5-4 6 6v3H2z" fill="#8a9a94" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" /><path d="M12 8c0 5-4 6-4 13" stroke="#3fc0de" strokeWidth="2.6" fill="none" strokeLinecap="round" /></>),
  spring: I(<><ellipse cx="12" cy="18" rx="8" ry="3" fill="#3fc0de" stroke={INK} strokeWidth="1.4" /><path d="M12 17c0-5-3-6-3-10M12 17c0-5 3-6 3-10M12 17V5" stroke="#bff3ff" strokeWidth="1.8" fill="none" strokeLinecap="round" /></>),
  river: I(<><path d="M3 20c4-2 3-6 7-8s4-6 8-8" stroke="#1d8fbf" strokeWidth="5" fill="none" strokeLinecap="round" /><path d="M3 20c4-2 3-6 7-8s4-6 8-8" stroke="#62d3ea" strokeWidth="2" fill="none" strokeLinecap="round" /></>),
  waterfall: I(<><path d="M3 4h18v4H3z" fill="#8a9a94" stroke={INK} strokeWidth="1.4" /><path d="M8 8v10M12 8v12M16 8v10" stroke="#62d3ea" strokeWidth="2.4" strokeLinecap="round" /><ellipse cx="12" cy="20" rx="7" ry="2" fill="#bff3ff" stroke={INK} strokeWidth="1.2" /></>),
  glacier: I(<><path d="M2 18l6-11 3 4 3-6 8 13z" fill="#e6f7ff" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" /><path d="M10 18v3M14 18v3" stroke="#3fc0de" strokeWidth="1.8" strokeLinecap="round" /></>),
  monsoon: I(<><path d="M5 10a5 5 0 0 1 9.4-2.4A4 4 0 1 1 18 15H6a3 3 0 0 1-1-5z" fill="#7d8fa6" stroke={INK} strokeWidth="1.4" /><path d="M7 17l-1.5 4M11 17l-1.5 4M15 17l-1.5 4M19 17l-1.5 4" stroke="#3fc0de" strokeWidth="1.8" strokeLinecap="round" /></>),
  tide: I(<><path d="M2 14c3-3 5-3 8 0s5 3 8 0 3-2 4-1v9H2z" fill="#1d8fbf" stroke={INK} strokeWidth="1.4" /><circle cx="17" cy="6" r="3" fill="#ffe9a8" stroke={INK} strokeWidth="1.2" /></>),
};
const SIGHT_ICON: Record<SightId, ReactNode> = {
  stones: I(<><ellipse cx="7" cy="15" rx="4" ry="2.6" fill="#a8a29a" stroke={INK} strokeWidth="1.3" /><ellipse cx="16" cy="13" rx="4.5" ry="3" fill="#bdb6ac" stroke={INK} strokeWidth="1.3" /><path d="M2 19h20" stroke="#3fc0de" strokeWidth="2" strokeLinecap="round" /></>),
  reeds: I(<><path d="M7 21V8M12 21V5M17 21V9" stroke="#5e8a3a" strokeWidth="1.8" strokeLinecap="round" /><rect x="10.8" y="4" width="2.4" height="5" rx="1.2" fill="#7a4e2a" stroke={INK} strokeWidth="1" /><rect x="5.8" y="7" width="2.4" height="4.5" rx="1.2" fill="#7a4e2a" stroke={INK} strokeWidth="1" /></>),
  jetty: I(<><path d="M3 13h18v3H3z" fill="#a8723f" stroke={INK} strokeWidth="1.4" /><path d="M5 16v5M10 16v5M15 16v5M20 16v5" stroke={INK} strokeWidth="2" /></>),
  ducks: I(<><path d="M3 15c2-4 6-5 9-4 3 1 5 0 8-2-1 4-4 8-9 8-3 0-6-1-8-2z" fill="#fffbea" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" /><path d="M15 8.5a3 3 0 1 1 4.5 2.6" fill="#2f8f4e" stroke={INK} strokeWidth="1.4" /><path d="M19.6 10.5l2.6.4" stroke="#e0803a" strokeWidth="2" strokeLinecap="round" /></>),
  rowboat: I(<><path d="M2 13h20l-3 6H5z" fill="#a8723f" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" /><path d="M6 10l12 6" stroke={INK} strokeWidth="1.6" strokeLinecap="round" /></>),
  heron: I(<><path d="M9 10c-2 2-2 6 1 7h6l3-3c-2 0-4-1-5-3l-1-6" fill="#c9d2d6" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" /><path d="M13 5l4-1" stroke="#e0a43a" strokeWidth="1.6" strokeLinecap="round" /><path d="M11 17v5M14 17v5" stroke={INK} strokeWidth="1.3" /></>),
  island: I(<><ellipse cx="12" cy="17" rx="9" ry="3" fill="#7fa64a" stroke={INK} strokeWidth="1.3" /><path d="M12 15V7M12 7c-3 0-5 1-6 3M12 7c3 0 5 1 6 3M12 7c-1-2-3-3-5-3M12 7c1-2 3-3 5-3" stroke="#2f6b3a" strokeWidth="1.6" fill="none" strokeLinecap="round" /></>),
  sailboat: I(<><path d="M3 16h18l-3 4H6z" fill="#fff" stroke={INK} strokeWidth="1.3" /><path d="M12 15V3l7 11z" fill="#ffd23f" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" /></>),
  lighthouse: I(<><path d="M9 21l1.5-14h3L15 21z" fill="#fff" stroke={INK} strokeWidth="1.3" /><path d="M9.6 15h4.8M10.2 10h3.6" stroke="#d24a3a" strokeWidth="2" /><rect x="10" y="4" width="4" height="3" fill="#ffe28a" stroke={INK} strokeWidth="1.2" /></>),
};
const KIND_ICON: Record<FindDef["kind"], ReactNode> = {
  bird: I(<path d="M3 13c3-5 8-6 12-4l6-3-3 5c1 5-3 9-9 9-3 0-5-2-6-7z" fill="#1d6fc0" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />, 30),
  fish: I(<><path d="M2 12c3-4 8-5 12-3l6-3v12l-6-3c-4 2-9 1-12-3z" fill="#e0803a" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" /><circle cx="6.5" cy="11" r="1" fill={INK} /></>, 30),
  plant: I(<path d="M12 21V9M12 13c-4 0-6-3-6-6 4 0 6 3 6 6zM12 11c3 0 6-2 6-6-4 0-6 3-6 6z" fill="#5e9a3a" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />, 30),
  thing: I(<><path d="M9 3h6v4l2 3v10a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V10l2-3z" fill="#9fd8c6" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" /><path d="M9 3h6" stroke={INK} strokeWidth="2" /></>, 30),
  beast: I(<><ellipse cx="12" cy="14" rx="7" ry="5" fill="#9a6a3a" stroke={INK} strokeWidth="1.4" /><circle cx="17" cy="9" r="3" fill="#9a6a3a" stroke={INK} strokeWidth="1.4" /><circle cx="18" cy="8.5" r=".8" fill={INK} /></>, 30),
};
const STAGE_BG = ["#bff3ff", "#bff3ff", "#bff3ff", "#bff3ff", "#bff3ff"];
const LOCK = I(<><rect x="5" y="11" width="14" height="10" rx="2" fill="#eef3f2" stroke={INK} strokeWidth="2.2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke={INK} strokeWidth="2.2" /></>, 34);

export function Puddle({ locale }: { locale: Locale }) {
  const t = puddleStrings[locale];
  const ctl = useCozy();
  const host = useRef<HTMLDivElement>(null);
  const valley = useRef<Valley | null>(null);
  const st = useRef<State>(newState(1));
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [phone, setPhone] = useState(false);
  const progress = useLoadProgress({ game: "puddle", files: phone ? ART_M : ART, on: !ready });
  const [phase, setPhase] = useState<"menu" | "play">("menu");
  const [menuOver, setMenuOver] = useState(false);
  const [hasSave, setHasSave] = useState(false);
  const [, setTick] = useState(0);
  const [tab, setTab] = useState<"rain" | "valley">("rain");
  // the upgrade row scrolls sideways when its cards don't fit: faded edges say there's more, a mouse wheel scrolls it
  const slotsRO = useRef<ResizeObserver | null>(null);
  const edgesOf = (el: HTMLElement) => {
    el.toggleAttribute("data-l", el.scrollLeft > 2);
    el.toggleAttribute("data-r", el.scrollLeft + el.clientWidth < el.scrollWidth - 2);
  };
  const slotsRef = useCallback((el: HTMLDivElement | null) => {
    slotsRO.current?.disconnect();
    slotsRO.current = null;
    if (!el) return;
    const ro = new ResizeObserver(() => edgesOf(el));
    ro.observe(el);
    // cards change size as prices grow: watch them too
    for (const k of Array.from(el.children)) ro.observe(k);
    slotsRO.current = ro;
    // a mouse wheel over the row scrolls it sideways instead of the page (React's wheel handler is passive)
    el.addEventListener("wheel", (e) => {
      if (el.scrollWidth <= el.clientWidth || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      const max = el.scrollWidth - el.clientWidth;
      if ((e.deltaY < 0 && el.scrollLeft <= 0) || (e.deltaY > 0 && el.scrollLeft >= max - 1)) return;
      e.preventDefault();
      el.scrollLeft += e.deltaY;
    }, { passive: false });
  }, []);
  const edges = useCallback((e: React.UIEvent<HTMLDivElement>) => edgesOf(e.currentTarget), []);
  const [pops, setPops] = useState<Pop[]>([]);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [book, setBook] = useState(false);
  const [rules, setRules] = useState(false);
  const [away, setAway] = useState<number | null>(null);
  const [hint, setHint] = useState<Advice | null>(null);
  const [sure, setSure] = useState(false);
  const [seaCard, setSeaCard] = useState(false);
  const [cloudAt, setCloudAt] = useState<{ x: number; y: number; r: number } | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.tagline);
  const queued = useRef(false);
  // ---- effects (30 Nov 2026, Shoaib approved the mockup "Puddle to Sea: more happening, more juice")
  const fxRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const fxs = useRef<Fx[]>([]);
  const fxId = useRef(0);
  const emitAt = useRef<Partial<Record<SourceId, number>>>({});
  const shown = useRef(0);
  const bump = useRef({ n: 0, at: -9 });
  const lastLand = useRef(0);
  const combo = useRef({ v: 0, last: -9 });
  const fish = useRef<{ id: number; x: number; y: number; dx: number; born: number } | null>(null);
  const nextFish = useRef(0);
  const gold = useRef<{ id: number; x: number; y: number; top: number; born: number; spot: Spot } | null>(null);
  const nextGold = useRef(0);
  const catches = useRef<Catch[]>([]);
  const nextCatch = useRef(0);
  const caught = useRef(0);
  const stormAt = useRef(-9);
  const flashAt = useRef(-9);
  const nextFlash = useRef(0);
  const wasReady = useRef(true);
  const buyFrom = useRef<HTMLElement | null>(null);
  const [cele, setCele] = useState<{ key: number; stage: number } | null>(null);
  const popId = useRef(0);
  const lastStage = useRef(0);
  const taughtUsed = useRef(false);
  const embedded = !!useEmbed();
  const o = onlineStrings[locale];
  // ---- Challenge: a fresh valley each for 3 minutes; the page sends its log of actions, the table replays it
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
    game: "puddle",
    locale,
    onNoOpponent: () => toSolo(),
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
  });
  const round = useOnlineRound({ table, locale, game: "puddle", active: race, profile, setProfile, setEnd: setRaceEnd, say });
  const view = round.view;
  const clock = useRaceClock(table, race);
  const racePub = clock.race?.pub as { seed: number } | undefined;
  const raceLive = race && round.live && clock.running && (clock.left ?? 1) > 0;
  /** seconds since the race started, on the table's clock */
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
  // a new round from the table: a fresh valley from its seed (the log the table already has, after a reconnect)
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
    shown.current = st.current.drops;
    valley.current?.setWidth(width(st.current), true);
    valley.current?.setSights([]);
    valley.current?.setStorm(false);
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

  // ---- the valley loads behind the start card
  useEffect(() => {
    addFontCss("/fonts/applegame.css");
    setProfile(loadProfile());
    const saved = load();
    if (saved) {
      st.current = saved.st;
      setHasSave(saved.st.total > 0);
    } else st.current = newState((Math.random() * 2 ** 31) >>> 0);
    lastStage.current = stage(st.current);
    const touch = matchMedia("(pointer: coarse)").matches;
    const small = Math.min(screen.width, screen.height) < 600 && touch;
    setPhone(small);
    let cancelled = false;
    let made: Valley | null = null;
    import("./valley")
      .then((m) =>
        host.current
          ? m.mountValley(host.current, {
              tier: tierFor(QUALITY, touch),
              touch,
              phone: small,
              onTap: (x, y) => onTapRef.current(x, y),
              onSlow: (tr) => saveTier(QUALITY, tr),
            })
          : null,
      )
      .then((v) => {
        if (!v) return;
        if (cancelled) return v.dispose();
        made = v;
        valley.current = v;
        v.setWidth(width(st.current), true);
        v.setSights(st.current.sights);
        v.setFinds(st.current.found);
        v.setRain(baseRate(st.current));
        setReady(true);
        if (queued.current) begin();
      })
      .catch(() => !cancelled && setFailed(true));
    // the account's copy (another device may be further along): take whichever valley is further, keep both in step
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
          setHasSave(theirs.total > 0);
          valley.current?.setWidth(width(theirs), true);
          valley.current?.setSights(theirs.sights);
          valley.current?.setFinds(theirs.found);
          valley.current?.setRain(baseRate(theirs));
        } else if (st.current.total > 0) saveCloud(SAVE_GAME, { s: st.current, at: Date.now() });
      });
    void sync();
    addEventListener(ACCOUNT_EVENT, sync);
    return () => {
      cancelled = true;
      removeEventListener(ACCOUNT_EVENT, sync);
      made?.dispose();
      valley.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---- the clock: the engine steps 10 times a second, the HUD redraws with it; saves every 5 s and when hidden
  useEffect(() => {
    if (phase !== "play") return;
    let last = performance.now(), lastSave = last;
    const id = window.setInterval(() => {
      const now = performance.now();
      const dt = Math.min(5, (now - last) / 1000);
      last = now;
      if (raceRef.current) {
        // the race: what the log built, plus the rain that fell since on the table's clock
        const v = clone(raceBase.current);
        const at = raceNowRef.current();
        if (at > v.t) step(v, at - v.t);
        const was = st.current.stormLeft > 0;
        st.current = v;
        if (was && v.stormLeft <= 0) valley.current?.setStorm(false);
        valley.current?.setWidth(width(v));
        valley.current?.setRain(rate(v));
        valley.current?.setFinds(v.found);
        if (raceLiveRef.current) sendLog(at >= RACE_S - 0.3);
        stepFxRef.current(dt, raceLiveRef.current, false);
        const c = valley.current?.cloudAt();
        if (c) setCloudAt(c);
        setTick((k) => (k + 1) % 1e9);
        return;
      }
      const g = st.current;
      const wasStorm = g.stormLeft > 0;
      valley.current?.setFinds(g.found);
      step(g, dt);
      if (wasStorm && g.stormLeft <= 0) valley.current?.setStorm(false);
      valley.current?.setWidth(width(g));
      valley.current?.setRain(rate(g));
      const sg = stage(g);
      if (sg > lastStage.current) {
        lastStage.current = sg;
        sfx.grow();
        haptic(30);
        // the moment: rings across the water and the words, while the camera pulls back to the bigger water
        valley.current?.wave();
        setCele({ key: Date.now(), stage: sg });
        setTimeout(() => setCele(null), 3600);
        setMood("win");
        setQuip(fill(t.grew, { stage: t.stages[sg].toLowerCase() }));
        record();
        // the sea: offer a new valley (the card waits a moment so the stage toast is seen first)
        if (sg === 4) setTimeout(() => setSeaCard(true), 1800);
      }
      if (now - lastSave > 5000) {
        lastSave = now;
        save(g);
      }
      stepFxRef.current(dt, !busyRef.current(), true);
      const c = valley.current?.cloudAt();
      if (c) setCloudAt(c);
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

  // the widest lake goes on the board when the water reaches a new stage
  const record = useCallback(() => {
    if (raceRef.current) return;
    const p = profile ?? loadProfile();
    recordGame(p, { won: true, score: Math.round(st.current.best), difficulty: "puddle-solo", practice: taughtUsed.current });
    setProfile({ ...p });
  }, [profile]);

  const pushToast = (x: Omit<Toast, "id">) => {
    const id = ++popId.current;
    setToasts((ts) => [...ts.slice(-2), { ...x, id }]);
    setTimeout(() => setToasts((ts) => ts.filter((y) => y.id !== id)), 4200);
  };
  const pop = (x: number, y: number, n: string, big?: boolean, lv?: boolean) => {
    const id = ++popId.current;
    setPops((ps) => [...ps.slice(-14), { id, x, y, n, big, lv }]);
    setTimeout(() => setPops((ps) => ps.filter((p) => p.id !== id)), 900);
  };

  // ---- effects: everything here is in the effects layer's px (it covers the whole game)
  const toFx = (cx: number, cy: number): [number, number] => {
    const r = fxRef.current?.getBoundingClientRect();
    return r ? [cx - r.left, cy - r.top] : [cx, cy];
  };
  /** a spot from the valley (canvas px) in effects px */
  const spotXY = (sp: Spot): [number, number] => {
    const h = host.current?.getBoundingClientRect();
    return h ? toFx(h.left + sp.x, h.top + sp.y) : [sp.x, sp.y];
  };
  const counterXY = (): [number, number] => {
    const r = pillRef.current?.getBoundingClientRect();
    return r ? toFx(r.left + r.width / 2, r.top + r.height / 2) : [200, 40];
  };
  const add = (f: Omit<Fx, "id">) => {
    if (fxs.current.length > 90) fxs.current.shift();
    fxs.current.push({ ...f, id: ++fxId.current });
  };
  /** a drop that lands at `sp` (falling from the cloud, spilling from the shore or welling up), then flies to the counter */
  const rainTo = (how: "fall" | "arc" | "up", sp: Spot, gold = false, delay = 0) => {
    const [x, y] = spotXY(sp), born = secs() + delay;
    if (how === "fall") {
      const c = cloudAt;
      const h = host.current?.getBoundingClientRect(), f = fxRef.current?.getBoundingClientRect();
      const top = c && h && f ? h.top - f.top + c.y + c.r * 0.35 : y - 220;
      add({ k: "fall", x, y, dx: 0, dy: Math.min(-40, top - y), up: 0, d: 0.42 + Math.random() * 0.12, born, gold, spot: sp });
    } else if (how === "arc") {
      const sh = valley.current?.shoreSpot();
      if (!sh) return rainTo("fall", sp, gold, delay);
      const [sx, sy] = spotXY(sh);
      add({ k: "arc", x: sx, y: sy, dx: x - sx, dy: y - sy, up: -40 - Math.random() * 30, d: 0.75, born, gold, spot: sp });
    } else add({ k: "arc", x, y, dx: (Math.random() - 0.5) * 24, dy: 0, up: -34, d: 0.6, born, gold, spot: sp });
  };
  const flyUp = (x: number, y: number, gold = false, delay = 0) => {
    const [cx, cy] = counterXY();
    add({ k: "fly", x, y, dx: cx - x, dy: cy - y, up: -30 - Math.random() * 40, d: 0.6 + Math.random() * 0.18, born: secs() + delay, gold });
  };
  const splashAt = (x: number, y: number, n: number, gold = false) => {
    for (let i = 0; i < n; i++) {
      const k = (Math.random() - 0.5) * 2;
      add({ k: "sp", x, y, dx: k * (14 + Math.random() * 18), dy: 6, up: -12 - Math.random() * 22, d: 0.55, born: secs(), gold });
    }
  };
  const busyRef = useRef<() => boolean>(() => false);
  busyRef.current = () => phase !== "play" || menuOver || book || away !== null || !!race;
  /**
   * One step of the effects, with the clock. Every rain source the player owns rains where it can be seen (drops land, ring the
   * water and fly up into the counter); the counter rolls up to the real number. Solo only (`solo`): the jumping fish, the golden
   * raindrop and the storm's golden drops, which pay drops of their own, so a Challenge keeps the same rules for both players.
   */
  const stepFx = (dt: number, live: boolean, solo: boolean) => {
    const now = secs(), g = st.current, v = valley.current;
    const pouring = g.stormLeft > 0;
    if (live && v) {
      for (const src of SOURCES) {
        if (!g.lv[src.id]) continue;
        const at = emitAt.current[src.id];
        if (at === undefined) emitAt.current[src.id] = now + Math.random();
        else if (now >= at) {
          emitAt.current[src.id] = now + (pouring ? 0.35 + Math.random() * 0.15 : 1 + Math.random() * 0.6);
          const sp = v.waterSpot();
          if (sp) rainTo(HOW[src.id], sp, pouring && Math.random() < 0.3);
        }
      }
    }
    for (const p of fxs.current) {
      if (p.landed || now - p.born < p.d) continue;
      p.landed = true;
      if (p.k === "fly") bump.current = { n: bump.current.n + 1, at: now };
      else if (p.k !== "sp") {
        if (p.spot) v?.ripple(p.spot, p.gold);
        splashAt(p.x + p.dx, p.y + p.dy, p.gold ? 4 : 2, p.gold);
        flyUp(p.x + p.dx, p.y + p.dy - 4, p.gold);
        if (now - lastLand.current > 0.08) {
          lastLand.current = now;
          sfx.land();
        }
      }
    }
    fxs.current = fxs.current.filter((p) => now - p.born < p.d + 0.1);
    if (now - combo.current.last > 0.7) combo.current.v = Math.max(0, combo.current.v - dt * 0.5);
    // the counter rolls up to the real number (and drops at once when drops are spent)
    const real = g.drops;
    shown.current = real < shown.current ? real : shown.current + (real - shown.current) * Math.min(1, dt * 7);
    if (Math.abs(real - shown.current) < 0.5) shown.current = real;
    // the storm: charged = a far rumble; pouring = lightning now and then, and golden drops to catch (solo)
    const ready = g.charge >= 1 && !pouring;
    if (ready && !wasReady.current && live) sfx.thunder(false);
    wasReady.current = ready;
    if (pouring && live) {
      if (stormAt.current < 0) {
        stormAt.current = now;
        nextFlash.current = now + 1.2;
        nextCatch.current = now + 0.8;
        caught.current = 0;
      }
      if (now >= nextFlash.current) {
        flashAt.current = now;
        nextFlash.current = now + 2 + Math.random() * 2.5;
        sfx.thunder(true);
      }
      if (solo && now >= nextCatch.current && caught.current < MAX_CATCHES && v) {
        nextCatch.current = now + 0.6 + Math.random() * 0.4;
        const sp = v.waterSpot();
        if (sp) {
          const [x, y] = spotXY(sp);
          catches.current.push({ id: ++fxId.current, x, y, from: Math.min(-60, 40 - y), born: now, spot: sp });
        }
      }
    } else stormAt.current = -9;
    catches.current = catches.current.filter((c) => {
      if (now - c.born < CATCH_S) return true;
      v?.ripple(c.spot, true);
      return false;
    });
    if (!solo || !live || !v) return;
    // a fish jumps now and then: tap it in the air
    if (!nextFish.current) nextFish.current = now + 15 + Math.random() * 10;
    const f = fish.current;
    if (f && now - f.born > FISH_S) {
      const fr = fxRef.current?.getBoundingClientRect();
      if (fr) v.splash(fr.left + f.x + f.dx, fr.top + f.y, true);
      splashAt(f.x + f.dx, f.y, 4);
      sfx.splash();
      fish.current = null;
    } else if (!f && now >= nextFish.current) {
      nextFish.current = now + 25 + Math.random() * 20;
      const sp = v.waterSpot();
      if (sp) {
        const [x, y] = spotXY(sp), wFx = fxRef.current?.clientWidth ?? 800;
        const dir = x > wFx / 2 ? -1 : 1;
        fish.current = { id: ++fxId.current, x, y, dx: dir * Math.min(100, Math.max(60, wFx * 0.07)), born: now };
        v.ripple(sp, true);
        splashAt(x, y, 5);
        sfx.splash();
      }
    }
    // the golden raindrop drifts down now and then
    if (!nextGold.current) nextGold.current = now + 30 + Math.random() * 20;
    const gd = gold.current;
    if (gd && now - gd.born > GOLD_S) {
      v.ripple(gd.spot, true);
      gold.current = null;
    } else if (!gd && now >= nextGold.current) {
      nextGold.current = now + 60 + Math.random() * 60;
      const sp = v.waterSpot();
      if (sp) {
        const [x, y] = spotXY(sp);
        gold.current = { id: ++fxId.current, x, y, top: Math.max(70, y * 0.25), born: now, spot: sp };
      }
    }
  };
  // test runs only (window.__GL_TEST__): bring the fish, the golden raindrop or a charged storm on now
  useEffect(() => {
    const w = window as unknown as { __GL_TEST__?: boolean; __pd?: unknown };
    if (!w.__GL_TEST__) return;
    w.__pd = {
      st: () => st.current,
      fish: () => (nextFish.current = secs()),
      gold: () => (nextGold.current = secs()),
      charge: () => (st.current.charge = 1),
      give: (n: number) => gift(st.current, n),
    };
  }, []);
  const stepFxRef = useRef(stepFx);
  stepFxRef.current = stepFx;
  /** a payout of `n` drops seen as gold drops flying up from (x, y): solo only */
  const payOut = (n: number, x: number, y: number, drops: number) => {
    gift(st.current, n);
    for (let i = 0; i < drops; i++) flyUp(x + (Math.random() - 0.5) * 30, y, true, i * 0.05);
  };
  const catchTheFish = () => {
    const f = fish.current;
    if (!f) return;
    const k = Math.min(1, (secs() - f.born) / FISH_S), x = f.x + f.dx * k, y = f.y - FISH_UP * 4 * k * (1 - k);
    fish.current = null;
    nextFish.current = secs() + 25 + Math.random() * 20;
    const g = st.current;
    payOut(Math.max(rate(g) * 40, tapValue(g) * 10), x, y, 10);
    splashAt(x, y, 6, true);
    pop(x, y - 20, fill(t.fx.secs, { n: 40 }), true);
    sfx.bloop();
    haptic(15);
    const found = catchFish(g);
    if (found) {
      valley.current?.setFinds(g.found);
      setTimeout(() => sfx.find(), 160);
      pushToast({ find: found });
    }
  };
  const tapGold = () => {
    const gd = gold.current;
    if (!gd) return;
    gold.current = null;
    nextGold.current = secs() + 60 + Math.random() * 60;
    const g = st.current, k = Math.min(1, (secs() - gd.born) / GOLD_S), y = gd.top + (gd.y - gd.top) * k;
    gift(g, Math.max(rate(g) * 60, 50));
    for (let i = 0; i < 14; i++) {
      const sp = valley.current?.waterSpot();
      if (sp) rainTo("fall", sp, true, i * 0.05);
    }
    pop(gd.x, y - 26, `${t.fx.golden} ${fill(t.fx.secs, { n: 60 })}`, true);
    sfx.golden();
    haptic(20);
  };
  const catchDrop = (c: Catch) => {
    if (!catches.current.includes(c)) return;
    catches.current = catches.current.filter((x) => x !== c);
    const k = Math.min(1, (secs() - c.born) / CATCH_S), y = c.y + c.from * (1 - k);
    caught.current++;
    payOut(rate(st.current) * 5, c.x, y, 3);
    splashAt(c.x, y, 4, true);
    pop(c.x, y - 16, fill(t.fx.secs, { n: 5 }));
    sfx.drop();
  };

  // ---- taps
  const onTap = (x: number, y: number) => {
    if (phase !== "play" || menuOver || book || away !== null) return;
    if (race && !raceLive) return;
    unlock();
    const r = race ? raceAct(TAP) : tap(st.current);
    // the combo: quick taps rain more (×2 … ×5), solo only; the extra is a gift, so a Challenge keeps the engine's rules
    let got = r.got;
    if (!race) {
      const c = combo.current;
      c.v = Math.min(1, c.v + 0.08);
      c.last = secs();
      const mult = 1 + Math.floor(c.v * 4);
      if (mult > 1) {
        gift(st.current, r.got * (mult - 1));
        got = r.got * mult;
      }
    }
    sfx.drop();
    valley.current?.poke();
    const [px, py] = toFx(x, y);
    pop(px, py, "+" + fmt(got), st.current.stormLeft > 0 || got > r.got);
    valley.current?.splash(x, y, st.current.stormLeft > 0);
    // a few drops fall from the cloud for every tap
    for (let i = 0; i < 3; i++) {
      const sp = valley.current?.waterSpot();
      if (sp) rainTo("fall", sp, false, i * 0.05);
    }
    if (r.find) {
      sfx.find();
      pushToast({ find: r.find });
    }
    if (hint?.kind === "tap") setHint(null);
  };
  /** One action in the race: logged with its time and applied to what the log built (the table does the same). */
  const raceAct = (code: number) => {
    const b = raceBase.current;
    const had = b.found.length, got = tapValue(st.current), lv0 = JSON.stringify([b.lv, b.cloud, b.sights.length, b.stormLeft]);
    const a: Act = [Math.max(raceLastT.current, Math.min(RACE_S * 10, Math.ceil(raceNow() * 10))), code];
    const probe = clone(b);
    apply(probe, a);
    const changed = code === TAP || JSON.stringify([probe.lv, probe.cloud, probe.sights.length, probe.stormLeft]) !== lv0;
    if (!changed) return { got: 0, ok: false };
    raceBase.current = probe;
    raceLog.current += encodeAct(a, raceLastT.current);
    raceLastT.current = a[0];
    const v = clone(probe);
    const at = raceNow();
    if (at > v.t) step(v, at - v.t);
    st.current = v;
    sendLog();
    const find = probe.found.length > had ? FINDS.find((f) => f.id === probe.found[probe.found.length - 1]) : undefined;
    return { got: code === TAP ? got : 0, find, ok: true };
  };
  const raceRef = useRef(race);
  raceRef.current = race;
  const raceLiveRef = useRef(raceLive);
  raceLiveRef.current = raceLive;
  const onTapRef = useRef(onTap);
  onTapRef.current = onTap;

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
    valley.current?.setWidth(width(st.current), true);
    setQuip(t.tapHint);
    shown.current = st.current.drops;
  };
  /** back from a race to your own valley */
  const toSolo = () => {
    if (solo.current) st.current = solo.current;
    solo.current = null;
    setMode("solo");
    setRaceEnd(null);
    lastStage.current = stage(st.current);
    valley.current?.setWidth(width(st.current), true);
    valley.current?.setSights(st.current.sights);
    valley.current?.setStorm(false);
    shown.current = st.current.drops;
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
    valley.current?.setWidth(width(st.current), true);
    valley.current?.setSights([]);
    say("idle", t.race.help);
  };
  const toMenu = () => {
    if (race) {
      table.leave();
      toSolo();
    }
    setMenuOver(true);
  };
  // the online card's × goes back to this game's own start card
  useOnlineClose(toMenu);
  // a `?table=` link or a Together link opens the Challenge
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
    shown.current = st.current.drops;
    save(st.current);
    valley.current?.setWidth(width(st.current), true);
    valley.current?.setSights([]);
    setSure(false);
    setHasSave(false);
    setPhase("play");
    setMenuOver(false);
  };

  // a new valley after the sea: the book and the record stay, +SEA_BONUS rain for good, the water starts over
  const startValley = () => {
    const n = newValley(st.current, (Math.random() * 2 ** 31) >>> 0);
    if (n === st.current) return;
    n.born = Date.now();
    st.current = n;
    lastStage.current = 0;
    shown.current = st.current.drops;
    save(n);
    valley.current?.setWidth(width(n), true);
    valley.current?.setSights([]);
    setSeaCard(false);
    setMenuOver(false);
    sfx.grow();
    setMood("win");
    setQuip(fill(t.valleyN, { n: n.seas + 1 }));
  };

  // ---- buying
  const buy = (kind: "cloud" | "source" | "sight", id?: SourceId | SightId) => {
    let g = st.current;
    let ok = false;
    if (race) {
      if (!raceLive) return;
      const i = kind === "source" ? SOURCES.findIndex((x) => x.id === id) : SIGHTS.findIndex((x) => x.id === id);
      ok = raceAct(kind === "cloud" ? CLOUD : kind === "source" ? sourceCode(i) : sightCode(i)).ok;
      g = st.current;
    } else if (kind === "cloud") ok = buyCloud(g);
    else if (kind === "source") ok = buySource(g, id as SourceId);
    else ok = buySight(g, id as SightId);
    if (ok) {
      sfx.buy();
      sfx.level();
      haptic(10);
      valley.current?.wave();
      const el = buyFrom.current;
      if (el) {
        const r = el.getBoundingClientRect(), [x, y] = toFx(r.left + r.width / 2, r.top);
        const lv = kind === "cloud" ? g.cloud : kind === "source" ? g.lv[id as SourceId] : 0;
        pop(x, y - 6, kind === "sight" ? t.sights[id as SightId] : fill(t.fx.level, { n: lv }), false, true);
      }
      if (kind === "sight") {
        valley.current?.setSights(g.sights);
        if (!race) valley.current?.show(id as SightId);
      }
      if (hint && (hint.kind === kind && (!("id" in hint) || hint.id === id))) setHint(null);
      setTick((k) => k + 1);
    } else sfx.nope();
  };
  const pour = () => {
    if (race ? raceLive && raceAct(STORM).ok : storm(st.current)) {
      sfx.storm();
      haptic(40);
      valley.current?.setStorm(true);
      setMood("happy");
      if (hint?.kind === "storm") setHint(null);
    }
  };

  // ---- Teach me: Hops points at the buy that pays for itself the fastest
  const teach = () => {
    const a = advise(st.current);
    setHint(a);
    taughtUsed.current = true;
    setProfile(noteTeach(profile));
    let line = t.teach.tap;
    if (a.kind === "storm") line = t.teach.storm;
    else if (a.kind === "cloud") line = t.teach.cloud;
    else if (a.kind === "source") line = fill(t.teach.buy, { x: t.sources[a.id] });
    else if (a.kind === "sight") line = fill(t.teach.sight, { x: t.sights[a.id] });
    if (a.kind === "sight") setTab("valley");
    else if (a.kind === "source" || a.kind === "cloud") setTab("rain");
    setMood("think");
    setQuip(line);
    return line;
  };

  // keys: Space / Enter rain, S storm, + − zoom
  useEffect(() => {
    if (phase !== "play") return;
    const k = (e: KeyboardEvent) => {
      const tg = e.target as HTMLElement | null;
      if (tg && (tg.tagName === "INPUT" || tg.tagName === "TEXTAREA" || tg.tagName === "BUTTON")) return;
      if (e.code === "Space" || e.code === "Enter") {
        e.preventDefault();
        const c = valley.current?.cloudAt(), b = host.current?.getBoundingClientRect();
        if (c && b) onTap(b.left + c.x + (Math.random() - 0.5) * c.r, b.top + c.y + (Math.random() - 0.5) * c.r * 0.5);
      } else if (e.code === "KeyS") pour();
      else if (e.key === "+" || e.key === "=") valley.current?.zoom(0.8);
      else if (e.key === "-") valley.current?.zoom(1.25);
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  });

  const g = st.current;
  const w = width(g), sg = stage(g);
  const nextW = sg < 4 ? STAGE_AT[sg + 1] : null;
  const prevW = STAGE_AT[sg];
  const frac = nextW ? Math.min(1, Math.max(0, Math.log(w / prevW) / Math.log(nextW / prevW))) : 1;
  const endSkin = useMemo(() => cozyEnd({ kicker: t.tagline }), [t.tagline]);
  const showCard = phase === "menu" || menuOver;
  const raceOk = onlineMode(table, embedded, "race", o.race).length > 0;

  type Slot = { key: string; icon: ReactNode; name: string; lv?: number; cost: number; can: boolean; locked?: string; owned?: boolean; onBuy: () => void; onShow?: () => void; hinted: boolean };
  const slots: Slot[] = [];
  if (tab === "rain") {
    slots.push({ key: "cloud", icon: SRC_ICON.cloud, name: t.cloud, lv: g.cloud, cost: cloudCost(g.cloud), can: g.drops >= cloudCost(g.cloud), onBuy: () => buy("cloud"), hinted: hint?.kind === "cloud" });
    let lockedShown = false;
    for (const src of SOURCES) {
      const open = sg >= src.stage;
      if (!open && lockedShown) break;
      if (!open) lockedShown = true;
      const c = costOf(src, g.lv[src.id]);
      slots.push({
        key: src.id, icon: SRC_ICON[src.id], name: t.sources[src.id], lv: g.lv[src.id], cost: c, can: open && g.drops >= c,
        locked: open ? undefined : fill(t.opensAt, { stage: t.stages[src.stage].toLowerCase() }), onBuy: () => buy("source", src.id),
        hinted: hint?.kind === "source" && hint.id === src.id,
      });
    }
  } else {
    let lockedShown = false;
    for (const si of SIGHTS) {
      const open = sg >= si.stage;
      if (!open && lockedShown) break;
      if (!open) lockedShown = true;
      const owned = g.sights.includes(si.id);
      slots.push({
        key: si.id, icon: SIGHT_ICON[si.id], name: t.sights[si.id], cost: si.cost, owned, can: open && !owned && g.drops >= si.cost,
        locked: open ? undefined : fill(t.opensAt, { stage: t.stages[si.stage].toLowerCase() }), onBuy: () => buy("sight", si.id),
        onShow: owned ? () => valley.current?.show(si.id) : undefined,
        hinted: hint?.kind === "sight" && hint.id === si.id,
      });
    }
  }
  const stormReady = g.charge >= 1 && g.stormLeft <= 0;
  const stormFrac = g.stormLeft > 0 ? g.stormLeft / STORM_S : g.charge;

  if (failed) return <No3d locale={locale} />;

  return (
    <GameShell
      locale={locale}
      scene="puddle"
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
            <OnlineOverlay table={table} locale={locale} game="puddle" look={cz.online} />
          ) : (
            <RaceCountdown table={table} locale={locale} game="puddle" />
          )
        ) : undefined
      }
      teach={phase === "play" && !showCard && !race ? { onClick: teach } : null}
    >
      <div {...ctl.rootProps} className={`${cz.root} ${s.root}`}>
        <div ref={host} className={s.valley} aria-label={gameName("puddle", locale)} role="img" />

        {phase === "play" && !showCard && (!race || (table.phase === "live" && !clock.counting)) && (
          <div className={s.hud}>
            {/* top left */}
            <div className={s.tl}>
              <button type="button" className={`${s.rb} ${s.teal}`} aria-label={t.menu} title={t.menu} onClick={() => (race ? toMenu() : setMenuOver(true))}>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" aria-hidden="true">{ICONS.menu}</svg>
              </button>
              <HopChip quiet className={`${s.rb} ${s.hop}`} />
            </div>

            {/* top centre: drops */}
            <div className={s.counter}>
              <div className={`${s.pill} ${secs() - bump.current.at < 0.26 ? (bump.current.n % 2 ? s.bumpA : s.bumpB) : ""}`}>
                <span ref={pillRef} className={s.dropAt} aria-hidden="true" />
                <svg className={s.drop} width="70" height="84" viewBox="0 0 40 48" aria-hidden="true">
                  <path d="M20 3C20 3 36 21 36 31A16 16 0 0 1 4 31C4 21 20 3 20 3Z" fill="#9ee9ff" stroke={INK} strokeWidth="3.5" />
                  <path d="M12 30a8 8 0 0 0 6 8" stroke="#fff" strokeWidth="3.2" fill="none" strokeLinecap="round" />
                </svg>
                <span className={s.big}>{fmt(shown.current)}</span>
                {!race && combo.current.v >= 0.25 && <span className={s.combo}>×{1 + Math.floor(combo.current.v * 4)}</span>}
              </div>
              <div className={s.rate}>
                {fill(t.perSec, { n: fmt(rate(g)) })}
                {g.seas > 0 && <span className={s.rateBonus}> · {fill(t.rainBonus, { m: fmtMult(seaMult(g), locale) })}</span>}
              </div>
              {race && (
                <div className={s.raceBox}>
                  <RaceStrip table={table} locale={locale} emotes />
                </div>
              )}
            </div>

            {/* top right */}
            <div className={s.tr}>
              <button type="button" className={`${s.rb} ${s.orange}`} aria-label={`${t.book}, ${fill(t.found, { n: g.found.length, m: FINDS.length })}`} onClick={() => setBook(true)}>
                {I(<><path d="M4 5.5C7 4 10 4 12 6c2-2 5-2 8-.5V19c-3-1.5-6-1.5-8 .5-2-2-5-2-8-.5z" fill="#fffbea" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" /><path d="M12 6v13.5" stroke={INK} strokeWidth="1.8" /></>, 30)}
                <span className={s.badgeBottom}>
                  {g.found.length}/{FINDS.length}
                </span>
              </button>
              <AudioMenu locale={locale} className={`${s.rb} ${s.teal}`} />
              <button type="button" className={`${s.rb} ${s.teal}`} aria-label="Full screen" onClick={ctl.toggleFull}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ctl.full ? ICONS.exitFull : ICONS.full}</svg>
              </button>
            </div>

            {/* left: the ladder of stages, the camera pulls back at each */}
            <div className={s.ladder}>
              <div className={s.ladderLine} />
              {t.stages.map((name, i) => (
                <div key={name} className={`${s.rung} ${i < sg ? s.done : i === sg ? s.now : s.later}`}>
                  {i === sg ? (
                    <svg width="64" height="64" viewBox="0 0 76 76" aria-hidden="true">
                      <circle cx="38" cy="38" r="33" fill="#1d8fbf" stroke={INK} strokeWidth="5" />
                      <circle cx="38" cy="38" r="26" fill="none" stroke="rgba(13,52,55,.45)" strokeWidth="7" />
                      <circle cx="38" cy="38" r="26" fill="none" stroke="#ffd23f" strokeWidth="7" strokeLinecap="round" strokeDasharray={`${163 * frac} 163`} transform="rotate(-90 38 38)" />
                      <path d="M38 24c0 0 9 10 9 15a9 9 0 0 1-18 0c0-5 9-15 9-15z" fill={STAGE_BG[i]} stroke={INK} strokeWidth="2.6" />
                    </svg>
                  ) : (
                    <span className={s.med}>{i < sg ? I(<path d="M6 13l4 4 8-9" stroke={INK} strokeWidth="3.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />, 18) : I(<><rect x="6" y="11" width="12" height="9" rx="2" fill="#dfe8e6" stroke={INK} strokeWidth="2.4" /><path d="M9 11V8a3 3 0 0 1 6 0v3" fill="none" stroke={INK} strokeWidth="2.4" /></>, 18)}</span>
                  )}
                  <span className={s.rungLab}>
                    <b>{name}</b>
                    {i === sg && <i>{nextW ? fill(t.progress, { a: fmtWidth(w), b: fmtWidth(nextW) }) : fmtWidth(w)}</i>}
                  </span>
                </div>
              ))}
              {(g.seas > 0 || canNewValley(g)) && (
                <div className={s.valleyBox}>
                  {g.seas > 0 && (
                    <span className={s.valleyTag}>
                      {fill(t.valleyN, { n: g.seas + 1 })} · {fill(t.rainBonus, { m: fmtMult(seaMult(g), locale) })}
                    </span>
                  )}
                  {canNewValley(g) && (
                    <button type="button" className={s.valleyBtn} onClick={() => setSeaCard(true)}>
                      {t.newValley}
                    </button>
                  )}
                </div>
              )}
              <div className={s.zoom}>
                <button type="button" className={`${s.rb} ${s.paper} ${s.small}`} aria-label={t.zoomIn} title={t.zoomIn} onClick={() => valley.current?.zoom(0.8)}>
                  <svg width="20" height="20" viewBox="0 0 24 24" stroke={INK} strokeWidth="3.4" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
                </button>
                <button type="button" className={`${s.rb} ${s.paper} ${s.small}`} aria-label={t.zoomOut} title={t.zoomOut} onClick={() => valley.current?.zoom(1.25)}>
                  <svg width="20" height="20" viewBox="0 0 24 24" stroke={INK} strokeWidth="3.4" strokeLinecap="round" aria-hidden="true"><path d="M5 12h14" /></svg>
                </button>
              </div>
            </div>

            {/* the cloud's ring and the drops popping out of taps */}
            {cloudAt && g.taps < 25 && (
              <div className={s.ring} style={{ left: cloudAt.x, top: cloudAt.y, width: Math.max(80, cloudAt.r * 2), height: Math.max(80, cloudAt.r * 2) } as CSSProperties}>
                <span className={s.ringLab}>{t.tapHint}</span>
              </div>
            )}

            {/* finds and new stages */}
            <div className={s.toasts} role="status">
              {toasts.map((x) => (
                <div key={x.id} className={s.toast}>
                  <span className={s.toastIc}>{KIND_ICON[x.find.kind]}</span>
                  <span className={s.toastTx}>
                    <small>{t.newFind}</small>
                    <b>{t.finds[x.find.id]}</b>
                  </span>
                  {x.find.rare && <span className={s.rare}>{t.rare}</span>}
                </div>
              ))}
            </div>

            {/* bottom: the upgrade bar */}
            <div className={s.bar}>
              <div className={s.tabs} role="tablist">
                <button type="button" role="tab" aria-selected={tab === "rain"} className={tab === "rain" ? s.tabOn : ""} onClick={() => setTab("rain")}>
                  {t.rain}
                </button>
                <button type="button" role="tab" aria-selected={tab === "valley"} className={tab === "valley" ? s.tabOn : ""} onClick={() => setTab("valley")}>
                  {t.valley}
                </button>
              </div>
              <div key={tab} className={s.slots} ref={slotsRef} onScroll={edges}>
                {slots.map((sl) => (
                  <button
                    key={sl.key}
                    type="button"
                    className={`${s.slot} ${sl.can ? s.can : ""} ${sl.locked ? s.locked : ""} ${sl.owned ? s.owned : ""} ${sl.hinted ? s.hinted : ""}`}
                    disabled={!!sl.locked || (sl.owned && !sl.onShow)}
                    onClick={(e) => {
                      buyFrom.current = e.currentTarget;
                      (sl.owned ? sl.onShow : sl.onBuy)?.();
                    }}
                    title={sl.locked ?? (sl.key === "cloud" ? fill(t.aTap, { n: fmt(tapValue(g)) }) : sl.name)}
                  >
                    <span className={s.orb}>
                      {sl.locked ? LOCK : sl.icon}
                      {!!sl.lv && <span className={s.lv}>{sl.lv}</span>}
                    </span>
                    <span className={s.tag}>
                      {sl.owned ? "✓" : (
                        <>
                          <svg width="12" height="14" viewBox="0 0 20 24" aria-hidden="true"><path d="M10 1C10 1 18 11 18 15.5A8 8 0 0 1 2 15.5C2 11 10 1 10 1Z" fill="#3fc0de" stroke={INK} strokeWidth="2.5" /></svg>
                          {fmt(sl.cost)}
                        </>
                      )}
                    </span>
                    <span className={s.name}>{sl.locked ?? sl.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* bottom right: the storm */}
            <button type="button" className={`${s.storm} ${stormReady ? s.stormReady : ""} ${g.stormLeft > 0 ? s.stormOn : ""} ${hint?.kind === "storm" ? s.hinted : ""}`} onClick={pour} disabled={!stormReady} aria-label={`${t.storm} ${stormReady ? t.stormReady : t.charging}`}>
              <svg className={s.stormRing} viewBox="0 0 128 128" aria-hidden="true">
                <circle cx="64" cy="64" r="58" fill="#2b3566" stroke={INK} strokeWidth="6" />
                <circle cx="64" cy="64" r="50" fill="none" stroke="rgba(255,255,255,.18)" strokeWidth="8" />
                <circle cx="64" cy="64" r="50" fill="none" stroke="#ffd23f" strokeWidth="8" strokeLinecap="round" strokeDasharray={`${314 * stormFrac} 314`} transform="rotate(-90 64 64)" />
              </svg>
              <svg className={s.stormIc} viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 14a5 5 0 1 1 1.6-9.7A6 6 0 0 1 19 8a4 4 0 0 1-1 6z" fill="#dfe6ff" stroke={INK} strokeWidth="1.4" />
                <path d="M12.5 12l-2.6 5h3l-1.3 5 4.8-7h-3l1.4-3z" fill="#ffd23f" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
              </svg>
              <span className={s.stormX}>×5</span>
              <span className={s.stormLab}>{t.storm}</span>
              <span className={s.stormSub}>{g.stormLeft > 0 ? t.stormOn : stormReady ? t.stormReady : t.charging}</span>
            </button>
          </div>
        )}

        {/* effects: drops in flight, splashes, the jumping fish, the golden raindrop, the storm's drops, pop-ups, a new stage */}
        {phase === "play" && !showCard && (
          <div ref={fxRef} className={s.fx}>
            {g.stormLeft > 0 && (
              <>
                <span className={s.stormTint} />
                <span className={s.streaks} />
              </>
            )}
            {secs() - flashAt.current < 0.5 && <span key={flashAt.current} className={s.flash} />}
            {fxs.current.map((p) => {
              if (secs() < p.born) return null;
              const drop = `${s.dropI} ${p.gold ? s.dropGold : ""}`;
              if (p.k === "sp") return <span key={p.id} className={s.sp} style={{ left: p.x, top: p.y, "--dx": `${p.dx}px`, "--dy": `${p.dy}px`, "--up": `${p.up}px` } as CSSProperties}><i className={p.gold ? s.dotGold : s.dot} /></span>;
              if (p.k === "fall")
                return (
                  <span key={p.id} className={s.fallAt} style={{ left: p.x, top: p.y }}>
                    <span className={s.fall} style={{ "--from": `${p.dy}px`, "--d": `${p.d}s` } as CSSProperties}>
                      {!p.gold && <i className={s.streak} />}
                      <i className={drop} />
                    </span>
                  </span>
                );
              return (
                <span key={p.id} className={p.k === "fly" ? s.fly : s.arc} style={{ left: p.x, top: p.y, "--dx": `${p.dx}px`, "--dy": `${p.dy}px`, "--up": `${p.up}px`, "--d": `${p.d}s` } as CSSProperties}>
                  <span>
                    <i className={`${drop} ${p.k === "fly" ? s.dropSmall : ""}`} />
                  </span>
                </span>
              );
            })}
            {fish.current && (
              <span key={fish.current.id} className={s.fishX} style={{ left: fish.current.x, top: fish.current.y, "--dx": `${fish.current.dx}px`, "--up": `${-FISH_UP}px`, "--d": `${FISH_S}s` } as CSSProperties}>
                <button type="button" className={s.fish} onClick={catchTheFish} aria-label={t.fx.fish} title={t.fx.fish}>
                  <svg width="44" height="22" viewBox="0 0 44 22" aria-hidden="true" style={fish.current.dx < 0 ? { transform: "scaleX(-1)" } : undefined}>
                    <path d="M3 11c6-8 18-10 27-5l10-5-3 10 3 10-10-5C21 21 9 19 3 11z" fill="#b8c7c4" stroke="#3a524d" strokeWidth="1.6" strokeLinejoin="round" />
                    <path d="M10 9c6-3 13-3 18 0" stroke="#e9f2ef" strokeWidth="2" fill="none" strokeLinecap="round" />
                    <circle cx="9" cy="10" r="1.4" fill="#22322f" />
                  </svg>
                </button>
              </span>
            )}
            {gold.current && (
              <button
                key={gold.current.id}
                type="button"
                className={s.golden}
                style={{ left: gold.current.x, top: gold.current.y, "--from": `${gold.current.top - gold.current.y}px`, "--d": `${GOLD_S}s` } as CSSProperties}
                onClick={tapGold}
                aria-label={t.fx.goldDrop}
                title={t.fx.goldDrop}
              >
                <span>
                  <i />
                </span>
              </button>
            )}
            {catches.current.map((c) => (
              <button key={c.id} type="button" className={s.catch} style={{ left: c.x, top: c.y, "--from": `${c.from}px`, "--d": `${CATCH_S}s` } as CSSProperties} onClick={() => catchDrop(c)} aria-label={t.fx.catchDrop}>
                <span>
                  <i />
                </span>
              </button>
            ))}
            {!race && g.stormLeft > 0 && secs() - stormAt.current < 3.5 && <span className={s.catchTip}>{t.fx.catchTip}</span>}
            {pops.map((p) => (
              <span key={p.id} className={`${s.pop} ${p.big ? s.popBig : ""} ${p.lv ? s.popLv : ""}`} style={{ left: p.x, top: p.y }} aria-hidden="true">
                {p.n}
              </span>
            ))}
            {cele && (
              <div key={cele.key} className={s.cele} role="status">
                <b>{t.newStage}</b>
                <span>{fill(t.grew, { stage: t.stages[cele.stage].toLowerCase() })}</span>
              </div>
            )}
          </div>
        )}
        {race && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}

        {/* welcome back */}
        {away !== null && phase === "play" && (
          <div className={s.cardWrap}>
            <div className={s.card} role="dialog" data-own-scroll="" aria-label={t.away}>
              <h2 className={s.title}>{t.away}</h2>
              <div className={s.awayGot}>{fill(t.awayGot, { n: fmt(away) })}</div>
              <button type="button" className={s.play} onClick={() => setAway(null)}>
                {t.collect}
              </button>
            </div>
          </div>
        )}

        {/* the valley book */}
        {book && (
          <div className={s.cardWrap} onClick={() => setBook(false)}>
            <div className={`${s.card} ${s.bookCard}`} role="dialog" data-own-scroll="" aria-label={t.book} onClick={(e) => e.stopPropagation()}>
              <button type="button" className={s.close} aria-label={t.back} onClick={() => setBook(false)}>
                ×
              </button>
              <h2 className={s.title}>{t.book}</h2>
              <p className={s.sub}>{fill(t.found, { n: g.found.length, m: FINDS.length })}</p>
              <div className={s.grid}>
                {FINDS.map((f) => {
                  const has = g.found.includes(f.id);
                  return (
                    <div key={f.id} className={`${s.find} ${has ? "" : s.unfound}`}>
                      <span className={s.findIc}>{has ? KIND_ICON[f.kind] : "?"}</span>
                      <b>{has ? t.finds[f.id] : t.hidden}</b>
                      <small>{t.stages[f.stage]}{f.rare ? ` · ${t.rare}` : ""}</small>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* start card (also Menu during play) */}
        {showCard && (
          <div className={s.cardWrap}>
            <div className={s.card} role="dialog" data-own-scroll="" aria-label={gameName("puddle", locale)}>
              {menuOver && (
                <button type="button" className={s.close} aria-label={t.back} title={t.back} onClick={() => setMenuOver(false)}>
                  ×
                </button>
              )}
              <h2 className={s.logo}>{gameName("puddle", locale)}</h2>
              <p className={s.sub}>{t.tagline}</p>
              {(hasSave || phase === "play") && (
                <div className={s.saveLine}>
                  {g.seas > 0 && <>{fill(t.valleyN, { n: g.seas + 1 })} · </>}
                  <b>{t.stages[sg]}</b> · {fmtWidth(w)} {t.across} · {fmt(g.drops)} {t.drops}
                </div>
              )}
              <button type="button" data-gl-play="" className={`${s.play} gl-fill`} style={{ "--p": ready ? 0 : (progress ?? 0.06) } as CSSProperties} onClick={play}>
                {ready ? (hasSave || phase === "play" ? t.carryOn : t.play) : t.loading}
              </button>
              {raceOk && (
                <button type="button" className={s.challenge} onClick={startRace}>
                  <b>{t.race.title}</b>
                  <small>{t.race.sub}</small>
                </button>
              )}
              <div className={s.cardLinks}>
                <button type="button" className={s.link} onClick={() => setRules(true)}>
                  {t.howTo}
                </button>
                {(hasSave || phase === "play") && (
                  <button type="button" className={s.link} onClick={() => setSure(true)}>
                    {t.startOver}
                  </button>
                )}
              </div>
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
        {seaCard && canNewValley(g) && !showCard && (
          <div className={s.cardWrap} onClick={() => setSeaCard(false)}>
            <div className={`${s.card} ${s.seaCard}`} role="dialog" data-own-scroll="" aria-label={t.seaTitle} onClick={(e) => e.stopPropagation()}>
              <svg className={s.seaArt} width="96" height="60" viewBox="0 0 96 60" aria-hidden="true">
                <circle cx="70" cy="22" r="12" fill="#ffd23f" stroke={INK} strokeWidth="3" />
                <path d="M3 34c8-6 14-6 22 0s14 6 22 0 14-6 22 0 14 6 24 0v23H3z" fill="#1d8fbf" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
                <path d="M10 46c6-4 10-4 16 0M40 48c6-4 10-4 16 0M68 45c6-4 10-4 16 0" stroke="#bff3ff" strokeWidth="2.6" fill="none" strokeLinecap="round" />
              </svg>
              <h2 className={s.title}>{t.seaTitle}</h2>
              <p className={s.seaBody}>{t.seaBody}</p>
              <p className={s.seaNext}>{fill(t.seaNext, { m: fmtMult(1 + (g.seas + 1) * SEA_BONUS, locale) })}</p>
              <button type="button" className={s.play} onClick={startValley}>
                {t.newValley}
              </button>
              <button type="button" className={s.link} onClick={() => setSeaCard(false)}>
                {t.keepGrowing}
              </button>
            </div>
          </div>
        )}
        {rules && (
          <div className={s.cardWrap} onClick={() => setRules(false)}>
            <div className={s.card} role="dialog" data-own-scroll="" aria-label={t.howTo} onClick={(e) => e.stopPropagation()}>
              <h2 className={s.title}>{t.howTo}</h2>
              <ol className={s.rules}>
                {t.rules.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ol>
              <button type="button" className={s.play} onClick={() => setRules(false)}>
                {t.gotIt}
              </button>
            </div>
          </div>
        )}
      </div>
    </GameShell>
  );
}
