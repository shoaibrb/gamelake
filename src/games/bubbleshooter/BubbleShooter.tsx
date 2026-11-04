"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as RPointerEvent,
} from "react";
import type { Locale } from "@/lib/i18n";
import { useTableSize } from "../cards/useTableSize";
import { dailyNumber, hashSeed, todayKey } from "../minesweeper/engine";
import { GameShell, Stat, StarIcon, type EndCard } from "../shared/GameShell";
import { chrome } from "../shared/gameStrings";
import { Mascot, type Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import sh from "../shared/shell.module.css";
import {
  aimDots,
  angleTo,
  centre,
  clampAngle,
  CONFIG,
  count,
  DEAD,
  DEAD_Y,
  H,
  LAUNCH,
  lowestRow,
  newGame,
  ROWS,
  shoot,
  stars as starsFor,
  swap as swapBubbles,
  trace,
  W,
  width,
  type Cell,
  type Mode,
  type Pt,
  type State,
} from "./engine";
import { bubbleStrings } from "./strings";
import { teach, type BubbleLesson } from "./teach";
import s from "./bubbleshooter.module.css";
import { takeDailyLink } from "../shared/dailies";
import { useSponsorLogoImage } from "../shared/SponsorContext";
import { drawLogoBadge } from "../shared/sponsorDraw";

/** Bubble colours, each with its own symbol so the game works without telling colours apart. */
const COLOURS = [
  { fill: "#FF7AA8", dark: "#C2275F", ink: "#FFFFFF", sym: "heart" },
  { fill: "#FFC93C", dark: "#C98A00", ink: "#7A4B00", sym: "star" },
  { fill: "#86D94A", dark: "#3E8A17", ink: "#1D4D0A", sym: "leaf" },
  { fill: "#3D8BFF", dark: "#1546A8", ink: "#FFFFFF", sym: "drop" },
  { fill: "#A673FF", dark: "#5A2DB0", ink: "#FFFFFF", sym: "moon" },
  { fill: "#FF6B2C", dark: "#B23A06", ink: "#FFFFFF", sym: "flower" },
] as const;

const NEXT: Pt = { x: LAUNCH.x + 3.9, y: LAUNCH.y + 0.7 };
const SPEED = 62; // units per second
const ASPECT = H / W;

type Flight = {
  path: Pt[];
  lens: number[];
  total: number;
  d: number;
  cell: Cell;
  v: number;
};
type Pop = { x: number; y: number; v: number; t: number; delay: number };
type Fall = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  v: number;
  rot: number;
};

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
const pick = <T,>(l: readonly T[]) => l[Math.floor(Math.random() * l.length)];
const bestKey = (m: Mode) =>
  `gl-bubble-best-${m === "daily" ? `daily-${todayKey()}` : m}`;

export function BubbleShooter({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const t = bubbleStrings[locale];
  const [mode, setMode] = useState<Mode>("easy");
  const [hud, setHud] = useState({ score: 0, left: 0, until: 0 });
  // the sponsor's logo on a top-row bubble (gamelake.com only)
  const sponsorLogo = useSponsorLogoImage();
  const logoRef = useRef<HTMLImageElement | null>(null);
  logoRef.current = sponsorLogo;
  const [best, setBest] = useState(0);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.start[0]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [shake, setShake] = useState(false);
  const [dailyDone, setDailyDone] = useState(false);
  /** "Teach me": Hops' explanation of the shot he's drawing on the pond. */
  const [lesson, setLesson] = useState<string | null>(null);

  const wrap = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const size = useTableSize(wrap, true);

  const g = useRef({
    s: null as State | null,
    angle: 0,
    showAim: false,
    flight: null as Flight | null,
    pops: [] as Pop[],
    falls: [] as Fall[],
    vdrops: 0,
    land: null as { r: number; c: number; t: number } | null,
    swapT: 0,
    k: 20,
    bg: null as HTMLImageElement | null,
    bgCache: null as HTMLCanvasElement | null,
    sprites: new Map<string, HTMLCanvasElement>(),
    finished: false,
    /** "Teach me": the shot Hops suggests, drawn until it's taken. */
    teach: null as BubbleLesson | null,
  });
  const ptr = useRef<{
    id: number;
    x: number;
    y: number;
    swap: boolean;
    moved: boolean;
  } | null>(null);

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  const sync = useCallback(() => {
    const st = g.current.s;
    if (!st) return;
    setHud({ score: st.score, left: count(st.grid), until: st.untilDrop });
  }, []);

  const begin = useCallback(
    (m: Mode) => {
      const seed =
        m === "daily"
          ? hashSeed(`bubble-${todayKey()}`)
          : Math.floor(Math.random() * 2 ** 31);
      const st = newGame(m, seed);
      const gg = g.current;
      gg.s = st;
      gg.flight = null;
      gg.pops = [];
      gg.falls = [];
      gg.vdrops = 0;
      gg.angle = 0;
      gg.showAim = false;
      gg.finished = false;
      gg.teach = null;
      setLesson(null);
      setMode(m);
      setEnd(null);
      setBest(store<number>(bestKey(m)) ?? 0);
      sync();
      say(
        "idle",
        m === "daily" ? c.dailyTitle(dailyNumber()) : pick(t.hop.start),
      );
    },
    [c, t, say, sync],
  );

  useEffect(() => {
    setProfile(loadProfile());
    setDailyDone(!!store(`gl-bubble-daily-${todayKey()}`));
    const img = new Image();
    img.src = "/scenes/snake-water.webp";
    img.onload = () => (g.current.bgCache = null);
    g.current.bg = img;
    begin(takeDailyLink() ? "daily" : "easy");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---------- coordinates ---------- */
  const toUnits = (clientX: number, clientY: number): Pt => {
    const r = canvas.current!.getBoundingClientRect();
    const k = r.width / W;
    return { x: (clientX - r.left) / k, y: (clientY - r.top) / k };
  };
  const toStage = (p: Pt) => {
    const cv = canvas.current?.getBoundingClientRect();
    const st = stage.current?.getBoundingClientRect();
    if (!cv || !st) return { x: 0, y: 0 };
    const k = cv.width / W;
    return { x: cv.left - st.left + p.x * k, y: cv.top - st.top + p.y * k };
  };

  /* ---------- game flow ---------- */
  const finish = useCallback(
    (st: State) => {
      const gg = g.current;
      if (gg.finished) return;
      gg.finished = true;
      const won = st.over === "won";
      const p = profile ?? loadProfile();
      const daily = st.mode === "daily" ? todayKey() : null;
      const r = recordGame(p, {
        won,
        score: st.score,
        difficulty: `bubbleshooter-${st.mode === "daily" ? "medium" : st.mode}`,
        daily,
      });
      setProfile({ ...p });
      if (daily) {
        store(`gl-bubble-daily-${daily}`, 1);
        setDailyDone(true);
      }
      const prevBest = store<number>(bestKey(st.mode)) ?? 0;
      const newBest = won && st.score > prevBest;
      if (newBest) {
        store(bestKey(st.mode), st.score);
        setBest(st.score);
      }
      if (won) {
        sfx.win();
        haptic([20, 40, 20, 40, 60]);
        particles.current?.fireworks();
        say("win", t.hop.win);
      } else {
        sfx.boom();
        haptic([60, 40, 120]);
        setShake(true);
        setTimeout(() => setShake(false), 500);
        say("lost", t.hop.lost);
      }
      setTimeout(
        () =>
          setEnd({
            result: won ? "won" : "lost",
            title: won ? t.winTitle : t.loseTitle,
            body: won ? t.winBody : t.loseBody,
            stars: starsFor(st),
            cells: [
              { label: c.score, value: st.score.toLocaleString(locale) },
              { label: t.shots, value: String(st.shots) },
              {
                label: c.best,
                value: Math.max(prevBest, won ? st.score : 0).toLocaleString(
                  locale,
                ),
              },
            ],
            xp: r.xpGained,
            hats: r.newHats,
            leveled: r.leveledUp,
            newBest,
            primary: {
              label: c.playAgain,
              onClick: () => begin(st.mode === "daily" ? "medium" : st.mode),
            },
          }),
        won ? 1100 : 900,
      );
    },
    [profile, say, t, c, locale, begin],
  );

  const land = useCallback(() => {
    const gg = g.current;
    const st = gg.s;
    const f = gg.flight;
    if (!st || !f) return;
    gg.flight = null;
    const before = st.drops;
    const res = shoot(st, f.cell);
    gg.land = { r: f.cell.r, c: f.cell.c, t: performance.now() };
    const now = performance.now();
    res.popped.forEach((p, i) => {
      const q = centre(p.r, p.c, before);
      gg.pops.push({ x: q.x, y: q.y, v: p.v, t: now, delay: i * 28 });
      setTimeout(() => {
        const sp = toStage(q);
        particles.current?.splash(sp.x, sp.y, 0.45);
      }, i * 28);
    });
    for (const p of res.dropped) {
      const q = centre(p.r, p.c, before);
      gg.falls.push({
        x: q.x,
        y: q.y,
        vx: (Math.random() - 0.5) * 6,
        vy: -2 - Math.random() * 5,
        v: p.v,
        rot: 0,
      });
    }
    if (res.popped.length) {
      sfx.pop(Math.min(8, res.popped.length));
      if (res.dropped.length)
        setTimeout(() => sfx.cascade(res.dropped.length * 3), 180);
      haptic(res.dropped.length ? [10, 30, 16] : 10);
    } else {
      sfx.tap();
      haptic(4);
    }
    if (res.ceiling) {
      setShake(true);
      setTimeout(() => setShake(false), 350);
      sfx.unflag();
    }
    sync();
    if (st.over) return finish(st);

    const left = count(st.grid);
    const low = lowestRow(st.grid) + st.drops;
    if (res.dropped.length >= 4) say("happy", t.hop.drop(res.dropped.length));
    else if (res.ceiling)
      say(low >= DEAD - 2 ? "nervous" : "think", t.hop.ceiling);
    else if (low >= DEAD - 2 && st.untilDrop <= 2) say("nervous", t.hop.close);
    else if (st.untilDrop <= 2) say("nervous", t.hop.warn(st.untilDrop));
    else if (left <= 6) say("happy", t.hop.few(left));
    else if (res.popped.length) {
      if (Math.random() < 0.5) say("happy", pick(t.hop.pop));
    } else if (Math.random() < 0.3) say("think", pick(t.hop.tip));
  }, [finish, say, sync, t]);

  const fire = useCallback(() => {
    const gg = g.current;
    const st = gg.s;
    if (!st || st.over || gg.flight || end) return;
    unlock();
    const tr = trace(st.grid, st.drops, gg.angle);
    if (!tr.cell) return;
    const lens: number[] = [];
    let total = 0;
    for (let i = 1; i < tr.path.length; i++) {
      const l = Math.hypot(
        tr.path[i].x - tr.path[i - 1].x,
        tr.path[i].y - tr.path[i - 1].y,
      );
      lens.push(l);
      total += l;
    }
    gg.flight = { path: tr.path, lens, total, d: 0, cell: tr.cell, v: st.cur };
    gg.showAim = false;
    gg.teach = null;
    setLesson(null);
    sfx.flag();
  }, [end]);

  const landRef = useRef(land);
  useEffect(() => {
    landRef.current = land;
  }, [land]);

  const doSwap = useCallback(() => {
    const gg = g.current;
    const st = gg.s;
    if (!st || st.over || gg.flight || end) return;
    unlock();
    swapBubbles(st);
    gg.swapT = performance.now();
    sfx.unflag();
    haptic(6);
    // a lesson that said "swap first" is now ready to shoot; any other one no longer fits
    if (gg.teach?.swap) gg.teach = { ...gg.teach, swap: false };
    else if (gg.teach) {
      gg.teach = null;
      setLesson(null);
    }
    if (!gg.teach && Math.random() < 0.35) say("idle", t.hop.swap);
  }, [end, say, t]);

  /* ---------- Teach me ---------- */
  const useTeach = () => {
    const gg = g.current;
    const st = gg.s;
    if (!st || st.over || gg.flight || end) return;
    unlock();
    const l = teach(st);
    if (!l) return;
    const tt = t.teach;
    const col = tt.colours[l.colour] ?? "";
    const text =
      l.kind === "drop"
        ? tt.drop(col, l.popped, l.dropped)
        : l.kind === "group"
          ? tt.group(col, l.popped)
          : l.kind === "bounce"
            ? tt.bounce(col, l.popped)
            : l.kind === "swap"
              ? tt.swap(col, l.popped)
              : l.kind === "pair"
                ? tt.pair(col)
                : tt.park(col);
    gg.teach = l;
    // the launcher turns to Hops' aim: Space (or a tap on the dotted line's end) takes the shot
    gg.angle = l.angle;
    gg.showAim = false;
    setLesson(text);
    say("think", text);
    sfx.flag();
  };

  /* ---------- input ---------- */
  const onDown = (e: RPointerEvent<HTMLCanvasElement>) => {
    if (e.button > 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = toUnits(e.clientX, e.clientY);
    const nearLauncher =
      Math.hypot(p.x - LAUNCH.x, p.y - LAUNCH.y) < 1.7 ||
      Math.hypot(p.x - NEXT.x, p.y - NEXT.y) < 1.4;
    ptr.current = {
      id: e.pointerId,
      x: p.x,
      y: p.y,
      swap: nearLauncher,
      moved: false,
    };
    if (!nearLauncher) {
      g.current.angle = angleTo(p);
      g.current.showAim = true;
    }
  };
  const onMove = (e: RPointerEvent<HTMLCanvasElement>) => {
    const p = toUnits(e.clientX, e.clientY);
    const pp = ptr.current;
    if (!pp) {
      // a mouse hovering over the pond aims too
      if (e.pointerType === "mouse" && p.y < LAUNCH.y - 1) {
        g.current.angle = angleTo(p);
        g.current.showAim = true;
      }
      return;
    }
    if (pp.id !== e.pointerId) return;
    if (Math.hypot(p.x - pp.x, p.y - pp.y) > 0.9) pp.moved = true;
    if (pp.swap && !pp.moved) return;
    if (p.y < LAUNCH.y - 0.4) {
      g.current.angle = angleTo(p);
      g.current.showAim = true;
    } else g.current.showAim = false;
  };
  const onUp = (e: RPointerEvent<HTMLCanvasElement>) => {
    const pp = ptr.current;
    ptr.current = null;
    if (!pp || pp.id !== e.pointerId) return;
    const p = toUnits(e.clientX, e.clientY);
    if (pp.swap && !pp.moved) return doSwap();
    // letting go below the launcher cancels the shot
    if (p.y >= LAUNCH.y - 0.4) {
      g.current.showAim = false;
      return;
    }
    g.current.angle = angleTo(p);
    fire();
    if (e.pointerType !== "mouse") g.current.showAim = false;
  };
  const onCancel = () => {
    ptr.current = null;
    g.current.showAim = false;
  };

  // keyboard: arrows aim, space / up shoots, S or X swaps
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "BUTTON" ||
        tag === "A"
      )
        return;
      const gg = g.current;
      if (
        e.key === "ArrowLeft" ||
        e.key === "ArrowRight" ||
        e.key === "a" ||
        e.key === "d"
      ) {
        e.preventDefault();
        const dir = e.key === "ArrowLeft" || e.key === "a" ? -1 : 1;
        gg.angle = clampAngle(
          gg.angle + dir * (e.shiftKey ? 0.5 : 2) * (Math.PI / 180),
        );
        gg.showAim = true;
      } else if (e.key === " " || e.key === "ArrowUp" || e.key === "Enter") {
        e.preventDefault();
        fire();
      } else if (e.key === "s" || e.key === "x" || e.key === "ArrowDown") {
        e.preventDefault();
        doSwap();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [fire, doSwap]);

  // iOS: never let a drag on the pond scroll the page
  useEffect(() => {
    const el = field.current;
    if (!el) return;
    const stop = (e: TouchEvent) => e.preventDefault();
    el.addEventListener("touchmove", stop, { passive: false });
    el.addEventListener("touchstart", stop, { passive: false });
    return () => {
      el.removeEventListener("touchmove", stop);
      el.removeEventListener("touchstart", stop);
    };
  }, []);

  // test hook: only when a test sets window.__GL_TEST__ before the page loads
  useEffect(() => {
    const w = window as unknown as {
      __GL_TEST__?: boolean;
      __bubble?: () => unknown;
      __bubbleTrace?: (a: number) => Cell | null;
      __bubbleTeach?: () => BubbleLesson | null;
      __bubbleLoad?: (st: State) => void;
    };
    if (!w.__GL_TEST__) return;
    w.__bubble = () => {
      const st = g.current.s;
      const r = canvas.current?.getBoundingClientRect();
      return st && r
        ? {
            grid: st.grid,
            drops: st.drops,
            cur: st.cur,
            next: st.next,
            over: st.over,
            shots: st.shots,
            busy: !!g.current.flight,
            rect: {
              left: r.left,
              top: r.top,
              width: r.width,
              height: r.height,
            },
            W,
            H,
            launch: LAUNCH,
          }
        : null;
    };
    w.__bubbleTeach = () => g.current.teach;
    w.__bubbleLoad = (st: State) => {
      const gg = g.current;
      gg.s = { ...st, grid: st.grid.map((r) => [...r]) };
      gg.teach = null;
      gg.vdrops = st.drops;
      setLesson(null);
      sync();
    };
    w.__bubbleTrace = (a: number) => {
      const st = g.current.s;
      return st ? trace(st.grid, st.drops, a).cell : null;
    };
  }, [sync]);

  /* ---------- render loop ---------- */
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const cv = canvas.current;
      const gg = g.current;
      const st = gg.s;
      if (!cv || !st) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const cssW = cv.clientWidth;
      if (!cssW) return;
      const pw = Math.round(cssW * dpr);
      const ph = Math.round(cssW * ASPECT * dpr);
      if (cv.width !== pw || cv.height !== ph) {
        cv.width = pw;
        cv.height = ph;
        gg.sprites.clear();
        gg.bgCache = null;
      }
      const k = (cssW / W) * dpr; // device px per unit
      gg.k = k;
      const ctx = cv.getContext("2d")!;
      ctx.setTransform(1, 0, 0, 1, 0, 0);

      // flight
      if (gg.flight) {
        gg.flight.d += SPEED * dt;
        if (gg.flight.d >= gg.flight.total) landRef.current();
      }
      // ceiling glides down
      gg.vdrops += (st.drops - gg.vdrops) * Math.min(1, dt * 10);

      // background
      if (!gg.bgCache) gg.bgCache = paintBackground(pw, ph, gg.bg);
      ctx.drawImage(gg.bgCache, 0, 0);

      ctx.setTransform(k, 0, 0, k, 0, 0);
      const top = gg.vdrops * Math.sqrt(3);
      drawCeiling(ctx, top);

      // danger line
      const low = lowestRow(st.grid) + st.drops;
      const danger = low >= DEAD - 2;
      ctx.save();
      ctx.setLineDash([0.5, 0.45]);
      ctx.lineWidth = 0.16;
      ctx.strokeStyle = danger
        ? `rgba(255, 107, 44, ${0.65 + 0.35 * Math.sin(now / 140)})`
        : "rgba(238, 246, 238, 0.35)";
      ctx.beginPath();
      ctx.moveTo(0.3, DEAD_Y + 0.2);
      ctx.lineTo(W - 0.3, DEAD_Y + 0.2);
      ctx.stroke();
      ctx.restore();

      // bubbles
      const sprite = (v: number) => {
        const key = `${v}`;
        let spr = gg.sprites.get(key);
        if (!spr) {
          spr = makeSprite(v, k);
          gg.sprites.set(key, spr);
        }
        return spr;
      };
      const drawB = (x: number, y: number, v: number, scale = 1, alpha = 1) => {
        const spr = sprite(v);
        const sz = (spr.width / k) * scale;
        ctx.globalAlpha = alpha;
        ctx.drawImage(spr, x - sz / 2, y - sz / 2, sz, sz);
        ctx.globalAlpha = 1;
      };
      const ld = gg.land && now - gg.land.t < 260 ? gg.land : null;
      for (let r = 0; r < ROWS; r++) {
        for (let cc = 0; cc < width(r); cc++) {
          const v = st.grid[r][cc];
          if (v < 0) continue;
          const p = centre(r, cc, 0);
          let y = p.y + top;
          let sc = 1;
          if (ld) {
            const e = (now - ld.t) / 260;
            if (ld.r === r && ld.c === cc)
              sc = 1 + 0.12 * Math.sin(e * Math.PI);
            else if (Math.abs(ld.r - r) <= 1 && Math.abs(ld.c - cc) <= 1)
              y -= 0.12 * Math.sin(e * Math.PI);
          }
          drawB(p.x, y, v, sc);
        }
      }
      // the sponsor's logo rides on the top-row bubble nearest the middle; when that one pops it moves to the
      // next, so it stays up until the top row is cleared (gamelake.com only)
      const logo = logoRef.current;
      if (logo) {
        const mid = (width(0) - 1) / 2;
        let best = -1;
        for (let cc = 0; cc < width(0); cc++)
          if (st.grid[0][cc] >= 0 && (best < 0 || Math.abs(cc - mid) < Math.abs(best - mid))) best = cc;
        if (best >= 0) {
          const p = centre(0, best, 0);
          drawLogoBadge(ctx, logo, p.x, p.y + top, 0.66, { ring: "rgba(255,255,255,0.85)" });
        }
      }

      // pops: swell and fade
      gg.pops = gg.pops.filter((p) => now - p.t - p.delay < 240);
      for (const p of gg.pops) {
        const e = Math.max(0, (now - p.t - p.delay) / 240);
        drawB(
          p.x,
          p.y - st.drops * Math.sqrt(3) + top,
          p.v,
          1 + e * 0.5,
          1 - e,
        );
        if (e > 0) {
          ctx.strokeStyle = `rgba(255,255,255,${0.7 * (1 - e)})`;
          ctx.lineWidth = 0.12;
          ctx.beginPath();
          ctx.arc(
            p.x,
            p.y - st.drops * Math.sqrt(3) + top,
            1 + e * 1.2,
            0,
            Math.PI * 2,
          );
          ctx.stroke();
        }
      }

      // falling bubbles splash into the water at the bottom
      for (const f of gg.falls) {
        f.vy += 42 * dt;
        f.x += f.vx * dt;
        f.y += f.vy * dt;
        f.rot += f.vx * dt;
        if (f.x < 1 || f.x > W - 1) f.vx = -f.vx;
      }
      gg.falls = gg.falls.filter((f) => {
        if (f.y > H - 0.6) {
          const sp = toStage({ x: f.x, y: H - 0.6 });
          particles.current?.splash(sp.x, sp.y, 0.7);
          if (Math.random() < 0.4) particles.current?.ripple(sp.x, sp.y, 26);
          return false;
        }
        return true;
      });
      for (const f of gg.falls) drawB(f.x, f.y, f.v);

      // aim line
      if (gg.showAim && !gg.flight && !st.over) {
        const tr = trace(st.grid, st.drops, gg.angle);
        const dots = aimDots(tr, CONFIG[st.mode].aim);
        const col = COLOURS[st.cur].fill;
        dots.forEach((d, i) => {
          const fade =
            CONFIG[st.mode].aim === Infinity
              ? 1
              : Math.max(0.15, 1 - i / dots.length);
          ctx.globalAlpha = 0.9 * fade;
          ctx.fillStyle = i % 2 ? "#ffffff" : col;
          ctx.beginPath();
          ctx.arc(d.x, d.y, 0.2, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.globalAlpha = 1;
        if (CONFIG[st.mode].aim === Infinity && tr.cell) {
          // ghost of where it will stick
          const q = centre(tr.cell.r, tr.cell.c, 0);
          ctx.strokeStyle = "rgba(255,255,255,0.55)";
          ctx.lineWidth = 0.1;
          ctx.setLineDash([0.3, 0.25]);
          ctx.beginPath();
          ctx.arc(q.x, q.y + top, 0.95, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      }

      // "Teach me": Hops' whole shot, wall bounces and all, and the cell it sticks to
      if (gg.teach && !gg.flight && !st.over) {
        const l = gg.teach;
        const tr = trace(st.grid, st.drops, l.angle);
        const pulse = 0.6 + 0.4 * Math.sin(now / 170);
        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.strokeStyle = "rgba(6, 21, 30, 0.45)";
        ctx.lineWidth = 0.42;
        ctx.setLineDash([0.05, 0.75]);
        ctx.beginPath();
        tr.path.forEach((q, i) => (i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y)));
        ctx.stroke();
        ctx.strokeStyle = "#C8F53B";
        ctx.lineWidth = 0.3;
        ctx.lineDashOffset = -now / 90;
        ctx.stroke();
        ctx.setLineDash([]);
        const q = centre(l.cell.r, l.cell.c, 0);
        ctx.strokeStyle = "#C8F53B";
        ctx.lineWidth = 0.2;
        ctx.globalAlpha = 0.6 + 0.4 * pulse;
        ctx.beginPath();
        ctx.arc(q.x, q.y + top, 1.05 + 0.08 * pulse, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 0.35;
        drawB(q.x, q.y + top, l.swap ? st.next : st.cur, 0.92);
        ctx.globalAlpha = 1;
        if (l.swap) {
          // point at the waiting bubble: swap it in first
          ctx.strokeStyle = "#C8F53B";
          ctx.lineWidth = 0.18;
          ctx.globalAlpha = 0.6 + 0.4 * pulse;
          ctx.beginPath();
          ctx.arc(NEXT.x, NEXT.y, 0.95, 0, Math.PI * 2);
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
        ctx.restore();
      }

      // launcher: lily pad, pointer, current + next bubble, ceiling pips
      drawLauncher(ctx, gg.angle, now);
      if (gg.flight) {
        const f = gg.flight;
        let d = f.d;
        let i = 0;
        while (i < f.lens.length - 1 && d > f.lens[i]) d -= f.lens[i++];
        const a = f.path[i];
        const b = f.path[i + 1];
        const kk = Math.min(1, d / f.lens[i]);
        drawB(a.x + (b.x - a.x) * kk, a.y + (b.y - a.y) * kk, f.v);
      } else if (!st.over || st.over === "lost") {
        const sw = Math.min(1, (now - gg.swapT) / 180);
        drawB(LAUNCH.x, LAUNCH.y, st.cur, 0.75 + 0.25 * sw);
      }
      if (!st.over) drawB(NEXT.x, NEXT.y, st.next, 0.7);
      // swap arrows between the two
      ctx.strokeStyle = "rgba(238,246,238,0.85)";
      ctx.lineWidth = 0.14;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(
        LAUNCH.x + 1.95,
        LAUNCH.y + 0.4,
        0.55,
        Math.PI * 1.1,
        Math.PI * 1.9,
      );
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(LAUNCH.x + 2.45, LAUNCH.y + 0.05);
      ctx.lineTo(LAUNCH.x + 2.5, LAUNCH.y + 0.45);
      ctx.lineTo(LAUNCH.x + 2.12, LAUNCH.y + 0.33);
      ctx.stroke();
      // pips: shots left before the ceiling drops
      const total = CONFIG[st.mode].drop;
      const pw2 = 0.62;
      const x0 = LAUNCH.x - ((total - 1) * pw2) / 2;
      for (let i = 0; i < total; i++) {
        ctx.fillStyle =
          i < st.untilDrop
            ? st.untilDrop <= 2
              ? "#FF6B2C"
              : "#C8F53B"
            : "rgba(238,246,238,0.25)";
        ctx.beginPath();
        ctx.arc(x0 + i * pw2, H - 0.45, 0.17, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  /* ---------- layout ---------- */
  const phone = size.w > 0 && size.w < 560;
  const avail = size.avail - (phone ? 490 : 400);
  const fieldW = Math.max(
    240,
    Math.floor(Math.min(size.w - (phone ? 0 : 8), 500, avail / ASPECT)),
  );
  const k = fieldW / W;

  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "daily", label: c.daily, daily: true, done: dailyDone },
  ];

  return (
    <GameShell
      locale={locale}
      scene="connect4"
      modes={modes}
      mode={mode}
      onMode={(m) => begin(m as Mode)}
      stats={
        <>
          <Stat label={t.bubbles}>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              aria-hidden="true"
            >
              <circle cx="8" cy="9" r="4.5" />
              <circle cx="16" cy="9" r="4.5" />
              <circle cx="12" cy="16.5" r="4.5" />
            </svg>
            <b>{hud.left}</b>
          </Stat>
          <Stat label={c.score} hot={hud.score > 0}>
            <StarIcon />
            <b>{hud.score.toLocaleString(locale)}</b>
          </Stat>
          <Stat label={c.best}>
            <span aria-hidden="true">🏆</span>
            <b>{Math.max(best, 0).toLocaleString(locale)}</b>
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
      help={t.help}
      lesson={lesson}
      teach={{ onClick: useTeach, disabled: !!end }}
      below={
        <div className={sh.controls}>
                    <button
            type="button"
            className={`${sh.btn} ${s.ctl}`}
            onClick={doSwap}
            disabled={!!end}
          >
            ⇄ {t.swap}
          </button>
          <button type="button" className={`${sh.btn} ${s.ctl}`} onClick={() => begin(mode)}>
            {c.newGame}
          </button>
        </div>
      }
    >
      <div ref={wrap} className={s.wrap}>
        {size.w > 0 && (
          <div
            ref={field}
            className={s.field}
            style={{ width: fieldW, height: Math.round(fieldW * ASPECT) }}
            data-until={hud.until}
          >
            <canvas
              ref={canvas}
              className={s.canvas}
              aria-label={`Bubble Shooter. ${t.help}`}
              role="img"
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onCancel}
              onPointerLeave={(e) => {
                if (e.pointerType === "mouse" && !ptr.current)
                  g.current.showAim = false;
              }}
            />
            <div
              className={s.hop}
              style={{
                left: (LAUNCH.x - 7.6) * k,
                top: (LAUNCH.y - 2.4) * k,
                width: 4.4 * k,
                height: 4.4 * k,
              }}
            >
              <Mascot
                mood={mood}
                size={Math.round(4.4 * k)}
                hat={profile?.hat ?? "none"}
              />
            </div>
          </div>
        )}
      </div>
      <Particles ref={particles} />
    </GameShell>
  );
}

/* ---------------- drawing ---------------- */

function paintBackground(
  pw: number,
  ph: number,
  img: HTMLImageElement | null,
): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = pw;
  c.height = ph;
  const ctx = c.getContext("2d")!;
  if (img?.complete && img.naturalWidth) {
    const sc = Math.max(pw / img.naturalWidth, ph / img.naturalHeight);
    const w = img.naturalWidth * sc;
    const h = img.naturalHeight * sc;
    ctx.drawImage(img, (pw - w) / 2, (ph - h) / 2, w, h);
  } else {
    ctx.fillStyle = "#3fc4cf";
    ctx.fillRect(0, 0, pw, ph);
  }
  // deepen the water so the bubbles pop out
  const grd = ctx.createLinearGradient(0, 0, 0, ph);
  grd.addColorStop(0, "rgba(6, 40, 56, 0.55)");
  grd.addColorStop(0.75, "rgba(6, 50, 66, 0.25)");
  grd.addColorStop(1, "rgba(4, 30, 40, 0.5)");
  ctx.fillStyle = grd;
  ctx.fillRect(0, 0, pw, ph);
  return c;
}

function drawCeiling(ctx: CanvasRenderingContext2D, top: number) {
  // a reed mat that slides down as the ceiling drops
  if (top > 0.01) {
    ctx.fillStyle = "#6b4a22";
    ctx.fillRect(0, 0, W, top);
    ctx.strokeStyle = "rgba(255, 220, 150, 0.25)";
    ctx.lineWidth = 0.08;
    for (let x = 0.5; x < W; x += 0.9) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, top);
      ctx.stroke();
    }
  }
  const g = ctx.createLinearGradient(0, top - 0.1, 0, top + 0.5);
  g.addColorStop(0, "#c9924a");
  g.addColorStop(1, "#7a5226");
  ctx.fillStyle = g;
  ctx.fillRect(0, top - 0.05, W, 0.45);
  ctx.fillStyle = "rgba(4, 30, 40, 0.35)";
  ctx.fillRect(0, top + 0.4, W, 0.15);
}

function drawLauncher(
  ctx: CanvasRenderingContext2D,
  angle: number,
  now: number,
) {
  // lily pad under the launcher
  ctx.save();
  ctx.translate(LAUNCH.x, LAUNCH.y + 0.7);
  ctx.fillStyle = "rgba(4, 30, 40, 0.35)";
  ctx.beginPath();
  ctx.ellipse(0.15, 0.18, 2.0, 0.8, 0, 0, Math.PI * 2);
  ctx.fill();
  const pad = ctx.createRadialGradient(-0.5, -0.3, 0.1, 0, 0, 2.1);
  pad.addColorStop(0, "#9be36b");
  pad.addColorStop(1, "#3f8c1e");
  ctx.fillStyle = pad;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.ellipse(0, 0, 1.9, 0.72, 0, -Math.PI / 2 + 0.25, Math.PI * 1.5 - 0.05);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  // pointer
  ctx.save();
  ctx.translate(LAUNCH.x, LAUNCH.y);
  ctx.rotate(angle);
  const bob = Math.sin(now / 300) * 0.05;
  ctx.fillStyle = "rgba(238, 246, 238, 0.9)";
  ctx.beginPath();
  ctx.moveTo(0, -1.85 - bob);
  ctx.lineTo(0.36, -1.3 - bob);
  ctx.lineTo(-0.36, -1.3 - bob);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/** A glossy water-droplet bubble with its colour's symbol, pre-rendered once per size. */
function makeSprite(v: number, k: number): HTMLCanvasElement {
  const col = COLOURS[v] ?? COLOURS[0];
  const R = k; // one unit = one radius, in device px
  const size = Math.ceil(R * 2 + 4);
  const cv = document.createElement("canvas");
  cv.width = size;
  cv.height = size;
  const ctx = cv.getContext("2d")!;
  ctx.translate(size / 2, size / 2);
  const r = R * 0.96;
  // soft shadow
  ctx.fillStyle = "rgba(4, 30, 40, 0.28)";
  ctx.beginPath();
  ctx.arc(r * 0.06, r * 0.1, r, 0, Math.PI * 2);
  ctx.fill();
  // body
  const grd = ctx.createRadialGradient(
    -r * 0.35,
    -r * 0.4,
    r * 0.1,
    0,
    0,
    r * 1.05,
  );
  grd.addColorStop(0, "#ffffff");
  grd.addColorStop(0.18, lighten(col.fill));
  grd.addColorStop(0.62, col.fill);
  grd.addColorStop(1, col.dark);
  ctx.fillStyle = grd;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  // rim light
  ctx.strokeStyle = "rgba(255,255,255,0.45)";
  ctx.lineWidth = Math.max(1, r * 0.06);
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.94, Math.PI * 0.15, Math.PI * 0.85);
  ctx.stroke();
  // symbol
  ctx.fillStyle = col.ink;
  ctx.globalAlpha = 0.85;
  drawSymbol(ctx, col.sym, r * 0.46);
  ctx.globalAlpha = 1;
  // glossy highlight
  ctx.fillStyle = "rgba(255,255,255,0.75)";
  ctx.beginPath();
  ctx.ellipse(-r * 0.38, -r * 0.48, r * 0.3, r * 0.16, -0.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.5)";
  ctx.beginPath();
  ctx.arc(r * 0.5, r * 0.45, r * 0.08, 0, Math.PI * 2);
  ctx.fill();
  return cv;
}

function lighten(hex: string): string {
  const n = parseInt(hex.slice(1), 16);
  const f = (x: number) => Math.round(x + (255 - x) * 0.45);
  return `rgb(${f((n >> 16) & 255)}, ${f((n >> 8) & 255)}, ${f(n & 255)})`;
}

function drawSymbol(ctx: CanvasRenderingContext2D, sym: string, s: number) {
  ctx.beginPath();
  if (sym === "heart") {
    ctx.moveTo(0, s * 0.85);
    ctx.bezierCurveTo(-s * 1.3, -s * 0.05, -s * 0.65, -s * 1.05, 0, -s * 0.4);
    ctx.bezierCurveTo(s * 0.65, -s * 1.05, s * 1.3, -s * 0.05, 0, s * 0.85);
  } else if (sym === "star") {
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const rr = i % 2 ? s * 0.45 : s;
      ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    ctx.closePath();
  } else if (sym === "leaf") {
    ctx.moveTo(-s * 0.8, s * 0.8);
    ctx.quadraticCurveTo(-s * 0.9, -s * 0.9, s * 0.85, -s * 0.85);
    ctx.quadraticCurveTo(s * 0.9, s * 0.9, -s * 0.8, s * 0.8);
  } else if (sym === "drop") {
    ctx.moveTo(0, -s);
    ctx.bezierCurveTo(s * 0.35, -s * 0.45, s * 0.75, 0, s * 0.75, s * 0.3);
    ctx.arc(0, s * 0.3, s * 0.75, 0, Math.PI);
    ctx.bezierCurveTo(-s * 0.75, 0, -s * 0.35, -s * 0.45, 0, -s);
  } else if (sym === "moon") {
    ctx.arc(0, 0, s * 0.9, Math.PI * 0.3, Math.PI * 1.7);
    ctx.arc(s * 0.45, 0, s * 0.72, Math.PI * 1.45, Math.PI * 0.55, true);
    ctx.closePath();
  } else {
    // flower: five round petals
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
      ctx.moveTo(Math.cos(a) * s * 0.55 + s * 0.38, Math.sin(a) * s * 0.55);
      ctx.arc(
        Math.cos(a) * s * 0.55,
        Math.sin(a) * s * 0.55,
        s * 0.38,
        0,
        Math.PI * 2,
      );
    }
  }
  ctx.fill();
  if (sym === "flower") {
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = "source-over";
  }
}
