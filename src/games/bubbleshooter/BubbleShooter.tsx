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
import type { Mood } from "../shared/Mascot";
import { gameName } from "@/lib/gameNames";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, setMusicIntensity, setMusicTrack, unlock } from "../shared/sfx";
import sh from "../shared/shell.module.css";
import {
  aimDots,
  angleTo,
  BOMB_SHOT,
  BOOSTERS,
  centre,
  CHAIN,
  clampAngle,
  DEAD,
  FIRE,
  fireball,
  goalProgress,
  H,
  ICE,
  LAUNCH,
  lowestRow,
  newGame,
  POCKET_Y,
  POCKETS,
  RAINBOW_SHOT,
  ROWS,
  shoot,
  stars as starsFor,
  swap as swapBubbles,
  trace,
  lanternsLeft,
  loadBooster,
  rowsAbove,
  W,
  width,
  type Booster,
  type Cell,
  type Mode,
  type Pt,
  type Result,
  type State,
} from "./engine";
import {
  along,
  blastFx,
  chainFx,
  drawCeiling,
  drawChain,
  drawDanger,
  drawTopFade,
  drawIce,
  drawLauncher,
  drawPockets,
  iceFx,
  makeBackground,
  makeSprite,
  popFx,
  stepAndDrawFx,
  tint,
  type Fx,
} from "./draw";
import { bsSfx, bubbleMusic } from "./audio";
import { bubbleStrings } from "./strings";
import { teach, type BubbleLesson } from "./teach";
import s from "./bubbleshooter.module.css";
import { takeDailyLink } from "../shared/dailies";

const NEXT: Pt = { x: LAUNCH.x + 3.9, y: LAUNCH.y + 0.7 };
const SPEED = 62; // units per second
const ASPECT = H / W;
const GRAV = 42;

type Flight = {
  path: Pt[];
  lens: number[];
  total: number;
  d: number;
  cell: Cell | null;
  v: number;
  angle: number;
  trail: Pt[];
};
type Fall = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  v: number;
  pocket: number;
};
type Boosts = Record<Booster, number>;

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
const bestKey = (m: Mode) => `gl-bubble-best-${m === "daily" ? `daily-${todayKey()}` : m}`;
const levelKey = (m: Mode) => `gl-bubble-level-${m}`;
const starsKey = (m: Mode) => `gl-bubble-stars-${m}`;
const BOOST_KEY = "gl-bubble-boosters";
const START_BOOSTS: Boosts = { fire: 1, bomb: 1, rainbow: 1, aim: 2 };
const BOOST_ICON: Record<Booster, string> = { fire: "🔥", bomb: "💣", rainbow: "🌈", aim: "🎯" };

type Hud = {
  score: number;
  shotsLeft: number;
  level: number;
  boss: boolean;
  goal: State["level"]["goal"];
  have: number;
  need: number;
  marks: [number, number];
  longAim: number;
  cur: number;
  /** Rows of a tall level still above the screen, and how many there were at the start. */
  above: number;
  hidden0: number;
};

export function BubbleShooter({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const t = bubbleStrings[locale];
  const lv = t.lv;
  const [mode, setMode] = useState<Mode>("easy");
  const [hud, setHud] = useState<Hud | null>(null);
  const [boosts, setBoosts] = useState<Boosts>(START_BOOSTS);
  const [best, setBest] = useState(0);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.start[0]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [shake, setShake] = useState(false);
  const [dailyDone, setDailyDone] = useState(false);
  const [touch, setTouch] = useState(false);
  const [full, setFull] = useState(false);
  const [fullTop, setFullTop] = useState(0);
  /** The level map (pick any level you've reached). */
  const [map, setMap] = useState<{ furthest: number; stars: Record<string, number> } | null>(null);
  const mapList = useRef<HTMLDivElement>(null);
  /** "Teach me": Hops' explanation of the shot he's drawing on the board. */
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
    falls: [] as Fall[],
    fx: [] as Fx[],
    glow: [0, 0, 0, 0, 0],
    vdrops: 0,
    land: null as { r: number; c: number; t: number } | null,
    swapT: 0,
    k: 20,
    bgCache: null as HTMLCanvasElement | null,
    sprites: new Map<string, HTMLCanvasElement>(),
    finished: false,
    reduced: false,
    pocketSfx: 0,
    pocketLabels: POCKETS.map(String),
    /** "Teach me": the shot Hops suggests, drawn until it's taken. */
    teach: null as BubbleLesson | null,
  });
  const ptr = useRef<{
    id: number;
    x: number;
    y: number;
    swap: boolean;
    moved: boolean;
    /** Started on the floor strip: sliding sideways turns the aim (the thumb stays off the board). */
    slide: boolean;
    a0: number;
  } | null>(null);

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  const sync = useCallback(() => {
    const st = g.current.s;
    if (!st) return;
    const p = goalProgress(st);
    setHud({
      score: st.score,
      shotsLeft: st.shotsLeft,
      level: st.level.n,
      boss: st.level.boss,
      goal: st.level.goal,
      have: p.have,
      need: p.need,
      marks: st.level.stars,
      longAim: st.longAim,
      cur: st.cur,
      above: rowsAbove(st),
      hidden0: st.hidden0,
    });
  }, []);

  const goalText = useCallback(
    (st: State) => {
      const gl = st.level.goal;
      return gl.kind === "lanterns"
        ? lv.goalSay.lanterns(gl.need)
        : gl.kind === "drop"
          ? lv.goalSay.drop(gl.need)
          : gl.kind === "score"
            ? lv.goalSay.score(gl.need.toLocaleString(locale))
            : lv.goalSay.clear;
    },
    [lv, locale],
  );

  const begin = useCallback(
    (m: Mode, n?: number) => {
      const lvl = m === "daily" ? 1 : (n ?? store<number>(levelKey(m)) ?? 1);
      const st = m === "daily" ? newGame("daily", 1, hashSeed(`bubble-${todayKey()}`)) : newGame(m, lvl);
      const gg = g.current;
      gg.s = st;
      gg.flight = null;
      gg.falls = [];
      gg.fx = [];
      gg.vdrops = st.drops;
      gg.angle = 0;
      gg.showAim = false;
      gg.finished = false;
      gg.teach = null;
      setLesson(null);
      setMode(m);
      setEnd(null);
      setBest(store<number>(bestKey(m)) ?? 0);
      setMusicIntensity(0);
      sync();
      say("idle", m === "daily" ? `${c.dailyTitle(dailyNumber())} ${goalText(st)}` : goalText(st));
    },
    [c, say, sync, goalText],
  );

  useEffect(() => {
    setProfile(loadProfile());
    setDailyDone(!!store(`gl-bubble-daily-${todayKey()}`));
    setBoosts({ ...START_BOOSTS, ...(store<Boosts>(BOOST_KEY) ?? {}) });
    setTouch(window.matchMedia("(pointer: coarse)").matches);
    g.current.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    begin(takeDailyLink() ? "daily" : "easy");
    setMusicTrack(bubbleMusic);
    return () => setMusicTrack(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // full screen: the board grows to the room under the bar
  useEffect(() => {
    const html = document.documentElement;
    const check = () => {
      const on = html.classList.contains("gl-full");
      setFull(on);
      if (on) requestAnimationFrame(() => setFullTop(Math.round(wrap.current?.getBoundingClientRect().top ?? 0)));
    };
    check();
    const mo = new MutationObserver(check);
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("gl-relayout", check);
    return () => {
      mo.disconnect();
      window.removeEventListener("gl-relayout", check);
    };
  }, []);

  const saveBoosts = (b: Boosts) => {
    setBoosts(b);
    store(BOOST_KEY, b);
  };

  /* ---------- coordinates ---------- */
  const toUnits = (clientX: number, clientY: number): Pt => {
    const r = canvas.current!.getBoundingClientRect();
    const k = r.width / W;
    return { x: (clientX - r.left) / k, y: (clientY - r.top) / k };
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
      const nStars = starsFor(st);
      // progress and rewards: boosters for a first 3-star finish, every fifth level, and the daily
      const earned: Booster[] = [];
      if (daily) {
        if (won && !store(`gl-bubble-daily-${daily}`)) earned.push(pick(BOOSTERS), pick(BOOSTERS));
        store(`gl-bubble-daily-${daily}`, 1);
        setDailyDone(true);
      } else if (won) {
        const map = store<Record<string, number>>(starsKey(st.mode)) ?? {};
        const before = map[st.level.n] ?? 0;
        if (nStars > before) map[st.level.n] = nStars;
        store(starsKey(st.mode), map);
        if (nStars === 3 && before < 3) earned.push(pick(BOOSTERS));
        if (!before && st.level.n % 5 === 0) earned.push(pick(BOOSTERS));
        const at = store<number>(levelKey(st.mode)) ?? 1;
        if (st.level.n + 1 > at) store(levelKey(st.mode), st.level.n + 1);
      }
      if (earned.length) {
        const b = { ...boostsRef.current };
        for (const e of earned) b[e]++;
        saveBoosts(b);
      }
      const prevBest = store<number>(bestKey(st.mode)) ?? 0;
      const newBest = won && st.score > prevBest;
      if (newBest) {
        store(bestKey(st.mode), st.score);
        setBest(st.score);
      }
      setMusicIntensity(0);
      if (won) {
        bsSfx.win();
        haptic([20, 40, 20, 40, 60]);
        particles.current?.fireworks();
        // "You cleared the sky!" only when it is really empty; other goals just finish the level
        say("win", st.grid.every((row) => row.every((v) => v < 0)) ? t.hop.win : lv.doneBody);
      } else {
        bsSfx.lose();
        haptic([60, 40, 120]);
        if (!gg.reduced) {
          setShake(true);
          setTimeout(() => setShake(false), 500);
        }
        say("lost", t.hop.lost);
      }
      const n = st.level.n;
      const out = st.shotsLeft <= 0 && lowestRow(st.grid) + st.drops < DEAD;
      const earnedText = earned.length ? [...new Set(earned)].map((e) => lv.earned(lv.boosters[e])).join(" ") : "";
      setTimeout(
        () =>
          setEnd({
            result: won ? "won" : "lost",
            title: won ? (st.mode === "daily" ? t.winTitle : lv.doneTitle(n)) : out ? lv.outTitle : t.loseTitle,
            body: won ? earnedText || (st.mode === "daily" ? t.winBody : lv.doneBody) : out ? lv.outBody : t.loseBody,
            stars: nStars,
            cells: [
              { label: c.score, value: st.score.toLocaleString(locale) },
              { label: t.shots, value: String(st.shots) },
              { label: c.best, value: Math.max(prevBest, won ? st.score : 0).toLocaleString(locale) },
            ],
            xp: r.xpGained,
            hats: r.newHats,
            leveled: r.leveledUp,
            newBest,
            primary:
              st.mode === "daily"
                ? { label: c.playAgain, onClick: () => begin("medium") }
                : won
                  ? { label: lv.nextLevel, onClick: () => begin(st.mode, n + 1) }
                  : { label: lv.tryAgain, onClick: () => begin(st.mode, n) },
            secondary: st.mode !== "daily" && won ? { label: lv.replay, onClick: () => begin(st.mode, n) } : undefined,
          }),
        won ? 1300 : 900,
      );
    },
    [profile, say, t, c, locale, begin, lv],
  );
  const boostsRef = useRef(boosts);
  boostsRef.current = boosts;

  /** Everything a shot does on screen: sparks, beams, shards, falls, sounds, Hops. */
  const show = useCallback(
    (st: State, res: Result, before: number) => {
      const gg = g.current;
      const now = performance.now();
      const rd = gg.reduced;
      const at = (q: Cell) => centre(q.r, q.c, before);
      const n0 = gg.fx.length;
      // a star: beams to every bubble of its colour first
      for (const sr of res.stars) {
        const from = at(sr);
        gg.fx.push({ k: "glow", x: from.x, y: from.y, col: "#FFE9B0", t0: now, life: 500, r: 2.4 });
        for (const p of res.popped)
          if (p.v === sr.colour) {
            const to = at(p);
            gg.fx.push({ k: "beam", x0: from.x, y0: from.y, x1: to.x, y1: to.y, col: "#FFE9B0", t0: now, life: 520 });
          }
        bsSfx.star();
      }
      const delayBase = res.stars.length ? 160 : 0;
      res.popped.forEach((p, i) => {
        const q = at(p);
        gg.fx.push(...popFx(q.x, q.y, tint(p.v), now, rd, delayBase + i * 22));
      });
      res.burned.forEach((p, i) => {
        const q = at(p);
        gg.fx.push({ k: "flame", x: q.x, y: q.y, t0: now + i * 18, life: 520, r: 1.6 });
        gg.fx.push(...popFx(q.x, q.y, "#FFD08A", now, rd, i * 18));
      });
      for (const b of res.blasts) {
        const q = at(b);
        gg.fx.push(...blastFx(q.x, q.y, now, rd));
      }
      for (const p of res.thawed) {
        const q = at(p);
        gg.fx.push(...iceFx(q.x, q.y, now, rd));
      }
      for (const p of res.unchained) {
        const q = at(p);
        gg.fx.push(...chainFx(q.x, q.y, now));
      }
      for (const p of res.freed) {
        const q = at(p);
        gg.fx.push({ k: "lantern", x: q.x, y: q.y, t0: now, life: 1600 });
        gg.fx.push({ k: "text", x: q.x, y: q.y - 1, text: "+500", col: "#FFD98A", t0: now, life: 1100, size: 0.9 });
      }
      for (const p of res.dropped) {
        const q = at(p);
        const vy = -2 - Math.random() * 4;
        const tt = (-vy + Math.sqrt(vy * vy + 2 * GRAV * Math.max(0.5, POCKET_Y + 0.4 - q.y))) / GRAV;
        const tx = ((p.pocket + 0.5) * W) / POCKETS.length + (Math.random() - 0.5) * 1.6;
        gg.falls.push({ x: q.x, y: q.y, vx: (tx - q.x) / tt, vy, v: p.v, pocket: p.pocket });
      }
      // the score for the shot, where it landed
      const spot = res.cell ? at(res.cell) : res.burned.length ? at(res.burned[Math.floor(res.burned.length / 2)]) : null;
      if (spot && res.gained > 0)
        gg.fx.push({ k: "text", x: spot.x, y: spot.y, text: `+${res.gained.toLocaleString(locale)}`, col: "#FFF6D6", t0: now + 120, life: 900, size: 0.95 });
      if (res.combo >= 2 && res.gained > 0) {
        gg.fx.push({ k: "text", x: W / 2, y: 11, text: lv.combo(res.combo), col: "#F2BE52", t0: now + 80, life: 1100, size: 1.6 });
        bsSfx.combo(res.combo);
      }
      if (res.bonus > 0)
        gg.fx.push({ k: "text", x: W / 2, y: 14, text: `+${res.bonus.toLocaleString(locale)}`, col: "#ffd36e", t0: now + 400, life: 1400, size: 1.3 });
      // the effects ride with the field (drawn offset by where it is now vs where it settles): put them where the
      // bubbles were, in the settled field's terms
      const sh = (st.drops - before) * Math.sqrt(3);
      if (sh)
        for (const f of gg.fx.slice(n0)) {
          if ("y" in f) f.y += sh;
          if (f.k === "beam") {
            f.y0 += sh;
            f.y1 += sh;
          }
        }
      // sounds and feel
      if (res.blasts.length) {
        bsSfx.bomb();
        haptic([20, 30, 40]);
        if (!rd) {
          setShake(true);
          setTimeout(() => setShake(false), 380);
        }
      }
      if (res.shot === RAINBOW_SHOT) bsSfx.rainbow();
      if (res.popped.length) bsSfx.pop(res.popped.length, res.combo);
      else if (!res.burned.length && !res.blasts.length) bsSfx.stick();
      if (res.burned.length) bsSfx.burn();
      if (res.dropped.length) setTimeout(() => bsSfx.fall(res.dropped.length), 160);
      if (res.thawed.length) bsSfx.ice();
      if (res.unchained.length) setTimeout(() => bsSfx.chain(), 60);
      if (res.freed.length) setTimeout(() => bsSfx.freed(), 120);
      haptic(res.dropped.length ? [10, 30, 16] : res.popped.length ? 10 : 4);
      if (res.ceiling) {
        if (!rd) {
          setShake(true);
          setTimeout(() => setShake(false), 350);
        }
        bsSfx.ceiling();
      }
      // the music lifts with a combo or when it's getting tight
      const low = lowestRow(st.grid) + st.drops;
      setMusicIntensity(st.over ? 0 : res.combo >= 3 || low >= DEAD - 2 || st.shotsLeft <= 3 ? 0.8 : res.combo >= 2 ? 0.4 : 0);
    },
    [locale, lv],
  );

  const land = useCallback(() => {
    const gg = g.current;
    const st = gg.s;
    const f = gg.flight;
    if (!st || !f) return;
    gg.flight = null;
    const before = st.drops;
    const res = f.v === FIRE ? fireball(st, f.angle) : f.cell ? shoot(st, f.cell) : null;
    if (!res) return;
    if (res.cell) gg.land = { r: res.cell.r, c: res.cell.c, t: performance.now() };
    show(st, res, before);
    sync();
    if (st.over) return finish(st);

    const left = lanternsLeft(st.grid);
    const low = lowestRow(st.grid) + st.drops;
    if (res.freed.length) say("happy", st.level.goal.kind === "lanterns" && left ? `${lv.freed} ${lv.goal.lanterns(left)}` : lv.freed);
    else if (before < 0 && st.drops >= 0 && st.hidden0 > 0) say("happy", lv.topSeen);
    else if (res.dropped.length >= 4) say("happy", t.hop.drop(res.dropped.length));
    else if (res.ceiling) say(low >= DEAD - 2 ? "nervous" : "think", t.hop.ceiling);
    else if (low >= DEAD - 2 && st.untilDrop <= 2) say("nervous", t.hop.close);
    else if (st.untilDrop <= 2 && st.level.drop !== Infinity) say("nervous", t.hop.warn(st.untilDrop));
    else if (res.popped.length) {
      if (Math.random() < 0.4) say("happy", pick(t.hop.pop));
    } else if (Math.random() < 0.25) say("think", pick(t.hop.tip));
  }, [finish, say, sync, t, lv, show]);

  const fire = useCallback(() => {
    const gg = g.current;
    const st = gg.s;
    if (!st || st.over || gg.flight || end) return;
    unlock();
    const isFire = st.cur === FIRE;
    const tr = trace(st.grid, st.drops, gg.angle, isFire);
    if (!isFire && !tr.cell) return;
    const lens: number[] = [];
    let total = 0;
    for (let i = 1; i < tr.path.length; i++) {
      const l = Math.hypot(tr.path[i].x - tr.path[i - 1].x, tr.path[i].y - tr.path[i - 1].y);
      lens.push(l);
      total += l;
    }
    gg.flight = { path: tr.path, lens, total, d: 0, cell: tr.cell, v: st.cur, angle: gg.angle, trail: [] };
    gg.showAim = false;
    gg.teach = null;
    setLesson(null);
    if (isFire) bsSfx.fire();
    else bsSfx.shoot();
  }, [end]);

  const landRef = useRef(land);
  useEffect(() => {
    landRef.current = land;
  }, [land]);

  const doSwap = useCallback(() => {
    const gg = g.current;
    const st = gg.s;
    if (!st || st.over || gg.flight || end || st.cur >= FIRE) return;
    unlock();
    swapBubbles(st);
    gg.swapT = performance.now();
    bsSfx.swap();
    haptic(6);
    sync();
    // a lesson that said "swap first" is now ready to shoot; any other one no longer fits
    if (gg.teach?.swap) gg.teach = { ...gg.teach, swap: false };
    else if (gg.teach) {
      gg.teach = null;
      setLesson(null);
    }
    if (!gg.teach && Math.random() < 0.3) say("idle", t.hop.swap);
  }, [end, say, t, sync]);

  const boost = (b: Booster) => {
    const gg = g.current;
    const st = gg.s;
    if (!st || st.over || gg.flight || end) return;
    unlock();
    if (boosts[b] <= 0) {
      say("think", lv.noBoosters);
      return;
    }
    const loaded = b === "fire" ? FIRE : b === "bomb" ? BOMB_SHOT : b === "rainbow" ? RAINBOW_SHOT : -1;
    if (loaded >= 0 && st.cur === loaded) return;
    if (b === "aim" && st.longAim > 0) return;
    loadBooster(st, b);
    saveBoosts({ ...boosts, [b]: boosts[b] - 1 });
    gg.teach = null;
    setLesson(null);
    gg.swapT = performance.now();
    bsSfx.load();
    haptic(8);
    sync();
    say("happy", lv.boosterReady[b]);
  };

  /* ---------- the level map ---------- */
  const openMap = () => {
    if (mode === "daily" || g.current.flight) return;
    unlock();
    setMap({ furthest: store<number>(levelKey(mode)) ?? 1, stars: store<Record<string, number>>(starsKey(mode)) ?? {} });
  };
  useEffect(() => {
    // open on the level you're at
    if (!map) return;
    const el = mapList.current?.querySelector<HTMLElement>("[data-current]");
    el?.scrollIntoView({ block: "center" });
  }, [map]);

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
    gg.angle = l.angle;
    gg.showAim = false;
    setLesson(text);
    say("think", text);
    bsSfx.load();
  };

  /* ---------- input ---------- */
  // the floor strip (score pockets down to the bottom): on touch screens a slide there turns the aim
  const inFloor = (p: Pt) => p.y > POCKET_Y - 0.2;
  const onDown = (e: RPointerEvent<HTMLCanvasElement>) => {
    if (e.button > 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = toUnits(e.clientX, e.clientY);
    const nearLauncher = Math.hypot(p.x - LAUNCH.x, p.y - LAUNCH.y) < 1.7 || Math.hypot(p.x - NEXT.x, p.y - NEXT.y) < 1.4;
    const slide = !nearLauncher && inFloor(p) && e.pointerType !== "mouse";
    ptr.current = { id: e.pointerId, x: p.x, y: p.y, swap: nearLauncher, moved: false, slide, a0: g.current.angle };
    if (slide) g.current.showAim = true;
    else if (!nearLauncher) {
      g.current.angle = angleTo(p);
      g.current.showAim = true;
    }
  };
  const onMove = (e: RPointerEvent<HTMLCanvasElement>) => {
    const p = toUnits(e.clientX, e.clientY);
    const pp = ptr.current;
    if (!pp) {
      // a mouse hovering over the board aims too
      if (e.pointerType === "mouse" && p.y < LAUNCH.y - 1) {
        g.current.angle = angleTo(p);
        g.current.showAim = true;
      }
      return;
    }
    if (pp.id !== e.pointerId) return;
    if (Math.hypot(p.x - pp.x, p.y - pp.y) > 0.9) pp.moved = true;
    if (pp.swap && !pp.moved) return;
    if (pp.slide) {
      g.current.angle = clampAngle(pp.a0 + (p.x - pp.x) * 0.11);
      g.current.showAim = true;
      return;
    }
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
    if (pp.slide) {
      // a slide fires when you let go; a tap on the strip just shows the aim
      if (pp.moved) fire();
      else g.current.showAim = true;
      return;
    }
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

  // keyboard: arrows aim, space / up shoots, S or X swaps, 1–4 boosters
  const boostRef = useRef(boost);
  boostRef.current = boost;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "BUTTON" || tag === "A") return;
      const gg = g.current;
      if (e.key === "ArrowLeft" || e.key === "ArrowRight" || e.key === "a" || e.key === "d") {
        e.preventDefault();
        const dir = e.key === "ArrowLeft" || e.key === "a" ? -1 : 1;
        gg.angle = clampAngle(gg.angle + dir * (e.shiftKey ? 0.5 : 2) * (Math.PI / 180));
        gg.showAim = true;
      } else if (e.key === " " || e.key === "ArrowUp" || e.key === "Enter") {
        e.preventDefault();
        fire();
      } else if (e.key === "s" || e.key === "x" || e.key === "ArrowDown") {
        e.preventDefault();
        doSwap();
      } else if (e.key >= "1" && e.key <= "4") {
        boostRef.current(BOOSTERS[+e.key - 1]);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [fire, doSwap]);

  // iOS: never let a drag on the board scroll the page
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
  }, [size.w]);

  // test hook: only when a test sets window.__GL_TEST__ before the page loads
  useEffect(() => {
    const w = window as unknown as {
      __GL_TEST__?: boolean;
      __bubble?: () => unknown;
      __bubbleTrace?: (a: number) => Cell | null;
      __bubbleTeach?: () => BubbleLesson | null;
      __bubbleLoad?: (st: State) => void;
      __bubbleState?: () => State | null;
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
            shotsLeft: st.shotsLeft,
            level: st.level.n,
            goal: st.level.goal,
            busy: !!g.current.flight,
            rect: { left: r.left, top: r.top, width: r.width, height: r.height },
            W,
            H,
            launch: LAUNCH,
          }
        : null;
    };
    w.__bubbleState = () => g.current.s;
    w.__bubbleTeach = () => g.current.teach;
    w.__bubbleLoad = (st: State) => {
      const gg = g.current;
      gg.s = { ...st, grid: st.grid.map((r) => [...r]), mods: st.mods.map((r) => [...r]) };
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
      const k = (cssW / W) * dpr; // device px per unit (one bubble radius)
      gg.k = k;
      const ctx = cv.getContext("2d")!;
      ctx.setTransform(1, 0, 0, 1, 0, 0);

      // flight
      if (gg.flight) {
        const f = gg.flight;
        f.d += SPEED * (f.v === FIRE ? 0.8 : 1) * dt;
        const pos = along(f.path, f.lens, Math.min(f.d, f.total));
        f.trail.push(pos);
        if (f.trail.length > 10) f.trail.shift();
        if (f.v === FIRE && !gg.reduced) gg.fx.push({ k: "flame", x: pos.x, y: pos.y, t0: now, life: 420, r: 1.3 });
        if (f.d >= f.total) landRef.current();
      }
      // ceiling glides down
      gg.vdrops += (st.drops - gg.vdrops) * Math.min(1, dt * 10);

      if (!gg.bgCache) gg.bgCache = makeBackground(pw, ph, k);
      ctx.drawImage(gg.bgCache, 0, 0);

      ctx.setTransform(k, 0, 0, k, 0, 0);
      const top = gg.vdrops * Math.sqrt(3);
      drawCeiling(ctx, top);
      const low = lowestRow(st.grid) + st.drops;
      drawDanger(ctx, low >= DEAD - 2, now);
      for (let i = 0; i < gg.glow.length; i++) gg.glow[i] = Math.max(0, gg.glow[i] - dt * 2.2);
      drawPockets(ctx, gg.glow, gg.pocketLabels);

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
        // rows far above the screen (a tall level) aren't drawn
        if (1 + r * Math.sqrt(3) + top < -1.5) continue;
        for (let cc = 0; cc < width(r); cc++) {
          const v = st.grid[r][cc];
          if (v < 0) continue;
          const p = centre(r, cc, 0);
          let y = p.y + top;
          let sc = 1;
          if (ld) {
            const e = (now - ld.t) / 260;
            if (ld.r === r && ld.c === cc) sc = 1 + 0.12 * Math.sin(e * Math.PI);
            else if (Math.abs(ld.r - r) <= 1 && Math.abs(ld.c - cc) <= 1) y -= 0.12 * Math.sin(e * Math.PI);
          }
          drawB(p.x, y, v, sc);
          const m = st.mods[r][cc];
          if (m === ICE) drawIce(ctx, p.x, y);
          else if (m === CHAIN) drawChain(ctx, p.x, y);
        }
      }
      // falling bubbles drop into the score pockets
      for (const f of gg.falls) {
        f.vy += GRAV * dt;
        f.x += f.vx * dt;
        f.y += f.vy * dt;
      }
      gg.falls = gg.falls.filter((f) => {
        if (f.y >= POCKET_Y + 0.4) {
          gg.glow[f.pocket] = 1;
          const val = POCKETS[f.pocket];
          gg.fx.push({ k: "text", x: ((f.pocket + 0.5) * W) / POCKETS.length, y: POCKET_Y - 0.5, text: `+${val}`, col: tint(f.v), t0: now, life: 700, size: 0.7 });
          if (now - gg.pocketSfx > 70) {
            gg.pocketSfx = now;
            bsSfx.pocket(val);
          }
          return false;
        }
        return true;
      });
      for (const f of gg.falls) drawB(f.x, f.y, f.v);
      drawTopFade(ctx, top);

      // effects
      ctx.save();
      ctx.translate(0, top - st.drops * Math.sqrt(3));
      gg.fx = stepAndDrawFx(ctx, gg.fx, now, dt);
      ctx.restore();

      // aim line: long aim (a booster, or Easy) shows the whole path and where it sticks
      const isFire = st.cur === FIRE;
      if (gg.showAim && !gg.flight && !st.over) {
        const long = st.longAim > 0 || st.level.aim === Infinity || isFire;
        const tr = trace(st.grid, st.drops, gg.angle, isFire);
        const dots = aimDots(tr, long ? Infinity : st.level.aim, 1.15, long ? 2 : 1);
        const col = tint(st.cur);
        dots.forEach((d, i) => {
          const fade = long ? 1 : Math.max(0.15, 1 - i / dots.length);
          ctx.globalAlpha = 0.9 * fade;
          ctx.fillStyle = i % 2 ? "#ffffff" : col;
          ctx.beginPath();
          ctx.arc(d.x, d.y, 0.2, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.globalAlpha = 1;
        if (long && tr.cell && !isFire) {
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
        ctx.strokeStyle = "rgba(6, 12, 30, 0.45)";
        ctx.lineWidth = 0.42;
        ctx.setLineDash([0.05, 0.75]);
        ctx.beginPath();
        tr.path.forEach((q, i) => (i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y)));
        ctx.stroke();
        ctx.strokeStyle = "#ffd36e";
        ctx.lineWidth = 0.3;
        ctx.lineDashOffset = -now / 90;
        ctx.stroke();
        ctx.setLineDash([]);
        const q = centre(l.cell.r, l.cell.c, 0);
        ctx.strokeStyle = "#ffd36e";
        ctx.lineWidth = 0.2;
        ctx.globalAlpha = 0.6 + 0.4 * pulse;
        ctx.beginPath();
        ctx.arc(q.x, q.y + top, 1.05 + 0.08 * pulse, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 0.35;
        drawB(q.x, q.y + top, l.swap ? st.next : st.cur, 0.92);
        ctx.globalAlpha = 1;
        if (l.swap) {
          ctx.strokeStyle = "#ffd36e";
          ctx.lineWidth = 0.18;
          ctx.globalAlpha = 0.6 + 0.4 * pulse;
          ctx.beginPath();
          ctx.arc(NEXT.x, NEXT.y, 0.95, 0, Math.PI * 2);
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
        ctx.restore();
      }

      // launcher, the flying bubble with its trail, current + next
      drawLauncher(ctx, gg.angle, now, tint(st.cur));
      if (gg.flight) {
        const f = gg.flight;
        const col = tint(f.v);
        f.trail.forEach((p, i) => {
          const a = (i + 1) / f.trail.length;
          ctx.globalAlpha = a * (f.v === RAINBOW_SHOT ? 0.5 : 0.28);
          ctx.fillStyle = f.v === RAINBOW_SHOT ? `hsl(${(now / 3 + i * 36) % 360}, 80%, 72%)` : col;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 0.45 + a * 0.5, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.globalAlpha = 1;
        const pos = along(f.path, f.lens, Math.min(f.d, f.total));
        drawB(pos.x, pos.y, f.v);
      } else if (!st.over || st.over === "lost") {
        const sw = Math.min(1, (now - gg.swapT) / 180);
        if (st.cur >= FIRE) {
          // a booster in the launcher glows
          ctx.save();
          ctx.globalAlpha = 0.35 + 0.2 * Math.sin(now / 200);
          ctx.fillStyle = tint(st.cur);
          ctx.beginPath();
          ctx.arc(LAUNCH.x, LAUNCH.y, 1.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        drawB(LAUNCH.x, LAUNCH.y, st.cur, 0.75 + 0.25 * sw);
      }
      if (!st.over) drawB(NEXT.x, NEXT.y, st.next, 0.7);
      // swap arrows between the two
      ctx.strokeStyle = "rgba(238,242,255,0.75)";
      ctx.lineWidth = 0.14;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(LAUNCH.x + 1.95, LAUNCH.y + 0.4, 0.55, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(LAUNCH.x + 2.45, LAUNCH.y + 0.05);
      ctx.lineTo(LAUNCH.x + 2.5, LAUNCH.y + 0.45);
      ctx.lineTo(LAUNCH.x + 2.12, LAUNCH.y + 0.33);
      ctx.stroke();
      // pips: shots left before the ceiling drops (levels where it moves)
      if (st.level.drop !== Infinity && st.drops >= 0) {
        const total = Math.round(st.level.drop);
        const pw2 = 0.62;
        const x0 = LAUNCH.x - ((total - 1) * pw2) / 2;
        for (let i = 0; i < total; i++) {
          ctx.fillStyle = i < st.untilDrop ? (st.untilDrop <= 2 ? "#F29468" : "#ffd36e") : "rgba(238,242,255,0.22)";
          ctx.beginPath();
          ctx.arc(x0 + i * pw2, H - 0.42, 0.16, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  /* ---------- layout ---------- */
  const phone = size.w > 0 && size.w < 560;
  // the bar over the board and the booster tray under it
  const extra = 112;
  const avail = full ? size.avail - fullTop - extra - 18 : size.avail - (phone ? 490 : 250) - extra + (phone ? 60 : 0);
  const fieldW = Math.max(phone ? 240 : 340, Math.floor(Math.min(size.w - (phone ? 0 : 8), full ? 620 : 500, avail / ASPECT)));
  const k = fieldW / W;

  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "daily", label: c.daily, daily: true, done: dailyDone },
  ];

  const top = hud ? Math.max(1, hud.marks[1] * 1.12) : 1;
  const pct = hud ? Math.min(1, hud.score / top) : 0;
  const goalShort = hud
    ? hud.goal.kind === "lanterns"
      ? lv.goal.lanterns(hud.goal.need)
      : hud.goal.kind === "drop"
        ? lv.goal.drop(hud.goal.need)
        : hud.goal.kind === "score"
          ? lv.goal.score(hud.goal.need.toLocaleString(locale))
          : lv.goal.clear
    : "";

  return (
    <GameShell
      locale={locale}
      room={{ id: "bubbleshooter", title: gameName("bubbleshooter", locale), board: true }}
      scene="bubbleshooter"
      modes={modes}
      mode={mode}
      onMode={(m) => begin(m as Mode)}
      stats={
        <>
          <Stat label={c.score} hot={(hud?.score ?? 0) > 0}>
            <StarIcon />
            <b>{(hud?.score ?? 0).toLocaleString(locale)}</b>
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
          <button type="button" className={`${sh.btn} ${s.ctl}`} onClick={doSwap} disabled={!!end}>
            ⇄ {t.swap}
          </button>
          <button data-newgame type="button" className={`${sh.btn} ${s.ctl}`} onClick={() => begin(mode, hud?.level)}>
            {c.newGame}
          </button>
        </div>
      }
    >
      <div ref={wrap} className={s.wrap}>
        {size.w > 0 && hud && (
          <div className={s.board} style={{ width: fieldW }}>
            <div className={s.bar}>
              <button
                type="button"
                className={s.lvl}
                onClick={openMap}
                disabled={mode === "daily" || !!end}
                aria-label={mode === "daily" ? c.daily : `${lv.levelN(hud.level)}. ${lv.map}`}
              >
                <small>
                  {mode === "daily" ? c.daily : lv.level}
                  {mode !== "daily" && <span className={s.mapIcon} aria-hidden="true">▾</span>}
                </small>
                <b>
                  {mode === "daily" ? dailyNumber() : hud.level}
                  {hud.boss && <span className={s.boss}>{lv.boss}</span>}
                </b>
              </button>
              <div className={s.prog}>
                <div className={s.track} aria-hidden="true">
                  <span className={s.fill} style={{ width: `${pct * 100}%` }} />
                  {[hud.marks[0] / top, hud.marks[1] / top].map((m, i) => (
                    <span key={i} className={`${s.mark} ${hud.score >= hud.marks[i] ? s.markOn : ""}`} style={{ left: `${m * 100}%` }}>
                      ★
                    </span>
                  ))}
                </div>
                <div className={s.goal}>
                  {goalShort}
                  {hud.goal.kind !== "score" && (
                    <b>
                      {" "}
                      {hud.have}/{hud.need}
                    </b>
                  )}
                </div>
              </div>
              <div className={`${s.shots} ${hud.shotsLeft <= 3 ? s.shotsLow : ""}`} title={lv.shotsLeft}>
                <b>{hud.shotsLeft}</b>
                <small>{lv.shotsLeft}</small>
              </div>
            </div>
            <div ref={field} className={s.field} style={{ width: fieldW, height: Math.round(fieldW * ASPECT) }}>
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
                  if (e.pointerType === "mouse" && !ptr.current) g.current.showAim = false;
                }}
              />
              {hud.hidden0 >= 3 && (
                <div
                  className={s.gauge}
                  role="meter"
                  aria-label={lv.above}
                  aria-valuemin={0}
                  aria-valuemax={hud.hidden0}
                  aria-valuenow={hud.hidden0 - hud.above}
                  title={`${lv.above}: ${hud.above}`}
                  style={{ top: 1.2 * k, height: (POCKET_Y - 7) * k }}
                >
                  <span className={s.gaugeFill} style={{ height: `${(1 - hud.above / hud.hidden0) * 100}%` }} />
                  <b className={s.gaugeNum}>{hud.above > 0 ? `↑${hud.above}` : "★"}</b>
                </div>
              )}
              {touch && hud.level <= 3 && mode !== "daily" && !end && (
                <span className={s.slideHint} style={{ top: (POCKET_Y + 0.08) * k, height: 0.95 * k }}>
                  ⟷ {lv.slideAim}
                </span>
              )}
            </div>
            {map && (
              <div className={s.map} role="dialog" aria-label={lv.map}>
                <div className={s.mapHead}>
                  <b>{lv.map}</b>
                  <span>{mode === "easy" ? c.easy : mode === "medium" ? c.medium : c.hard}</span>
                  <button type="button" className={s.mapClose} onClick={() => setMap(null)} aria-label={lv.close}>
                    ✕
                  </button>
                </div>
                <div ref={mapList} className={s.mapGrid}>
                  {Array.from({ length: map.furthest + 6 }, (_, i) => i + 1).map((n) => {
                    const open = n <= map.furthest;
                    const st = map.stars[n] ?? 0;
                    return (
                      <button
                        key={n}
                        type="button"
                        className={`${s.node} ${n % 10 === 0 ? s.nodeBoss : ""} ${n === hud.level ? s.nodeNow : ""}`}
                        disabled={!open}
                        data-current={n === hud.level ? "" : undefined}
                        onClick={() => {
                          setMap(null);
                          begin(mode, n);
                        }}
                        aria-label={`${lv.levelN(n)}${st ? `, ${st}★` : ""}`}
                      >
                        <b>{open ? n : "🔒"}</b>
                        <span className={s.nodeStars} aria-hidden="true">
                          {[0, 1, 2].map((k) => (
                            <i key={k} className={k < st ? s.on : undefined}>
                              ★
                            </i>
                          ))}
                        </span>
                        {n % 10 === 0 && <span className={s.nodeTag}>{lv.boss}</span>}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
            <div className={s.tray}>
              {BOOSTERS.map((b, i) => {
                const on =
                  (b === "fire" && hud.cur === FIRE) ||
                  (b === "bomb" && hud.cur === BOMB_SHOT) ||
                  (b === "rainbow" && hud.cur === RAINBOW_SHOT) ||
                  (b === "aim" && hud.longAim > 0);
                return (
                  <button
                    key={b}
                    type="button"
                    className={`${s.boost} ${on ? s.boostOn : ""}`}
                    onClick={() => boost(b)}
                    disabled={!!end}
                    title={`${lv.boosters[b]}: ${lv.boosterHelp[b]} (${i + 1})`}
                    aria-label={`${lv.boosters[b]} (${boosts[b]})`}
                  >
                    <span className={s.boostIcon} aria-hidden="true">
                      {BOOST_ICON[b]}
                    </span>
                    <span className={`${s.count} ${boosts[b] ? "" : s.countZero}`}>{b === "aim" && hud.longAim > 0 ? hud.longAim : boosts[b]}</span>
                    <small>{lv.boosters[b]}</small>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
      <Particles ref={particles} />
    </GameShell>
  );
}
