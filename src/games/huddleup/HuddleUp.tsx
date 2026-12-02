"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard } from "../shared/GameShell";
import { CozyBar, CozyStart, CozyStat, cozyEnd, cz, Icon, ICONS, useCozy, useMenuPeek, CozyPeek, type PeekProps } from "../shared/cozy/Cozy";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, unlock } from "../shared/sfx";
import { addFontCss } from "../shared/fontLink";
import { peekPlayLink } from "../shared/playLink";
import { useEmbed } from "../shared/EmbedContext";
import { lockLandscape, TurnSideways } from "../shared/TurnSideways";
import { OnlineBar, OnlineOverlay, useOnlineClose } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { newGame, NO_INPUT, parse, settleCrate, starsOf, step, STEP, type Game, type Input, type Level } from "./engine";
import { bitsToInput, inputToBits, LIVE_HZ, type HuSnap, type Pose } from "./live";
import { drawLive, drawSky, drawStatic, drawThumb, friend, FRIENDS, makeView, type View } from "./draw";
import { huSfx } from "./audio";
import { LEVELS as RAW } from "./levels";
import { huStrings } from "./strings";
import s from "./huddleup.module.css";

/**
 * Huddle Up: a co-op party platformer for 2–8 (Ahrefs 21 Nov 2026: US "online party games" 1.9K KD 58, DE "partyspiele"
 * 2.9K KD 0, PL "gry imprezowe" 1.6K KD 1, IT "giochi di gruppo" 1.8K KD 0, SE "sällskapsspel" 6.7K KD 2, JP "パーティーゲーム"
 * 4.1K KD 0). Everyone has to get through the door: heavy crates need several friends pushing, high ledges need a friend's
 * head, plates hold gates open. Up to four friends on one keyboard (two on one phone, held sideways), or 2–8 online, one
 * friend each (live.ts + the tables plugin). Own frame (Cozy kit) in the "Clay Sunset" look Shoaib picked.
 */
type Mode = "local" | "online";
type Phase = "menu" | "levels" | "play";
type Net = { me: number; gen: number; reps: (Pose | null)[]; repAt: number; seen: number[]; myFalls: number; sentAt: number; crates: [number, number][]; holder: number; open: boolean };

const SAVE = "gl-huddleup";
const PICK = "gl-huddleup-pick";
const FONTS = "/fonts/huddleup.css";
const LEVELS: Level[] = RAW.map((l) => parse(l));
/** Keys per friend on one keyboard: left, right, jump. */
const KEYS: [string, string, string][] = [
  ["KeyA", "KeyD", "KeyW"],
  ["ArrowLeft", "ArrowRight", "ArrowUp"],
  ["KeyJ", "KeyL", "KeyI"],
  ["KeyF", "KeyH", "KeyT"],
];
const GAME_KEYS = new Set([...KEYS.flat(), "Space", "KeyR"]);

function loadSave(): Record<string, number> {
  try {
    return JSON.parse(localStorage.getItem(SAVE) || "{}").stars ?? {};
  } catch {
    return {};
  }
}
function writeSave(stars: Record<string, number>) {
  try {
    localStorage.setItem(SAVE, JSON.stringify({ stars }));
  } catch {
    /* storage unavailable */
  }
}
function loadPick(): number {
  try {
    const n = Number(localStorage.getItem(PICK));
    return n >= 2 && n <= 4 ? n : 2;
  } catch {
    return 2;
  }
}

const fmt = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;

type PadKey = "left" | "right" | "jump";

function Arrow({ dir }: { dir: "l" | "r" | "u" }) {
  const d = dir === "l" ? "M15 5 8 12l7 7" : dir === "r" ? "m9 5 7 7-7 7" : "M5 15l7-7 7 7";
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

function Thumb({ lv }: { lv: Level }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    c.width = 300;
    c.height = 150;
    const g = c.getContext("2d");
    if (g) drawThumb(g, lv, 300, 150);
  }, [lv]);
  return <canvas ref={ref} className={s.thumb} aria-hidden="true" />;
}

/** A huddle of friends on the start card, drawn by the game's own art (they bob and blink). */
function Hero({ n }: { n: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    c.width = 260 * dpr;
    c.height = 110 * dpr;
    const g = c.getContext("2d");
    if (!g) return;
    let raf = 0;
    const draw = (now: number) => {
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, 260, 110);
      g.fillStyle = "#c96a48";
      g.beginPath();
      g.roundRect(10, 92, 240, 18, 9);
      g.fill();
      g.fillStyle = "#8ac85a";
      g.beginPath();
      g.roundRect(10, 88, 240, 9, 5);
      g.fill();
      const shown = Math.max(4, n);
      for (let k = 0; k < shown; k++) {
        const x = 130 + (k - (shown - 1) / 2) * 30;
        const hop = Math.max(0, Math.sin(now / 260 + k * 1.3)) * 6;
        friend(g, x, 90 - hop, 36, FRIENDS[k % FRIENDS.length], { face: k < shown / 2 ? 1 : -1, blink: Math.floor(now / 140 + k * 5) % 23 === 0 });
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [n]);
  return <canvas ref={ref} className={s.hero} aria-hidden="true" />;
}

export function HuddleUp({ locale }: { locale: Locale }) {
  const x = huStrings(locale);
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const ctl = useCozy();
  const [mode, setMode] = useState<Mode>("local");
  const [phase, setPhase] = useState<Phase>("menu");
  const [count, setCount] = useState(2);
  const net = useRef<Net>({ me: 0, gen: 0, reps: [], repAt: 0, seen: [], myFalls: 0, sentAt: 0, crates: [], holder: -1, open: false });
  const [idx, setIdx] = useState(0);
  const [best, setBest] = useState<Record<string, number>>({});
  const [hud, setHud] = useState({ home: 0, all: 2, time: 0 });
  const [end, setEnd] = useState<EndCard | null>(null);
  const [coarse, setCoarse] = useState(false);
  const [land, setLand] = useState(false);
  const [mood, setMood] = useState<Mood>("happy");
  const [quip, setQuip] = useState(x.hopsStart);
  const [lesson, setLesson] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const particles = useRef<ParticlesHandle>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const game = useRef<Game | null>(null);
  const keys = useRef(new Set<string>());
  const pads = useRef<Input[]>([0, 1].map(() => ({ ...NO_INPUT })));
  const modeRef = useRef<Mode>("local");
  const uprightRef = useRef(false);
  const view = useRef<View | null>(null);
  const ouch = useRef<number[]>([]);
  const names = useRef<(string | null)[]>([]);
  const skyCache = useRef<{ c: HTMLCanvasElement; w: number; h: number } | null>(null);
  const staticCache = useRef<{ c: HTMLCanvasElement; id: string; t: number } | null>(null);
  const finishRef = useRef<(g: Game) => void>(() => undefined);

  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);

  useEffect(() => {
    addFontCss(FONTS);
    setProfile(loadProfile());
    setBest(loadSave());
    setCount(loadPick());
    const mq = window.matchMedia("(pointer: coarse)");
    const mo = window.matchMedia("(orientation: landscape)");
    const on = () => {
      setCoarse(mq.matches);
      setLand(mo.matches);
    };
    on();
    mq.addEventListener("change", on);
    mo.addEventListener("change", on);
    return () => {
      mq.removeEventListener("change", on);
      mo.removeEventListener("change", on);
    };
  }, []);
  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  const totalStars = useMemo(() => Object.values(best).reduce((a, b) => a + b, 0), [best]);
  const unlocked = (i: number) => i === 0 || best[LEVELS[i - 1].id] !== undefined;
  const online = mode === "online";
  uprightRef.current = coarse && !land;
  // phones fit two friends (a pad each, held sideways); keyboards up to four
  const localN = coarse ? 2 : count;

  const start = useCallback(
    (i: number, n: number, onlineSeat?: number) => {
      unlock();
      setIdx(i);
      game.current = newGame(LEVELS[i], n);
      if (onlineSeat !== undefined) game.current.only = onlineSeat;
      view.current = null;
      ouch.current = [];
      setEnd(null);
      setHud({ home: 0, all: n, time: 0 });
      setPhase("play");
      setLesson(null);
      say("happy", i === 0 ? x.hopsStart : x.names[i]);
      pads.current = [0, 1].map(() => ({ ...NO_INPUT }));
      keys.current.clear();
      if (onlineSeat === undefined) names.current = Array.from({ length: n }, (_, k) => x.pN(k + 1));
    },
    [say, x],
  );

  const restart = useCallback(() => {
    if (!game.current || game.current.done) return;
    const g = game.current;
    // online: the level starts again for everyone (a way out when the crates are stuck)
    if (modeRef.current === "online") {
      sendRef.current({ t: "live", d: { k: "go", lv: LEVELS.indexOf(g.lv), gen: net.current.gen } });
      return;
    }
    const falls = g.falls + 1;
    game.current = newGame(g.lv, g.n);
    game.current.falls = falls;
    setHud({ home: 0, all: g.n, time: 0 });
  }, []);

  /* ---------------- online: one friend each ---------------- */
  const onSnap = useRef<(d: HuSnap) => void>(() => undefined);
  const table = useTable({ game: "huddleup", locale, onLive: (d) => onSnap.current(d as HuSnap) });
  const sendRef = useRef(table.send);
  sendRef.current = table.send;
  const round = useOnlineRound({
    table,
    locale,
    game: "huddleup",
    active: online,
    profile,
    setProfile: (p) => setProfile(p),
    setEnd: () => undefined,
    say,
    fireworks: () => particles.current?.fireworks(),
    narrate: false,
    together: true,
  });
  const me = round.view?.you ?? 0;
  const seats = table.view?.seats;
  useEffect(() => {
    if (!online || !seats) return;
    names.current = seats.map((p) => (p ? p.name.slice(0, 12) : null));
  }, [online, seats]);
  const goLevel = useCallback((i: number) => {
    unlock();
    setEnd(null);
    sendRef.current({ t: "live", d: { k: "go", lv: i, gen: net.current.gen } });
  }, []);

  finishRef.current = (g: Game) => {
    g.done = true;
    const st = starsOf(g);
    const id = g.lv.id;
    const prev = best[id];
    const next = { ...best, [id]: Math.max(prev ?? 0, st) };
    setBest(next);
    writeSave(next);
    const p = profile ?? loadProfile();
    const r = recordGame(p, {
      won: true,
      score: 100 + st * 50 + Math.max(0, Math.round(g.lv.par * 2 - g.t)),
      difficulty: "huddleup-stars",
      board: Object.values(next).reduce((a, n) => a + n, 0),
      daily: null,
      practice: false,
    });
    setProfile(loadProfile());
    huSfx.win();
    haptic(30);
    if (st === 3) particles.current?.fireworks();
    const all = LEVELS.every((l) => next[l.id] !== undefined);
    const i = LEVELS.indexOf(g.lv);
    say("win", all && i === LEVELS.length - 1 ? x.hopsAll : x.hopsWin);
    const nextOpen = i + 1 < LEVELS.length;
    const isOnline = modeRef.current === "online";
    const n = g.n;
    setTimeout(
      () =>
        setEnd({
          result: "won",
          title: x.doneTitle,
          body: x.doneBody(st, n),
          stars: st,
          cells: [
            { label: x.time, value: fmt(g.t) },
            { label: x.friends, value: String(isOnline ? g.crew : n) },
            { label: x.falls, value: String(g.falls) },
          ],
          xp: r?.xpGained ?? 0,
          hats: r?.newHats ?? [],
          leveled: r?.leveledUp ?? false,
          newBest: prev !== undefined && st > prev,
          primary: nextOpen
            ? { label: x.next, onClick: () => (isOnline ? goLevel(i + 1) : start(i + 1, n)) }
            : { label: x.levels, onClick: () => (isOnline ? goLevel(0) : (setEnd(null), setPhase("levels"))) },
          secondary: { label: x.again, onClick: () => (isOnline ? goLevel(i) : start(i, n)) },
        }),
      650,
    );
  };

  onSnap.current = (d) => {
    if (!d || d.k !== "s" || modeRef.current !== "online") return;
    const n = net.current;
    const seat = table.view?.you ?? 0;
    if (d.gen !== n.gen || !game.current || game.current.only !== seat || game.current.n !== d.n) {
      // a new level at this table (the first one, or one someone opened)
      net.current = { me: seat, gen: d.gen, reps: Array(d.n).fill(null), repAt: 0, seen: Array(d.n).fill(0), myFalls: 0, sentAt: 0, crates: d.c, holder: d.holder, open: d.open };
      start(d.lv, d.n, seat);
      return;
    }
    const g = game.current;
    n.reps = d.p;
    n.repAt = performance.now();
    n.crates = d.c;
    g.crew = d.crew;
    if (d.holder !== g.holder) {
      if (d.holder >= 0) {
        huSfx.key();
        setQuip(d.holder === n.me ? x.hopsYouKey : x.hopsKey);
      }
      g.holder = d.holder;
    }
    if (d.open && !g.open) {
      g.open = true;
      huSfx.open();
      say("win", x.hopsOpen);
    }
    d.o.forEach((f, k) => {
      if (k !== n.me && f > (n.seen[k] ?? 0)) {
        n.seen[k] = f;
        ouch.current[k] = performance.now() + 700;
        g.falls++;
        huSfx.ouch();
      }
    });
    g.p.forEach((b, k) => {
      if (k === n.me) return;
      const inNow = !!(d.ins & (1 << k)) || !!(d.gone & (1 << k));
      if (inNow && !b.in) {
        b.in = true;
        if (d.ins & (1 << k)) huSfx.in(k);
      }
    });
    if (d.done && !g.done) {
      g.t = d.t;
      finishRef.current(g);
    }
  };
  // a friend's invite link (?table=CODE) or a Together link (?play=…) opens online straight away
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      setPhase("play");
      void table.join(code.toUpperCase());
    } else if (table.available && !embedded && peekPlayLink()) {
      setMode("online");
      setPhase("play");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table.available]);

  /** Phones play in full screen (asked from the tap itself), so the pads and the whole level fit. */
  const wantFull = () => {
    if (!coarse) return;
    if (!ctl.full) ctl.toggleFull();
    lockLandscape();
  };
  const playLevel = (i: number) => {
    wantFull();
    start(i, localN);
  };
  const toMenu = () => {
    if (online) {
      table.leave();
      setMode("local");
    }
    game.current = null;
    setEnd(null);
    setPhase("menu");
  };
  // the online card's × goes back to the start card
  useOnlineClose(toMenu);

  const playOnline = () => {
    wantFull();
    unlock();
    table.setProblem(null);
    game.current = null;
    net.current.gen = 0;
    setEnd(null);
    setMode("online");
    setPhase("play");
  };

  // keyboard
  useEffect(() => {
    if (phase !== "play") return;
    const down = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
      if (!GAME_KEYS.has(e.code)) return;
      e.preventDefault();
      if (e.code === "KeyR" && !e.repeat) {
        restart();
        return;
      }
      keys.current.add(e.code);
    };
    const up = (e: KeyboardEvent) => keys.current.delete(e.code);
    const blur = () => keys.current.clear();
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", blur);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", blur);
    };
  }, [phase, restart]);

  // the loop: fixed 60 Hz steps, drawn every frame
  useEffect(() => {
    if (phase !== "play") return;
    const cv = canvasRef.current;
    const stage = stageRef.current;
    if (!cv || !stage) return;
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    let hudAt = 0;
    let dpr = 1;
    const size = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      const r = stage.getBoundingClientRect();
      cv.width = Math.max(1, Math.round(r.width * dpr));
      cv.height = Math.max(1, Math.round(r.height * dpr));
      cv.style.width = `${r.width}px`;
      cv.style.height = `${r.height}px`;
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(stage);
    const k = keys.current;
    const fromKeys = (i: number): Input => {
      const [l, r, j] = KEYS[i];
      return { left: k.has(l), right: k.has(r), jump: k.has(j) };
    };
    const read = (g: Game): Input[] => {
      if (modeRef.current === "online") {
        const n = net.current;
        const a = fromKeys(0);
        const b = fromKeys(1);
        const pa = pads.current[0];
        const mine: Input = { left: a.left || b.left || pa.left, right: a.right || b.right || pa.right, jump: a.jump || b.jump || k.has("Space") || pa.jump };
        return g.p.map((_, i) => (i === n.me ? mine : n.reps[i] ? bitsToInput(n.reps[i]!.i) : NO_INPUT));
      }
      return g.p.map((_, i) => {
        const kk = fromKeys(i);
        const pd = pads.current[i] ?? NO_INPUT;
        return { left: kk.left || pd.left, right: kk.right || pd.right, jump: kk.jump || pd.jump || (i === 1 && g.n === 2 && k.has("Space")) };
      });
    };
    let wasMoving = false;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const g = game.current;
      if (!g) return;
      acc = Math.min(0.25, acc + (now - last) / 1000);
      last = now;
      const isOnline = modeRef.current === "online";
      // a phone held upright: same-device play waits behind the turn card
      if (uprightRef.current && !isOnline) acc = 0;
      const n = net.current;
      if (!g.done) {
        while (acc >= STEP) {
          acc -= STEP;
          step(g, read(g));
          for (const ev of g.events) {
            const who = Number(ev.replace(/\D+/g, ""));
            const mineOrLocal = !isOnline || who === n.me;
            if (ev.startsWith("jump")) {
              if (mineOrLocal) huSfx.jump(who);
            } else if (ev.startsWith("land")) {
              if (mineOrLocal) huSfx.land();
            } else if (ev.startsWith("bonk")) {
              if (mineOrLocal) huSfx.bonk();
            } else if (ev.startsWith("ouch")) {
              if (isOnline) n.myFalls++;
              ouch.current[who] = now + 700;
              huSfx.ouch();
              haptic(40);
              say("nervous", x.hopsOuch);
            } else if (ev.startsWith("in")) {
              huSfx.in(who);
              haptic(12);
            } else if (ev === "key") {
              huSfx.key();
              haptic(20);
              setQuip(x.hopsKey);
            } else if (ev === "open") {
              huSfx.open();
              say("win", x.hopsOpen);
            } else if (ev === "plate") huSfx.plate();
            else if (ev === "thud") huSfx.thud();
            else if (ev === "win") finishRef.current(g);
          }
          const moving = g.crates.some((c) => c.moving);
          if (moving && !wasMoving) huSfx.push();
          wasMoving = moving;
          if (g.done) break;
        }
      }
      if (isOnline && !g.done) {
        // the others: where their last reports say they are now, eased in (a big gap snaps)
        const age = Math.min(0.25, (now - n.repAt) / 1000);
        g.p.forEach((b, i) => {
          const rep = n.reps[i];
          if (i === n.me || !rep || b.in) return;
          const tx = rep.x + rep.vx * age;
          const ty = rep.y + (rep.g ? 0 : rep.vy * age);
          const dx = tx - b.x;
          const dy = ty - b.y;
          const kk = Math.hypot(dx, dy) > 3 ? 1 : 0.3;
          b.x += dx * kk;
          b.y += dy * kk;
          b.vx = rep.vx;
          b.vy = rep.vy;
          b.ground = !!rep.g;
          b.face = rep.f;
        });
        // crates: ours slide at once, and settle onto the table's copy when nobody here is pushing them
        g.crates.forEach((c, i) => {
          const tc = n.crates[i];
          if (tc && (!c.moving || Math.hypot(tc[0] - c.x, tc[1] - c.y) > 1.5)) settleCrate(g, i, tc[0], tc[1], 0.2);
        });
        if (now - n.sentAt > 1000 / LIVE_HZ) {
          n.sentAt = now;
          const mine = g.p[n.me];
          const inp = read(g)[n.me];
          sendRef.current({
            t: "live",
            d: { k: "p", gen: n.gen, x: +mine.x.toFixed(3), y: +mine.y.toFixed(3), vx: +mine.vx.toFixed(2), vy: +mine.vy.toFixed(2), g: mine.ground ? 1 : 0, f: mine.face, i: inputToBits(inp), o: n.myFalls, d: mine.in ? 1 : 0 },
          });
        }
      }
      if (now - hudAt > 200) {
        hudAt = now;
        setHud((h) => {
          const home = g.p.filter((b) => b.in).length;
          const all = g.n;
          const tm = Math.floor(g.t);
          return h.home === home && h.all === all && h.time === tm ? h : { home, all, time: tm };
        });
      }
      const c = cv.getContext("2d");
      if (!c) return;
      const w = cv.width / dpr;
      const h = cv.height / dpr;
      const v = makeView(w, h, g.lv, g, view.current);
      view.current = v;
      c.setTransform(1, 0, 0, 1, 0, 0);
      if (!skyCache.current || skyCache.current.w !== cv.width || skyCache.current.h !== cv.height) {
        const sc = document.createElement("canvas");
        sc.width = cv.width;
        sc.height = cv.height;
        const sg = sc.getContext("2d");
        if (sg) {
          sg.scale(dpr, dpr);
          drawSky(sg, w, h);
        }
        skyCache.current = { c: sc, w: cv.width, h: cv.height };
      }
      c.drawImage(skyCache.current.c, 0, 0);
      const tt = v.t * dpr;
      // redrawn only when the zoom has moved a pixel (the cached copy is scaled in between)
      if (!staticCache.current || staticCache.current.id !== g.lv.id || Math.abs(staticCache.current.t - tt) > 1) {
        const sc = document.createElement("canvas");
        sc.width = Math.ceil(g.lv.w * tt);
        sc.height = Math.ceil(g.lv.h * tt);
        const sg = sc.getContext("2d");
        if (sg) drawStatic(sg, g.lv, tt);
        staticCache.current = { c: sc, id: g.lv.id, t: tt };
      }
      const sc = staticCache.current.c;
      c.drawImage(sc, Math.round(v.ox * dpr), Math.round(v.oy * dpr), g.lv.w * tt, g.lv.h * tt);
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawLive(c, g, v, now, { me: isOnline ? n.me : -1, names: names.current, ouch: ouch.current });
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [phase, say, x]);

  const setPad = (k: number, key: PadKey, on: boolean) => {
    const who = mode === "online" ? 0 : k;
    pads.current[who] = { ...(pads.current[who] ?? NO_INPUT), [key]: on };
    if (on) haptic(6);
  };
  const padBtn = (k: number, key: PadKey, label: string, dir: "l" | "r" | "u", cls = "") => (
    <button
      type="button"
      className={`${s.pad} ${cls}`}
      aria-label={label}
      onPointerDown={(e) => {
        e.preventDefault();
        (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
        setPad(k, key, true);
      }}
      onPointerUp={() => setPad(k, key, false)}
      onPointerCancel={() => setPad(k, key, false)}
      onLostPointerCapture={() => setPad(k, key, false)}
      onContextMenu={(e) => e.preventDefault()}
    >
      <Arrow dir={dir} />
    </button>
  );
  const colorOf = (k: number) => ({ ["--pc" as string]: FRIENDS[k % FRIENDS.length].c, ["--pd" as string]: FRIENDS[k % FRIENDS.length].d });
  /** Two friends on one phone: a pad each, arrows on the outer side and jump towards the middle (mirrored on the right). */
  const padSet = (k: number, side: "l" | "r") => (
    <div className={s.padSet} data-side={side} style={colorOf(k)} role="group" aria-label={x.pN(k + 1)}>
      <span className={s.padName}>{x.pN(k + 1)}</span>
      <div className={s.padRow}>
        {padBtn(k, "left", x.left, "l")}
        {padBtn(k, "right", x.right, "r")}
        {padBtn(k, "jump", x.jump, "u", s.padJump)}
      </div>
    </div>
  );
  /** Online on a phone: move on the left thumb, jump on the right. */
  const myPads = (
    <>
      <div className={s.padSet} data-side="l" style={colorOf(me)} role="group" aria-label={x.move}>
        <div className={s.padRow}>
          {padBtn(0, "left", x.left, "l")}
          {padBtn(0, "right", x.right, "r")}
        </div>
      </div>
      <div className={s.padSet} data-side="r" style={colorOf(me)} role="group" aria-label={x.jump}>
        <div className={s.padRow}>{padBtn(0, "jump", x.jump, "u", s.padJump)}</div>
      </div>
    </>
  );

  const endSkin = useMemo(() => cozyEnd({ kicker: x.worldName }), [x.worldName]);
  const onlineOk = onlineMode(table, embedded, "online", o.online).length > 0;
  const live = online && table.phase === "live";
  const showGame = phase === "play" && (!online || (live && !!game.current));

  const keyTips = (
    <p className={s.keys}>
      {coarse
        ? x.touchTip
        : Array.from({ length: localN }, (_, i) => (
            <span key={i} style={colorOf(i)}>
              <i className={s.dot} />
              {x.pN(i + 1)}: {x.keysOf[i]}
            </span>
          ))}
    </p>
  );

  const levelsScreen = (
    <div className={`${cz.body} ${s.levels}`}>
      <div className={s.levelsHead}>
        <div>
          <span className={s.kicker}>{x.title}</span>
          <h2 className={s.worldTitle}>{x.worldName}</h2>
        </div>
        <span className={s.total}>
          <b>★</b> {x.starsOf(totalStars, LEVELS.length * 3)}
        </span>
      </div>
      <div className={s.grid}>
        {LEVELS.map((l, i) => {
          const open = unlocked(i);
          const got = best[l.id];
          return (
            <button key={l.id} type="button" className={s.card} disabled={!open} onClick={() => playLevel(i)} title={open ? undefined : x.locked}>
              <Thumb lv={l} />
              <span className={s.cardNum}>{i + 1}</span>
              <span className={s.cardName}>{x.names[i]}</span>
              <span className={s.cardStars} aria-label={x.starsOf(got ?? 0, 3)}>
                {[0, 1, 2].map((k) => (
                  <i key={k} className={got !== undefined && k < got ? s.on : ""}>
                    ★
                  </i>
                ))}
              </span>
              {!open && (
                <span className={s.lock} aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <rect x="5" y="10" width="14" height="10" rx="2" />
                    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
              )}
            </button>
          );
        })}
      </div>
      {keyTips}
    </div>
  );

  /** Online: the level list as a strip under the table bar, so anyone can open another level. */
  const onlineLevels = live && game.current && (
    <div className={s.olLevels} role="group" aria-label={x.levels}>
      {LEVELS.map((l, i) => (
        <button key={l.id} type="button" className={s.olLevel} data-on={i === idx || undefined} onClick={() => i !== idx && goLevel(i)} aria-label={`${x.levelN(i + 1)}: ${x.names[i]}`}>
          {i + 1}
        </button>
      ))}
    </div>
  );

  const pads2 = online ? myPads : (
    <>
      {padSet(0, "l")}
      {padSet(1, "r")}
    </>
  );
  const playScreen = (
    <>
      <div className={`${cz.body} ${s.field} ${cz.edgeField}`} data-land={coarse && land ? "1" : undefined}>
        <div className={s.stage} ref={stageRef}>
          <canvas ref={canvasRef} className={s.canvas} role="img" aria-label={x.title} />
          {showGame && coarse && land && pads2}
        </div>
        {coarse && !land && (
          <TurnSideways locale={locale} name={x.title} waits={!online} look={{ bg: "linear-gradient(180deg, #ffe2b8, #ffb08a 60%, #ff9a84)", ink: "#4a2230", card: "#fff4e6", line: "#4a2230", font: '"Fredoka", system-ui, sans-serif' }} />
        )}
      </div>
      {online && (
        <div className={cz.dock}>
          <div className={s.olDock}>
            {onlineLevels}
            <OnlineBar table={table} locale={locale} colors={FRIENDS.map((f) => f.c)} showTurn={false} coop />
          </div>
        </div>
      )}
    </>
  );

  // Menu lays the start card over the game; ✕ / Escape go back to it (Shoaib, 22 Nov 2026)
  const peek = useMenuPeek(phase === "play" && online, toMenu);
  // on one device Menu shows the level list over the level being played
  const levelsPeek = useMenuPeek(phase === "play" && !online, () => undefined);

  const startCard = (pk: PeekProps = {}) => (
    <CozyStart
      {...pk}
      locale={locale}
      kicker={`${x.worldName} · ★ ${totalStars}/${LEVELS.length * 3}`}
      title={x.title}
      blurb={x.tagline}
      hero={<Hero n={coarse ? 2 : count} />}
      diffLabel={coarse ? undefined : x.howMany}
      diffs={coarse ? undefined : [2, 3, 4].map((n) => ({ id: String(n), label: String(n), sub: x.onKeyboard }))}
      diff={String(count)}
      onDiff={(id) => {
        const n = Number(id);
        setCount(n);
        try {
          localStorage.setItem(PICK, id);
        } catch {
          /* storage unavailable */
        }
      }}
      cards={[
        { id: "two", icon: <Icon d={ICONS.users} />, title: x.sameDevice, sub: coarse ? x.phoneSub : x.keyboardSub, onClick: () => setPhase("levels") },
        ...(onlineOk ? [{ id: "race", icon: <Icon d={ICONS.users} />, title: o.online, sub: x.onlineSub, badge: "2–8", onClick: playOnline }] : []),
      ]}
      onPlay={() => setPhase("levels")}
    />
  );

  return (
    <GameShell
      locale={locale}
      scene="huddleup"
      modes={[{ id: mode, label: online ? o.online : x.sameDevice }]}
      mode={mode}
      onMode={() => {}}
      hideModes
      stats={null}
      edge
      noCoach
      noAudio
      hopInside
      look={`${cz.look} ${s.look}`}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      end={end}
      endSkin={endSkin}
      help={x.help}
      lesson={lesson}
      overlay={online && phase === "play" && table.phase !== "live" ? <OnlineOverlay table={table} locale={locale} game="huddleup" intro={x.onlineIntro} look={cz.online} /> : undefined}
      teach={
        phase === "play" && game.current && !end
          ? {
              onClick: () => {
                const hint = x.hints[idx];
                say("think", hint);
                setLesson(hint);
              },
            }
          : null
      }
      together
    >
      <div {...ctl.rootProps} className={cz.root}>
        <CozyBar
          locale={locale}
          title={x.title}
          mode={phase === "play" ? (showGame ? `${x.levelN(idx + 1)} · ${x.names[idx]}` : o.online) : phase === "levels" ? x.levels : undefined}
          onMenu={phase === "play" ? (online ? peek.open : levelsPeek.open) : phase === "levels" ? toMenu : undefined}
          ctl={ctl}
          stats={
            phase === "play" && showGame ? (
              <>
                <CozyStat label={x.home} value={`${hud.home}/${hud.all}`} />
                <CozyStat label={x.time} value={fmt(hud.time)} />
                {online && <CozyStat label={x.youAre} value={<i className={s.dot} style={colorOf(me)} />} />}
                <button type="button" className={cz.tool} onClick={restart} aria-label={x.retry} title={x.retry}>
                  <Icon d={<><path d="M4 12a8 8 0 1 0 2.5-5.8" /><path d="M4 4v5h5" /></>} />
                </button>
              </>
            ) : undefined
          }
        />
        {peek.on && <CozyPeek>{startCard(peek.props)}</CozyPeek>}
        {levelsPeek.on && (
          <CozyPeek onClose={levelsPeek.close} closeOnButton locale={locale}>
            {levelsScreen}
          </CozyPeek>
        )}
        {phase === "menu" && (
          <div className={cz.body}>
            {startCard()}
          </div>
        )}
        {phase === "levels" && levelsScreen}
        {phase === "play" && playScreen}
      </div>
      <Particles ref={particles} />
    </GameShell>
  );
}

