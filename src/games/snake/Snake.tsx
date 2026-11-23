"use client";

import { a11yStrings } from "@/games/shared/a11yStrings";
import { HOLD_EVENT } from "../shared/turnHold";
import { gameName } from "@/lib/gameNames";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, Stat, StarIcon, type EndCard } from "../shared/GameShell";
import { chrome, extra } from "../shared/gameStrings";
import { msStrings } from "../minesweeper/strings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import sh from "../shared/shell.module.css";
import s from "./snake.module.css";
import { snakeTeach } from "./strings";
import { coach, type Coach } from "./teach";

type Mode = "easy" | "medium" | "hard";
type P = { x: number; y: number };
type Food = P & { kind: "apple" | "berry" | "pear"; born: number };

const N = 15; // cells per side
const STEP: Record<Mode, number> = { easy: 150, medium: 115, hard: 85 };
const MULT: Record<Mode, number> = { easy: 1, medium: 2, hard: 3 };
const DIRS: Record<string, P> = { up: { x: 0, y: -1 }, down: { x: 0, y: 1 }, left: { x: -1, y: 0 }, right: { x: 1, y: 0 } };
/** "Teach me" slows the snake down by this much, so there's time to read Hops' tip. */
const TEACH_SLOW = 1.4;
/** A new coaching line waits at least this long, so each one can be read. */
const TIP_MS = 2600;
/** A turn shows within this long: the rest of the current step is sped up to fit. */
const RUSH_MS = 40;
const stepFor = (st: { mode: Mode; snake: P[]; teach: boolean }) =>
  Math.round(Math.max(55, STEP[st.mode] - Math.floor(st.snake.length / 5) * 3) * (st.teach ? TEACH_SLOW : 1));

function readBest(m: Mode): number {
  try {
    return Number(localStorage.getItem(`gl-snake-best-${m}`) ?? 0);
  } catch {
    return 0;
  }
}
function writeBest(m: Mode, v: number) {
  try {
    localStorage.setItem(`gl-snake-best-${m}`, String(v));
  } catch {
    /* storage unavailable */
  }
}
function pick<T>(l: readonly T[]) {
  return l[Math.floor(Math.random() * l.length)];
}

export function Snake({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const x = extra.snake[locale];
  const tt = snakeTeach[locale];
  const [teachOn, setTeachOn] = useState(false);
  const [lesson, setLesson] = useState<string | null>(null);
  const [mode, setMode] = useState<Mode>("easy");
  const [status, setStatus] = useState<"ready" | "playing" | "paused" | "over">("ready");
  const [score, setScore] = useState(0);
  const [len, setLen] = useState(3);
  const [best, setBest] = useState(0);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState<string>(x.start);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [shake, setShake] = useState(false);

  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  // the lawn, painted once per size
  const bg = useRef<HTMLCanvasElement | null>(null);
  // game state lives in refs so the RAF loop never waits on React
  const g = useRef({
    snake: [] as P[],
    prev: [] as P[],
    dir: DIRS.right,
    queue: [] as P[],
    food: [] as Food[],
    last: 0,
    acc: 0,
    /** How much faster the current step runs because a turn is waiting (1 = normal pace). */
    rush: 1,
    grow: 0,
    score: 0,
    combo: 0,
    lastEat: 0,
    mode: "easy" as Mode,
    status: "ready" as "ready" | "playing" | "paused" | "over",
    blink: 0,
    /** "Teach me" is on: slower steps and Hops' safe way drawn on the water. */
    teach: false,
    /** Teach me was on at some point while this game was played: its score is practice. */
    coached: false,
    tip: null as Coach | null,
    tipKind: "",
    tipAt: 0,
  });
  const swipe = useRef<{ x: number; y: number; id: number } | null>(null);
  const fx = () => particles.current;

  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);

  const free = (snake: P[], food: Food[]): P => {
    for (;;) {
      const p = { x: Math.floor(Math.random() * N), y: Math.floor(Math.random() * N) };
      if (!snake.some((q) => q.x === p.x && q.y === p.y) && !food.some((q) => q.x === p.x && q.y === p.y)) return p;
    }
  };

  /** Work out Hops' tip for the snake as it is now; a new kind of tip is said out loud (not too often). */
  const refreshTip = (quiet = false) => {
    const st = g.current;
    if (!st.teach || st.status === "over" || !st.snake.length) {
      st.tip = null;
      return;
    }
    const dir = st.queue.length ? st.queue[st.queue.length - 1] : st.dir;
    st.tip = coach(st.snake, dir, st.grow, st.food, N, st.mode === "hard");
    if (!st.tip || quiet) return;
    const now = performance.now();
    const urgent = st.tip.kind === "stuck" || st.tip.kind === "corner";
    if (st.tip.kind !== st.tipKind && (urgent || now - st.tipAt > TIP_MS)) {
      st.tipKind = st.tip.kind;
      st.tipAt = now;
      const text = tt.on(st.tip.kind);
      setLesson(text);
      say(urgent ? "nervous" : "think", text);
    }
  };
  const tipRef = useRef(refreshTip);
  useEffect(() => {
    tipRef.current = refreshTip;
  });

  const toggleTeach = () => {
    unlock();
    const st = g.current;
    const on = !st.teach;
    st.teach = on;
    setTeachOn(on);
    if (on) {
      // once a game has been coached, its score is practice
      if (st.status !== "ready") st.coached = true;
      refreshTip(true);
      st.tipKind = "";
      st.tipAt = performance.now();
      setLesson(tt.hello);
      say("think", tt.hello);
    } else {
      st.tip = null;
      st.tipKind = "";
      setLesson(null);
    }
    haptic(4);
  };

  const reset = useCallback(
    (m: Mode) => {
      const st = g.current;
      const mid = Math.floor(N / 2);
      st.snake = [
        { x: mid, y: mid },
        { x: mid - 1, y: mid },
        { x: mid - 2, y: mid },
      ];
      st.prev = st.snake.map((p) => ({ ...p }));
      st.dir = DIRS.right;
      st.queue = [];
      st.rush = 1;
      st.food = [];
      st.grow = 0;
      st.score = 0;
      st.combo = 0;
      st.mode = m;
      st.status = "ready";
      st.coached = false;
      st.tipKind = "";
      st.tipAt = 0;
      st.food.push({ ...free(st.snake, st.food), kind: "apple", born: performance.now() });
      st.food.push({ ...free(st.snake, st.food), kind: "berry", born: performance.now() });
      setMode(m);
      setStatus("ready");
      setScore(0);
      setLen(3);
      setEnd(null);
      setBest(readBest(m));
      say("idle", x.start);
      tipRef.current(true);
    },
    [say, x.start],
  );

  useEffect(() => {
    setProfile(loadProfile());
    reset("easy");
  }, [reset]);

  const start = () => {
    unlock();
    const st = g.current;
    if (st.status === "ready" || st.status === "paused") {
      if (st.teach) st.coached = true;
      st.status = "playing";
      st.last = performance.now();
      st.acc = 0;
      st.rush = 1;
      setStatus("playing");
      if (!st.teach) say("happy", pick(msStrings[locale].hop.happy));
    }
  };

  const turn = (name: keyof typeof DIRS) => {
    const st = g.current;
    if (st.status !== "playing") start();
    const d = DIRS[name];
    const lastDir = st.queue.length ? st.queue[st.queue.length - 1] : st.dir;
    if (d.x === -lastDir.x && d.y === -lastDir.y) return; // no reversing into yourself
    if (d.x === lastDir.x && d.y === lastDir.y) return;
    if (st.queue.length < 3) st.queue.push(d);
    // respond right away: the head glides quickly (not jumps) to the middle of its square and turns there,
    // instead of waiting out the rest of the step
    if (st.status === "playing" && st.queue.length === 1) {
      const left = stepFor(st) - st.acc;
      st.rush = left > RUSH_MS ? left / RUSH_MS : 1;
    }
    if (st.teach) tipRef.current();
    haptic(4);
  };

  const cellPx = () => (canvas.current ? canvas.current.getBoundingClientRect().width / N : 20);
  const toStage = (p: P) => {
    const cv = canvas.current?.getBoundingClientRect();
    const st = stage.current?.getBoundingClientRect();
    if (!cv || !st) return { x: 0, y: 0 };
    const cp = cv.width / N;
    return { x: cv.left - st.left + (p.x + 0.5) * cp, y: cv.top - st.top + (p.y + 0.5) * cp };
  };

  const gameOver = () => {
    const st = g.current;
    st.status = "over";
    setStatus("over");
    sfx.boom();
    haptic([60, 40, 120]);
    setShake(true);
    setTimeout(() => setShake(false), 500);
    const head = toStage(st.snake[0]);
    fx()?.splash(head.x, head.y, 1.8);
    st.tip = null;
    const practice = st.coached;
    say("lost", practice ? tt.practice : x.overBody);
    const prevBest = readBest(st.mode);
    // a coached game is practice: it doesn't set a best or go on the leaderboard
    const newBest = !practice && st.score > prevBest;
    if (newBest) {
      writeBest(st.mode, st.score);
      setBest(st.score);
    }
    const p = profile ?? loadProfile();
    const r = recordGame(p, { won: st.snake.length >= 10, score: st.score, difficulty: `snake-${st.mode}`, practice });
    setProfile({ ...p });
    const stars = st.snake.length >= 30 ? 3 : st.snake.length >= 18 ? 2 : st.snake.length >= 10 ? 1 : 0;
    setTimeout(
      () =>
        setEnd({
          result: stars > 0 ? "won" : "lost",
          title: x.over,
          body: practice ? `${x.overBody} ${tt.practice}` : x.overBody,
          stars,
          cells: [
            { label: c.score, value: st.score.toLocaleString() },
            { label: x.length, value: String(st.snake.length) },
            { label: c.best, value: Math.max(prevBest, st.score).toLocaleString() },
          ],
          xp: r.xpGained,
          hats: r.newHats,
          leveled: r.leveledUp,
          newBest,
          primary: { label: c.playAgain, onClick: () => reset(st.mode) },
        }),
      900,
    );
  };

  const step = () => {
    const st = g.current;
    if (st.queue.length) st.dir = st.queue.shift()!;
    st.prev = st.snake.map((p) => ({ ...p }));
    const head = st.snake[0];
    let nx = head.x + st.dir.x;
    let ny = head.y + st.dir.y;
    const walls = st.mode === "hard";
    if (!walls) {
      nx = (nx + N) % N;
      ny = (ny + N) % N;
    } else if (nx < 0 || ny < 0 || nx >= N || ny >= N) return gameOver();
    // moving into the tail cell is fine when the tail moves away this step
    const body = st.grow > 0 ? st.snake : st.snake.slice(0, -1);
    if (body.some((p) => p.x === nx && p.y === ny)) return gameOver();
    st.snake.unshift({ x: nx, y: ny });
    if (st.grow > 0) st.grow--;
    else st.snake.pop();
    // wrapping: keep prev positions continuous for interpolation
    if (!walls && (Math.abs(nx - head.x) > 1 || Math.abs(ny - head.y) > 1)) st.prev[0] = { x: nx - st.dir.x, y: ny - st.dir.y };

    const fi = st.food.findIndex((f) => f.x === nx && f.y === ny);
    if (fi >= 0) {
      const f = st.food[fi];
      const now = performance.now();
      st.combo = now - st.lastEat < 3500 ? Math.min(5, st.combo + 1) : 1;
      st.lastEat = now;
      const base = f.kind === "pear" ? 50 : 10;
      const gained = base * MULT[st.mode] * st.combo;
      st.score += gained;
      st.grow += f.kind === "pear" ? 3 : 1;
      st.food.splice(fi, 1);
      if (f.kind !== "pear") st.food.push({ ...free(st.snake, st.food), kind: Math.random() < 0.5 ? "apple" : "berry", born: now });
      if (f.kind !== "pear" && Math.random() < 0.12 && !st.food.some((q) => q.kind === "pear")) st.food.push({ ...free(st.snake, st.food), kind: "pear", born: now });
      setScore(st.score);
      setLen(st.snake.length + st.grow);
      const pt = toStage({ x: nx, y: ny });
      fx()?.splash(pt.x, pt.y, f.kind === "pear" ? 1.4 : 0.6);
      if (f.kind === "pear") {
        sfx.cascade(16);
        fx()?.ripple(pt.x, pt.y, 90, "#dcc58c");
        say("happy", `+${gained}!`);
      } else {
        sfx.pop(Math.min(8, st.combo + 2));
        if (st.combo >= 3) say("happy", `×${st.combo}!`);
      }
      haptic(10);
    }
    // the golden pear fades after 7 s
    st.food = st.food.filter((f) => f.kind !== "pear" || performance.now() - f.born < 7000);
  };

  // Render loop
  useEffect(() => {
    let raf = 0;
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      const cv = canvas.current;
      if (!cv) return;
      const st = g.current;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const W = cv.clientWidth;
      if (cv.width !== Math.round(W * dpr)) {
        cv.width = Math.round(W * dpr);
        cv.height = Math.round(W * dpr);
      }
      const ctx = cv.getContext("2d")!;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cp = W / N;

      if (st.status === "playing") {
        const dt = Math.min(100, now - st.last);
        st.last = now;
        const stepMs = stepFor(st);
        let stepped = false;
        if (st.rush > 1) {
          // a turn is waiting: finish this step faster, then carry on at the normal pace
          st.acc += dt * st.rush;
          if (st.acc >= stepMs) {
            st.acc = Math.min(stepMs * 0.25, (st.acc - stepMs) / st.rush);
            st.rush = 1;
            step();
            stepped = true;
          }
        } else st.acc += dt;
        while (st.acc >= stepMs && st.status === "playing") {
          st.acc -= stepMs;
          step();
          stepped = true;
        }
        if (stepped && st.teach) tipRef.current();
      }
      const stepMs = stepFor(st);
      const k = st.status === "playing" ? Math.min(1, st.acc / stepMs) : 1;

      // the lawn: a soft sage check, painted once per size
      if (!bg.current || bg.current.width !== cv.width) bg.current = paintLawn(W, dpr);
      ctx.drawImage(bg.current, 0, 0, W, W);
      if (st.mode === "hard") {
        // Hard: a low clipped hedge all round (the edges are walls)
        ctx.strokeStyle = "rgba(94, 129, 89, 0.9)";
        ctx.lineWidth = Math.max(3, cp * 0.16);
        ctx.strokeRect(cp * 0.08, cp * 0.08, W - cp * 0.16, W - cp * 0.16);
      }

      for (const f of st.food) drawFood(ctx, f, cp, now);

      // snake: interpolated centre points
      const pts = st.snake.map((p, i) => {
        const q = st.prev[i] ?? st.prev[st.prev.length - 1] ?? p;
        const jump = Math.abs(p.x - q.x) > 1 || Math.abs(p.y - q.y) > 1;
        const ix = jump ? p.x : q.x + (p.x - q.x) * k;
        const iy = jump ? p.y : q.y + (p.y - q.y) * k;
        return { x: (ix + 0.5) * cp, y: (iy + 0.5) * cp };
      });
      drawSnake(ctx, pts, cp, st.dir, now, st.status === "over");
      if (st.teach && st.tip && st.status !== "over") drawTip(ctx, st.tip, st.snake[0], cp, now);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // keyboard
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const map: Record<string, keyof typeof DIRS> = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right", w: "up", s: "down", a: "left", d: "right", z: "up", q: "left", W: "up", S: "down", A: "left", D: "right", Z: "up", Q: "left" };
      const d = map[e.key];
      if (d) {
        if ((e.target as HTMLElement)?.tagName === "INPUT") return;
        e.preventDefault();
        if (g.current.status === "over") return;
        turn(d);
      } else if (e.key === " ") {
        const st = g.current;
        if (st.status === "playing") {
          st.status = "paused";
          setStatus("paused");
          e.preventDefault();
        } else if (st.status !== "over") {
          start();
          e.preventDefault();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // test hook: only when a test sets window.__GL_TEST__ before the page loads
  useEffect(() => {
    const w = window as unknown as {
      __GL_TEST__?: boolean;
      __snake?: () => unknown;
      __snakeSet?: (snake: P[], dir: keyof typeof DIRS, food: P[]) => void;
    };
    if (!w.__GL_TEST__) return;
    w.__snake = () => {
      const st = g.current;
      return { snake: st.snake, food: st.food, status: st.status, teach: st.teach, coached: st.coached, tip: st.tip, stepMs: stepFor(st) };
    };
    w.__snakeSet = (snake, dir, food) => {
      const st = g.current;
      st.snake = snake.map((p) => ({ ...p }));
      st.prev = st.snake.map((p) => ({ ...p }));
      st.dir = DIRS[dir];
      st.queue = [];
      st.rush = 1;
      st.grow = 0;
      st.food = food.map((f) => ({ ...f, kind: "apple" as const, born: performance.now() }));
      st.tipKind = "";
      st.tipAt = 0;
      setLen(snake.length);
      tipRef.current();
    };
  }, []);

  // pause when the tab is hidden
  useEffect(() => {
    const onVis = (e?: Event) => {
      if ((document.hidden || e?.type === HOLD_EVENT) && g.current.status === "playing") {
        g.current.status = "paused";
        setStatus("paused");
      }
    };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener(HOLD_EVENT, onVis);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener(HOLD_EVENT, onVis);
    };
  }, []);

  const onDown = (e: React.PointerEvent) => {
    swipe.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
    if (g.current.status !== "playing" && g.current.status !== "over") start();
  };
  const onMove = (e: React.PointerEvent) => {
    const sw = swipe.current;
    if (!sw || sw.id !== e.pointerId) return;
    const dx = e.clientX - sw.x;
    const dy = e.clientY - sw.y;
    const min = Math.max(12, cellPx() * 0.45);
    if (Math.abs(dx) < min && Math.abs(dy) < min) return;
    turn(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : dy > 0 ? "down" : "up");
    swipe.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
  };
  const onKeyCanvas = (e: ReactKeyboardEvent) => {
    if (e.key === "Enter") start();
  };

  const modes: { id: Mode; label: string }[] = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
  ];

  return (
    <GameShell
      locale={locale}
      room={{ id: "snake", title: gameName("snake", locale), board: true }}
      scene="snake"
      modes={modes}
      mode={mode}
      onMode={(m) => reset(m as Mode)}
      stats={
        <>
          <Stat label={x.length}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              <path d="M4 18 C4 12 10 12 10 8 C10 4 16 4 18 6" />
              <circle cx="19" cy="7" r="1.5" fill="currentColor" />
            </svg>
            <b>{len}</b>
          </Stat>
          <Stat label={c.score} hot={score > 0}>
            <StarIcon />
            <b>{score.toLocaleString()}</b>
          </Stat>
          <Stat label={c.best}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M8 4 H16 V9 A4 4 0 0 1 8 9 Z M8 6 H4 A3 3 0 0 0 8 11 M16 6 H20 A3 3 0 0 1 16 11 M12 13 V17 M8 20 H16" />
            </svg>
            <b>{best.toLocaleString()}</b>
          </Stat>
          
                  </>
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      shake={shake}
      end={end}
      help={x.help}
      lesson={teachOn ? lesson : null}
      teach={{ onClick: toggleTeach, on: teachOn }}
      below={
        <div className={s.pad} role="group" aria-label={a11yStrings[locale].controls}>
          <button type="button" className={`${sh.btn} ${s.up}`} aria-label={a11yStrings[locale].up} onPointerDown={() => turn("up")}>
            <Arrow d="M12 19V5M5 12l7-7 7 7" />
          </button>
          <button type="button" className={`${sh.btn} ${s.left}`} aria-label={a11yStrings[locale].left} onPointerDown={() => turn("left")}>
            <Arrow d="M19 12H5M12 5l-7 7 7 7" />
          </button>
          <button
            type="button"
            className={`${sh.btn} ${s.mid}`}
            aria-label={status === "playing" ? a11yStrings[locale].pause : a11yStrings[locale].play}
            onClick={() => {
              const st = g.current;
              if (st.status === "playing") {
                st.status = "paused";
                setStatus("paused");
              } else if (st.status !== "over") start();
            }}
          >
            {status === "playing" ? "❚❚" : "▶"}
          </button>
          <button type="button" className={`${sh.btn} ${s.right}`} aria-label={a11yStrings[locale].right} onPointerDown={() => turn("right")}>
            <Arrow d="M5 12h14M12 5l7 7-7 7" />
          </button>
          <button type="button" className={`${sh.btn} ${s.down}`} aria-label={a11yStrings[locale].down} onPointerDown={() => turn("down")}>
            <Arrow d="M12 5v14M5 12l7 7 7-7" />
          </button>
        </div>
      }
    >
      <div
        className={s.field}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={() => (swipe.current = null)}
        onPointerCancel={() => (swipe.current = null)}
      >
        <div className={s.plain}>
          <canvas ref={canvas} className={s.canvas} tabIndex={0} aria-label={gameName("snake", locale)} onKeyDown={onKeyCanvas} />
        </div>
        {(status === "ready" || status === "paused") && (
          <button type="button" className={s.startHint} onClick={start}>
            {status === "paused" ? x.paused : x.start}
          </button>
        )}
      </div>
      <Particles ref={particles} />
    </GameShell>
  );
}

/* ---------------- drawing: "Sage Garden" (Shoaib picked it, 22 Nov 2026: soft, low-contrast colours) ---------------- */

const SAGE = {
  cell1: "#d5dfc8",
  cell2: "#cdd8bf",
  snake: "#7fa37a",
  snakeDk: "#5e8159",
  snakeLt: "rgba(233, 239, 217, 0.7)",
  dead: "#a3ad98",
  deadDk: "#7f8a74",
  eye: "#f4f1e6",
  pupil: "#3a4636",
  apple: "#d99a84",
  berry: "#8796b4",
  pear: "#dcc58c",
  stem: "#7a6a50",
  leaf: "#8fae7e",
  shadow: "rgba(58, 74, 50, 0.18)",
  tip: "#f4f1e6",
  ring: "#b99a5a",
  bad: "#c27a62",
};

function Arrow({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

/** The lawn: a barely-there check, so the board is calm to look at for a long run. */
function paintLawn(W: number, dpr: number) {
  const c = document.createElement("canvas");
  c.width = Math.round(W * dpr);
  c.height = Math.round(W * dpr);
  const ctx = c.getContext("2d")!;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const cp = W / N;
  ctx.fillStyle = SAGE.cell1;
  ctx.fillRect(0, 0, W, W);
  ctx.fillStyle = SAGE.cell2;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if ((x + y) % 2) ctx.fillRect(x * cp, y * cp, cp + 0.5, cp + 0.5);
  return c;
}

function drawFood(ctx: CanvasRenderingContext2D, f: Food, cp: number, now: number) {
  const cx = (f.x + 0.5) * cp;
  const cy = (f.y + 0.5) * cp;
  const s = cp;
  ctx.save();
  ctx.translate(cx, cy);
  // soft shadow on the grass
  ctx.fillStyle = SAGE.shadow;
  ctx.beginPath();
  ctx.ellipse(0, s * 0.32, s * 0.28, s * 0.07, 0, 0, Math.PI * 2);
  ctx.fill();
  if (f.kind === "apple") {
    ctx.fillStyle = SAGE.apple;
    ctx.beginPath();
    ctx.arc(0, s * 0.04, s * 0.29, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.28)";
    ctx.beginPath();
    ctx.ellipse(-s * 0.1, -s * 0.06, s * 0.07, s * 0.1, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = SAGE.stem;
    ctx.lineWidth = s * 0.05;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.22);
    ctx.quadraticCurveTo(s * 0.03, -s * 0.32, s * 0.1, -s * 0.36);
    ctx.stroke();
    ctx.fillStyle = SAGE.leaf;
    ctx.beginPath();
    ctx.ellipse(s * 0.16, -s * 0.3, s * 0.11, s * 0.05, -0.4, 0, Math.PI * 2);
    ctx.fill();
  } else if (f.kind === "berry") {
    for (const [dx, dy] of [[-0.12, 0.07], [0.12, 0.07], [0, -0.12]]) {
      ctx.fillStyle = SAGE.berry;
      ctx.beginPath();
      ctx.arc(dx * s, dy * s, s * 0.155, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.35)";
      ctx.beginPath();
      ctx.arc(dx * s - s * 0.04, dy * s - s * 0.04, s * 0.035, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // the golden pear: a soft halo that breathes, worth extra and gone after 7 s
    const k = 0.5 + 0.5 * Math.sin(now / 420);
    ctx.fillStyle = `rgba(220, 197, 140, ${0.14 + 0.1 * k})`;
    ctx.beginPath();
    ctx.arc(0, 0, s * (0.48 + 0.04 * k), 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = SAGE.pear;
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.3);
    ctx.bezierCurveTo(-s * 0.12, -s * 0.28, -s * 0.1, -s * 0.06, -s * 0.22, s * 0.06);
    ctx.bezierCurveTo(-s * 0.36, s * 0.22, -s * 0.2, s * 0.36, 0, s * 0.34);
    ctx.bezierCurveTo(s * 0.2, s * 0.36, s * 0.36, s * 0.22, s * 0.22, s * 0.06);
    ctx.bezierCurveTo(s * 0.1, -s * 0.06, s * 0.12, -s * 0.28, 0, -s * 0.3);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.3)";
    ctx.beginPath();
    ctx.ellipse(-s * 0.09, s * 0.1, s * 0.05, s * 0.1, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = SAGE.stem;
    ctx.lineWidth = s * 0.05;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.3);
    ctx.lineTo(s * 0.02, -s * 0.4);
    ctx.stroke();
  }
  ctx.restore();
}

function drawSnake(ctx: CanvasRenderingContext2D, pts: { x: number; y: number }[], cp: number, dir: P, now: number, dead: boolean) {
  if (pts.length < 2) return;
  const path = () => {
    ctx.beginPath();
    ctx.moveTo(pts[pts.length - 1].x, pts[pts.length - 1].y);
    for (let i = pts.length - 2; i >= 0; i--) {
      // break the line where the body wraps around an edge
      if (Math.abs(pts[i].x - pts[i + 1].x) > cp * 1.5 || Math.abs(pts[i].y - pts[i + 1].y) > cp * 1.5) ctx.moveTo(pts[i].x, pts[i].y);
      else ctx.lineTo(pts[i].x, pts[i].y);
    }
  };
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  // soft shadow on the grass
  ctx.save();
  ctx.translate(0, cp * 0.1);
  ctx.strokeStyle = SAGE.shadow;
  ctx.lineWidth = cp * 0.7;
  path();
  ctx.stroke();
  ctx.restore();
  ctx.strokeStyle = dead ? SAGE.deadDk : SAGE.snakeDk;
  ctx.lineWidth = cp * 0.72;
  path();
  ctx.stroke();
  ctx.strokeStyle = dead ? SAGE.dead : SAGE.snake;
  ctx.lineWidth = cp * 0.6;
  path();
  ctx.stroke();
  // a quiet dashed stripe down the back
  ctx.strokeStyle = SAGE.snakeLt;
  ctx.lineWidth = cp * 0.16;
  ctx.setLineDash([cp * 0.16, cp * 0.34]);
  path();
  ctx.stroke();
  ctx.setLineDash([]);

  // head
  const h = pts[0];
  const r = cp * 0.46;
  ctx.save();
  ctx.translate(h.x, h.y);
  ctx.rotate(Math.atan2(dir.y, dir.x));
  ctx.fillStyle = dead ? SAGE.dead : SAGE.snake;
  ctx.strokeStyle = dead ? SAGE.deadDk : SAGE.snakeDk;
  ctx.lineWidth = cp * 0.06;
  ctx.beginPath();
  ctx.ellipse(cp * 0.06, 0, r, r * 0.87, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  if (!dead && Math.floor(now / 700) % 4 === 0) {
    ctx.strokeStyle = SAGE.bad;
    ctx.lineWidth = cp * 0.05;
    ctx.beginPath();
    ctx.moveTo(r * 1.05, 0);
    ctx.lineTo(r * 1.4, 0);
    ctx.lineTo(r * 1.52, -r * 0.12);
    ctx.moveTo(r * 1.4, 0);
    ctx.lineTo(r * 1.52, r * 0.12);
    ctx.stroke();
  }
  for (const side of [-1, 1]) {
    const ex = cp * 0.22;
    const ey = side * cp * 0.17;
    ctx.fillStyle = SAGE.eye;
    ctx.beginPath();
    ctx.arc(ex, ey, cp * 0.11, 0, Math.PI * 2);
    ctx.fill();
    if (dead) {
      ctx.strokeStyle = SAGE.pupil;
      ctx.lineWidth = cp * 0.04;
      ctx.beginPath();
      ctx.moveTo(ex - cp * 0.06, ey - cp * 0.06);
      ctx.lineTo(ex + cp * 0.06, ey + cp * 0.06);
      ctx.moveTo(ex + cp * 0.06, ey - cp * 0.06);
      ctx.lineTo(ex - cp * 0.06, ey + cp * 0.06);
      ctx.stroke();
    } else {
      ctx.fillStyle = SAGE.pupil;
      ctx.beginPath();
      ctx.arc(ex + cp * 0.04, ey, cp * 0.06, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

/** "Teach me": dots along Hops' safe way, a ring on the food, an arrow for the next step (and a cross on the trap). */
function drawTip(ctx: CanvasRenderingContext2D, tip: Coach, head: P, cp: number, now: number) {
  const pulse = 0.75 + 0.25 * Math.sin(now / 180);
  ctx.save();
  // the planned way: small dots, fading out
  tip.path.forEach((p, i) => {
    if (i === 0) return;
    ctx.globalAlpha = Math.max(0.25, 0.9 - i * 0.1);
    ctx.fillStyle = SAGE.tip;
    ctx.beginPath();
    ctx.arc((p.x + 0.5) * cp, (p.y + 0.5) * cp, cp * 0.11, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;
  if (tip.target) {
    ctx.strokeStyle = SAGE.ring;
    ctx.lineWidth = Math.max(2, cp * 0.1);
    ctx.setLineDash([cp * 0.18, cp * 0.14]);
    ctx.beginPath();
    ctx.arc((tip.target.x + 0.5) * cp, (tip.target.y + 0.5) * cp, cp * (0.62 + 0.06 * pulse), 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  const arrow = (d: P, bad: boolean) => {
    // drawn on the cell next to the head (wrapping round the edge when there are no walls)
    const cx = ((((head.x + d.x) % N) + N) % N + 0.5) * cp;
    const cy = ((((head.y + d.y) % N) + N) % N + 0.5) * cp;
    ctx.save();
    ctx.translate(cx, cy);
    const r = cp * (bad ? 0.34 : 0.42 + 0.05 * pulse);
    ctx.save();
    ctx.rotate(Math.atan2(d.y, d.x));
    ctx.beginPath();
    ctx.moveTo(r, 0);
    ctx.lineTo(-r * 0.6, -r * 0.85);
    ctx.lineTo(-r * 0.25, 0);
    ctx.lineTo(-r * 0.6, r * 0.85);
    ctx.closePath();
    ctx.fillStyle = bad ? SAGE.bad : SAGE.tip;
    ctx.strokeStyle = SAGE.snakeDk;
    ctx.lineWidth = Math.max(1.5, cp * 0.07);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    if (bad) {
      ctx.strokeStyle = SAGE.tip;
      ctx.lineWidth = Math.max(2, cp * 0.1);
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-r * 0.6, -r * 0.6);
      ctx.lineTo(r * 0.6, r * 0.6);
      ctx.moveTo(r * 0.6, -r * 0.6);
      ctx.lineTo(-r * 0.6, r * 0.6);
      ctx.stroke();
    }
    ctx.restore();
  };
  if (tip.avoid) arrow(DIRS[tip.avoid], true);
  arrow(DIRS[tip.dir], false);
  ctx.restore();
}
