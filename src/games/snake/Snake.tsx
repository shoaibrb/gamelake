"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, Stat, StarIcon, type EndCard } from "../shared/GameShell";
import { chrome, extra } from "../shared/gameStrings";
import { msStrings } from "../minesweeper/strings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { PixelText, useClassic } from "../shared/Classic";
import sh from "../shared/shell.module.css";
import s from "./snake.module.css";
import { snakeTeach } from "./strings";
import { coach, type Coach } from "./teach";
import { useSponsorLogoImage } from "../shared/SponsorContext";
import { drawLogoBadge } from "../shared/sponsorDraw";

type Mode = "easy" | "medium" | "hard";
type P = { x: number; y: number };
type Food = P & { kind: "apple" | "berry" | "lotus"; born: number };

const N = 15; // cells per side
const STEP: Record<Mode, number> = { easy: 150, medium: 115, hard: 85 };
const MULT: Record<Mode, number> = { easy: 1, medium: 2, hard: 3 };
const DIRS: Record<string, P> = { up: { x: 0, y: -1 }, down: { x: 0, y: 1 }, left: { x: -1, y: 0 }, right: { x: 1, y: 0 } };
/** "Teach me" slows the snake down by this much, so there's time to read Hops' tip. */
const TEACH_SLOW = 1.4;
/** A new coaching line waits at least this long, so each one can be read. */
const TIP_MS = 2600;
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
  const bg = useRef<HTMLImageElement | null>(null);
  // game state lives in refs so the RAF loop never waits on React
  const g = useRef({
    snake: [] as P[],
    prev: [] as P[],
    dir: DIRS.right,
    queue: [] as P[],
    food: [] as Food[],
    last: 0,
    acc: 0,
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
  const [classic, toggleClassic] = useClassic("snake");
  // the draw loop reads the look from a ref so switching never restarts it
  const classicRef = useRef(false);
  // the sponsor's logo as the bonus item (gamelake.com only; the Classic look keeps its pixel bonus)
  const sponsorLogo = useSponsorLogoImage();
  const logoRef = useRef<HTMLImageElement | null>(null);
  logoRef.current = sponsorLogo;
  useEffect(() => {
    classicRef.current = classic;
  }, [classic]);
  const fx = () => (classicRef.current ? null : particles.current);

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
    const img = new Image();
    img.src = "/scenes/snake-water.webp";
    bg.current = img;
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
    // respond right away: if this is the only turn waiting and the snake is already
    // a third of the way into its step, finish the step now instead of waiting it out
    if (st.status === "playing" && st.queue.length === 1) {
      const stepMs = stepFor(st);
      if (st.acc >= stepMs * 0.33) st.acc = stepMs;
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
      const base = f.kind === "lotus" ? 50 : 10;
      const gained = base * MULT[st.mode] * st.combo;
      st.score += gained;
      st.grow += f.kind === "lotus" ? 3 : 1;
      st.food.splice(fi, 1);
      if (f.kind !== "lotus") st.food.push({ ...free(st.snake, st.food), kind: Math.random() < 0.5 ? "apple" : "berry", born: now });
      if (f.kind !== "lotus" && Math.random() < 0.12 && !st.food.some((q) => q.kind === "lotus")) st.food.push({ ...free(st.snake, st.food), kind: "lotus", born: now });
      setScore(st.score);
      setLen(st.snake.length + st.grow);
      const pt = toStage({ x: nx, y: ny });
      fx()?.splash(pt.x, pt.y, f.kind === "lotus" ? 1.4 : 0.6);
      if (f.kind === "lotus") {
        sfx.cascade(16);
        fx()?.ripple(pt.x, pt.y, 90, "#FFC93C");
        say("happy", `+${gained}!`);
      } else {
        sfx.pop(Math.min(8, st.combo + 2));
        if (st.combo >= 3) say("happy", `×${st.combo}!`);
      }
      haptic(10);
    }
    // golden lotus fades after 7 s
    st.food = st.food.filter((f) => f.kind !== "lotus" || performance.now() - f.born < 7000);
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
        st.acc += dt;
        const stepMs = stepFor(st);
        let stepped = false;
        while (st.acc >= stepMs && st.status === "playing") {
          st.acc -= stepMs;
          step();
          stepped = true;
        }
        if (stepped && st.teach) tipRef.current();
      }
      const stepMs = stepFor(st);
      const k = st.status === "playing" ? Math.min(1, st.acc / stepMs) : 1;

      if (classicRef.current) {
        drawClassic(ctx, st.snake, st.food, st.dir, W, cp, now, st.status === "over");
        if (st.teach && st.tip && st.status !== "over") drawTip(ctx, st.tip, st.snake[0], cp, now, true);
        return;
      }

      // water playfield
      if (bg.current?.complete && bg.current.naturalWidth) ctx.drawImage(bg.current, 0, 0, W, W);
      else {
        ctx.fillStyle = "#3fc4cf";
        ctx.fillRect(0, 0, W, W);
      }
      // faint grid of ripples
      ctx.strokeStyle = "rgba(255,255,255,0.06)";
      ctx.lineWidth = 1;
      for (let i = 1; i < N; i++) {
        ctx.beginPath();
        ctx.moveTo(i * cp, 0);
        ctx.lineTo(i * cp, W);
        ctx.moveTo(0, i * cp);
        ctx.lineTo(W, i * cp);
        ctx.stroke();
      }
      if (st.mode === "hard") {
        ctx.strokeStyle = "rgba(255, 107, 44, 0.85)";
        ctx.lineWidth = 4;
        ctx.strokeRect(2, 2, W - 4, W - 4);
      }

      // food on little lily pads
      for (const f of st.food) drawFood(ctx, f, cp, now, logoRef.current);

      // snake: interpolated centre points
      const pts = st.snake.map((p, i) => {
        const q = st.prev[i] ?? st.prev[st.prev.length - 1] ?? p;
        const jump = Math.abs(p.x - q.x) > 1 || Math.abs(p.y - q.y) > 1;
        const ix = jump ? p.x : q.x + (p.x - q.x) * k;
        const iy = jump ? p.y : q.y + (p.y - q.y) * k;
        return { x: (ix + 0.5) * cp, y: (iy + 0.5) * cp };
      });
      drawSnake(ctx, pts, cp, st.dir, now, st.status === "over");
      if (st.teach && st.tip && st.status !== "over") drawTip(ctx, st.tip, st.snake[0], cp, now, false);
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
    const onVis = () => {
      if (document.hidden && g.current.status === "playing") {
        g.current.status = "paused";
        setStatus("paused");
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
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
      scene="tictactoe"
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
      classic={{ on: classic, onToggle: toggleClassic, bg: "#3b3f3c" }}
      below={
        <div className={`${s.pad} ${classic ? s.padClassic : ""}`} role="group" aria-label="Controls">
          <button type="button" className={`${sh.btn} ${s.up}`} aria-label="Up" onPointerDown={() => turn("up")}>
            ▲
          </button>
          <button type="button" className={`${sh.btn} ${s.left}`} aria-label="Left" onPointerDown={() => turn("left")}>
            ◀
          </button>
          <button
            type="button"
            className={`${sh.btn} ${s.mid}`}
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
          <button type="button" className={`${sh.btn} ${s.right}`} aria-label="Right" onPointerDown={() => turn("right")}>
            ▶
          </button>
          <button type="button" className={`${sh.btn} ${s.down}`} aria-label="Down" onPointerDown={() => turn("down")}>
            ▼
          </button>
        </div>
      }
    >
      <div
        className={`${s.field} ${classic ? s.classic : ""}`}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={() => (swipe.current = null)}
        onPointerCancel={() => (swipe.current = null)}
      >
        {classic && (
          <div className={s.lcdHead} aria-hidden="true">
            <PixelText text={String(score).padStart(4, "0")} className={s.lcdNum} />
            <PixelText text={String(len)} className={s.lcdNum} />
          </div>
        )}
        <div className={classic ? `${s.lcdScreen} ${mode === "hard" ? s.lcdWalls : ""}` : s.plain}>
          <canvas ref={canvas} className={s.canvas} tabIndex={0} aria-label="Snake" onKeyDown={onKeyCanvas} />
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

/* ---------------- drawing ---------------- */

const LCD = "#b4c48c";
const INK = "#2b3326";

/** Classic look: a monochrome LCD, the snake as square pixel blocks that step cell to cell. */
function drawClassic(ctx: CanvasRenderingContext2D, snake: P[], food: Food[], dir: P, W: number, cp: number, now: number, dead: boolean) {
  ctx.fillStyle = LCD;
  ctx.fillRect(0, 0, W, W);
  const gap = Math.max(1, Math.round(cp * 0.08));
  // faint unlit pixels, like the cells of an old LCD
  ctx.fillStyle = "rgba(43, 51, 38, 0.06)";
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) ctx.fillRect(x * cp + gap, y * cp + gap, cp - 2 * gap, cp - 2 * gap);

  // food: a pixel cross, a hollow pixel ring, and a blinking bonus critter
  const sub = cp / 4;
  const px = (fx: number, fy: number, cells: number[][]) => {
    for (const [a, b] of cells) ctx.fillRect(fx * cp + a * sub + 0.5, fy * cp + b * sub + 0.5, sub - 1, sub - 1);
  };
  ctx.fillStyle = INK;
  for (const f of food) {
    if (f.kind === "apple") px(f.x, f.y, [[1.5, 0.5], [0.5, 1.5], [1.5, 1.5], [2.5, 1.5], [1.5, 2.5]]);
    else if (f.kind === "berry") px(f.x, f.y, [[1.5, 0.5], [0.5, 1.5], [2.5, 1.5], [1.5, 2.5]]);
    else if (Math.floor(now / 260) % 2 === 0) px(f.x, f.y, [[0, 0], [3, 0], [1, 1], [2, 1], [0, 2], [1, 2], [2, 2], [3, 2], [1, 3], [2, 3]]);
  }

  // after a crash the snake blinks a few times, as old phones did
  if (dead && Math.floor(now / 220) % 2 === 1) return;
  for (let i = snake.length - 1; i >= 0; i--) {
    const p = snake[i];
    ctx.fillStyle = INK;
    ctx.fillRect(p.x * cp + gap, p.y * cp + gap, cp - 2 * gap, cp - 2 * gap);
  }
  // the head gets one light "eye" pixel on its leading side
  const h = snake[0];
  if (h) {
    const e = Math.max(2, Math.round(cp * 0.2));
    const cx = h.x * cp + cp / 2 + dir.x * cp * 0.18 + dir.y * cp * 0.16;
    const cy = h.y * cp + cp / 2 + dir.y * cp * 0.18 - dir.x * cp * 0.16;
    ctx.fillStyle = LCD;
    ctx.fillRect(Math.round(cx - e / 2), Math.round(cy - e / 2), e, e);
  }
}

function drawFood(ctx: CanvasRenderingContext2D, f: Food, cp: number, now: number, logo?: HTMLImageElement | null) {
  const cx = (f.x + 0.5) * cp;
  const cy = (f.y + 0.5) * cp;
  const bob = Math.sin(now / 400 + f.x) * cp * 0.03;
  // lily pad
  ctx.save();
  ctx.translate(cx, cy + cp * 0.12);
  ctx.fillStyle = "rgba(4, 40, 50, 0.25)";
  ctx.beginPath();
  ctx.ellipse(cp * 0.04, cp * 0.06, cp * 0.46, cp * 0.36, 0, 0, Math.PI * 2);
  ctx.fill();
  const pad = ctx.createRadialGradient(-cp * 0.1, -cp * 0.1, 1, 0, 0, cp * 0.48);
  pad.addColorStop(0, "#9be36b");
  pad.addColorStop(1, "#3f8c1e");
  ctx.fillStyle = pad;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.arc(0, 0, cp * 0.46, 0.35, Math.PI * 2 - 0.05);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(cx, cy + bob);
  if (f.kind === "apple") {
    const r = cp * 0.38;
    const grd = ctx.createRadialGradient(-r * 0.35, -r * 0.4, 1, 0, 0, r * 1.1);
    grd.addColorStop(0, "#ff9a9a");
    grd.addColorStop(0.45, "#e5262f");
    grd.addColorStop(1, "#8f0c16");
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.arc(-r * 0.32, 0, r * 0.82, 0, Math.PI * 2);
    ctx.arc(r * 0.32, 0, r * 0.82, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#5a3a12";
    ctx.lineWidth = cp * 0.06;
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.6);
    ctx.lineTo(r * 0.12, -r * 1.05);
    ctx.stroke();
    ctx.fillStyle = "#5fb32a";
    ctx.beginPath();
    ctx.ellipse(r * 0.42, -r * 0.95, r * 0.36, r * 0.16, -0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.7)";
    ctx.beginPath();
    ctx.ellipse(-r * 0.5, -r * 0.35, r * 0.18, r * 0.1, -0.6, 0, Math.PI * 2);
    ctx.fill();
  } else if (f.kind === "berry") {
    const r = cp * 0.16;
    const spots = [
      [0, -r * 1.1],
      [-r * 1.05, -r * 0.2],
      [r * 1.05, -r * 0.2],
      [-r * 0.5, r * 0.8],
      [r * 0.5, r * 0.8],
      [0, 0],
    ];
    for (const [bx, by] of spots) {
      const grd = ctx.createRadialGradient(bx - r * 0.35, by - r * 0.35, 1, bx, by, r * 1.1);
      grd.addColorStop(0, "#ffe2a6");
      grd.addColorStop(0.5, "#ff9a1f");
      grd.addColorStop(1, "#c2560a");
      ctx.fillStyle = grd;
      ctx.beginPath();
      ctx.arc(bx, by, r, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (logo) {
    // sponsor's bonus: their logo badge in place of the golden lotus, pulsing and worth the same extra
    const pulse = 1 + Math.sin(now / 160) * 0.08;
    ctx.scale(pulse, pulse);
    ctx.shadowColor = "rgba(255, 210, 90, 0.9)";
    ctx.shadowBlur = cp * 0.5;
    ctx.fillStyle = "#ffd75e";
    ctx.beginPath();
    ctx.arc(0, 0, cp * 0.36, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    drawLogoBadge(ctx, logo, 0, 0, cp * 0.31);
  } else {
    // golden lotus: pulses, worth extra
    const pulse = 1 + Math.sin(now / 160) * 0.08;
    ctx.scale(pulse, pulse);
    ctx.shadowColor = "rgba(255, 210, 90, 0.9)";
    ctx.shadowBlur = cp * 0.5;
    for (let i = 0; i < 6; i++) {
      ctx.rotate(Math.PI / 3);
      ctx.fillStyle = i % 2 ? "#ffd75e" : "#ffb52e";
      ctx.beginPath();
      ctx.ellipse(0, -cp * 0.2, cp * 0.11, cp * 0.24, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#fff2b8";
    ctx.beginPath();
    ctx.arc(0, 0, cp * 0.1, 0, Math.PI * 2);
    ctx.fill();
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
  // shadow on the water
  ctx.save();
  ctx.translate(cp * 0.08, cp * 0.14);
  ctx.strokeStyle = "rgba(4, 40, 50, 0.3)";
  ctx.lineWidth = cp * 0.86;
  path();
  ctx.stroke();
  ctx.restore();
  // body
  ctx.strokeStyle = dead ? "#7fae5a" : "#6fd23a";
  ctx.lineWidth = cp * 0.86;
  path();
  ctx.stroke();
  // teal stripes
  ctx.strokeStyle = dead ? "#5c9c95" : "#1fc4b6";
  ctx.lineWidth = cp * 0.86;
  ctx.setLineDash([cp * 0.32, cp * 0.48]);
  ctx.lineCap = "butt";
  path();
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.lineCap = "round";
  // glossy highlight
  ctx.strokeStyle = "rgba(240, 255, 200, 0.45)";
  ctx.lineWidth = cp * 0.16;
  ctx.save();
  ctx.translate(-cp * 0.12, -cp * 0.14);
  path();
  ctx.stroke();
  ctx.restore();

  // head
  const h = pts[0];
  const r = cp * 0.5;
  ctx.save();
  ctx.translate(h.x, h.y);
  ctx.rotate(Math.atan2(dir.y, dir.x));
  const grd = ctx.createRadialGradient(-r * 0.2, -r * 0.3, 1, 0, 0, r * 1.2);
  grd.addColorStop(0, "#d6ff8a");
  grd.addColorStop(0.6, "#6fd23a");
  grd.addColorStop(1, "#3a8a14");
  ctx.fillStyle = grd;
  ctx.beginPath();
  ctx.ellipse(r * 0.1, 0, r * 0.95, r * 0.85, 0, 0, Math.PI * 2);
  ctx.fill();
  // tongue flick
  if (!dead && Math.floor(now / 700) % 4 === 0) {
    ctx.strokeStyle = "#e5263f";
    ctx.lineWidth = cp * 0.06;
    ctx.beginPath();
    ctx.moveTo(r * 0.95, 0);
    ctx.lineTo(r * 1.35, 0);
    ctx.lineTo(r * 1.5, -r * 0.12);
    ctx.moveTo(r * 1.35, 0);
    ctx.lineTo(r * 1.5, r * 0.12);
    ctx.stroke();
  }
  // big cute eyes
  for (const side of [-1, 1]) {
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(r * 0.35, side * r * 0.42, r * 0.32, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#06151e";
    if (dead) {
      ctx.lineWidth = cp * 0.06;
      ctx.strokeStyle = "#06151e";
      ctx.beginPath();
      ctx.moveTo(r * 0.2, side * r * 0.42 - r * 0.15);
      ctx.lineTo(r * 0.5, side * r * 0.42 + r * 0.15);
      ctx.moveTo(r * 0.5, side * r * 0.42 - r * 0.15);
      ctx.lineTo(r * 0.2, side * r * 0.42 + r * 0.15);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(r * 0.45, side * r * 0.42, r * 0.18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(r * 0.52, side * r * 0.42 - r * 0.07, r * 0.07, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // blush
  ctx.fillStyle = "rgba(255, 122, 168, 0.55)";
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.ellipse(-r * 0.15, side * r * 0.62, r * 0.18, r * 0.11, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/** "Teach me": dots along Hops' safe way, a ring on the food, an arrow for the next step (and a cross on the trap). */
function drawTip(ctx: CanvasRenderingContext2D, tip: Coach, head: P, cp: number, now: number, classic: boolean) {
  const lime = classic ? INK : "#c8f53b";
  const pulse = 0.75 + 0.25 * Math.sin(now / 180);
  ctx.save();
  // the planned way: small dots, fading out
  tip.path.forEach((p, i) => {
    if (i === 0) return;
    ctx.globalAlpha = Math.max(0.25, 0.9 - i * 0.1);
    ctx.fillStyle = classic ? INK : "#ffffff";
    ctx.beginPath();
    ctx.arc((p.x + 0.5) * cp, (p.y + 0.5) * cp, cp * 0.11, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;
  if (tip.target) {
    ctx.strokeStyle = lime;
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
    ctx.fillStyle = bad ? (classic ? "rgba(43,51,38,0.35)" : "rgba(255,107,44,0.9)") : lime;
    ctx.strokeStyle = classic ? LCD : "#0a1f2b";
    ctx.lineWidth = Math.max(1.5, cp * 0.07);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    if (bad) {
      ctx.strokeStyle = classic ? INK : "#ffffff";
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
