"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as RKeyboardEvent,
  type PointerEvent as RPointerEvent,
} from "react";
import type { Locale } from "@/lib/i18n";
import { gameName } from "@/lib/gameNames";
import { useTableSize } from "../cards/useTableSize";
import { dailyNumber, hashSeed, mulberry32, todayKey } from "../minesweeper/engine";
import ms from "../minesweeper/minesweeper.module.css";
import { ClockIcon, GameShell, Stat, type EndCard } from "../shared/GameShell";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import {
  CHECKED,
  CROSSED,
  FILLED,
  LIVES,
  PALETTE,
  UNKNOWN,
  autoCross,
  colCells,
  cluesOf,
  doneClues,
  isFilled,
  isSolved,
  rowCells,
  runs,
  scoreFor,
  starsFor,
  teach,
  type CellState,
  type Clues,
  type Difficulty,
  type Lesson,
  type Mode,
  type Puzzle,
} from "./engine";
import puzzles from "./puzzles.json";
import { ngStrings, type NgStrings } from "./strings";
import s from "./nonograms.module.css";
import { takeDailyLink } from "../shared/dailies";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay, RaceCountdown, RaceStrip, useRaceClock } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";

/** The race puzzle as the table sends it: the size and the clues, never the picture. */
type RacePub = { w: number; h: number; clues: Clues };
/** A race puzzle: no picture until the table reveals it at the end of the round. */
const racePuzzle = (w: number, h: number, pix?: string): Puzzle => ({ id: "race", w, h, pix: pix ?? ".".repeat(w * h) });
const EMPTY_CLUES = (w: number, h: number): Clues => ({ rows: Array.from({ length: h }, () => []), cols: Array.from({ length: w }, () => []) });

const PUZZLES = puzzles as Record<Difficulty, Puzzle[]>;
const SAVE = "gl-nonograms-save";
const SOLVED = "gl-nonograms-solved";
const AUTOX = "gl-nonograms-autox";
const LONG_PRESS_MS = 420;

type Save = {
  mode: Mode;
  day: string | null;
  id: string;
  grid: CellState[];
  wrong: number[];
  mistakes: number;
  teaches: number;
  ms: number;
};

type Drag = {
  pointerId: number;
  start: number;
  /** null until the first move, a tap, or a long press decides the action */
  action: "fill" | "cross" | null;
  from: CellState;
  to: CellState;
  axis: "row" | "col" | null;
  last: number;
  timer: ReturnType<typeof setTimeout> | null;
  dead: boolean;
  touch: boolean;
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
const fmtTime = (sec: number) =>
  `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
const baseId = (p: Puzzle) => p.id.slice(2);
const diffOf = (m: Mode): Difficulty => (m === "daily" ? "medium" : m);

function findPuzzle(id: string): Puzzle | null {
  for (const l of Object.values(PUZZLES)) {
    const p = l.find((x) => x.id === id);
    if (p) return p;
  }
  return null;
}

/** First day of the rotating daily pictures; earlier days keep the picture players already saw. */
const ROTATION_FROM = "2026-11-06";
/** How many medium pictures the daily used before the rotation (they stay first in puzzles.json). */
const FIRST_POOL = 14;

/**
 * The daily picture: every medium picture once, in an order shuffled per round, before any comes back;
 * a new round never starts with the picture that ended the last one.
 */
function dailyNonogram(key: string): Puzzle {
  const pool = PUZZLES.medium;
  if (key < ROTATION_FROM) {
    const first = pool.slice(0, FIRST_POOL);
    return first[hashSeed(`nonograms-${key}`) % first.length];
  }
  const n = pool.length;
  const [y, mo, d] = key.split("-").map(Number);
  const day = Math.round((Date.UTC(y, mo - 1, d) - Date.UTC(2026, 0, 1)) / 86_400_000);
  const round = Math.floor(day / n);
  const order = (r: number) => {
    const a = pool.map((_, i) => i);
    const rand = mulberry32(hashSeed(`nonograms-round-${r}`));
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const cur = order(round);
  if (cur[0] === order(round - 1)[n - 1]) [cur[0], cur[1]] = [cur[1], cur[0]];
  return pool[cur[((day % n) + n) % n]];
}

function choosePuzzle(m: Mode, avoid?: string): Puzzle {
  if (m === "daily") return dailyNonogram(todayKey());
  const pool = PUZZLES[m];
  const solved = new Set(store<string[]>(SOLVED) ?? []);
  const fresh = pool.filter((p) => !solved.has(p.id) && p.id !== avoid);
  const others = pool.filter((p) => p.id !== avoid);
  return pick(fresh.length ? fresh : others.length ? others : pool);
}

/** Text for a Teach me lesson. */
function lessonText(t: NgStrings, l: Lesson) {
  const line = t.line(l.line);
  const clue = l.clue.join(" ");
  const tt = t.teach;
  switch (l.kind) {
    case "wrong":
      return tt.wrong(line);
    case "zero":
      return tt.zero(line);
    case "done":
      return tt.done(line, clue);
    case "full":
      return l.clue.length === 1
        ? tt.fullOne(line, l.n ?? 0)
        : tt.full(line, clue, l.n ?? 0);
    case "overlapFresh":
      return l.len !== undefined
        ? tt.overlapOne(line, l.len, l.n ?? 0, l.k ?? 0)
        : tt.overlapMany(line, clue);
    case "cap":
      return l.len !== undefined
        ? tt.cap(line, l.len)
        : tt.allEmpty(line, clue);
    case "fixed":
      return tt.fixed(line, l.len ?? 0);
    case "overlap":
      return tt.overlap(line, l.len ?? 0);
    case "reach":
      return tt.reach(line, clue);
    case "allFill":
      return tt.allFill(line, clue);
    default:
      return tt.allEmpty(line, clue);
  }
}

/** The paper's padding around clues and grid: 3px top and left, 9px right and bottom (see .board). */
const FRAME = 12;

/** Rough pixel width of a row clue at a font size (digits are ~0.62em in the display font). */
const clueW = (cl: number[], f: number) =>
  (cl.length ? cl : [0]).reduce((a, n) => a + String(n).length, 0) * f * 0.62 +
  Math.max(0, cl.length - 1) * f * 0.32 +
  8;

export function Nonograms({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const t = ngStrings[locale];
  const o = onlineStrings[locale];
  const [mode, setMode] = useState<Mode | "race">("easy");
  const race = mode === "race";
  /** Races play by Hard's rules: nothing is checked until the picture is done, no lives. */
  const rules: Mode = mode === "race" ? "hard" : mode;
  const embedded = !!useEmbed();
  const [raceClues, setRaceClues] = useState<Clues | null>(null);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const raceRound = useRef(0);
  const sentPct = useRef(-1);
  const sentGrid = useRef("");
  const [puzzle, setPuzzle] = useState<Puzzle | null>(null);
  const [grid, setGrid] = useState<CellState[]>([]);
  const [wrong, setWrong] = useState<Set<number>>(new Set());
  const [mistakes, setMistakes] = useState(0);
  const [teaches, setTeaches] = useState(0);
  const [status, setStatus] = useState<"playing" | "won" | "lost">("playing");
  const [elapsed, setElapsed] = useState(0);
  const [tapMode, setTapMode] = useState<"fill" | "cross">("fill");
  const [autoX, setAutoX] = useState(true);
  const [lesson, setLesson] = useState<(Lesson & { text: string }) | null>(
    null,
  );
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.start[0]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [dailyDone, setDailyDone] = useState(false);
  const [shake, setShake] = useState(false);
  const [banner, setBanner] = useState(false);
  const [hover, setHover] = useState<number | null>(null);
  const [cursor, setCursor] = useState(0);
  const [kbd, setKbd] = useState(false);
  const [flash, setFlash] = useState<{ rows: number[]; cols: number[] }>({
    rows: [],
    cols: [],
  });
  const [popped, setPopped] = useState<Set<number>>(new Set());

  const wrap = useRef<HTMLDivElement>(null);
  const size = useTableSize(wrap, !!puzzle);
  const stage = useRef<HTMLDivElement>(null);
  const cellsEl = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const gridRef = useRef<CellState[]>([]);
  const wrongRef = useRef<Set<number>>(new Set());
  const drag = useRef<Drag | null>(null);
  const started = useRef<number | null>(null);
  const carried = useRef(0);
  const day = useRef<string | null>(null);
  const recorded = useRef(false);
  const livesRef = useRef<number | null>(null);
  const mistakesRef = useRef(0);
  const teachesRef = useRef(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clues = useMemo(() => (race ? raceClues : puzzle ? cluesOf(puzzle) : null), [puzzle, race, raceClues]);
  const lives = LIVES[rules];
  const checked = CHECKED[rules];

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(setTimeout(fn, ms));
  };

  const load = useCallback(
    (m: Mode, p: Puzzle, sv?: Save) => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
      setMode(m);
      setPuzzle(p);
      day.current = m === "daily" ? todayKey() : null;
      const g = sv?.grid ?? new Array(p.w * p.h).fill(UNKNOWN);
      gridRef.current = g;
      setGrid(g);
      const w = new Set(sv?.wrong ?? []);
      wrongRef.current = w;
      setWrong(w);
      mistakesRef.current = sv?.mistakes ?? 0;
      setMistakes(mistakesRef.current);
      teachesRef.current = sv?.teaches ?? 0;
      setTeaches(teachesRef.current);
      const lv = LIVES[m];
      livesRef.current = lv === null ? null : lv - mistakesRef.current;
      carried.current = sv?.ms ?? 0;
      started.current = sv && sv.ms > 0 ? Date.now() : null;
      setElapsed(Math.floor(carried.current / 1000));
      setStatus("playing");
      setEnd(null);
      setLesson(null);
      setBanner(false);
      setPopped(new Set());
      setFlash({ rows: [], cols: [] });
      recorded.current = false;
      if (m === "daily")
        say("idle", `${c.dailyTitle(dailyNumber())} · ${t.hop.daily}`);
      else if (m === "hard") say("idle", t.hop.hard);
      else say("idle", pick(t.hop.start));
    },
    [c, t, say],
  );

  const begin = useCallback(
    (m: Mode | "race", avoid?: string) => {
      if (m !== "race") return load(m, choosePuzzle(m, avoid));
      // an empty grid until the table hands out the clues; races are never saved
      timers.current.forEach(clearTimeout);
      timers.current = [];
      setMode("race");
      const p = racePuzzle(10, 10);
      setPuzzle(p);
      setRaceClues(EMPTY_CLUES(10, 10));
      const g = new Array(100).fill(UNKNOWN);
      gridRef.current = g;
      setGrid(g);
      wrongRef.current = new Set();
      setWrong(new Set());
      mistakesRef.current = 0;
      setMistakes(0);
      teachesRef.current = 0;
      setTeaches(0);
      livesRef.current = null;
      carried.current = 0;
      started.current = null;
      setElapsed(0);
      setStatus("won");
      setEnd(null);
      setLesson(null);
      setBanner(false);
      recorded.current = true;
      raceRound.current = 0;
      say("idle", t.race.intro);
    },
    [load, say, t],
  );
  const beginRef = useRef(begin);
  beginRef.current = begin;

  // ---- race: the table hands out the clues and checks the finished picture ------------------------
  const table = useTable({
    game: "nonograms",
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
    onReply: () => {
      say("nervous", t.race.notYet);
      sfx.unflag();
      haptic([30, 30, 30]);
    },
  });
  const round = useOnlineRound({
    table,
    locale,
    game: "nonograms",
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
  /** Race: this seat may draw right now. */
  const raceLive = round.live && !counting;
  // a new race round: the table's clues on an empty grid
  useEffect(() => {
    if (!race || !racePub || !view || view.round === raceRound.current) return;
    raceRound.current = view.round;
    timers.current.forEach(clearTimeout);
    timers.current = [];
    const p = racePuzzle(racePub.w, racePub.h);
    setPuzzle(p);
    setRaceClues(racePub.clues);
    const g = new Array(p.w * p.h).fill(UNKNOWN);
    gridRef.current = g;
    setGrid(g);
    setLesson(null);
    setBanner(false);
    setPopped(new Set());
    setFlash({ rows: [], cols: [] });
    setElapsed(0);
    sentPct.current = -1;
    sentGrid.current = "";
    setStatus(view.status === "playing" ? "playing" : "won");
    say("think", o.getReady);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, view?.round, racePub]);
  useEffect(() => {
    if (race && clock.running) setElapsed(clock.elapsed);
  }, [race, clock.running, clock.elapsed]);
  // the round is over: both see the picture in colour
  useEffect(() => {
    if (!race || view?.status !== "over" || !puzzle) return;
    const pix = (view.race?.reveal as { pix?: string } | undefined)?.pix;
    if (pix && pix.length === puzzle.w * puzzle.h) {
      setPuzzle(racePuzzle(puzzle.w, puzzle.h, pix));
      // the winner's grid (or the picture, for the other player) in colour
      const g = [...pix].map((ch) => (ch === "." ? CROSSED : FILLED)) as CellState[];
      gridRef.current = g;
      setGrid(g);
    }
    setStatus("won");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, view?.status, view?.round]);
  // left the table (or it closed): back to an empty grid for the next opponent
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

  /** Race: report progress, and send the filled squares once every line matches its clue. */
  const raceReport = (g: CellState[], solved: boolean) => {
    if (!clues) return;
    const need = clues.rows.reduce((a, r) => a + r.reduce((x, y) => x + y, 0), 0);
    const have = g.filter((v) => v === FILLED).length;
    const pct = Math.min(99, Math.round((Math.min(have, need) / Math.max(1, need)) * 100));
    if (pct !== sentPct.current) {
      sentPct.current = pct;
      table.send({ t: "race", d: { pct } });
    }
    const cells = g.flatMap((v, i) => (v === FILLED ? [i] : []));
    const key = cells.join();
    if (solved && key !== sentGrid.current) {
      sentGrid.current = key;
      table.send({ t: "race", d: { cells } });
    } else if (!solved && have === need && have > 0) say("think", t.race.notYet);
  };

  useEffect(() => {
    setProfile(loadProfile());
    setDailyDone(!!store(`gl-nonograms-daily-${todayKey()}`));
    const ax = store<boolean>(AUTOX);
    if (ax !== null) setAutoX(ax);
    const sv = store<Save>(SAVE);
    const p = sv ? findPuzzle(sv.id) : null;
    const deep = takeDailyLink();
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      begin("race");
      void table.join(code.toUpperCase());
    } else if (
      sv &&
      (!deep || sv.mode === "daily") &&
      p &&
      sv.grid?.length === p.w * p.h &&
      (sv.mode !== "daily" || sv.day === todayKey())
    )
      load(sv.mode, p, sv);
    else begin(deep ? "daily" : "easy");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep the game in progress across reloads.
  useEffect(() => {
    if (!puzzle || status !== "playing" || race) return;
    const msSoFar =
      carried.current + (started.current ? Date.now() - started.current : 0);
    if (!started.current && !grid.some((v) => v !== UNKNOWN)) return;
    store<Save>(SAVE, {
      mode: rules,
      day: day.current,
      id: puzzle.id,
      grid,
      wrong: [...wrong],
      mistakes,
      teaches,
      ms: msSoFar,
    });
  }, [grid, wrong, mistakes, teaches, puzzle, rules, status, race]);

  // Clock (the table keeps a race's clock)
  useEffect(() => {
    if (status !== "playing" || race) return;
    const id = setInterval(() => {
      if (started.current)
        setElapsed(
          Math.floor((carried.current + Date.now() - started.current) / 1000),
        );
    }, 500);
    return () => clearInterval(id);
  }, [status, race]);

  // No page scroll (or pull-to-refresh) while drawing.
  useEffect(() => {
    const stop = (e: TouchEvent) => {
      if (drag.current) e.preventDefault();
    };
    document.addEventListener("touchmove", stop, { passive: false });
    return () => {
      document.removeEventListener("touchmove", stop);
      timers.current.forEach(clearTimeout);
    };
  }, []);

  const elapsedSec = () =>
    Math.max(
      1,
      Math.round(
        (carried.current +
          (started.current ? Date.now() - started.current : 0)) /
          1000,
      ),
    );

  /* ---------- Finishing ---------- */
  const finish = (won: boolean) => {
    if (!puzzle || recorded.current || race) return;
    const mode = rules;
    recorded.current = true;
    const sec = elapsedSec();
    setElapsed(sec);
    carried.current = sec * 1000;
    started.current = null;
    setStatus(won ? "won" : "lost");
    setLesson(null);
    store(SAVE, null);
    const score = won
      ? scoreFor(mode, puzzle, sec, mistakesRef.current, teachesRef.current)
      : 0;
    const p = profile ?? loadProfile();
    const r = recordGame(p, {
      won,
      score,
      difficulty: `nonograms-${diffOf(mode)}`,
      daily: mode === "daily" ? todayKey() : null,
    });
    setProfile({ ...p });
    if (won) {
      const solved = new Set(store<string[]>(SOLVED) ?? []);
      solved.add(puzzle.id);
      store(SOLVED, [...solved]);
      if (mode === "daily") {
        store(`gl-nonograms-daily-${todayKey()}`, 1);
        setDailyDone(true);
      }
    }
    const name = t.names[baseId(puzzle)] ?? t.solvedBody;
    const cells = [
      { label: c.time, value: fmtTime(sec) },
      checked
        ? { label: t.mistakes, value: String(mistakesRef.current) }
        : { label: c.teachBtn, value: String(teachesRef.current) },
      { label: c.score, value: score.toLocaleString(locale) },
    ];
    const card: EndCard = won
      ? {
          result: "won",
          title: name,
          stars: starsFor(mode, sec, mistakesRef.current, teachesRef.current),
          cells,
          xp: r.xpGained,
          hats: r.newHats,
          leveled: r.leveledUp,
          newBest: r.newBestScore,
          primary: {
            label: t.next,
            onClick: () => begin(mode === "daily" ? "medium" : mode, puzzle.id),
          },
        }
      : {
          result: "lost",
          title: t.lostTitle,
          body: t.lostBody,
          cells,
          xp: r.xpGained,
          hats: r.newHats,
          leveled: r.leveledUp,
          primary: { label: t.retry, onClick: () => load(mode, puzzle) },
          secondary: {
            label: t.next,
            onClick: () => begin(mode === "daily" ? "medium" : mode, puzzle.id),
          },
        };
    if (won) {
      say("win", name);
      later(() => {
        sfx.win();
        haptic([20, 40, 20, 40, 60]);
        particles.current?.fireworks();
      }, 600);
      later(() => setBanner(true), 900);
      later(() => setEnd(card), 3000);
    } else {
      say("lost", t.hop.lost);
      sfx.boom();
      later(() => setEnd(card), 1200);
    }
  };

  /* ---------- Applying moves ---------- */
  const cellPt = (i: number) => {
    const g = cellsEl.current?.getBoundingClientRect();
    const st = stage.current?.getBoundingClientRect();
    if (!g || !st || !puzzle) return { x: 0, y: 0 };
    const pw = g.width / puzzle.w;
    return {
      x: g.left - st.left + ((i % puzzle.w) + 0.5) * pw,
      y: g.top - st.top + (Math.floor(i / puzzle.w) + 0.5) * pw,
    };
  };

  /** Lines whose blocks all match their clue. */
  const lineDone = (g: CellState[], kind: "row" | "col", k: number) => {
    if (!puzzle || !clues) return false;
    const idx =
      kind === "row" ? rowCells(puzzle.w, k) : colCells(puzzle.w, puzzle.h, k);
    const cl = kind === "row" ? clues.rows[k] : clues.cols[k];
    return runs(idx.map((i) => g[i] === FILLED)).join() === cl.join();
  };

  /**
   * Sets `cells` to `to` (only those still equal to `from`). On checked levels a wrong square
   * becomes a marked mistake and stops the stroke. Returns false when the stroke must stop.
   */
  const apply = (cells: number[], from: CellState, to: CellState): boolean => {
    if (!puzzle || !clues || status !== "playing" || (race && !raceLive)) return false;
    const g = [...gridRef.current];
    const changed: number[] = [];
    let mistakeAt: number | null = null;
    for (const i of cells) {
      if (g[i] !== from || wrongRef.current.has(i)) continue;
      if (checked && to !== UNKNOWN) {
        const want = isFilled(puzzle, i) ? FILLED : CROSSED;
        if (want !== to) {
          g[i] = want;
          mistakeAt = i;
          changed.push(i);
          break;
        }
      }
      g[i] = to;
      changed.push(i);
    }
    if (!changed.length) return mistakeAt === null;
    if (!started.current) started.current = Date.now();

    // lines finished by this stroke
    const rowsTouched = [
      ...new Set(changed.map((i) => Math.floor(i / puzzle.w))),
    ];
    const colsTouched = [...new Set(changed.map((i) => i % puzzle.w))];
    const before = gridRef.current;
    const newRows = rowsTouched.filter(
      (r) => !lineDone(before, "row", r) && lineDone(g, "row", r),
    );
    const newCols = colsTouched.filter(
      (k) => !lineDone(before, "col", k) && lineDone(g, "col", k),
    );
    if (autoX) {
      for (const r of rowsTouched) {
        const idx = rowCells(puzzle.w, r);
        autoCross(
          clues.rows[r],
          idx.map((i) => g[i]),
        ).forEach((k) => (g[idx[k]] = CROSSED));
      }
      for (const k of colsTouched) {
        const idx = colCells(puzzle.w, puzzle.h, k);
        autoCross(
          clues.cols[k],
          idx.map((i) => g[i]),
        ).forEach((kk) => (g[idx[kk]] = CROSSED));
      }
    }
    gridRef.current = g;
    setGrid(g);
    if (to === FILLED) {
      setPopped(new Set(changed));
      later(() => setPopped(new Set()), 220);
    }

    // a lesson stays up while you work through it
    if (lesson) {
      const left = lesson.targets.filter((i) =>
        lesson.kind === "wrong"
          ? g[i] !== UNKNOWN
          : g[i] !== (isFilled(puzzle, i) ? FILLED : CROSSED),
      );
      setLesson(left.length ? { ...lesson, targets: left } : null);
    }

    if (mistakeAt !== null) {
      const w = new Set(wrongRef.current);
      w.add(mistakeAt);
      wrongRef.current = w;
      setWrong(w);
      mistakesRef.current++;
      setMistakes(mistakesRef.current);
      setShake(true);
      later(() => setShake(false), 420);
      sfx.unflag();
      haptic([40, 60, 40]);
      const pt = cellPt(mistakeAt);
      particles.current?.ripple(pt.x, pt.y, 40, "#FF6B5C");
      if (livesRef.current !== null) {
        livesRef.current--;
        if (livesRef.current <= 0) {
          finish(false);
          return false;
        }
        say(
          "nervous",
          livesRef.current === 1 ? t.hop.lastLife : pick(t.hop.mistake),
        );
      } else say("nervous", pick(t.hop.mistake));
    }

    if (race) {
      // only the table knows the picture: report progress, and send the grid once it fits every clue
      const solved = isSolved(puzzle, clues, g);
      raceReport(g, solved);
      if (solved) return false;
    } else if (isSolved(puzzle, clues, g)) {
      finish(true);
      return false;
    }
    if (newRows.length || newCols.length) {
      setFlash({ rows: newRows, cols: newCols });
      later(() => setFlash({ rows: [], cols: [] }), 700);
      sfx.cascade(8 + (newRows.length + newCols.length) * 4);
      haptic(14);
      const last = changed[changed.length - 1];
      const pt = cellPt(last);
      particles.current?.splash(pt.x, pt.y, 0.9);
      if (mistakeAt === null && Math.random() < 0.45)
        say("happy", pick(t.hop.lineDone));
    } else if (mistakeAt === null) {
      if (to === FILLED) sfx.pop(Math.min(6, changed.length));
      else if (to === CROSSED) sfx.flag();
      else sfx.unflag();
      haptic(5);
    }
    return mistakeAt === null;
  };

  /** What a stroke does to its first cell, given the action and that cell's state. */
  const plan = (
    action: "fill" | "cross",
    st: CellState,
  ): [CellState, CellState] | null => {
    if (checked) {
      if (st !== UNKNOWN) return null;
      return [UNKNOWN, action === "fill" ? FILLED : CROSSED];
    }
    if (st === UNKNOWN) return [UNKNOWN, action === "fill" ? FILLED : CROSSED];
    // Hard: a stroke over your own marks erases them
    if (action === "fill" && st === CROSSED) return [CROSSED, UNKNOWN];
    if (action === "cross" && st === FILLED) return null;
    return [st, UNKNOWN];
  };

  const startAction = (d: Drag, action: "fill" | "cross") => {
    d.action = action;
    const pl = plan(action, gridRef.current[d.start]);
    if (!pl) {
      d.dead = true;
      return;
    }
    [d.from, d.to] = pl;
    if (!apply([d.start], d.from, d.to)) d.dead = true;
  };

  const cellAt = (x: number, y: number) => {
    const g = cellsEl.current?.getBoundingClientRect();
    if (!g || !puzzle) return null;
    const pw = g.width / puzzle.w;
    const cc = Math.floor((x - g.left) / pw);
    const r = Math.floor((y - g.top) / (g.height / puzzle.h));
    if (cc < 0 || r < 0 || cc >= puzzle.w || r >= puzzle.h) return null;
    return r * puzzle.w + cc;
  };

  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    if (!puzzle || status !== "playing" || drag.current || (race && !raceLive)) return;
    const i = cellAt(e.clientX, e.clientY);
    if (i === null) return;
    e.preventDefault();
    unlock();
    setKbd(false);
    setCursor(i);
    e.currentTarget.setPointerCapture(e.pointerId);
    const touch = e.pointerType !== "mouse";
    const d: Drag = {
      pointerId: e.pointerId,
      start: i,
      action: null,
      from: UNKNOWN,
      to: UNKNOWN,
      axis: null,
      last: i,
      timer: null,
      dead: false,
      touch,
    };
    drag.current = d;
    if (!touch) {
      // mouse: right button crosses, left uses the switch
      startAction(d, e.button === 2 ? "cross" : tapMode);
      return;
    }
    d.timer = setTimeout(() => {
      d.timer = null;
      if (drag.current !== d || d.action) return;
      haptic(25);
      startAction(d, tapMode === "fill" ? "cross" : "fill");
    }, LONG_PRESS_MS);
  };

  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || e.pointerId !== d.pointerId) {
      if (e.pointerType === "mouse") setHover(cellAt(e.clientX, e.clientY));
      return;
    }
    if (!puzzle || d.dead) return;
    const raw = cellAt(e.clientX, e.clientY);
    if (raw === null || raw === d.last) return;
    const w = puzzle.w;
    const sr = Math.floor(d.start / w);
    const sc = d.start % w;
    let r = Math.floor(raw / w);
    let cc = raw % w;
    if (!d.axis) {
      if (r === sr && cc === sc) return;
      d.axis = Math.abs(cc - sc) >= Math.abs(r - sr) ? "row" : "col";
    }
    // lock the stroke to the row or column it started in
    if (d.axis === "row") r = sr;
    else cc = sc;
    const i = r * w + cc;
    if (i === d.last) return;
    if (d.timer) {
      clearTimeout(d.timer);
      d.timer = null;
    }
    if (!d.action) {
      startAction(d, tapMode);
      if (d.dead) return;
    }
    // every cell from the last one to here, so fast swipes don't skip
    const path: number[] = [];
    const lr = Math.floor(d.last / w);
    const lc = d.last % w;
    if (d.axis === "row") {
      const step = cc > lc ? 1 : -1;
      for (let x = lc + step; step > 0 ? x <= cc : x >= cc; x += step)
        path.push(sr * w + x);
    } else {
      const step = r > lr ? 1 : -1;
      for (let y = lr + step; step > 0 ? y <= r : y >= r; y += step)
        path.push(y * w + sc);
    }
    d.last = i;
    setCursor(i);
    if (!apply(path, d.from, d.to)) d.dead = true;
  };

  const onUp = (e: RPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || e.pointerId !== d.pointerId) return;
    if (d.timer) clearTimeout(d.timer);
    drag.current = null;
    if (!d.action && !d.dead) startAction(d, tapMode);
  };

  const onCancel = () => {
    const d = drag.current;
    if (d?.timer) clearTimeout(d.timer);
    drag.current = null;
  };

  const onKey = (e: RKeyboardEvent<HTMLDivElement>) => {
    if (!puzzle || status !== "playing" || (race && !raceLive)) return;
    const w = puzzle.w;
    const mv: Record<string, [number, number]> = {
      ArrowLeft: [0, -1],
      ArrowRight: [0, 1],
      ArrowUp: [-1, 0],
      ArrowDown: [1, 0],
    };
    setKbd(true);
    if (mv[e.key]) {
      e.preventDefault();
      const [dr, dc] = mv[e.key];
      const nr = Math.min(
        puzzle.h - 1,
        Math.max(0, Math.floor(cursor / w) + dr),
      );
      const nc = Math.min(w - 1, Math.max(0, (cursor % w) + dc));
      setCursor(nr * w + nc);
      return;
    }
    const action =
      e.key === " " || e.key === "Enter" || e.key === "f" || e.key === "F"
        ? "fill"
        : e.key === "x" || e.key === "X"
          ? "cross"
          : null;
    if (!action) return;
    e.preventDefault();
    unlock();
    const pl = plan(action, gridRef.current[cursor]);
    if (pl) apply([cursor], pl[0], pl[1]);
  };

  /* ---------- Teach me ---------- */
  const useTeach = () => {
    if (!puzzle || !clues || status !== "playing" || race) return;
    const l = teach(puzzle, clues, gridRef.current);
    if (!l) return;
    teachesRef.current++;
    setTeaches(teachesRef.current);
    const text = lessonText(t, l);
    setLesson({ ...l, text });
    say("think", text);
    sfx.flag();
    if (l.put === CROSSED && tapMode === "fill" && l.kind !== "wrong")
      setTapMode("cross");
    else if (l.put === FILLED && tapMode === "cross") setTapMode("fill");
  };

  const toggleAutoX = () => {
    const v = !autoX;
    setAutoX(v);
    store(AUTOX, v);
    sfx.tap();
  };

  /* ---------- Layout ---------- */
  if (!puzzle || !clues || grid.length !== puzzle.w * puzzle.h)
    return <div data-gl-wait="" style={{ minHeight: 560 }} />;

  const W = Math.max(260, size.w);
  const phone = W < 560;
  const maxRuns = Math.max(...clues.cols.map((cl) => Math.max(1, cl.length)));
  const fit = (f: number) => {
    // the clue strips are at least a few numbers deep, so the corner is a square with room for the preview
    const least = Math.ceil(f * 3.4 + 8);
    const rw = Math.max(least, Math.ceil(Math.max(...clues.rows.map((cl) => clueW(cl, f)))));
    const ch = Math.max(least, Math.ceil(maxRuns * f * 1.12 + 8));
    const byW = (W - rw - FRAME) / puzzle.w;
    // the room's bar, rail and the one-row dock (and, on the page, the site's header above the game) are all that's taken
    // from the window's height: the board fills the rest (Shoaib, 22 Nov 2026: a small board floating in a big table)
    const full = typeof document !== "undefined" && document.documentElement.classList.contains("gl-full");
    const byH = phone ? Infinity : (size.avail - (full ? 170 : 290) - ch) / puzzle.h;
    const cell = Math.floor(Math.min(byW, byH, phone ? 40 : 88));
    return { f, rw, ch, cell };
  };
  let L = fit(
    phone ? (puzzle.w >= 15 ? 10 : 12.5) : puzzle.w >= 15 ? 12.5 : 15,
  );
  if (L.cell < 20) L = fit(Math.max(8.5, L.f - 1.5));
  if (!phone && L.cell < 24)
    L = { ...L, cell: Math.min(24, Math.floor((W - L.rw - FRAME) / puzzle.w)) };
  const cell = Math.max(14, L.cell);
  const boardW = L.rw + cell * puzzle.w;

  const row = (i: number) => Math.floor(i / puzzle.w);
  const col = (i: number) => i % puzzle.w;
  const focusCell = drag.current ? null : kbd ? cursor : hover;
  const hlRow = focusCell !== null ? row(focusCell) : null;
  const hlCol = focusCell !== null ? col(focusCell) : null;
  const lessonCells = new Set(lesson?.targets ?? []);
  const lessonLine = lesson
    ? new Set(
        lesson.line.kind === "row"
          ? rowCells(puzzle.w, lesson.line.i)
          : colCells(puzzle.w, puzzle.h, lesson.line.i),
      )
    : null;
  const won = status === "won";

  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "daily", label: c.daily, daily: true, done: dailyDone },
    ...onlineMode(table, embedded, "race", o.race),
  ];
  const raceNeed = race ? clues.rows.reduce((a, r) => a + r.reduce((x, y) => x + y, 0), 0) : 0;
  const progress = race
    ? Math.round((Math.min(raceNeed, grid.filter((v) => v === FILLED).length) / Math.max(1, raceNeed)) * 100)
    : Math.round(
        (grid.filter((v, i) => v === FILLED && isFilled(puzzle, i)).length /
          Math.max(1, [...puzzle.pix].filter((ch) => ch !== ".").length)) *
          100,
      );
  const hideGrid = race && (counting || table.phase !== "live");
  const livesLeft = lives !== null ? Math.max(0, lives - mistakes) : null;

  return (
    <GameShell
      locale={locale}
      room={{ id: "nonograms", title: gameName("nonograms", locale), board: true }}
      scene="sudoku"
      modes={modes}
      mode={mode}
      onMode={(m) => {
        if (race && m !== "race") table.leave();
        if (m === "race") table.setProblem(null);
        begin(m as Mode | "race");
      }}
      stats={
        <>
          {livesLeft !== null ? (
            <Stat label={t.lives}>
              <span className={s.hearts} aria-hidden="true">
                {Array.from({ length: lives ?? 0 }, (_, k) => (
                  <Heart key={k} on={k < livesLeft} />
                ))}
              </span>
              <b className="sr-only">{livesLeft}</b>
            </Stat>
          ) : checked ? (
            <Stat label={t.mistakes} hot={mistakes > 0}>
              <span className={s.xIcon} aria-hidden="true">
                ✕
              </span>
              <b>{mistakes}</b>
            </Stat>
          ) : null}
          <Stat label={c.time}>
            <ClockIcon />
            <b>{fmtTime(elapsed)}</b>
          </Stat>
        </>
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      shake={shake}
      progress={progress}
      end={end}
      help={race ? t.race.help : mode === "hard" ? t.helpHard : t.help}
      overlay={
        race && !end ? (
          table.phase !== "live" ? (
            <OnlineOverlay table={table} locale={locale} game="nonograms" />
          ) : (
            <RaceCountdown table={table} locale={locale} game="nonograms" />
          )
        ) : undefined
      }
      lesson={lesson?.text ?? null}
      teach={!race ? { onClick: useTeach, disabled: status !== "playing" } : null}
      below={
        <div className={s.controls}>
          {race && <RaceStrip table={table} locale={locale} />}
          <div
            className={`${ms.modeSwitch} ${s.switch}`}
            role="group"
            aria-label={t.tapMode}
          >
            <button
              type="button"
              aria-pressed={tapMode === "fill"}
              className={ms.modeBtn}
              onClick={() => setTapMode("fill")}
            >
              <span className={s.fillIcon} aria-hidden="true" />
              {t.fill}
            </button>
            <button
              type="button"
              aria-pressed={tapMode === "cross"}
              className={ms.modeBtn}
              onClick={() => setTapMode("cross")}
            >
              <span className={s.crossIcon} aria-hidden="true">
                ✕
              </span>
              {t.cross}
            </button>
          </div>
          <div className={s.row2}>
            <button
              type="button"
              className={s.btn}
              aria-pressed={autoX}
              title={t.autoXHint}
              onClick={toggleAutoX}
            >
              <span className={s.check} aria-hidden="true">
                {autoX ? "✓" : ""}
              </span>
              {t.autoX}
            </button>
            {!race && <button data-newgame
              type="button"
              className={s.btn}
              onClick={() => begin(mode, puzzle.id)}
            >
              {c.newGame}
            </button>}
          </div>
          {race && <OnlineBar table={table} locale={locale} showTurn={false} />}
        </div>
      }
    >
      <div
        ref={wrap}
        className={s.wrap}
        style={hideGrid ? { filter: "blur(10px)" } : undefined}
        aria-hidden={hideGrid || undefined}
      >
        {size.w > 0 && (
          <div
            className={`${s.board} ${won ? s.won : ""}`}
            style={
              {
                width: boardW + FRAME,
                "--cell": `${cell}px`,
                "--clue": `${L.f}px`,
                gridTemplateColumns: `${L.rw}px ${cell * puzzle.w}px`,
                gridTemplateRows: `${L.ch}px ${cell * puzzle.h}px`,
              } as CSSProperties
            }
            data-puzzle={puzzle.id}
            data-status={status}
          >
            <div className={s.corner} aria-hidden="true">
              <Preview
                puzzle={puzzle}
                grid={grid}
                won={won}
                size={Math.min(64, L.rw - 8, L.ch - 8)}
              />
            </div>
            <div
              className={s.colClues}
              style={{ gridTemplateColumns: `repeat(${puzzle.w}, ${cell}px)` }}
            >
              {clues.cols.map((cl, k) => {
                const idx = colCells(puzzle.w, puzzle.h, k);
                const done = doneClues(
                  cl,
                  idx.map((i) => grid[i]),
                );
                return (
                  <div
                    key={k}
                    className={`${s.colClue} ${k % 5 === 4 && k < puzzle.w - 1 ? s.sepR : ""} ${hlCol === k ? s.hl : ""} ${lesson?.line.kind === "col" && lesson.line.i === k ? s.teachLine : ""} ${flash.cols.includes(k) ? s.flash : ""}`}
                    aria-label={t.colClue(k + 1, cl.join(" ") || "0")}
                    data-col={k}
                  >
                    {(cl.length ? cl : [0]).map((n, j) => (
                      <span
                        key={j}
                        className={
                          (cl.length ? done[j] : done.length === 0)
                            ? s.done
                            : ""
                        }
                      >
                        {n}
                      </span>
                    ))}
                  </div>
                );
              })}
            </div>
            <div
              className={s.rowClues}
              style={{ gridTemplateRows: `repeat(${puzzle.h}, ${cell}px)` }}
            >
              {clues.rows.map((cl, k) => {
                const idx = rowCells(puzzle.w, k);
                const done = doneClues(
                  cl,
                  idx.map((i) => grid[i]),
                );
                return (
                  <div
                    key={k}
                    className={`${s.rowClue} ${k % 5 === 4 && k < puzzle.h - 1 ? s.sepB : ""} ${hlRow === k ? s.hl : ""} ${lesson?.line.kind === "row" && lesson.line.i === k ? s.teachLine : ""} ${flash.rows.includes(k) ? s.flash : ""}`}
                    aria-label={t.rowClue(k + 1, cl.join(" ") || "0")}
                    data-row={k}
                  >
                    {(cl.length ? cl : [0]).map((n, j) => (
                      <span
                        key={j}
                        className={
                          (cl.length ? done[j] : done.length === 0)
                            ? s.done
                            : ""
                        }
                      >
                        {n}
                      </span>
                    ))}
                  </div>
                );
              })}
            </div>
            <div
              ref={cellsEl}
              className={s.cells}
              style={{
                gridTemplateColumns: `repeat(${puzzle.w}, ${cell}px)`,
                gridTemplateRows: `repeat(${puzzle.h}, ${cell}px)`,
              }}
              role="grid"
              aria-label={t.board}
              aria-rowcount={puzzle.h}
              aria-colcount={puzzle.w}
              tabIndex={0}
              onKeyDown={onKey}
              onFocus={() => setKbd(true)}
              onBlur={() => setKbd(false)}
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onCancel}
              onLostPointerCapture={onCancel}
              onPointerLeave={() => setHover(null)}
              onContextMenu={(e) => e.preventDefault()}
              data-grid={grid.join("")}
            >
              {grid.map((v, i) => {
                const r = row(i);
                const cc = col(i);
                const ch = puzzle.pix[i];
                const tgt = lessonCells.has(i);
                const cls = [
                  s.cell,
                  cc % 5 === 4 && cc < puzzle.w - 1 ? s.sepR : "",
                  r % 5 === 4 && r < puzzle.h - 1 ? s.sepB : "",
                  !won && (r === hlRow || cc === hlCol) ? s.hl : "",
                  !won && lessonLine?.has(i) ? s.teachLine : "",
                  tgt
                    ? lesson?.kind === "wrong"
                      ? s.tWrong
                      : isFilled(puzzle, i)
                        ? s.tFill
                        : s.tCross
                    : "",
                  wrong.has(i) ? s.mistake : "",
                  popped.has(i) ? s.pop : "",
                  kbd && cursor === i && !won ? s.cursor : "",
                ].join(" ");
                return (
                  <div
                    key={i}
                    className={cls}
                    data-s={v}
                    data-t={
                      tgt
                        ? lesson?.kind === "wrong"
                          ? "wrong"
                          : isFilled(puzzle, i)
                            ? "fill"
                            : "cross"
                        : undefined
                    }
                    role="gridcell"
                    aria-label={`${t.cell(r + 1, cc + 1)}${v === FILLED ? `, ${t.filled}` : v === CROSSED ? `, ${t.crossed}` : ""}`}
                    style={
                      won
                        ? ({
                            "--pc": ch === "." ? "transparent" : PALETTE[ch],
                            "--d": `${(r + cc) * 28}ms`,
                          } as CSSProperties)
                        : undefined
                    }
                  />
                );
              })}
            </div>
          </div>
        )}
        {banner && puzzle && !race && (
          <div className={s.banner} role="status">
            <span>{t.names[baseId(puzzle)] ?? t.solvedBody}</span>
          </div>
        )}
      </div>
      {race && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}

/** The little picture in the corner: what you've filled so far, in colour once solved. */
function Preview({
  puzzle,
  grid,
  won,
  size,
}: {
  puzzle: Puzzle;
  grid: CellState[];
  won: boolean;
  size: number;
}) {
  if (size < 18) return null;
  return (
    <svg
      viewBox={`0 0 ${puzzle.w} ${puzzle.h}`}
      width={size}
      height={size}
      className={s.preview}
      shapeRendering="crispEdges"
    >
      {grid.map((v, i) =>
        v === FILLED || (won && puzzle.pix[i] !== ".") ? (
          <rect
            key={i}
            x={i % puzzle.w}
            y={Math.floor(i / puzzle.w)}
            width="1"
            height="1"
            fill={won ? PALETTE[puzzle.pix[i]] : "#17485A"}
          />
        ) : null,
      )}
    </svg>
  );
}

function Heart({ on }: { on: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      className={on ? s.heartOn : s.heartOff}
    >
      <path
        d="M12 21 C5 15.5 2 12.4 2 8.6 C2 5.5 4.4 3.2 7.3 3.2 C9.2 3.2 10.9 4.2 12 5.8 C13.1 4.2 14.8 3.2 16.7 3.2 C19.6 3.2 22 5.5 22 8.6 C22 12.4 19 15.5 12 21 Z"
        fill="currentColor"
      />
    </svg>
  );
}
