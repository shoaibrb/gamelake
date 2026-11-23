"use client";

import { UndoIcon } from "../shared/UndoIcon";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import type { Locale } from "@/lib/i18n";
import { dailyNumber, todayKey } from "../minesweeper/engine";
import ms from "../minesweeper/minesweeper.module.css";
import { PeekBar, SeeBoardButton, useEndPeek } from "../shared/EndPeek";
import { GameShell, type EndCard, type EndParts } from "../shared/GameShell";
import { CozyBar, CozyStart, CozyStat, cz, COZY, Icon, ICONS, useBoxSize, useCozy, useMenuPeek, CozyPeek, type PeekProps } from "../shared/cozy/Cozy";
import { peekPlayLink } from "../shared/playLink";
import { addFontCss } from "../shared/fontLink";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { equip, equippedOf, levelFromXp, loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, setMusicTrack, sfx, unlock } from "../shared/sfx";
import { SORT_IDS, PALETTES, isLook, musicFor, pourSound, type SortLook } from "./looks";
import { SORT_LOOKS, owns } from "@/lib/rewards";
import { rewardsStrings } from "@/lib/rewardsStrings";
import { retentionStrings } from "@/lib/retentionStrings";
import { RewardSwatch } from "@/components/Flair";
import {
  CAP,
  explain,
  isDone,
  isWon,
  legalMoves,
  levelSeed,
  levelSpec,
  makeLevel,
  pour,
  pourAmount,
  replayPours,
  solveBest,
  topColor,
  type Mode,
  type Move,
  type Tubes,
} from "./engine";
import { wsStrings } from "./strings";
import s from "./watersort.module.css";

/** Titles in Cormorant Garamond (self-hosted). */
const FONTS = "/fonts/cormorant.css";
import { takeDailyLink } from "../shared/dailies";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay, RaceCountdown, RaceStrip, useRaceClock, useOnlineClose } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";

/** The race level as the table hands it out (the same jars for both players). */
type RacePub = { tubes: Tubes; par: number; colours: number };
/** This seat's race as the table holds it: its pours, the extra jar, undos left. */
type RaceMine = { moves: Move[]; extra: boolean; undos: number };
/** Jars, history and counters for a seat's race, rebuilt from what the table holds. */
function fromRace(pub: RacePub, mine: RaceMine | undefined) {
  const start = mine?.extra ? [...pub.tubes, []] : pub.tubes;
  const history: Tubes[] = [];
  let tubes = start;
  for (const mv of mine?.moves ?? []) {
    const next = replayPours(tubes, [mv]);
    if (!next) break;
    history.push(tubes);
    tubes = next;
  }
  return { start, tubes, history, moves: history.length, undoLeft: mine?.undos ?? UNDOS.medium, extraUsed: !!mine?.extra };
}
/** Nothing to look at while waiting for someone to race: the Medium jars, all empty. */
const blankJars = (): Tubes => Array.from({ length: levelSpec("medium", 1).colours + 2 }, () => []);

/** Undos per level in each mode, and whether the extra jar is on offer. */
const UNDOS: Record<Mode, number> = { easy: 5, medium: 3, hard: 1, daily: 2 };
const EXTRA: Record<Mode, boolean> = {
  easy: true,
  medium: true,
  hard: false,
  daily: false,
};
const SAVE = "gl-watersort-save";
const levelKey = (m: Mode) => `gl-watersort-level-${m}`;
/** The start card's last "How hard" pick. */
const PICK = "gl-watersort-pick";
/** The game's name in its own bar and start card (the same names as the game page). */
const TITLE: Record<Locale, string> = {
  en: "Water Sort",
  es: "Ordenar colores",
  pt: "Water Sort",
  tr: "Su Sıralama",
  fr: "Water Sort",
  de: "Water Sort",
  it: "Water Sort",
  pl: "Water Sort",
  nl: "Water Sort",
  sv: "Water Sort",
  ja: "ウォーターソートパズル",
  ko: "워터 소트",
};
const solvedKey = (m: Mode) => `gl-watersort-solved-${m}`;
const bestKey = (m: Mode, level: number) =>
  m === "daily"
    ? `gl-watersort-best-daily-${todayKey()}`
    : `gl-watersort-best-${m}-${level}`;

/** Water colours, each with its own symbol so the game works without telling colours apart. */
/**
 * Scents (Perfume Atelier, Shoaib approved the mockup 18 Nov 2026): rose, champagne, iris, sage, lavender, peach, orchid, sea glass,
 * pistachio, cocoa, sky and smoke, each a light-to-deep gradient with its own symbol so the game works without telling colours apart.
 */
const COLOURS: { fill: string; light: string; deep: string; ink: string; sym: ReactNode }[] = [
  {
    fill: "#e895ad",
    light: "#f9cdd9",
    deep: "#c76a88",
    ink: "rgba(199,106,136,.62)",
    sym: (
      <path d="M12 21 C5 15.5 2 12.5 2 8.6 A4.6 4.6 0 0 1 12 6.4 A4.6 4.6 0 0 1 22 8.6 C22 12.5 19 15.5 12 21 Z" />
    ),
  },
  {
    fill: "#e7cf86",
    light: "#f8ecc4",
    deep: "#c4a656",
    ink: "rgba(196,166,86,.62)",
    sym: (
      <path d="M12 2 l2.9 6.3 6.9 .7 -5.2 4.6 1.5 6.8 -6.1 -3.5 -6.1 3.5 1.5 -6.8 -5.2 -4.6 6.9 -.7 z" />
    ),
  },
  {
    fill: "#8fa8e6",
    light: "#cdd9f6",
    deep: "#5f7cc8",
    ink: "rgba(95,124,200,.62)",
    sym: (
      <path d="M12 2 C8 8 5 11.5 5 15 a7 7 0 0 0 14 0 C19 11.5 16 8 12 2 Z" />
    ),
  },
  {
    fill: "#9cc6a0",
    light: "#d6ecd6",
    deep: "#6f9f77",
    ink: "rgba(111,159,119,.62)",
    sym: <path d="M4 20 C4 10 10 4 20 4 C20 14 14 20 4 20 Z" />,
  },
  {
    fill: "#b6a0e2",
    light: "#ddd2f6",
    deep: "#8d74c4",
    ink: "rgba(141,116,196,.62)",
    sym: <path d="M15 3 A9 9 0 1 0 21 15 A7 7 0 1 1 15 3 Z" />,
  },
  {
    fill: "#f3ad80",
    light: "#fcd9bf",
    deep: "#d98656",
    ink: "rgba(217,134,86,.62)",
    sym: <path d="M12 3 L22 20 H2 Z" />,
  },
  {
    fill: "#e59ad0",
    light: "#f7d0ec",
    deep: "#bf66a8",
    ink: "rgba(191,102,168,.62)",
    sym: (
      <g>
        <circle cx="12" cy="6.5" r="4.5" />
        <circle cx="17.5" cy="12" r="4.5" />
        <circle cx="12" cy="17.5" r="4.5" />
        <circle cx="6.5" cy="12" r="4.5" />
      </g>
    ),
  },
  {
    fill: "#86cfc4",
    light: "#cfeee9",
    deep: "#4fa397",
    ink: "rgba(79,163,151,.62)",
    sym: <path d="M12 2 L22 12 L12 22 L2 12 Z" />,
  },
  {
    fill: "#bcd889",
    light: "#e6f2c4",
    deep: "#8fae55",
    ink: "rgba(143,174,85,.62)",
    sym: <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" />,
  },
  {
    fill: "#c49a74",
    light: "#e9d2bd",
    deep: "#94673f",
    ink: "rgba(148,103,63,.62)",
    sym: <rect x="4" y="4" width="16" height="16" rx="2" />,
  },
  {
    fill: "#9fd0ee",
    light: "#d7eefb",
    deep: "#68a8d4",
    ink: "rgba(104,168,212,.62)",
    sym: (
      <path
        fillRule="evenodd"
        d="M12 2.5 a9.5 9.5 0 1 0 .01 0 Z M12 7.5 a4.5 4.5 0 1 1 -.01 0 Z"
      />
    ),
  },
  {
    fill: "#ad97a4",
    light: "#e0d6dc",
    deep: "#7a5f6e",
    ink: "rgba(122,95,110,.62)",
    sym: (
      <path d="M5 8 L8 5 L12 9 L16 5 L19 8 L15 12 L19 16 L16 19 L12 15 L8 19 L5 16 L9 12 Z" />
    ),
  },
];

/** A colour in the look being worn: its shades from the look's palette, its symbol always the same. */
function shadeOf(look: SortLook, c: number) {
  const base = COLOURS[c];
  return look === "atelier" ? base : { ...PALETTES[look][c], sym: base.sym };
}
const SCENE: Record<SortLook, string> = { atelier: "watersort", matcha: "watersortMatcha", moonlit: "watersortMoon" };
/** "Look" over the start card's look picker. */
const LOOK_LABEL: Record<Locale, string> = {
  en: "Look", es: "Estilo", pt: "Visual", tr: "Görünüm", fr: "Ambiance", de: "Look", pl: "Wygląd", it: "Stile",
  nl: "Look", sv: "Utseende", ja: "見た目", ko: "테마",
};

type Save = {
  mode: Mode;
  level: number;
  day: string | null;
  par: number;
  colours: number;
  start: Tubes;
  tubes: Tubes;
  history: Tubes[];
  moves: number;
  undoLeft: number;
  extraUsed: boolean;
};
type Anim = {
  from: number;
  to: number;
  n: number;
  colour: number;
  phase: "lift" | "pour" | "back";
  dx: number;
  dy: number;
  rot: number;
  stream: { x: number; y: number; h: number };
};

function store<T>(k: string, v?: T | null): T | null {
  try {
    if (v === undefined) {
      const raw = localStorage.getItem(k);
      return raw ? (JSON.parse(raw) as T) : null;
    }
    if (v === null) localStorage.removeItem(k);
    else localStorage.setItem(k, JSON.stringify(v));
  } catch {
    /* storage unavailable */
  }
  return null;
}

const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
const same = (a: Tubes, b: Tubes) => JSON.stringify(a) === JSON.stringify(b);
const reduced = () => {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
};

export function WaterSort({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const t = wsStrings[locale];
  const o = onlineStrings[locale];
  const [mode, setMode] = useState<Mode | "race">("easy");
  const race = mode === "race";
  /** Races play by Medium's rules: 3 undos and the extra jar once. */
  const rules: Mode = mode === "race" ? "medium" : mode;
  const embedded = !!useEmbed();
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const raceRound = useRef(0);
  const [level, setLevel] = useState(1);
  const [par, setPar] = useState(0);
  const [colours, setColours] = useState(4);
  const [startTubes, setStartTubes] = useState<Tubes | null>(null);
  const [tubes, setTubes] = useState<Tubes | null>(null);
  const [history, setHistory] = useState<Tubes[]>([]);
  const [moves, setMoves] = useState(0);
  const [undoLeft, setUndoLeft] = useState(UNDOS.easy);
  const [extraUsed, setExtraUsed] = useState(false);
  const [sel, setSel] = useState<number | null>(null);
  const [anim, setAnim] = useState<Anim | null>(null);
  const [lesson, setLesson] = useState<{
    from: number;
    to: number;
    text: string;
  } | null>(null);
  const [stuckText, setStuckText] = useState<string | null>(null);
  const [peekStuck, setPeekStuck] = useEndPeek(stuckText);
  const [won, setWon] = useState(false);
  const [solved, setSolved] = useState(0);
  const [best, setBest] = useState<number | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.start[0]);
  const [profile, setProfile] = useState<Profile | null>(null);
  // the look worn (Me → Rewards, or picked on the start card): its colours, vessel, backdrop, music and pour sound
  const look: SortLook = profile ? (isLook(equippedOf(profile).sort) ? (equippedOf(profile).sort as SortLook) : "atelier") : "atelier";
  const [end, setEnd] = useState<EndCard | null>(null);
  const [dailyDone, setDailyDone] = useState(false);
  const [shakeJar, setShakeJar] = useState<number | null>(null);
  const [fresh, setFresh] = useState<Set<number>>(new Set());
  const wrap = useRef<HTMLDivElement>(null);
  // the game's own frame (approved mockups, 18 Nov 2026): start card first, then the shelves under its own bar
  const [phase, setPhase] = useState<"menu" | "play">("menu");
  const [diffPick, setDiffPick] = useState<Mode>("easy");
  const ctl = useCozy();
  const size = useBoxSize(wrap, phase === "play");
  const stage = useRef<HTMLDivElement>(null);
  const board = useRef<HTMLDivElement>(null);
  const jars = useRef<(HTMLDivElement | null)[]>([]);
  const particles = useRef<ParticlesHandle>(null);
  const day = useRef<string | null>(null);
  const recorded = useRef(false);
  const timers = useRef<number[]>([]);
  /** The solver's remaining line, kept so "Teach me" follows one plan to the end. */
  const plan = useRef<{ tubes: Tubes; moves: Move[] } | null>(null);

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);
  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };
  const clearTimers = () => {
    timers.current.forEach((x) => clearTimeout(x));
    timers.current = [];
  };

  const begin = useCallback(
    (m: Mode | "race", lvlArg?: number) => {
      clearTimers();
      if (m === "race") {
        // empty jars until the table hands out the level; races are never saved
        setMode("race");
        setLevel(1);
        setColours(levelSpec("medium", 1).colours);
        setTubes(blankJars());
        setStartTubes(null);
        setHistory([]);
        setMoves(0);
        setPar(0);
        setUndoLeft(UNDOS.medium);
        setExtraUsed(false);
        setSel(null);
        setAnim(null);
        setLesson(null);
        setStuckText(null);
        setWon(false);
        setEnd(null);
        plan.current = null;
        recorded.current = true;
        raceRound.current = 0;
        setBest(null);
        say("idle", t.race.intro);
        return;
      }
      const lvl =
        m === "daily" ? 1 : (lvlArg ?? store<number>(levelKey(m)) ?? 1);
      day.current = m === "daily" ? todayKey() : null;
      const spec = levelSpec(m, lvl);
      setMode(m);
      setLevel(lvl);
      setColours(spec.colours);
      setTubes(null);
      setStartTubes(null);
      setHistory([]);
      setMoves(0);
      setUndoLeft(UNDOS[m]);
      setExtraUsed(false);
      setSel(null);
      setAnim(null);
      setLesson(null);
      setStuckText(null);
      setWon(false);
      setEnd(null);
      plan.current = null;
      recorded.current = false;
      setSolved(store<number>(solvedKey(m)) ?? 0);
      setBest(store<number>(bestKey(m, lvl)));
      say(
        "idle",
        m === "daily"
          ? `${c.dailyTitle(dailyNumber())} · ${t.hop.daily}`
          : `${t.level(lvl)} · ${pick(t.hop.start)}`,
      );
      // let the empty jars paint first; building and checking a level takes a moment
      later(() => {
        const L = makeLevel(spec, levelSeed(m, lvl, day.current ?? undefined));
        setStartTubes(L.tubes);
        setTubes(L.tubes);
        setPar(L.par);
        setFresh(new Set(L.tubes.map((_, i) => i)));
        later(() => setFresh(new Set()), 700);
      }, 30);
    },
    [c, t, say],
  );

  const beginRef = useRef(begin);
  beginRef.current = begin;
  /** Start (or carry on) from the start card: the saved shelves of the same mode are picked up again. */
  const play = (m: Mode | "race") => {
    unlock();
    setPhase("play");
    if (m !== mode || !tubes || won || m === "race" || (m === "daily" && day.current !== todayKey())) begin(m);
  };
  const toMenu = () => {
    if (mode === "race") table.leave();
    setLesson(null);
    setSel(null);
    setPhase("menu");
  };
  // the online card's × goes back to this game's own start card
  useOnlineClose(toMenu);


  // ---- race: the table hands out the level and replays every pour ---------------------------------
  const onReply = useRef<(d: unknown) => void>(() => {});
  const table = useTable({
    game: "watersort",
    locale,
    onNoOpponent: () => {
      beginRef.current("medium");
      say("happy", o.hopSits);
    },
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (!mine) sfx.pop(4);
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
    onReply: (d) => onReply.current(d),
  });
  const round = useOnlineRound({
    table,
    locale,
    game: "watersort",
    active: race,
    profile,
    setProfile,
    setEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
  });
  const view = round.view;
  const clock = useRaceClock(table, race);
  const counting = clock.counting;
  const racePub = clock.race?.pub as RacePub | undefined;
  const raceMine = view?.race?.mine as RaceMine | undefined;
  /** Race: this seat may pour right now. */
  const raceLive = round.live && !counting;
  /** Lay out a seat's race from what the table holds (a new round, a reconnect, or a pour it refused). */
  const adopt = (pub: RacePub, mine: RaceMine | undefined) => {
    clearTimers();
    const r = fromRace(pub, mine);
    setStartTubes(r.start);
    setTubes(r.tubes);
    setHistory(r.history);
    setMoves(r.moves);
    setUndoLeft(r.undoLeft);
    setExtraUsed(r.extraUsed);
    setPar(pub.par);
    setColours(pub.colours);
    setSel(null);
    setAnim(null);
    setStuckText(null);
    setLesson(null);
  };
  onReply.current = (d) => {
    const r = d as { sync?: RaceMine };
    if (race && r.sync && racePub) adopt(racePub, r.sync);
  };
  // a new race round: the table's jars (and this seat's pours, after a reload)
  useEffect(() => {
    if (!race || !racePub || !view || view.round === raceRound.current) return;
    raceRound.current = view.round;
    adopt(racePub, raceMine);
    setWon(false);
    setFresh(new Set(racePub.tubes.map((_, i) => i)));
    later(() => setFresh(new Set()), 700);
    say("think", o.getReady);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, view?.round, racePub]);
  // back after a dropped connection: a pour sent as it dropped may be lost, so the table's pours win
  const resync = useRef(false);
  useEffect(() => {
    if (!table.connected) resync.current = true;
  }, [table.connected]);
  useEffect(() => {
    if (!race || !resync.current || !table.connected || !racePub || view?.status !== "playing") return;
    resync.current = false;
    adopt(racePub, raceMine);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, view]);
  // the round is over: nothing more to pour
  useEffect(() => {
    if (race && view?.status === "over") {
      setSel(null);
      setLesson(null);
      setStuckText(null);
    }
  }, [race, view?.status]);
  // left the table (or it closed): back to empty jars for the next opponent
  useEffect(() => {
    if (race && table.phase !== "live" && raceRound.current !== 0) beginRef.current("race");
  }, [race, table.phase]);
  const wasCounting = useRef(false);
  useEffect(() => {
    if (wasCounting.current && !counting && race && view?.status === "playing") {
      say("happy", o.go);
      sfx.flag();
    }
    wasCounting.current = counting;
  }, [counting, race, view?.status, say, o.go]);
  const raceSend = (d: unknown) => table.send({ t: "race", d });

  // each look plays its own music while the game is open
  useEffect(() => {
    if (look === "matcha") addFontCss("/fonts/letterpress.css");
    setMusicTrack(musicFor(look));
    return () => setMusicTrack(null);
  }, [look]);

  useEffect(() => {
    addFontCss(FONTS);
    setProfile(loadProfile());
    setDailyDone(!!store(`gl-watersort-daily-${todayKey()}`));
    const sv = store<Save>(SAVE);
    const deep = takeDailyLink();
    const code = new URLSearchParams(window.location.search).get("table");
    const savedPick = store<Mode>(PICK);
    if (savedPick === "easy" || savedPick === "medium" || savedPick === "hard") setDiffPick(savedPick);
    if (code || deep) setPhase("play");
    if (code) {
      begin("race");
      void table.join(code.toUpperCase());
    } else if (
      sv &&
      (!deep || sv.mode === "daily") &&
      Array.isArray(sv.tubes) &&
      sv.tubes.length >= 3 &&
      (sv.mode !== "daily" || sv.day === todayKey()) &&
      !isWon(sv.tubes)
    ) {
      setMode(sv.mode);
      setLevel(sv.level);
      day.current = sv.day;
      setPar(sv.par);
      setColours(sv.colours);
      setStartTubes(sv.start);
      setTubes(sv.tubes);
      setHistory(sv.history ?? []);
      setMoves(sv.moves);
      setUndoLeft(sv.undoLeft);
      setExtraUsed(sv.extraUsed);
      setSolved(store<number>(solvedKey(sv.mode)) ?? 0);
      setBest(store<number>(bestKey(sv.mode, sv.level)));
      say(
        "idle",
        `${sv.mode === "daily" ? c.dailyTitle(dailyNumber()) : t.level(sv.level)} · ${pick(t.hop.start)}`,
      );
    } else begin(deep ? "daily" : "easy");
    return clearTimers;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!tubes || !startTubes || won || mode === "race") return;
    store<Save>(SAVE, {
      mode,
      level,
      day: day.current,
      par,
      colours,
      start: startTubes,
      tubes,
      history: history.slice(-40),
      moves,
      undoLeft,
      extraUsed,
    });
  }, [
    tubes,
    startTubes,
    history,
    moves,
    undoLeft,
    extraUsed,
    mode,
    level,
    par,
    colours,
    won,
  ]);

  /** Middle of a jar's mouth, in stage coordinates (for particles). */
  const jarTop = (i: number) => {
    const el = jars.current[i];
    const st = stage.current?.getBoundingClientRect();
    if (!el || !st) return { x: 0, y: 0 };
    const r = el.getBoundingClientRect();
    return { x: r.left - st.left + r.width / 2, y: r.top - st.top + 6 };
  };

  const finish = (final: Tubes, mv: number) => {
    if (mode === "race") return;
    setWon(true);
    store(SAVE, null);
    const stars = mv <= par ? 3 : mv <= Math.ceil(par * 1.25) + 1 ? 2 : 1;
    const prevBest = store<number>(bestKey(mode, level));
    const newBest = prevBest === null || mv < prevBest;
    if (newBest) {
      store(bestKey(mode, level), mv);
      setBest(mv);
    }
    let r: ReturnType<typeof recordGame> | null = null;
    let solvedNow = solved;
    if (!recorded.current) {
      recorded.current = true;
      if (mode !== "daily") {
        solvedNow = solved + 1;
        store(solvedKey(mode), solvedNow);
        setSolved(solvedNow);
        const cur = store<number>(levelKey(mode)) ?? 1;
        if (level >= cur) store(levelKey(mode), level + 1);
      } else {
        store(`gl-watersort-daily-${todayKey()}`, 1);
        setDailyDone(true);
      }
      const p = profile ?? loadProfile();
      r = recordGame(p, {
        won: true,
        score: colours * 25 + stars * 40 + (mode === "hard" ? 100 : 0),
        difficulty: `watersort-${mode === "daily" ? "medium" : mode}`,
        daily: mode === "daily" ? todayKey() : null,
      });
      setProfile({ ...p });
    }
    say("win", pick(t.hop.win));
    sfx.win();
    particles.current?.fireworks();
    void final;
    later(
      () =>
        setEnd({
          result: "won",
          title: mode === "daily" ? t.winDaily : t.winTitle,
          stars,
          cells: [
            { label: `${t.moves} / ${t.par}`, value: `${mv} / ${par}` },
            { label: t.best, value: String(Math.min(mv, prevBest ?? mv)) },
            ...(mode === "daily"
              ? []
              : [{ label: t.solved, value: String(solvedNow) }]),
          ],
          xp: r?.xpGained ?? 0,
          hats: r?.newHats ?? [],
          leveled: r?.leveledUp ?? false,
          newBest: newBest && prevBest !== null,
          primary:
            mode === "daily"
              ? {
                  label: c.newGame,
                  onClick: () => begin("medium"),
                }
              : {
                  label: t.nextLevel,
                  onClick: () => begin(mode, level + 1),
                },
          secondary:
            mode === "daily"
              ? undefined
              : { label: t.replay, onClick: () => begin(mode, level) },
        }),
      1100,
    );
  };

  /** After a pour lands: corks, quips, win or stuck. */
  const settle = (next: Tubes, a: number, b: number, mv: number) => {
    if (isWon(next)) {
      const p = jarTop(b);
      particles.current?.burst(p.x, p.y);
      // a race is decided by the table, which has just replayed this pour
      if (race) say("win", pick(t.hop.win));
      else finish(next, mv);
      return;
    }
    if (isDone(next[b])) {
      const p = jarTop(b);
      particles.current?.splash(p.x, p.y, 1.4);
      particles.current?.burst(p.x, p.y);
      sfx.cascade(12);
      haptic([12, 30, 12]);
      const left = next.filter((x) => x.length && !isDone(x)).length;
      say("win", left === 2 ? t.hop.almost : pick(t.hop.done));
    } else {
      const p = jarTop(b);
      particles.current?.ripple(
        p.x,
        p.y + 20,
        50,
        shadeOf(look, topColor(next[b])).fill,
      );
      if (Math.random() < 0.3) say("happy", pick(t.hop.pour));
    }
    if (!legalMoves(next, true).length) {
      setStuckText(t.stuckBody);
      say("nervous", t.hop.stuck);
      sfx.unflag();
    }
    void a;
  };

  const doPour = (a: number, b: number) => {
    if (!tubes || anim || won || (race && !raceLive)) return;
    const n = pourAmount(tubes, a, b);
    if (!n) return;
    unlock();
    if (race) raceSend({ pour: [a, b] });
    const colour = topColor(tubes[a]);
    const next = pour(tubes, a, b);
    const mv = moves + 1;
    // Teach me: keep following the plan if this was its next pour
    const pl = plan.current;
    if (
      pl &&
      same(pl.tubes, tubes) &&
      pl.moves[0]?.[0] === a &&
      pl.moves[0]?.[1] === b
    )
      plan.current = { tubes: next, moves: pl.moves.slice(1) };
    else plan.current = null;
    setLesson(null);
    setSel(null);

    const commit = () => {
      setHistory((h) => [...h, tubes]);
      setTubes(next);
      setMoves(mv);
    };

    const bd = board.current?.getBoundingClientRect();
    const sa = jars.current[a]?.getBoundingClientRect();
    const sb = jars.current[b]?.getBoundingClientRect();
    if (!bd || !sa || !sb || reduced()) {
      commit();
      pourSound(look, n);
      settle(next, a, b, mv);
      return;
    }
    // Lift the jar over the target, tip it and pour a stream into the mouth below.
    const toLeft = sb.left + sb.width / 2 < bd.left + bd.width / 2;
    const rot = toLeft ? -104 : 104;
    const mouthX = sb.left + sb.width / 2 + (toLeft ? 4 : -4);
    const mouthY = sb.top - sb.width * 0.55;
    const dx = mouthX - (sa.left + sa.width / 2);
    const dy = mouthY - sa.top;
    const layerH = (sb.height * 0.86) / CAP;
    const surface = sb.bottom - sb.height * 0.06 - tubes[b].length * layerH;
    const stream = {
      x: sb.left + sb.width / 2 - bd.left,
      y: mouthY - bd.top,
      h: Math.max(8, surface - mouthY),
    };
    setAnim({ from: a, to: b, n, colour, phase: "lift", dx, dy, rot, stream });
    sfx.tap();
    haptic(6);
    later(() => {
      setAnim((x) => (x ? { ...x, phase: "pour" } : x));
      for (let k = 0; k < n; k++) later(() => pourSound(look, k), k * 90);
    }, 230);
    later(() => {
      commit();
      setAnim((x) => (x ? { ...x, phase: "back" } : x));
      settle(next, a, b, mv);
    }, 230 + 360);
    later(() => setAnim(null), 230 + 360 + 230);
  };

  const tap = (i: number) => {
    if (!tubes || anim || won || end || (race && !raceLive)) return;
    unlock();
    // While Teach me shows a pour, tapping either of its two jars (in any order) makes that pour,
    // so tapping the arrowed jar first can't send the water the wrong way.
    if (
      lesson &&
      (i === lesson.from || i === lesson.to) &&
      (sel === null || sel === lesson.from || sel === lesson.to) &&
      pourAmount(tubes, lesson.from, lesson.to)
    ) {
      doPour(lesson.from, lesson.to);
      return;
    }
    if (sel === null) {
      if (!tubes[i].length || isDone(tubes[i])) {
        setShakeJar(i);
        later(() => setShakeJar(null), 300);
        return;
      }
      setSel(i);
      sfx.tap();
      haptic(5);
      return;
    }
    if (sel === i) {
      setSel(null);
      return;
    }
    if (pourAmount(tubes, sel, i)) {
      doPour(sel, i);
      return;
    }
    // can't pour there: shake it, and pick it up instead if it has water to pour
    setShakeJar(i);
    later(() => setShakeJar(null), 300);
    haptic(10);
    sfx.unflag();
    if (tubes[i].length && !isDone(tubes[i])) setSel(i);
    else setSel(null);
    if (Math.random() < 0.5) say("think", t.hop.noPour);
  };

  const undo = () => {
    if (!history.length || undoLeft <= 0 || anim || won || (race && !raceLive)) return;
    if (race) raceSend({ undo: true });
    const prev = history[history.length - 1];
    setTubes(prev);
    setHistory((h) => h.slice(0, -1));
    setMoves((m) => Math.max(0, m - 1));
    setUndoLeft((u) => u - 1);
    setSel(null);
    setLesson(null);
    setStuckText(null);
    plan.current = null;
    sfx.unflag();
    say("happy", t.hop.undo);
  };

  const addJar = () => {
    if (!tubes || extraUsed || !EXTRA[rules] || anim || won || (race && !raceLive)) return;
    if (race) raceSend({ extra: true });
    setTubes([...tubes, []]);
    setStartTubes((st) => (st ? [...st, []] : st));
    setHistory((h) => h.map((x) => [...x, []]));
    setExtraUsed(true);
    setStuckText(null);
    setLesson(null);
    plan.current = null;
    setFresh(new Set([tubes.length]));
    later(() => setFresh(new Set()), 700);
    sfx.flag();
    say("happy", t.hop.extra);
  };

  const restart = () => {
    if (!startTubes || anim || (race && !raceLive)) return;
    if (race) raceSend({ restart: true });
    setTubes(startTubes);
    setHistory([]);
    setMoves(0);
    setUndoLeft(UNDOS[rules]);
    setSel(null);
    setLesson(null);
    setStuckText(null);
    plan.current = null;
    sfx.unflag();
    say("idle", pick(t.hop.start));
  };

  /* ---------- Teach me ---------- */
  const teach = () => {
    if (!tubes || anim || won || race) return;
    let line =
      plan.current && same(plan.current.tubes, tubes)
        ? plan.current.moves
        : null;
    if (!line?.length) {
      const sol = solveBest(tubes);
      line = sol?.moves ?? null;
      plan.current = line ? { tubes, moves: line } : null;
    }
    if (!line?.length) {
      setLesson(null);
      say("nervous", t.teach.stuck);
      setStuckText(t.teach.stuck);
      sfx.unflag();
      return;
    }
    const [a, b] = line[0];
    const why = explain(tubes, [a, b]);
    let text =
      why.kind === "finish"
        ? t.teach.finish(why.colour)
        : why.kind === "free"
          ? t.teach.free(why.colour, why.under)
          : why.kind === "park"
            ? t.teach.park(why.colour)
            : t.teach.stack(why.colour);
    if (why.kind === "stack" && why.reveals !== null)
      text += ` ${t.teach.reveal(why.reveals)}`;
    setSel(null);
    setLesson({ from: a, to: b, text });
    say("think", text);
    sfx.flag();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!tubes || end || phase !== "play") return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if ((e.key === "z" && (e.ctrlKey || e.metaKey)) || e.key === "u") {
        e.preventDefault();
        undo();
      } else if (/^[0-9]$/.test(e.key)) {
        const i = e.key === "0" ? 9 : Number(e.key) - 1;
        if (i < tubes.length) tap(i);
      } else if (e.key === "Escape") setSel(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  /* ---------- Layout ---------- */
  const count = tubes?.length ?? levelSpec(rules, level).colours + 2;
  const W = Math.max(260, size.w);
  const phone = W < 560;
  const perRow = count <= 7 ? count : Math.ceil(count / 2);
  const rows = Math.ceil(count / perRow);
  const cellW = Math.min(phone ? 76 : 92, W / perRow);
  const jarW = Math.round(Math.min(phone ? 50 : 62, cellW * 0.7));
  // room for the jars between Hops and the buttons, so the whole level fits on screen without scrolling
  const availH = Math.max(rows === 2 ? 260 : 200, size.h - 10);
  const jarH = Math.round(
    Math.max(
      phone ? 96 : 120,
      Math.min(jarW * 3.6, phone ? 180 : 230, (availH - 26 - rows * (22 + jarW * 0.6)) / rows),
    ),
  );
  const rowsOf: number[][] = [];
  for (let r = 0; r < rows; r++)
    rowsOf.push(
      Array.from(
        { length: Math.min(perRow, count - r * perRow) },
        (_, k) => r * perRow + k,
      ),
    );
  const describe = (tb: number[]) =>
    !tb.length
      ? t.empty
      : `${tb.map((x) => t.colours[x]).join(", ")}${isDone(tb) ? ` (${t.full})` : ""}`;
  const busy = !!anim || !tubes || (race && !raceLive);
  const kicker = mode === "daily" ? c.dailyTitle(dailyNumber()) : t.level(level);
  // a link from Together (`?play=…`) skips the start card and opens the Challenge (race) step
  useEffect(() => {
    if (phase !== "menu" || !table.available || embedded) return;
    if (peekPlayLink()) play("race");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table.available]);
  const raceOk = onlineMode(table, embedded, "race", o.race).length > 0;
  const endSkin = useMemo(() => atelierEnd(kicker), [kicker]);
  const hideJars = race && (counting || table.phase !== "live");

  // Menu lays the start card over the game; ✕ / Escape go back to it (Shoaib, 22 Nov 2026)
  const peek = useMenuPeek(phase === "play", toMenu);

  const startCard = (pk: PeekProps = {}) => (
    <CozyStart
      {...pk}
      locale={locale}
      kicker={t.level(store<number>(levelKey(diffPick)) ?? 1)}
      title={TITLE[locale]}
      blurb={t.help}
      hero={<HeroShelf look={look} />}
      extra={
        <LookPicker
          locale={locale}
          profile={profile}
          look={look}
          onPick={(id) => {
            setProfile(equip("sort", id));
            sfx.tap();
          }}
        />
      }
      diffs={[
        { id: "easy", label: c.easy },
        { id: "medium", label: c.medium },
        { id: "hard", label: c.hard },
      ]}
      diff={diffPick}
      onDiff={(id) => {
        setDiffPick(id as Mode);
        store(PICK, id);
        sfx.tap();
      }}
      cards={[
        {
          id: "daily",
          icon: <Icon d={ICONS.cal} />,
          title: COZY[locale].daily,
          sub: COZY[locale].dailySub,
          badge: dailyDone ? COZY[locale].dailyDone : `#${dailyNumber()}`,
          onClick: () => play("daily"),
        },
        ...(raceOk
          ? [{ id: "race", icon: <Icon d={ICONS.users} />, title: COZY[locale].challenge, sub: COZY[locale].challengeSub, badge: COZY[locale].online, onClick: () => play("race") }]
          : []),
      ]}
      onPlay={() => play(diffPick)}
    />
  );

  return (
    <GameShell
      locale={locale}
      scene="watersort"
      sceneGame={SCENE[look]}
      endSkin={endSkin}
      modes={[{ id: mode, label: kicker }]}
      mode={mode}
      onMode={() => {}}
      hideModes
      stats={null}
      edge
      noCoach
      noAudio
      hopInside
      look={`${cz.look} ${s.look} ${look !== "atelier" ? s[look] : ""}`}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={end}
      help={race ? t.race.help : t.help}
      lesson={lesson?.text ?? null}
      teach={!race && phase === "play" ? { onClick: teach, disabled: busy || won } : null}
      overlay={
        phase !== "play" ? null : race && !end && table.phase !== "live" ? (
          <OnlineOverlay table={table} locale={locale} game="watersort" look={cz.online} />
        ) : race && counting ? (
          <RaceCountdown table={table} locale={locale} game="watersort" />
        ) : race && view?.status !== "playing" ? null : stuckText && !won && peekStuck ? (
          <PeekBar floating locale={locale} onBack={() => setPeekStuck(false)} />
        ) : stuckText && !won ? (
          <div className={ms.end} role="dialog" aria-label={t.stuckTitle}>
            <div className={ms.card} data-result="lost">
              <h2 className={ms.endTitle}>{t.stuckTitle}</h2>
              <p className={ms.endBody}>{stuckText}</p>
              <div className={ms.endActions}>
                <button type="button" className={ms.ghost} onClick={restart}>
                  {t.restart}
                </button>
                {EXTRA[rules] && !extraUsed && (
                  <button type="button" className={ms.ghost} onClick={addJar}>
                    {t.extra}
                  </button>
                )}
                {undoLeft > 0 && history.length > 0 && (
                  <button aria-label={t.undo} data-tip={t.undo}
                    type="button"
                    className={ms.play}
                    onClick={undo}
                    autoFocus
                  >
                    <UndoIcon />
                  </button>
                )}
              </div>
              <SeeBoardButton locale={locale} onClick={() => setPeekStuck(true)} />
            </div>
          </div>
        ) : null
      }
    >
      <div {...ctl.rootProps} className={cz.root}>
        <CozyBar
          locale={locale}
          title={TITLE[locale]}
          mode={phase === "play" ? (race ? o.race : kicker) : undefined}
          onMenu={phase === "play" ? peek.open : undefined}
          ctl={ctl}
          track={rewardsStrings[locale].names[look]}
          stats={
            phase === "play" ? (
              <>
                <CozyStat label={`${t.moves} / ${t.par}`} value={moves} sub={par > 0 ? <small>/{par}</small> : undefined} />
                {best !== null && !race && <CozyStat label={t.best} value={best} />}
                {mode !== "daily" && !race && <CozyStat label={t.solved} value={solved} />}
              </>
            ) : undefined
          }
        />
        {peek.on && <CozyPeek>{startCard(peek.props)}</CozyPeek>}
        {phase === "menu" ? (
          <div className={cz.body}>
            {startCard()}
          </div>
        ) : (
          <>
      <div
        ref={wrap}
        className={`${cz.body} ${s.wrap}`}
        style={hideJars ? { filter: "blur(10px)" } : undefined}
        aria-hidden={hideJars || undefined}
      >
        {size.w > 0 && (
          <div
            ref={board}
            className={s.board}
            role="group"
            aria-label={t.board}
            data-busy={busy ? "1" : "0"}
            data-won={won ? "1" : "0"}
            data-hint={lesson ? `${lesson.from},${lesson.to}` : ""}
            data-tubes={tubes ? JSON.stringify(tubes) : ""}
            style={
              {
                "--jw": `${jarW}px`,
                "--jh": `${jarH}px`,
              } as CSSProperties
            }
          >
            {rowsOf.map((row, r) => (
              <div key={r} className={s.row}>
                {row.map((i) => {
                  const tb = tubes?.[i] ?? [];
                  const a = anim;
                  const moving = a && a.from === i;
                  const draining =
                    a && a.from === i && a.phase === "pour" ? a.n : 0;
                  const filling =
                    a && a.to === i && a.phase === "pour" ? a.n : 0;
                  const done = isDone(tb);
                  const cls = [
                    s.jar,
                    sel === i ? s.sel : "",
                    done ? s.done : "",
                    shakeJar === i ? s.shake : "",
                    lesson?.from === i ? s.teachFrom : "",
                    lesson?.to === i ? s.teachTo : "",
                    moving ? s.moving : "",
                    fresh.has(i) ? s.fresh : "",
                  ].join(" ");
                  const style: CSSProperties | undefined =
                    moving && a.phase !== "back"
                      ? {
                          transform: `translate(${a.dx}px, ${a.dy}px) rotate(${a.rot}deg)`,
                        }
                      : fresh.has(i)
                        ? { animationDelay: `${(i % perRow) * 40 + r * 120}ms` }
                        : undefined;
                  return (
                    <button
                      key={i}
                      type="button"
                      className={s.cell}
                      style={{ width: cellW }}
                      onClick={() => tap(i)}
                      aria-pressed={sel === i}
                      aria-label={t.jar(i + 1, describe(tb))}
                      data-jar={i}
                    >
                      <div
                        ref={(el) => {
                          jars.current[i] = el;
                        }}
                        className={cls}
                        style={style}
                      >
                        <span className={s.glass} aria-hidden="true">
                          {tb.map((col, k) => (
                            <Layer
                              key={k}
                              colour={col}
                              look={look}
                              k={k}
                              className={
                                draining && k >= tb.length - draining
                                  ? s.drain
                                  : undefined
                              }
                            />
                          ))}
                          {filling > 0 &&
                            Array.from({ length: filling }, (_, j) => (
                              <Layer
                                key={`f${j}`}
                                colour={anim!.colour}
                                look={look}
                                k={tb.length + j}
                                className={s.fill}
                                delay={j * 90}
                              />
                            ))}
                        </span>
                        <span className={s.cap} aria-hidden="true">
                          <i className={s.stopper} />
                          <i className={s.collar} />
                          <i className={s.neck} />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            ))}
            {anim?.phase === "pour" && (
              <span
                className={s.stream}
                aria-hidden="true"
                style={{
                  left: anim.stream.x,
                  top: anim.stream.y,
                  height: anim.stream.h,
                  background: shadeOf(look, anim.colour).fill,
                }}
              />
            )}
          </div>
        )}
      </div>
<div className={cz.dock}>
        {race && <RaceStrip table={table} locale={locale} />}
        <div className={cz.btnRow}>
          
          <button aria-label={t.undo} data-tip={t.undo}
            type="button"
            className={cz.btn}
            onClick={undo}
            disabled={!history.length || undoLeft <= 0 || busy || won}
            title={t.undoLeft}
            data-act="undo"
          >
            <UndoIcon />
            {t.undo}
            <small className={cz.btnBadge} aria-label={t.undoLeft}>
              {undoLeft}
            </small>
          </button>
          {EXTRA[rules] ? (
            <button
              type="button"
              className={cz.btn}
              onClick={addJar}
              disabled={extraUsed || busy || won}
              title={t.extraHint}
              aria-label={t.extraHint}
              data-act="extra"
            >
              {t.extra}
            </button>
          ) : (
            <button
              type="button"
              className={cz.btn}
              onClick={restart}
              disabled={busy || won || !moves}
              data-act="restart"
            >
              {t.restart}
            </button>
          )}
          {race && (
            <button
              type="button"
              className={cz.btn}
              onClick={restart}
              disabled={busy || won || !moves}
              data-act="restart"
            >
              {t.restart}
            </button>
          )}
        </div>
        {race && <OnlineBar table={table} locale={locale} showTurn={false} />}
        </div>
          </>
        )}
      </div>
      {race && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}

function Layer({
  colour,
  look,
  k,
  className,
  delay,
}: {
  colour: number;
  look: SortLook;
  k: number;
  className?: string;
  delay?: number;
}) {
  const col = shadeOf(look, colour);
  return (
    <i
      className={`${s.layer} ${className ?? ""}`}
      data-c={colour}
      style={
        {
          "--c": col.fill,
          "--cl": col.light,
          "--cd": col.deep,
          bottom: `calc(${k} * var(--lh))`,
          animationDelay: delay ? `${delay}ms` : undefined,
        } as CSSProperties
      }
    >
      <svg viewBox="0 0 24 24" fill={col.ink} className={s.sym}>
        {col.sym}
      </svg>
    </i>
  );
}

/** The win card in the Perfume Atelier look (the approved mockup's card): gold stars, the level as a kicker, the title in
 * Cormorant, the numbers on glass tiles and plum buttons; the shell still supplies XP, badges, rewards, share and foot. */
function atelierEnd(kicker: string) {
  const AtelierEnd = (p: EndParts) => {
    const { end } = p;
    return (
      <div className={s.endCard} data-result={end.result}>
        {end.stars !== undefined && (
          <div className={s.endStars} aria-hidden="true">
            {[1, 2, 3].map((k) => (
              <svg key={k} viewBox="0 0 24 24" data-on={k <= (end.stars ?? 0) || undefined}>
                <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.3l-5.9 3.2 1.2-6.5L2.5 9.4l6.6-.9z" />
              </svg>
            ))}
          </div>
        )}
        <span className={s.endKicker}>{kicker}</span>
        <h2 className={s.endTitle}>{end.title}</h2>
        {end.body && <p className={s.endBody}>{end.body}</p>}
        {end.cells.length > 0 && (
          <dl className={s.endCells}>
            {end.cells.slice(0, 3).map((c) => (
              <div key={c.label}>
                <dd>{c.value}</dd>
                <dt>{c.label}</dt>
              </div>
            ))}
          </dl>
        )}
        <div className={s.endBadges}>{p.badges}</div>
        {p.rewards}
        {p.goal && <p className={s.endGoal}>{p.goal}</p>}
        <button type="button" className={s.endGo} onClick={end.primary.onClick} autoFocus>
          {end.primary.label}
        </button>
        <div className={s.endRow}>
          {end.secondary && (
            <button type="button" className={s.endGhost} onClick={end.secondary.onClick}>
              {end.secondary.label}
            </button>
          )}
          <span className={s.endShare}>{p.share}</span>
        </div>
        <div className={s.endFoot}>{p.foot}</div>
      </div>
    );
  };
  return AtelierEnd;
}

/** The start card's picture: three finished flacons on a glass shelf, the middle one with its gold stopper lit. */
function HeroShelf({ look }: { look: SortLook }) {
  const flacon = (c: number, done = false) => (
    <div className={`${s.jar} ${done ? s.done : ""}`} style={{ position: "relative" }}>
      <span className={s.glass} aria-hidden="true">
        {[0, 1, 2, 3].map((k) => (
          <Layer key={k} colour={c} look={look} k={k} />
        ))}
      </span>
      <span className={s.cap} aria-hidden="true">
        <i className={s.stopper} />
        <i className={s.collar} />
        <i className={s.neck} />
      </span>
    </div>
  );
  return (
    <div className={`${s.row} ${s.heroShelf}`} aria-hidden="true">
      {flacon(0)}
      {flacon(1, true)}
      {flacon(4)}
    </div>
  );
}

/** The start card's look picker (the approved Themes board): the three looks, the locked ones with how to earn them. */
function LookPicker({ locale, profile, look, onPick }: { locale: Locale; profile: Profile | null; look: SortLook; onPick: (id: SortLook) => void }) {
  const rs = rewardsStrings[locale];
  const badges = retentionStrings[locale].ach.items;
  const earned = profile ? { level: levelFromXp(profile.xp).level, ach: profile.ach, ev: profile.ev } : { level: 1, ach: {} };
  return (
    <div className={s.looks}>
      <span className={cz.label}>{LOOK_LABEL[locale]}</span>
      <div className={s.lookRow} role="radiogroup" aria-label={LOOK_LABEL[locale]}>
        {SORT_IDS.map((id) => {
          const r = SORT_LOOKS.find((x) => x.id === id)!;
          const have = owns(r, earned);
          const u = r.unlock;
          const how = "level" in u ? rs.level(u.level) : "ach" in u ? (badges[u.ach]?.[0] ?? u.ach) : "";
          return (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={look === id}
              aria-disabled={!have || undefined}
              className={s.lookTile}
              data-on={look === id || undefined}
              data-locked={!have || undefined}
              onClick={() => have && onPick(id)}
            >
              <RewardSwatch r={r} name="" avatar="letter" size={0.9} />
              <b>{rs.names[id]}</b>
              <small>{have ? (look === id ? rs.equipped : rs.use) : how}</small>
            </button>
          );
        })}
      </div>
    </div>
  );
}
