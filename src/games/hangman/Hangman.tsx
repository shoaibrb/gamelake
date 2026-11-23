"use client";

import { MenuLayer, useOwnPeek } from "../shared/MenuClose";
import { DndEye } from "../shared/DndEye";
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { fromJamo, keyEventJamo } from "../shared/hangul";
import type { Locale } from "@/lib/i18n";
import { keyboards } from "../wordguess/engine";
import { dailyNumber, todayKey } from "../minesweeper/engine";
import { GameShell, type EndCard, type EndParts } from "../shared/GameShell";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { AudioMenu } from "../shared/AudioMenu";
import { haptic, noise, sfx, tone, unlock } from "../shared/sfx";
import { dayBefore, takeDailyLink } from "../shared/dailies";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay } from "../shared/Online";
import { cz } from "../shared/cozy/Cozy";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { peekPlayLink } from "../shared/playLink";
import { HopChip } from "../shared/HopChip";
import { Gallows, type SceneState } from "./Gallows";
import {
  DAILY_LEVEL,
  MISSES,
  PARTY,
  TYPED,
  cleanClue,
  dailyIndex,
  guess,
  isSolved,
  letterOrder,
  letters,
  missesOf,
  normalizeKey,
  pattern,
  randomPick,
  starsFor,
  suggest,
  typedWord,
  type Level,
  guessKey,
} from "./engine";
import { hmStrings } from "./strings";
import KanaPad from "../shared/KanaPad";
import { GOJUON, romaji } from "../shared/kana";
import { allWords, categoryWords, dailyList, playCategories, type Category } from "./words";
import s from "./hangman.module.css";
import { TurnExit } from "../shared/TurnExit";
import { useTurnHeld } from "../shared/turnHold";

/** Japanese keys: the plain kana of the gojūon table (voiced and small kana are guessed with them). */
const HIRAGANA_KEYS = GOJUON.flat().filter(Boolean);

type Mode = Level | "daily" | "2p" | "online";
type Phase = "menu" | "play";
type Status = "playing" | "won" | "lost";
/** Practice game in progress (one slot per language). `h` = hints used. */
type Save = { mode: Level; catId: string; cat: string; word: string; g: string[]; teaches: number; h?: number };
/** Today's daily, per language: letters tried and, once finished, the result. */
type DailySave = { g: string[]; done?: boolean; won?: boolean; xp?: number };
/** The menu's last picks, per language: level and category ("" = mixed). */
type MenuPrefs = { lv: Level; cat: string };
/** Two players on one device: who sets the word this round, and the score. */
type Two = { setter: 1 | 2; score: [number, number]; phase: "setup" | "play" };
/** Online: the table's round as this seat sees it (tables/src/plugins/hangman.ts). The word itself comes
 *  only once the round is over, or to the person who set it. */
type PartyView = {
  phase: "set" | "guess" | "end";
  words: "host" | "table";
  setter: number | null;
  turn: number | null;
  len: number;
  p: (string | null)[];
  g: string[];
  by: number[];
  m: number;
  max: number;
  cat: string | null;
  pts: number[];
  last: { seat: number; l: string; hit: number; auto?: boolean } | null;
  solver: number | null;
  word?: string;
};

const BONUS: Record<Level | "daily", number> = { easy: 0, medium: 60, hard: 150, daily: 100 };
const TWO_MISSES = MISSES.medium;
/** One hint a round (reveals a letter); it costs the same score as a Teach me. */
const HINTS = 1;
const HELP_COST = 40;
/** The menu's category chips: Mixed plus the biggest categories of the level. */
const CHIPS = 7;
const FONTS = "/fonts/hangman.css";

/** The game's name in its own title font (same names as the game page). */
const TITLE: Record<Locale, string> = {
  en: "Hangman",
  es: "Ahorcado",
  pt: "Jogo da Forca",
  tr: "Adam Asmaca",
  fr: "Pendu",
  de: "Galgenmännchen",
  it: "Impiccato",
  pl: "Wisielec",
  nl: "Galgje",
  sv: "Hänga gubbe",
  ja: "ハングマン",
  ko: "행맨",
};

/** Word Guess's everyday words, loaded with the game (Normal's "Everyday words" and Teach me). */
const loadEveryday: Record<Locale, () => Promise<{ default: string[] }>> = {
  en: () => import("../wordguess/words/en.answers.json"),
  es: () => import("../wordguess/words/es.answers.json"),
  pt: () => import("../wordguess/words/pt.answers.json"),
  tr: () => import("../wordguess/words/tr.answers.json"),
  fr: () => import("../wordguess/words/fr.answers.json"),
  de: () => import("../wordguess/words/de.answers.json"),
  it: () => import("../wordguess/words/it.answers.json"),
  pl: () => import("../wordguess/words/pl.answers.json"),
  nl: () => import("../wordguess/words/nl.answers.json"),
  sv: () => import("../wordguess/words/sv.answers.json"),
  ja: () => import("../wordguess/words/ja.answers.json"),
  ko: () => import("../wordguess/words/ko.answers.json"),
};

/** Short meanings of the theme words, shown on the end card (written for GameLake, 18 Nov 2026). */
const loadMeanings: Record<Locale, () => Promise<{ default: Record<string, string> }>> = {
  en: () => import("./meanings/en.json"),
  es: () => import("./meanings/es.json"),
  pt: () => import("./meanings/pt.json"),
  tr: () => import("./meanings/tr.json"),
  fr: () => import("./meanings/fr.json"),
  de: () => import("./meanings/de.json"),
  it: () => import("./meanings/it.json"),
  pl: () => import("./meanings/pl.json"),
  nl: () => import("./meanings/nl.json"),
  sv: () => import("./meanings/sv.json"),
  ja: () => import("./meanings/ja.json"),
  ko: () => import("./meanings/ko.json"),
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

const saveKey = (l: Locale) => `gl-hm-save-${l}`;
const dailyKey = (l: Locale) => `gl-hm-daily-${l}-${todayKey()}`;
const recentKey = (l: Locale) => `gl-hm-recent-${l}`;
const menuKey = (l: Locale) => `gl-hm-menu-${l}`;
/** Hangman's own daily streak (days in a row with the Daily word found), across languages. */
const STREAK_KEY = "gl-hm-dstreak";
type DailyStreak = { last: string; n: number };
function dailyStreakNow(): number {
  const d = store<DailyStreak>(STREAK_KEY);
  return d && (d.last === todayKey() || d.last === dayBefore(todayKey())) ? d.n : 0;
}
function noteDaily(won: boolean): number {
  const d = store<DailyStreak>(STREAK_KEY);
  const today = todayKey();
  if (d?.last === today) return d.n;
  const n = won ? (d && d.last === dayBefore(today) ? d.n + 1 : 1) : 0;
  store<DailyStreak>(STREAK_KEY, { last: today, n });
  return n;
}

const pick = <T,>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)];
const levelOf = (m: Mode): Level => (m === "easy" || m === "medium" || m === "hard" ? m : DAILY_LEVEL);
const isLevel = (x: unknown): x is Level => x === "easy" || x === "medium" || x === "hard";

/** The last miss: a creak of the rope and a low thud. */
function lostSound() {
  noise(0.35, { from: 900, to: 220, vol: 0.18, delay: 0.5 });
  tone(150, 0.4, { type: "triangle", vol: 0.16, slide: 0.55, delay: 0.75 });
  tone(95, 0.35, { type: "sine", vol: 0.14, slide: 0.7, delay: 0.9 });
}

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

/**
 * A touch screen held on its side (Shoaib, 18 Nov: sideways the keyboard and the gallows don't both fit): the game asks to turn it
 * upright, like Pool. Computers with short wide windows keep the side-by-side layout.
 */
function useSideways(): { touch: boolean; sideways: boolean } {
  const [st, setSt] = useState({ touch: false, sideways: false });
  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)");
    const land = window.matchMedia("(orientation: landscape) and (max-height: 540px)");
    const on = () => setSt({ touch: coarse.matches, sideways: coarse.matches && land.matches });
    on();
    coarse.addEventListener("change", on);
    land.addEventListener("change", on);
    return () => {
      coarse.removeEventListener("change", on);
      land.removeEventListener("change", on);
    };
  }, []);
  return st;
}

export function Hangman({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const t = hmStrings[locale];
  const u = t.ui;
  const o = onlineStrings[locale];

  const [everyday, setEveryday] = useState<string[] | null>(null);
  const [meanings, setMeanings] = useState<Record<string, string> | null>(null);
  const [phase, setPhase] = useState<Phase>("menu");
  const [prefs, setPrefs] = useState<MenuPrefs>({ lv: "medium", cat: "" });
  const [mode, setMode] = useState<Mode>("medium");
  const [word, setWord] = useState("");
  const [cat, setCat] = useState<string | null>(null);
  const [catId, setCatId] = useState<string | null>(null);
  const [guessed, setGuessed] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>("playing");
  const [teaches, setTeaches] = useState(0);
  const [hints, setHints] = useState(0);
  /** Words played since the menu's Play (the "run"). */
  const [run, setRun] = useState(0);
  const [lesson, setLesson] = useState<{ text: string; letter: string } | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState("");
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  /** The end card's extra line (the Daily's "new word in …"). */
  const [endNote, setEndNote] = useState<string | null>(null);
  const [dailyDone, setDailyDone] = useState(false);
  const [two, setTwo] = useState<Two>({ setter: 1, score: [0, 0], phase: "setup" });
  const twoRef = useRef(two);
  twoRef.current = two;
  const [secret, setSecret] = useState("");
  const [hint, setHint] = useState("");
  const [showSecret, setShowSecret] = useState(false);
  const [setupErr, setSetupErr] = useState(false);
  /** Slots just turned over (they flip in). */
  const [fresh, setFresh] = useState<number[]>([]);
  const full = useFull();
  const { touch, sideways } = useSideways();
  const turnHeld = useTurnHeld();
  // full screen is edge to edge (Shoaib, 18 Nov: "inside the navy container"): the shell stops scaling us (data-gl-whole)
  // and the game takes exactly the stage's height, which is the whole screen
  const rootRef = useRef<HTMLDivElement>(null);
  const [fullH, setFullH] = useState<number | null>(null);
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
  const stage = useRef<HTMLDivElement>(null);
  const slots = useRef<(HTMLSpanElement | null)[]>([]);
  const particles = useRef<ParticlesHandle>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const later = (fn: () => void, ms: number) => {
    timers.current.push(setTimeout(fn, ms));
  };
  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => () => clearTimers(), []);

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  // ---- online: the table keeps the word; one person sets it, the others take turns guessing --------
  const embedded = !!useEmbed();
  const online = mode === "online";
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  /** The letter sent to the table that hasn't come back yet. */
  const [pending, setPending] = useState<string | null>(null);
  const beginRef = useRef<(m: Mode, fresh?: boolean) => void>(() => {});
  const table = useTable({
    game: "hangman",
    locale,
    onNoOpponent: () => {
      beginRef.current("medium", true);
      say("happy", o.hopSits);
    },
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (!mine) sfx.pop(4);
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
  });
  const viewRef = useRef(table.view);
  viewRef.current = table.view;
  /** The online end card says who found the word (or whose word won) and shows the word. */
  const setPartyEnd = useCallback(
    (e: EndCard | null) => {
      setEndNote(null);
      if (!e) return setEnd(null);
      const v = viewRef.current;
      const g = v?.g as PartyView | undefined;
      if (!v || !g) return setEnd(e);
      const me = v.you;
      const nm = (i: number) => (v.seats[i]?.bot ? o.hop : (v.seats[i]?.name ?? ""));
      const title =
        g.solver !== null
          ? g.solver === me
            ? t.party.foundYou
            : t.party.found(nm(g.solver))
          : g.setter !== null
            ? g.setter === me
              ? t.party.survivedYou
              : t.party.survived(nm(g.setter))
            : t.party.nobody;
      const early = v.reason === "left" || v.reason === "timeout";
      setEnd({
        ...e,
        title: early ? e.title : title,
        body: g.word ? t.party.wordWas(g.word) : e.body,
        cells: [
          ...(g.word ? [{ label: t.word, value: g.word }] : []),
          { label: t.party.roundPoints, value: String(g.pts[me] ?? 0) },
          ...e.cells,
        ],
        primary: e.primary.label === o.rematch ? { ...e.primary, label: t.two.nextRound } : e.primary,
      });
    },
    [t, o],
  );
  const round = useOnlineRound({
    table,
    locale,
    game: "hangman",
    active: online,
    profile,
    setProfile,
    setEnd: setPartyEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
    narrate: false,
  });
  const view = round.view;
  const pv = online && table.phase === "live" ? (view?.g as PartyView | undefined) : undefined;
  const me = view?.you ?? -1;
  const nameOf = round.nameOf;
  const myTurn = !!pv && round.live && pv.phase === "guess" && pv.turn === me;
  /** Choosing the word right now. */
  const iSet = !!pv && pv.phase === "set" && pv.setter === me && view?.status === "playing";
  const isHost = !!view && view.host === me;
  /** People (not Hops) who could set the word instead of the current setter. */
  const setters = view && pv ? view.seats.map((p, i) => (p && !p.bot && i !== pv.setter ? i : -1)).filter((i) => i >= 0) : [];

  // ---- words ---------------------------------------------------------------------------------
  const dict = useMemo(() => allWords(locale, everyday), [locale, everyday]);
  const order = useMemo(() => letterOrder(dict, locale), [dict, locale]);
  /** The menu's chips for the chosen level: the biggest categories, by name. */
  const chips = useMemo<Category[]>(() => {
    if (!everyday) return [];
    return [...playCategories(locale, prefs.lv, everyday)].sort((a, b) => b.words.length - a.words.length).slice(0, CHIPS);
  }, [locale, prefs.lv, everyday]);

  const untilTomorrow = () => {
    const now = new Date();
    const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    const mins = Math.max(1, Math.ceil((next.getTime() - now.getTime()) / 60000));
    return t.dailyDone(Math.floor(mins / 60), mins % 60);
  };

  /** Spoiler-free result: one square per letter tried, green for a hit, dark for a miss. */
  const shareOf = (w: string, g: string[], won: boolean, max: number, m: Mode) => {
    const ws = new Set(letters(w).map(guessKey));
    const row = g.map((ch) => (ws.has(ch) ? "🟩" : "⬛")).join("");
    const head = m === "daily" ? `${c.dailyTitle(dailyNumber())} · ` : "";
    return `${head}${letters(w).length} 🔤 · ${missesOf(w, g)}/${max} ✖️\n${row}${won ? " 🎉" : ""}`;
  };

  /** The word and its meaning (or its category, for words without one). */
  const wordLine = (w: string, catName: string | null) => {
    const mean = meanings?.[w];
    // Korean words are played as jamo and shown joined (ㅅㅏㄱㅗㅏ → 사과)
    const text = locale === "ko" ? fromJamo(w) : w;
    return mean ? `${text}: ${mean}` : catName ? `${text} · ${catName}` : text;
  };

  const toMenu = useCallback(() => {
    clearTimers();
    if (mode === "online") table.leave();
    setEnd(null);
    setEndNote(null);
    setLesson(null);
    setPhase("menu");
    say("idle", "");
     
  }, [mode, table, say]);

  const endCard = useCallback(
    (m: Mode, w: string, catName: string | null, g: string[], won: boolean, xp: number, hats: Profile["hats"], leveled: boolean): EndCard => {
      const max = MISSES[levelOf(m)];
      const miss = missesOf(w, g);
      const st = starsFor(miss, max);
      const ls = letters(w);
      const found = ls.filter((ch) => g.includes(guessKey(ch))).length;
      return {
        result: won ? "won" : "lost",
        title: won ? u.saved : t.lostTitle,
        body: wordLine(w, catName),
        stars: won ? st : undefined,
        cells: [
          { label: t.misses, value: `${miss}/${max}` },
          won ? { label: m === "daily" ? t.dailyStreak : t.streak, value: String(m === "daily" ? dailyStreakNow() : (loadProfile().streak ?? 0)) } : { label: u.found, value: `${found}/${ls.length}` },
          { label: u.xp, value: `+${xp}` },
        ],
        share: shareOf(w, g, won, max, m),
        xp,
        hats,
        leveled,
        primary: { label: u.nextWord, onClick: () => beginRef.current(m === "daily" ? prefsRef.current.lv : m, true) },
        secondary: { label: u.changeDiff, onClick: () => toMenuRef.current() },
      };
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, u, c, meanings],
  );
  const prefsRef = useRef(prefs);
  prefsRef.current = prefs;
  // Menu lays the menu over the round (Shoaib, 22 Nov 2026): ✕ / Escape go back to it untouched
  const peek = useOwnPeek(phase === "play");
  const toMenuRef = useRef(toMenu);
  toMenuRef.current = toMenu;

  const begin = useCallback(
    (m: Mode, freshGame = false) => {
      if (!everyday) return;
      clearTimers();
      setMode(m);
      setPhase("play");
      setLesson(null);
      setEnd(null);
      setEndNote(null);
      setFresh([]);
      setTeaches(0);
      setHints(0);
      setStatus("playing");
      if (m === "online") {
        setWord("");
        setCat(null);
        setCatId(null);
        setGuessed([]);
        setPending(null);
        setSecret("");
        setHint("");
        setShowSecret(false);
        setSetupErr(false);
        say("idle", t.party.intro);
        return;
      }
      if (m === "2p") {
        setWord("");
        setCat(null);
        setCatId(null);
        setGuessed([]);
        setSecret("");
        setHint("");
        setShowSecret(false);
        setSetupErr(false);
        // a fresh 2-player game starts with Player 1 choosing and the score at 0–0
        const nx: Two = freshGame ? { setter: 1, score: [0, 0], phase: "setup" } : { ...twoRef.current, phase: "setup" };
        twoRef.current = nx;
        setTwo(nx);
        say("think", t.two.typing(nx.setter, nx.setter === 1 ? 2 : 1));
        return;
      }
      if (m === "daily") {
        const list = dailyList(locale);
        const p = list[dailyIndex(list.length, locale, todayKey())];
        const d = store<DailySave>(dailyKey(locale));
        const g = (d?.g ?? []).filter((ch) => typeof ch === "string");
        setWord(p.word);
        setCat(p.cat);
        setCatId(p.catId);
        setGuessed(g);
        setRun(1);
        if (d?.done) {
          const won = !!d.won;
          setStatus(won ? "won" : "lost");
          say(won ? "win" : "idle", untilTomorrow());
          setEnd(endCard("daily", p.word, p.cat, g, won, d.xp ?? 0, [], false));
          setEndNote(untilTomorrow());
        } else say("idle", `${c.dailyTitle(dailyNumber())}: ${t.hop.start(p.cat, letters(p.word).length)}`);
        return;
      }
      const all = playCategories(locale, m, everyday);
      const want = prefsRef.current.cat;
      const only = want ? all.filter((x) => x.id === want) : [];
      const cats = only.length ? only : all;
      const sv = store<Save>(saveKey(locale));
      if (
        !freshGame &&
        sv &&
        sv.mode === m &&
        Array.isArray(sv.g) &&
        cats.some((x) => x.id === sv.catId && x.words.includes(sv.word)) &&
        !isSolved(sv.word, sv.g) &&
        missesOf(sv.word, sv.g) < MISSES[m]
      ) {
        setWord(sv.word);
        setCat(sv.cat);
        setCatId(sv.catId);
        setGuessed(sv.g);
        setTeaches(sv.teaches ?? 0);
        setHints(sv.h ?? 0);
        setRun((n) => Math.max(1, n));
        say("idle", t.hop.start(sv.cat, letters(sv.word).length));
        return;
      }
      const recent = store<string[]>(recentKey(locale)) ?? [];
      const p = randomPick(cats, Math.random, recent);
      store(recentKey(locale), [p.word, ...recent.filter((w) => w !== p.word)].slice(0, 60));
      setWord(p.word);
      setCat(p.cat);
      setCatId(p.catId);
      setGuessed([]);
      setRun((n) => n + 1);
      store<Save>(saveKey(locale), { mode: m, catId: p.catId, cat: p.cat, word: p.word, g: [], teaches: 0, h: 0 });
      say("idle", t.hop.start(p.cat, letters(p.word).length));
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [everyday, locale, t, c, say, endCard],
  );
  beginRef.current = begin;
  const deepLink = useRef<boolean | null>(null);

  // load the everyday words and the meanings; the title and tile fonts (self-hosted, no requests to Google)
  useEffect(() => {
    let live = true;
    deepLink.current ??= takeDailyLink();
    setProfile(loadProfile());
    const mp = store<MenuPrefs>(menuKey(locale));
    if (mp && isLevel(mp.lv)) setPrefs({ lv: mp.lv, cat: typeof mp.cat === "string" ? mp.cat : "" });
    loadEveryday[locale]()
      .then((m) => live && setEveryday(m.default))
      .catch(() => live && setEveryday([]));
    loadMeanings[locale]()
      .then((m) => live && setMeanings(m.default))
      .catch(() => live && setMeanings({}));
    if (!document.querySelector("link[data-hm-fonts]")) {
      const l = document.createElement("link");
      l.rel = "stylesheet";
      l.href = FONTS;
      l.dataset.hmFonts = "1";
      document.head.appendChild(l);
    }
    return () => {
      live = false;
    };
  }, [locale]);

  // first screen: the menu, unless a link asks for the Daily or an online table
  useEffect(() => {
    if (!everyday) return;
    setDailyDone(!!store<DailySave>(dailyKey(locale))?.done);
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      begin("online");
      void table.join(code.toUpperCase());
      return;
    }
    if (deepLink.current) begin("daily");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [everyday]);

  // a link from Together (`?play=online|match|invite`) opens the online card, which then starts that step
  useEffect(() => {
    if (!everyday || phase !== "menu" || !table.available || embedded) return;
    if (peekPlayLink()) begin("online");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [everyday, table.available]);

  const choose = (next: Partial<MenuPrefs>) => {
    const p = { ...prefs, ...next };
    if (next.lv && next.lv !== prefs.lv && !next.cat) {
      // a category that the new level doesn't have falls back to Mixed
      const has = everyday ? playCategories(locale, next.lv, everyday).some((x) => x.id === p.cat) : false;
      if (!has) p.cat = "";
    }
    setPrefs(p);
    store<MenuPrefs>(menuKey(locale), p);
    sfx.tap();
  };

  // ---- playing -------------------------------------------------------------------------------
  const max = online ? (pv?.max ?? PARTY.misses) : mode === "2p" ? TWO_MISSES : MISSES[levelOf(mode)];
  const pat: (string | null)[] = online ? (pv?.p ?? []) : pattern(word, guessed);
  const tried = online ? (pv?.g ?? []) : guessed;
  const misses = online ? (pv?.m ?? 0) : missesOf(word, guessed);
  const missed = tried.filter((ch) => !pat.some((p) => p !== null && guessKey(p) === ch));

  /** The slots that just turned over flip in, and a little burst over each. */
  const react = (ch: string, positions: number[], missesNow: number, maxNow: number, talk = true) => {
    if (positions.length) {
      positions.forEach((_, k) => later(() => sfx.pop(k + 2), k * 70));
      haptic(8);
      setFresh(positions);
      later(() => {
        const st = stage.current?.getBoundingClientRect();
        if (!st) return;
        for (const i of positions) {
          const r = slots.current[i]?.getBoundingClientRect();
          if (r) particles.current?.splash(r.left - st.left + r.width / 2, r.top - st.top + r.height / 2, 0.45);
        }
      }, 160);
      if (talk && positions.length > 1) say("happy", t.hop.hitMany(ch, positions.length));
    } else {
      sfx.unflag();
      haptic([14, 40, 14]);
      if (talk && missesNow === maxNow - 1) say("nervous", t.hop.last);
    }
  };

  const finish = (g: string[], won: boolean) => {
    setStatus(won ? "won" : "lost");
    setLesson(null);
    const m = mode;
    if (won) {
      particles.current?.fireworks();
      sfx.win();
      haptic([10, 30, 10, 30, 20]);
    } else {
      lostSound();
      haptic([30, 60, 30]);
    }
    if (m === "2p") {
      const guesser = two.setter === 1 ? 2 : 1;
      const score: [number, number] = [two.score[0], two.score[1]];
      score[(won ? guesser : two.setter) - 1]++;
      const after: Two = { ...two, score };
      setTwo(after);
      const p = profile ?? loadProfile();
      const r = recordGame(p, { won: true, score: 0, difficulty: "hangman-2p" });
      setProfile({ ...p });
      say(won ? "win" : "happy", won ? t.two.found(guesser) : t.hop.splash(locale === "ko" ? fromJamo(word) : word));
      later(
        () =>
          setEnd({
            result: "won",
            title: won ? t.two.found(guesser) : t.two.survived(two.setter),
            body: wordLine(word, cat),
            cells: [
              { label: t.two.player(1), value: String(score[0]) },
              { label: t.two.player(2), value: String(score[1]) },
              { label: u.xp, value: `+${r.xpGained}` },
            ],
            xp: r.xpGained,
            hats: r.newHats,
            leveled: r.leveledUp,
            primary: {
              label: t.two.nextRound,
              onClick: () => {
                // the guesser now chooses the word
                twoRef.current = { ...after, setter: after.setter === 1 ? 2 : 1 };
                beginRef.current("2p");
              },
            },
            secondary: { label: u.menu, onClick: () => toMenuRef.current() },
          }),
        won ? 1300 : 1800,
      );
      return;
    }
    const lv = levelOf(m);
    const mx = MISSES[lv];
    const miss = missesOf(word, g);
    const sc = won
      ? Math.max(50, (mx - miss) * 80 + letters(word).length * 12 + BONUS[m === "daily" ? "daily" : lv] - (teaches + hints) * (m === "easy" ? 0 : HELP_COST))
      : 0;
    const p = profile ?? loadProfile();
    const r = recordGame(p, { won, score: sc, difficulty: `hangman-${lv}`, daily: m === "daily" ? todayKey() : null });
    setProfile({ ...p });
    if (m === "daily") {
      store<DailySave>(dailyKey(locale), { g, done: true, won, xp: r.xpGained });
      noteDaily(won);
      setDailyDone(true);
    } else store(saveKey(locale), null);
    say(won ? "win" : "lost", won ? t.wonTitles[3 - starsFor(miss, mx)] : t.hop.splash(locale === "ko" ? fromJamo(word) : word));
    later(() => {
      setEnd({ ...endCard(m, word, cat, g, won, r.xpGained, r.newHats, r.leveledUp), newBest: r.newBestScore });
      setEndNote(m === "daily" ? untilTomorrow() : null);
    }, won ? 1400 : 1700);
  };

  /** A guess, typed, tapped or from a hint. */
  const apply = (ch: string, fromHint = false) => {
    if (!word) return;
    const g = guess(guessed, ch, locale);
    if (!g) return;
    const nh = hints + (fromHint ? 1 : 0);
    setGuessed(g);
    setLesson(null);
    if (fromHint) setHints(nh);
    if (mode === "daily") store<DailySave>(dailyKey(locale), { g });
    else if (mode !== "2p" && catId && cat) store<Save>(saveKey(locale), { mode: levelOf(mode), catId, cat, word, g, teaches, h: nh });
    const positions = letters(word)
      .map((x, i) => (guessKey(x) === g[g.length - 1] ? i : -1))
      .filter((i) => i >= 0);
    const missNow = missesOf(word, g);
    react(ch, positions, missNow, max);
    if (isSolved(word, g)) finish(g, true);
    else if (missNow >= max) finish(g, false);
  };

  const onLetter = (raw: string) => {
    // Japanese: a kana is guessed by its plain form (が is guessed with か, っ with つ)
    const ch = guessKey(normalizeKey(raw, locale));
    if (!ch || end || phase !== "play" || status !== "playing") return;
    if (mode === "2p" && two.phase !== "play") return;
    unlock();
    if (online) {
      if (!myTurn || pending || !pv || pv.g.includes(ch)) return;
      setPending(ch);
      sfx.tap();
      table.send({ t: "move", m: { letter: ch } });
      return;
    }
    apply(ch);
  };
  const onLetterRef = useRef(onLetter);
  onLetterRef.current = onLetter;

  /** Hint: turns over one letter of the word that isn't showing yet (one a round, solo modes). */
  const hintsLeft = HINTS - hints;
  const canHint = !online && mode !== "2p" && phase === "play" && status === "playing" && !end && hintsLeft > 0;
  const useHint = () => {
    if (!canHint) return;
    const hidden = [...new Set(letters(word).filter((ch) => !guessed.includes(guessKey(ch))).map(guessKey))];
    if (!hidden.length) return;
    unlock();
    sfx.flag();
    apply(pick(hidden), true);
  };

  // online: every new letter at the table flips in, and Hops says what it was and who's next
  const seen = useRef<{ key: string; p: (string | null)[] }>({ key: "", p: [] });
  useEffect(() => {
    if (!online || !pv || !view) return;
    const key = `${view.round}:${pv.g.length}`;
    const before = seen.current;
    seen.current = { key, p: pv.p };
    setPending(null);
    if (before.key === key || !pv.last || !pv.g.length || !before.key.startsWith(`${view.round}:`)) return;
    const positions = pv.p.map((x, i) => (x && !before.p[i] ? i : -1)).filter((i) => i >= 0);
    const talk = pv.phase === "guess";
    react(pv.last.l, positions, pv.m, pv.max, false);
    if (pv.phase === "end" && pv.solver === null) lostSound();
    if (!talk) return;
    const what = pv.last.auto ? t.party.auto(nameOf(pv.last.seat)) : positions.length ? t.party.hit(pv.last.l, positions.length) : t.party.miss(pv.last.l);
    const next = pv.turn === me ? t.party.yourGuess : t.party.theirGuess(nameOf(pv.turn));
    say(pv.m === pv.max - 1 ? "nervous" : positions.length ? "happy" : "think", `${what} ${next}`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, view?.round, pv?.g.length, pv?.turn]);
  // online: a new round, someone choosing the word, the guessing starting
  useEffect(() => {
    if (!online || !pv || !view || view.status !== "playing") return;
    if (pv.phase === "set") {
      clearTimers();
      setFresh([]);
      if (pv.setter === me) {
        setSecret("");
        setHint("");
        setShowSecret(false);
        setSetupErr(false);
        say("idle", t.party.youChoose);
      } else say("think", t.party.choosing(nameOf(pv.setter)));
    } else if (pv.phase === "guess" && pv.g.length === 0) {
      clearTimers();
      setFresh([]);
      sfx.flag();
      say(pv.turn === me ? "idle" : "think", pv.turn === me ? t.party.yourGuess : t.party.theirGuess(nameOf(pv.turn)));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, view?.round, pv?.phase, pv?.setter]);
  useEffect(() => setPending(null), [table.connected]);
  // left the table (or it closed): back to the online card
  const wasLive = useRef(false);
  useEffect(() => {
    if (online && wasLive.current && table.phase !== "live") beginRef.current("online");
    wasLive.current = table.phase === "live";
  }, [online, table.phase]);
  // the online card's × goes back to the menu
  useEffect(() => {
    const back = () => toMenuRef.current();
    window.addEventListener("gl-online-close", back);
    return () => window.removeEventListener("gl-online-close", back);
  }, []);

  // physical keyboard (Japanese: romaji, ka → か)
  const roma = useRef("");
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.key.length < 1) return;
      const el = e.target as HTMLElement;
      const tag = el?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      // a focused button keeps Enter and Space for itself
      if (tag === "BUTTON" && (e.key === "Enter" || e.key === " ")) return;
      if (locale === "ko") {
        // 두벌식 keys type jamo (with or without the Korean input method)
        const j = keyEventJamo(e);
        if (j) {
          e.preventDefault();
          if (j.length === 1) onLetterRef.current(j);
          return;
        }
      }
      if (locale === "ja" && /^[a-zA-Z-]$/.test(e.key)) {
        e.preventDefault();
        const r = romaji(roma.current, e.key);
        roma.current = r.buf;
        r.out.forEach((k) => onLetterRef.current(k));
        return;
      }
      roma.current = "";
      const ch = normalizeKey(e.key, locale);
      if (!ch) return;
      e.preventDefault();
      onLetterRef.current(ch);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [locale]);

  // "Teach me": the letter in the most words that still fit, with one line on why
  const teach = () => {
    if (status !== "playing" || !word || online || phase !== "play") return;
    const cw = catId ? categoryWords(locale, catId, everyday) : [];
    const sg = suggest(pat, guessed, cw, dict, order);
    if (!sg) return;
    const text = t.lesson(sg, cat);
    setLesson({ text, letter: sg.letter });
    setTeaches((n) => n + 1);
    sfx.flag();
    say("think", text);
  };

  // two players: the secret word is typed, then hidden
  const startTwo = (e: FormEvent) => {
    e.preventDefault();
    const w = typedWord(secret, locale);
    const n = w ? letters(w).length : 0;
    if (!w) {
      setSetupErr(true);
      sfx.unflag();
      return;
    }
    const hintText = cleanClue(hint);
    setWord(w);
    setCat(hintText || null);
    setCatId(null);
    setGuessed([]);
    setSecret("");
    setShowSecret(false);
    setSetupErr(false);
    setStatus("playing");
    setTwo((x) => ({ ...x, phase: "play" }));
    const guesser = two.setter === 1 ? 2 : 1;
    say("idle", `${t.two.guess(guesser)} ${hintText ? t.hop.start(hintText, n) : t.hop.startFree(n)}`);
    sfx.flag();
  };
  // online: the setter's word goes to the table (checked there too), never to the other players
  const sendWord = (e: FormEvent) => {
    e.preventDefault();
    const w = typedWord(secret, locale);
    if (!w) {
      setSetupErr(true);
      sfx.unflag();
      return;
    }
    table.send({ t: "move", m: { word: w, clue: cleanClue(hint) } });
    setSecret("");
    setShowSecret(false);
    setSetupErr(false);
    sfx.flag();
  };

  const toggleFull = () => {
    window.dispatchEvent(new Event(full ? "gl-want-exit" : "gl-want-full"));
    // phones play upright: full screen also locks the screen that way where the browser allows it (Android; iOS ignores it)
    if (!full && touch) {
      const o = screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> };
      void o?.lock?.("portrait").catch(() => {});
    }
  };

  /** The themed end card (GameShell still supplies XP, rewards, share, See the board and the sponsor line). */
  const skin = (p: EndParts) => {
    const e = p.end;
    return (
      <div className={s.endCard} data-result={e.result}>
        <h2 className={s.endTitle}>{e.title}</h2>
        {e.stars !== undefined && e.result === "won" && (
          <div className={s.endStars} aria-label={`${c.stars}: ${e.stars}`}>
            {[1, 2, 3].map((k) => (
              <svg key={k} width="22" height="22" viewBox="0 0 24 24" data-on={k <= (e.stars ?? 0) || undefined} aria-hidden="true">
                <path d="M12 2 l2.9 6.3 6.9 .7 -5.2 4.6 1.5 6.8 -6.1 -3.5 -6.1 3.5 1.5 -6.8 -5.2 -4.6 6.9 -.7 z" fill="currentColor" />
              </svg>
            ))}
          </div>
        )}
        {e.body && <p className={s.endBody}>{e.body}</p>}
        <div className={s.endStats}>
          {e.cells.slice(0, 3).map((x) => (
            <span key={x.label}>
              <small>{x.label}</small>
              <b>{x.value}</b>
            </span>
          ))}
        </div>
        {endNote && <p className={s.endNote}>{endNote}</p>}
        {p.badges}
        <div className={s.endRewards}>{p.rewards}</div>
        {p.goal && <p className={s.endNote}>{p.goal}</p>}
        <button type="button" className={s.primary} onClick={e.primary.onClick} autoFocus>
          {e.primary.label}
        </button>
        <div className={s.endRow}>
          {p.share}
          {e.secondary && (
            <button type="button" className={s.ghostBtn} onClick={e.secondary.onClick}>
              {e.secondary.label}
            </button>
          )}
        </div>
        {p.foot}
      </div>
    );
  };

  if (!everyday) return <div data-gl-wait="" style={{ minHeight: 640 }} />;

  const n = pat.length;
  const twoSetup = mode === "2p" && two.phase === "setup";
  /** Online, while the word is being chosen: the form for the setter, a note for everyone else. */
  const partySet = !!pv && pv.phase === "set";
  const setup = twoSetup || partySet;
  const playing = online ? myTurn && !pending : status === "playing" && !twoSetup;
  const partyOver = !!pv && pv.phase === "end";
  const sceneState: SceneState =
    phase === "menu"
      ? "menu"
      : online
        ? partyOver
          ? pv.solver !== null
            ? "won"
            : "lost"
          : "play"
        : status === "won"
          ? "won"
          : misses >= max
            ? "lost"
            : "play";
  const won = online ? partyOver && pv.solver !== null : status === "won";
  const showWord = online ? (partyOver && pv.solver === null ? (pv.word ?? null) : null) : status === "lost" ? word : null;
  const showLetters = showWord ? letters(showWord) : null;
  const keyMark = (ch: string) => (tried.includes(ch) ? (missed.includes(ch) ? "miss" : "hit") : undefined);
  const canTeach = !online && !twoSetup && phase === "play" && (mode !== "2p" || two.phase === "play");
  const hideBoard = online && table.phase !== "live";
  const shownCat = online ? (pv?.cat ?? null) : cat;
  const kb = keyboards[locale];
  const left = Math.max(0, max - misses);
  const levelLabel = u.levels[levelOf(mode)];
  const modeLabel =
    mode === "daily"
      ? `${c.dailyTitle(dailyNumber())} · ${levelLabel}`
      : mode === "2p"
        ? u.twoTitle
        : mode === "online"
          ? o.online
          : `${t.practice} · ${levelLabel}`;
  const onlineOk = onlineMode(table, embedded, "online", "").length > 0;
  const streakNow = mode === "daily" ? dailyStreakNow() : (profile?.streak ?? 0);

  const icon = (d: ReactNode) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {d}
    </svg>
  );

  /** The rope knots: one per miss allowed, filled as they're used. */
  const knots = (
    <div className={s.knots} role="img" aria-label={t.board(left)}>
      <span className={s.knotsLabel} aria-hidden="true">
        {t.misses}
      </span>
      <span className={s.knotRow} aria-hidden="true">
        {Array.from({ length: max }, (_, i) => (
          <span key={i} className={s.knot} data-on={i < misses || undefined} />
        ))}
      </span>
    </div>
  );

  const bar = (
    <header className={s.bar} data-gl-bar>
      <div className={s.brand}>
        <span className={s.title}>{TITLE[locale]}</span>
        {phase === "play" && (
          <button type="button" className={s.modePill} onClick={peek.open} aria-label={`${u.menu}: ${modeLabel}`}>
            <span>{modeLabel}</span>
            {icon(<path d="M6 9l6 6 6-6" />)}
          </button>
        )}
      </div>
      {phase === "play" && !setup && n > 0 && <div className={s.barMid}>{knots}</div>}
      <div className={s.tools}>
        <AudioMenu locale={locale} className={s.tool} noMusic />
        <HopChip className={s.hop} quiet />
        <DndEye locale={locale} className={s.tool} />
        <button type="button" className={s.tool} onClick={toggleFull} aria-label={full ? u.exitFull : u.full} title={full ? u.exitFull : u.full}>
          {full ? icon(<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />) : icon(<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />)}
        </button>
      </div>
    </header>
  );

  /** The secret word form: 2 players on this device, or the setter at an online table. */
  const wordForm = (
    <form className={s.setup} onSubmit={online ? sendWord : startTwo}>
      <h2>{online ? t.party.setTitle : t.two.setupTitle(two.setter, two.setter === 1 ? 2 : 1)}</h2>
      {online && <p className={s.setupBody}>{t.party.setBody}</p>}
      <label className={s.field}>
        {t.two.secret}
        <span className={s.inputRow}>
          <input
            className={s.input}
            type={showSecret ? "text" : "password"}
            value={secret}
            onChange={(e) => {
              setSecret(e.target.value.slice(0, 20));
              setSetupErr(false);
            }}
            autoComplete="off"
            autoCapitalize="characters"
            autoCorrect="off"
            spellCheck={false}
            maxLength={20}
            lang={locale}
          />
          <button type="button" className={s.eye} onClick={() => setShowSecret((x) => !x)} aria-label={showSecret ? t.two.hide : t.two.show} aria-pressed={showSecret}>
            {icon(
              <>
                <path d="M2 12 C5 6.5 8.5 5 12 5 C15.5 5 19 6.5 22 12 C19 17.5 15.5 19 12 19 C8.5 19 5 17.5 2 12 Z" />
                <circle cx="12" cy="12" r="3" />
                {showSecret && <path d="M4 4 L20 20" />}
              </>,
            )}
          </button>
        </span>
      </label>
      <label className={s.field}>
        {t.two.catHint}
        <input className={s.input} type="text" value={hint} onChange={(e) => setHint(e.target.value.slice(0, TYPED.clue))} maxLength={TYPED.clue} autoComplete="off" />
      </label>
      {setupErr && (
        <p className={s.err} role="alert">
          {t.two.bad}
        </p>
      )}
      <button type="submit" className={s.primary}>
        {online ? t.party.useWord : t.two.start}
      </button>
      {online && (
        <div className={s.setupMore}>
          <button type="button" className={s.ghostBtn} onClick={() => table.send({ t: "move", m: { random: true } })}>
            {t.party.pickForMe}
          </button>
          {setters.length > 0 && (
            <button type="button" className={s.ghostBtn} onClick={() => table.send({ t: "move", m: { pass: true } })}>
              {t.party.passOn}
            </button>
          )}
        </div>
      )}
      {online && <p className={s.setupRules}>{t.party.rules}</p>}
    </form>
  );

  /** Online, someone else is choosing the word; the host may hand the job to another person. */
  const waitCard = pv && (
    <div className={s.setup} role="status">
      <h2>{t.party.choosing(nameOf(pv.setter))}</h2>
      <p className={s.setupBody}>{t.party.waitBody}</p>
      {isHost && setters.length > 0 && (
        <div className={s.handTo}>
          <span>{t.party.handTo}</span>
          <div className={s.setupMore}>
            {setters.map((i) => (
              <button key={i} type="button" className={s.ghostBtn} onClick={() => table.send({ t: "act", d: { setter: i } })}>
                {i === me ? o.you : nameOf(i)}
              </button>
            ))}
          </div>
        </div>
      )}
      <p className={s.setupRules}>{t.party.rules}</p>
    </div>
  );

  const keyboard =
    locale === "ja" ? (
      <div className={s.kana} role="group" aria-label={t.keyboard} data-wait={(online && !playing) || undefined}>
        <KanaPad
          keyClass={s.key}
          freshClass={s.keyTeach}
          fresh={lesson ? new Set([lesson.letter]) : undefined}
          marks={Object.fromEntries(HIRAGANA_KEYS.map((ch) => [ch, keyMark(ch)]))}
          used={(ch) => !!keyMark(ch) || !playing}
          onKey={onLetter}
        />
      </div>
    ) : (
      <div className={s.kb} role="group" aria-label={t.keyboard} data-wait={(online && !playing) || undefined}>
        {kb.map((row, r) => (
          <div key={r} className={s.kbRow} style={{ "--n": Math.max(10, Array.from(row).length) } as CSSProperties}>
            {Array.from(row).map((ch) => {
              const mk = keyMark(ch);
              return (
                <button
                  key={ch}
                  type="button"
                  className={`${s.key} ${lesson?.letter === ch ? s.keyTeach : ""}`}
                  data-mark={mk}
                  data-pending={pending === ch || undefined}
                  disabled={!!mk || !playing}
                  onPointerDown={(e) => e.preventDefault()}
                  onClick={() => onLetter(ch)}
                  aria-label={mk ? `${ch}, ${mk === "hit" ? t.keyHit : t.keyMiss}` : ch}
                >
                  {ch}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    );

  const tiles = n > 0 && (
    <div className={`${s.word} ${won ? s.won : ""}`} style={{ "--n": n } as CSSProperties} role="group" aria-label={t.word}>
      {pat.map((ch, i) => {
        const miss = !ch && showLetters ? showLetters[i] : null;
        return (
          <span
            key={`${i}-${ch ?? miss ?? ""}`}
            ref={(el) => {
              slots.current[i] = el;
            }}
            className={s.slot}
            data-on={ch ? true : undefined}
            data-missing={miss ? true : undefined}
            style={{
              animationDelay: won && ch ? `${i * 70}ms` : miss ? `${900 + i * 60}ms` : fresh.includes(i) ? `${fresh.indexOf(i) * 70}ms` : undefined,
            }}
            aria-label={ch ?? miss ?? t.hidden}
          >
            {ch ?? miss ?? ""}
          </span>
        );
      })}
    </div>
  );

  /** The playing panel: category, the word, letters not in it, the hint and the keyboard. */
  const panel = (
    <div className={s.panel} aria-hidden={hideBoard || undefined}>
      {(twoSetup || iSet) && wordForm}
      {partySet && !iSet && waitCard}
      {!setup && (
        <>
          <div className={s.catRow}>
            <div className={s.catBox}>
              <small>{t.category}</small>
              <b>{shownCat ?? (mode === "2p" || online ? t.freeWord : "")}</b>
            </div>
            {!online && mode !== "2p" && <span className={s.run}>{u.runLine(run, streakNow)}</span>}
          </div>
          {tiles}
          <div className={s.missRow}>
            <span className={s.notIn}>
              {u.notIn}:
              <b>{missed.length ? missed.join(" ") : "–"}</b>
            </span>
            {!online && mode !== "2p" && (
              <button type="button" className={s.hintBtn} onClick={useHint} disabled={!canHint} aria-label={hintsLeft > 0 ? u.hint(hintsLeft) : u.hintNone}>
                {icon(
                  <>
                    <path d="M9 18h6M10 21h4" />
                    <path d="M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z" />
                  </>,
                )}
                <span>{hintsLeft > 0 ? u.hint(hintsLeft) : u.hintNone}</span>
              </button>
            )}
            {online && pv?.phase === "guess" && pv.word && (
              <span className={s.yourWord}>
                {t.party.yourWord}: <b>{locale === "ko" ? fromJamo(pv.word) : pv.word}</b>
              </span>
            )}
          </div>
          <div className={s.keys}>{keyboard}</div>
        </>
      )}
      {online && <OnlineBar table={table} locale={locale} />}
    </div>
  );

  const card = (icn: ReactNode, title: string, sub: string, onClick: () => void, badge?: string, done?: boolean) => (
    <button type="button" className={s.modeCard} onClick={onClick} data-done={done || undefined}>
      <span className={s.modeIcon}>{icn}</span>
      <span className={s.modeText}>
        <b>{title}</b>
        <small>{sub}</small>
      </span>
      {badge && <span className={s.newBadge}>{badge}</span>}
    </button>
  );

  const play = () => begin(prefs.lv, true);

  /** The menu (approved mockup screen 1): how hard, words from, Play, then the Daily, 2 players and online. */
  const menu = (
    <div className={s.panel}>
      <div className={s.menu}>
        <div className={s.group} role="radiogroup" aria-label={u.howHard}>
          <span className={s.label}>{u.howHard}</span>
          <div className={s.seg}>
            {(["easy", "medium", "hard"] as const).map((lv) => (
              <button key={lv} type="button" role="radio" aria-checked={prefs.lv === lv} className={s.segBtn} onClick={() => choose({ lv })}>
                <b>{u.levels[lv]}</b>
                <small>{u.missesN(MISSES[lv])}</small>
              </button>
            ))}
          </div>
        </div>
        <div className={s.group} role="radiogroup" aria-label={u.wordsFrom}>
          <span className={s.label}>{u.wordsFrom}</span>
          <div className={s.chips}>
            {[{ id: "", name: u.mixed }, ...chips].map((x) => (
              <button key={x.id || "mixed"} type="button" role="radio" aria-checked={prefs.cat === x.id} className={s.chip} onClick={() => choose({ cat: x.id })}>
                {x.name}
              </button>
            ))}
          </div>
        </div>
        <button type="button" className={`${s.primary} ${s.playBtn}`} onClick={play}>
          {u.play}
        </button>
        <div className={s.modeCards}>
          {card(
            icon(
              <>
                <rect x="4" y="5" width="16" height="15" rx="2" />
                <path d="M4 10h16M9 3v4M15 3v4" />
              </>,
            ),
            u.dailyCard(dailyNumber()),
            dailyDone ? untilTomorrow() : u.dailySub,
            () => begin("daily"),
            dailyDone ? undefined : u.newBadge,
            dailyDone,
          )}
          {card(
            icon(
              <>
                <circle cx="9" cy="8" r="3" />
                <path d="M3 20c0-3 3-5 6-5s6 2 6 5" />
                <circle cx="17" cy="9" r="2.5" />
                <path d="M16 15c3 0 5 2 5 5" />
              </>,
            ),
            u.twoTitle,
            u.twoSub,
            () => begin("2p", true),
          )}
          {onlineOk &&
            card(
              icon(
                <>
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
                </>,
              ),
              u.onlineTitle,
              u.onlineSub,
              () => {
                table.setProblem(null);
                begin("online");
              },
            )}
        </div>
      </div>
    </div>
  );

  return (
    <GameShell
      locale={locale}
      scene="hangman"
      modes={[{ id: mode, label: modeLabel }]}
      mode={mode}
      onMode={() => {}}
      hideModes
      stats={null}
      edge
      noCoach
      noAudio
      noMusic
      hopInside
      look={s.look}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={end}
      endSkin={skin}
      help={t.help}
      lesson={lesson?.text ?? null}
      teach={canTeach ? { onClick: teach, disabled: !playing } : null}
      overlay={
        online && phase === "play" && !end && table.phase !== "live" ? (
          <div className={s.onlineWrap}>
            <OnlineOverlay table={table} locale={locale} game="hangman" intro={t.party.intro} look={cz.online} />
          </div>
        ) : undefined
      }
    >
      <div ref={rootRef} className={s.root} data-phase={phase} data-gl-whole={full || undefined} style={full && fullH ? { height: fullH } : undefined}>
        {bar}
        <div className={s.body}>
          <div className={s.sceneBox}>
            <Gallows misses={misses} max={max} state={sceneState} label={t.board(left)} />
            {phase === "play" && !setup && n > 0 && <div className={s.sceneKnots}>{knots}</div>}
            {phase === "play" && (
              <button type="button" className={`${s.modePill} ${s.scenePill}`} onClick={peek.open} aria-label={`${u.menu}: ${modeLabel}`}>
                <span>{modeLabel}</span>
                {icon(<path d="M6 9l6 6 6-6" />)}
              </button>
            )}
            {phase === "menu" ? (
              <div className={s.hero}>
                <h2 className={s.heroTitle}>{TITLE[locale]}</h2>
                <p className={s.heroTag}>{u.tagline}</p>
              </div>
            ) : (
              !setup &&
              n > 0 &&
              sceneState === "play" &&
              !online && (
                <p className={s.caption} aria-live="polite">
                  {u.caption(misses, left)}
                </p>
              )
            )}
          </div>
          {phase === "menu" ? (
            menu
          ) : peek.on ? (
            <MenuLayer locale={locale} onClose={peek.close} onLeave={toMenu}>
              {menu}
            </MenuLayer>
          ) : (
            panel
          )}
        </div>
        {sideways && !turnHeld && (
          <div className={s.turn} role="dialog" aria-label={u.turnTitle}>
            <svg viewBox="0 0 64 64" width="72" height="72" aria-hidden="true" className={s.turnIcon}>
              <rect x="20" y="8" width="24" height="44" rx="5" fill="none" stroke="currentColor" strokeWidth="3" />
              <circle cx="32" cy="46" r="2" fill="currentColor" />
              <path d="M8 34a24 24 0 0 1 10-20 M8 34l-3-6 M8 34l6-2" fill="none" stroke="var(--hm-amber)" strokeWidth="3" strokeLinecap="round" />
            </svg>
            <b>{u.turnTitle}</b>
            <span>{u.turnSub}</span>
            <TurnExit locale={locale} />
          </div>
        )}
      </div>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}
