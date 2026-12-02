"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard } from "../shared/GameShell";
import { CozyBar, CozyStart, CozyStat, cozyEnd, cz, Icon, ICONS, useCozy, useMenuPeek, CozyPeek, type PeekProps } from "../shared/cozy/Cozy";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, unlock } from "../shared/sfx";
import { ccSfx } from "./audio";
import { addFontCss } from "../shared/fontLink";
import { peekPlayLink, setPlayLink } from "../shared/playLink";
import { useEmbed } from "../shared/EmbedContext";
import { lockLandscape, TurnSideways } from "../shared/TurnSideways";
import { OnlineBar, OnlineOverlay, useOnlineClose } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { wantPost } from "@/lib/social";
import { useTable } from "../shared/useTable";
import { PairStart } from "../shared/velvet/PairStart";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { DRIP, gemMask, inDoor, joinGems, newGame, NO_INPUT, parse, restart as backToStart, starsOf, step, STEP, WICK, type Game, type Input, type Level } from "./engine";
import { bitsToInput, inputToBits, LIVE_HZ, type CcSnap, type Pose } from "./live";
import { drawBeam, drawLive, drawSky, drawStatic, drawThumb, DRIP_COL, friend, makeView, WICK_COL, type View } from "./draw";
import { LEVELS as RAW } from "./levels";
import { ccStrings } from "./strings";
import s from "./cindercove.module.css";

/**
 * Cinder Cove: a fire-and-water co-op platformer for two (Ahrefs US "fire and water game" 4.5K KD 56, 21 Nov 2026). Wick and
 * Drip each have their own pools, gems and door; plates, gates, glow bridges and steam vents make them help each other.
 * Two players on one keyboard (WASD + arrows) or one phone (a pad each, best on its side), or online, one friend each on their
 * own device (live.ts + the tables plugin). Own frame (Cozy kit): its own bar, start card, level list and end card.
 */
type Mode = "duo" | "online";
type Phase = "menu" | "levels" | "play";
type Net = { me: number; gen: number; rep: Pose | null; repAt: number; seenFalls: number; myFalls: number; sentAt: number };

const SAVE = "gl-cindercove";
const FONTS = "/fonts/applegame.css";
const LEVELS: Level[] = RAW.map((l) => parse(l.id, l.rows, l.par));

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
    c.height = 160;
    const g = c.getContext("2d");
    if (g) drawThumb(g, lv, 300, 160);
  }, [lv]);
  return <canvas ref={ref} className={s.thumb} aria-hidden="true" />;
}

/** The pair on the start card, drawn by the game's own art. */
function Hero() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    c.width = 220 * dpr;
    c.height = 120 * dpr;
    const g = c.getContext("2d");
    if (!g) return;
    let raf = 0;
    const draw = (now: number) => {
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, 220, 120);
      const lava = g.createLinearGradient(0, 100, 0, 120);
      lava.addColorStop(0, "#ffd060");
      lava.addColorStop(1, "#c43a1a");
      g.fillStyle = lava;
      g.fillRect(20, 104, 80, 10);
      const sea = g.createLinearGradient(0, 100, 0, 120);
      sea.addColorStop(0, "#b8f6ff");
      sea.addColorStop(1, "#14708f");
      g.fillStyle = sea;
      g.fillRect(120, 104, 80, 10);
      const body = (x: number, face: 1 | -1) => ({ x: x - 0.36, y: 3 - 0.86, vx: 0, vy: 0, ground: true, coyote: 0, buffer: 0, face, wasJump: false });
      friend(g, body(2, 1), WICK, 34, now, false, false);
      friend(g, body(4.4, -1), DRIP, 34, now, false, false);
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);
  return <canvas ref={ref} className={s.hero} aria-hidden="true" />;
}

export function CinderCove({ locale }: { locale: Locale }) {
  const x = ccStrings(locale);
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const ctl = useCozy();
  const [mode, setMode] = useState<Mode>("duo");
  const [phase, setPhase] = useState<Phase>("menu");
  const net = useRef<Net>({ me: 0, gen: 0, rep: null, repAt: 0, seenFalls: 0, myFalls: 0, sentAt: 0 });
  const [idx, setIdx] = useState(0);
  const [best, setBest] = useState<Record<string, number>>({});
  const [hud, setHud] = useState({ gems: 0, time: 0 });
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
  const pads = useRef<[Input, Input]>([{ ...NO_INPUT }, { ...NO_INPUT }]);
  const modeRef = useRef<Mode>("duo");
  const uprightRef = useRef(false);
  const view = useRef<View | null>(null);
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

  const lv = LEVELS[idx];
  const totalStars = useMemo(() => Object.values(best).reduce((a, b) => a + b, 0), [best]);
  const unlocked = (i: number) => i === 0 || best[LEVELS[i - 1].id] !== undefined;
  const online = mode === "online";
  uprightRef.current = coarse && !land;

  const start = useCallback(
    (i: number, onlineSeat?: number) => {
      unlock();
      setIdx(i);
      game.current = newGame(LEVELS[i]);
      if (onlineSeat !== undefined) game.current.only = onlineSeat;
      view.current = null;
      setEnd(null);
      setHud({ gems: 0, time: 0 });
      setPhase("play");
      setLesson(null);
      say("happy", i === 0 ? x.hopsStart : x.names[i]);
      pads.current = [{ ...NO_INPUT }, { ...NO_INPUT }];
      keys.current.clear();
    },
    [say, x],
  );

  const restart = useCallback(() => {
    if (!game.current || game.current.done) return;
    const g = game.current;
    // online: the level starts again for both friends (a way out when you're both stuck)
    if (modeRef.current === "online") {
      sendRef.current({ t: "live", d: { k: "go", lv: LEVELS.indexOf(g.lv), gen: net.current.gen } });
      return;
    }
    const deaths = g.deaths + 1;
    game.current = newGame(g.lv);
    game.current.deaths = deaths;
    setHud({ gems: 0, time: 0 });
  }, []);

  /* ---------------- online: one friend each ---------------- */
  const onSnap = useRef<(d: CcSnap) => void>(() => undefined);
  const table = useTable({ game: "cindercove", locale, onLive: (d) => onSnap.current(d as CcSnap) });
  const sendRef = useRef(table.send);
  sendRef.current = table.send;
  const round = useOnlineRound({
    table,
    locale,
    game: "cindercove",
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
      difficulty: "cindercove-stars",
      board: Object.values(next).reduce((a, n) => a + n, 0),
      daily: null,
      practice: false,
    });
    setProfile(loadProfile());
    ccSfx.win();
    haptic(30);
    if (st === 3) particles.current?.fireworks();
    const all = LEVELS.every((l) => next[l.id] !== undefined);
    say("win", all && idx === LEVELS.length - 1 ? x.hopsAll : x.hopsWin);
    const i = LEVELS.indexOf(g.lv);
    const nextOpen = i + 1 < LEVELS.length;
    const isOnline = modeRef.current === "online";
    const got = g.got.filter(Boolean).length;
    setTimeout(
      () =>
        setEnd({
          result: "won",
          title: x.doneTitle,
          body: x.doneBody(st),
          stars: st,
          cells: [
            { label: x.time, value: fmt(g.t) },
            { label: x.gems, value: `${got}/${g.lv.gems.length}` },
            { label: x.falls, value: String(g.deaths) },
          ],
          xp: r?.xpGained ?? 0,
          hats: r?.newHats ?? [],
          leveled: r?.leveledUp ?? false,
          newBest: prev !== undefined && st > prev,
          primary: nextOpen
            ? { label: x.next, onClick: () => (isOnline ? goLevel(i + 1) : start(i + 1)) }
            : { label: x.levels, onClick: () => (isOnline ? goLevel(0) : (setEnd(null), setPhase("levels"))) },
          secondary: { label: x.again, onClick: () => (isOnline ? goLevel(i) : start(i)) },
        }),
      650,
    );
  };

  onSnap.current = (d) => {
    if (!d || d.k !== "s" || modeRef.current !== "online") return;
    const n = net.current;
    const seat = table.view?.you ?? 0;
    if (d.gen !== n.gen || !game.current || game.current.only !== seat) {
      // a new level at this table (the first one, or one either of you opened)
      net.current = { me: seat, gen: d.gen, rep: null, repAt: 0, seenFalls: 0, myFalls: 0, sentAt: 0 };
      start(d.lv, seat);
      return;
    }
    const g = game.current;
    const other = 1 - n.me;
    n.rep = d.p[other];
    n.repAt = performance.now();
    if ((d.o[other] ?? 0) > n.seenFalls) {
      // the partner fell: both go back to the start
      n.seenFalls = d.o[other];
      backToStart(g, other);
      ccSfx.fall(other);
      say("nervous", other === WICK ? x.hopsOuchWick : x.hopsOuchDrip);
    }
    joinGems(g, d.s);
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

  /** Phones play in full screen (asked from the tap itself), so both pads and the whole level fit. */
  const wantFull = () => {
    if (!coarse) return;
    if (!ctl.full) ctl.toggleFull();
    lockLandscape();
  };
  const playLevel = (i: number) => {
    wantFull();
    start(i);
  };
  const toMenu = () => {
    if (online) {
      table.leave();
      setMode("duo");
    }
    game.current = null;
    setEnd(null);
    setPhase("menu");
  };
  // the online card's × goes back to this game's own start card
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
    const GAME_KEYS = new Set(["KeyA", "KeyD", "KeyW", "ArrowLeft", "ArrowRight", "ArrowUp", "Space", "KeyR"]);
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
    const read = (): [Input, Input] => {
      const pa = pads.current[0];
      const pb = pads.current[1];
      const wasd: Input = { left: k.has("KeyA"), right: k.has("KeyD"), jump: k.has("KeyW") };
      const arrows: Input = { left: k.has("ArrowLeft"), right: k.has("ArrowRight"), jump: k.has("ArrowUp") };
      if (modeRef.current === "online") {
        const one: Input = { left: wasd.left || arrows.left || pa.left, right: wasd.right || arrows.right || pa.right, jump: wasd.jump || arrows.jump || k.has("Space") || pa.jump };
        const n = net.current;
        const partner = n.rep ? bitsToInput(n.rep.i) : NO_INPUT;
        return n.me === 0 ? [one, partner] : [partner, one];
      }
      return [
        { left: wasd.left || pa.left, right: wasd.right || pa.right, jump: wasd.jump || pa.jump },
        { left: arrows.left || pb.left, right: arrows.right || pb.right, jump: arrows.jump || k.has("Space") || pb.jump },
      ];
    };
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const g = game.current;
      if (!g) return;
      acc = Math.min(0.25, acc + (now - last) / 1000);
      last = now;
      // a phone held upright: two players on this phone wait behind the turn card
      if (uprightRef.current && modeRef.current !== "online") acc = 0;
      if (!g.done) {
        while (acc >= STEP) {
          acc -= STEP;
          step(g, read());
          for (const ev of g.events) {
            if (ev === "spark" || ev === "pearl") {
              if (ev === "spark") ccSfx.spark();
              else ccSfx.pearl();
              haptic(15);
              setQuip(x.hopsGem);
            } else if (ev === "ouchA" || ev === "ouchB") {
              if (modeRef.current === "online") net.current.myFalls++;
              ccSfx.fall(ev === "ouchA" ? 0 : 1);
              haptic(40);
              say("nervous", ev === "ouchA" ? x.hopsOuchWick : x.hopsOuchDrip);
            } else if (ev === "plate") ccSfx.plate();
            else if (ev === "steam") ccSfx.steam();
            else if (ev === "jumpA" || ev === "jumpB") ccSfx.jump(ev === "jumpA" ? 0 : 1);
            else if (ev === "landA" || ev === "landB") ccSfx.land();
            else if (ev === "win") finishRef.current(g);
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
          const kk = Math.hypot(dx, dy) > 3 ? 1 : 0.3;
          them.x += dx * kk;
          them.y += dy * kk;
          them.vx = n.rep.vx;
          them.vy = n.rep.vy;
          them.ground = !!n.rep.g;
          them.face = n.rep.f;
        }
        if (now - n.sentAt > 1000 / LIVE_HZ) {
          n.sentAt = now;
          const inp = read()[n.me];
          sendRef.current({
            t: "live",
            d: { k: "p", gen: n.gen, x: +mine.x.toFixed(3), y: +mine.y.toFixed(3), vx: +mine.vx.toFixed(2), vy: +mine.vy.toFixed(2), g: mine.ground ? 1 : 0, f: mine.face, i: inputToBits(inp), o: n.myFalls, s: gemMask(g), d: inDoor(g, n.me) ? 1 : 0 },
          });
        }
      }
      if (now - hudAt > 200) {
        hudAt = now;
        setHud((h) => {
          const gm = g.got.filter(Boolean).length;
          const tm = Math.floor(g.t);
          return h.gems === gm && h.time === tm ? h : { gems: gm, time: tm };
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
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawBeam(c, w, h, now);
      c.setTransform(1, 0, 0, 1, 0, 0);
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
      drawLive(c, g, v, now, modeRef.current === "online" ? net.current.me : -1);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [phase, say, x]);

  const setPad = (k: number, key: PadKey, on: boolean) => {
    const who = mode === "online" ? 0 : k;
    pads.current[who] = { ...pads.current[who], [key]: on };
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
  /** One friend's pad: arrows on the outer side, jump towards the middle (mirrored for the right-hand player). */
  const padSet = (k: number, who: string, col: { core: string; glow: string }, side: "l" | "r") => (
    <div className={s.padSet} data-side={side} style={{ ["--pc" as string]: col.core, ["--pg" as string]: col.glow }} role="group" aria-label={who}>
      <span className={s.padName}>{who}</span>
      <div className={s.padRow}>
        {padBtn(k, "left", x.left, "l")}
        {padBtn(k, "right", x.right, "r")}
        {padBtn(k, "jump", x.jump, "u", s.padJump)}
      </div>
    </div>
  );

  const endSkin = useMemo(() => cozyEnd({ kicker: x.worldName }), [x.worldName]);
  const onlineOk = onlineMode(table, embedded, "online", o.online).length > 0;
  const live = online && table.phase === "live";
  const showGame = phase === "play" && (!online || (live && !!game.current));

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
      <p className={s.keys}>
        {coarse ? x.touchTip : `${x.keysWick} · ${x.keysDrip}`}
      </p>
    </div>
  );

  /** Online: the level list as a strip under the table bar, so either of you can open another level. */
  const onlineLevels = live && game.current && (
    <div className={s.olLevels} role="group" aria-label={x.levels}>
      {LEVELS.map((l, i) => (
        <button key={l.id} type="button" className={s.olLevel} data-on={i === idx || undefined} onClick={() => i !== idx && goLevel(i)} aria-label={`${x.levelN(i + 1)}: ${x.names[i]}`}>
          {i + 1}
        </button>
      ))}
    </div>
  );

  const playScreen = (
    <>
      <div className={`${cz.body} ${s.field} ${cz.edgeField}`} data-land={coarse && land ? "1" : undefined}>
        <div className={s.stage} ref={stageRef}>
          <canvas ref={canvasRef} className={s.canvas} role="img" aria-label={x.title} />
          {showGame && coarse && land && (
            <>
              {padSet(online ? 0 : WICK, online ? (me === WICK ? x.wick : x.drip) : x.wick, online && me === DRIP ? DRIP_COL : WICK_COL, "l")}
              {!online && padSet(DRIP, x.drip, DRIP_COL, "r")}
            </>
          )}
        </div>
        {coarse && !land && (
          <TurnSideways locale={locale} name={x.title} waits={!online} look={{ bg: "linear-gradient(180deg, #111632, #28315e 60%, #3b3566)", ink: "#f4efe6", card: "#1c1a2a", line: "#ff9a4a", font: '"Lilita One", system-ui, sans-serif' }} />
        )}
      </div>
      {online && (
        <div className={cz.dock}>
          <div className={s.olDock}>
            {onlineLevels}
            <OnlineBar table={table} locale={locale} colors={[WICK_COL.core, DRIP_COL.core]} showTurn={false} coop />
          </div>
        </div>
      )}
    </>
  );

  // Menu lays the start card over the game; ✕ / Escape go back to it (Shoaib, 22 Nov 2026)
  const peek = useMenuPeek(phase === "play" && online, toMenu);
  // on one device Menu shows the level list over the level being played
  const levelsPeek = useMenuPeek(phase === "play" && !online, () => undefined);

  const pairOk = onlineOk && !online && phase === "menu";
  const startCard = (pk: PeekProps = {}) => (
    <CozyStart
      {...pk}
      locale={locale}
      kicker={`${x.worldName} · ★ ${totalStars}/${LEVELS.length * 3}`}
      title={x.title}
      blurb={x.tagline}
      hero={<Hero />}
      // both ways to play with a table code ready (the couples games' card, 26 Nov 2026); not over a round in progress
      extra={pairOk && !pk.onClose ? (
        <div className={s.pairBox}>
          <PairStart
            locale={locale}
            table={table}
            name={x.title}
            sameSub={x.twoSub}
            onSame={() => setPhase("levels")}
            onJoined={() => {
              game.current = null;
              net.current.gen = 0;
              setEnd(null);
              setMode("online");
              setPhase("play");
            }}
          />
        </div>
      ) : undefined}
      cards={
        pairOk && !pk.onClose
          ? [{ id: "race", icon: <Icon d={ICONS.users} />, title: o.postOpen, sub: o.postOpenBody, onClick: () => { wantPost("cindercove", 0); setPlayLink({ kind: "invite" }); playOnline(); } }]
          : [
              { id: "two", icon: <Icon d={ICONS.users} />, title: x.twoPlayers, sub: x.twoSub, onClick: () => setPhase("levels") },
              ...(onlineOk ? [{ id: "race", icon: <Icon d={ICONS.users} />, title: o.online, sub: x.onlineSub, badge: o.online, onClick: playOnline }] : []),
            ]
      }
      noPlay={pairOk && !pk.onClose}
      onPlay={() => setPhase("levels")}
    />
  );

  return (
    <GameShell
      locale={locale}
      scene="cindercove"
      modes={[{ id: mode, label: online ? o.online : x.twoPlayers }]}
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
      overlay={online && phase === "play" && table.phase !== "live" ? <OnlineOverlay table={table} locale={locale} game="cindercove" intro={x.onlineIntro} look={cz.online} /> : undefined}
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
                <CozyStat label={x.gems} value={`${hud.gems}/${lv.gems.length}`} />
                <CozyStat label={x.time} value={fmt(hud.time)} />
                {online && <CozyStat label={x.youAre(me === WICK ? x.wick : x.drip)} value={<i className={s.dot} style={{ background: me === WICK ? WICK_COL.core : DRIP_COL.core }} />} />}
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
