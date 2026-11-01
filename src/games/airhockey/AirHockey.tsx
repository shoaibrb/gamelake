"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as RPointerEvent,
} from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, Stat, type EndCard } from "../shared/GameShell";
import { chrome, vsStrings } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, noise, sfx, tone, unlock } from "../shared/sfx";
import { LedNumber, useClassic } from "../shared/Classic";
import { finishVs, readTally, type VsMode } from "../shared/vs";
import { useTableSize } from "../cards/useTableSize";
import sh from "../shared/shell.module.css";
import { BOT, botTarget, newBot, type Bot } from "./ai";
import {
  aim,
  H,
  HAND_SPEED,
  HZ,
  KEY_SPEED,
  newGame,
  step,
  W,
  WIN_SCORE,
  type State,
} from "./engine";
import {
  ASPECT,
  drawFrame,
  goalFx,
  hitFx,
  M,
  stepFx,
  toWorld,
  type Fx,
} from "./draw";
import { airHockeyStrings } from "./strings";
import { coach, type Tip } from "./teach";
import s from "./airhockey.module.css";

type Status = "ready" | "playing" | "paused" | "over";

const STEP_MS = 1000 / HZ;
/** "Teach me" slows the table down so there's time to read Hop's tip. */
const TEACH_SPEED = 0.72;
/** A new coaching line waits at least this long, so each one can be read. */
const TIP_MS = 2400;
/** A finger sits on the lily pad a little behind it, so the pad stays visible above the fingertip. */
const TOUCH_LIFT = 26;

const levelOf = (m: VsMode) =>
  m === "easy" ? "easy" : m === "hard" ? "hard" : "medium";
const pick = <T,>(l: readonly T[]) => l[Math.floor(Math.random() * l.length)];

/** Keys → screen direction, per seat. In 2 players, the arrows belong to player 2. */
const KEYS: Record<string, { seat: 0 | 1 | "any"; dx: number; dy: number }> = {
  w: { seat: 0, dx: 0, dy: -1 },
  z: { seat: 0, dx: 0, dy: -1 },
  s: { seat: 0, dx: 0, dy: 1 },
  a: { seat: 0, dx: -1, dy: 0 },
  q: { seat: 0, dx: -1, dy: 0 },
  d: { seat: 0, dx: 1, dy: 0 },
  ArrowUp: { seat: "any", dx: 0, dy: -1 },
  ArrowDown: { seat: "any", dx: 0, dy: 1 },
  ArrowLeft: { seat: "any", dx: -1, dy: 0 },
  ArrowRight: { seat: "any", dx: 1, dy: 0 },
};

export function AirHockey({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const t = airHockeyStrings[locale];
  const [mode, setMode] = useState<VsMode>("easy");
  const [status, setStatus] = useState<Status>("ready");
  const [score, setScore] = useState<[number, number]>([0, 0]);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.quips.start[0]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [shake, setShake] = useState(false);
  const [teachOn, setTeachOn] = useState(false);
  const [lesson, setLesson] = useState<string | null>(null);
  const [touch, setTouch] = useState(false);
  const [banner, setBanner] = useState<{
    text: string;
    seat: 0 | 1;
    key: number;
  } | null>(null);
  const [classic, toggleClassic] = useClassic("airhockey");

  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const size = useTableSize(wrap, true);
  const phone = size.w > 0 && size.w < 560;
  const landscape = size.w >= 560;

  // the game lives in refs so the animation loop never waits on React
  const g = useRef({
    st: newGame("easy") as State,
    mode: "easy" as VsMode,
    status: "ready" as Status,
    bot: null as Bot | null,
    acc: 0,
    last: 0,
    /** Pointer id → seat it steers, and where it points (world units). */
    ptr: new Map<
      number,
      { seat: 0 | 1; x: number; y: number; touch: boolean }
    >(),
    /** The mouse hovering over the table steers seat 0 without a click. */
    hover: null as { x: number; y: number } | null,
    keys: new Set<string>(),
    fx: [] as Fx[],
    trail: [] as { x: number; y: number }[],
    squash: { puck: { t: 0, nx: 0, ny: 0 }, m: [0, 0] as [number, number] },
    classic: false,
    landscape: false,
    reduced: false,
    teach: false,
    coached: false,
    tip: null as Tip | null,
    tipKind: "",
    tipAt: 0,
    finished: false,
    lastScore: "0|0",
    lastQuip: 0,
  });

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  const begin = useCallback(
    (m: VsMode) => {
      const gg = g.current;
      gg.st = newGame(levelOf(m), 0);
      gg.mode = m;
      gg.status = "ready";
      gg.bot = m === "2p" ? null : newBot(1, BOT[levelOf(m)]);
      gg.acc = 0;
      gg.fx = [];
      gg.trail = [];
      gg.ptr.clear();
      gg.hover = null;
      gg.finished = false;
      gg.coached = false;
      gg.tip = null;
      gg.tipKind = "";
      gg.lastScore = "0|0";
      setMode(m);
      setStatus("ready");
      setScore([0, 0]);
      setEnd(null);
      setBanner(null);
      setLesson(gg.teach && m !== "2p" ? t.teach.hello : null);
      say("idle", m === "2p" ? t.firstTo(WIN_SCORE) : pick(t.quips.start));
    },
    [t, say],
  );
  const beginRef = useRef(begin);
  beginRef.current = begin;

  useEffect(() => {
    setProfile(loadProfile());
    setTouch(window.matchMedia("(pointer: coarse)").matches);
    g.current.reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    begin("easy");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    g.current.classic = classic;
  }, [classic]);
  useEffect(() => {
    g.current.landscape = landscape;
  }, [landscape]);

  /* ---------- flow ---------- */

  const start = useCallback(() => {
    unlock();
    const gg = g.current;
    if (gg.status !== "ready" && gg.status !== "paused") return;
    if (gg.teach && gg.mode !== "2p") gg.coached = true;
    gg.status = "playing";
    gg.last = performance.now();
    gg.acc = 0;
    setStatus("playing");
    sfx.flag();
  }, []);

  const pause = useCallback(() => {
    const gg = g.current;
    if (gg.status === "playing") {
      gg.status = "paused";
      gg.keys.clear();
      gg.ptr.clear();
      setStatus("paused");
    } else if (gg.status === "paused" || gg.status === "ready") start();
  }, [start]);

  const finish = useCallback(() => {
    const gg = g.current;
    const st = gg.st;
    if (gg.finished || st.winner === null) return;
    gg.finished = true;
    gg.status = "over";
    setStatus("over");
    gg.tip = null;
    const m = gg.mode;
    const twoP = m === "2p";
    const won = st.winner === 0;
    const result: "won" | "lost" = won ? "won" : "lost";
    let xp = 0;
    let hats: EndCard["hats"] = [];
    let leveled = false;
    let tl = readTally(`airhockey-${m}`);
    if (gg.coached) {
      // a coached match is practice: XP, but no win, no tally, no leaderboard
      const p = profile ?? loadProfile();
      const r = recordGame(p, {
        won: false,
        score: 0,
        difficulty: `airhockey-${m}`,
        practice: true,
      });
      setProfile({ ...p });
      xp = r.xpGained;
      hats = r.newHats;
      leveled = r.leveledUp;
    } else {
      const r = finishVs("airhockey", m, twoP ? "won" : result, profile);
      setProfile(r.profile);
      xp = r.xp;
      hats = r.hats;
      leveled = r.leveled;
      tl = r.tally;
    }
    if (won || twoP) {
      setTimeout(() => {
        sfx.win();
        haptic([20, 40, 20, 40, 60]);
        if (!gg.classic) particles.current?.fireworks();
      }, 300);
    } else {
      sfx.boom();
      haptic([60, 40, 120]);
    }
    if (twoP) say("happy", st.winner === 0 ? v.p1Wins : v.p2Wins);
    else if (gg.coached) {
      say(won ? "lost" : "win", t.teach.practice);
      setLesson(t.teach.practice);
    } else say(won ? "lost" : "win", won ? pick(v.hop.lost) : pick(v.hop.win));
    const title = twoP
      ? st.winner === 0
        ? v.p1Wins
        : v.p2Wins
      : won
        ? v.youWin
        : v.hopWins;
    setTimeout(
      () =>
        setEnd({
          result: twoP ? "won" : result,
          title,
          body: gg.coached
            ? t.teach.practice
            : twoP
              ? undefined
              : won
                ? v.winBody
                : v.loseBody,
          cells: [
            { label: t.score, value: `${st.score[0]}–${st.score[1]}` },
            ...(twoP || gg.coached
              ? []
              : [
                  { label: v.wins, value: String(tl.w) },
                  { label: v.losses, value: String(tl.l) },
                ]),
          ],
          xp,
          hats,
          leveled,
          primary: { label: c.playAgain, onClick: () => beginRef.current(m) },
        }),
      900,
    );
  }, [profile, say, t, v, c]);
  const finishRef = useRef(finish);
  finishRef.current = finish;

  /** Sounds, splashes and Hop for what happened in the last tick. */
  const react = (st: State) => {
    const gg = g.current;
    const look = gg.classic ? "classic" : "lake";
    const twoP = gg.mode === "2p";
    for (const ev of st.ev) {
      switch (ev.k) {
        case "hit": {
          const pw = ev.power;
          gg.fx.push(...hitFx(ev.x, ev.y, pw, look, gg.reduced));
          gg.squash.m[ev.seat] = 1;
          const d = Math.hypot(st.puck.x - ev.x, st.puck.y - ev.y) || 1;
          gg.squash.puck = {
            t: 1,
            nx: (st.puck.x - ev.x) / d,
            ny: (st.puck.y - ev.y) / d,
          };
          tone(180 + Math.min(pw, 1700) * 0.32, 0.07, {
            type: "triangle",
            vol: 0.05 + Math.min(pw, 1600) / 16000,
          });
          noise(0.05, {
            from: 3000,
            to: 600,
            vol: 0.05 + Math.min(pw, 1600) / 20000,
          });
          if (ev.seat === 0 || twoP) haptic(pw > 900 ? 14 : 6);
          if (
            pw > st.cap * 0.98 &&
            ev.seat === 0 &&
            !twoP &&
            !gg.teach &&
            performance.now() - gg.lastQuip > 9000 &&
            Math.random() < 0.5
          ) {
            gg.lastQuip = performance.now();
            say("nervous", pick(t.quips.bigShot));
          }
          if (
            ev.seat === 1 &&
            !twoP &&
            st.last === 1 &&
            st.puck.vy > 0 &&
            !gg.teach &&
            Math.random() < 0.08
          ) {
            say("happy", pick(t.quips.save));
          }
          break;
        }
        case "wall":
          tone(120 + Math.min(ev.power, 1600) * 0.12, 0.05, {
            type: "square",
            vol: 0.025,
          });
          gg.squash.puck = {
            t: 0.7,
            nx: ev.x === 0 || ev.x === W ? 1 : 0,
            ny: ev.y === 0 || ev.y === H ? 1 : 0,
          };
          if (!gg.reduced && ev.power > 500)
            gg.fx.push(...hitFx(ev.x, ev.y, ev.power * 0.4, look, true));
          break;
        case "post":
          tone(1400, 0.06, { type: "sine", vol: 0.05 });
          break;
        case "goal": {
          const scorer = ev.seat;
          gg.fx.push(...goalFx(ev.x, scorer === 0, look, gg.reduced));
          setBanner({ text: t.goal, seat: scorer, key: performance.now() });
          if (!gg.reduced) {
            setShake(true);
            setTimeout(() => setShake(false), 420);
          }
          haptic(scorer === 0 || twoP ? [30, 30, 60] : [80]);
          if (scorer === 0 || twoP) {
            [523, 659, 784, 1047].forEach((f, k) =>
              tone(f, 0.14, { type: "triangle", vol: 0.07, delay: k * 0.07 }),
            );
          } else {
            tone(330, 0.22, { type: "sine", vol: 0.08, slide: 0.5 });
            tone(220, 0.3, {
              type: "sine",
              vol: 0.07,
              slide: 0.6,
              delay: 0.12,
            });
          }
          setScore([st.score[0], st.score[1]]);
          if (st.winner !== null) break;
          const [a, b] = st.score;
          if (twoP)
            say(
              "happy",
              pick(scorer === 0 ? t.quips.p1Scores : t.quips.p2Scores),
            );
          else if (gg.teach) {
            /* the lesson line keeps Hop's bubble */
          } else if (a === WIN_SCORE - 1 && scorer === 0)
            say("nervous", t.quips.matchPoint);
          else if (b === WIN_SCORE - 1 && scorer === 1)
            say("happy", t.quips.hopMatchPoint);
          else if (scorer === 0) say("lost", pick(t.quips.youScore));
          else say("win", pick(t.quips.hopScores));
          // the canvas splash also ripples the lake around the table
          if (!gg.classic && !gg.reduced && stage.current && canvas.current) {
            const r = canvas.current.getBoundingClientRect();
            const sr = stage.current.getBoundingClientRect();
            const top = scorer === 0;
            const x = gg.landscape
              ? r.left - sr.left + (top ? r.width : 0)
              : r.left - sr.left + r.width / 2;
            const y = gg.landscape
              ? r.top - sr.top + r.height / 2
              : r.top - sr.top + (top ? 0 : r.height);
            particles.current?.ripple(x, y, 90, top ? "#C8F53B" : "#FF8A57");
          }
          break;
        }
        case "serve":
          tone(660, 0.08, { type: "sine", vol: 0.04 });
          break;
        case "over":
          setScore([st.score[0], st.score[1]]);
          finishRef.current();
          break;
      }
    }
  };
  const reactRef = useRef(react);
  reactRef.current = react;

  /** Hop's tip for the table as it is now; a new kind of tip is said out loud (not too often). */
  const refreshTip = () => {
    const gg = g.current;
    if (!gg.teach || gg.mode === "2p" || gg.status === "over") {
      gg.tip = null;
      return;
    }
    gg.tip = coach(gg.st);
    if (!gg.tip) return;
    const now = performance.now();
    const urgent = gg.tip.kind === "block";
    if (gg.tip.kind !== gg.tipKind && (urgent || now - gg.tipAt > TIP_MS)) {
      gg.tipKind = gg.tip.kind;
      gg.tipAt = now;
      const text = t.teach[gg.tip.kind];
      setLesson(text);
      say(urgent ? "nervous" : "think", text);
    }
  };
  const tipRef = useRef(refreshTip);
  tipRef.current = refreshTip;

  const toggleTeach = () => {
    unlock();
    const gg = g.current;
    const on = !gg.teach;
    gg.teach = on;
    setTeachOn(on);
    if (on) {
      if (gg.status !== "ready") gg.coached = true;
      gg.tipKind = "";
      gg.tipAt = 0;
      setLesson(t.teach.hello);
      say("think", t.teach.hello);
    } else {
      gg.tip = null;
      setLesson(null);
    }
    haptic(4);
  };

  /** Set each mallet's wish for this tick: fingers, mouse, keys, or Hop. */
  const steer = (st: State) => {
    const gg = g.current;
    const twoP = gg.mode === "2p";
    const used: [boolean, boolean] = [false, false];
    for (const p of gg.ptr.values()) {
      if (used[p.seat]) continue;
      used[p.seat] = true;
      st.m[p.seat].speed = HAND_SPEED;
      aim(st, p.seat, p.x, p.y);
    }
    // keys: screen directions turned into table directions
    for (const seat of [0, 1] as const) {
      if (used[seat] || (seat === 1 && !twoP)) continue;
      let dx = 0;
      let dy = 0;
      for (const k of gg.keys) {
        const d = KEYS[k];
        if (!d) continue;
        const owner = d.seat === "any" ? (twoP ? 1 : 0) : d.seat;
        if (owner !== seat) continue;
        dx += d.dx;
        dy += d.dy;
      }
      if (dx || dy) {
        // landscape: screen right is towards Hop (world up), screen down is world right
        const wx = gg.landscape ? dy : dx;
        const wy = gg.landscape ? -dx : dy;
        const l = Math.hypot(wx, wy) || 1;
        st.m[seat].speed = KEY_SPEED;
        aim(
          st,
          seat,
          st.m[seat].x + (wx / l) * 90,
          st.m[seat].y + (wy / l) * 90,
        );
        used[seat] = true;
      } else if (seat === 0 && gg.hover && !used[0]) {
        st.m[0].speed = HAND_SPEED;
        aim(st, 0, gg.hover.x, gg.hover.y);
        used[0] = true;
      }
    }
    // a seat nobody is steering stops where it is
    for (const seat of [0, 1] as const) {
      if (!used[seat] && !(seat === 1 && gg.bot))
        aim(st, seat, st.m[seat].x, st.m[seat].y);
    }
    if (gg.bot) {
      const b = botTarget(gg.bot, st);
      aim(st, 1, b.x, b.y);
    }
  };
  const steerRef = useRef(steer);
  steerRef.current = steer;

  /* ---------- the loop ---------- */
  useEffect(() => {
    let raf = 0;
    let lastFrame = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const cv = canvas.current;
      const gg = g.current;
      const st = gg.st;
      if (!cv) return;
      const cw = cv.clientWidth;
      const ch = cv.clientHeight;
      if (!cw || !ch) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      if (
        cv.width !== Math.round(cw * dpr) ||
        cv.height !== Math.round(ch * dpr)
      ) {
        cv.width = Math.round(cw * dpr);
        cv.height = Math.round(ch * dpr);
      }
      const fdt = Math.min(100, now - lastFrame);
      lastFrame = now;

      if (gg.status === "playing") {
        gg.acc +=
          Math.min(100, now - gg.last) *
          (gg.teach && gg.mode !== "2p" ? TEACH_SPEED : 1);
        gg.last = now;
        let n = 0;
        while (gg.acc >= STEP_MS && n < 12) {
          gg.acc -= STEP_MS;
          n++;
          steerRef.current(st);
          step(st);
          if (st.ev.length) reactRef.current(st);
          if (gg.teach && st.tick % 6 === 0) tipRef.current();
          if (st.winner !== null) break;
        }
        if (n >= 12) gg.acc = 0;
        const sp = Math.hypot(st.puck.vx, st.puck.vy);
        if (sp > 450) {
          gg.trail.push({ x: st.puck.x, y: st.puck.y });
          if (gg.trail.length > 7) gg.trail.shift();
        } else gg.trail.shift();
      } else gg.last = now;

      const k60 = fdt / (1000 / 60);
      gg.fx = stepFx(gg.fx, k60);
      gg.squash.puck.t = Math.max(0, gg.squash.puck.t - 0.12 * k60);
      gg.squash.m = [
        Math.max(0, gg.squash.m[0] - 0.1 * k60),
        Math.max(0, gg.squash.m[1] - 0.1 * k60),
      ];
      const ctx = cv.getContext("2d");
      if (!ctx) return;
      const k =
        (gg.landscape ? cv.width / (H + 2 * M) : cv.width / (W + 2 * M)) || 1;
      drawFrame(ctx, {
        st,
        look: gg.classic ? "classic" : "lake",
        landscape: gg.landscape,
        k,
        now,
        fx: gg.fx,
        trail: gg.trail,
        squash: gg.squash,
        tip: gg.teach && gg.status !== "over" ? gg.tip : null,
        twoP: gg.mode === "2p",
        reduced: gg.reduced,
      });
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  // keyboard
  useEffect(() => {
    const typing = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      return (
        !!el &&
        (el.tagName === "INPUT" ||
          el.tagName === "TEXTAREA" ||
          el.isContentEditable)
      );
    };
    const keyOf = (e: KeyboardEvent) =>
      e.key.length === 1 ? e.key.toLowerCase() : e.key;
    const down = (e: KeyboardEvent) => {
      if (typing(e)) return;
      const gg = g.current;
      if (e.key === "p" || e.key === "P" || e.key === "Escape") {
        if (gg.status === "playing" || gg.status === "paused") {
          e.preventDefault();
          pause();
        }
        return;
      }
      const k = keyOf(e);
      if (!KEYS[k] && e.key !== " ") return;
      if (gg.status === "over" || document.querySelector("[role=dialog]"))
        return;
      e.preventDefault();
      if (KEYS[k]) gg.keys.add(k);
      if (gg.status === "ready" || gg.status === "paused") start();
    };
    const up = (e: KeyboardEvent) => g.current.keys.delete(keyOf(e));
    const blur = () => {
      g.current.keys.clear();
      g.current.ptr.clear();
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", blur);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", blur);
    };
  }, [pause, start]);

  // pause when the tab is hidden
  useEffect(() => {
    const onVis = () => {
      if (document.hidden && g.current.status === "playing") pause();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, [pause]);

  // test hook: only when a test sets window.__GL_TEST__ before the page loads
  useEffect(() => {
    const w = window as unknown as {
      __GL_TEST__?: boolean;
      __ah?: () => unknown;
      __ahSet?: (f: (st: State) => void) => void;
    };
    if (!w.__GL_TEST__) return;
    w.__ah = () => {
      const gg = g.current;
      return {
        status: gg.status,
        mode: gg.mode,
        score: gg.st.score,
        puck: gg.st.puck,
        m: gg.st.m,
        winner: gg.st.winner,
        tip: gg.tip,
        coached: gg.coached,
        landscape: gg.landscape,
        rest: gg.st.rest,
      };
    };
    w.__ahSet = (f) => f(g.current.st);
  }, []);

  /* ---------- pointer ---------- */
  const worldOf = (e: RPointerEvent) => {
    const r = canvas.current!.getBoundingClientRect();
    const k = g.current.landscape
      ? r.width / (H + 2 * M)
      : r.width / (W + 2 * M);
    return toWorld(
      e.clientX - r.left,
      e.clientY - r.top,
      k,
      g.current.landscape,
    );
  };
  const seatAt = (pt: { x: number; y: number }): 0 | 1 =>
    g.current.mode === "2p" && pt.y < H / 2 ? 1 : 0;
  const lifted = (
    pt: { x: number; y: number },
    seat: 0 | 1,
    isTouch: boolean,
  ) =>
    isTouch
      ? { x: pt.x, y: pt.y + (seat === 0 ? -TOUCH_LIFT : TOUCH_LIFT) }
      : pt;

  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    const gg = g.current;
    if (gg.status === "over") return;
    if (gg.status === "ready" || gg.status === "paused") start();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    const pt = worldOf(e);
    const seat = seatAt(pt);
    const isTouch = e.pointerType !== "mouse";
    gg.ptr.set(e.pointerId, {
      seat,
      touch: isTouch,
      ...lifted(pt, seat, isTouch),
    });
  };
  const onMove = (e: RPointerEvent) => {
    const gg = g.current;
    const p = gg.ptr.get(e.pointerId);
    const pt = worldOf(e);
    if (p) Object.assign(p, lifted(pt, p.seat, p.touch));
    else if (e.pointerType === "mouse") gg.hover = pt;
  };
  const onUp = (e: RPointerEvent) => {
    const gg = g.current;
    const p = gg.ptr.get(e.pointerId);
    gg.ptr.delete(e.pointerId);
    // the mouse keeps steering after a click
    if (p && e.pointerType === "mouse") gg.hover = { x: p.x, y: p.y };
  };
  const onLeave = (e: RPointerEvent) => {
    if (e.pointerType === "mouse") g.current.hover = null;
  };

  /* ---------- layout ---------- */
  // phones: a portrait table filling what's left above the tab bar; wider screens: the table turned
  // on its side (you on the left, Hop on the right)
  const avail = size.avail;
  let fieldW: number;
  let fieldH: number;
  if (!landscape) {
    fieldW = Math.max(
      240,
      Math.floor(Math.min(size.w || 320, 460, (avail - 440) / ASPECT)),
    );
    fieldH = Math.round(fieldW * ASPECT);
  } else {
    fieldH = Math.max(
      260,
      Math.floor(Math.min((size.w - 8) / ASPECT, 520, avail - 440)),
    );
    fieldW = Math.round(fieldH * ASPECT);
  }

  const twoP = mode === "2p";
  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "2p", label: v.twoPlayer },
  ];
  const showStart = (status === "ready" || status === "paused") && !end;
  const names: [string, string] = twoP ? [t.p1, t.p2] : [t.you, t.hop];

  return (
    <GameShell
      locale={locale}
      scene="snake-water"
      modes={modes}
      mode={mode}
      onMode={(m) => begin(m as VsMode)}
      stats={
        <>
          <Stat label={t.score}>
            <span className={s.score}>
              <i className={s.dotYou} aria-hidden="true" />
              <span className={s.who}>{names[0]}</span>
              <b>{score[0]}</b>
              <span aria-hidden="true">–</span>
              <b>{score[1]}</b>
              <span className={s.who}>{names[1]}</span>
              <i className={s.dotHop} aria-hidden="true" />
            </span>
          </Stat>
          {!twoP && (
            <button
              type="button"
              className={`${sh.btn} ${s.teachBtn} ${teachOn ? s.teachOn : ""}`}
              aria-pressed={teachOn}
              aria-label={c.teachBtn}
              title={c.teachBtn}
              onClick={toggleTeach}
            >
              <span aria-hidden="true">🐸</span>
              <span className={s.teachLabel} aria-hidden="true">
                {c.teachBtn}
              </span>
            </button>
          )}
        </>
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      shake={shake}
      end={end}
      help={
        twoP ? (touch ? t.help2pTouch : t.help2p) : touch ? t.helpTouch : t.help
      }
      lesson={teachOn && !twoP ? lesson : null}
      classic={{ on: classic, onToggle: toggleClassic, bg: "#2a2d33" }}
      below={
        <div className={s.bar}>
          {!touch && <span className={s.keys}>{twoP ? t.keys2p : t.keys}</span>}
          <span className={s.firstTo}>{t.firstTo(WIN_SCORE)}</span>
          <button
            type="button"
            className={s.pause}
            onClick={pause}
            aria-label={status === "playing" ? t.pause : t.resume}
            disabled={status === "over"}
          >
            {status === "playing" ? "❚❚" : "▶"}
          </button>
        </div>
      }
    >
      <div ref={wrap} className={s.wrap}>
        {classic && (
          <div className={s.board} style={{ width: fieldW }} aria-hidden="true">
            <span className={s.boardSide}>
              <i className={s.boardRed} />
              <LedNumber value={score[0]} className={s.led} />
            </span>
            <span className={s.boardMid}>{t.firstTo(WIN_SCORE)}</span>
            <span className={s.boardSide}>
              <LedNumber value={score[1]} className={s.led} />
              <i className={s.boardBlue} />
            </span>
          </div>
        )}
        <div
          className={`${s.field} ${classic ? s.classic : ""}`}
          style={{ width: fieldW, height: fieldH }}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onPointerLeave={onLeave}
          onContextMenu={(e) => e.preventDefault()}
        >
          <canvas ref={canvas} className={s.canvas} aria-label="Air Hockey" />
          {twoP && touch && !landscape && status !== "over" && (
            <>
              <span className={`${s.sideTag} ${s.sideTop}`}>{t.p2}</span>
              <span className={`${s.sideTag} ${s.sideBottom}`}>{t.p1}</span>
            </>
          )}
          {banner && (
            <span
              key={banner.key}
              className={`${s.banner} ${banner.seat === 0 ? s.bannerYou : s.bannerHop}`}
              onAnimationEnd={() => setBanner(null)}
            >
              {banner.text}
            </span>
          )}
          {showStart && (
            <button
              type="button"
              className={s.startHint}
              onPointerDown={(e) => e.stopPropagation()}
              onClick={start}
            >
              {status === "paused"
                ? t.paused
                : twoP
                  ? t.start2p
                  : touch
                    ? t.startTouch
                    : t.start}
            </button>
          )}
        </div>
        {phone && (
          <span className="sr-only">{`${names[0]} ${score[0]} – ${score[1]} ${names[1]}`}</span>
        )}
      </div>
      <Particles ref={particles} />
    </GameShell>
  );
}
