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

type Mode = Difficulty | "daily";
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
  const diff: Difficulty = mode === "daily" ? "medium" : mode;

  const say = useCallback((m: Mood, t: string) => {
    setMood(m);
    setQuip(t);
  }, []);

  const begin = useCallback(
    (m: Mode) => {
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
    [locale, say, c, x.start],
  );

  useEffect(() => {
    const p = loadProfile();
    setProfile(p);
    setDailyDone(isDailyDone(p, "crossword"));
    const sv = store<Save>(SAVE);
    const deep = takeDailyLink();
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
    if (status !== "playing" || !puzzle) return;
    const id = setInterval(
      () => !document.hidden && setElapsed((e) => e + 1),
      1000,
    );
    return () => clearInterval(id);
  }, [status, puzzle]);

  useEffect(() => {
    if (status !== "playing" || !puzzle) return;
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
  }, [status, mode, locale, puzzle, input, revealed, elapsed, hints]);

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
    if (status !== "playing" || !active) return;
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
    if (status !== "playing" || !active) return;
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
  ];

  return (
    <GameShell
      locale={locale}
      scene="crossword"
      modes={modes}
      mode={mode}
      onMode={(m) => begin(m as Mode)}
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
      below={
        <div className={s.below}>
          <div className={s.clueBar}>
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
          <div className={sh.controls}>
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
          </div>
          <div className={s.lists}>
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
      <div className={s.wrap}>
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
      <Particles ref={particles} />
    </GameShell>
  );
}
