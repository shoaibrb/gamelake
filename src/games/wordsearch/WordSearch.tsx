"use client";


import { HintIcon } from "../shared/HintIcon";
import { ClockIcon, GameShell, Stat } from "../shared/GameShell";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import type { Locale } from "@/lib/i18n";
import { gameName } from "@/lib/gameNames";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import {
  loadProfile,
  noteTeach,
  recordGame,
  type Hat,
  type Profile,
} from "../shared/profile";
import { haptic, unlock } from "../shared/sfx";
import { wsSfx } from "./audio";
import { dailyNumber } from "../minesweeper/engine";
import ms from "../minesweeper/minesweeper.module.css";
import {
  dailyPuzzle,
  generate,
  lineCells,
  matchWord,
  snapLine,
  teach,
  todayKey,
  type Difficulty,
  type Lesson,
  type Puzzle,
} from "./engine";
import { wsStrings, wsTeach } from "./strings";
import { kidsPic, kidsThemes, smallGridThemes } from "./kidsThemes";
import { xmasThemes } from "./xmasThemes";
import { nyThemes } from "./nyThemes";
import { valThemes } from "./valThemes";
import s from "./wordsearch.module.css";
import { isDailyDone, takeDailyLink } from "../shared/dailies";
import { useEmbed } from "../shared/EmbedContext";
import type { EndCard } from "../shared/GameShell";
import { EmoteBubble, OnlineBar, OnlineOverlay, RaceCountdown, RaceStrip, useRaceClock } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";

type Mode = Difficulty | "daily" | "race";

/** The race grid as the table sends it: letters and the words to find, but not where they are. */
type RacePub = { size: number; letters: string[]; words: string[]; theme: { id: string; name: string } };
/** A race puzzle: a word's cells stay empty until this player finds it. */
const fromRace = (r: RacePub): Puzzle => ({
  size: r.size,
  letters: r.letters,
  words: r.words.map((word) => ({ word, cells: [] })),
  theme: r.theme,
});
/** Nothing to look at while waiting for someone to race. */
const blank = (): Puzzle => ({ size: 10, letters: new Array(100).fill(""), words: [], theme: { id: "", name: "" } });

const HINTS_PER_GAME = 3;
const COMBO_WINDOW_MS = 9000;
const DIFF_MULT: Record<Difficulty, number> = { easy: 1, medium: 2, hard: 4, expert: 6, kids1: 1, kids2: 1 };
const PAR: Record<Difficulty, number> = { easy: 90, medium: 180, hard: 300, expert: 480, kids1: 60, kids2: 100 };
/**
 * The variation pages: "hard" (Hard Word Search: Hard and Expert) and "kids" (Word Search for
 * Kids: 6 × 6 and 8 × 8 with pictures). Each keeps its own saved game; no Daily or race there.
 */
export type WsVariant = "hard" | "kids" | "xmas" | "ny" | "val";
const LEVELS: Record<WsVariant, Difficulty[]> = { hard: ["hard", "expert"], kids: ["kids1", "kids2"], xmas: ["easy", "medium", "hard"], ny: ["easy", "medium", "hard"], val: ["easy", "medium", "hard"] };
/** Names of the levels only the variation pages have. */
const EXPERT: Record<Locale, string> = { en: "Expert", es: "Experto", pt: "Expert", tr: "Uzman", fr: "Expert", de: "Experte", it: "Esperto", pl: "Ekspert", nl: "Expert", sv: "Expert", ja: "エキスパート", ko: "전문가" };
const KIDS_LABEL: Record<"kids1" | "kids2", string> = { kids1: "6 × 6", kids2: "8 × 8" };
/** Highlighter colours for found words (translucent over the letters). */
/** Watercolour washes for found words (Botanical Field Notes): sage, rose, ochre, lavender, sky, peach … */
const INKS = [
  "#8FB996",
  "#E8A3A8",
  "#E7C46B",
  "#B9A6D9",
  "#9CC6DE",
  "#F2B38A",
  "#A7C98A",
  "#D9A0C8",
  "#7FB8B0",
  "#E6B07A",
  "#B7B7E3",
  "#C9D98A",
];

type Save = {
  mode: Mode;
  day: string | null;
  locale: Locale;
  puzzle: Puzzle;
  found: boolean[];
  elapsed: number;
  score: number;
  hints: number;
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
function store<T>(key: string, v?: T | null): T | null {
  try {
    if (v === undefined) {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : null;
    }
    if (v === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(v));
  } catch {
    /* storage unavailable */
  }
  return null;
}

export function WordSearch({ locale, variant }: { locale: Locale; variant?: WsVariant }) {
  const t = wsStrings[locale];
  const SAVE_KEY = variant ? `gl-ws-save-${variant}` : "gl-ws-save";
  const kids = variant === "kids";
  const o = onlineStrings[locale];
  const [mode, setMode] = useState<Mode>("easy");
  const diff: Difficulty = mode === "daily" || mode === "race" ? "medium" : mode;
  const race = mode === "race";
  const embedded = !!useEmbed();
  const [puzzle, setPuzzle] = useState<Puzzle | null>(null);
  const [found, setFound] = useState<boolean[]>([]);
  const [order, setOrder] = useState<number[]>([]);
  const [sel, setSel] = useState<number[]>([]);
  const [pending, setPending] = useState<number | null>(null);
  const [miss, setMiss] = useState<number[] | null>(null);
  const [focus, setFocus] = useState(0);
  const [status, setStatus] = useState<"playing" | "won">("playing");
  const [elapsed, setElapsed] = useState(0);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(1);
  const [hints, setHints] = useState(HINTS_PER_GAME);
  const [hintCell, setHintCell] = useState<number | null>(null);
  /** "Teach me": the word Hops picked and how to spot it; goes when that word is found. */
  const [lesson, setLesson] = useState<(Lesson & { text: string }) | null>(null);
  const [justFound, setJustFound] = useState<number | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.idle[0]);
  const [popups, setPopups] = useState<Popup[]>([]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [endInfo, setEndInfo] = useState<EndInfo | null>(null);
  const [showEnd, setShowEnd] = useState(false);
  const [newBest, setNewBest] = useState(false);
  const [dailyDone, setDailyDone] = useState(false);

  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const board = useRef<HTMLDivElement>(null);
  const drag = useRef<{ start: number; id: number; moved: boolean } | null>(
    null,
  );
  const scoreRef = useRef(0);
  const comboRef = useRef(1);
  const lastFind = useRef(0);
  const popupId = useRef(0);
  const moodTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const day = useRef<string | null>(null);
  const lastSent = useRef<number[] | null>(null);

  const [raceEnd, setRaceEnd] = useState<EndCard | null>(null);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const raceRound = useRef(0);
  const onReply = useRef<(d: unknown) => void>(() => {});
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

  const begin = useCallback(
    (m: Mode) => {
      if (m === "race") {
        // a blank grid until the table hands out the puzzle; races are never saved
        setMode("race");
        setPuzzle(blank());
        setFound([]);
        setOrder([]);
        setSel([]);
        setPending(null);
        setStatus("won");
        setElapsed(0);
        setScore(0);
        setHintCell(null);
        setLesson(null);
        setShowEnd(false);
        setRaceEnd(null);
        raceRound.current = 0;
        say("idle", false, t.race.intro);
        return;
      }
      const p =
        m === "daily"
          ? dailyPuzzle(locale)
          : m === "kids1"
            ? generate(locale, m, Math.random, undefined, smallGridThemes(locale))
            : m === "kids2"
              ? generate(locale, m, Math.random, undefined, kidsThemes[locale])
              : variant === "xmas"
                ? generate(locale, m, Math.random, undefined, xmasThemes[locale])
                : variant === "ny"
                  ? generate(locale, m, Math.random, undefined, nyThemes[locale])
                  : variant === "val"
                    ? generate(locale, m, Math.random, undefined, valThemes[locale])
                    : generate(locale, m);
      day.current = m === "daily" ? todayKey() : null;
      setMode(m);
      setPuzzle(p);
      setFound(p.words.map(() => false));
      setOrder([]);
      setSel([]);
      setPending(null);
      setStatus("playing");
      setElapsed(0);
      setScore(0);
      scoreRef.current = 0;
      setCombo(1);
      comboRef.current = 1;
      setHints(HINTS_PER_GAME);
      setHintCell(null);
      setLesson(null);
      setShowEnd(false);
      setEndInfo(null);
      setNewBest(false);
      setRaceEnd(null);
      say(
        "idle",
        false,
        m === "daily"
          ? `${t.dailyTitle(dailyNumber())}: ${p.theme.name}`
          : pick(t.hop.idle),
      );
    },
    [locale, say, t],
  );
  beginRef.current = begin;

  // ---- race: the table hands out the grid and checks every find ---------------------------------
  const table = useTable({
    game: "wordsearch",
    locale,
    onNoOpponent: () => {
      beginRef.current("medium");
      say("happy", false, o.hopSits);
    },
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (!mine) wsSfx.pop(4);
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
    onReply: (d) => onReply.current(d),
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
    game: "wordsearch",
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
  /** Finds the table has confirmed for this seat (with where they are). */
  const mineFound = view?.race?.mine as { k: number; cells: number[] }[] | undefined;
  // a new race round: the table's grid, nothing found yet
  useEffect(() => {
    if (!race || !racePub || !view || view.round === raceRound.current) return;
    raceRound.current = view.round;
    const p = fromRace(racePub);
    for (const f of mineFound ?? []) if (p.words[f.k]) p.words[f.k].cells = f.cells;
    setPuzzle(p);
    setFound(p.words.map((_, k) => !!mineFound?.some((f) => f.k === k)));
    setOrder((mineFound ?? []).map((f) => f.k));
    setSel([]);
    setPending(null);
    setElapsed(0);
    setStatus(view.status === "playing" ? "playing" : "won");
    say("think", false, o.getReady);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, view?.round, racePub]);
  // back after a dropped connection: the table's finds are the truth
  useEffect(() => {
    if (!race || !mineFound || !puzzle || mineFound.length <= order.length) return;
    const p = { ...puzzle, words: puzzle.words.map((w) => ({ ...w })) };
    for (const f of mineFound) if (p.words[f.k]) p.words[f.k].cells = f.cells;
    setPuzzle(p);
    setFound(p.words.map((_, k) => mineFound.some((f) => f.k === k)));
    setOrder(mineFound.map((f) => f.k));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, mineFound?.length]);
  useEffect(() => {
    if (race && clock.running) setElapsed(clock.elapsed);
  }, [race, clock.running, clock.elapsed]);
  useEffect(() => {
    if (race && view?.status === "over") {
      setStatus("won");
      setSel([]);
      setPending(null);
    }
  }, [race, view?.status]);
  // left the table (or it closed): back to a blank grid for the next opponent
  useEffect(() => {
    if (race && table.phase !== "live" && raceRound.current !== 0) beginRef.current("race");
  }, [race, table.phase]);
  const wasCounting = useRef(false);
  useEffect(() => {
    if (wasCounting.current && !counting && race && view?.status === "playing") {
      say("happy", false, o.go);
      wsSfx.flag();
    }
    wasCounting.current = counting;
  }, [counting, race, view?.status, say, o.go]);

  useEffect(() => {
    const p = loadProfile();
    setProfile(p);
    setDailyDone(isDailyDone(p, "wordsearch"));
    const sv = store<Save>(SAVE_KEY);
    const deep = takeDailyLink();
    const code = variant ? null : new URLSearchParams(window.location.search).get("table");
    if (variant) {
      if (sv && sv.locale === locale && (LEVELS[variant] as Mode[]).includes(sv.mode)) {
        setMode(sv.mode);
        day.current = null;
        setPuzzle(sv.puzzle);
        setFound(sv.found);
        setOrder(sv.found.map((f, k) => (f ? k : -1)).filter((k) => k >= 0));
        setElapsed(sv.elapsed);
        setScore(sv.score);
        scoreRef.current = sv.score;
        setHints(sv.hints);
      } else begin(LEVELS[variant][0]);
    } else if (code) {
      begin("race");
      void table.join(code.toUpperCase());
    } else if (
      sv &&
      (!deep || sv.mode === "daily") &&
      sv.locale === locale &&
      (sv.mode !== "daily" || sv.day === todayKey())
    ) {
      setMode(sv.mode);
      day.current = sv.day;
      setPuzzle(sv.puzzle);
      setFound(sv.found);
      setOrder(sv.found.map((f, k) => (f ? k : -1)).filter((k) => k >= 0));
      setElapsed(sv.elapsed);
      setScore(sv.score);
      scoreRef.current = sv.score;
      setHints(sv.hints);
    } else begin(deep ? "daily" : "easy");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (status !== "playing" || !puzzle || race) return;
    const id = setInterval(() => {
      if (!document.hidden) setElapsed((e) => e + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [status, puzzle, race]);

  useEffect(() => {
    if (status !== "playing" || !puzzle || race) return;
    store<Save>(SAVE_KEY, {
      mode,
      day: day.current,
      locale,
      puzzle,
      found,
      elapsed,
      score,
      hints,
    });
  }, [status, mode, locale, puzzle, found, elapsed, score, hints, race, SAVE_KEY]);

  useEffect(() => {
    if (combo <= 1) return;
    const id = setTimeout(() => {
      comboRef.current = 1;
      setCombo(1);
    }, COMBO_WINDOW_MS);
    return () => clearTimeout(id);
  }, [combo, score]);

  // full screen: shrink the whole game to fit when it is a little taller than the screen
  if (!puzzle) return <div data-gl-wait="" style={{ minHeight: 480 }} />;
  const size = puzzle.size;

  /* ---------- geometry ---------- */

  const cellAt = (clientX: number, clientY: number) => {
    const r = board.current!.getBoundingClientRect();
    return {
      row: ((clientY - r.top) / r.height) * size,
      col: ((clientX - r.left) / r.width) * size,
    };
  };
  const centerOf = (i: number) => {
    const b = board.current?.getBoundingClientRect();
    const st = stage.current?.getBoundingClientRect();
    if (!b || !st) return { x: 0, y: 0 };
    return {
      x: b.left - st.left + ((i % size) + 0.5) * (b.width / size),
      y: b.top - st.top + (Math.floor(i / size) + 0.5) * (b.height / size),
    };
  };
  const popup = (i: number, text: string, big = false) => {
    const c = centerOf(i);
    const id = ++popupId.current;
    setPopups((p) => [...p.slice(-6), { id, x: c.x, y: c.y, text, big }]);
    setTimeout(() => setPopups((p) => p.filter((x) => x.id !== id)), 900);
  };

  /* ---------- game logic ---------- */

  const finish = () => {
    let final = scoreRef.current;
    const timeBonus =
      Math.max(0, Math.round((PAR[diff] * 2 - elapsed) * 3)) * DIFF_MULT[diff];
    const clean = hints === HINTS_PER_GAME ? 200 * DIFF_MULT[diff] : 0;
    final += 400 * DIFF_MULT[diff] + timeBonus + clean;
    const stars =
      hints === HINTS_PER_GAME && elapsed <= PAR[diff]
        ? 3
        : elapsed <= PAR[diff] * 2
          ? 2
          : 1;
    const key = `gl-ws-best-${mode === "daily" ? `daily-${todayKey()}` : mode}`;
    const prev = store<number>(key);
    if (prev === null || elapsed < prev) {
      store(key, elapsed);
      setNewBest(true);
    }
    scoreRef.current = final;
    setScore(final);
    const p = profile ?? loadProfile();
    const r = recordGame(p, {
      won: true,
      score: final,
      difficulty: `wordsearch-${diff}`,
      daily: mode === "daily" ? todayKey() : null,
    });
    setProfile({ ...p });
    if (mode === "daily") setDailyDone(true);
    setEndInfo({
      xp: r.xpGained,
      hats: r.newHats,
      leveled: r.leveledUp,
      stars,
    });
    setStatus("won");
    store(SAVE_KEY, null);
  };

  const missed = (cells: number[]) => {
    setMiss(cells);
    setTimeout(() => setMiss(null), 450);
    wsSfx.unflag();
    haptic(12);
    if (Math.random() < 0.3) say("nervous", true);
  };

  const submit = (cells: number[]) => {
    setSel([]);
    if (status !== "playing" || cells.length < 2) return;
    if (race) {
      // only the table knows where the words are: it checks the line and says what was found
      if (!round.live || counting) return;
      table.send({ t: "race", d: { cells } });
      lastSent.current = cells;
      return;
    }
    const k = matchWord(puzzle, found, cells);
    if (k < 0) return missed(cells);
    celebrate(k, cells);
  };

  onReply.current = (d) => {
    const r = d as { found?: number; cells?: number[]; miss?: boolean };
    if (!race || !puzzle) return;
    if (r.miss) return missed(lastSent.current ?? []);
    if (typeof r.found !== "number" || !r.cells || found[r.found]) return;
    const words = puzzle.words.slice();
    words[r.found] = { ...words[r.found], cells: r.cells };
    setPuzzle({ ...puzzle, words });
    celebrate(r.found, r.cells);
  };

  /** A word was found: mark it and make a splash (local games also score it and may finish). */
  const celebrate = (k: number, cells: number[]) => {
    const f = found.slice();
    f[k] = true;
    setFound(f);
    setOrder((o) => [...o, k]);
    setHintCell(null);
    setLesson((l) => (l && l.k === k ? null : l));
    setJustFound(k);
    setTimeout(() => setJustFound((j) => (j === k ? null : j)), 900);

    const now = Date.now();
    const c =
      now - lastFind.current < COMBO_WINDOW_MS
        ? Math.min(8, comboRef.current + 1)
        : 1;
    lastFind.current = now;
    comboRef.current = c;
    setCombo(c);
    const len = Array.from(puzzle.words[k].word).length;
    const gained = len * 10 * c * DIFF_MULT[diff];
    const mid = cells[Math.floor(cells.length / 2)];
    if (!race) {
      scoreRef.current += gained;
      setScore(scoreRef.current);
      popup(mid, `+${gained}${c > 1 ? ` ×${c}` : ""}`, c >= 3 || len >= 8);
    }
    const pt = centerOf(mid);
    particles.current?.splash(pt.x, pt.y, 0.8 + len * 0.08);
    particles.current?.ripple(
      pt.x,
      pt.y,
      50 + len * 8,
      INKS[order.length % INKS.length],
    );
    wsSfx.cascade(len * 3);
    haptic([10, 30, 10]);

    if (race) say("happy", true);
    else if (f.every(Boolean)) {
      finish();
      say("win", false);
      setTimeout(() => {
        wsSfx.win();
        haptic([20, 40, 20, 40, 60]);
        particles.current?.fireworks();
      }, 350);
      setTimeout(() => setShowEnd(true), 1500);
    } else if (c >= 4) say("happy", true, `${t.combo} ×${c}!`);
    else say("happy", true);
  };

  /** Tap-tap selection: first tap marks the start, second tap the end. */
  const tapCell = (i: number) => {
    if (status !== "playing" || (race && counting)) return;
    if (pending === null) {
      setPending(i);
      wsSfx.tap();
      return;
    }
    if (pending === i) {
      setPending(null);
      return;
    }
    const line = lineCells(size, pending, i);
    setPending(null);
    if (line) submit(line);
    else {
      setPending(i);
      wsSfx.tap();
    }
  };

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (status !== "playing" || e.button === 2 || (race && counting)) return;
    unlock();
    const { row, col } = cellAt(e.clientX, e.clientY);
    const r = Math.floor(row);
    const c = Math.floor(col);
    if (r < 0 || r >= size || c < 0 || c >= size) return;
    const i = r * size + c;
    drag.current = { start: i, id: e.pointerId, moved: false };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* not supported */
    }
    setSel([i]);
    setFocus(i);
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const { row, col } = cellAt(e.clientX, e.clientY);
    const line = snapLine(size, d.start, row, col);
    if (line.length > 1) d.moved = true;
    if (
      line.length !== sel.length ||
      line[line.length - 1] !== sel[sel.length - 1]
    ) {
      setSel(line);
      if (line.length > sel.length) haptic(3);
    }
  };
  const onUp = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    if (!d.moved || sel.length < 2) {
      setSel([]);
      tapCell(d.start);
    } else {
      setPending(null);
      submit(sel);
    }
  };
  const onCancel = () => {
    drag.current = null;
    setSel([]);
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const r = Math.floor(focus / size);
    const c = focus % size;
    let n = focus;
    if (e.key === "ArrowRight") n = r * size + Math.min(size - 1, c + 1);
    else if (e.key === "ArrowLeft") n = r * size + Math.max(0, c - 1);
    else if (e.key === "ArrowDown") n = Math.min(size - 1, r + 1) * size + c;
    else if (e.key === "ArrowUp") n = Math.max(0, r - 1) * size + c;
    else if (e.key === "Enter" || e.key === " ") {
      tapCell(focus);
      e.preventDefault();
      return;
    } else if (e.key === "Escape") {
      setPending(null);
      return;
    } else return;
    e.preventDefault();
    setFocus(n);
  };

  const useHint = () => {
    if (status !== "playing" || hints <= 0 || race) return;
    const left = puzzle.words.map((_, k) => k).filter((k) => !found[k]);
    if (!left.length) return;
    const k = pick(left);
    setHints((h) => h - 1);
    setLesson(null);
    setHintCell(puzzle.words[k].cells[0]);
    scoreRef.current = Math.max(0, scoreRef.current - 30 * DIFF_MULT[diff]);
    setScore(scoreRef.current);
    wsSfx.flag();
    say("think", false, t.hintSay);
  };

  // "Teach me" (solo only): Hops picks the word with the rarest letter and shows how to hunt for it.
  // Asking again on the same word adds which way it runs. Like a hint, it costs a few points.
  const useTeach = () => {
    if (status !== "playing" || race) return;
    unlock();
    const again = lesson && lesson.kind !== "dir" && !found[lesson.k] ? lesson.k : undefined;
    const l = teach(puzzle, found, again);
    if (!l) return;
    const text = wsTeach[locale](l);
    if (!lesson || lesson.k !== l.k) {
      scoreRef.current = Math.max(0, scoreRef.current - 20 * DIFF_MULT[diff]);
      setScore(scoreRef.current);
    }
    setHintCell(null);
    setLesson({ ...l, text });
    setProfile(noteTeach(profile));
    wsSfx.flag();
    say("think", false, text);
  };

  /* ---------- derived ---------- */

  const nFound = found.filter(Boolean).length;
  const progress = Math.round(
    (nFound / Math.max(1, puzzle.words.length)) * 100,
  );
  const inkOf = (k: number) =>
    INKS[Math.max(0, order.indexOf(k)) % INKS.length];
  const selSet = new Set(sel);
  const cellInk = new Map<number, string>();
  order.forEach((k) =>
    puzzle.words[k].cells.forEach((c) => cellInk.set(c, inkOf(k))),
  );
  const capsule = (cells: number[]) => {
    const a = cells[0];
    const b = cells[cells.length - 1];
    return {
      x1: (a % size) + 0.5,
      y1: Math.floor(a / size) + 0.5,
      x2: (b % size) + 0.5,
      y2: Math.floor(b / size) + 0.5,
    };
  };
  const hideGrid = race && (counting || table.phase !== "live");
  const wordsSorted = puzzle.words
    .map((w, k) => ({ w, k }))
    .sort((a, b) => a.w.word.localeCompare(b.w.word, locale));
  const modeIds: Mode[] = variant
    ? (LEVELS[variant] as Mode[])
    : (["easy", "medium", "hard", "daily", ...onlineMode(table, embedded, "race", o.race).map((x) => x.id)] as Mode[]);
  // the end card: GameShell draws it in the room's own look (XP, rewards, share and sponsor come from the shell)
  const end: EndCard | null = race
    ? raceEnd
    : showEnd && endInfo
      ? {
          result: "won",
          title: t.won,
          stars: endInfo.stars,
          cells: [
            { label: t.score, value: score.toLocaleString() },
            { label: t.time, value: fmtTime(elapsed) },
            { label: mode === "daily" ? t.daily : t.streak, value: `🔥 ${mode === "daily" ? (profile?.dailyStreak ?? 0) : (profile?.streak ?? 0)}` },
          ],
          xp: endInfo.xp,
          hats: endInfo.hats,
          leveled: endInfo.leveled,
          newBest,
          share: mode === "daily" && profile ? t.shareText(dailyNumber(), puzzle.theme.name, fmtTime(elapsed), score, profile.dailyStreak) : undefined,
          primary: { label: mode === "daily" ? t.next : t.playAgain, onClick: () => begin(mode === "daily" ? "medium" : mode) },
        }
      : null;

  return (
    <GameShell
      locale={locale}
      room={{
        id: variant === "xmas" ? "wordsearchXmas" : variant === "ny" ? "wordsearchNy" : variant === "val" ? "wordsearchVal" : "wordsearch",
        title: gameName("wordsearch", locale),
        board: true,
      }}
      scene="wordsearch"
      sceneGame={variant === "val" ? "wordsearch-valentine" : undefined}
      modes={modeIds.map((m) => ({
        id: m,
        label: m === "daily" ? t.daily : m === "race" ? o.race : m === "expert" ? EXPERT[locale] : m === "kids1" || m === "kids2" ? KIDS_LABEL[m] : t[m as "easy"],
        daily: m === "daily",
        done: m === "daily" && dailyDone,
      }))}
      mode={mode}
      onMode={(m) => {
        if (race && m !== "race") table.leave();
        if (m === "race") table.setProblem(null);
        begin(m as Mode);
      }}
      stats={
        <>
          <Stat label={t.words}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="M15.5 15.5 L21 21" />
            </svg>
            <b>
              {nFound}/{puzzle.words.length}
            </b>
          </Stat>
          <Stat label={t.time}>
            <ClockIcon />
            <b>{fmtTime(elapsed)}</b>
          </Stat>
          {!race && (
            <Stat label={t.score} hot={combo > 1}>
              <span aria-hidden="true">★</span>
              <b>{score.toLocaleString()}</b>
              {combo > 1 && <em className={ms.comboTag}>×{combo}</em>}
            </Stat>
          )}
        </>
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      progress={progress}
      end={end}
      help={race ? t.race.help : mode === "daily" && dailyDone && status !== "playing" ? t.dailyDone : t.help}
      lesson={race ? null : (lesson?.text ?? null)}
      teach={race ? null : { onClick: useTeach, disabled: status !== "playing" }}
      overlay={
        race && !raceEnd ? (
          table.phase !== "live" ? (
            <OnlineOverlay table={table} locale={locale} game="wordsearch" />
          ) : (
            <RaceCountdown table={table} locale={locale} game="wordsearch" />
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
      {/* "Botanical Field Notes": the sheet with the grid, and the notes card beside it (under it on phones) */}
      <div className={`${s.desk} ${kids ? s.kids : ""} ${variant === "xmas" ? s.xmas : variant === "ny" ? s.ny : variant === "val" ? s.val : ""}`}>
        <div className={s.layout}>
          <div className={s.slab} style={hideGrid ? { filter: "blur(10px)" } : undefined} aria-hidden={hideGrid || undefined}>
            <p className={s.themeTag}>
              <span>{t.theme}</span> {puzzle.theme.name}
            </p>
            <div
              ref={board}
              className={s.board}
              style={{ "--n": size } as CSSProperties}
              role="grid"
              aria-label={t.words}
              aria-rowcount={size}
              aria-colcount={size}
              tabIndex={0}
              onKeyDown={onKey}
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onCancel}
              onContextMenu={(e) => e.preventDefault()}
            >
              <svg
                className={s.ink}
                viewBox={`0 0 ${size} ${size}`}
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                {order.map((k) => {
                  const l = capsule(puzzle.words[k].cells);
                  return (
                    <line
                      key={k}
                      {...l}
                      stroke={inkOf(k)}
                      className={`${s.capsule} ${justFound === k ? s.capsuleNew : ""}`}
                    />
                  );
                })}
                {sel.length > 0 && (
                  <line {...capsule(sel)} className={s.capsuleLive} />
                )}
                {miss && <line {...capsule(miss)} className={s.capsuleMiss} />}
                {pending !== null && (
                  <circle
                    cx={(pending % size) + 0.5}
                    cy={Math.floor(pending / size) + 0.5}
                    r="0.42"
                    className={s.pendingDot}
                  />
                )}
                {hintCell !== null && (
                  <circle
                    cx={(hintCell % size) + 0.5}
                    cy={Math.floor(hintCell / size) + 0.5}
                    r="0.46"
                    className={s.hintRing}
                  />
                )}
                {lesson && !race && (
                  <circle
                    cx={(lesson.start % size) + 0.5}
                    cy={Math.floor(lesson.start / size) + 0.5}
                    r="0.44"
                    className={s.teachRing}
                  />
                )}
              </svg>
              {puzzle.letters.map((ch, i) => (
                <span
                  key={i}
                  role="gridcell"
                  aria-label={ch}
                  className={`${s.cell} ${selSet.has(i) ? s.cellSel : ""} ${i === focus ? s.cellFocus : ""} ${cellInk.has(i) ? s.cellFound : ""} ${lesson && !race && lesson.start === i ? s.cellTeach : ""}`}
                  style={
                    cellInk.has(i)
                      ? ({ "--tile": cellInk.get(i) } as CSSProperties)
                      : undefined
                  }
                >
                  {ch}
                </span>
              ))}
            </div>
          </div>
          <div className={s.notesCard} style={hideGrid ? { visibility: "hidden" } : undefined}>
            <p className={s.notesHead}>
              <small>{t.words} · {t.found(nFound, puzzle.words.length)}</small>
              {puzzle.theme.name}
            </p>
            <ul className={s.words} aria-label={`${t.words}: ${t.found(nFound, puzzle.words.length)}`}>
              {wordsSorted.map(({ w, k }) => (
                <li
                  key={k}
                  className={`${s.word} ${found[k] ? s.wordFound : ""} ${justFound === k ? s.wordNew : ""} ${lesson && !race && lesson.k === k ? s.wordTeach : ""}`}
                  style={found[k] ? ({ "--ink": inkOf(k) } as CSSProperties) : undefined}
                >
                  {kids && (
                    <span className={s.wordPic} aria-hidden="true">
                      {kidsPic(locale, puzzle.theme.id, w.word)}
                    </span>
                  )}
                  {w.word}
                </li>
              ))}
            </ul>
            {!race && (
              <div className={s.notesFoot}>
                <button type="button" className={s.hintChip} onClick={useHint} disabled={hints <= 0 || status !== "playing"} aria-label={`${t.hintBtn}, ${t.hintsLeft(hints)}`}>
                  <HintIcon n={hints} />
                  {t.hintBtn}
                </button>
                <button type="button" className={s.newBtn} onClick={() => begin(mode)}>
                  {t.newGame}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      <Particles ref={particles} />
      <div className={ms.popups} aria-hidden="true">
        {popups.map((p) => (
          <span key={p.id} className={`${ms.popup} ${p.big ? ms.popupBig : ""}`} style={{ left: p.x, top: p.y }}>
            {p.text}
          </span>
        ))}
      </div>
      {race && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
    </GameShell>
  );
}
