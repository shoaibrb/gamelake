"use client";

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
import { haptic, sfx, unlock } from "../shared/sfx";
import sh from "../shared/shell.module.css";
import { keyboards, normalizeKey } from "./clues";
import {
  dailyPuzzle,
  generate,
  todayKey,
  type Difficulty,
  type Dir,
  type Entry,
  type Puzzle,
} from "./engine";
import s from "./crossword.module.css";
import { isDailyDone, takeDailyLink } from "../shared/dailies";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay } from "../shared/Online";
import { fmtTime, onlineStrings } from "../shared/onlineStrings";
import type { RacePuzzle } from "../shared/tableProtocol";
import { useTable } from "../shared/useTable";
import { finishVs } from "../shared/vs";

type Mode = Difficulty | "daily" | "race";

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
const SAVE = "gl-cw-save";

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

export function Crossword({ locale }: { locale: Locale }) {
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
  const recordedRound = useRef(0);
  const sentPct = useRef(-1);
  const [, tick] = useState(0);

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
      if (!mine) sfx.pop(4);
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
    onWrong: (n) => {
      say("nervous", o.wrong(n));
      sfx.unflag();
      haptic([30, 30, 30]);
    },
  });
  const view = race ? table.view : null;

  const begin = useCallback(
    (m: Mode) => {
      if (m === "race") {
        // keep the last grid under the "play someone" card until the table hands out a puzzle
        setMode("race");
        setEnd(null);
        setStatus("won");
        raceRound.current = 0;
        recordedRound.current = 0;
        say("idle", o.raceIntro);
        return;
      }
      const p = m === "daily" ? dailyPuzzle(locale) : generate(locale, m);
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
    if (code) {
      setPuzzle(generate(locale, "medium"));
      begin("race");
      void table.join(code.toUpperCase());
      return;
    }
    if (
      sv &&
      (!deep || sv.mode === "daily") &&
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
    } else begin(deep ? "daily" : "easy");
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
  const startsAt = view?.startsAt ? table.local(view.startsAt) : 0;
  const counting = race && view?.status === "playing" && Date.now() < startsAt;
  useEffect(() => {
    if (!race || !view?.puzzle || view.round === raceRound.current) return;
    raceRound.current = view.round;
    const p = fromRace(view.puzzle);
    setPuzzle(p);
    setInput(p.solution.map(() => ""));
    setCursor(p.entries[0].cells[0]);
    setDir(p.entries[0].dir);
    setWrong(new Set());
    setRevealed(new Set());
    setDone(new Set());
    setElapsed(0);
    setEnd(null);
    sentPct.current = -1;
    setStatus(view.status === "playing" ? "playing" : "won");
    say("think", o.getReady);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, view?.round, view?.puzzle]);
  useEffect(() => {
    if (!race || view?.status !== "playing") return;
    const id = setInterval(() => {
      tick((n) => n + 1);
      if (startsAt && Date.now() >= startsAt) setElapsed(Math.floor((Date.now() - startsAt) / 1000));
    }, 250);
    return () => clearInterval(id);
  }, [race, view?.status, startsAt]);
  const wasCounting = useRef(false);
  useEffect(() => {
    if (wasCounting.current && !counting && race && view?.status === "playing") {
      say("happy", o.go);
      sfx.flag();
    }
    wasCounting.current = counting;
  }, [counting, race, view?.status, say, o.go]);

  // the race finished: record it once and show the result
  useEffect(() => {
    if (!race || !view || view.status !== "over" || view.round === 0 || recordedRound.current === view.round) return;
    recordedRound.current = view.round;
    setStatus("won");
    const them = view.seats[view.you === 0 ? 1 : 0];
    const name = them?.name ?? "";
    const result: "won" | "lost" | "draw" = view.winner === "draw" ? "draw" : view.winner === view.you ? "won" : "lost";
    const r = finishVs("crossword", "online", result, profile);
    setProfile(r.profile);
    const winTime = view.winner !== "draw" && view.winner !== null ? view.times?.[view.winner] : null;
    const why =
      view.reason === "left"
        ? result === "won" ? o.left(name) : ""
        : winTime != null
          ? result === "won" ? o.youSolved(fmtTime(winTime)) : o.theySolved(name, fmtTime(winTime))
          : "";
    if (result === "won") {
      setTimeout(() => {
        sfx.win();
        haptic([20, 40, 20, 40, 60]);
        particles.current?.fireworks();
      }, 300);
      say("win", why || o.youWin);
    } else {
      sfx.boom();
      say("lost", why || o.theyWin(name));
    }
    const gone = view.reason === "left";
    setTimeout(
      () =>
        setEnd({
          result,
          title: result === "won" ? o.youWin : result === "lost" ? o.theyWin(name) : x.solved,
          body: why || o.raceBody,
          cells: [
            { label: o.tableScore, value: `${view.score[view.you]}–${view.score[view.you === 0 ? 1 : 0]}` },
            { label: c.time, value: winTime != null ? fmtTime(winTime) : "—" },
          ],
          xp: r.xp,
          hats: r.hats,
          leveled: r.leveled,
          primary: gone
            ? { label: o.quickMatch, onClick: () => { setEnd(null); table.leave(); void table.quickMatch(); } }
            : {
                label: o.rematch,
                onClick: () => {
                  setEnd(null);
                  table.send({ t: "rematch" });
                  say("think", o.rematchWaiting(name));
                },
              },
          secondary: { label: o.leave, onClick: () => { setEnd(null); table.leave(); say("idle", o.raceIntro); } },
        }),
      1200,
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, view?.status, view?.round]);
  useEffect(() => {
    if (!race || !view || view.status !== "over") return;
    const other = view.you === 0 ? 1 : 0;
    if (view.rematch[other] && !view.rematch[view.you]) say("happy", o.wantsRematch(view.seats[other]?.name ?? ""));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, view?.rematch?.[0], view?.rematch?.[1]]);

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
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => keyHandler.current(e);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (!puzzle) return <div style={{ minHeight: 480 }} />;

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
    const key = `gl-cw-best-${mode === "daily" ? `daily-${todayKey()}` : mode}`;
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
      sfx.win();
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
    if (race) {
      // only the table knows the answers: report progress, and send the grid once it's full
      const open = puzzle.solution.filter((v) => v !== null).length;
      const pct = Math.round((puzzle.solution.filter((v, i) => v !== null && next[i]).length / open) * 100);
      if (pct !== sentPct.current) {
        sentPct.current = pct;
        table.send({ t: "progress", pct: Math.min(pct, 99) });
      }
      if (pct === 100) table.send({ t: "solve", letters: next });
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
        sfx.cascade(e.cells.length * 3);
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
    setInput(next);
    if (wrong.has(cursor)) {
      const w = new Set(wrong);
      w.delete(cursor);
      setWrong(w);
    }
    sfx.tap();
    haptic(4);
    // advance to the next square in this word
    const k = active.cells.indexOf(cursor);
    if (k < active.cells.length - 1) setCursor(active.cells[k + 1]);
    afterChange(next);
  };

  const backspace = () => {
    if (status !== "playing" || !active || counting) return;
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
    sfx.unflag();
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
      sfx.unflag();
    } else {
      say("happy", hop.happy[2]);
      sfx.flag();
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
    sfx.flag();
    afterChange(next);
  };

  // physical keyboard
  keyHandler.current = (e: KeyboardEvent) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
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
    } else if (e.key.length === 1) {
      const ch = normalizeKey(e.key, locale);
      if (ch) {
        type(ch);
        e.preventDefault();
      }
    }
  };

  const activeSet = new Set(active?.cells ?? []);
  const filled = puzzle.solution.filter(
    (v, i) => v !== null && input[i],
  ).length;
  const total = puzzle.solution.filter((v) => v !== null).length;
  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "daily", label: c.daily, daily: true, done: dailyDone },
    ...(table.available && !embedded ? [{ id: "race", label: o.race }] : []),
  ];
  const them = view ? view.seats[view.you === 0 ? 1 : 0] : null;
  const theirPct = view?.progress?.[view.you === 0 ? 1 : 0] ?? 0;
  const hideGrid = race && (counting || table.phase !== "live");

  return (
    <GameShell
      locale={locale}
      scene="crossword"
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
      overlay={
        race && !end ? (
          table.phase !== "live" ? (
            <OnlineOverlay table={table} locale={locale} race />
          ) : counting ? (
            <div className={s.countdown} role="status">
              <span>{o.getReady}</span>
              <b>{Math.max(1, Math.ceil((startsAt - Date.now()) / 1000))}</b>
            </div>
          ) : undefined
        ) : undefined
      }
      below={
        <div className={s.below}>
          {race && table.phase === "live" && (
            <div className={s.raceBars}>
              <div>
                <span>{o.you}</span>
                <span className={s.raceBar}>
                  <span style={{ width: `${Math.round((filled / total) * 100)}%` }} />
                </span>
              </div>
              <div>
                <span>{them?.name ?? "…"}</span>
                <span className={`${s.raceBar} ${s.raceThem}`}>
                  <span style={{ width: `${theirPct}%` }} />
                </span>
              </div>
            </div>
          )}
          <div className={s.clueBar} style={hideGrid ? { visibility: "hidden" } : undefined}>
            <button
              type="button"
              className={s.arrow}
              aria-label="Previous clue"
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
              aria-label="Next clue"
              onClick={() => nextEntry(1)}
            >
              ›
            </button>
          </div>
          <div className={s.kb} role="group" aria-label="Keyboard">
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
                    onClick={() => type(ch)}
                  >
                    {ch}
                  </button>
                ))}
                {r === keyboards[locale].length - 1 && (
                  <button
                    type="button"
                    className={`${s.key} ${s.back}`}
                    aria-label="Backspace"
                    onClick={backspace}
                  >
                    ⌫
                  </button>
                )}
              </div>
            ))}
          </div>
          {!race && <div className={sh.controls}>
            <button
              type="button"
              className={sh.btn}
              onClick={check}
              disabled={status !== "playing"}
            >
              ✓ {x.check}
            </button>
            <button
              type="button"
              className={sh.btn}
              onClick={reveal}
              disabled={hints <= 0 || status !== "playing"}
            >
              💡 {x.reveal} ({hints})
            </button>
            <button
              type="button"
              className={sh.btn}
              onClick={() => begin(mode)}
            >
              {c.newGame}
            </button>
          </div>}
          {race && <OnlineBar table={table} locale={locale} myColor="#C8F53B" theirColor="#FF8A57" showTurn={false} />}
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
                        className={`${active === e ? s.liOn : ""} ${done.has(`${e.num}${e.dir}`) ? s.liDone : ""}`}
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
      }
    >
      <div className={s.wrap} style={hideGrid ? { filter: "blur(10px)" } : undefined} aria-hidden={hideGrid || undefined}>
        <div
          className={s.board}
          style={
            { "--cols": puzzle.cols, "--rows": puzzle.rows } as CSSProperties
          }
          role="grid"
          aria-label="Crossword"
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
                className={`${s.cell} ${activeSet.has(i) ? s.inWord : ""} ${i === cursor ? s.cursor : ""} ${wrong.has(i) ? s.wrong : ""} ${revealed.has(i) ? s.revealed : ""}`}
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
      {race && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}
