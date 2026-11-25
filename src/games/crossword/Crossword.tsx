"use client";

import { a11yStrings } from "@/games/shared/a11yStrings";
import { gameName } from "@/lib/gameNames";
import { HintIcon } from "../shared/HintIcon";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import type { Locale } from "@/lib/i18n";
import { dailyNumber } from "../minesweeper/engine";
import { msStrings } from "../minesweeper/strings";
import {
  ClockIcon,
  GameShell,
  Stat,
  StarIcon,
  type EndCard,
} from "../shared/GameShell";
import { chrome, extra } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, unlock } from "../shared/sfx";
import { cwSfx } from "./audio";
import sh from "../shared/shell.module.css";
import { keyboards, normalizeKey, valClues, xmasClues } from "./clues";
import KanaPad, { type KanaMod } from "../shared/KanaPad";
import { fromJamo, keyEventJamo, toJamo } from "../shared/hangul";
import { romaji, toKatakana } from "../shared/kana";
import {
  dailyPuzzle,
  generate,
  teach,
  todayKey,
  type Difficulty,
  type Dir,
  type Entry,
  type Lesson,
  type Puzzle,
} from "./engine";
import { crosswordTeach } from "./strings";
import s from "./crossword.module.css";
import { isDailyDone, takeDailyLink } from "../shared/dailies";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay, RaceCountdown, RaceStrip, useRaceClock } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";

type Mode = Difficulty | "daily" | "race";

/** The race grid as the table sends it: no letters. */
type RacePuzzle = {
  rows: number;
  cols: number;
  open: boolean[];
  entries: { num: number; dir: Dir; row: number; col: number; clue: string; cells: number[] }[];
  numbers: Record<number, number>;
};

/** A race puzzle comes without its letters; "?" marks a square to fill so the grid code works as usual. */
function fromRace(r: RacePuzzle): Puzzle {
  return {
    rows: r.rows,
    cols: r.cols,
    solution: r.open.map((x) => (x ? "?" : null)),
    entries: r.entries.map((e) => ({ ...e, answer: e.cells.map(() => "?") })),
    numbers: r.numbers,
  };
}
const HINTS = 3;
const MULT: Record<Difficulty, number> = { easy: 1, medium: 2, hard: 4 };
const PAR: Record<Difficulty, number> = { easy: 90, medium: 200, hard: 360 };
const SAVE_MAIN = "gl-cw-save";

type Save = {
  mode: Mode;
  day: string | null;
  locale: Locale;
  puzzle: Puzzle;
  input: string[];
  revealed: number[];
  elapsed: number;
  hints: number;
};

function fmt(sec: number) {
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
}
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

/**
 * `xmas`: the Christmas Crossword page; `val`: the Valentine's crossword (Love Letter). Both have their own words and
 * clues, own save and bests, and no Daily or race.
 */
export function Crossword({ locale, xmas = false, val = false }: { locale: Locale; xmas?: boolean; val?: boolean }) {
  const tk = xmas ? "xmas" : val ? "val" : null;
  const themed = tk !== null;
  const SAVE = tk ? `${SAVE_MAIN}-${tk}` : SAVE_MAIN;
  const pool = xmas ? xmasClues[locale] : val ? valClues[locale] : undefined;
  const c = chrome(locale);
  const x = extra.crossword[locale];
  const hop = msStrings[locale].hop;
  const [mode, setMode] = useState<Mode>("easy");
  const [puzzle, setPuzzle] = useState<Puzzle | null>(null);
  const [input, setInput] = useState<string[]>([]);
  const [cursor, setCursor] = useState(0);
  const [dir, setDir] = useState<Dir>("across");
  const [wrong, setWrong] = useState<Set<number>>(new Set());
  const [revealed, setRevealed] = useState<Set<number>>(new Set());
  const [done, setDone] = useState<Set<string>>(new Set());
  const [status, setStatus] = useState<"playing" | "won">("playing");
  const [elapsed, setElapsed] = useState(0);
  const [hints, setHints] = useState(HINTS);
  /** "Teach me": the clue Hops picked and why; stays while you work in that word. */
  const [lesson, setLesson] = useState<(Lesson & { text: string }) | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState<string>(x.start);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [dailyDone, setDailyDone] = useState(false);
  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const cells = useRef<(HTMLDivElement | null)[]>([]);
  const day = useRef<string | null>(null);
  const diff: Difficulty = mode === "daily" || mode === "race" ? "medium" : mode;
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const race = mode === "race";
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const raceRound = useRef(0);
  const sentPct = useRef(-1);

  const say = useCallback((m: Mood, t: string) => {
    setMood(m);
    setQuip(t);
  }, []);

  const table = useTable({
    game: "crossword",
    locale,
    onNoOpponent: () => {
      begin("medium");
      say("happy", o.hopSits);
    },
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (!mine) cwSfx.pop(4);
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
    onReply: (d) => {
      const n = (d as { wrong?: number }).wrong ?? 0;
      say("nervous", o.wrong(n));
      cwSfx.unflag();
      haptic([30, 30, 30]);
    },
  });

  const begin = useCallback(
    (m: Mode) => {
      if (m === "race") {
        // keep the last grid under the "play someone" card until the table hands out a puzzle
        setMode("race");
        setLesson(null);
        setEnd(null);
        setStatus("won");
        raceRound.current = 0;
        say("idle", o.raceIntro);
        return;
      }
      const p = m === "daily" ? dailyPuzzle(locale) : generate(locale, m, Math.random, pool);
      day.current = m === "daily" ? todayKey() : null;
      setMode(m);
      setPuzzle(p);
      setInput(p.solution.map(() => ""));
      const first = p.entries[0];
      setCursor(first.cells[0]);
      setDir(first.dir);
      setWrong(new Set());
      setRevealed(new Set());
      setDone(new Set());
      setStatus("playing");
      setElapsed(0);
      setHints(HINTS);
      setLesson(null);
      setEnd(null);
      say("idle", m === "daily" ? c.dailyTitle(dailyNumber()) : x.start);
    },
    [locale, say, c, x.start, o.raceIntro],
  );

  useEffect(() => {
    const p = loadProfile();
    setProfile(p);
    setDailyDone(isDailyDone(p, "crossword"));
    const sv = store<Save>(SAVE);
    const deep = takeDailyLink();
    const code = new URLSearchParams(window.location.search).get("table");
    if (code && !themed) {
      setPuzzle(generate(locale, "medium"));
      begin("race");
      void table.join(code.toUpperCase());
      return;
    }
    if (
      sv &&
      (!deep || sv.mode === "daily" || themed) &&
      sv.locale === locale &&
      (sv.mode !== "daily" || sv.day === todayKey())
    ) {
      setMode(sv.mode);
      day.current = sv.day;
      setPuzzle(sv.puzzle);
      setInput(sv.input);
      setRevealed(new Set(sv.revealed));
      setElapsed(sv.elapsed);
      setHints(sv.hints);
      setCursor(sv.puzzle.entries[0].cells[0]);
      setDir(sv.puzzle.entries[0].dir);
    } else begin(deep && !themed ? "daily" : "easy");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (status !== "playing" || !puzzle || race) return;
    const id = setInterval(
      () => !document.hidden && setElapsed((e) => e + 1),
      1000,
    );
    return () => clearInterval(id);
  }, [status, puzzle, race]);

  // ---- race: the table hands out the puzzle and keeps the clock -----------------------------------
  const round = useOnlineRound({
    table,
    locale,
    game: "crossword",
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
  const racePub = clock.race?.pub as RacePuzzle | undefined;
  useEffect(() => {
    if (!race || !racePub || !view || view.round === raceRound.current) return;
    raceRound.current = view.round;
    const p = fromRace(racePub);
    setPuzzle(p);
    setInput(p.solution.map(() => ""));
    setCursor(p.entries[0].cells[0]);
    setDir(p.entries[0].dir);
    setWrong(new Set());
    setRevealed(new Set());
    setDone(new Set());
    setElapsed(0);
    sentPct.current = -1;
    setStatus(view.status === "playing" ? "playing" : "won");
    say("think", o.getReady);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, view?.round, racePub]);
  useEffect(() => {
    if (race && clock.running) setElapsed(clock.elapsed);
  }, [race, clock.running, clock.elapsed]);
  useEffect(() => {
    if (race && view?.status === "over") setStatus("won");
  }, [race, view?.status]);
  const wasCounting = useRef(false);
  useEffect(() => {
    if (wasCounting.current && !counting && race && view?.status === "playing") {
      say("happy", o.go);
      cwSfx.flag();
    }
    wasCounting.current = counting;
  }, [counting, race, view?.status, say, o.go]);

  useEffect(() => {
    if (status !== "playing" || !puzzle || race) return;
    store<Save>(SAVE, {
      mode,
      day: day.current,
      locale,
      puzzle,
      input,
      revealed: [...revealed],
      elapsed,
      hints,
    });
  }, [status, mode, locale, puzzle, input, revealed, elapsed, hints, race]);

  // which entry is active: the one in `dir` through the cursor, else the other direction
  const active: Entry | null = useMemo(() => {
    if (!puzzle) return null;
    return (
      puzzle.entries.find((e) => e.dir === dir && e.cells.includes(cursor)) ??
      puzzle.entries.find((e) => e.cells.includes(cursor)) ??
      null
    );
  }, [puzzle, dir, cursor]);

  const keyHandler = useRef<(e: KeyboardEvent) => void>(() => {});
  const roma = useRef("");
  const lastTyped = useRef<number | null>(null);
  /** Korean: the jamo typed into the square being composed (ㄱ ㅏ ㄴ → 간), and which square that is. */
  const jamoBuf = useRef<{ cell: number; jamo: string } | null>(null);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => keyHandler.current(e);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (!puzzle) return <div data-gl-wait="" style={{ minHeight: 480 }} />;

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

  const finish = () => {
    setStatus("won");
    const time = Math.max(1, elapsed);
    const timeBonus =
      Math.max(0, Math.round((PAR[diff] * 2 - time) * 3)) * MULT[diff];
    const score = Math.max(
      0,
      500 * MULT[diff] + timeBonus - revealed.size * 40 * MULT[diff],
    );
    const stars =
      revealed.size === 0 && time <= PAR[diff]
        ? 3
        : revealed.size <= 2 && time <= PAR[diff] * 2
          ? 2
          : 1;
    const key = `gl-cw-best-${mode === "daily" ? `daily-${todayKey()}` : tk ? `${tk}-${mode}` : mode}`;
    const prev = store<number>(key);
    const newBest = prev === null || time < prev;
    if (newBest) store(key, time);
    const p = profile ?? loadProfile();
    const r = recordGame(p, {
      won: true,
      score,
      difficulty: `crossword-${diff}`,
      daily: mode === "daily" ? todayKey() : null,
    });
    setProfile({ ...p });
    if (mode === "daily") setDailyDone(true);
    store(SAVE, null);
    say("win", hop.win[0]);
    setTimeout(() => {
      cwSfx.win();
      haptic([20, 40, 20, 40, 60]);
      particles.current?.fireworks();
    }, 300);
    setTimeout(
      () =>
        setEnd({
          result: "won",
          title: x.solved,
          body: x.solvedBody,
          stars,
          cells: [
            { label: c.score, value: score.toLocaleString() },
            { label: c.time, value: fmt(time) },
            { label: c.hintBtn, value: String(revealed.size) },
          ],
          xp: r.xpGained,
          hats: r.newHats,
          leveled: r.leveledUp,
          newBest,
          primary: {
            label: c.playAgain,
            onClick: () => begin(mode === "daily" ? "medium" : mode),
          },
        }),
      1400,
    );
  };

  const afterChange = (next: string[]) => {
    // the lesson stays up while you work in that word, and goes once it's filled (or, for a wrong word, fixed)
    if (lesson) {
      const e = lesson.entry;
      const full = e.cells.every((i) => next[i]);
      const right = e.cells.every((i, k) => next[i] === e.answer[k]);
      if (lesson.kind === "recheck" ? right : full) setLesson(null);
    }
    if (race) {
      // only the table knows the answers: report progress, and send the grid once it's full
      const open = puzzle.solution.filter((v) => v !== null).length;
      const pct = Math.round((puzzle.solution.filter((v, i) => v !== null && next[i]).length / open) * 100);
      if (pct !== sentPct.current) {
        sentPct.current = pct;
        table.send({ t: "race", d: { pct: Math.min(pct, 99) } });
      }
      if (pct === 100) table.send({ t: "race", d: { letters: next } });
      return;
    }
    // newly completed, correct words get a splash
    for (const e of puzzle.entries) {
      const id = `${e.num}${e.dir}`;
      if (done.has(id)) continue;
      if (e.cells.every((i, k) => next[i] === e.answer[k])) {
        setDone((d) => new Set(d).add(id));
        const pt = centerOf(e.cells[Math.floor(e.cells.length / 2)]);
        particles.current?.ripple(
          pt.x,
          pt.y,
          60 + e.cells.length * 8,
          "#C8F53B",
        );
        cwSfx.cascade(e.cells.length * 3);
        say("happy", x.nice);
      }
    }
    const filled = puzzle.solution.every((v, i) => v === null || next[i]);
    if (filled) {
      if (puzzle.solution.every((v, i) => v === null || next[i] === v))
        finish();
      else say("nervous", x.notYet);
    }
  };

  const moveInEntry = (step: 1 | -1) => {
    if (!active) return;
    const k = active.cells.indexOf(cursor);
    const n = active.cells[k + step];
    if (n !== undefined) setCursor(n);
  };

  const nextEntry = (step: 1 | -1) => {
    if (!active) return;
    const list = puzzle.entries;
    const k = list.indexOf(active);
    const e = list[(k + step + list.length) % list.length];
    setDir(e.dir);
    const empty = e.cells.find((i) => !input[i]);
    setCursor(empty ?? e.cells[0]);
  };

  const type = (ch: string) => {
    if (status !== "playing" || !active || counting) return;
    unlock();
    const next = input.slice();
    next[cursor] = ch;
    lastTyped.current = cursor;
    setInput(next);
    if (wrong.has(cursor)) {
      const w = new Set(wrong);
      w.delete(cursor);
      setWrong(w);
    }
    cwSfx.tap();
    haptic(4);
    // advance to the next square in this word
    const k = active.cells.indexOf(cursor);
    if (k < active.cells.length - 1) setCursor(active.cells[k + 1]);
    afterChange(next);
  };

  /**
   * Korean: squares hold syllables, typed jamo by jamo the way a Korean input method joins them. A jamo goes into the
   * square being composed (ㄱ → 가 → 간); when it starts the next syllable (간 + ㅏ = 가나) the first one stays and the
   * rest moves on to the next square of the word.
   */
  const typeJamo = (key: string) => {
    if (status !== "playing" || !active || counting) return;
    unlock();
    const b = jamoBuf.current && jamoBuf.current.cell === cursor && input[cursor] ? jamoBuf.current.jamo : "";
    const joined = Array.from(fromJamo(b + toJamo(key)));
    const next = input.slice();
    const k = active.cells.indexOf(cursor);
    let at = cursor;
    if (joined.length > 1 && k < active.cells.length - 1 && !revealed.has(active.cells[k + 1])) {
      next[cursor] = joined[0];
      at = active.cells[k + 1];
      const rest = joined.slice(1).join("");
      next[at] = fromJamo(toJamo(rest));
      jamoBuf.current = { cell: at, jamo: toJamo(rest) };
      setCursor(at);
    } else {
      next[cursor] = joined.length > 1 ? joined[0] : joined[0] ?? "";
      jamoBuf.current = { cell: cursor, jamo: toJamo(next[cursor]) };
    }
    lastTyped.current = at;
    if (wrong.has(at) || wrong.has(cursor)) {
      const w = new Set(wrong);
      w.delete(at);
      w.delete(cursor);
      setWrong(w);
    }
    setInput(next);
    cwSfx.tap();
    haptic(4);
    afterChange(next);
  };

  /** Japanese ゛ ゜ 小: change the kana just typed (か → が), or the one under the cursor. */
  const mod = (fn: KanaMod) => {
    if (status !== "playing" || !active || counting) return;
    const i = lastTyped.current !== null && input[lastTyped.current] ? lastTyped.current : cursor;
    if (!input[i] || revealed.has(i)) return;
    const v = fn(input[i]);
    if (v === input[i]) return;
    const next = input.slice();
    next[i] = v;
    setInput(next);
    if (wrong.has(i)) {
      const w = new Set(wrong);
      w.delete(i);
      setWrong(w);
    }
    cwSfx.tap();
    afterChange(next);
  };

  const backspace = () => {
    lastTyped.current = null;
    if (status !== "playing" || !active || counting) return;
    // Korean: take back the last jamo of the syllable being composed (간 → 가)
    const jb = jamoBuf.current;
    if (locale === "ko" && jb && jb.cell === cursor && jb.jamo.length > 1 && input[cursor] && !revealed.has(cursor)) {
      const j = Array.from(jb.jamo).slice(0, -1).join("");
      jamoBuf.current = { cell: cursor, jamo: j };
      const nx = input.slice();
      nx[cursor] = fromJamo(j);
      setInput(nx);
      cwSfx.unflag();
      return;
    }
    jamoBuf.current = null;
    const next = input.slice();
    if (next[cursor] && !revealed.has(cursor)) next[cursor] = "";
    else {
      const k = active.cells.indexOf(cursor);
      const prev = active.cells[k - 1];
      if (prev !== undefined) {
        if (!revealed.has(prev)) next[prev] = "";
        setCursor(prev);
      }
    }
    setInput(next);
    cwSfx.unflag();
  };

  const tapCell = (i: number) => {
    if (puzzle.solution[i] === null) return;
    unlock();
    if (i === cursor) setDir(dir === "across" ? "down" : "across");
    else {
      setCursor(i);
      if (!puzzle.entries.some((e) => e.dir === dir && e.cells.includes(i)))
        setDir(dir === "across" ? "down" : "across");
    }
  };

  const check = () => {
    const w = new Set<number>();
    puzzle.solution.forEach((v, i) => {
      if (v !== null && input[i] && input[i] !== v) w.add(i);
    });
    setWrong(w);
    if (w.size) {
      say("nervous", hop.nervous[1]);
      cwSfx.unflag();
    } else {
      say("happy", hop.happy[2]);
      cwSfx.flag();
    }
  };

  const reveal = () => {
    if (hints <= 0 || status !== "playing") return;
    const target =
      puzzle.solution[cursor] !== null &&
      input[cursor] !== puzzle.solution[cursor]
        ? cursor
        : (active?.cells.find((i) => input[i] !== puzzle.solution[i]) ?? -1);
    if (target < 0) return;
    const next = input.slice();
    next[target] = puzzle.solution[target]!;
    setInput(next);
    setRevealed(new Set(revealed).add(target));
    setHints(hints - 1);
    cwSfx.flag();
    afterChange(next);
  };

  // "Teach me" (solo only): pick the most helpful clue, put the cursor in it, and explain how to crack it
  const useTeach = () => {
    if (race || status !== "playing") return;
    unlock();
    const l = teach(puzzle, input);
    if (!l) return;
    const text = crosswordTeach[locale](l);
    setLesson({ ...l, text });
    setDir(l.entry.dir);
    setCursor(l.kind === "recheck" ? l.entry.cells[0] : (l.entry.cells.find((i) => !input[i]) ?? l.entry.cells[0]));
    say("think", text);
    cwSfx.flag();
    cells.current[l.entry.cells[0]]?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  };

  // physical keyboard (Japanese: romaji, ka → か)
  keyHandler.current = (e: KeyboardEvent) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (!/^[a-zA-Z-]$/.test(e.key)) roma.current = "";
    if ((e.target as HTMLElement)?.tagName === "INPUT") return;
    if (e.key === "Backspace") {
      backspace();
      e.preventDefault();
    } else if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      const d: Dir = e.key === "ArrowRight" ? "across" : "down";
      if (dir !== d) setDir(d);
      else moveInEntry(1);
      e.preventDefault();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      const d: Dir = e.key === "ArrowLeft" ? "across" : "down";
      if (dir !== d) setDir(d);
      else moveInEntry(-1);
      e.preventDefault();
    } else if (e.key === "Tab" || e.key === "Enter") {
      nextEntry(e.shiftKey ? -1 : 1);
      e.preventDefault();
    } else if (e.key === " ") {
      setDir(dir === "across" ? "down" : "across");
      e.preventDefault();
    } else if (locale === "ko" && keyEventJamo(e)) {
      // 두벌식 keys build the syllable in the square
      typeJamo(keyEventJamo(e));
      e.preventDefault();
    } else if (locale === "ja" && /^[a-zA-Z-]$/.test(e.key)) {
      // romaji, with - for ー; the grid is katakana
      if (e.key === "-") type("ー");
      else {
        const r = romaji(roma.current, e.key);
        roma.current = r.buf;
        r.out.forEach((k) => type(toKatakana(k)));
      }
      e.preventDefault();
    } else if (e.key.length === 1) {
      const ch = normalizeKey(e.key, locale);
      if (ch) {
        type(ch);
        e.preventDefault();
      }
    }
  };

  const activeSet = new Set(active?.cells ?? []);
  const teachSet = new Set(lesson && !race ? lesson.entry.cells : []);
  const teachEntry = lesson && !race ? lesson.entry : null;
  const filled = puzzle.solution.filter(
    (v, i) => v !== null && input[i],
  ).length;
  const total = puzzle.solution.filter((v) => v !== null).length;
  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    ...(themed
      ? []
      : [{ id: "daily", label: c.daily, daily: true, done: dailyDone }, ...onlineMode(table, embedded, "race", o.race)]),
  ];
  const hideGrid = race && (counting || table.phase !== "live");

  return (
    <GameShell
      locale={locale}
      room={{
        id: xmas ? "crosswordXmas" : val ? "crosswordVal" : "crossword",
        title: gameName("crossword", locale),
        board: true,
        icon: xmas ? "/covers/crossword-christmas.webp" : val ? "/covers/crossword-valentine.webp" : undefined,
      }}
      scene="crossword"
      sceneGame={xmas ? "crossword-christmas" : val ? "crossword-valentine" : undefined}
      modes={modes}
      mode={mode}
      onMode={(m) => {
        if (race && m !== "race") table.leave();
        if (m === "race") table.setProblem(null);
        begin(m as Mode);
      }}
      stats={
        <>
          <Stat label={c.time}>
            <ClockIcon />
            <b>{fmt(elapsed)}</b>
          </Stat>
          <Stat label={`${filled}/${total}`}>
            <StarIcon />
            <b>
              {filled}/{total}
            </b>
          </Stat>
        </>
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      progress={Math.round((filled / total) * 100)}
      end={end}
      help={x.help}
      lesson={race ? null : (lesson?.text ?? null)}
      teach={!race ? { onClick: useTeach, disabled: status !== "playing" } : null}
      overlay={
        race && !end ? (
          table.phase !== "live" ? (
            <OnlineOverlay table={table} locale={locale} game="crossword" />
          ) : (
            <RaceCountdown table={table} locale={locale} game="crossword" />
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
      {/* "Morning Paper": the grid printed on a newspaper page, the clue bar, keys and clue lists beside it on wide screens */}
      <div className={`${s.desk} ${xmas ? s.xmas : val ? s.val : ""}`}>
        <div className={s.paper}>
          <header className={s.mast} aria-hidden="true">
            <b>{gameName("crossword", locale)}</b>
            <small>{mode === "daily" ? c.dailyTitle(dailyNumber()) : (modes.find((m) => m.id === mode)?.label ?? "")}</small>
          </header>
          <div className={`${s.wrap}`} style={hideGrid ? { filter: "blur(10px)" } : undefined} aria-hidden={hideGrid || undefined}>
            <div
              className={s.board}
              style={
                { "--cols": puzzle.cols, "--rows": puzzle.rows } as CSSProperties
              }
              role="grid"
              aria-label={gameName("crossword", locale)}
            >
              {puzzle.solution.map((v, i) =>
                v === null ? (
                  <div key={i} className={s.block} aria-hidden="true" />
                ) : (
                  <div
                    key={i}
                    ref={(el) => {
                      cells.current[i] = el;
                    }}
                    role="gridcell"
                    aria-label={`${puzzle.numbers[i] ?? ""} ${input[i] || ""}`}
                    className={`${s.cell} ${activeSet.has(i) ? s.inWord : ""} ${i === cursor ? s.cursor : ""} ${wrong.has(i) ? s.wrong : ""} ${revealed.has(i) ? s.revealed : ""} ${teachSet.has(i) ? s.teach : ""}`}
                    onClick={() => tapCell(i)}
                  >
                    {puzzle.numbers[i] && (
                      <span className={s.num}>{puzzle.numbers[i]}</span>
                    )}
                    <span className={s.letter}>{input[i]}</span>
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
        <div className={s.side}>
            <div className={s.clueBar} style={hideGrid ? { visibility: "hidden" } : undefined}>
              <button
                type="button"
                className={s.arrow}
                aria-label={a11yStrings[locale].prevClue}
                onClick={() => nextEntry(-1)}
              >
                ‹
              </button>
              <button
                type="button"
                className={s.clue}
                onClick={() => setDir(dir === "across" ? "down" : "across")}
              >
                <b>
                  {active?.num}
                  {active?.dir === "across" ? x.across[0] : x.down[0]}
                </b>
                <span>{active?.clue}</span>
              </button>
              <button
                type="button"
                className={s.arrow}
                aria-label={a11yStrings[locale].nextClue}
                onClick={() => nextEntry(1)}
              >
                ›
              </button>
            </div>
            {locale === "ja" ? (
              <KanaPad katakana extra={["ー"]} keyClass={s.key} wideClass={s.back} onKey={type} onMod={mod} onDel={backspace} delLabel={a11yStrings[locale].backspace} />
            ) : (
            <div className={s.kb} role="group" aria-label={a11yStrings[locale].keyboard}>
              {keyboards[locale].map((row, r) => (
                <div
                  key={r}
                  className={s.kbRow}
                  style={
                    {
                      "--n":
                        row.length +
                        (r === keyboards[locale].length - 1 ? 1.6 : 0),
                    } as CSSProperties
                  }
                >
                  {Array.from(row).map((ch) => (
                    <button
                      key={ch}
                      type="button"
                      className={s.key}
                      onClick={() => (locale === "ko" ? typeJamo(ch) : type(ch))}
                    >
                      {ch}
                    </button>
                  ))}
                  {r === keyboards[locale].length - 1 && (
                    <button
                      type="button"
                      className={`${s.key} ${s.back}`}
                      aria-label={a11yStrings[locale].backspace}
                      onClick={backspace}
                    >
                      ⌫
                    </button>
                  )}
                </div>
              ))}
            </div>
            )}
            {!race && <div className={sh.controls}>
              <button
                type="button"
                className={`${sh.btn} ${s.tool}`}
                onClick={check}
                disabled={status !== "playing"}
              >
                ✓ {x.check}
              </button>
              <button aria-label={`${x.reveal} (${hints})`} data-tip={`${x.reveal} (${hints})`}
                type="button"
                className={`${sh.btn} ${s.tool}`}
                onClick={reveal}
                disabled={hints <= 0 || status !== "playing"}
              >
                <HintIcon n={hints} />
              </button>
                          <button data-newgame
                type="button"
                className={`${sh.btn} ${s.tool}`}
                onClick={() => begin(mode)}
              >
                {c.newGame}
              </button>
            </div>}
            <div className={s.lists} style={hideGrid ? { visibility: "hidden" } : undefined}>
              {(["across", "down"] as Dir[]).map((d) => (
                <div key={d}>
                  <h3>{d === "across" ? x.across : x.down}</h3>
                  <ol>
                    {puzzle.entries
                      .filter((e) => e.dir === d)
                      .map((e) => (
                        <li
                          key={e.num}
                          className={`${active === e ? s.liOn : ""} ${done.has(`${e.num}${e.dir}`) ? s.liDone : ""} ${teachEntry && teachEntry.num === e.num && teachEntry.dir === e.dir ? s.liTeach : ""}`}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setDir(e.dir);
                              setCursor(
                                e.cells.find((i) => !input[i]) ?? e.cells[0],
                              );
                            }}
                          >
                            <b>{e.num}</b> {e.clue}
                          </button>
                        </li>
                      ))}
                  </ol>
                </div>
              ))}
            </div>
        </div>
      </div>
      {race && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}
