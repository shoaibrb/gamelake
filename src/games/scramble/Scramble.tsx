"use client";

import { HintIcon } from "../shared/HintIcon";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import { gameName } from "@/lib/gameNames";
import { addFontCss } from "../shared/fontLink";
import { dailyNumber } from "../minesweeper/engine";
import { ClockIcon, GameShell, Stat, StarIcon, type EndCard } from "../shared/GameShell";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, unlock } from "../shared/sfx";
import { scSfx } from "./audio";
import { isDailyDone, takeDailyLink } from "../shared/dailies";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay, RaceCountdown, RaceStrip, useRaceClock } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import sh from "../shared/shell.module.css";
import { lettersOf } from "../wordsearch/engine";
import {
  dailyPuzzle,
  dictionary,
  generate,
  isAnswer,
  teach,
  todayKey,
  type Difficulty,
  type Puzzle,
} from "./engine";
import { scrambleStrings } from "./strings";
import s from "./scramble.module.css";

type Mode = Difficulty | "daily" | "race";
const HINTS = 3;
const MULT: Record<Difficulty, number> = { easy: 1, medium: 2, hard: 3 };
const PAR: Record<Difficulty, number> = { easy: 75, medium: 150, hard: 240 };
const SAVE_MAIN = "gl-scr-save";
const SAVE_XMAS = "gl-scr-xmas-save";
/** A word solved within this long after the last one keeps the combo going. */
const COMBO_MS = 15_000;

/** One word's board: which dealt letter sits in each slot, which slots Hops locked, and the tray order. */
type WordState = { slots: (number | null)[]; locked: boolean[]; order: number[] };
/** The race puzzle as the table sends it: the scrambles, not the words. */
type RacePub = { theme: { id: string; name: string }; scrambles: string[][] };

type Save = {
  mode: Mode;
  day: string | null;
  locale: Locale;
  puzzle: Puzzle;
  solved: (string | null)[];
  states: WordState[];
  cur: number;
  elapsed: number;
  score: number;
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
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];

/** A fresh board for word `k`: empty slots (easy: the first letter already placed and locked). */
function freshState(p: Puzzle, k: number): WordState {
  const letters = p.scrambles[k];
  const n = letters.length;
  const st: WordState = { slots: new Array(n).fill(null), locked: new Array(n).fill(false), order: letters.map((_, i) => i) };
  if (p.first && p.words[k]) {
    const first = lettersOf(p.words[k])[0];
    const li = letters.indexOf(first);
    if (li >= 0) {
      st.slots[0] = li;
      st.locked[0] = true;
    }
  }
  return st;
}

/** `xmas`: the Christmas Word Scramble page (Christmas word lists, festive look, own save, no Daily). */
export function Scramble({ locale, xmas = false }: { locale: Locale; xmas?: boolean }) {
  const SAVE = xmas ? SAVE_XMAS : SAVE_MAIN;
  const c = chrome(locale);
  const t = scrambleStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<Mode>("easy");
  const diff: Difficulty = mode === "daily" || mode === "race" ? "medium" : mode;
  const race = mode === "race";
  const [puzzle, setPuzzle] = useState<Puzzle | null>(null);
  const [solved, setSolved] = useState<(string | null)[]>([]);
  const [states, setStates] = useState<WordState[]>([]);
  const [cur, setCur] = useState(0);
  const [status, setStatus] = useState<"playing" | "won">("playing");
  const [elapsed, setElapsed] = useState(0);
  const [score, setScore] = useState(0);
  const [hints, setHints] = useState(HINTS);
  const [combo, setCombo] = useState(1);
  const [shake, setShake] = useState(false);
  const [flash, setFlash] = useState<number | null>(null);
  /** "Teach me": what Hops said and which tray letter / slot he points at; goes on the next move. */
  const [lesson, setLesson] = useState<{ text: string; li: number; pos: number; k: number } | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.start);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [dailyDone, setDailyDone] = useState(false);
  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const answerRow = useRef<HTMLDivElement>(null);
  const day = useRef<string | null>(null);
  const lastSolve = useRef(0);
  const busy = useRef(false);
  const raceRound = useRef(0);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onReply = useRef<(d: unknown) => void>(() => {});

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  const table = useTable({
    game: "scramble",
    locale,
    onNoOpponent: () => {
      beginRef.current("medium");
      say("happy", o.hopSits);
    },
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (!mine) scSfx.pop(4);
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
    onReply: (d) => onReply.current(d),
  });

  const load = useCallback((p: Puzzle) => {
    setPuzzle(p);
    setSolved(p.scrambles.map(() => null));
    setStates(p.scrambles.map((_, k) => freshState(p, k)));
    setCur(0);
    setLesson(null);
    setFlash(null);
    busy.current = false;
  }, []);

  const begin = useCallback(
    (m: Mode) => {
      setEnd(null);
      if (m === "race") {
        // keep the last letters under the "play someone" card until the table deals the race
        setMode("race");
        setStatus("won");
        setLesson(null);
        raceRound.current = 0;
        say("idle", o.raceIntro);
        return;
      }
      const p = m === "daily" ? dailyPuzzle(locale) : generate(locale, m, Math.random, undefined, xmas);
      day.current = m === "daily" ? todayKey() : null;
      setMode(m);
      load(p);
      setStatus("playing");
      setElapsed(0);
      setScore(0);
      setHints(HINTS);
      setCombo(1);
      say("idle", m === "daily" ? c.dailyTitle(dailyNumber()) : t.start);
    },
    [locale, load, say, c, t.start, o.raceIntro, xmas],
  );
  const beginRef = useRef(begin);
  beginRef.current = begin;

  // the sticky notes' handwriting
  useEffect(() => addFontCss("/fonts/mash.css"), []);
  useEffect(() => {
    const p = loadProfile();
    setProfile(p);
    // the shared record only keeps the hub's dailies, so this game also notes its own
    setDailyDone(isDailyDone(p, "scramble") || !!store(`gl-scr-daily-${todayKey()}`));
    const sv = store<Save>(SAVE);
    const deep = xmas ? false : takeDailyLink();
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      load(generate(locale, "medium"));
      begin("race");
      void table.join(code.toUpperCase());
      return;
    }
    if (sv && sv.locale === locale && (!deep || sv.mode === "daily") && (sv.mode !== "daily" || sv.day === todayKey())) {
      setMode(sv.mode);
      day.current = sv.day;
      setPuzzle(sv.puzzle);
      setSolved(sv.solved);
      setStates(sv.states);
      setCur(sv.cur);
      setElapsed(sv.elapsed);
      setScore(sv.score);
      setHints(sv.hints);
      setStatus("playing");
    } else begin(deep ? "daily" : "easy");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (status !== "playing" || !puzzle || race) return;
    const id = setInterval(() => !document.hidden && setElapsed((e) => e + 1), 1000);
    return () => clearInterval(id);
  }, [status, puzzle, race]);

  useEffect(() => {
    if (status !== "playing" || !puzzle || race) return;
    store<Save>(SAVE, { mode, day: day.current, locale, puzzle, solved, states, cur, elapsed, score, hints });
  }, [status, puzzle, race, mode, locale, solved, states, cur, elapsed, score, hints]);

  // ---- race: the table deals the scrambles and checks every word ----
  const round = useOnlineRound({
    table,
    locale,
    game: "scramble",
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
  const raceMine = view?.race?.mine as { k: number; word: string }[] | undefined;
  useEffect(() => {
    if (!race || !racePub || !view || view.round === raceRound.current) return;
    raceRound.current = view.round;
    const p: Puzzle = { theme: racePub.theme, words: racePub.scrambles.map(() => ""), scrambles: racePub.scrambles, first: false };
    load(p);
    const done = p.scrambles.map((_, k) => raceMine?.find((f) => f.k === k)?.word ?? null);
    setSolved(done);
    setCur(Math.max(0, done.findIndex((w) => !w)));
    setElapsed(0);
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
      scSfx.flag();
    }
    wasCounting.current = counting;
  }, [counting, race, view?.status, say, o.go]);

  const keyHandler = useRef<(e: KeyboardEvent) => void>(() => {});
  useEffect(() => {
    const on = (e: KeyboardEvent) => keyHandler.current(e);
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, []);

  if (!puzzle || !states.length) return <div data-gl-wait="" style={{ minHeight: 520 }} />;

  const letters = puzzle.scrambles[cur];
  const st = states[cur];
  const n = letters.length;
  const total = puzzle.scrambles.length;
  const nSolved = solved.filter(Boolean).length;
  const playing = status === "playing" && !counting && !solved[cur];

  const setState = (k: number, next: WordState) => setStates((all) => all.map((x, i) => (i === k ? next : x)));

  const centerOfRow = () => {
    const a = answerRow.current?.getBoundingClientRect();
    const b = stage.current?.getBoundingClientRect();
    if (!a || !b) return { x: 0, y: 0 };
    return { x: a.left - b.left + a.width / 2, y: a.top - b.top + a.height / 2 };
  };

  const nextUnsolved = (from: number, done: (string | null)[]) => {
    for (let d = 1; d <= total; d++) {
      const k = (from + d) % total;
      if (!done[k]) return k;
    }
    return -1;
  };

  const finish = (final: number) => {
    setStatus("won");
    store(SAVE, null);
    const time = Math.max(1, elapsed);
    const timeBonus = Math.max(0, Math.round((PAR[diff] * 2 - time) * 3)) * MULT[diff];
    const clean = hints === HINTS ? 150 * MULT[diff] : 0;
    const totalScore = final + 300 * MULT[diff] + timeBonus + clean;
    setScore(totalScore);
    const used = HINTS - hints;
    const stars = used === 0 && time <= PAR[diff] ? 3 : used <= 1 && time <= PAR[diff] * 2 ? 2 : 1;
    const key = `gl-scr-best-${mode === "daily" ? `daily-${todayKey()}` : mode}`;
    const prev = store<number>(key);
    const newBest = prev === null || time < prev;
    if (newBest) store(key, time);
    const p = profile ?? loadProfile();
    const r = recordGame(p, {
      won: true,
      score: totalScore,
      difficulty: `scramble-${diff}`,
      daily: mode === "daily" ? todayKey() : null,
      secs: time,
    });
    setProfile({ ...p });
    if (mode === "daily") {
      store(`gl-scr-daily-${todayKey()}`, 1);
      setDailyDone(true);
    }
    say("win", pick(t.nice));
    setTimeout(() => {
      scSfx.win();
      haptic([20, 40, 20, 40, 60]);
      particles.current?.fireworks();
    }, 350);
    setTimeout(
      () =>
        setEnd({
          result: "won",
          title: t.solved,
          body: t.solvedBody,
          stars,
          cells: [
            { label: c.score, value: totalScore.toLocaleString(locale) },
            { label: c.time, value: fmt(time) },
            { label: c.hintBtn, value: String(used) },
          ],
          xp: r.xpGained,
          hats: r.newHats,
          leveled: r.leveledUp,
          newBest,
          primary: { label: c.playAgain, onClick: () => begin(mode === "daily" ? "medium" : mode) },
        }),
      1500,
    );
  };

  /** Word `k` is right (`word` is what the player spelled): splash, score, then on to the next word. */
  const solve = (k: number, word: string) => {
    const done = solved.map((w, i) => (i === k ? word : w));
    setSolved(done);
    setFlash(k);
    setLesson(null);
    const now = Date.now();
    const nextCombo = now - lastSolve.current < COMBO_MS ? Math.min(combo + 1, 5) : 1;
    lastSolve.current = now;
    setCombo(nextCombo);
    const gain = lettersOf(word).length * 40 * MULT[diff] * nextCombo;
    const nScore = score + gain;
    setScore(nScore);
    const pt = centerOfRow();
    particles.current?.ripple(pt.x, pt.y, 90 + lettersOf(word).length * 10, "#C8F53B");
    particles.current?.burst(pt.x, pt.y);
    scSfx.cascade(lettersOf(word).length * 2);
    haptic([10, 30, 10]);
    const target = puzzle.words[k];
    const left = done.filter((w) => !w).length;
    say("happy", target && word !== target ? t.alsoWord(word) : left === 1 ? t.lastOne : pick(t.nice));
    busy.current = true;
    setTimeout(() => {
      busy.current = false;
      setFlash(null);
      if (race) {
        const nk = nextUnsolved(k, done);
        if (nk >= 0) setCur(nk);
        return;
      }
      const nk = nextUnsolved(k, done);
      if (nk < 0) finish(nScore);
      else setCur(nk);
    }, 750);
  };

  const wrong = (k: number) => {
    setShake(true);
    scSfx.unflag();
    haptic([30, 30, 30]);
    say("nervous", pick(t.wrong));
    busy.current = true;
    setTimeout(() => {
      setShake(false);
      busy.current = false;
      // the letters you placed go back to the tray; Hops' locked letters stay
      setStates((all) =>
        all.map((x, i) => (i === k ? { ...x, slots: x.slots.map((v, j) => (x.locked[j] ? v : null)) } : x)),
      );
    }, 620);
  };

  onReply.current = (d) => {
    const r = d as { ok?: number; word?: string; miss?: number };
    if (!race) return;
    if (typeof r.ok === "number" && r.word) solve(r.ok, r.word);
    else if (typeof r.miss === "number") wrong(r.miss);
  };

  const check = (next: WordState) => {
    if (next.slots.some((v) => v === null)) return;
    const attempt = next.slots.map((li) => letters[li!]);
    if (race) {
      table.send({ t: "race", d: { k: cur, word: attempt.join("") } });
      busy.current = true;
      setTimeout(() => (busy.current = false), 900);
      return;
    }
    if (isAnswer(puzzle.words[cur], attempt, dictionary(locale))) solve(cur, attempt.join(""));
    else wrong(cur);
  };

  const used = new Set(st.slots.filter((v): v is number => v !== null));

  const place = (li: number) => {
    if (!playing || busy.current || used.has(li)) return;
    unlock();
    const pos = st.slots.findIndex((v) => v === null);
    if (pos < 0) return;
    const next = { ...st, slots: st.slots.map((v, j) => (j === pos ? li : v)) };
    setState(cur, next);
    if (lesson) setLesson(null);
    scSfx.tap();
    haptic(4);
    check(next);
  };

  const takeBack = (pos: number) => {
    if (!playing || busy.current || st.slots[pos] === null || st.locked[pos]) return;
    setState(cur, { ...st, slots: st.slots.map((v, j) => (j === pos ? null : v)) });
    scSfx.unflag();
  };

  const backspace = () => {
    for (let j = n - 1; j >= 0; j--) {
      if (st.slots[j] !== null && !st.locked[j]) return takeBack(j);
    }
  };

  const clearAll = () => {
    if (!playing || busy.current) return;
    setState(cur, { ...st, slots: st.slots.map((v, j) => (st.locked[j] ? v : null)) });
  };

  const shuffle = () => {
    if (!playing || busy.current) return;
    unlock();
    const order = st.order.slice();
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    setState(cur, { ...st, order });
    scSfx.pop(2);
  };

  const skip = () => {
    if (status !== "playing" || busy.current) return;
    const nk = nextUnsolved(cur, solved);
    if (nk >= 0 && nk !== cur) {
      setCur(nk);
      setLesson(null);
      scSfx.tap();
    }
  };

  /** Hint: put the next right letter in its slot and lock it there. */
  const hint = () => {
    if (!playing || busy.current || hints <= 0 || race) return;
    const L = lettersOf(puzzle.words[cur]);
    const pos = L.findIndex((ch, j) => st.slots[j] === null || letters[st.slots[j]!] !== ch);
    if (pos < 0) return;
    // a free copy of the letter (not locked in another slot)
    const li = letters.findIndex((ch, i) => ch === L[pos] && !st.slots.some((v, j) => v === i && st.locked[j]));
    if (li < 0) return;
    const slots = st.slots.map((v, j) => (j === pos ? li : v === li ? null : v));
    const locked = st.locked.map((v, j) => v || j === pos);
    const next = { ...st, slots, locked };
    setState(cur, next);
    setHints(hints - 1);
    setScore((x) => Math.max(0, x - 30 * MULT[diff]));
    setLesson(null);
    scSfx.flag();
    check(next);
  };

  // "Teach me": Hops points at the letter to place next and says how to find it
  const useTeach = () => {
    if (!playing || race) return;
    unlock();
    const placed = st.slots.map((v) => (v === null ? null : letters[v]));
    const l = teach(puzzle.words[cur], placed);
    const li = letters.findIndex((ch, i) => ch === l.letter && !used.has(i));
    const text = l.kind === "first" ? t.teach.first(l.letter) : l.kind === "pair" ? t.teach.pair(l.pair!) : t.teach.next(l.letter, l.pos);
    setLesson({ text, li, pos: l.pos, k: cur });
    say("think", text);
    scSfx.flag();
  };

  keyHandler.current = (e: KeyboardEvent) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = (e.target as HTMLElement)?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    if (e.key === "Backspace") {
      backspace();
      e.preventDefault();
    } else if (e.key === " ") {
      shuffle();
      e.preventDefault();
    } else if (e.key === "Escape") {
      clearAll();
    } else if (e.key.length === 1) {
      const ch = e.key.toLocaleUpperCase(locale === "tr" ? "tr" : locale);
      const li = st.order.find((i) => !used.has(i) && letters[i] === ch);
      if (li !== undefined) {
        place(li);
        e.preventDefault();
      }
    }
  };

  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    ...(xmas ? [] : [{ id: "daily", label: c.daily, daily: true, done: dailyDone }]),
    ...onlineMode(table, embedded, "race", o.race),
  ];
  const hideBoard = race && (counting || table.phase !== "live");
  const teachHere = lesson && lesson.k === cur && !race ? lesson : null;

  return (
    <GameShell
      locale={locale}
      room={{ id: xmas ? "scrambleXmas" : "scramble", title: gameName("scramble", locale), board: true, icon: xmas ? "/covers/scramble-christmas.webp" : undefined }}
      scene="wordsearch"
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
          <Stat label={c.score}>
            <StarIcon />
            <b>{score}</b>
          </Stat>
        </>
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      progress={Math.round((nSolved / total) * 100)}
      end={end}
      help={t.help}
      lesson={race ? null : (lesson?.text ?? null)}
      teach={!race ? { onClick: useTeach, disabled: !playing } : null}
      overlay={
        race && !end ? (
          table.phase !== "live" ? (
            <OnlineOverlay table={table} locale={locale} game="scramble" />
          ) : (
            <RaceCountdown table={table} locale={locale} game="scramble" />
          )
        ) : undefined
      }
      below={
        <div className={`${s.below} ${xmas ? "" : s.fridge}`}>
          {race && <RaceStrip table={table} locale={locale} />}
          <div className={sh.controls}>
            <button type="button" className={`${sh.btn} ${s.tool}`} onClick={shuffle} disabled={!playing}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ verticalAlign: "-3px" }}>
                <path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5" />
              </svg>{" "}
              {t.shuffle}
            </button>
            {!race && (
              <button aria-label={`${c.hintBtn} · ${hints}`} data-tip={`${c.hintBtn} · ${hints}`} type="button" className={`${sh.btn} ${s.tool}`} onClick={hint} disabled={!playing || hints <= 0}>
                <HintIcon n={hints} />
              </button>
            )}
            <button type="button" className={`${sh.btn} ${s.tool}`} onClick={skip} disabled={status !== "playing" || total - nSolved < 2}>
              {t.skip} <span aria-hidden="true">›</span>
            </button>
          </div>
          {race && <OnlineBar table={table} locale={locale} showTurn={false} />}
          {!race && (
            <div className={sh.controls}>
              <button data-newgame type="button" className={`${sh.btn} ${s.tool}`} onClick={() => begin(mode)}>
                {c.newGame}
              </button>
            </div>
          )}
        </div>
      }
    >
      <div className={`${s.wrap} ${xmas ? s.xmas : s.fridge}`} style={hideBoard ? { filter: "blur(10px)" } : undefined} aria-hidden={hideBoard || undefined}>
        <div className={s.slab} style={{ "--n": Math.max(n, 5) } as CSSProperties}>
          <div className={s.head}>
            <p className={s.theme}>
              <span>{t.theme}</span> {puzzle.theme.name}
            </p>
            <p className={s.count}>{t.wordOf(cur + 1, total)}</p>
          </div>
          <div className={s.dots} role="group" aria-label={t.found}>
            {puzzle.scrambles.map((sc, k) => (
              <button
                key={k}
                type="button"
                className={`${s.dot} ${solved[k] ? s.dotDone : ""} ${k === cur ? s.dotCur : ""}`}
                aria-label={solved[k] ? `${k + 1}: ${solved[k]}` : t.wordOf(k + 1, total)}
                aria-current={k === cur || undefined}
                onClick={() => {
                  if (status !== "playing" || busy.current) return;
                  setCur(k);
                  setLesson(null);
                }}
              >
                {sc.length}
              </button>
            ))}
          </div>
          <div
            ref={answerRow}
            className={`${s.answer} ${shake ? s.shake : ""} ${flash === cur ? s.solved : ""}`}
            role="group"
            aria-label={t.answer}
          >
            {(solved[cur] ? lettersOf(solved[cur]!) : st.slots.map((li) => (li === null ? null : letters[li]))).map((ch, j) => (
              <button
                key={j}
                type="button"
                className={`${s.slot} ${ch ? s.slotFull : ""} ${st.locked[j] && !solved[cur] ? s.slotLocked : ""} ${teachHere && teachHere.pos === j ? s.slotTeach : ""}`}
                style={{ "--i": j } as CSSProperties}
                onClick={() => takeBack(j)}
                aria-label={ch ?? "_"}
              >
                {ch}
              </button>
            ))}
          </div>
          <div className={s.tray} role="group" aria-label={t.letters}>
            {st.order.map((li) => (
              <button
                key={li}
                type="button"
                className={`${s.tile} ${used.has(li) || solved[cur] ? s.tileUsed : ""} ${teachHere && teachHere.li === li ? s.tileTeach : ""}`}
                onClick={() => place(li)}
                disabled={used.has(li) || !!solved[cur]}
                aria-label={letters[li]}
              >
                {letters[li]}
              </button>
            ))}
          </div>
          {nSolved > 0 && (
            <ul className={s.found} aria-label={t.found}>
              {solved.map((w, k) =>
                w ? (
                  <li key={k} className={flash === k ? s.foundNew : ""}>
                    {w}
                  </li>
                ) : null,
              )}
            </ul>
          )}
          {combo > 1 && status === "playing" && <span className={s.combo}>×{combo}</span>}
        </div>
      </div>
      {race && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}
