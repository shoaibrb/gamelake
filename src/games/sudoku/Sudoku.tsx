"use client";

import { HopHide, HopShow, useHopFold } from "../shared/HopFold";
import { useFullFit } from "../shared/useFullFit";
import { SceneBackdrop } from "../shared/SceneBackdrop";
import { TeachButton } from "../shared/TeachButton";
import { EmbedEndBrand } from "../shared/GameShell";
import { EndReportLink } from "../shared/ReportLink";
import { SponsorEndBrand } from "../shared/SponsorMark";
import { PeekBar, SeeBoardButton, useEndPeek } from "../shared/EndPeek";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import { CoachHelp } from "@/games/shared/Coach";
import type { Locale } from "@/lib/i18n";
import { Mascot, type Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import {
  levelFromXp,
  loadProfile,
  nextHatGoal,
  noteTeach,
  recordGame,
  saveProfile,
  type Hat,
  type Profile,
} from "../shared/profile";
import {
  haptic,
  isMuted,
  isMusicOn,
  releaseMusic,
  requestMusic,
  setMuted,
  setMusic,
  sfx,
  unlock,
} from "../shared/sfx";
import { dailyNumber } from "../minesweeper/engine";
import ms from "../minesweeper/minesweeper.module.css";
import {
  boxOf,
  colOf,
  completedUnits,
  dailyPuzzle,
  generate,
  PEERS,
  rowOf,
  teach,
  todayKey,
  type Difficulty,
  type Grid,
  type Lesson,
  type UnitRef,
} from "./engine";
import { suStrings } from "./strings";
import s from "./sudoku.module.css";
import { isDailyDone, takeDailyLink } from "../shared/dailies";
import { useEmbed } from "../shared/EmbedContext";
import type { EndCard } from "../shared/GameShell";
import { EmoteBubble, OnlineBar, OnlineOverlay, RaceCountdown, RaceStrip, useRaceClock } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { HopsBubble } from "../shared/HopsBubble";

type Mode = Difficulty | "daily" | "race";
/** The race puzzle as the table sends it: the givens only, never the solution. */
type RacePub = { givens: Grid };
type Status = "loading" | "playing" | "won" | "lost";

const MAX_MISTAKES = 3;
/** "Teach me" is unlimited; each lesson costs this × the difficulty multiplier. */
const TEACH_COST = 15;
const COMBO_WINDOW_MS = 7000;
const DIFF_MULT: Record<Difficulty, number> = { easy: 1, medium: 2, hard: 4 };
const PAR: Record<Difficulty, number> = { easy: 300, medium: 600, hard: 1000 };
const SAVE_KEY = "gl-su-save";

type Snapshot = { grid: Grid; notes: number[] };
type Save = {
  mode: Mode;
  day: string | null;
  puzzle: Grid;
  solution: Grid;
  grid: Grid;
  notes: number[];
  mistakes: number;
  elapsed: number;
  score: number;
};
type Popup = { id: number; x: number; y: number; text: string; big: boolean };
type EndInfo = { xp: number; hats: Hat[]; leveled: boolean; stars: number };

function fmtTime(sec: number) {
  const m = Math.floor(sec / 60);
  const r = sec % 60;
  return `${m}:${r.toString().padStart(2, "0")}`;
}
function pick<T>(list: T[]) {
  return list[Math.floor(Math.random() * list.length)];
}
function readSave(): Save | null {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    return raw ? (JSON.parse(raw) as Save) : null;
  } catch {
    return null;
  }
}
function writeSave(v: Save | null) {
  try {
    if (v) localStorage.setItem(SAVE_KEY, JSON.stringify(v));
    else localStorage.removeItem(SAVE_KEY);
  } catch {
    /* storage unavailable */
  }
}
function readBest(k: string): number | null {
  try {
    const v = localStorage.getItem(`gl-su-best-${k}`);
    return v ? Number(v) : null;
  } catch {
    return null;
  }
}
function writeBest(k: string, sec: number) {
  try {
    localStorage.setItem(`gl-su-best-${k}`, String(sec));
  } catch {
    /* storage unavailable */
  }
}

const EMPTY: Grid = new Array(81).fill(0);

export function Sudoku({ locale }: { locale: Locale }) {
  const t = suStrings[locale];
  const o = onlineStrings[locale];
  const [mode, setMode] = useState<Mode>("easy");
  const diff: Difficulty = mode === "daily" || mode === "race" ? "medium" : mode;
  const race = mode === "race";
  const embedded = !!useEmbed();
  const [status, setStatus] = useState<Status>("loading");
  const [puzzle, setPuzzle] = useState<Grid>(EMPTY);
  const [solution, setSolution] = useState<Grid>(EMPTY);
  const [grid, setGrid] = useState<Grid>(EMPTY);
  const [notes, setNotes] = useState<number[]>(() => new Array(81).fill(0));
  const [history, setHistory] = useState<Snapshot[]>([]);
  const [sel, setSel] = useState<number>(40);
  const [notesMode, setNotesMode] = useState(false);
  const [mistakes, setMistakes] = useState(0);
  const [wrong, setWrong] = useState<number | null>(null);
  const [flash, setFlash] = useState<Set<number>>(new Set());
  const [placed, setPlaced] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(1);
  const [lesson, setLesson] = useState<(Lesson & { text: string }) | null>(
    null,
  );
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.idle[0]);
  const [popups, setPopups] = useState<Popup[]>([]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [endInfo, setEndInfo] = useState<EndInfo | null>(null);
  const [showEnd, setShowEnd] = useState(false);
  const [peekWin, setPeekWin] = useEndPeek(showEnd);
  const [newBest, setNewBest] = useState(false);
  const [shake, setShake] = useState(false);
  const [muted, setMutedState] = useState(false);
  const [music, setMusicState] = useState(false);
  const [dailyDone, setDailyDone] = useState(false);
  const [copied, setCopied] = useState(false);
  const [phone, setPhone] = useState(false);

  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const cells = useRef<(HTMLButtonElement | null)[]>([]);
  const scoreRef = useRef(0);
  const comboRef = useRef(1);
  const lastPlace = useRef(0);
  const popupId = useRef(0);
  const moodTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const day = useRef<string | null>(null);
  const [raceEnd, setRaceEnd] = useState<EndCard | null>(null);
  const [peekRace, setPeekRace] = useEndPeek(raceEnd);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const raceRound = useRef(0);
  const sentPct = useRef(-1);
  /** The last full grid sent to the table, so the same grid isn't sent twice. */
  const sentGrid = useRef("");
  const beginRef = useRef<(m: Mode) => void>(() => {});

  const say = useCallback(
    (m: Mood, revert = true, text?: string) => {
      setMood(m);
      setQuip(text ?? pick(t.hop[m]));
      if (moodTimer.current) clearTimeout(moodTimer.current);
      if (revert) moodTimer.current = setTimeout(() => setMood("idle"), 2400);
    },
    [t],
  );

  /* ---------- starting a game ---------- */

  const begin = useCallback(
    (m: Mode) => {
      setMode(m);
      setStatus("loading");
      setShowEnd(false);
      setRaceEnd(null);
      setEndInfo(null);
      setNewBest(false);
      setHistory([]);
      setMistakes(0);
      setWrong(null);
      setFlash(new Set());
      setPlaced(null);
      setElapsed(0);
      setScore(0);
      scoreRef.current = 0;
      setCombo(1);
      comboRef.current = 1;
      setLesson(null);
      setNotes(new Array(81).fill(0));
      setSel(40);
      if (m === "race") {
        // an empty grid until the table hands out the puzzle; races are never saved
        setPuzzle(EMPTY);
        setSolution(EMPTY);
        setGrid(EMPTY);
        setStatus("won");
        raceRound.current = 0;
        say("idle", false, t.race.intro);
        return;
      }
      // let the "loading" frame paint before generating (hard can take a moment on phones)
      setTimeout(() => {
        const p = m === "daily" ? dailyPuzzle() : generate(m);
        day.current = m === "daily" ? todayKey() : null;
        setPuzzle(p.puzzle);
        setSolution(p.solution);
        setGrid(p.puzzle.slice());
        setStatus("playing");
        say(
          "idle",
          false,
          m === "daily" ? t.dailyTitle(dailyNumber()) : pick(t.hop.idle),
        );
      }, 30);
    },
    [say, t],
  );
  beginRef.current = begin;

  // ---- race: the table hands out the givens and checks the finished grid ------------------------
  const table = useTable({
    game: "sudoku",
    locale,
    onNoOpponent: () => {
      beginRef.current("medium");
      // after the new puzzle's own greeting
      setTimeout(() => say("happy", false, o.hopSits), 80);
    },
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (!mine) sfx.pop(4);
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
    onReply: (d) => {
      const n = (d as { wrong?: number }).wrong ?? 0;
      say("nervous", false, t.race.wrong(n));
      setShake(true);
      setTimeout(() => setShake(false), 420);
      sfx.unflag();
      haptic([30, 40, 30]);
    },
  });
  // the online card's ×: leave the race for a normal Medium game
  useEffect(() => {
    const back = () => {
      table.leave();
      begin("medium");
    };
    window.addEventListener("gl-online-close", back);
    return () => window.removeEventListener("gl-online-close", back);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [begin]);
  const sayText = useCallback((m: Mood, text: string) => say(m, false, text), [say]);
  const round = useOnlineRound({
    table,
    locale,
    game: "sudoku",
    active: race,
    profile,
    setProfile,
    setEnd: setRaceEnd,
    say: sayText,
    fireworks: () => particles.current?.fireworks(),
  });
  const view = round.view;
  const clock = useRaceClock(table, race);
  const counting = clock.counting;
  const racePub = clock.race?.pub as RacePub | undefined;
  /** Race: this seat may fill squares right now. */
  const raceLive = round.live && !counting;
  // a new race round: the table's givens, nothing else filled in
  useEffect(() => {
    if (!race || !racePub || !view || view.round === raceRound.current) return;
    raceRound.current = view.round;
    setPuzzle(racePub.givens);
    setSolution(EMPTY);
    setGrid(racePub.givens.slice());
    setNotes(new Array(81).fill(0));
    setHistory([]);
    setFlash(new Set());
    setPlaced(null);
    setElapsed(0);
    setSel(40);
    sentPct.current = -1;
    sentGrid.current = "";
    setStatus(view.status === "playing" ? "playing" : "won");
    say("think", false, o.getReady);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, view?.round, racePub]);
  useEffect(() => {
    if (race && clock.running) setElapsed(clock.elapsed);
  }, [race, clock.running, clock.elapsed]);
  useEffect(() => {
    if (race && view?.status === "over") setStatus("won");
  }, [race, view?.status]);
  // left the table (or it closed): back to an empty grid for the next opponent
  useEffect(() => {
    if (race && table.phase !== "live" && raceRound.current !== 0) beginRef.current("race");
  }, [race, table.phase]);
  const wasCounting = useRef(false);
  useEffect(() => {
    if (wasCounting.current && !counting && race && view?.status === "playing") {
      say("happy", false, o.go);
      sfx.flag();
    }
    wasCounting.current = counting;
  }, [counting, race, view?.status, say, o.go]);

  /** Race: report progress, and send the grid to the table once every square is filled. */
  const raceReport = (g: Grid) => {
    const givens = puzzle.filter(Boolean).length;
    const filledNow = g.filter(Boolean).length;
    const pct = Math.min(99, Math.round(((filledNow - givens) / Math.max(1, 81 - givens)) * 100));
    if (pct !== sentPct.current) {
      sentPct.current = pct;
      table.send({ t: "race", d: { pct } });
    }
    const key = g.join("");
    if (filledNow === 81 && key !== sentGrid.current) {
      sentGrid.current = key;
      table.send({ t: "race", d: { grid: g } });
    }
  };

  useEffect(() => {
    setMutedState(isMuted());
    setMusicState(isMusicOn());
    const p = loadProfile();
    setProfile(p);
    setDailyDone(isDailyDone(p, "sudoku"));
    requestMusic();
    const mq = window.matchMedia("(max-width: 640px)");
    setPhone(mq.matches);
    const onMq = () => setPhone(mq.matches);
    mq.addEventListener("change", onMq);
    const sv = readSave();
    const deep = takeDailyLink();
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      begin("race");
      void table.join(code.toUpperCase());
    } else if (sv && (!deep || sv.mode === "daily") && (sv.mode !== "daily" || sv.day === todayKey())) {
      setMode(sv.mode);
      day.current = sv.day;
      setPuzzle(sv.puzzle);
      setSolution(sv.solution);
      setGrid(sv.grid);
      setNotes(sv.notes);
      setMistakes(sv.mistakes);
      setElapsed(sv.elapsed);
      setScore(sv.score);
      scoreRef.current = sv.score;
      setStatus("playing");
    } else begin(deep ? "daily" : "easy");
    return () => {
      mq.removeEventListener("change", onMq);
      releaseMusic();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Timer: only while playing and the tab is visible (the table keeps a race's clock)
  useEffect(() => {
    if (status !== "playing" || race) return;
    const id = setInterval(() => {
      if (!document.hidden) setElapsed((e) => e + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [status, race]);

  // Keep a resumable save (never for races)
  useEffect(() => {
    if (status !== "playing" || race) return;
    writeSave({
      mode,
      day: day.current,
      puzzle,
      solution,
      grid,
      notes,
      mistakes,
      elapsed,
      score,
    });
  }, [status, mode, puzzle, solution, grid, notes, mistakes, elapsed, score, race]);

  useEffect(() => {
    if (combo <= 1) return;
    const id = setTimeout(() => {
      comboRef.current = 1;
      setCombo(1);
    }, COMBO_WINDOW_MS);
    return () => clearTimeout(id);
  }, [combo, score]);

  /* ---------- effects helpers ---------- */

  const centerOf = (i: number) => {
    const el = cells.current[i];
    const st = stage.current;
    if (!el || !st) return { x: 0, y: 0 };
    const a = el.getBoundingClientRect();
    const b = st.getBoundingClientRect();
    return {
      x: a.left - b.left + a.width / 2,
      y: a.top - b.top + a.height / 2,
    };
  };
  const popup = (i: number, text: string, big = false) => {
    const c = centerOf(i);
    const id = ++popupId.current;
    setPopups((p) => [...p.slice(-6), { id, x: c.x, y: c.y, text, big }]);
    setTimeout(() => setPopups((p) => p.filter((x) => x.id !== id)), 900);
  };

  /* ---------- moves ---------- */

  const pushHistory = () =>
    setHistory((h) => [
      ...h.slice(-80),
      { grid: grid.slice(), notes: notes.slice() },
    ]);

  const finish = (won: boolean, finalGrid: Grid) => {
    let final = scoreRef.current;
    let stars = 0;
    if (won) {
      const timeBonus =
        Math.max(0, Math.round((PAR[diff] * 2 - elapsed) * 2)) *
        DIFF_MULT[diff];
      const clean = mistakes === 0 ? 300 * DIFF_MULT[diff] : 0;
      final += 500 * DIFF_MULT[diff] + timeBonus + clean;
      stars =
        mistakes === 0 && elapsed <= PAR[diff]
          ? 3
          : mistakes <= 1 && elapsed <= PAR[diff] * 2
            ? 2
            : 1;
      const key = mode === "daily" ? `daily-${todayKey()}` : mode;
      const prev = readBest(key);
      if (prev === null || elapsed < prev) {
        writeBest(key, elapsed);
        setNewBest(true);
      }
    }
    scoreRef.current = final;
    setScore(final);
    const p = profile ?? loadProfile();
    const r = recordGame(p, {
      won,
      score: final,
      difficulty: `sudoku-${diff}`,
      daily: won && mode === "daily" ? todayKey() : null,
    });
    setProfile({ ...p });
    if (won && mode === "daily") setDailyDone(true);
    setEndInfo({
      xp: r.xpGained,
      hats: r.newHats,
      leveled: r.leveledUp,
      stars,
    });
    setStatus(won ? "won" : "lost");
    writeSave(null);
    void finalGrid;
  };

  const place = (i: number, d: number) => {
    if (status !== "playing" || puzzle[i] || (race && !raceLive)) return;
    unlock();
    if (notesMode && d) {
      if (grid[i]) return;
      pushHistory();
      const n = notes.slice();
      n[i] ^= 1 << (d - 1);
      setNotes(n);
      sfx.tap();
      haptic(5);
      return;
    }
    if (grid[i] === d) return;
    if (race) {
      // only the table knows the solution: no lives or score here, the full grid is checked there
      pushHistory();
      const g = grid.slice();
      g[i] = d;
      const n = notes.slice();
      n[i] = 0;
      for (const p of PEERS[i]) n[p] &= ~(1 << (d - 1));
      setGrid(g);
      setNotes(n);
      setPlaced(i);
      const done = completedUnits(g, i);
      const pt = centerOf(i);
      if (done.length) {
        sfx.cascade(12 * done.length);
        particles.current?.ripple(pt.x, pt.y, 90 + done.length * 30, "#C8F53B");
      } else sfx.pop(3);
      particles.current?.splash(pt.x, pt.y, 0.5);
      haptic(6);
      raceReport(g);
      return;
    }
    if (d !== solution[i]) {
      // wrong: flash red, count a mistake, don't keep it
      const m = mistakes + 1;
      setMistakes(m);
      setWrong(i);
      setTimeout(() => setWrong((w) => (w === i ? null : w)), 700);
      setShake(true);
      setTimeout(() => setShake(false), 420);
      sfx.unflag();
      haptic([30, 40, 30]);
      comboRef.current = 1;
      setCombo(1);
      if (m >= MAX_MISTAKES) {
        sfx.boom();
        say("lost", false);
        finish(false, grid);
        setTimeout(() => setShowEnd(true), 900);
      } else say("nervous", true);
      return;
    }
    pushHistory();
    setLesson(null); // the lesson stays up until a number goes in (a slip keeps it)
    const g = grid.slice();
    g[i] = d;
    const n = notes.slice();
    n[i] = 0;
    for (const p of PEERS[i]) n[p] &= ~(1 << (d - 1));
    setGrid(g);
    setNotes(n);
    setPlaced(i);

    // score + combo
    const now = Date.now();
    const quick = now - lastPlace.current < COMBO_WINDOW_MS;
    lastPlace.current = now;
    const c = quick ? Math.min(8, comboRef.current + 1) : 1;
    comboRef.current = c;
    setCombo(c);
    let gained = 10 * c * DIFF_MULT[diff];
    const done = completedUnits(g, i);
    if (done.length) gained += 50 * done.length * DIFF_MULT[diff];
    scoreRef.current += gained;
    setScore(scoreRef.current);
    popup(i, `+${gained}${c > 1 ? ` ×${c}` : ""}`, done.length > 0 || c >= 4);

    const pt = centerOf(i);
    if (done.length) {
      const f = new Set<number>();
      done.forEach((u) => u.forEach((k) => f.add(k)));
      setFlash(f);
      setTimeout(() => setFlash(new Set()), 900);
      sfx.cascade(12 * done.length);
      particles.current?.splash(pt.x, pt.y, 1.2 + done.length * 0.4);
      particles.current?.ripple(pt.x, pt.y, 90 + done.length * 30, "#C8F53B");
      haptic(18);
      say("happy", true);
    } else {
      sfx.pop(Math.min(8, c));
      particles.current?.splash(pt.x, pt.y, 0.5);
      haptic(6);
      if (c >= 5) say("happy", true, `${t.combo} ×${c}!`);
      else if (Math.random() < 0.12) say("think", true);
    }

    if (g.every((v, k) => v === solution[k])) {
      finish(true, g);
      say("win", false);
      setTimeout(() => {
        sfx.win();
        haptic([20, 40, 20, 40, 60]);
        particles.current?.fireworks();
      }, 350);
      setTimeout(() => setShowEnd(true), 1500);
    }
  };

  const erase = () => {
    const i = sel;
    if (status !== "playing" || puzzle[i] || (!grid[i] && !notes[i]) || (race && !raceLive)) return;
    pushHistory();
    setLesson(null);
    const g = grid.slice();
    const n = notes.slice();
    g[i] = 0;
    n[i] = 0;
    setGrid(g);
    setNotes(n);
    sfx.unflag();
    if (race) raceReport(g);
  };

  const undo = () => {
    if (status !== "playing" || !history.length || (race && !raceLive)) return;
    const last = history[history.length - 1];
    setHistory((h) => h.slice(0, -1));
    setLesson(null);
    setGrid(last.grid);
    setNotes(last.notes);
    sfx.tap();
    if (race) raceReport(last.grid);
  };

  // "Teach me": Hops rings the squares that explain the move, glows the square
  // to fill and says why. The player still makes the move themselves.
  const lessonText = (l: Lesson) => {
    const tt = t.teach;
    const U = (u: UnitRef) => tt.unit(u.kind, u.n);
    switch (l.kind) {
      case "wrong":
        return tt.wrong(l.digit, l.src.length > 0);
      case "last":
        return tt.last(U(l.unit), l.digit);
      case "naked":
        return tt.naked(
          l.parts.map((p) => ({ u: U(p.unit), ds: p.digits })),
          l.digit,
        );
      case "hidden":
        return tt.hidden(U(l.unit), l.digit, l.src.length);
      case "pointing":
        return tt.pointing(
          U(l.from),
          U(l.to),
          l.elim,
          l.unit && U(l.unit),
          l.digit,
        );
      case "pair":
        return tt.pair(
          U(l.in),
          l.digits[0],
          l.digits[1],
          l.unit && U(l.unit),
          l.digit,
        );
      case "reveal":
        return tt.reveal(l.digit);
    }
  };
  const useTeach = () => {
    if (status !== "playing" || race) return;
    unlock();
    const l = teach(grid, solution);
    if (!l) return;
    scoreRef.current = Math.max(
      0,
      scoreRef.current - TEACH_COST * DIFF_MULT[diff],
    );
    setScore(scoreRef.current);
    const text = lessonText(l);
    setLesson({ ...l, text });
    setProfile(noteTeach(profile));
    setSel(l.cell);
    setNotesMode(false);
    say("think", false, text);
    sfx.flag();
    cells.current[l.cell]?.scrollIntoView({
      block: "nearest",
      behavior: "smooth",
    });
  };
  const lessonCls = (i: number) => {
    if (!lesson) return "";
    if (i === lesson.cell) return s.teachCell;
    if (lesson.src.includes(i)) return s.teachSrc;
    if (
      (lesson.kind === "pointing" || lesson.kind === "pair") &&
      lesson.pair.includes(i)
    )
      return s.teachPair;
    if (lesson.area.includes(i)) return s.teachArea;
    return "";
  };
  const ghost = (i: number) =>
    lesson?.kind === "pointing" && lesson.pair.includes(i)
      ? String(lesson.elim)
      : lesson?.kind === "pair" && lesson.pair.includes(i)
        ? lesson.digits.join(" ")
        : null;

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const r = rowOf(sel);
    const c = colOf(sel);
    let next = sel;
    if (e.key === "ArrowRight") next = r * 9 + ((c + 1) % 9);
    else if (e.key === "ArrowLeft") next = r * 9 + ((c + 8) % 9);
    else if (e.key === "ArrowDown") next = ((r + 1) % 9) * 9 + c;
    else if (e.key === "ArrowUp") next = ((r + 8) % 9) * 9 + c;
    else if (/^[1-9]$/.test(e.key)) {
      place(sel, Number(e.key));
      e.preventDefault();
      return;
    } else if (e.key === "Backspace" || e.key === "Delete" || e.key === "0") {
      erase();
      e.preventDefault();
      return;
    } else if (e.key === "n" || e.key === "N") {
      setNotesMode((v) => !v);
      return;
    } else if ((e.key === "z" || e.key === "Z") && (e.ctrlKey || e.metaKey)) {
      undo();
      e.preventDefault();
      return;
    } else return;
    e.preventDefault();
    setSel(next);
    cells.current[next]?.focus();
  };

  const share = async () => {
    if (!profile) return;
    const text = t.shareText(
      dailyNumber(),
      t[diff],
      fmtTime(elapsed),
      score,
      mistakes,
      profile.dailyStreak,
    );
    try {
      if (navigator.share) await navigator.share({ text });
      else {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1600);
      }
    } catch {
      /* cancelled */
    }
  };

  const chooseHat = (h: Hat) => {
    if (!profile) return;
    const p = { ...profile, hat: h };
    saveProfile(p);
    setProfile(p);
  };

  /* ---------- derived ---------- */

  const remaining = useMemo(() => {
    const out = new Array(10).fill(9);
    grid.forEach((v) => v && out[v]--);
    return out;
  }, [grid]);
  const selDigit = grid[sel];
  const filled = grid.filter(Boolean).length;
  const givens = puzzle.filter(Boolean).length;
  const progress =
    status === "loading"
      ? 0
      : Math.round(((filled - givens) / Math.max(1, 81 - givens)) * 100);
  const lvl = levelFromXp(profile?.xp ?? 0);
  const hat = profile?.hat ?? "none";
  const goal = profile ? nextHatGoal(profile, locale) : null;
  const ended = status === "won" || status === "lost";
  const hideGrid = race && (counting || table.phase !== "live");
  const modeList: Mode[] = ["easy", "medium", "hard", "daily", ...onlineMode(table, embedded, "race", o.race).map((x) => x.id as Mode)];

  // full screen: shrink the whole game to fit when it is a little taller than the screen
  const fullFitRef = useRef<HTMLDivElement>(null);
  useFullFit(fullFitRef);
  const [hopOff, toggleHop] = useHopFold();

  return (
    <div ref={fullFitRef} data-gl-fit data-gl-frame className={`${ms.root} ${s.root}`} data-hop-off={hopOff || undefined}>
      {/* ---- Top: mode + stats ---- */}
      <div className={ms.top}>
        <div className={ms.seg} role="group" aria-label={t.difficulty}>
          {modeList.map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              className={`${ms.segBtn} ${m === "daily" ? ms.segDaily : ""}`}
              onClick={() => {
                if (race && m !== "race") table.leave();
                if (m === "race") table.setProblem(null);
                begin(m);
              }}
            >
              {m === "daily" ? (
                <>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <rect x="4" y="5" width="16" height="15" rx="3" />
                    <path d="M8 3 V7 M16 3 V7 M4 10 H20" />
                  </svg>
                  {t.daily}
                  {dailyDone && <span className={ms.dot} aria-hidden="true" />}
                </>
              ) : m === "race" ? (
                o.race
              ) : (
                t[m]
              )}
            </button>
          ))}
        </div>
        <div className={ms.stats}>
          <HopShow locale={locale} onClick={toggleHop} />
          {!race && <span className={`${ms.stat} ${s.lives}`} title={t.mistakes}>
            <span className="sr-only">{t.mistakes}: </span>
            {Array.from({ length: MAX_MISTAKES }, (_, k) => (
              <Heart key={k} lost={k < mistakes} />
            ))}
          </span>}
          <span className={ms.stat} title={t.time}>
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
            <span className="sr-only">{t.time}: </span>
            <b>{fmtTime(elapsed)}</b>
          </span>
          {!race && <span
            className={`${ms.stat} ${ms.scoreStat} ${combo > 1 ? ms.comboHot : ""}`}
            title={t.score}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 2 l2.9 6.3 6.9 .7 -5.2 4.6 1.5 6.8 -6.1 -3.5 -6.1 3.5 1.5 -6.8 -5.2 -4.6 6.9 -.7 z" />
            </svg>
            <span className="sr-only">{t.score}: </span>
            <b>{score.toLocaleString()}</b>
            {combo > 1 && <em className={ms.comboTag}>×{combo}</em>}
          </span>}
        </div>
      </div>

      {/* ---- Hops ---- */}
      <div className={`${ms.hopRow} ${s.hop}`} data-hop-row>
        <Mascot mood={mood} size={phone ? 34 : 42} hat={hat} />
        <HopsBubble text={quip} more={t.moreBtn} />
        <div className={ms.playerStrip}>
          {!race && <TeachButton label={t.teachBtn} teach={{ onClick: useTeach, disabled: status !== "playing" }} />}
          <span className={ms.levelPill}>
            {t.level} <b>{lvl.level}</b>
          </span>
          <span className={ms.xpBar} aria-hidden="true">
            <span
              style={{ width: `${Math.round((lvl.into / lvl.need) * 100)}%` }}
            />
          </span>
          {profile && profile.streak > 1 && (
            <span className={ms.streakPill} title={t.streak}>
              🔥 {profile.streak}
            </span>
          )}
          <HopHide locale={locale} onClick={toggleHop} />
        </div>
      </div>

      {/* ---- The lake ---- */}
      <div
        ref={stage}
        className={`${ms.stage} ${s.stage} ${shake ? ms.shake : ""}`}
      >
        <div className={ms.water} aria-hidden="true">
          <SceneBackdrop scene="sudoku" />
        </div>
        <div className={ms.progress} aria-hidden="true">
          <span style={{ width: `${progress}%` }} />
        </div>
        <div
          className={`${s.board} ${status === "loading" ? s.loading : ""}`}
          style={hideGrid ? { filter: "blur(10px)" } : undefined}
          aria-hidden={hideGrid || undefined}
          role="grid"
          aria-label="Sudoku"
          aria-rowcount={9}
          aria-colcount={9}
          onKeyDown={onKey}
        >
          {Array.from({ length: 9 }, (_, b) => (
            <div
              key={b}
              className={s.island}
              role="presentation"
              style={{ "--b": b } as CSSProperties}
            >
              {Array.from({ length: 9 }, (_, k) => {
                const i =
                  (Math.floor(b / 3) * 3 + Math.floor(k / 3)) * 9 +
                  (b % 3) * 3 +
                  (k % 3);
                const v = grid[i];
                const given = !!puzzle[i];
                // during a lesson, the lesson's own highlights replace the peer tint
                const peer =
                  !lesson &&
                  i !== sel &&
                  (rowOf(i) === rowOf(sel) ||
                    colOf(i) === colOf(sel) ||
                    boxOf(i) === boxOf(sel));
                const same = !!selDigit && v === selDigit && i !== sel;
                const state =
                  wrong === i
                    ? "wrong"
                    : i === sel
                      ? "sel"
                      : same
                        ? "same"
                        : peer
                          ? "peer"
                          : undefined;
                return (
                  <button
                    key={i}
                    ref={(el) => {
                      cells.current[i] = el;
                    }}
                    type="button"
                    role="gridcell"
                    tabIndex={i === sel ? 0 : -1}
                    aria-selected={i === sel}
                    aria-label={t.cell(
                      rowOf(i) + 1,
                      colOf(i) + 1,
                      v ? String(v) : t.empty,
                    )}
                    className={`${s.cell} ${given ? s.given : v ? s.mine : ""} ${flash.has(i) ? s.flash : ""} ${placed === i ? s.placed : ""} ${lessonCls(i)}`}
                    data-state={state}
                    style={
                      flash.has(i)
                        ? ({
                            "--fd": `${(rowOf(i) + colOf(i)) * 22}ms`,
                          } as CSSProperties)
                        : undefined
                    }
                    onPointerDown={() => {
                      unlock();
                      setSel(i);
                      if (!ended) sfx.tap();
                    }}
                    onClick={() => setSel(i)}
                  >
                    {v ? (
                      <span className={s.digit} key={`${i}-${v}`}>
                        {v}
                      </span>
                    ) : ghost(i) ? (
                      <span className={s.ghost} aria-hidden="true">
                        {ghost(i)}
                      </span>
                    ) : notes[i] ? (
                      <span className={s.notes} aria-hidden="true">
                        {Array.from({ length: 9 }, (_, d) => (
                          <span
                            key={d}
                            className={
                              selDigit === d + 1 ? s.noteHot : undefined
                            }
                          >
                            {notes[i] & (1 << d) ? d + 1 : ""}
                          </span>
                        ))}
                      </span>
                    ) : null}
                    {wrong === i && <span className={s.wrongMark}>✕</span>}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
        {status === "loading" && (
          <div className={s.spinner} aria-hidden="true" />
        )}
        <Particles ref={particles} />
        <div className={ms.popups} aria-hidden="true">
          {popups.map((p) => (
            <span
              key={p.id}
              className={`${ms.popup} ${p.big ? ms.popupBig : ""}`}
              style={{ left: p.x, top: p.y }}
            >
              {p.text}
            </span>
          ))}
        </div>

        {race &&
          !raceEnd &&
          (table.phase !== "live" ? (
            <OnlineOverlay table={table} locale={locale} game="sudoku" />
          ) : (
            <RaceCountdown table={table} locale={locale} game="sudoku" />
          ))}
        {race && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
        {race && raceEnd && profile && peekRace && (
          <PeekBar floating locale={locale} onBack={() => setPeekRace(false)} primary={raceEnd.primary} />
        )}
        {race && raceEnd && profile && !peekRace && (
          <div className={`${ms.end} ${ms.endSheet}`} role="dialog" aria-label={raceEnd.title}>
            <div className={`${ms.card} ${ms.endCard}`} data-result={raceEnd.result === "won" ? "won" : "lost"}>
              <Mascot
                mood={raceEnd.result === "won" ? "win" : raceEnd.result === "lost" ? "lost" : "think"}
                size={40}
                hat={hat}
              />
              <h2 className={ms.endTitle}>{raceEnd.title}</h2>
              {raceEnd.body && <p className={ms.endBody}>{raceEnd.body}</p>}
              <div className={ms.endGrid}>
                {raceEnd.cells.map((c) => (
                  <span key={c.label}>
                    <small>{c.label}</small>
                    <b>{c.value}</b>
                  </span>
                ))}
              </div>
              <div className={ms.badges}>
                <span className={ms.xpBadge}>{t.xpGained(raceEnd.xp)}</span>
                {raceEnd.leveled && <span className={ms.hotBadge}>{t.levelUp(lvl.level)}</span>}
                {raceEnd.hats.length > 0 && <span className={ms.hatBadge}>{t.newHat}</span>}
              </div>
              <div className={ms.endActions}>
                {raceEnd.secondary && (
                  <button type="button" className={ms.ghost} onClick={raceEnd.secondary.onClick}>
                    {raceEnd.secondary.label}
                  </button>
                )}
                <button type="button" className={ms.play} onClick={raceEnd.primary.onClick} autoFocus>
                  {raceEnd.primary.label}
                </button>
              </div>
              <SeeBoardButton locale={locale} onClick={() => setPeekRace(true)} />
              <SponsorEndBrand locale={locale} />
            </div>
          </div>
        )}
        {!race && showEnd && profile && endInfo && peekWin && (
          <PeekBar floating locale={locale} onBack={() => setPeekWin(false)} primary={{ label: mode === "daily" && status === "won" ? t.next : t.playAgain, onClick: () => begin(mode === "daily" && status === "won" ? "medium" : mode) }} />
        )}
        {!race && showEnd && profile && endInfo && !peekWin && (
          <div
            className={`${ms.end} ${ms.endSheet}`}
            role="dialog"
            aria-label={status === "won" ? t.won : t.lost}
          >
            <div className={`${ms.card} ${ms.endCard}`} data-result={status}>
              <Mascot
                mood={status === "won" ? "win" : "lost"}
                size={40}
                hat={hat}
              />
              <h2 className={ms.endTitle}>
                {status === "won" ? t.won : t.lost}
              </h2>
              {status === "won" ? (
                <div
                  className={ms.starsRow}
                  aria-label={`${t.stars}: ${endInfo.stars}`}
                >
                  {[1, 2, 3].map((k) => (
                    <svg
                      key={k}
                      width="34"
                      height="34"
                      viewBox="0 0 24 24"
                      className={k <= endInfo.stars ? ms.starOn : ms.starOff}
                      style={{ animationDelay: `${k * 160}ms` }}
                      aria-hidden="true"
                    >
                      <path
                        d="M12 2 l2.9 6.3 6.9 .7 -5.2 4.6 1.5 6.8 -6.1 -3.5 -6.1 3.5 1.5 -6.8 -5.2 -4.6 6.9 -.7 z"
                        fill="currentColor"
                      />
                    </svg>
                  ))}
                </div>
              ) : (
                <p className={ms.endBody}>{t.lostBody}</p>
              )}
              <div className={ms.endGrid}>
                <span>
                  <small>{t.score}</small>
                  <b>{score.toLocaleString()}</b>
                </span>
                <span>
                  <small>{t.time}</small>
                  <b>{fmtTime(elapsed)}</b>
                </span>
                <span>
                  <small>{t.mistakes}</small>
                  <b>
                    {mistakes}/{MAX_MISTAKES}
                  </b>
                </span>
              </div>
              <div className={ms.badges}>
                <span className={ms.xpBadge}>{t.xpGained(endInfo.xp)}</span>
                {endInfo.leveled && (
                  <span className={ms.hotBadge}>{t.levelUp(lvl.level)}</span>
                )}
                {newBest && <span className={ms.hotBadge}>{t.newBest}</span>}
                {endInfo.hats.length > 0 && (
                  <span className={ms.hatBadge}>{t.newHat}</span>
                )}
              </div>
              {profile.hats.length > 1 && (
                <div
                  className={ms.hatPicker}
                  role="group"
                  aria-label={t.newHat}
                >
                  {profile.hats.map((h) => (
                    <button
                      key={h}
                      type="button"
                      aria-pressed={hat === h}
                      className={ms.hatBtn}
                      onClick={() => chooseHat(h)}
                      title={t.hats[h]}
                      aria-label={t.hats[h]}
                    >
                      <Mascot mood="idle" size={40} hat={h} />
                    </button>
                  ))}
                </div>
              )}
              {goal && <p className={ms.nextHat}>{t.nextHat(goal)}</p>}
              <div className={ms.endActions}>
                {mode === "daily" && status === "won" && (
                  <button type="button" className={ms.ghost} onClick={share}>
                    {copied ? t.copied : t.share}
                  </button>
                )}
                <button
                  type="button"
                  className={ms.play}
                  onClick={() =>
                    begin(
                      mode === "daily" && status === "won" ? "medium" : mode,
                    )
                  }
                  autoFocus
                >
                  {mode === "daily" && status === "won" ? t.next : t.playAgain}
                </button>
              </div>
              <SeeBoardButton locale={locale} onClick={() => setPeekWin(true)} />
              <SponsorEndBrand locale={locale} />
              <EndReportLink locale={locale} />
              <EmbedEndBrand locale={locale} />
            </div>
          </div>
        )}
      </div>

      {race && (
        <div className={s.raceBox}>
          <RaceStrip table={table} locale={locale} />
        </div>
      )}

      {/* ---- Number pad ---- */}
      <div className={s.pad} role="group" aria-label={t.numberPad}>
        {Array.from({ length: 9 }, (_, k) => {
          const d = k + 1;
          const left = remaining[d];
          return (
            <button
              key={d}
              type="button"
              className={`${s.key} ${notesMode ? s.keyNotes : ""} ${selDigit === d ? s.keyHot : ""}`}
              disabled={left <= 0 || ended || status === "loading" || (race && !raceLive)}
              aria-label={t.remaining(d, left)}
              onClick={() => place(sel, d)}
            >
              <b>{d}</b>
              <small>{left > 0 ? left : "✓"}</small>
            </button>
          );
        })}
      </div>

      {/* ---- Tools ---- */}
      <div className={s.tools}>
        <button
          type="button"
          className={s.tool}
          onClick={undo}
          disabled={!history.length || ended}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M9 14 L4 9 L9 4 M4 9 H14 a6 6 0 0 1 0 12 H10" />
          </svg>
          {t.undo}
        </button>
        <button
          type="button"
          className={s.tool}
          onClick={erase}
          disabled={ended}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 20 H8 L3.5 15.5 a2 2 0 0 1 0 -2.8 L12.7 3.5 a2 2 0 0 1 2.8 0 L20.5 8.5 a2 2 0 0 1 0 2.8 L12 20 M8 10 L15 17" />
          </svg>
          {t.erase}
        </button>
        <button
          type="button"
          className={`${s.tool} ${notesMode ? s.toolOn : ""}`}
          aria-pressed={notesMode}
          onClick={() => setNotesMode((v) => !v)}
          disabled={ended}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 20 L8 19 L19 8 a2.1 2.1 0 0 0 -3 -3 L5 16 Z M14 7 L17 10" />
          </svg>
          {t.notes}
          <i className={s.toggle} aria-hidden="true">
            {notesMode ? "ON" : "OFF"}
          </i>
        </button>
        
        
        {!race && <button
          type="button"
          className={`${ms.newBtn} ${s.newBtn}`}
          onClick={() => begin(mode)}
        >
          {t.newGame}
        </button>}
      </div>
      {race && (
        <div className={s.raceBox}>
          <OnlineBar table={table} locale={locale} showTurn={false} />
        </div>
      )}

      <div className={ms.footerRow}>
        <p className={ms.hint}>
          <CoachHelp />
          {race ? t.race.help : mode === "daily" && dailyDone && status !== "playing"
            ? t.dailyDone
            : t.help}
        </p>
        <div className={ms.audio}>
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
        </div>
      </div>
    </div>
  );
}

function Heart({ lost }: { lost: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      className={lost ? s.heartLost : s.heart}
      aria-hidden="true"
    >
      <path
        d="M12 21 C5 16 2 12.5 2 8.6 A5 5 0 0 1 12 6 A5 5 0 0 1 22 8.6 C22 12.5 19 16 12 21 Z"
        fill="currentColor"
      />
      {!lost && (
        <path
          d="M6.5 7.5 a2.5 2.5 0 0 1 3 -1.4"
          stroke="#FFFFFF"
          strokeOpacity=".6"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
        />
      )}
    </svg>
  );
}
