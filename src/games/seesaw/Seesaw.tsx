"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell } from "../shared/GameShell";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, unlock } from "../shared/sfx";
import { gotCount, joinTreats, newGame, NO_INPUT, step, STEP, starsFor, treatMask, type Game, type Input, type LevelDef } from "./engine";
import { bitsToInput, inputToBits, LIVE_HZ, poseOf, type Pose, type SsSnap } from "./live";
import { followPartner } from "./follow";
import { useEmbed } from "../shared/EmbedContext";
import { OnlineBar, OnlineOverlay } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { BLUE, drawBack, drawCharacter, drawLevel, drawSky, drawThumb, makeView, PAIRS, PINK, type Fx, type Pair } from "./draw";
import { ALL_LEVELS } from "./levels";
import { HINT_OF, seesawStrings } from "./strings";
import { useVelvet, velvetCss, VelvetQuit } from "../shared/velvet/Velvet";
import { PairStart } from "../shared/velvet/PairStart";
import { gameName } from "@/lib/gameNames";
import s from "./seesaw.module.css";

/**
 * Seesaw: a co-op balancing game for two. Drop onto one end of a plank and your partner on the other end flies;
 * collect every treat on the screen. Two players share one keyboard (WASD + arrows) or one phone (a pad set each),
 * or play online on two devices, one friend each (live.ts). No solo mode (Shoaib, 17 Nov 2026: couples games are for two).
 * Three worlds of 12 levels: Ice Floes, Spring Meadow, Kitchen Counter. Any pair (penguins, bunnies, salt & pepper)
 * can play any world; by default each world brings its own.
 */
type Mode = "duo" | "online";
/** Online: what this device knows about the table and the partner. */
type Net = { me: number; gen: number; rep: Pose | null; repAt: number; sentAt: number; seen: number };
type Screen = "levels" | "play";
type Done = { stars: number; time: number; falls: number; best: boolean };
type PairPick = Pair | "auto";

const SAVE = "gl-seesaw";
const PER_WORLD = 12;
const LEVELS: LevelDef[] = ALL_LEVELS;

function loadSave(): { stars: Record<string, number>; pair: PairPick } {
  try {
    const j = JSON.parse(localStorage.getItem(SAVE) || "{}");
    return { stars: j.stars ?? {}, pair: PAIRS.includes(j.pair) ? j.pair : "auto" };
  } catch {
    return { stars: {}, pair: "auto" };
  }
}
function writeSave(stars: Record<string, number>, pair: PairPick) {
  try {
    localStorage.setItem(SAVE, JSON.stringify({ stars, pair }));
  } catch {
    /* storage unavailable */
  }
}

const fmt = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;
type PadKey = "left" | "right" | "jump" | "down";

function Arrow({ dir }: { dir: "l" | "r" | "u" | "d" }) {
  const d = dir === "l" ? "M15 5 8 12l7 7" : dir === "r" ? "m9 5 7 7-7 7" : dir === "u" ? "M5 15l7-7 7 7" : "M5 9l7 7 7-7";
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={d} />
      {dir === "d" && <path d="M5 19h14" />}
    </svg>
  );
}

function Thumb({ lv }: { lv: LevelDef }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    c.width = 300;
    c.height = 169;
    const g = c.getContext("2d");
    if (g) drawThumb(g, lv, 300, 169);
  }, [lv]);
  return <canvas ref={ref} className={s.thumb} aria-hidden="true" />;
}

/** Both friends of a pair side by side. */
function PairPic({ pair, className }: { pair: Pair; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const w = 104;
    const h = 64;
    c.width = w;
    c.height = h;
    const g = c.getContext("2d");
    if (!g) return;
    g.clearRect(0, 0, w, h);
    const u = 34;
    drawCharacter(g, pair, 0, { x: 32, y: 60, face: 1, air: false, vy: 0, t: 0.3, squash: 0 }, u, false);
    drawCharacter(g, pair, 1, { x: 72, y: 60, face: -1, air: false, vy: 0, t: 1.1, squash: 0 }, u, false);
  }, [pair]);
  return <canvas ref={ref} className={className} aria-hidden="true" />;
}

export function Seesaw({ locale }: { locale: Locale }) {
  const vel = useVelvet("seesaw");
  const x = seesawStrings(locale);
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const net = useRef<Net>({ me: 0, gen: 0, rep: null, repAt: 0, sentAt: 0, seen: 0 });
  const [mode, setMode] = useState<Mode>("duo");
  const [screen, setScreen] = useState<Screen>("levels");
  const [idx, setIdx] = useState(0);
  const [world, setWorld] = useState(0);
  const [best, setBest] = useState<Record<string, number>>({});
  const [pairPick, setPairPick] = useState<PairPick>("auto");
  const [hud, setHud] = useState({ got: 0, time: 0 });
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
  const modeRef = useRef<Mode>("duo");
  const pairRef = useRef<Pair>("penguins");
  const fx = useRef<Fx[]>([]);
  const squash = useRef<[number, number]>([0, 0]);
  const skyCache = useRef<{ c: HTMLCanvasElement; w: number; h: number; world: number } | null>(null);
  const finishRef = useRef<(g: Game) => void>(() => undefined);

  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);

  useEffect(() => {
    setProfile(loadProfile());
    const sv = loadSave();
    setBest(sv.stars);
    setPairPick(sv.pair);
    const mq = window.matchMedia("(pointer: coarse)");
    const on = () => setCoarse(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  const lv = LEVELS[idx];
  const pairFor = useCallback((w: number): Pair => (pairPick === "auto" ? PAIRS[w] : pairPick), [pairPick]);
  pairRef.current = pairFor(lv.world);
  const totalStars = useMemo(() => Object.values(best).reduce((a, b) => a + b, 0), [best]);
  const unlocked = (i: number) => i === 0 || best[LEVELS[i - 1].id] !== undefined;
  const worldStars = (w: number) => LEVELS.slice(w * PER_WORLD, (w + 1) * PER_WORLD).reduce((a, l) => a + (best[l.id] ?? 0), 0);
  const firstOpenWorld = useMemo(() => {
    const i = LEVELS.findIndex((l) => best[l.id] === undefined);
    return i < 0 ? 2 : Math.floor(i / PER_WORLD);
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
      fx.current = [];
      setDone(null);
      setHud({ got: 0, time: 0 });
      setScreen("play");
      setLesson(null);
      say("happy", i === 0 ? x.hopsStart : x.hints[HINT_OF[i]]);
      pads.current = [{ ...NO_INPUT }, { ...NO_INPUT }];
      keys.current.clear();
    },
    [say, x],
  );

  const restart = useCallback(() => {
    const g = game.current;
    if (!g) return;
    if (modeRef.current === "online") {
      sendRef.current({ t: "live", d: { k: "go", lv: LEVELS.indexOf(g.lv), gen: net.current.gen } });
      return;
    }
    const falls = g.falls;
    game.current = newGame(g.lv);
    game.current.falls = falls;
    fx.current = [];
    setDone(null);
    setHud({ got: 0, time: 0 });
  }, []);

  finishRef.current = (g: Game) => {
    const st = starsFor(g.lv, g.t);
    const id = g.lv.id;
    const prev = best[id];
    const next = { ...best, [id]: Math.max(prev ?? 0, st) };
    setBest(next);
    writeSave(next, pairPick);
    setDone({ stars: st, time: g.t, falls: g.falls, best: prev !== undefined && st > prev });
    const p = profile ?? loadProfile();
    recordGame(p, { won: true, score: 100 + st * 50 + Math.max(0, Math.round(120 - g.t)), difficulty: "seesaw-stars", board: Object.values(next).reduce((a, n) => a + n, 0), daily: null, practice: false });
    setProfile(loadProfile());
    vel.sfx.done();
    haptic(30);
    particles.current?.fireworks();
    const all = LEVELS.every((l) => next[l.id] !== undefined);
    say("win", all ? x.hopsAll : x.hopsWin);
  };

  /* ---------------- online: one friend each ---------------- */
  const onSnap = useRef<(d: SsSnap) => void>(() => undefined);
  const table = useTable({ game: "seesaw", locale, onLive: (d) => onSnap.current(d as SsSnap) });
  const sendRef = useRef(table.send);
  sendRef.current = table.send;
  const online = mode === "online";
  const round = useOnlineRound({
    table,
    locale,
    game: "seesaw",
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
      // a new level at this table (the first one, the next, a replay or a restart)
      net.current = { me: seat, gen: d.gen, rep: null, repAt: 0, sentAt: 0, seen: 0 };
      start(d.lv, seat);
      return;
    }
    const g = game.current;
    n.rep = d.p[1 - n.me];
    n.repAt = performance.now();
    joinTreats(g, d.s);
    if (d.done && !g.done) {
      g.t = d.t;
      g.done = true;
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

  const pickPair = (p: PairPick) => {
    setPairPick(p);
    writeSave(best, p);
    vel.sfx.pick();
  };

  // keyboard
  useEffect(() => {
    if (screen !== "play") return;
    const GAME_KEYS = new Set(["KeyA", "KeyD", "KeyW", "KeyS", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Space", "KeyR"]);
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
      const wasd: Input = { left: k.has("KeyA"), right: k.has("KeyD"), jump: k.has("KeyW"), down: k.has("KeyS") };
      const arrows: Input = { left: k.has("ArrowLeft"), right: k.has("ArrowRight"), jump: k.has("ArrowUp") || k.has("Space"), down: k.has("ArrowDown") };
      if (modeRef.current === "online") {
        const one: Input = { left: wasd.left || arrows.left || pa.left, right: wasd.right || arrows.right || pa.right, jump: wasd.jump || arrows.jump || pa.jump, down: wasd.down || arrows.down || pa.down };
        const n = net.current;
        const partner = n.rep ? bitsToInput(n.rep.i) : NO_INPUT;
        return n.me === 0 ? [one, partner] : [partner, one];
      }
      return [
        { left: wasd.left || pa.left, right: wasd.right || pa.right, jump: wasd.jump || pa.jump, down: wasd.down || pa.down },
        { left: arrows.left || pb.left, right: arrows.right || pb.right, jump: arrows.jump || pb.jump, down: arrows.down || pb.down },
      ];
    };
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const g = game.current;
      if (!g) return;
      acc = Math.min(0.25, acc + (now - last) / 1000);
      last = now;
      const sq = squash.current;
      sq[0] = Math.max(0, sq[0] - 0.06);
      sq[1] = Math.max(0, sq[1] - 0.06);
      if (!g.done) {
        while (acc >= STEP) {
          acc -= STEP;
          const before = g.p.map((b) => ({ x: b.x, y: b.y, out: b.out }));
          step(g, read());
          for (const ev of g.events) {
            if (ev === "treat") {
              vel.sfx.reveal();
              haptic(15);
              setQuip(x.hopsTreat);
              g.lv.treats.forEach(([tx, ty], i) => {
                if (g.got[i] && !fx.current.some((f) => f.k === "star" && f.x === tx && f.y === ty)) fx.current.push({ k: "star", x: tx, y: ty, t: now, seed: i * 7 + 3 });
              });
            } else if (ev === "splash" || ev === "ouch") {
              const i = g.p.findIndex((b, j) => b.out > 0 && before[j].out <= 0);
              if (i >= 0) fx.current.push({ k: ev === "splash" ? "splash" : "spark", x: before[i].x, y: Math.max(0.8, before[i].y), t: now, seed: Math.floor(now), col: ev === "ouch" ? "#ff6b6b" : undefined });
              vel.sfx.miss();
              haptic(40);
              say("nervous", ev === "splash" ? x.hopsSplash : x.hopsOuch);
            } else if (ev === "launch") {
              vel.sfx.pick();
              haptic(20);
              setQuip(x.hopsLaunch);
            } else if (ev === "land" || ev === "slam" || ev === "bounce") {
              if (ev !== "land") vel.sfx.tap();
              for (let j = 0; j < 2; j++) if (g.p[j].on && Math.abs(g.p[j].y - before[j].y) > 0.05) {
                sq[j] = ev === "slam" ? 1 : 0.6;
                fx.current.push({ k: "puff", x: g.p[j].x, y: g.p[j].y, t: now, seed: Math.floor(now) + j });
              }
            } else if (ev === "win") finishRef.current(g);
          }
          if (g.done) break;
        }
      }
      if (modeRef.current === "online") {
        // (reports go on after a local finish, so the table hears about the last treat)
        const n = net.current;
        const mine = g.p[n.me];
        if (n.rep) n.seen = followPartner(g, 1 - n.me, n.rep, Math.min(0.25, (now - n.repAt) / 1000), n.seen);
        if (now - n.sentAt > 1000 / LIVE_HZ) {
          n.sentAt = now;
          const inp = read()[n.me];
          sendRef.current({
            t: "live",
            d: { k: "p", gen: n.gen, ...poseOf(mine, inputToBits(inp)), o: g.falls, s: treatMask(g), n: g.lv.treats.length },
          });
        }
      }
      fx.current = fx.current.filter((f) => now - f.t < 900);
      if (now - hudAt > 200) {
        hudAt = now;
        setHud((h) => {
          const got = gotCount(g);
          const tm = Math.floor(g.t);
          return h.got === got && h.time === tm ? h : { got, time: tm };
        });
      }
      const c = cv.getContext("2d");
      if (!c) return;
      const w = cv.width / dpr;
      const h = cv.height / dpr;
      const live = g.p.filter((b) => b.out <= 0);
      const mid = live.length ? live.reduce((a, b) => a + b.x, 0) / live.length : 12;
      const span = live.length === 2 ? Math.abs(live[0].x - live[1].x) : 0;
      const v = makeView(w, h, mid, span);
      const vSky = makeView(w, h);
      // the backdrop fills the whole frame (cached per size and world)
      if (!skyCache.current || skyCache.current.w !== cv.width || skyCache.current.h !== cv.height || skyCache.current.world !== g.lv.world) {
        const sc = document.createElement("canvas");
        sc.width = cv.width;
        sc.height = cv.height;
        const sg = sc.getContext("2d");
        if (sg) {
          sg.scale(dpr, dpr);
          drawSky(sg, vSky, g.lv.world);
        }
        skyCache.current = { c: sc, w: cv.width, h: cv.height, world: g.lv.world };
      }
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.drawImage(skyCache.current.c, 0, 0);
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawBack(c, v, g.lv.world, now / 1000);
      drawLevel(c, g, v, pairRef.current, modeRef.current === "online" ? net.current.me : -1, now, fx.current, sq);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [screen, say, x, vel.sfx]);

  const setPad = (k: number, key: PadKey, on: boolean) => {
    const who = mode === "online" ? 0 : k;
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
  const pair = pairFor(lv.world);
  const names = x.who[PAIRS.indexOf(pair)];
  const padSet = (k: number, col: { core: string; glow: string }) => (
    <div className={s.padSet} style={{ ["--pc" as string]: col.core, ["--pg" as string]: col.glow }} aria-label={names[k]} role="group">
      <div className={s.padPair}>
        {padBtn(k, "left", x.left, <Arrow dir="l" />, "")}
        {padBtn(k, "right", x.right, <Arrow dir="r" />, "")}
      </div>
      <div className={s.padPair}>
        {padBtn(k, "down", x.slam, <Arrow dir="d" />, s.padSmall)}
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
    pads.current = [{ ...NO_INPUT }, { ...NO_INPUT }];
  };

  const worldOpen = (w: number) => unlocked(w * PER_WORLD);
  // the next level to play: the first open one not yet finished (the start card's Same device plays it)
  const nextLevel = Math.max(0, LEVELS.findIndex((l, i) => unlocked(i) && best[l.id] === undefined));
  const levelsScreen = (
    <div className={s.levels} data-world={world}>
      {screen === "play" && mode !== "online" && <VelvetQuit locale={locale} onClick={() => setScreen("levels")} />}
      {screen === "levels" && mode !== "online" && onlineMode(table, embedded, "online", o.online).length > 0 && (
        <div className={s.pairRow}>
          <PairStart locale={locale} table={table} name={gameName("seesaw", locale)} options={{ world: String(world + 1) }} onSame={() => start(nextLevel)} onJoined={() => toMode("online")} />
        </div>
      )}
      <div className={s.worldTabs} role="tablist" aria-label={x.levels}>
        {x.worlds.map((nm, w) => (
          <button key={nm} type="button" role="tab" aria-selected={world === w} className={s.worldTab} data-w={w} disabled={!worldOpen(w)} title={worldOpen(w) ? undefined : x.locked} onClick={() => setWorld(w)}>
            <span className={s.kicker}>{x.world(w + 1)}</span>
            <b>{nm}</b>
            <em>{worldOpen(w) ? `★ ${worldStars(w)}/${PER_WORLD * 3}` : "🔒"}</em>
            <PairPic pair={pairFor(w)} className={s.worldPair} />
          </button>
        ))}
      </div>
      <div className={s.levelsHead}>
        <div>
          <span className={s.kicker}>{x.world(world + 1)}</span>
          <h2 className={s.worldTitle}>{x.worlds[world]}</h2>
          <p className={s.intro}>{x.worldTag[world]}</p>
        </div>
        <span className={s.total}>
          <b>★</b> {x.starsOf(totalStars, LEVELS.length * 3)}
        </span>
      </div>
      <div className={s.pairs} role="group" aria-label={x.pair}>
        <span>{x.pair}</span>
        <button type="button" className={s.pairBtn} aria-pressed={pairPick === "auto"} onClick={() => pickPair("auto")}>
          <PairPic pair={PAIRS[world]} />
          {x.pairAuto}
        </button>
        {PAIRS.map((p, i) => (
          <button key={p} type="button" className={s.pairBtn} aria-pressed={pairPick === p} onClick={() => pickPair(p)}>
            <PairPic pair={p} />
            {x.pairs[i]}
          </button>
        ))}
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
      <p className={s.keys}>{x.keysDuo}</p>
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
        <span className={s.total} aria-label={`${x.treats}: ${hud.got}/${lv.treats.length}`}>
          <b>●</b> {hud.got}/{lv.treats.length}
        </span>
        <span className={s.clock}>{fmt(hud.time)}</span>
        {online && game.current && (
          <span className={`${s.hudBtn} ${s.switch}`}>
            <span style={{ background: me ? BLUE.core : PINK.core }} />
            {x.youAre(names[me])}
          </span>
        )}
        <button type="button" className={s.hudBtn} onClick={restart} aria-label={x.retry}>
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
                  <dt>{x.falls}</dt>
                  <dd>{done.falls}</dd>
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
          {online ? (
            <>
              <div className={s.padSet} style={{ ["--pc" as string]: me ? BLUE.core : PINK.core, ["--pg" as string]: me ? BLUE.glow : PINK.glow }}>
                <div className={s.padPair}>
                  {padBtn(0, "left", x.left, <Arrow dir="l" />, "")}
                  {padBtn(0, "right", x.right, <Arrow dir="r" />, "")}
                </div>
              </div>
              <div className={s.padSet} style={{ ["--pc" as string]: me ? BLUE.core : PINK.core, ["--pg" as string]: me ? BLUE.glow : PINK.glow }}>
                <div className={s.padPair}>
                  {padBtn(0, "down", x.slam, <Arrow dir="d" />, s.padSmall)}
                  {padBtn(0, "jump", x.jump, <Arrow dir="u" />, s.padJump)}
                </div>
              </div>
            </>
          ) : (
            <>
              {padSet(0, PINK)}
              {padSet(1, BLUE)}
            </>
          )}
        </div>
      )}
    </div>
  );

  return (
    <GameShell
      locale={locale}
      scene="seesaw"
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
      help={x.hints.seesaw}
      lesson={lesson}
      overlay={online ? <OnlineOverlay table={table} locale={locale} game="seesaw" intro={x.onlineIntro} look={velvetCss.online} /> : undefined}
      below={online ? <OnlineBar table={table} locale={locale} colors={[PINK.core, BLUE.core]} showTurn={false} coop /> : undefined}
      teach={
        !online && screen === "play" && !done
          ? {
              onClick: () => {
                const hint = x.hints[HINT_OF[idx]];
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
