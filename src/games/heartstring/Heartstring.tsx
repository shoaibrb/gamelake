"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell } from "../shared/GameShell";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, unlock } from "../shared/sfx";
import { inDoor, joinStars, newGame, NO_INPUT, parse, restart as backToStart, starMask, step, STEP, starsOf, type Game, type Input, type Level } from "./engine";
import { bitsToInput, hookCode, hookOf, inputToBits, LIVE_HZ, type HsSnap, type Pose } from "./live";
import { useEmbed } from "../shared/EmbedContext";
import { OnlineBar, OnlineOverlay } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { BLU, drawBack, drawLive, drawSky, drawStatic, drawThumb, makeView, ROSA, type View } from "./draw";
import { WORLD1, WORLD2, WORLD3, WORLD4 } from "./levels";
import { hsStrings } from "./strings";
import { useVelvet, velvetCss, VelvetQuit } from "../shared/velvet/Velvet";
import { PairStart } from "../shared/velvet/PairStart";
import { gameName } from "@/lib/gameNames";
import s from "./heartstring.module.css";

/**
 * Heartstring: a co-op platformer for two. Rosa and Blu are tied by one glowing string; they have to reach
 * the lantern door together. Two players share one keyboard (WASD + arrows) or one phone (a pad set each),
 * or one player switches between the two (Solo). Twelve hand-made levels on the Lantern Rooftops.
 */
type Mode = "duo" | "solo" | "online";
/** Online: what this device knows about the table and the partner. */
type Net = { me: number; gen: number; rep: Pose | null; repAt: number; seenOuch: number; myOuch: number; sentAt: number };
type Screen = "levels" | "play";
type Done = { stars: number; time: number; restarts: number; best: boolean };

const SAVE = "gl-heartstring";
/** All four worlds in play order (12 levels each): Lantern Rooftops, Clockwork Tower, Snowy Pass, Festival Night. */
const LEVELS: Level[] = [WORLD1, WORLD2, WORLD3, WORLD4].flatMap((ws, w) => ws.map((l) => parse(l.id, l.rows, w)));
const PER_WORLD = 12;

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

const fmt = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;

type PadKey = "left" | "right" | "jump" | "pull";

function Arrow({ dir }: { dir: "l" | "r" | "u" }) {
  const d = dir === "l" ? "M15 5 8 12l7 7" : dir === "r" ? "m9 5 7 7-7 7" : "M5 15l7-7 7 7";
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}
function PullIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 20V8" />
      <path d="m7 12 5-5 5 5" />
      <path d="M5 4h14" />
    </svg>
  );
}

function Thumb({ lv }: { lv: Level }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const w = 300;
    const h = 160;
    c.width = w;
    c.height = h;
    const g = c.getContext("2d");
    if (g) drawThumb(g, lv, w, h);
  }, [lv]);
  return <canvas ref={ref} className={s.thumb} aria-hidden="true" />;
}

export function Heartstring({ locale }: { locale: Locale }) {
  const vel = useVelvet("heartstring");
  const x = hsStrings(locale);
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<Mode>("duo");
  const net = useRef<Net>({ me: 0, gen: 0, rep: null, repAt: 0, seenOuch: 0, myOuch: 0, sentAt: 0 });
  const [screen, setScreen] = useState<Screen>("levels");
  const [idx, setIdx] = useState(0);
  const [world, setWorld] = useState(0);
  const [best, setBest] = useState<Record<string, number>>({});
  const [active, setActive] = useState(0);
  const [hud, setHud] = useState({ stars: 0, time: 0 });
  const [done, setDone] = useState<Done | null>(null);
  const [coarse, setCoarse] = useState(false);
  const [mood, setMood] = useState<Mood>("happy");
  const [quip, setQuip] = useState(x.hopsStart);
  const [lesson, setLesson] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const particles = useRef<ParticlesHandle>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const game = useRef<Game | null>(null);
  const keys = useRef(new Set<string>());
  const pads = useRef<[Input, Input]>([{ ...NO_INPUT }, { ...NO_INPUT }]);
  const activeRef = useRef(0);
  const modeRef = useRef<Mode>("duo");
  const view = useRef<View | null>(null);
  const skyCache = useRef<{ c: HTMLCanvasElement; w: number; h: number; world: number } | null>(null);
  const staticCache = useRef<{ c: HTMLCanvasElement; id: string; t: number } | null>(null);
  const finishRef = useRef<(g: Game) => void>(() => undefined);

  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);

  useEffect(() => {
    setProfile(loadProfile());
    setBest(loadSave());
    const mq = window.matchMedia("(pointer: coarse)");
    const on = () => setCoarse(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);
  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  const lv = LEVELS[idx];
  const totalStars = useMemo(() => Object.values(best).reduce((a, b) => a + b, 0), [best]);
  const unlocked = (i: number) => i === 0 || best[LEVELS[i - 1].id] !== undefined;
  const worldStars = (w: number) => LEVELS.slice(w * PER_WORLD, (w + 1) * PER_WORLD).reduce((a, l) => a + (best[l.id] ?? 0), 0);
  const firstOpenWorld = useMemo(() => {
    const i = LEVELS.findIndex((l) => best[l.id] === undefined);
    return i < 0 ? 3 : Math.floor(i / PER_WORLD);
  }, [best]);
  const shownWorld = useRef(false);
  useEffect(() => {
    if (shownWorld.current || Object.keys(best).length === 0) return;
    shownWorld.current = true;
    setWorld(firstOpenWorld);
  }, [best, firstOpenWorld]);

  const start = useCallback(
    (i: number, onlineSeat?: number) => {
      unlock();
      setIdx(i);
      setWorld(Math.floor(i / PER_WORLD));
      game.current = newGame(LEVELS[i]);
      if (onlineSeat !== undefined) game.current.only = onlineSeat;
      view.current = null;
      setDone(null);
      setHud({ stars: 0, time: 0 });
      setActive(onlineSeat ?? 0);
      setScreen("play");
      setLesson(null);
      say("happy", i === 0 ? x.hopsStart : x.hints[i]);
      pads.current = [{ ...NO_INPUT }, { ...NO_INPUT }];
      keys.current.clear();
    },
    [say, x],
  );

  const restart = useCallback(() => {
    if (!game.current) return;
    const g = game.current;
    // online: the level starts again for both friends (a way out when you're both stuck)
    if (modeRef.current === "online") {
      sendRef.current({ t: "live", d: { k: "go", lv: LEVELS.indexOf(g.lv), gen: net.current.gen } });
      return;
    }
    const deaths = g.deaths + 1;
    game.current = newGame(g.lv);
    game.current.deaths = deaths;
    setDone(null);
    setHud({ stars: 0, time: 0 });
  }, []);

  finishRef.current = (g: Game) => {
    const st = starsOf(g);
    const id = g.lv.id;
    const prev = best[id];
    const isBest = prev === undefined || st > prev;
    const next = { ...best, [id]: Math.max(prev ?? 0, st) };
    setBest(next);
    writeSave(next);
    setDone({ stars: st, time: g.t, restarts: g.deaths, best: isBest && prev !== undefined });
    g.done = true;
    const p = profile ?? loadProfile();
    recordGame(p, { won: true, score: 100 + st * 50 + Math.max(0, Math.round(120 - g.t)), difficulty: "heartstring-stars", board: Object.values(next).reduce((a, n) => a + n, 0), daily: null, practice: false });
    setProfile(loadProfile());
    vel.sfx.done();
    haptic(30);
    particles.current?.fireworks();
    const all = LEVELS.every((l) => next[l.id] !== undefined);
    say("win", idx === PER_WORLD - 1 && LEVELS.slice(0, PER_WORLD).every((l) => next[l.id] !== undefined) ? x.hopsAll : all && idx === LEVELS.length - 1 ? x.hopsAll : x.hopsWin);
  };

  /* ---------------- online: one lantern each ---------------- */
  const onSnap = useRef<(d: HsSnap) => void>(() => undefined);
  const table = useTable({ game: "heartstring", locale, onLive: (d) => onSnap.current(d as HsSnap) });
  const sendRef = useRef(table.send);
  sendRef.current = table.send;
  const online = mode === "online";
  const round = useOnlineRound({
    table,
    locale,
    game: "heartstring",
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
  onSnap.current = (d) => {
    if (!d || d.k !== "s" || modeRef.current !== "online") return;
    const n = net.current;
    const seat = table.view?.you ?? 0;
    if (d.gen !== n.gen || !game.current || game.current.only !== seat) {
      // a new level at this table (the first one, or the next / again)
      net.current = { me: seat, gen: d.gen, rep: null, repAt: 0, seenOuch: 0, myOuch: 0, sentAt: 0 };
      start(d.lv, seat);
      return;
    }
    const g = game.current;
    const other = 1 - n.me;
    n.rep = d.p[other];
    n.repAt = performance.now();
    if ((d.o[other] ?? 0) > n.seenOuch) {
      // the partner hit the spikes: both of us go back to the start
      n.seenOuch = d.o[other];
      backToStart(g);
      vel.sfx.miss();
      say("nervous", x.hopsOuch);
    }
    joinStars(g, d.s);
    if (d.done && !g.done) {
      g.t = d.t;
      finishRef.current(g);
    }
  };
  // a friend's invite link (?table=CODE) opens the table straight away
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      void table.join(code.toUpperCase());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // leaving online: back to the levels
  useEffect(() => {
    if (!online) return;
    setScreen("play");
    game.current = null;
    setDone(null);
    net.current.gen = 0;
  }, [online]);
  const goLevel = (i: number) => {
    unlock();
    sendRef.current({ t: "live", d: { k: "go", lv: i, gen: net.current.gen } });
  };

  // keyboard
  useEffect(() => {
    if (screen !== "play") return;
    const GAME_KEYS = new Set(["KeyA", "KeyD", "KeyW", "KeyS", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Space", "Tab", "KeyR"]);
    const down = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
      if (!GAME_KEYS.has(e.code)) return;
      e.preventDefault();
      if (e.code === "Tab" && !e.repeat) {
        if (modeRef.current === "solo") setActive((a) => 1 - a);
        return;
      }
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
  }, [screen, restart]);

  // the loop: fixed 60 Hz steps, drawn every frame
  useEffect(() => {
    if (screen !== "play") return;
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
    const read = (): [Input, Input] => {
      const pa = pads.current[0];
      const pb = pads.current[1];
      const wasd: Input = { left: k.has("KeyA"), right: k.has("KeyD"), jump: k.has("KeyW"), pull: k.has("KeyS") };
      const arrows: Input = { left: k.has("ArrowLeft"), right: k.has("ArrowRight"), jump: k.has("ArrowUp"), pull: k.has("ArrowDown") };
      if (modeRef.current === "solo" || modeRef.current === "online") {
        const one: Input = {
          left: wasd.left || arrows.left || pa.left,
          right: wasd.right || arrows.right || pa.right,
          jump: wasd.jump || arrows.jump || k.has("Space") || pa.jump,
          pull: wasd.pull || arrows.pull || pa.pull,
        };
        if (modeRef.current === "online") {
          const n = net.current;
          const partner = n.rep ? bitsToInput(n.rep.i) : NO_INPUT;
          return n.me === 0 ? [one, partner] : [partner, one];
        }
        return activeRef.current === 0 ? [one, NO_INPUT] : [NO_INPUT, one];
      }
      return [
        { left: wasd.left || pa.left, right: wasd.right || pa.right, jump: wasd.jump || pa.jump, pull: wasd.pull || pa.pull },
        { left: arrows.left || pb.left, right: arrows.right || pb.right, jump: arrows.jump || k.has("Space") || pb.jump, pull: arrows.pull || pb.pull },
      ];
    };
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const g = game.current;
      if (!g) return;
      acc = Math.min(0.25, acc + (now - last) / 1000);
      last = now;
      if (!g.done) {
        while (acc >= STEP) {
          acc -= STEP;
          step(g, read());
          for (const ev of g.events) {
            if (ev === "star") {
              vel.sfx.reveal();
              haptic(15);
              setQuip(x.hopsStar);
            } else if (ev === "ouch") {
              if (modeRef.current === "online") net.current.myOuch++;
              vel.sfx.miss();
              haptic(40);
              say("nervous", x.hopsOuch);
            } else if (ev === "plate") vel.sfx.tap();
            else if (ev === "spring") {
              vel.sfx.pick();
              haptic(12);
            } else if (ev === "crack") vel.sfx.next();
            else if (ev === "balloon") {
              vel.sfx.pick();
              haptic(10);
            } else if (ev === "lit") vel.sfx.match();
            else if (ev === "hook") {
              vel.sfx.tap();
              haptic(12);
            } else if (ev === "win") finishRef.current(g);
          }
          if (g.done) break;
        }
      }
      if (modeRef.current === "online" && !g.done) {
        const n = net.current;
        const mine = g.p[n.me];
        const them = g.p[1 - n.me];
        if (n.rep) {
          // the partner: where their last report says they are now, eased in (a big gap snaps)
          const age = Math.min(0.25, (now - n.repAt) / 1000);
          const tx = n.rep.x + n.rep.vx * age;
          const ty = n.rep.y + (n.rep.g ? 0 : n.rep.vy * age);
          const dx = tx - them.x;
          const dy = ty - them.y;
          const k = Math.hypot(dx, dy) > 3 ? 1 : 0.3;
          them.x += dx * k;
          them.y += dy * k;
          them.vx = n.rep.vx;
          them.vy = n.rep.vy;
          them.ground = !!n.rep.g;
          them.face = n.rep.f;
          // World 4: the partner hangs from the hook their own screen says, so the string holds the same here
          const hk = hookOf(n.rep.h, g.lv.w);
          if (hk && g.lv.rows[hk.at[1]]?.[hk.at[0]] === "h") {
            them.hang = hk.at;
            them.hangArm = hk.arm;
          } else if (them.hang) them.hang = undefined;
        }
        if (now - n.sentAt > 1000 / LIVE_HZ) {
          n.sentAt = now;
          const inp = read()[n.me];
          sendRef.current({
            t: "live",
            d: { k: "p", gen: n.gen, x: +mine.x.toFixed(3), y: +mine.y.toFixed(3), vx: +mine.vx.toFixed(2), vy: +mine.vy.toFixed(2), g: mine.ground ? 1 : 0, f: mine.face, i: inputToBits(inp), o: n.myOuch, s: starMask(g), d: inDoor(g, mine) ? 1 : 0, h: hookCode(mine.hang, mine.hangArm, g.lv.w) },
          });
        }
      }
      if (now - hudAt > 200) {
        hudAt = now;
        setHud((h) => {
          const st = starsOf(g);
          const tm = Math.floor(g.t);
          return h.stars === st && h.time === tm ? h : { stars: st, time: tm };
        });
      }
      const c = cv.getContext("2d");
      if (!c) return;
      const w = cv.width / dpr;
      const h = cv.height / dpr;
      const v = makeView(w, h, g.lv, g, view.current);
      view.current = v;
      c.setTransform(1, 0, 0, 1, 0, 0);
      // sky (cached per size)
      if (!skyCache.current || skyCache.current.w !== cv.width || skyCache.current.h !== cv.height || skyCache.current.world !== g.lv.world) {
        const sc = document.createElement("canvas");
        sc.width = cv.width;
        sc.height = cv.height;
        const sg = sc.getContext("2d");
        if (sg) {
          sg.scale(dpr, dpr);
          drawSky(sg, w, h, 7, g.lv.world);
        }
        skyCache.current = { c: sc, w: cv.width, h: cv.height, world: g.lv.world };
      }
      c.drawImage(skyCache.current.c, 0, 0);
      if (g.lv.world === 1 || g.lv.world === 3) {
        c.setTransform(dpr, 0, 0, dpr, 0, 0);
        drawBack(c, g.lv.world, w, h, now);
        c.setTransform(1, 0, 0, 1, 0, 0);
      }
      // stone, spikes and door (cached per level and tile size)
      const tt = v.t * dpr;
      if (!staticCache.current || staticCache.current.id !== g.lv.id || Math.abs(staticCache.current.t - tt) > 0.01) {
        const sc = document.createElement("canvas");
        sc.width = Math.ceil(g.lv.w * tt);
        sc.height = Math.ceil(g.lv.h * tt);
        const sg = sc.getContext("2d");
        if (sg) drawStatic(sg, g.lv, tt);
        staticCache.current = { c: sc, id: g.lv.id, t: tt };
      }
      const sc = staticCache.current.c;
      const sx = Math.round(v.ox * dpr);
      const sy = Math.round(v.oy * dpr);
      c.drawImage(sc, sx, sy);
      // past the level's sides the edge walls carry on to the frame's edges
      const col = Math.ceil(tt);
      for (let px = sx - col; px > -col; px -= col) c.drawImage(sc, 0, 0, col, sc.height, px, sy, col, sc.height);
      for (let px = sx + sc.width; px < cv.width; px += col) c.drawImage(sc, sc.width - col, 0, col, sc.height, px, sy, col, sc.height);
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawLive(c, g, v, now, modeRef.current === "solo" || modeRef.current === "online" ? activeRef.current : -1);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [screen, say, x]);

  const setPad = (k: number, key: PadKey, on: boolean) => {
    const who = mode === "solo" || mode === "online" ? 0 : k;
    pads.current[who] = { ...pads.current[who], [key]: on };
    if (on) haptic(6);
  };
  const padBtn = (k: number, key: PadKey, label: string, icon: React.ReactNode, cls: string) => (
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
      {icon}
    </button>
  );
  const padSet = (k: number, who: string, col: { core: string; glow: string }) => (
    <div className={s.padSet} style={{ ["--pc" as string]: col.core, ["--pg" as string]: col.glow }} aria-label={who} role="group">
      <div className={s.padPair}>
        {padBtn(k, "left", x.left, <Arrow dir="l" />, "")}
        {padBtn(k, "right", x.right, <Arrow dir="r" />, "")}
      </div>
      <div className={s.padPair}>
        {padBtn(k, "pull", x.pull, <PullIcon />, s.padSmall)}
        {padBtn(k, "jump", x.jump, <Arrow dir="u" />, s.padJump)}
      </div>
    </div>
  );

  const toMode = (m: Mode) => {
    if (mode === "online" && m !== "online") {
      table.leave();
      game.current = null;
      setScreen("levels");
    }
    if (m === "online") table.setProblem(null);
    setMode(m);
    setActive(0);
    pads.current = [{ ...NO_INPUT }, { ...NO_INPUT }];
  };

  const worldNames = [x.worldName, ...x.worlds2];
  const worldOpen = (w: number) => unlocked(w * PER_WORLD);
  // the next level to play: the first open one not yet finished (the start card's Same device plays it)
  const nextLevel = Math.max(0, LEVELS.findIndex((l, i) => unlocked(i) && best[l.id] === undefined));
  const levelsScreen = (
    <div className={s.levels} data-world={world}>
      {screen === "play" && mode !== "online" && <VelvetQuit locale={locale} onClick={() => setScreen("levels")} />}
      {screen === "levels" && mode !== "online" && onlineMode(table, embedded, "online", o.online).length > 0 && (
        <div className={s.pairRow}>
          <PairStart locale={locale} table={table} name={gameName("heartstring", locale)} options={{ level: String(nextLevel < 12 ? nextLevel + 1 : nextLevel >= 36 ? 37 : nextLevel >= 24 ? 25 : 13) }} onSame={() => start(nextLevel)} onJoined={() => toMode("online")} />
        </div>
      )}
      <div className={s.worldTabs} role="tablist" aria-label={x.levels}>
        {worldNames.map((nm, w) => (
          <button
            key={nm}
            type="button"
            role="tab"
            aria-selected={world === w}
            className={s.worldTab}
            data-w={w}
            disabled={!worldOpen(w)}
            title={worldOpen(w) ? undefined : x.locked}
            onClick={() => setWorld(w)}
          >
            <span className={s.kicker}>{x.world.replace(/1/, String(w + 1))}</span>
            <b>{nm}</b>
            <em>{worldOpen(w) ? `★ ${worldStars(w)}/${PER_WORLD * 3}` : "🔒"}</em>
          </button>
        ))}
      </div>
      <div className={s.levelsHead}>
        <div>
          <span className={s.kicker}>{x.world.replace(/1/, String(world + 1))}</span>
          <h2 className={s.worldTitle}>{worldNames[world]}</h2>
          <p className={s.intro}>{world === 0 ? x.help : x.hints[world * PER_WORLD]}</p>
        </div>
        <span className={s.total}>
          <b>★</b> {x.starsOf(totalStars, LEVELS.length * 3)}
        </span>
      </div>
      <div className={s.grid}>
        {LEVELS.slice(world * PER_WORLD, (world + 1) * PER_WORLD).map((l, j) => {
          const i = world * PER_WORLD + j;
          const open = unlocked(i);
          const got = best[l.id];
          return (
            <button key={l.id} type="button" className={s.card} disabled={!open} onClick={() => start(i)} title={open ? undefined : x.locked} data-v-leave>
              <Thumb lv={l} />
              <span className={s.cardNum}>{j + 1}</span>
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
      <p className={s.keys}>{mode === "solo" ? x.keysSolo : `${x.keysRosa} · ${x.keysBlu}`}</p>
    </div>
  );

  const nextOpen = idx + 1 < LEVELS.length;
  const playScreen = (
    <div className={s.play}>
      <div className={s.hud}>
        {!online && (
        <button type="button" className={s.hudBtn} onClick={() => window.dispatchEvent(new Event("gl-menu-peek"))} aria-label={x.levels}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="4" y="4" width="6" height="6" rx="1.5" />
            <rect x="14" y="4" width="6" height="6" rx="1.5" />
            <rect x="4" y="14" width="6" height="6" rx="1.5" />
            <rect x="14" y="14" width="6" height="6" rx="1.5" />
          </svg>
        </button>
        )}
        <div className={s.hudTitle}>
          <span>{x.levelN((idx % PER_WORLD) + 1)}</span>
          <b>{x.names[idx]}</b>
        </div>
        <div className={s.hudStars} aria-label={x.starsOf(hud.stars, lv.stars.length)}>
          {lv.stars.map((_, k) => (
            <i key={k} className={k < hud.stars ? s.on : ""}>
              ★
            </i>
          ))}
        </div>
        <span className={s.clock}>{fmt(hud.time)}</span>
        {online && game.current && (
          <span className={`${s.hudBtn} ${s.switch}`}>
            <span style={{ background: me ? BLU.core : ROSA.core }} />
            {x.youAre(me ? x.blu : x.rosa)}
          </span>
        )}
        {mode === "solo" && (
          <button type="button" className={`${s.hudBtn} ${s.switch}`} data-who={active} onClick={() => setActive((a) => 1 - a)} aria-label={x.switchTo(active ? x.rosa : x.blu)}>
            <span style={{ background: active ? BLU.core : ROSA.core }} />
            {active ? x.blu : x.rosa}
          </button>
        )}
        <button type="button" className={s.hudBtn} onClick={restart} aria-label={x.retry} title={x.retry}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 12a8 8 0 1 0 2.5-5.8" />
            <path d="M4 4v5h5" />
          </svg>
        </button>
      </div>
      <div className={s.stage} ref={stageRef}>
        <canvas ref={canvasRef} className={s.canvas} />
        {done && (
          <div className={s.done} role="dialog" aria-live="polite">
            <div className={s.doneCard}>
              <h3>{x.doneTitle}</h3>
              <div className={s.bigStars}>
                {[0, 1, 2].map((k) => (
                  <i key={k} className={k < done.stars ? s.on : ""} style={{ animationDelay: `${0.15 + k * 0.18}s` }}>
                    ★
                  </i>
                ))}
              </div>
              <p>{x.doneBody(done.stars)}</p>
              <dl className={s.doneStats}>
                <div>
                  <dt>{x.time}</dt>
                  <dd>{fmt(done.time)}</dd>
                </div>
                <div>
                  <dt>{x.restarts}</dt>
                  <dd>{done.restarts}</dd>
                </div>
              </dl>
              {online ? (
                <div className={s.doneBtns}>
                  {nextOpen && (
                    <button type="button" className={s.go} onClick={() => goLevel(idx + 1)}>
                      {x.next}
                    </button>
                  )}
                  <button type="button" className={nextOpen ? s.ghost : s.go} onClick={() => goLevel(idx)}>
                    {x.again}
                  </button>
                </div>
              ) : (
              <div className={s.doneBtns}>
                {nextOpen ? (
                  <button type="button" className={s.go} onClick={() => start(idx + 1)}>
                    {x.next}
                  </button>
                ) : (
                  <button type="button" className={s.go} onClick={() => setScreen("levels")}>
                    {x.levels}
                  </button>
                )}
                <div className={s.two}>
                  <button type="button" className={s.ghost} onClick={() => start(idx)}>
                    {x.again}
                  </button>
                  <button type="button" className={s.ghost} onClick={() => setScreen("levels")}>
                    {x.levels}
                  </button>
                </div>
              </div>
              )}
            </div>
          </div>
        )}
      </div>
      {coarse && (
        <div className={s.pads} data-mode={mode}>
          {mode === "solo" || online ? (
            <>
              <div className={s.padSet} style={{ ["--pc" as string]: active ? BLU.core : ROSA.core, ["--pg" as string]: active ? BLU.glow : ROSA.glow }}>
                <div className={s.padPair}>
                  {padBtn(0, "left", x.left, <Arrow dir="l" />, "")}
                  {padBtn(0, "right", x.right, <Arrow dir="r" />, "")}
                </div>
              </div>
              <div className={s.padSet} style={{ ["--pc" as string]: active ? BLU.core : ROSA.core, ["--pg" as string]: active ? BLU.glow : ROSA.glow }}>
                <div className={s.padPair}>
                  {padBtn(0, "pull", x.pull, <PullIcon />, s.padSmall)}
                  {padBtn(0, "jump", x.jump, <Arrow dir="u" />, s.padJump)}
                </div>
              </div>
            </>
          ) : (
            <>
              {padSet(0, x.rosa, ROSA)}
              {padSet(1, x.blu, BLU)}
            </>
          )}
        </div>
      )}
    </div>
  );

  return (
    <GameShell
      locale={locale}
      scene="heartstring"
      modes={[{ id: "duo", label: x.duo }, ...onlineMode(table, embedded, "online", o.online)]}
      mode={mode}
      onMode={(m) => toMode(m as Mode)}
      stats={
        <span className={s.stat}>
          ★ {totalStars}/{LEVELS.length * 3}
        </span>
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      end={null}
      help={x.help}
      lesson={lesson}
      overlay={online ? <OnlineOverlay table={table} locale={locale} game="heartstring" intro={x.onlineIntro} look={velvetCss.online} /> : undefined}
      below={online ? <OnlineBar table={table} locale={locale} colors={[ROSA.core, BLU.core]} showTurn={false} coop /> : undefined}
      teach={
        !online && screen === "play" && !done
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
      edge
      noCoach
      look={vel.look}
      lookStyle={vel.style}
      velvet={{ onMenu: () => setScreen("levels"), peek: screen === "play" && !online ? levelsScreen : null }}
    >
      <div className={s.root} data-screen={screen} data-coarse={coarse ? "1" : undefined}>
        {screen === "levels" && !online ? levelsScreen : playScreen}
      </div>
      <Particles ref={particles} />
    </GameShell>
  );
}

