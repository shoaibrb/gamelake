"use client";

import { EmbedEndBrand } from "../shared/GameShell";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { CoachHelp } from "@/games/shared/Coach";
import type { Locale } from "@/lib/i18n";
import { Mascot, type Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import {
  levelFromXp,
  loadProfile,
  nextHatGoal,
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
  dailyPuzzle,
  generate,
  lineCells,
  matchWord,
  snapLine,
  todayKey,
  type Difficulty,
  type Puzzle,
} from "./engine";
import { wsStrings } from "./strings";
import s from "./wordsearch.module.css";
import { isDailyDone, takeDailyLink } from "../shared/dailies";

type Mode = Difficulty | "daily";

const HINTS_PER_GAME = 3;
const COMBO_WINDOW_MS = 9000;
const DIFF_MULT: Record<Difficulty, number> = { easy: 1, medium: 2, hard: 4 };
const PAR: Record<Difficulty, number> = { easy: 90, medium: 180, hard: 300 };
const SAVE_KEY = "gl-ws-save";
/** Highlighter colours for found words (translucent over the letters). */
const INKS = [
  "#C8F53B",
  "#1FD1C1",
  "#FF8A57",
  "#FFC93C",
  "#FF7AA8",
  "#8C7BFF",
  "#5FD8F0",
  "#9BE36B",
  "#FFB23C",
  "#C59BFF",
  "#6EE7B7",
  "#F9A8D4",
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

export function WordSearch({ locale }: { locale: Locale }) {
  const t = wsStrings[locale];
  const [mode, setMode] = useState<Mode>("easy");
  const diff: Difficulty = mode === "daily" ? "medium" : mode;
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
  const [justFound, setJustFound] = useState<number | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.idle[0]);
  const [popups, setPopups] = useState<Popup[]>([]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [endInfo, setEndInfo] = useState<EndInfo | null>(null);
  const [showEnd, setShowEnd] = useState(false);
  const [newBest, setNewBest] = useState(false);
  const [muted, setMutedState] = useState(false);
  const [music, setMusicState] = useState(false);
  const [dailyDone, setDailyDone] = useState(false);
  const [copied, setCopied] = useState(false);
  const [phone, setPhone] = useState(false);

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
      const p = m === "daily" ? dailyPuzzle(locale) : generate(locale, m);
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
      setShowEnd(false);
      setEndInfo(null);
      setNewBest(false);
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

  useEffect(() => {
    setMutedState(isMuted());
    setMusicState(isMusicOn());
    const p = loadProfile();
    setProfile(p);
    setDailyDone(isDailyDone(p, "wordsearch"));
    requestMusic();
    const mq = window.matchMedia("(max-width: 640px)");
    setPhone(mq.matches);
    const onMq = () => setPhone(mq.matches);
    mq.addEventListener("change", onMq);
    const sv = store<Save>(SAVE_KEY);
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
      setFound(sv.found);
      setOrder(sv.found.map((f, k) => (f ? k : -1)).filter((k) => k >= 0));
      setElapsed(sv.elapsed);
      setScore(sv.score);
      scoreRef.current = sv.score;
      setHints(sv.hints);
    } else begin(deep ? "daily" : "easy");
    return () => {
      mq.removeEventListener("change", onMq);
      releaseMusic();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (status !== "playing" || !puzzle) return;
    const id = setInterval(() => {
      if (!document.hidden) setElapsed((e) => e + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [status, puzzle]);

  useEffect(() => {
    if (status !== "playing" || !puzzle) return;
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
  }, [status, mode, locale, puzzle, found, elapsed, score, hints]);

  useEffect(() => {
    if (combo <= 1) return;
    const id = setTimeout(() => {
      comboRef.current = 1;
      setCombo(1);
    }, COMBO_WINDOW_MS);
    return () => clearTimeout(id);
  }, [combo, score]);

  if (!puzzle) return <div className={ms.root} style={{ minHeight: 480 }} />;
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

  const submit = (cells: number[]) => {
    setSel([]);
    if (status !== "playing" || cells.length < 2) return;
    const k = matchWord(puzzle, found, cells);
    if (k < 0) {
      setMiss(cells);
      setTimeout(() => setMiss(null), 450);
      sfx.unflag();
      haptic(12);
      if (Math.random() < 0.3) say("nervous", true);
      return;
    }
    const f = found.slice();
    f[k] = true;
    setFound(f);
    setOrder((o) => [...o, k]);
    setHintCell(null);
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
    scoreRef.current += gained;
    setScore(scoreRef.current);
    const mid = cells[Math.floor(cells.length / 2)];
    popup(mid, `+${gained}${c > 1 ? ` ×${c}` : ""}`, c >= 3 || len >= 8);
    const pt = centerOf(mid);
    particles.current?.splash(pt.x, pt.y, 0.8 + len * 0.08);
    particles.current?.ripple(
      pt.x,
      pt.y,
      50 + len * 8,
      INKS[order.length % INKS.length],
    );
    sfx.cascade(len * 3);
    haptic([10, 30, 10]);

    if (f.every(Boolean)) {
      finish();
      say("win", false);
      setTimeout(() => {
        sfx.win();
        haptic([20, 40, 20, 40, 60]);
        particles.current?.fireworks();
      }, 350);
      setTimeout(() => setShowEnd(true), 1500);
    } else if (c >= 4) say("happy", true, `${t.combo} ×${c}!`);
    else say("happy", true);
  };

  /** Tap-tap selection: first tap marks the start, second tap the end. */
  const tapCell = (i: number) => {
    if (status !== "playing") return;
    if (pending === null) {
      setPending(i);
      sfx.tap();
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
      sfx.tap();
    }
  };

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (status !== "playing" || e.button === 2) return;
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
    if (status !== "playing" || hints <= 0) return;
    const left = puzzle.words.map((_, k) => k).filter((k) => !found[k]);
    if (!left.length) return;
    const k = pick(left);
    setHints((h) => h - 1);
    setHintCell(puzzle.words[k].cells[0]);
    scoreRef.current = Math.max(0, scoreRef.current - 30 * DIFF_MULT[diff]);
    setScore(scoreRef.current);
    sfx.flag();
    say("think", false, t.hintSay);
  };

  const share = async () => {
    if (!profile) return;
    const text = t.shareText(
      dailyNumber(),
      puzzle.theme.name,
      fmtTime(elapsed),
      score,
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

  const nFound = found.filter(Boolean).length;
  const progress = Math.round(
    (nFound / Math.max(1, puzzle.words.length)) * 100,
  );
  const lvl = levelFromXp(profile?.xp ?? 0);
  const hat = profile?.hat ?? "none";
  const goal = profile ? nextHatGoal(profile, locale) : null;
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
  const wordsSorted = puzzle.words
    .map((w, k) => ({ w, k }))
    .sort((a, b) => a.w.word.localeCompare(b.w.word, locale));

  return (
    <div className={`${ms.root} ${s.root}`}>
      <div className={ms.top}>
        <div className={ms.seg} role="group" aria-label={t.difficulty}>
          {(["easy", "medium", "hard", "daily"] as Mode[]).map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              className={`${ms.segBtn} ${m === "daily" ? ms.segDaily : ""}`}
              onClick={() => begin(m)}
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
              ) : (
                t[m]
              )}
            </button>
          ))}
        </div>
        <div className={ms.stats}>
          <span className={ms.stat} title={t.words}>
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
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="M15.5 15.5 L21 21" />
            </svg>
            <span className="sr-only">{t.words}: </span>
            <b>
              {nFound}/{puzzle.words.length}
            </b>
          </span>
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
          <span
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
          </span>
        </div>
      </div>

      <div className={`${ms.hopRow} ${s.hop}`}>
        <Mascot mood={mood} size={phone ? 62 : 104} hat={hat} />
        <div className={ms.bubbleCol}>
          <p className={ms.bubble} aria-live="polite">
            {quip}
          </p>
        </div>
        <div className={ms.playerStrip}>
          <span className={ms.levelPill}>
            {t.level} <b>{lvl.level}</b>
          </span>
          <span className={ms.xpBar} aria-hidden="true">
            <span
              style={{ width: `${Math.round((lvl.into / lvl.need) * 100)}%` }}
            />
          </span>
        </div>
      </div>

      <div ref={stage} className={`${ms.stage} ${s.stage}`}>
        <div
          className={`${ms.water} ${ms.scene}`}
          style={{ "--scene": "url(/scenes/wordsearch.webp)" } as CSSProperties}
          aria-hidden="true"
        >
          <span className={ms.caustics} />
          <span className={ms.caustics2} />
          <span className={ms.waves} />
        </div>
        <div className={ms.progress} aria-hidden="true">
          <span style={{ width: `${progress}%` }} />
        </div>
        <div className={s.slab}>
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
            </svg>
            {puzzle.letters.map((ch, i) => (
              <span
                key={i}
                role="gridcell"
                aria-label={ch}
                className={`${s.cell} ${selSet.has(i) ? s.cellSel : ""} ${i === focus ? s.cellFocus : ""} ${cellInk.has(i) ? s.cellFound : ""}`}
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

        {showEnd && profile && endInfo && (
          <div className={ms.end} role="dialog" aria-label={t.won}>
            <div className={ms.card} data-result="won">
              <Mascot mood="win" size={104} hat={hat} />
              <h2 className={ms.endTitle}>{t.won}</h2>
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
                  <small>{mode === "daily" ? t.daily : t.streak}</small>
                  <b>
                    🔥 {mode === "daily" ? profile.dailyStreak : profile.streak}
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
                {mode === "daily" && (
                  <button type="button" className={ms.ghost} onClick={share}>
                    {copied ? t.copied : t.share}
                  </button>
                )}
                <button
                  type="button"
                  className={ms.play}
                  onClick={() => begin(mode === "daily" ? "medium" : mode)}
                  autoFocus
                >
                  {mode === "daily" ? t.next : t.playAgain}
                </button>
              </div>
              <EmbedEndBrand locale={locale} />
            </div>
          </div>
        )}
      </div>

      {/* ---- Word list ---- */}
      <ul
        className={s.words}
        aria-label={`${t.words}: ${t.found(nFound, puzzle.words.length)}`}
      >
        <li className={s.themeChip}>{puzzle.theme.name}</li>
        {wordsSorted.map(({ w, k }) => (
          <li
            key={k}
            className={`${s.word} ${found[k] ? s.wordFound : ""} ${justFound === k ? s.wordNew : ""}`}
            style={
              found[k] ? ({ "--ink": inkOf(k) } as CSSProperties) : undefined
            }
          >
            {w.word}
          </li>
        ))}
        <li className={s.hintChipItem}>
          <button
            type="button"
            className={s.hintChip}
            onClick={useHint}
            disabled={hints <= 0 || status !== "playing"}
            aria-label={`${t.hintBtn}, ${t.hintsLeft(hints)}`}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 18 h6 M10 21 h4 M12 3 a6 6 0 0 0 -3.5 10.9 c.8 .7 1.5 1.6 1.5 2.1 h4 c0 -.5 .7 -1.4 1.5 -2.1 A6 6 0 0 0 12 3 Z" />
            </svg>
            {t.hintBtn} · {hints}
          </button>
        </li>
      </ul>

      <div className={s.tools}>
        <button
          type="button"
          className={ms.toolBtn}
          onClick={useHint}
          disabled={hints <= 0 || status !== "playing"}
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
            <path d="M9 18 h6 M10 21 h4 M12 3 a6 6 0 0 0 -3.5 10.9 c.8 .7 1.5 1.6 1.5 2.1 h4 c0 -.5 .7 -1.4 1.5 -2.1 A6 6 0 0 0 12 3 Z" />
          </svg>
          <span>
            {t.hintBtn}
            <small>{t.hintsLeft(hints)}</small>
          </span>
        </button>
        <button
          type="button"
          className={`${ms.newBtn} ${s.newBtn}`}
          onClick={() => begin(mode)}
        >
          {t.newGame}
        </button>
      </div>

      <div className={ms.footerRow}>
        <p className={ms.hint}>
          <CoachHelp />
          {mode === "daily" && dailyDone && status !== "playing"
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
