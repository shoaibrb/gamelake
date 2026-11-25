"use client";

import { a11yStrings } from "@/games/shared/a11yStrings";
import { fromJamo, keyEventJamo } from "../shared/hangul";
import { HintIcon } from "../shared/HintIcon";
import { UndoIcon } from "../shared/UndoIcon";
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import { gameName } from "@/lib/gameNames";
import { useTableSize } from "../cards/useTableSize";
import { dailyNumber, todayKey } from "../minesweeper/engine";
import { ClockIcon, GameShell, Stat, type EndCard } from "../shared/GameShell";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, unlock } from "../shared/sfx";
import { wlSfx } from "./audio";
import { isDailyDone, takeDailyLink } from "../shared/dailies";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay, RaceCountdown, RaceStrip, useRaceClock } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import sh from "../shared/shell.module.css";
import { keyboards, normalizeKey } from "../wordguess/engine";
import KanaPad, { type KanaMod } from "../shared/KanaPad";
import { flushRomaji, romaji } from "../shared/kana";
import {
  DAILY_LEVEL,
  Dict,
  LEN_OF,
  changed,
  checkStep,
  dailyIndex,
  distances,
  letters,
  nextStep,
  randomPuzzle,
  starsFor,
  type Level,
  type Puzzle,
  type StepError,
  type WordData,
} from "./engine";
import { wlStrings } from "./strings";
import s from "./wordladder.module.css";

type Mode = Level | "daily" | "race";
type Status = "playing" | "won";

/** A practice ladder in progress (one per language). */
type Save = { mode: Level; puzzle: Puzzle; ladder: string[]; reveals: number; elapsed: number };
/** Today's ladder, per language. */
type DailySave = { ladder: string[]; reveals: number; elapsed: number; done?: boolean; xp?: number; score?: number };

/** Word lists are split per language and length and loaded only when needed. */
type Loader = () => Promise<{ default: unknown }>;
const LOADERS: Record<`${Locale}${3 | 4 | 5}`, Loader> = {
  en3: () => import("./words/en3.json"),
  en4: () => import("./words/en4.json"),
  en5: () => import("./words/en5.json"),
  es3: () => import("./words/es3.json"),
  es4: () => import("./words/es4.json"),
  es5: () => import("./words/es5.json"),
  pt3: () => import("./words/pt3.json"),
  pt4: () => import("./words/pt4.json"),
  pt5: () => import("./words/pt5.json"),
  tr3: () => import("./words/tr3.json"),
  tr4: () => import("./words/tr4.json"),
  tr5: () => import("./words/tr5.json"),
  fr3: () => import("./words/fr3.json"),
  fr4: () => import("./words/fr4.json"),
  fr5: () => import("./words/fr5.json"),
  de3: () => import("./words/de3.json"),
  de4: () => import("./words/de4.json"),
  de5: () => import("./words/de5.json"),
  pl3: () => import("./words/pl3.json"),
  pl4: () => import("./words/pl4.json"),
  pl5: () => import("./words/pl5.json"),
  it3: () => import("./words/it3.json"),
  it4: () => import("./words/it4.json"),
  it5: () => import("./words/it5.json"),
  nl3: () => import("./words/nl3.json"),
  nl4: () => import("./words/nl4.json"),
  nl5: () => import("./words/nl5.json"),
  sv3: () => import("./words/sv3.json"),
  sv4: () => import("./words/sv4.json"),
  sv5: () => import("./words/sv5.json"),
  ja3: () => import("./words/ja3.json"),
  ja4: () => import("./words/ja4.json"),
  ja5: () => import("./words/ja5.json"),
  // Korean: jamo ladders of 4, 5, 6 jamo for Easy, Medium, Hard (named by level like the others)
  ko3: () => import("./words/ko3.json"),
  ko4: () => import("./words/ko4.json"),
  ko5: () => import("./words/ko5.json"),
};
const dicts = new Map<string, Promise<Dict>>();
function getDict(locale: Locale, level: Level): Promise<Dict> {
  const k = `${locale}${LEN_OF[level]}` as `${Locale}${3 | 4 | 5}`;
  let p = dicts.get(k);
  if (!p) {
    p = LOADERS[k]().then((m) => new Dict(locale, m.default as WordData));
    p.catch(() => dicts.delete(k));
    dicts.set(k, p);
  }
  return p;
}

const MULT: Record<Level, number> = { easy: 1, medium: 2, hard: 3 };
const levelOf = (m: Mode): Level => (m === "daily" || m === "race" ? DAILY_LEVEL : m);
const saveKey = (l: Locale) => `gl-wl-save-${l}`;
const dailyKey = (l: Locale) => `gl-wl-daily-${l}-${todayKey()}`;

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
const pick = <T,>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)];
const fmt = (sec: number) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;

/** Keep only the part of a saved ladder that is still a chain of real one-letter steps. */
function validChain(dict: Dict, start: string, ladder: string[]): string[] {
  const out: string[] = [];
  let prev = start;
  for (const w of ladder) {
    if (checkStep(prev, w, dict)) break;
    out.push(w);
    prev = w;
  }
  return out;
}

export function WordLadder({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const t = wlStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();

  const [mode, setMode] = useState<Mode>("medium");
  const level = levelOf(mode);
  const race = mode === "race";
  const [dict, setDict] = useState<Dict | null>(null);
  const [puzzle, setPuzzle] = useState<Puzzle | null>(null);
  const puzzleRef = useRef<Puzzle | null>(null);
  puzzleRef.current = puzzle;
  const [ladder, setLadder] = useState<string[]>([]);
  /** The letter picked for changing in the next word. */
  const [sel, setSel] = useState<number | null>(null);
  /** A whole word being typed (when no letter is picked). */
  const [typed, setTyped] = useState<string[] | null>(null);
  /** A refused word, shown shaking in the next rung for a moment. */
  const [bad, setBad] = useState<{ word: string; n: number } | null>(null);
  const [toast, setToast] = useState<{ text: string; n: number } | null>(null);
  const [reveals, setReveals] = useState(0);
  const [status, setStatus] = useState<Status>("playing");
  const [elapsed, setElapsed] = useState(0);
  /** "Teach me": the letter to change and its new letter (the key glows). */
  const [lesson, setLesson] = useState<{ text: string; pos: number; ch: string; from: string } | null>(null);
  /** Newest rung, for its little pop. */
  const [fresh, setFresh] = useState(-1);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState("");
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [dailyDone, setDailyDone] = useState(false);
  const [sending, setSending] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const climb = useRef<HTMLDivElement>(null);
  const nextRung = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const size = useTableSize(wrap, !!puzzle);
  const token = useRef(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const raceRound = useRef(0);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onReply = useRef<(d: unknown) => void>(() => {});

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
  const flash = useCallback((text: string, ms = 1700) => {
    setToast({ text, n: Date.now() });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), ms);
  }, []);

  const table = useTable({
    game: "wordladder",
    locale,
    onNoOpponent: () => {
      void beginRef.current("medium", true);
      say("happy", o.hopSits);
    },
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (!mine) wlSfx.pop(4);
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
    onReply: (d) => onReply.current(d),
  });

  const endCard = useCallback(
    (m: Mode, p: Puzzle, steps: number, rev: number, secs: number, score: number, r: { xp: number; hats: Profile["hats"]; leveled: boolean; newBest?: boolean }): EndCard => ({
      result: "won",
      title: steps < p.par ? t.wonUnder : steps === p.par ? t.wonPar : t.wonOver,
      body: t.wonBody(steps, p.par),
      stars: starsFor(steps, p.par, rev),
      cells: [
        { label: t.steps, value: `${steps}` },
        { label: t.par, value: `${p.par}` },
        { label: c.score, value: score.toLocaleString(locale) },
      ],
      xp: r.xp,
      hats: r.hats,
      leveled: r.leveled,
      newBest: r.newBest,
      primary:
        m === "daily"
          ? { label: t.practice, onClick: () => void beginRef.current("medium", true) }
          : { label: c.playAgain, onClick: () => void beginRef.current(m, true) },
    }),
    [t, c, locale],
  );

  const resetBoard = () => {
    clearTimers();
    setSel(null);
    setTyped(null);
    setBad(null);
    setToast(null);
    setLesson(null);
    setFresh(-1);
    setSending(false);
  };

  const begin = useCallback(
    async (m: Mode, freshGame = false) => {
      const my = ++token.current;
      resetBoard();
      setEnd(null);
      if (m === "race") {
        setMode(m);
        // the last ladder stays under the "play someone" card until the table deals the race
        setStatus("won");
        raceRound.current = 0;
        say("idle", t.raceIntro);
        const d = await getDict(locale, DAILY_LEVEL);
        if (my === token.current) setDict(d);
        return;
      }
      const lv = levelOf(m);
      const d = await getDict(locale, lv);
      if (my !== token.current) return;
      // the mode switches together with its ladder, so nothing is saved under the wrong mode meanwhile
      setMode(m);
      setDict(d);
      if (m === "daily") {
        const p = d.puzzle(dailyIndex(d.data.puzzles.length, locale, todayKey()));
        const sv = store<DailySave>(dailyKey(locale));
        const lad = validChain(d, p.start, sv?.ladder ?? []);
        setPuzzle(p);
        setLadder(lad);
        setReveals(sv?.reveals ?? 0);
        setElapsed(sv?.elapsed ?? 0);
        if (sv?.done && lad[lad.length - 1] === p.target) {
          setStatus("won");
          say("win", t.dailyDone);
          setEnd(endCard("daily", p, lad.length, sv.reveals, sv.elapsed, sv.score ?? 0, { xp: sv.xp ?? 0, hats: [], leveled: false }));
        } else {
          setStatus("playing");
          say("idle", `${c.dailyTitle(dailyNumber())}: ${t.start(p.start, p.target)}`);
        }
        return;
      }
      const sv = store<Save>(saveKey(locale));
      if (!freshGame && sv && sv.mode === m && d.has(sv.puzzle.start) && d.has(sv.puzzle.target)) {
        const lad = validChain(d, sv.puzzle.start, sv.ladder);
        if (lad[lad.length - 1] !== sv.puzzle.target) {
          setPuzzle(sv.puzzle);
          setLadder(lad);
          setReveals(sv.reveals);
          setElapsed(sv.elapsed);
          setStatus("playing");
          say("idle", t.start(sv.puzzle.start, sv.puzzle.target));
          return;
        }
      }
      const p = randomPuzzle(d, Math.random, puzzleRef.current);
      store<Save>(saveKey(locale), { mode: lv, puzzle: p, ladder: [], reveals: 0, elapsed: 0 });
      say("idle", t.start(p.start, p.target));
      setPuzzle(p);
      setLadder([]);
      setReveals(0);
      setElapsed(0);
      setStatus("playing");
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [locale, t, c, say, endCard],
  );
  const beginRef = useRef(begin);
  beginRef.current = begin;

  // first visit: the Daily hub link, an invite link, the game in progress, or a fresh Medium ladder
  useEffect(() => {
    const p = loadProfile();
    setProfile(p);
    const done = isDailyDone(p, "wordladder") || !!store<DailySave>(dailyKey(locale))?.done;
    setDailyDone(done);
    const deep = takeDailyLink();
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      void begin("race");
      void table.join(code.toUpperCase());
      return;
    }
    // today's ladder first; once it's done, the practice ladder in progress
    const sv = store<Save>(saveKey(locale));
    if (deep || !done) void begin("daily");
    else void begin(sv ? sv.mode : "medium");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale]);

  // the clock (practice and the daily)
  useEffect(() => {
    if (status !== "playing" || !puzzle || race) return;
    const id = setInterval(() => !document.hidden && setElapsed((e) => e + 1), 1000);
    return () => clearInterval(id);
  }, [status, puzzle, race]);

  // keep the game in progress
  useEffect(() => {
    if (status !== "playing" || !puzzle || race) return;
    if (mode === "daily") store<DailySave>(dailyKey(locale), { ladder, reveals, elapsed });
    else store<Save>(saveKey(locale), { mode: level, puzzle, ladder, reveals, elapsed });
  }, [status, puzzle, race, mode, level, locale, ladder, reveals, elapsed]);

  /** Steps to the target from every word (for Hops' comments, Teach me and the revealed step). */
  const dist = useMemo(() => (dict && puzzle && dict.has(puzzle.target) ? distances(dict, puzzle.target) : null), [dict, puzzle]);

  // ---- race: the table deals the ladder and checks every step ----
  const round = useOnlineRound({
    table,
    locale,
    game: "wordladder",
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
  const racePub = clock.race?.pub as Puzzle | undefined;
  const raceMine = view?.race?.mine as string[] | undefined;
  useEffect(() => {
    if (!race || !racePub || !view || view.round === raceRound.current) return;
    raceRound.current = view.round;
    resetBoard();
    setPuzzle({ start: racePub.start, target: racePub.target, par: racePub.par });
    setLadder(raceMine ?? []);
    setReveals(0);
    setElapsed(0);
    setStatus(view.status === "playing" ? "playing" : "won");
    say("think", o.getReady);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, view?.round, racePub]);
  // back after a dropped connection: the table's ladder is the truth
  useEffect(() => {
    if (!race || !raceMine || sending) return;
    if (raceMine.join() !== ladder.join()) setLadder(raceMine);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, raceMine, sending]);
  useEffect(() => setSending(false), [table.connected]);
  useEffect(() => {
    if (race && clock.running) setElapsed(clock.elapsed);
  }, [race, clock.running, clock.elapsed]);
  useEffect(() => {
    if (race && view?.status === "over") setStatus("won");
  }, [race, view?.status]);
  // left the table (or it closed): a blank board for the next opponent
  useEffect(() => {
    if (race && table.phase !== "live" && raceRound.current !== 0) void beginRef.current("race");
  }, [race, table.phase]);
  const wasCounting = useRef(false);
  useEffect(() => {
    if (wasCounting.current && !counting && race && view?.status === "playing" && puzzle) {
      say("happy", `${o.go} ${t.start(puzzle.start, puzzle.target)}`);
      wlSfx.flag();
    }
    wasCounting.current = counting;
  }, [counting, race, view?.status, say, o.go, t, puzzle]);

  const L = dict?.len ?? LEN_OF[level];
  const cur = puzzle ? (ladder[ladder.length - 1] ?? puzzle.start) : "";
  const raceLive = round.live && !counting;
  const playing = !!puzzle && !!dict && status === "playing" && !end && (!race || raceLive);

  const finish = (lad: string[], rev: number) => {
    if (!puzzle) return;
    setStatus("won");
    const steps = lad.length;
    const secs = Math.max(1, elapsed);
    const base = { easy: 200, medium: 350, hard: 500 }[level];
    const score = Math.max(
      50,
      Math.round((base + Math.max(0, puzzle.par * 2 - steps) * 50 * MULT[level] + Math.max(0, 180 - secs) * MULT[level]) * (1 - 0.25 * Math.min(rev, 3))),
    );
    const key = `gl-wl-best-${mode === "daily" ? `daily-${todayKey()}` : `${locale}-${level}`}`;
    const prev = store<number>(key);
    const newBest = mode !== "daily" && (prev === null || score > prev);
    if (newBest) store(key, score);
    const p = profile ?? loadProfile();
    const r = recordGame(p, {
      won: true,
      score,
      difficulty: `wordladder-${level}`,
      daily: mode === "daily" ? todayKey() : null,
      secs,
    });
    setProfile({ ...p });
    if (mode === "daily") {
      store<DailySave>(dailyKey(locale), { ladder: lad, reveals: rev, elapsed: secs, done: true, xp: r.xpGained, score });
      setDailyDone(true);
    } else store(saveKey(locale), null);
    say("win", steps <= puzzle.par ? t.wonPar : t.wonOver);
    later(() => {
      wlSfx.win();
      haptic([20, 40, 20, 40, 60]);
      particles.current?.fireworks();
    }, 300);
    later(
      () => setEnd(endCard(mode, puzzle, steps, rev, secs, score, { xp: r.xpGained, hats: r.newHats, leveled: r.leveledUp, newBest })),
      1400,
    );
  };

  /** A splash on the rung that was just added. */
  const splashNext = () => {
    const a = nextRung.current?.getBoundingClientRect();
    const b = stage.current?.getBoundingClientRect();
    if (!a || !b) return;
    particles.current?.ripple(a.left - b.left + a.width / 2, a.top - b.top + a.height / 2, 70 + L * 12, "#C8F53B");
  };

  /** A real step: add it to the ladder and let Hops say how it went. */
  const commit = (word: string, opts: { revealed?: boolean } = {}) => {
    if (!puzzle) return;
    const prev = cur;
    const lad = [...ladder, word];
    setLadder(lad);
    setSel(null);
    setTyped(null);
    setBad(null);
    setLesson(null);
    setFresh(lad.length - 1);
    climb.current?.scrollTo({ top: 0, behavior: "smooth" });
    wlSfx.pop(Math.min(lad.length, 8));
    haptic(8);
    splashNext();
    const rev = reveals + (opts.revealed ? 1 : 0);
    if (opts.revealed) setReveals(rev);
    if (word === puzzle.target) {
      if (race) {
        particles.current?.fireworks();
        return;
      }
      finish(lad, rev);
      return;
    }
    if (opts.revealed) {
      say("happy", t.revealed(word));
      return;
    }
    const before = dist?.all.get(prev);
    const after = dist?.all.get(word);
    if (after === 1) say("happy", t.oneLeft(puzzle.target));
    else if (before === undefined || after === undefined || after < before) say("happy", pick(t.closer));
    else if (after === before) say("think", pick(t.sideways));
    else say("nervous", t.further(puzzle.target));
  };

  const refuse = (word: string, why: StepError) => {
    setBad({ word, n: Date.now() });
    const msg = why === "word" ? t.notWord(word) : why === "many" ? t.many : why === "same" ? t.same : t.short;
    flash(msg);
    say("think", msg);
    wlSfx.unflag();
    haptic([12, 40, 12]);
    later(() => setBad(null), 650);
  };

  /** Try `word` as the next step. */
  const attempt = (word: string) => {
    if (!dict || !playing) return false;
    const why = checkStep(cur, word, dict);
    if (why) {
      refuse(word, why);
      return false;
    }
    if (race) {
      if (sending) return false;
      setSending(true);
      table.send({ t: "race", d: { word } });
      return true;
    }
    commit(word);
    return true;
  };

  onReply.current = (d) => {
    const r = d as { ok?: string; undo?: boolean; bad?: StepError; word?: string };
    setSending(false);
    if (!race) return;
    if (r.ok) commit(r.ok);
    else if (r.undo) {
      setLadder((l) => l.slice(0, -1));
      say("idle", t.undone);
    } else if (r.bad) refuse(r.word ?? "", r.bad);
  };

  const type = (ch: string) => {
    if (!playing) return;
    unlock();
    if (sel !== null) {
      // the picked letter takes the new letter, and that's the step
      const a = letters(cur);
      if (a[sel] === ch) return;
      a[sel] = ch;
      wlSfx.tap();
      attempt(a.join(""));
      return;
    }
    const next = [...(typed ?? []), ch].slice(0, L);
    setTyped(next);
    setLesson(null);
    wlSfx.tap();
    haptic(4);
    if (next.length === L && attempt(next.join(""))) return;
    if (next.length === L) later(() => setTyped(null), 650);
  };

  /** Japanese ゛ ゜ 小: on the picked slot that is the step (か → が); otherwise it changes the last kana typed. */
  const mod = (fn: KanaMod) => {
    if (!playing) return;
    if (sel !== null) {
      const a = letters(cur);
      const v = fn(a[sel]);
      if (v === a[sel]) return;
      a[sel] = v;
      wlSfx.tap();
      attempt(a.join(""));
      return;
    }
    if (!typed?.length) return;
    const next = [...typed.slice(0, -1), fn(typed[typed.length - 1])];
    setTyped(next);
    wlSfx.tap();
    if (next.length === L) attempt(next.join(""));
  };

  const del = () => {
    if (!playing) return;
    if (typed?.length) setTyped(typed.length > 1 ? typed.slice(0, -1) : null);
    else if (sel !== null) setSel(null);
  };

  const enter = () => {
    if (!playing) return;
    if (typed) {
      if (typed.length < L) refuse(typed.join(""), "short");
      else attempt(typed.join(""));
    }
  };

  const pickLetter = (i: number) => {
    if (!playing) return;
    unlock();
    setTyped(null);
    setSel((x) => (x === i ? null : i));
    wlSfx.tap();
    haptic(4);
  };

  const undo = () => {
    if (!playing || !ladder.length) return;
    unlock();
    if (race) {
      if (sending) return;
      setSending(true);
      table.send({ t: "race", d: { undo: true } });
      return;
    }
    setLadder(ladder.slice(0, -1));
    setSel(null);
    setTyped(null);
    setLesson(null);
    setFresh(-1);
    wlSfx.unflag();
    say("idle", t.undone);
  };

  /** Hint: Hops plays the next step of a shortest route for you (costs a star). */
  const reveal = () => {
    if (!playing || race || !dict || !dist) return;
    unlock();
    const w = nextStep(dict, dist, cur);
    if (w) commit(w, { revealed: true });
  };

  // "Teach me": Hops names the next word of a shortest route and picks the letter to change
  const teach = () => {
    if (!playing || race || !dict || !dist || !puzzle) return;
    unlock();
    const w = nextStep(dict, dist, cur);
    if (!w) return;
    const pos = changed(cur, w)[0];
    const a = letters(cur);
    const b = letters(w);
    const text = t.teach(cur, w, a[pos], b[pos], dist.all.get(cur) ?? 1, puzzle.target);
    setTyped(null);
    setSel(pos);
    setLesson({ text, pos, ch: b[pos], from: cur });
    say("think", text);
    wlSfx.flag();
  };

  // physical keyboard (Japanese: romaji, ka → か)
  const roma = useRef("");
  const keyRef = useRef<(e: KeyboardEvent) => void>(() => {});
  keyRef.current = (e: KeyboardEvent) => {
    if (e.metaKey || e.ctrlKey || e.altKey || end) return;
    const tag = (e.target as HTMLElement)?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    if (locale === "ko") {
      // 두벌식 keys type jamo (with or without the Korean input method)
      const j = keyEventJamo(e);
      if (j) {
        e.preventDefault();
        Array.from(j).forEach(type);
        return;
      }
    }
    if (locale === "ja" && /^[a-zA-Z-]$/.test(e.key)) {
      e.preventDefault();
      const r = romaji(roma.current, e.key);
      roma.current = r.buf;
      r.out.forEach(type);
      return;
    }
    if (locale === "ja" && e.key === "Enter") flushRomaji(roma.current).forEach(type);
    roma.current = "";
    if (e.key === "Enter") {
      e.preventDefault();
      enter();
    } else if (e.key === "Backspace") {
      e.preventDefault();
      del();
    } else if (e.key === "Escape") {
      setSel(null);
      setTyped(null);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      if (!playing) return;
      e.preventDefault();
      setTyped(null);
      setSel((x) => {
        const d = e.key === "ArrowLeft" ? -1 : 1;
        return x === null ? (d < 0 ? L - 1 : 0) : (x + d + L) % L;
      });
    } else if (e.key.length >= 1) {
      const ch = normalizeKey(e.key, locale);
      if (ch) {
        e.preventDefault();
        type(ch);
      }
    }
  };
  useEffect(() => {
    const on = (e: KeyboardEvent) => keyRef.current(e);
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, []);

  if (!puzzle && !race) return <div data-gl-wait="" style={{ minHeight: 640 }} />;

  // ---- sizes: tiles fit the width; the climb shows as many rungs as the screen allows ----
  const W = Math.max(280, size.w);
  const phone = W < 520;
  const gap = phone ? 5 : 7;
  const tile = Math.floor(Math.max(34, Math.min((W - (phone ? 96 : 140) - gap * (L - 1)) / L, phone ? 50 : 58)));
  const rowH = tile + (phone ? 10 : 12);
  const climbMax = Math.round(Math.max(rowH * 2.6, Math.min(rowH * 8.5, size.avail - (phone ? 600 : 300) - (race ? 90 : 0) - (locale === "ja" ? 120 : 0))));

  const target = puzzle?.target ?? "";
  const tgt = letters(target);
  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "daily", label: c.daily, daily: true, done: dailyDone },
    ...onlineMode(table, embedded, "race", o.race),
  ];
  const hideBoard = race && (counting || table.phase !== "live");
  // how far up the ladder: steps left from here against steps from the start
  const fromStart = puzzle ? (dist?.all.get(puzzle.start) ?? puzzle.par) : 1;
  const left = puzzle ? (dist?.all.get(cur) ?? fromStart) : 1;
  const progress = puzzle ? Math.round(Math.max(0, Math.min(1, 1 - left / Math.max(1, fromStart))) * 100) : 0;
  const kb = keyboards[locale];
  const teachHere = lesson && lesson.from === cur ? lesson : null;

  /** One rung of letters: `prev` marks the letter that changed from the rung below. */
  const rung = (word: string, prev: string | null, kind: "step" | "start" | "target", idx: number) => {
    const a = letters(word);
    const diff = prev ? changed(prev, word) : [];
    // Korean ladders are jamo: the rung also shows the word joined (ㅅㅏㄹㅏㅇ → 사랑)
    const said = locale === "ko" ? fromJamo(word) : word;
    const label = kind === "target" ? `${t.target}: ${said}` : kind === "start" ? `${t.startWord}: ${said}` : t.stepN(idx + 1, said);
    return (
      <div
        key={kind === "step" ? `s${idx}-${word}` : kind}
        className={`${s.rung} ${kind === "step" ? "" : s[kind]} ${kind === "step" && idx === fresh ? s.fresh : ""}`}
        role="listitem"
        aria-label={label}
      >
        <span className={s.num} aria-hidden="true">
          {kind === "target" ? "★" : kind === "start" ? "0" : idx + 1}
        </span>
        <span className={s.letters}>
          {a.map((ch, i) => (
            <span
              key={i}
              className={`${s.tile} ${diff.includes(i) ? s.changed : ""} ${kind !== "target" && ch === tgt[i] ? s.match : ""}`}
              aria-hidden="true"
            >
              {ch}
            </span>
          ))}
        </span>
        {locale === "ko" && (
          <span className={s.joined} aria-hidden="true">
            {said}
          </span>
        )}
      </div>
    );
  };

  // the next rung: the current word with a letter picked, a word being typed, or a refused word shaking
  const nextLetters: (string | null)[] = bad
    ? letters(bad.word).slice(0, L)
    : typed
      ? Array.from({ length: L }, (_, i) => typed[i] ?? null)
      : letters(cur);
  while (nextLetters.length < L) nextLetters.push(null);

  return (
    <GameShell
      locale={locale}
      room={{ id: "wordladder", title: gameName("wordladder", locale), board: true }}
      scene="wordsearch"
      modes={modes}
      mode={mode}
      onMode={(m) => {
        if (race && m !== "race") table.leave();
        if (m === "race") table.setProblem(null);
        void begin(m as Mode, m !== "daily");
      }}
      stats={
        <>
          <Stat label={t.steps}>
            <span aria-hidden="true">🪜</span>
            <b>{ladder.length}</b>
          </Stat>
          <Stat label={t.par}>
            <span className={s.parTag} aria-hidden="true">
              {t.par}
            </span>
            <b>{puzzle?.par ?? "–"}</b>
          </Stat>
          <Stat label={c.time}>
            <ClockIcon />
            <b>{fmt(elapsed)}</b>
          </Stat>
        </>
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      progress={progress}
      end={end}
      help={t.help}
      lesson={race ? null : (lesson?.text ?? null)}
      teach={!race ? { onClick: teach, disabled: !playing } : null}
      overlay={
        race && !end ? (
          table.phase !== "live" ? (
            <OnlineOverlay table={table} locale={locale} game="wordladder" />
          ) : (
            <RaceCountdown table={table} locale={locale} game="wordladder" />
          )
        ) : undefined
      }
      below={
        race ? (
          <>
            <RaceStrip table={table} locale={locale} />
            <OnlineBar table={table} locale={locale} showTurn={false} />
          </>
        ) : undefined
      }
    >
      {/* "Library Ladder": the brass ladder in front of the bookshelves, the keys beside it on wide screens */}
      <div className={s.desk}>
        <div ref={wrap} className={s.wrap} aria-hidden={hideBoard || undefined} style={hideBoard ? { filter: "blur(10px)" } : undefined}>
          {puzzle && size.w > 0 && (
            <div className={s.ladder} style={{ "--tile": `${tile}px`, "--gap": `${gap}px`, "--n": L } as CSSProperties}>
              <div className={s.rails} aria-hidden="true" />
              <div role="list" aria-label={t.ladder} className={s.list}>
                {rung(target, null, "target", -1)}
                <div ref={climb} className={s.climb} style={{ maxHeight: climbMax }}>
                  {status === "playing" && cur !== target && (
                    <div
                      ref={nextRung}
                      key={bad ? `bad-${bad.n}` : "next"}
                      className={`${s.rung} ${s.next} ${bad ? s.shake : ""}`}
                      role="group"
                      aria-label={t.yourWord}
                    >
                      <span className={s.num} aria-hidden="true">
                        {ladder.length + 1}
                      </span>
                      <span className={s.letters}>
                        {nextLetters.map((ch, i) => (
                          <button
                            key={i}
                            type="button"
                            className={`${s.tile} ${s.slot} ${ch ? "" : s.empty} ${bad ? s.refused : ""} ${sel === i && !typed && !bad ? s.sel : ""} ${teachHere && teachHere.pos === i ? s.teach : ""} ${typed && typed[i] && typed[i] !== letters(cur)[i] ? s.changed : ""}`}
                            onClick={() => pickLetter(i)}
                            disabled={!playing}
                            aria-pressed={sel === i}
                            aria-label={t.letterN(i + 1, ch ?? "_")}
                          >
                            {ch}
                          </button>
                        ))}
                      </span>
                    </div>
                  )}
                  {ladder
                    .map((w, i) => ({ w, i }))
                    .reverse()
                    .map(({ w, i }) => rung(w, i === 0 ? puzzle.start : ladder[i - 1], "step", i))}
                  {rung(puzzle.start, null, "start", -1)}
                </div>
              </div>
            </div>
          )}
          {/* why a step was refused, for screen readers (Hops says it, and the rung shakes) */}
          <div className="sr-only" role="alert">
            {toast?.text ?? ""}
          </div>
        </div>
        <div className={s.side}>
            {locale === "ja" ? (
              <KanaPad
                keyClass={s.key}
                wideClass={`${s.wide} ${s.enter}`}
                freshClass={s.keyTeach}
                fresh={teachHere ? new Set([teachHere.ch]) : undefined}
                onKey={type}
                onMod={mod}
                onEnter={enter}
                onDel={del}
                enterLabel={t.enter}
                delLabel={t.back}
              />
            ) : (
            <div className={s.kb} role="group" aria-label={a11yStrings[locale].keyboard}>
              {kb.map((row, r) => {
                const last = r === kb.length - 1;
                return (
                  <div key={r} className={s.kbRow} style={{ "--n": Array.from(row).length + (last ? 3 : 0) } as CSSProperties}>
                    {last && (
                      <button type="button" className={`${s.key} ${s.wide} ${s.enter}`} onPointerDown={(e) => e.preventDefault()} onClick={enter}>
                        {t.enter}
                      </button>
                    )}
                    {Array.from(row).map((ch) => (
                      <button
                        key={ch}
                        type="button"
                        className={`${s.key} ${teachHere && teachHere.ch === ch ? s.keyTeach : ""}`}
                        onPointerDown={(e) => e.preventDefault()}
                        onClick={() => type(ch)}
                        aria-label={ch}
                      >
                        {ch}
                      </button>
                    ))}
                    {last && (
                      <button type="button" className={`${s.key} ${s.wide}`} onPointerDown={(e) => e.preventDefault()} onClick={del} aria-label={t.back}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M9 5 H20 A1 1 0 0 1 21 6 V18 A1 1 0 0 1 20 19 H9 L3 12 Z M12 9 L17 15 M17 9 L12 15" />
                        </svg>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
            )}
            <div className={sh.controls}>
              <button aria-label={t.undo} data-tip={t.undo} type="button" className={`${sh.btn} ${s.tool}`} onClick={undo} disabled={!playing || !ladder.length || sending}>
                <UndoIcon />
              </button>
              {!race && (
                <button aria-label={t.reveal} data-tip={t.reveal} type="button" className={`${sh.btn} ${s.tool}`} onClick={reveal} disabled={!playing}>
                  <HintIcon />
                </button>
              )}
              {!race && (
                <button data-newgame type="button" className={`${sh.btn} ${s.tool}`} onClick={() => void begin(mode === "daily" ? "medium" : mode, true)}>
                  {mode === "daily" ? t.practice : c.newGame}
                </button>
              )}
            </div>
        </div>
      </div>
      {race && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}
