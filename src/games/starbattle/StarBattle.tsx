"use client";

import { MenuLayer, useOwnPeek } from "../shared/MenuClose";
import { DndEye } from "../shared/DndEye";
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";
import { createPortal } from "react-dom";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard, type EndParts } from "../shared/GameShell";
import { AudioMenu } from "../shared/AudioMenu";
import { HopChip } from "../shared/HopChip";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { takeDailyLink, todayKey } from "../shared/dailies";
import { dailyNumber, hashSeed } from "../minesweeper/engine";
import { toggleFull, useBoxVars, useFull, useFullHeight, useSideways } from "../shared/edgeFrame";
import { blocks, clashes, isSolved, nextStep, solve, type Mark, type Puzzle, type Step } from "./engine";
import puzzles from "./puzzles.json";
import { sbStrings } from "./strings";
import s from "./starbattle.module.css";
import { TurnExit } from "../shared/TurnExit";
import { useTurnHeld } from "../shared/turnHold";

type Level = "easy" | "medium" | "hard";
type Mode = Level | "daily";
type Phase = "menu" | "play";
const RAW = puzzles as Record<Level, string[]>;
const SIZE: Record<Level, number> = { easy: 6, medium: 8, hard: 10 };
/** Seconds for three stars. */
const PAR: Record<Level, number> = { easy: 75, medium: 210, hard: 420 };
const FONTS = "/fonts/escaperoom.css"; // Cormorant Garamond, self-hosted
const SAVE = "gl-starbattle-save";
const DONE = (l: Level) => `gl-starbattle-done-${l}`;
const MENU = "gl-starbattle-level";
/** The daily walks every medium puzzle in a shuffled order per round, from this day. */
const DAILY_FROM = "2026-11-18";

const parse = (str: string): Puzzle => {
  const n = Math.round(Math.sqrt(str.length));
  return { n, reg: [...str].map((ch) => parseInt(ch, 36)) };
};
const levelOf = (m: Mode): Level => (m === "daily" ? "medium" : m);

function dailyIndex(key: string): number {
  const pool = RAW.medium.length;
  const [y, mo, d] = key.split("-").map(Number);
  const [y0, m0, d0] = DAILY_FROM.split("-").map(Number);
  const day = Math.max(0, Math.round((Date.UTC(y, mo - 1, d) - Date.UTC(y0, m0 - 1, d0)) / 86_400_000));
  const round = Math.floor(day / pool);
  const order = Array.from({ length: pool }, (_, i) => i);
  let seed = hashSeed(`starbattle-round-${round}`);
  for (let i = pool - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1103515245) + 12345) >>> 0;
    const j = seed % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order[day % pool];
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

type Save = { mode: Mode; idx: number; day: string | null; marks: Mark[]; ms: number; teaches: number };

const fmt = (sec: number) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];

/** Glass colours (light at the top-left, deep at the edge) for up to ten panes. */
const GLASS: [string, string][] = [
  ["#ef6a80", "#b02a45"],
  ["#6aa3f0", "#2d5fb0"],
  ["#f2c25a", "#b98314"],
  ["#5fd09f", "#22895e"],
  ["#a888ec", "#6440b4"],
  ["#f29464", "#bd5326"],
  ["#5cd2e0", "#1d93a3"],
  ["#ea78bd", "#a8337c"],
  ["#c9d86a", "#7f9227"],
  ["#8fb2c9", "#3f6680"],
];

const STAR_PATH = "M12 1.5l2.9 6.4 6.9.8-5.1 4.7 1.4 6.9L12 16.9l-6.1 3.4 1.4-6.9-5.1-4.7 6.9-.8z";
const icon = (d: React.ReactNode, size = 20) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
);

export function StarBattle({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const t = sbStrings[locale];
  const [phase, setPhase] = useState<Phase>("menu");
  const [level, setLevel] = useState<Level>("medium");
  const [mode, setMode] = useState<Mode>("medium");
  const [idx, setIdx] = useState(0);
  const [marks, setMarks] = useState<Mark[]>([]);
  const [hist, setHist] = useState<Mark[][]>([]);
  const [status, setStatus] = useState<"playing" | "won">("playing");
  const [elapsed, setElapsed] = useState(0);
  const [teaches, setTeaches] = useState(0);
  const [lesson, setLesson] = useState<(Step & { text: string }) | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState("");
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [dailyDone, setDailyDone] = useState(false);
  const [saved, setSaved] = useState<Save | null>(null);
  const [focus, setFocus] = useState(0);
  const [lit, setLit] = useState(false);
  const full = useFull();
  const boxVars = useBoxVars();
  const { touch, sideways } = useSideways();
  const turnHeld = useTurnHeld();
  const rootRef = useRef<HTMLDivElement>(null);
  const fullH = useFullHeight(rootRef, full);
  const stage = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const started = useRef<number | null>(null);
  const carried = useRef(0);
  const recorded = useRef(false);

  const puzzle = useMemo<Puzzle>(() => parse(RAW[levelOf(mode)][idx] ?? RAW.medium[0]), [mode, idx]);
  const solution = useMemo(() => solve(puzzle) ?? [], [puzzle]);
  const n = puzzle.n;
  const bad = useMemo(() => clashes(puzzle, marks), [puzzle, marks]);
  const starCount = marks.filter((m) => m === 2).length;
  /** Easy shows where stars can no longer go (faintly). */
  const ruled = useMemo(() => {
    if (levelOf(mode) !== "easy") return new Set<number>();
    const out = new Set<number>();
    marks.forEach((m, i) => {
      if (m === 2) for (const j of blocks(puzzle, i)) out.add(j);
    });
    return out;
  }, [mode, marks, puzzle]);

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  // fonts, profile, saved game, the daily link
  useEffect(() => {
    if (!document.querySelector("link[data-sb-fonts]")) {
      const l = document.createElement("link");
      l.rel = "stylesheet";
      l.href = FONTS;
      l.dataset.sbFonts = "1";
      document.head.appendChild(l);
    }
    setProfile(loadProfile());
    const lv = store<Level>(MENU);
    if (lv && SIZE[lv]) setLevel(lv);
    setDailyDone(!!store(`gl-starbattle-daily-${todayKey()}`));
    const sv = store<Save>(SAVE);
    if (sv && (sv.mode !== "daily" || sv.day === todayKey())) setSaved(sv);
    if (takeDailyLink()) begin("daily");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // the clock runs while playing and the tab is visible
  const elapsedSec = () => Math.floor((carried.current + (started.current ? Date.now() - started.current : 0)) / 1000);
  useEffect(() => {
    if (phase !== "play" || status !== "playing") return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setElapsed(elapsedSec());
    }, 500);
    const vis = () => {
      if (document.hidden && started.current) {
        carried.current += Date.now() - started.current;
        started.current = null;
      } else if (!document.hidden && !started.current) started.current = Date.now();
    };
    document.addEventListener("visibilitychange", vis);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", vis);
    };
  }, [phase, status]);

  // keep the game to come back to
  useEffect(() => {
    if (phase !== "play" || status !== "playing" || !marks.length) return;
    store<Save>(SAVE, { mode, idx, day: mode === "daily" ? todayKey() : null, marks, ms: carried.current + (started.current ? Date.now() - started.current : 0), teaches });
  }, [marks, phase, status, mode, idx, teaches]);

  function begin(m: Mode, resume?: Save) {
    unlock();
    const lv = levelOf(m);
    let i: number;
    if (resume) i = resume.idx;
    else if (m === "daily") i = dailyIndex(todayKey());
    else {
      const done = new Set(store<number[]>(DONE(lv)) ?? []);
      const open = RAW[lv].map((_, k) => k).filter((k) => !done.has(k));
      i = open.length ? pick(open) : Math.floor(Math.random() * RAW[lv].length);
    }
    const p = parse(RAW[lv][i]);
    setMode(m);
    setIdx(i);
    setMarks(resume?.marks ?? new Array(p.n * p.n).fill(0));
    setHist([]);
    setStatus("playing");
    setTeaches(resume?.teaches ?? 0);
    setLesson(null);
    setEnd(null);
    setLit(false);
    setFocus(0);
    recorded.current = false;
    carried.current = resume?.ms ?? 0;
    started.current = Date.now();
    setElapsed(Math.floor(carried.current / 1000));
    setPhase("play");
    setSaved(null);
    if (m !== "daily") store(MENU, m);
    say("idle", t.quip.start);
  }

  const toMenu = () => {
    if (status === "playing" && phase === "play" && marks.some((x) => x)) {
      setSaved({ mode, idx, day: mode === "daily" ? todayKey() : null, marks, ms: carried.current + (started.current ? Date.now() - started.current : 0), teaches });
    }
    setEnd(null);
    setPhase("menu");
    setDailyDone(!!store(`gl-starbattle-daily-${todayKey()}`));
  };  // Menu lays the menu over the game (Shoaib, 22 Nov 2026): ✕ / Escape go back to it untouched
  const peek = useOwnPeek(phase === "play");


  const finish = () => {
    if (recorded.current) return;
    recorded.current = true;
    const sec = elapsedSec();
    setElapsed(sec);
    carried.current = sec * 1000;
    started.current = null;
    setStatus("won");
    setLesson(null);
    store(SAVE, null);
    const lv = levelOf(mode);
    const stars = (sec <= PAR[lv] ? 3 : sec <= PAR[lv] * 2 ? 2 : 1) - (teaches > 2 ? 1 : 0);
    const score = Math.max(50, Math.round(SIZE[lv] ** 2 * 12 - sec * (lv === "easy" ? 1 : 0.6) - teaches * 40));
    const p = profile ?? loadProfile();
    const r = recordGame(p, { won: true, score, difficulty: `starbattle-${mode === "daily" ? "daily" : lv}`, daily: mode === "daily" ? todayKey() : null });
    setProfile({ ...p });
    const done = new Set(store<number[]>(DONE(lv)) ?? []);
    done.add(idx);
    store(DONE(lv), [...done]);
    if (mode === "daily") {
      store(`gl-starbattle-daily-${todayKey()}`, 1);
      setDailyDone(true);
    }
    setLit(true);
    say("happy", t.quip.won);
    sfx.win();
    haptic([20, 40, 60]);
    const box = stage.current?.getBoundingClientRect();
    if (box) particles.current?.burst(box.width / 2, box.height / 2.4);
    window.setTimeout(() => {
      setEnd({
        result: "won",
        title: pick(t.won),
        body: t.wonBody(fmt(sec)),
        stars: Math.max(1, stars),
        cells: [
          { label: t.time, value: fmt(sec) },
          { label: c.teachBtn, value: String(teaches) },
          { label: c.score, value: score.toLocaleString(locale) },
        ],
        xp: r.xpGained,
        hats: r.newHats,
        leveled: r.leveledUp,
        newBest: r.newBestScore,
        primary: { label: mode === "daily" ? t.changeLevel : t.next, onClick: () => (mode === "daily" ? toMenu() : begin(mode)) },
        secondary: { label: t.menu, onClick: toMenu },
      });
    }, 1300);
  };

  const apply = (next: Mark[]) => {
    setHist((h) => [...h.slice(-199), marks]);
    setMarks(next);
    setLesson(null);
    const cl = clashes(puzzle, next);
    if (cl.size) say("nervous", t.quip.clash);
    if (isSolved(puzzle, next)) {
      // the only solution: stars that obey every rule are the answer
      finish();
    }
  };

  const setCell = (i: number, m: Mark) => {
    if (status !== "playing" || marks[i] === m) return;
    const next = marks.slice();
    next[i] = m;
    if (m === 2) sfx.flag();
    else sfx.tap();
    haptic(m === 2 ? 14 : 6);
    apply(next);
  };
  const cycle = (i: number) => setCell(i, ((marks[i] + 1) % 3) as Mark);

  // tap cycles empty → dot → star → empty; a drag dots every empty cell it crosses
  const drag = useRef<{ id: number; from: number; moved: boolean; painted: Set<number> } | null>(null);
  const cellAt = (x: number, y: number) => {
    const el = document.elementFromPoint(x, y) as HTMLElement | null;
    const v = el?.closest("[data-cell]")?.getAttribute("data-cell");
    return v == null ? -1 : Number(v);
  };
  const onDown = (e: RPointerEvent, i: number) => {
    if (status !== "playing") return;
    unlock();
    (e.target as HTMLElement).releasePointerCapture?.(e.pointerId);
    drag.current = { id: e.pointerId, from: i, moved: false, painted: new Set() };
    setFocus(i);
  };
  const onMove = (e: RPointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const i = cellAt(e.clientX, e.clientY);
    if (i < 0 || (i === d.from && !d.moved)) return;
    if (!d.moved) {
      d.moved = true;
      if (marks[d.from] === 0) d.painted.add(d.from);
    }
    if (marks[i] === 0) d.painted.add(i);
    setMarks((m) => {
      const next = m.slice();
      for (const k of d.painted) if (next[k] === 0) next[k] = 1;
      return next;
    });
  };
  const onUp = (e: RPointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    if (!d.moved) {
      cycle(d.from);
      return;
    }
    // the drag already drew its dots; keep them as one step for Undo
    setHist((h) => [...h.slice(-199), marks.map((m, k) => (d.painted.has(k) && m === 1 ? 0 : m))]);
    sfx.tap();
  };

  const onKey = (e: RKeyboardEvent) => {
    const r = Math.floor(focus / n), col = focus % n;
    const go = (rr: number, cc: number) => {
      e.preventDefault();
      const k = Math.max(0, Math.min(n - 1, rr)) * n + Math.max(0, Math.min(n - 1, cc));
      setFocus(k);
      (stage.current?.querySelector(`[data-cell="${k}"]`) as HTMLElement | null)?.focus();
    };
    if (e.key === "ArrowUp") go(r - 1, col);
    else if (e.key === "ArrowDown") go(r + 1, col);
    else if (e.key === "ArrowLeft") go(r, col - 1);
    else if (e.key === "ArrowRight") go(r, col + 1);
    else if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      cycle(focus);
    } else if (e.key === "." || e.key.toLowerCase() === "x") setCell(focus, 1);
    else if (e.key === "*" || e.key.toLowerCase() === "s") setCell(focus, 2);
    else if (e.key === "Backspace" || e.key === "Delete") setCell(focus, 0);
    else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
      e.preventDefault();
      undo();
    }
  };

  const undo = () => {
    if (!hist.length || status !== "playing") return;
    setMarks(hist[hist.length - 1]);
    setHist((h) => h.slice(0, -1));
    setLesson(null);
    sfx.tap();
  };
  const clearAll = () => {
    if (status !== "playing" || !marks.some((m) => m)) return;
    apply(new Array(n * n).fill(0));
  };

  // Teach me: a wrong star first, then the next logical step
  const teach = () => {
    if (status !== "playing") return;
    unlock();
    setTeaches((k) => k + 1);
    const wrongStar = marks.findIndex((m, i) => m === 2 && !solution.includes(i));
    if (wrongStar >= 0) {
      setLesson({ kind: "single", cells: [wrongStar], mark: 0, text: t.lesson.wrong });
      say("nervous", t.lesson.wrong);
      return;
    }
    // a dot where the star must go: clear it first
    const wrongDot = solution.find((i) => marks[i] === 1);
    const m = marks.map((x, i) => (x === 1 && i === wrongDot ? 0 : x)) as Mark[];
    const st = nextStep(puzzle, m, solution);
    if (!st) {
      setLesson(null);
      say("happy", t.lesson.done);
      return;
    }
    const g = st.group ? t.group[st.group.kind] : "";
    const text =
      st.kind === "touch"
        ? t.lesson.touch
        : st.kind === "single"
          ? t.lesson.single(g || t.group.reg)
          : st.kind === "squeeze"
            ? t.lesson.squeeze(g)
            : t.lesson.lines(Math.max(1, new Set(st.cells.map((k) => Math.floor(k / n))).size), true);
    setLesson({ ...st, text });
    say("think", text);
    sfx.flag();
  };

  // ---- drawing ----------------------------------------------------------------------------------------
  const reg = puzzle.reg;
  const lead = (i: number, dr: number, dc: number) => {
    const r = Math.floor(i / n) + dr, col = (i % n) + dc;
    return r < 0 || r >= n || col < 0 || col >= n || reg[r * n + col] !== reg[i];
  };
  const hint = new Set(lesson?.cells ?? []);
  const groupCells = new Set(lesson?.group?.cells ?? []);

  const cells = marks.map((m, i) => {
    const [a, b] = GLASS[reg[i] % GLASS.length];
    const style = {
      "--a": a,
      "--b": b,
      // lead lines: thick between colours, a thin seam inside one
      borderTop: lead(i, -1, 0) ? "3px solid #0b0d14" : "1px solid rgba(11,13,20,.45)",
      borderLeft: lead(i, 0, -1) ? "3px solid #0b0d14" : "1px solid rgba(11,13,20,.45)",
      borderBottom: lead(i, 1, 0) ? "3px solid #0b0d14" : "0",
      borderRight: lead(i, 0, 1) ? "3px solid #0b0d14" : "0",
    } as CSSProperties;
    const label = t.cell(Math.floor(i / n) + 1, (i % n) + 1, t.marks[m === 2 ? "star" : m === 1 ? "dot" : "empty"]);
    return (
      <button
        key={i}
        type="button"
        role="gridcell"
        className={s.cell}
        style={style}
        data-cell={i}
        data-mark={m}
        data-bad={bad.has(i) || undefined}
        data-ruled={(m === 0 && ruled.has(i)) || undefined}
        data-hint={hint.has(i) || undefined}
        data-group={(!hint.has(i) && groupCells.has(i)) || undefined}
        data-lit={lit || undefined}
        aria-label={label}
        tabIndex={i === focus ? 0 : -1}
        onPointerDown={(e) => onDown(e, i)}
        onFocus={() => setFocus(i)}
      >
        {m === 2 ? (
          <svg className={s.star} viewBox="0 0 24 24" aria-hidden="true">
            <path d={STAR_PATH} />
          </svg>
        ) : m === 1 ? (
          <span className={s.dot} aria-hidden="true" />
        ) : null}
      </button>
    );
  });

  const skin = (p: EndParts) => {
    const e = p.end;
    return (
      <div className={s.endCard}>
        <div className={s.endMoon} aria-hidden="true" />
        <h2 className={s.endTitle}>{e.title}</h2>
        {e.stars !== undefined && (
          <div className={s.endStars} aria-label={`${c.stars}: ${e.stars}`}>
            {[1, 2, 3].map((k) => (
              <svg key={k} viewBox="0 0 24 24" data-on={k <= (e.stars ?? 0) || undefined} aria-hidden="true">
                <path d={STAR_PATH} />
              </svg>
            ))}
          </div>
        )}
        {e.body && <p className={s.endBody}>{e.body}</p>}
        <div className={s.endStats}>
          {e.cells.map((x) => (
            <span key={x.label}>
              <small>{x.label}</small>
              <b>{x.value}</b>
            </span>
          ))}
        </div>
        {mode === "daily" && <p className={s.endNote}>{t.newIn(...untilTomorrow())}</p>}
        {p.badges}
        <div className={s.endRewards}>{p.rewards}</div>
        {p.goal && <p className={s.endNote}>{p.goal}</p>}
        <button type="button" className={s.primary} onClick={e.primary.onClick} autoFocus>
          {e.primary.label}
        </button>
        <div className={s.endRow}>
          {p.share}
          {e.secondary && (
            <button type="button" className={s.ghost} onClick={e.secondary.onClick}>
              {e.secondary.label}
            </button>
          )}
        </div>
        {p.foot}
      </div>
    );
  };

  const lv = levelOf(mode);
  const modeLabel = mode === "daily" ? `${c.dailyTitle(dailyNumber())}` : `${t.levels[lv]} · ${t.sizes[lv]}`;
  const best = profile?.bestScore?.[`starbattle-${lv}`];

  const bar = (
    <div className={s.bar} data-gl-bar>
      <button type="button" className={s.iconBtn} onClick={phase === "play" ? peek.open : undefined} aria-label={t.menu} disabled={phase !== "play"}>
        {icon(<path d="M4 7h16M4 12h16M4 17h16" />)}
      </button>
      <HopChip className={s.hop} quiet />
      <div className={s.barTitle}>
        <b>{t.title}</b>
        {phase === "play" && <small>{modeLabel}</small>}
      </div>
      <AudioMenu locale={locale} className={s.iconBtn} />
      <DndEye locale={locale} className={s.iconBtn} />
      <button type="button" className={s.iconBtn} onClick={() => toggleFull(full, touch)} aria-label={full ? t.fullOff : t.fullOn}>
        {full
          ? icon(<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />)
          : icon(<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />)}
      </button>
    </div>
  );

  const menu = (
    <div className={s.menu}>
      <div className={s.moon} aria-hidden="true" />
      <h2 className={s.menuTitle}>{t.title}</h2>
      <p className={s.tagline}>{t.tagline}</p>
      <ol className={s.rules}>
        {t.rules.map((r, k) => (
          <li key={k}>{r}</li>
        ))}
      </ol>
      <div className={s.levels} role="radiogroup" aria-label={c.difficulty}>
        {(["easy", "medium", "hard"] as Level[]).map((l) => (
          <button key={l} type="button" role="radio" aria-checked={level === l} className={s.levelBtn} data-on={level === l || undefined} onClick={() => setLevel(l)}>
            <b>{t.levels[l]}</b>
            <small>{t.sizes[l]}</small>
          </button>
        ))}
      </div>
      <button type="button" className={s.primary} onClick={() => begin(level)}>
        {t.play}
      </button>
      {saved && (
        <button type="button" className={s.ghost} onClick={() => begin(saved.mode, saved)}>
          {t.resume} · {saved.mode === "daily" ? t.daily : `${t.levels[levelOf(saved.mode)]}`}
        </button>
      )}
      <button type="button" className={s.dailyBtn} onClick={() => begin("daily")} data-done={dailyDone || undefined}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d={STAR_PATH} />
        </svg>
        <span>
          <b>{t.daily}</b>
          <small>{dailyDone ? t.dailyDone : `${c.dailyTitle(dailyNumber())} · ${t.sizes.medium}`}</small>
        </span>
      </button>
    </div>
  );

  return (
    <GameShell
      locale={locale}
      scene="starbattle"
      modes={[{ id: mode, label: modeLabel }]}
      mode={mode}
      onMode={() => {}}
      hideModes
      stats={null}
      edge
      noCoach
      hopInside
      noAudio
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
      teach={phase === "play" && status === "playing" ? { onClick: teach, disabled: false } : null}
    >
      <div ref={rootRef} className={s.root} data-phase={phase} data-gl-whole={full || undefined} style={full && fullH ? { height: fullH } : undefined}>
        <div className={s.rays} aria-hidden="true" />
        {bar}
        {peek.on && (
          <MenuLayer locale={locale} onClose={peek.close} onLeave={toMenu} className={s.peekLayer} belowPrev>
            {menu}
          </MenuLayer>
        )}
        {phase === "menu" ? (
          menu
        ) : (
          <div className={s.play}>
            <div className={s.stats}>
              <span>
                <small>{t.stars}</small>
                <b>
                  {starCount} / {n}
                </b>
              </span>
              <span>
                <small>{t.time}</small>
                <b>{fmt(elapsed)}</b>
              </span>
              {best ? (
                <span>
                  <small>{t.best}</small>
                  <b>{best.toLocaleString(locale)}</b>
                </span>
              ) : null}
            </div>
            <div className={s.boardBox} ref={boxVars}>
              <div className={s.window} data-lit={lit || undefined}>
                <div className={s.windowMoon} aria-hidden="true" />
                <div
                  className={s.grid}
                  role="grid"
                  aria-label={t.board(n)}
                  style={{ "--n": n } as CSSProperties}
                  onPointerMove={onMove}
                  onPointerUp={onUp}
                  onPointerCancel={() => (drag.current = null)}
                  onKeyDown={onKey}
                >
                  {cells}
                </div>
              </div>
            </div>
            <p className={s.how}>{lesson ? lesson.text : t.howTap}</p>
            <div className={s.actions}>
              <button type="button" className={s.ghost} onClick={undo} disabled={!hist.length || status !== "playing"}>
                {icon(<><path d="M9 14 4 9l5-5" /><path d="M4 9h10a6 6 0 0 1 0 12h-3" /></>, 18)}
                {t.undo}
              </button>
              <button type="button" className={s.ghost} onClick={clearAll} disabled={status !== "playing" || !marks.some((m) => m)}>
                {t.clear}
              </button>
            </div>
          </div>
        )}
        <Particles ref={particles} />
      </div>
      {sideways && !turnHeld &&
        createPortal(
          <div className={s.turnCard} role="dialog" aria-label={t.turnTitle}>
            <svg viewBox="0 0 24 24" className={s.turnIcon} aria-hidden="true">
              <rect x="7" y="2" width="10" height="20" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
            </svg>
            <b>{t.turnTitle}</b>
            <span>{t.turnSub}</span>
            <TurnExit locale={locale} />
          </div>,
          document.body,
        )}
    </GameShell>
  );
}

function untilTomorrow(): [number, number] {
  const now = new Date();
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const min = Math.max(0, Math.round((next.getTime() - now.getTime()) / 60000));
  return [Math.floor(min / 60), min % 60];
}
