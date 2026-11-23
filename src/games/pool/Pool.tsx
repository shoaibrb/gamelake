"use client";

/**
 * Pool (8-ball), playtest build: vs Hops (Easy / Medium / Hard) or two players on one device.
 * Aim by dragging on the table (top view: the cue points at your finger; 3D view: drag sideways to turn),
 * fine-tune with the thin wheel, pull the power bar down and let go to shoot. Spin from the cue-ball button.
 */
import { peekPlayLink } from "../shared/playLink";
import { No3d } from "@/games/shared/No3d";
import { useCallback, useEffect, useRef, useState } from "react";
import { type Ball, R, MAX_SPEED, castAim, clone, simulate, strike, TABLE, HALF_L, HALF_W } from "./engine";
import { type Match, type Outcome, apply, groupOf, judge, left, newMatch, onEight, placeOk, targets } from "./rules";
import { decide, type Level } from "./ai";
import type { PoolScene, CamMode, ClothColor, TableSkin } from "./scene";
import { POOL_TIER_KEY } from "./tier";
import { tierFor } from "../shared/gpuTier";
import type { Locale } from "@/lib/i18n";
import { fill, poolStrings } from "./strings";
import { AudioMenu } from "../shared/AudioMenu";
import { HopChip } from "../shared/HopChip";
import { isMuted } from "../shared/sfx";
import { useAudioSync } from "../shared/useAudioSync";
import { GameShell } from "../shared/GameShell";
import type { Mood } from "../shared/Mascot";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import type { EndCard } from "../shared/GameShell";
import { OnlineBar, OnlineOverlay, useOnlineClose } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { useOnlineRound } from "../shared/useOnlineRound";
import { useEmbed } from "../shared/EmbedContext";
import type { PoolShot } from "../../../tables/src/plugins/pool";
import { clack, cueHit, pocketDrop, poolSound, thump, unlockAudio } from "./audio";
import { pct, useLoadProgress } from "../shared/loadProgress";
import s from "./pool.module.css";
import { TurnExit } from "../shared/TurnExit";
import { useTurnHeld } from "../shared/turnHold";

type Mode = { kind: "bot"; level: Level } | { kind: "two" } | { kind: "online" };
/** What the table sends (tables/src/plugins/pool.ts): the match, a shot counter and the last shot with the match before it. */
type PoolView = { m: Match; seq: number; last: null | { seat: number; shot: PoolShot; before: Match } };
type Phase = "menu" | "aim" | "roll" | "bot" | "wait" | "over";
type Hud = {
  phase: Phase;
  turn: 0 | 1;
  groups: Match["groups"];
  left: [number[], number[]];
  msg: string;
  inHand: boolean;
  power: number;
  side: number;
  top: number;
  view: CamMode;
  call: number;
  winner: 0 | 1 | null;
  why: string;
  pulling?: boolean;
  stats?: [Stat, Stat];
};

/** One player's game: shots taken, balls potted (fair shots only), fouls, most balls in one visit. */
type Stat = { shots: number; potted: number; fouls: number; run: number; best: number };
const freshStats = (): [Stat, Stat] => [
  { shots: 0, potted: 0, fouls: 0, run: 0, best: 0 },
  { shots: 0, potted: 0, fouls: 0, run: 0, best: 0 },
];

/** The table skin: the one you wear (Me → Rewards, once Pool is out), or ?skin= on the playtest page. */
function readSkin(): TableSkin {
  const ok = (v: unknown): v is TableSkin => v === "walnut" || v === "tournament" || v === "navy";
  try {
    const q = new URLSearchParams(location.search).get("skin");
    if (ok(q)) return q;
    const p = JSON.parse(localStorage.getItem("gl-profile") || "{}") as { eq?: { table?: string } };
    if (ok(p.eq?.table)) return p.eq.table;
  } catch {
    /* private mode */
  }
  return "walnut";
}

const FRAME_STEPS = 8; // record a frame every 8 ms of simulation
const GUIDE: Record<string, number> = { easy: 0.7, medium: 0.4, hard: 0.2, two: 0.4 };

const speedOf = (p: number) => 0.35 + (MAX_SPEED - 0.35) * Math.pow(p, 1.6);

const COLORS = ["#f2b705", "#1647a8", "#cf1f2b", "#4a2a83", "#ee6416", "#0d6e3a", "#7c1c22"];
const ballStyle = (id: number) => ({ ["--c" as string]: id === 8 ? "#121212" : COLORS[(id > 8 ? id - 9 : id - 1) % 7] });
function Mini({ id, big }: { id: number; big?: boolean }) {
  return (
    <i className={`${s.mini} ${id > 8 ? s.miniStripe : ""} ${id === 8 ? s.miniEight : ""} ${big ? s.miniBig : ""}`} style={ballStyle(id)}>
      <b>{id}</b>
    </i>
  );
}

/** The HUD's room on each side, so the top view fits the table between the bars. */
function fitHud(sc: { setInsets: (t: number, r: number, b: number, l: number) => void }, el?: HTMLElement | null) {
  const w = el?.clientWidth || window.innerWidth;
  const h = el?.clientHeight || window.innerHeight;
  const ins =
    h <= 480 && w > h * 1.3 ? [46, 60, 30, 42]
    // narrow frames: the tools top right above the players, Hops' chip and the fine-aim strip at the bottom
    : w <= 560 ? [100, 50, 64, 28]
    : w <= 820 ? [116, 66, 68, 48]
    : [74, 68, 62, 46];
  let [t, , b] = ins;
  const [, r, , l] = ins;
  // full screen on a phone pushes the players and the bottom row in from the notch and the home bar: keep the table clear of them
  const box = el?.getBoundingClientRect();
  const wrap = el?.parentElement;
  if (box && box.height && wrap) {
    const hud = wrap.querySelector<HTMLElement>("[data-pool-hud]")?.getBoundingClientRect();
    if (hud && hud.height) t = Math.max(t, hud.bottom - box.top + 8);
    const low = wrap.querySelector<HTMLElement>(`.${s.hopChip}`)?.getBoundingClientRect();
    if (low && low.height && w <= 820) b = Math.max(b, box.bottom - low.top + 8);
  }
  sc.setInsets(t, r, b, l);
}

/**
 * A wide frame on a computer: as tall as the table needs at this width (plus the HUD), never taller, so there are no empty
 * bands above and below the table (Shoaib, 17 Nov). Phones, full screen and our own full screen keep the CSS height.
 */
function fitFrame(wrap: HTMLElement | null) {
  if (!wrap) return;
  const w = wrap.clientWidth;
  const free = document.documentElement.classList.contains("gl-full") || wrap.matches("[data-own-full]");
  if (free || w < 640 || window.innerHeight < 500) {
    wrap.style.height = "";
    return;
  }
  const table = 1.69; // the table's outside, long side over short side
  const ideal = (w - 46 - 68) / table + 74 + 62;
  wrap.style.height = `${Math.round(Math.max(420, Math.min(window.innerHeight - 150, ideal)))}px`;
}

/** The ball in hand has been put down: remember where (an online shot carries it) and play on. */
function dropHand(st: { m: Match; placed: null | { x: number; y: number } }) {
  const c = st.m.balls.find((b) => b.id === 0)!;
  st.placed = { x: c.x, y: c.y };
  st.m = { ...st.m, inHand: null };
}
function remaining(m: Match): [number[], number[]] {
  const out: [number[], number[]] = [[], []];
  for (const who of [0, 1] as const) {
    const g = m.groups[who];
    out[who] = g ? left(m, g) : [];
  }
  return out;
}

const CLOTH_SWATCH: Record<ClothColor, string> = { green: "#1f6b3f", blue: "#1d5b8f", red: "#7a1f2b", charcoal: "#3b3f46" };



const NO_MUSIC = () => {};

export default function Pool({ locale = "en" }: { locale?: Locale }) {
  const t = poolStrings[locale] ?? poolStrings.en;
  const [no3d, setNo3d] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<PoolScene | null>(null);
  const [ready, setReady] = useState(false);
  // Break pressed before the 3D code is in: it breaks as soon as it is (the button shows how much has arrived)
  const [queued, setQueued] = useState(false);
  const loadFrac = useLoadProgress({ game: "pool", on: !ready });
  const [mode, setMode] = useState<Mode>({ kind: "bot", level: "medium" });
  const [cloth, setCloth] = useState<ClothColor>("green");
  const clothRef = useRef(cloth);
  clothRef.current = cloth;
  // the site's sound switch (off until the player turns it on), changed from the sound card in the bar
  const [sound, setSound] = useState(false);
  const syncSound = useCallback((muted: boolean) => setSound(!muted), []);
  useAudioSync(syncSound, NO_MUSIC);
  useEffect(() => setSound(!isMuted()), []);
  const [mood, setMood] = useState<Mood>("happy");
  const [quip, setQuip] = useState("");
  const [profile, setProfile] = useState<Profile | null>(null);
  const [lesson, setLesson] = useState<string | null>(null);
  useEffect(() => setProfile(loadProfile()), []);
  const [spinOpen, setSpinOpen] = useState(false);
  const [full, setFull] = useState(false);
  const [potted, setPotted] = useState<number[]>([]);
  const tableRef = useRef<ReturnType<typeof useTable> | null>(null);
  /** a phone on its side (or any short, wide frame): the HUD moves to the edges so the table keeps its height */
  const [land, setLand] = useState(false);
  const fitHeight = () => fitFrame(wrapRef.current);
  const turn = useRef<{ ang: number; p: { x: number; y: number }; moved: boolean } | null>(null);
  const [hud, setHud] = useState<Hud>({
    phase: "menu",
    turn: 0,
    groups: [null, null],
    left: [[], []],
    msg: "",
    inHand: false,
    power: 0,
    side: 0,
    top: 0,
    view: "top",
    call: -1,
    winner: null,
    why: "",
  });

  // the game, outside React (the loop reads and writes it every frame)
  const g = useRef({
    m: newMatch(1),
    mode: { kind: "bot", level: "medium" } as Mode,
    phase: "menu" as Phase,
    angle: 0,
    power: 0,
    side: 0,
    top: 0,
    view: "top" as CamMode,
    frames: [] as Float32Array[],
    events: [] as NonNullable<ReturnType<typeof simulate>["events"]>,
    evAt: 0,
    t0: 0,
    play: 0,
    after: [] as Ball[],
    outcome: null as Outcome | null,
    call: -1,
    dragging: null as null | "aim" | "cue" | "fine" | "pull" | "pending",
    /** where a pull started: distance behind the ball along the cue (top view) or the screen y (3D) */
    pullFrom: 0,
    downX: 0,
    downY: 0,
    lastX: 0,
    lastY: 0,
    msgTimer: 0,
    botTimer: 0 as unknown as ReturnType<typeof setTimeout>,
    botPlan: null as null | { angle: number; power: number; side: number; top: number; place?: { x: number; y: number }; call: number; t: number; from: number },
    lastT: 0,
    games: 0,
    ff: false,
    stats: freshStats(),
    /** online: the seat this browser holds, the table's shot counter we've played up to, the names round the table */
    you: 0,
    seq: -1,
    names: ["", ""] as string[],
    /** online: the table's match after the shot that is rolling now (taken as the truth when it stops) */
    truth: null as Match | null,
    /** online: the seq our shot in flight was played from (-1 = none) */
    at: -1,
    /** online: where the ball in hand was put before this shot (sent with it) */
    placed: null as null | { x: number; y: number },
  });

  const cueBall = () => g.current.m.balls.find((b) => b.id === 0)!;
  /**
   * The camera while it isn't your aim: the top view in 2D, and in 3D a high view over the table from the cue ball's side
   * (22 Nov 2026, Shoaib: in 3D the view jumped to 2D for every turn of Hops or the other player and back).
   */
  const restCam = (sc: PoolScene) => {
    const st = g.current;
    if (st.view === "top" || st.phase === "menu" || st.phase === "over") {
      sc.setCamera("top");
      return;
    }
    const c = st.m.balls.find((b) => b.id === 0);
    const x = c?.x ?? 0;
    const y = c?.y ?? 0;
    const n = Math.hypot(x, y);
    sc.setCamera("watch", { x, y, dx: n > 0.05 ? -x / n : 1, dy: n > 0.05 ? -y / n : 0 });
  };

  const human = useCallback(() => {
    const st = g.current;
    return st.mode.kind === "two" || (st.mode.kind === "online" ? st.m.turn === st.you && st.at < 0 : st.m.turn === 0);
  }, []);

  const names = useCallback((who: 0 | 1) => {
    const st = g.current;
    if (st.mode.kind === "online") return who === st.you ? t.you : st.names[who] || fill(t.player, { n: who + 1 });
    return st.mode.kind === "two" ? fill(t.player, { n: who + 1 }) : who === 0 ? t.you : fill(t.hops, { level: t[st.mode.level] });
  }, []);

  const pushHud = useCallback((extra: Partial<Hud> = {}) => {
    const st = g.current;
    // the ball return keeps the order balls dropped in (a re-spotted 8 comes back out)
    const down = st.m.balls.filter((b) => b.id !== 0 && b.pocket >= 0).map((b) => b.id);
    setPotted((p) => {
      const kept = p.filter((id) => down.includes(id));
      const add = down.filter((id) => !kept.includes(id));
      return add.length || kept.length !== p.length ? [...kept, ...add] : p;
    });
    setHud((h) => ({
      ...h,
      phase: st.phase,
      turn: st.m.turn,
      groups: st.m.groups,
      left: remaining(st.m),
      inHand: !!st.m.inHand,
      power: st.power,
      side: st.side,
      top: st.top,
      view: st.view,
      call: st.call,
      ...extra,
    }));
  }, []);

  /** Work out the aim line and the called pocket from the current angle. */
  const aimInfo = useCallback(() => {
    const st = g.current;
    const cue = cueBall();
    const dx = Math.cos(st.angle);
    const dy = Math.sin(st.angle);
    const hit = castAim(st.m.balls, cue.x, cue.y, dx, dy, 0);
    const legalIds = targets(st.m);
    let call = -1;
    if (hit.kind === "ball" && hit.ball.id === 8 && onEight(st.m)) {
      // call the pocket the 8 is heading for
      let best = -2;
      TABLE.pockets.forEach((p, i) => {
        const vx = p.mx - hit.ball.x;
        const vy = p.my - hit.ball.y;
        const l = Math.hypot(vx, vy);
        const d = (vx * hit.ox + vy * hit.oy) / l;
        if (d > best) {
          best = d;
          call = i;
        }
      });
    }
    st.call = call;
    return { dx, dy, hit, legal: hit.kind === "ball" ? legalIds.includes(hit.ball.id) : true };
  }, []);

  const drawAim = useCallback(() => {
    const st = g.current;
    const sc = sceneRef.current;
    if (!sc) return;
    if (st.phase !== "aim" && st.phase !== "bot") {
      sc.hideCue();
      return;
    }
    const cue = cueBall();
    const a = aimInfo();
    const guide = st.mode.kind === "bot" ? GUIDE[st.mode.level] : GUIDE.two;
    const showGuide = st.phase === "aim";
    sc.setAim({
      x: cue.x,
      y: cue.y,
      dx: a.dx,
      dy: a.dy,
      hit: showGuide
        ? a.hit.kind === "ball"
          ? { gx: a.hit.gx, gy: a.hit.gy, ox: a.hit.ox, oy: a.hit.oy, cx: a.hit.cx, cy: a.hit.cy, legal: a.legal }
          : { gx: a.hit.gx, gy: a.hit.gy, rx: a.hit.rx, ry: a.hit.ry, legal: true }
        : null,
      guide,
      pull: st.power,
      side: st.side,
      top: st.top,
    });
    if (st.view === "aim") sc.setCamera("aim", { x: cue.x, y: cue.y, dx: a.dx, dy: a.dy });
  }, [aimInfo]);

  const say = useCallback(
    (msg: string, ms = 2600) => {
      const st = g.current;
      clearTimeout(st.msgTimer as unknown as number);
      pushHud({ msg });
      st.msgTimer = window.setTimeout(() => pushHud({ msg: "" }), ms) as unknown as number;
    },
    [pushHud],
  );

  /** Point the aim at the most natural target to start a turn (the easiest legal ball). */
  const autoAim = useCallback(() => {
    const st = g.current;
    const cue = cueBall();
    const legal = targets(st.m);
    let best = Infinity;
    for (const id of legal) {
      const b = st.m.balls.find((x) => x.id === id)!;
      const d = Math.hypot(b.x - cue.x, b.y - cue.y);
      if (d < best) {
        best = d;
        st.angle = Math.atan2(b.y - cue.y, b.x - cue.x);
      }
    }
    if (st.m.breakShot) st.angle = 0;
  }, []);

  const startTurn = useCallback(() => {
    const st = g.current;
    st.power = 0;
    st.side = 0;
    st.top = 0;
    autoAim();
    if (st.m.over) {
      st.phase = "over";
      const w = st.m.over.winner;
      const loser = names((1 - w) as 0 | 1);
      const why =
        st.m.over.why === "win"
          ? t.winWhy
          : st.m.over.why === "early8"
            ? fill(t.early8, { name: loser })
            : st.m.over.why === "foul8"
              ? fill(t.foul8, { name: loser })
              : fill(t.wrong8, { name: loser });
      sceneRef.current?.hideCue();
      sceneRef.current?.setCamera("top");
      pushHud({ winner: w, why, stats: [{ ...st.stats[0] }, { ...st.stats[1] }] });
      if (st.mode.kind === "bot") {
        const won = w === 0;
        const me = st.stats[0];
        const p = loadProfile();
        recordGame(p, { won, score: won ? Math.max(100, 1000 - me.shots * 15 + me.best * 40 - me.fouls * 50) : 0, difficulty: `pool-${(st.mode as { level: Level }).level}`, daily: null, practice: false });
        setProfile({ ...p });
        setMood(won ? "lost" : "win");
        setQuip(won ? t.youWin : fill(t.wins, { name: "Hops" }));
      }
      return;
    }
    if (human()) {
      st.phase = "aim";
      const sc = sceneRef.current;
      if (sc) sc.setCamera(st.view, { x: cueBall().x, y: cueBall().y, dx: Math.cos(st.angle), dy: Math.sin(st.angle) });
      drawAim();
      pushHud();
      if (st.m.inHand) say(st.m.inHand === "kitchen" ? t.inHandKitchen : t.inHand);
      else if (st.m.breakShot) say(t.breakTip);
    } else if (st.mode.kind === "online") {
      // the other player's turn: their shot arrives from the table and is replayed here
      st.phase = "wait";
      pushHud();
      if (sceneRef.current) restCam(sceneRef.current);
      drawAim();
    } else {
      st.phase = "bot";
      pushHud();
      if (sceneRef.current) restCam(sceneRef.current);
      // think on the next tick so the frame paints first
      st.botTimer = setTimeout(() => {
        const lvl = (st.mode as { level: Level }).level;
        const d = decide(st.m, lvl, st.m.seed * 977 + st.m.shots);
        if (d.place) {
          const cue = cueBall();
          cue.x = d.place.x;
          cue.y = d.place.y;
          cue.pocket = -1;
          st.m.inHand = null;
        }
        const target = Math.atan2(d.strike.dy, d.strike.dx);
        st.botPlan = {
          angle: target,
          power: Math.pow(Math.max(0, (d.strike.v - 0.35) / (MAX_SPEED - 0.35)), 1 / 1.6),
          side: d.strike.side,
          top: d.strike.top,
          call: d.call,
          t: 0,
          from: st.angle,
        };
      }, 450);
    }
  }, [autoAim, drawAim, human, pushHud, say, names]);

  /** Fire the shot: run the physics to the end, keep frames to play back. */
  const shoot = useCallback(
    (v: number, side: number, top: number, call: number, dir?: { dx: number; dy: number }) => {
      const st = g.current;
      // the exact unit vector struck with: online it is also what the table strikes with, so both rolls match
      const dx = dir ? dir.dx : Math.cos(st.angle);
      const dy = dir ? dir.dy : Math.sin(st.angle);
      if (st.mode.kind === "online" && !dir) {
        const c0 = st.m.balls.find((b) => b.id === 0)!;
        const place = st.m.inHand ? { x: c0.x, y: c0.y } : st.placed;
        const shot: PoolShot = { dx, dy, v, side, top, call, at: st.seq, ...(place ? { place } : {}) };
        tableRef.current?.send({ t: "move", m: shot });
        st.truth = null;
        st.at = st.seq;
      }
      if (!dir) st.placed = null;
      const balls = clone(st.m.balls);
      const cue = balls.find((b) => b.id === 0)!;
      strike(cue, { dx, dy, v, side, top });
      const frames: Float32Array[] = [];
      const snap = () => {
        const f = new Float32Array(16 * 6);
        for (const b of balls) {
          const o = b.id * 6;
          f[o] = b.x;
          f[o + 1] = b.y;
          f[o + 2] = b.wx;
          f[o + 3] = b.wy;
          f[o + 4] = b.wz;
          f[o + 5] = b.pocket;
        }
        frames.push(f);
      };
      snap();
      const res = simulate(balls, 40000, snap, FRAME_STEPS);
      st.frames = frames;
      st.events = res.events;
      st.evAt = 0;
      st.after = balls;
      st.outcome = judge(st.m, balls, res.events, call);
      st.t0 = performance.now();
      st.play = 0;
      st.phase = "roll";
      st.power = 0;
      cueHit(Math.min(1, v / MAX_SPEED));
      sceneRef.current?.hideCue();
      if (st.view === "aim") sceneRef.current?.setCamera("watch", { x: cue.x, y: cue.y, dx, dy });
      pushHud({ msg: "" });
    },
    [pushHud],
  );

  const finishShot = useCallback(() => {
    const st = g.current;
    const o = st.outcome!;
    const before = st.m;
    st.m = apply(before, st.after, o);
    if (st.mode.kind === "online" && st.truth) {
      st.m = st.truth;
      st.truth = null;
    }
    sceneRef.current?.setBalls(st.m.balls, 0);
    // the end card's numbers
    const me = st.stats[before.turn];
    me.shots++;
    if (o.foul) {
      me.fouls++;
      me.run = 0;
    } else {
      me.potted += o.potted.length;
      me.run += o.potted.length;
      me.best = Math.max(me.best, me.run);
    }
    if (st.m.turn !== before.turn) me.run = 0;
    const who = names(before.turn);
    if (o.end) {
      // startTurn shows the end
    } else if (o.foul) {
      const why =
        o.foul === "scratch"
          ? t.foulScratch
          : o.foul === "nohit"
            ? t.foulNoHit
            : o.foul === "wrongfirst"
              ? t.foulWrong
              : o.foul === "norail"
                ? t.foulNoRail
                : t.foulOff;
      say(fill(t.foul, { why, name: names(st.m.turn) }), 3200);
    } else if (o.assigned) {
      const gg = st.m.groups[before.turn];
      const grp = gg === "solids" ? t.solids : t.stripes;
      say(st.mode.kind === "bot" && before.turn === 0 ? fill(t.youAre, { group: grp }) : fill(t.isGroup, { name: who, group: grp }));
    } else if (o.respotted8) say(t.spot8);
    else if (st.m.turn === before.turn && o.potted.length) say(o.potted.length > 1 ? t.great : t.nice, 1400);
    else if (st.m.turn !== before.turn) say(fill(t.turnOf, { name: names(st.m.turn) }), 1600);
    if (o.end) st.games++;
    startTurn();
  }, [names, say, startTurn]);

  // the loop
  useEffect(() => {
    let raf = 0;
    let alive = true;
    let sc: PoolScene | null = null;
    const phone = window.matchMedia("(pointer: coarse)").matches;
    import("./scene").then(({ PoolScene }) => {
      if (!alive || !canvasRef.current) return;
      try {
        sc = new PoolScene(canvasRef.current, { phone, cloth, tier: tierFor(POOL_TIER_KEY, phone) });
      } catch {
        setNo3d(true); // WebGL couldn't start (GPU off or blocked, too many 3D tabs)
        return;
      }
      sc.setSkin(readSkin());
      sc.setCloth(clothRef.current); // picked on the start card while the scene was loading
      sceneRef.current = sc;
      sc.resize();
      fitHud(sc, canvasRef.current);
      setLand(canvasRef.current.clientHeight <= 480 && canvasRef.current.clientWidth > canvasRef.current.clientHeight * 1.3);
      sc.setBalls(g.current.m.balls, 0);
      sc.setCamera("top");
      sc.render(0, true);
      setReady(true);
      const loop = (now: number) => {
        if (!alive || !sc) return;
        const st = g.current;
        const dt = Math.min(0.05, (now - (st.lastT || now)) / 1000);
        st.lastT = now;
        if (st.phase === "roll") {
          const speed = st.ff ? 3 : 1;
          // playback keeps its own clock so fast forward speeds it up without a jump
          st.play += dt * 1000 * speed;
          const elapsed = st.play / 1000;
          const idx = Math.max(0, Math.min(st.frames.length - 1, Math.floor((elapsed * 1000) / FRAME_STEPS)));
          const f = st.frames[idx];
          const tmp: Ball[] = st.m.balls.map((b) => {
            const o = b.id * 6;
            return { ...b, x: f[o], y: f[o + 1], wx: f[o + 2], wy: f[o + 3], wz: f[o + 4], pocket: f[o + 5], vx: 0, vy: 0 };
          });
          sc.setBalls(tmp, dt * speed);
          // sounds as their moment passes
          const step = elapsed * 1000;
          while (st.evAt < st.events.length && (st.events[st.evAt].t ?? 0) <= step) {
            const e = st.events[st.evAt++];
            if (e.k === "ball") clack(e.v);
            else if (e.k === "cush") thump(e.v);
            else if (e.k === "pot") pocketDrop();
          }
          if (idx >= st.frames.length - 1) {
            st.ff = false;
            finishShot();
          }
        } else if (st.phase === "bot" && st.botPlan) {
          // Hops lines up, pulls back and shoots
          const p = st.botPlan;
          p.t += dt;
          let da = p.angle - p.from;
          while (da > Math.PI) da -= Math.PI * 2;
          while (da < -Math.PI) da += Math.PI * 2;
          const k = Math.min(1, p.t / 0.9);
          const e = k * k * (3 - 2 * k);
          st.angle = p.from + da * e;
          st.side = p.side;
          st.top = p.top;
          st.power = p.t > 1.0 ? Math.min(p.power, (p.t - 1.0) * 1.6) : 0;
          drawAim();
          if (p.t > 1.0 + p.power / 1.6 + 0.25) {
            st.botPlan = null;
            shoot(speedOf(p.power), p.side, p.top, p.call);
          }
        }
        sc.render(dt);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    });
    const ro = new ResizeObserver(() => {
      fitHeight();
      const s2 = sceneRef.current;
      if (!s2) return;
      s2.resize();
      fitHud(s2, canvasRef.current);
      const c = canvasRef.current;
      if (c) setLand(c.clientHeight <= 480 && c.clientWidth > c.clientHeight * 1.3);
      const st = g.current;
      if (st.view === "aim" && st.phase === "aim") drawAim();
      else if (st.phase !== "roll") restCam(s2); // a rolling shot keeps its own view
    });
    if (wrapRef.current) ro.observe(wrapRef.current);
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      clearTimeout(g.current.botTimer);
      sc?.dispose();
      sceneRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // the players' row and Hops' chip come and go with the menu and move with full screen: fit the table between them again
  const inMenu = hud.phase === "menu";
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const sc = sceneRef.current;
      if (!sc) return;
      fitHud(sc, canvasRef.current);
      const st = g.current;
      if (st.view === "top" || (st.phase !== "aim" && st.phase !== "roll")) restCam(sc);
    });
    return () => cancelAnimationFrame(id);
  }, [inMenu, full, land]);

  useEffect(() => sceneRef.current?.setCloth(cloth), [cloth]);
  useEffect(() => poolSound(sound), [sound]);

  const newGame = useCallback(
    (md: Mode) => {
      unlockAudio();
      const st = g.current;
      clearTimeout(st.botTimer);
      st.botPlan = null;
      st.mode = md;
      st.stats = freshStats();
      setMode(md);
      // alternate who breaks
      st.m = newMatch(((Date.now() / 1000) | 0) ^ (st.games * 7919), (st.games % 2) as 0 | 1);
      const sc = sceneRef.current;
      sc?.resetBalls();
      sc?.setBalls(st.m.balls, 0);
      pushHud({ winner: null, why: "", msg: "" });
      startTurn();
    },
    [pushHud, startTurn],
  );

  // pointer: aim, place the cue ball
  const toNdc = (e: { clientX: number; clientY: number }) => {
    const r = canvasRef.current!.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * 2 - 1, y: -((e.clientY - r.top) / r.height) * 2 + 1 };
  };
  const onDown = (e: React.PointerEvent) => {
    const st = g.current;
    const sc = sceneRef.current;
    if (!sc || st.phase !== "aim") return;
    unlockAudio();
    setSpinOpen(false);
    (e.target as Element).setPointerCapture(e.pointerId);
    const n = toNdc(e);
    const p = sc.pick(n.x, n.y);
    st.lastX = e.clientX;
    st.lastY = e.clientY;
    const cue = cueBall();
    if (st.m.inHand && p && Math.hypot(p.x - cue.x, p.y - cue.y) < R * 3.2) {
      st.dragging = "cue";
      return;
    }
    if (st.m.inHand && p && st.view === "aim") {
      // 3D view: tap to place
      if (placeOk(st.m, p.x, p.y)) {
        cue.x = p.x;
        cue.y = p.y;
        sc.setBalls(st.m.balls, 0);
        drawAim();
      }
    }
    st.downX = e.clientX;
    st.downY = e.clientY;
    if (st.view === "top" && p) {
      // grabbing the cue behind the ball pulls it back; anywhere else aims
      const dx = Math.cos(st.angle);
      const dy = Math.sin(st.angle);
      const rx = p.x - cue.x;
      const ry = p.y - cue.y;
      const behind = -(rx * dx + ry * dy);
      const across = Math.abs(rx * dy - ry * dx);
      if (behind > R * 1.4 && behind < 1.2 && across < 0.06) {
        st.dragging = "pull";
        st.pullFrom = behind;
        st.power = 0;
        setHud((h) => ({ ...h, power: 0, pulling: true }));
        return;
      }
      // aiming turns the cue by how far the finger travels round the ball: touching never snaps it
      st.dragging = "aim";
      turn.current = { ang: Math.atan2(p.y - cue.y, p.x - cue.x), p, moved: false };
      return;
    }
    // 3D: the first few pixels decide: down = pull the cue back, sideways = turn
    st.dragging = "pending";
  };
  const onMove = (e: React.PointerEvent) => {
    const st = g.current;
    const sc = sceneRef.current;
    if (!sc || !st.dragging || st.phase !== "aim") return;
    const n = toNdc(e);
    const cue = cueBall();
    if (st.dragging === "cue") {
      const p = sc.pick(n.x, n.y);
      if (p) {
        const x = Math.max(-HALF_L + R, Math.min(HALF_L - R, p.x));
        const y = Math.max(-HALF_W + R, Math.min(HALF_W - R, p.y));
        if (placeOk(st.m, x, y)) {
          cue.x = x;
          cue.y = y;
          sc.setBalls(st.m.balls, 0);
          drawAim();
        }
      }
      return;
    }
    if (st.dragging === "pending") {
      const mx = e.clientX - st.downX;
      const my = e.clientY - st.downY;
      if (Math.hypot(mx, my) < 8) return;
      if (my > Math.abs(mx)) {
        st.dragging = "pull";
        st.pullFrom = st.downY;
        setHud((h) => ({ ...h, pulling: true }));
      } else st.dragging = "aim";
    }
    if (st.dragging === "pull") {
      if (st.view === "top") {
        const p = sc.pick(n.x, n.y);
        if (p) {
          const behind = -((p.x - cue.x) * Math.cos(st.angle) + (p.y - cue.y) * Math.sin(st.angle));
          st.power = Math.max(0, Math.min(1, (behind - st.pullFrom) / 0.45));
        }
      } else {
        const h = canvasRef.current?.clientHeight || 600;
        st.power = Math.max(0, Math.min(1, (e.clientY - st.pullFrom) / (h * 0.4)));
      }
      drawAim();
      setHud((hh) => ({ ...hh, power: st.power }));
      return;
    }
    if (st.view === "top") {
      const p = sc.pick(n.x, n.y);
      const t = turn.current;
      if (p && t) {
        if (Math.hypot(e.clientX - st.downX, e.clientY - st.downY) > 4) t.moved = true;
        const d = Math.hypot(p.x - cue.x, p.y - cue.y);
        const a = Math.atan2(p.y - cue.y, p.x - cue.x);
        let da = a - t.ang;
        if (da > Math.PI) da -= Math.PI * 2;
        if (da < -Math.PI) da += Math.PI * 2;
        t.ang = a;
        // close to the ball a small move is a big angle: slow it down there
        if (d > R * 1.5) st.angle += da * Math.min(1, Math.max(0.2, d / 0.6));
      }
    } else {
      const dxp = e.clientX - st.lastX;
      st.angle -= dxp * 0.0035;
    }
    st.lastX = e.clientX;
    st.lastY = e.clientY;
    drawAim();
  };
  const onUp = () => {
    const st = g.current;
    const was = st.dragging;
    st.dragging = null;
    const t = turn.current;
    turn.current = null;
    if (was === "aim" && t && !t.moved && st.view === "top") {
      // a tap on a ball aims straight at it
      const cue = cueBall();
      const hit = st.m.balls.find((b) => b.id !== 0 && b.pocket < 0 && Math.hypot(b.x - t.p.x, b.y - t.p.y) < R * 1.6);
      if (hit) {
        st.angle = Math.atan2(hit.y - cue.y, hit.x - cue.x);
        drawAim();
      }
    }
    if (was !== "pull") return;
    setHud((h) => ({ ...h, pulling: false }));
    if (st.phase === "aim" && st.power > 0.03) {
      if (st.m.inHand) dropHand(st);
      shoot(speedOf(st.power), st.side, st.top, st.call);
    } else {
      st.power = 0;
      drawAim();
      pushHud();
    }
  };

  // fine aim wheel
  const fineRef = useRef<{ x: number } | null>(null);
  const onFineDown = (e: React.PointerEvent) => {
    if (g.current.phase !== "aim") return;
    (e.target as Element).setPointerCapture(e.pointerId);
    fineRef.current = { x: e.clientX };
  };
  const onFineMove = (e: React.PointerEvent) => {
    if (!fineRef.current) return;
    const d = e.clientX - fineRef.current.x;
    fineRef.current.x = e.clientX;
    g.current.angle -= d * 0.0006;
    drawAim();
    const el = e.currentTarget as HTMLElement;
    el.style.backgroundPositionX = `${(parseFloat(el.style.backgroundPositionX || "0") + d) % 1000}px`;
  };
  const onFineUp = () => {
    fineRef.current = null;
  };

  // power bar: pull down, let go to shoot
  const powRef = useRef<{ y0: number; h: number } | null>(null);
  const onPowDown = (e: React.PointerEvent) => {
    const st = g.current;
    if (st.phase !== "aim") return;
    unlockAudio();
    (e.target as Element).setPointerCapture(e.pointerId);
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    powRef.current = { y0: r.top, h: r.height };
    st.power = 0;
    pushHud();
  };
  const onPowMove = (e: React.PointerEvent) => {
    const st = g.current;
    if (!powRef.current) return;
    const p = Math.max(0, Math.min(1, (e.clientY - powRef.current.y0) / powRef.current.h));
    st.power = p;
    drawAim();
    setHud((h) => ({ ...h, power: p }));
  };
  const onPowUp = () => {
    const st = g.current;
    if (!powRef.current) return;
    powRef.current = null;
    if (st.phase === "aim" && st.power > 0.02) {
      if (st.m.inHand) dropHand(st);
      shoot(speedOf(st.power), st.side, st.top, st.call);
    } else {
      st.power = 0;
      drawAim();
      pushHud();
    }
  };

  // keyboard: arrows aim (shift = fine), hold space for power, V view
  useEffect(() => {
    let charging = false;
    let t: number | null = null;
    const down = (e: KeyboardEvent) => {
      const st = g.current;
      if (st.phase !== "aim") return;
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        st.angle += (e.key === "ArrowLeft" ? 1 : -1) * (e.shiftKey ? 0.0015 : 0.012);
        drawAim();
        e.preventDefault();
      } else if (e.code === "Space") {
        e.preventDefault();
        if (!charging) {
          charging = true;
          const start = performance.now();
          const tick = () => {
            if (!charging) return;
            const k = ((performance.now() - start) / 1400) % 2;
            st.power = k <= 1 ? k : 2 - k;
            drawAim();
            setHud((h) => ({ ...h, power: st.power }));
            t = requestAnimationFrame(tick);
          };
          tick();
        }
      } else if (e.key === "v" || e.key === "V") toggleView();
    };
    const up = (e: KeyboardEvent) => {
      if (e.code !== "Space" || !charging) return;
      charging = false;
      if (t) cancelAnimationFrame(t);
      const st = g.current;
      if (st.phase === "aim" && st.power > 0.02) {
        if (st.m.inHand) dropHand(st);
        shoot(speedOf(st.power), st.side, st.top, st.call);
      }
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [drawAim, shoot]);

  const toggleView = () => {
    const st = g.current;
    st.view = st.view === "top" ? "aim" : "top";
    const sc = sceneRef.current;
    if (sc) {
      if (st.view === "aim" && st.phase === "aim") drawAim();
      else restCam(sc);
    }
    pushHud();
  };

  const setSpin = (e: React.PointerEvent) => {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    let x = ((e.clientX - r.left) / r.width) * 2 - 1;
    let y = -(((e.clientY - r.top) / r.height) * 2 - 1);
    const l = Math.hypot(x, y);
    if (l > 1) {
      x /= l;
      y /= l;
    }
    const st = g.current;
    st.side = x * 0.55;
    st.top = y * 0.55;
    drawAim();
    pushHud();
  };

  // full screen: the browser's own where it works, and always our own (the frame fixed over the whole page) so it
  // also works on phones that refuse it (iPhone Safari)
  const toggleFull = async () => {
    const next = !full;
    setFull(next);
    document.documentElement.classList.toggle(s.lock, next);
    try {
      if (next && !document.fullscreenElement) {
        await document.documentElement.requestFullscreen?.();
        if (touch) await (screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> }).lock?.("portrait").catch(() => {});
      }
      else if (!next && document.fullscreenElement) await document.exitFullscreen();
    } catch {
      /* not allowed: our own full screen still covers the page */
    }
  };
  useEffect(() => {
    // leaving the browser's full screen (Esc) leaves ours too
    const f = () => {
      if (!document.fullscreenElement) {
        setFull(false);
        document.documentElement.classList.remove(s.lock);
      }
    };
    document.addEventListener("fullscreenchange", f);
    return () => {
      document.removeEventListener("fullscreenchange", f);
      document.documentElement.classList.remove(s.lock);
    };
  }, []);

  useEffect(() => {
    if (!full) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !document.fullscreenElement) {
        setFull(false);
        document.documentElement.classList.remove(s.lock);
      }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [full]);

  // iOS: a held finger on the table or a bar must not start the magnifier or a selection (buttons still click)
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const stop = (e: TouchEvent) => {
      if (!(e.target as Element).closest("button, a, input")) e.preventDefault();
    };
    el.addEventListener("touchstart", stop, { passive: false });
    return () => el.removeEventListener("touchstart", stop);
  }, []);

  // phones play upright (Shoaib, 17 Nov: sideways the table was small next to other pool games): a touch screen held on its side
  // gets a card asking to turn it back; full screen also locks the screen upright where the browser allows it
  const [touch, setTouch] = useState(false);
  useEffect(() => setTouch(window.matchMedia("(pointer: coarse)").matches), []);
  const sideways = land && touch;
  const turnHeld = useTurnHeld();

  const share = async () => {
    const text = hud.winner === 0 && mode.kind === "bot" ? t.shareWin : t.shareText;
    try {
      if (navigator.share) await navigator.share({ title: t.title, text, url: location.href });
      else {
        await navigator.clipboard.writeText(`${text} ${location.href}`);
        say(t.copied, 1600);
      }
    } catch {
      /* closed the share sheet */
    }
  };

  // ---- online 1v1: the table owns the match (tables/src/plugins/pool.ts) ------------------------------------------------
  const embedded = !!useEmbed();
  const o = onlineStrings[locale];
  const [end, setEnd] = useState<EndCard | null>(null);
  const table = useTable({
    game: "pool",
    locale,
    onNoOpponent: () => {
      // nobody came: Hops plays (the table seats him), nothing to do here
    },
  });
  tableRef.current = table;
  const online = mode.kind === "online";
  const round = useOnlineRound({
    table,
    locale,
    game: "pool",
    active: online,
    profile,
    setProfile: (p) => setProfile(p),
    setEnd,
    say: (md, text) => {
      setMood(md);
      setQuip(text);
    },
  });
  const tv = online ? round.view : null;
  const gv = tv?.g as PoolView | undefined;
  useEffect(() => {
    const st = g.current;
    if (!online || !tv) return;
    st.you = tv.you;
    st.names = [0, 1].map((i) => round.nameOf(i));
  });
  // The Online tile shows the online card at once, and a table can be joined from that card (Quick match, a code) without
  // the Find game button: put the game itself into online mode whenever the page is, or it keeps playing Hops locally
  // (Hops took the other seat's shots here and ours were never sent to the table).
  useEffect(() => {
    if (online && g.current.mode.kind !== "online") goOnline();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online]);
  useEffect(() => {
    if (!online || !gv || !tv) return;
    const st = g.current;
    if (st.mode.kind !== "online") goOnline();
    st.you = tv.you;
    st.names = [0, 1].map((i) => round.nameOf(i));
    const sc = sceneRef.current;
    if (gv.seq === 0 || gv.seq < st.seq || st.seq < 0 || gv.seq > st.seq + 1 || (gv.seq === st.seq + 1 && !gv.last)) {
      // a new game at the table, we just sat down, or we missed a step: take the table's match as it is
      st.m = gv.m;
      st.seq = gv.seq;
      st.at = -1;
      st.placed = null;
      st.truth = null;
      st.stats = freshStats();
      setEnd(null);
      sc?.resetBalls();
      sc?.setBalls(st.m.balls, 0);
      pushHud({ winner: null, why: "", msg: "" });
      startTurn();
      return;
    }
    if (gv.seq === st.seq) return;
    const last = gv.last!;
    if (st.at >= 0 && st.at === st.seq && last.seat === st.you && last.shot.at === st.at) {
      // our own shot came back: take the table's match when it stops rolling
      st.seq = gv.seq;
      st.at = -1;
      if (st.phase === "roll") st.truth = gv.m;
      else {
        st.m = gv.m;
        sc?.setBalls(st.m.balls, 0);
        startTurn();
      }
      return;
    }
    // a shot we didn't play here (the other player's, or one the table played for a seat that ran out of time,
    // which also voids a shot of ours still on its way): replay it from the match before it
    st.at = -1;
    const { shot, before } = last;
    st.m = { ...before, balls: clone(before.balls) };
    if (before.inHand && shot.place) {
      const c = st.m.balls.find((b) => b.id === 0)!;
      c.x = shot.place.x;
      c.y = shot.place.y;
      c.pocket = -1;
    }
    st.seq = gv.seq;
    st.angle = Math.atan2(shot.dy, shot.dx);
    sc?.setBalls(st.m.balls, 0);
    shoot(shot.v, shot.side, shot.top, shot.call, { dx: shot.dx, dy: shot.dy });
    st.truth = gv.m;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, gv?.seq, tv?.round]);
  // a link from Together (?play=…): the Online tile, which shows the online card at once
  useEffect(() => {
    if (!table.available || embedded || !peekPlayLink()) return;
    setMode({ kind: "online" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table.available]);
  // opened from an invite link: straight to that table
  useEffect(() => {
    const code = new URLSearchParams(location.search).get("table");
    if (!code) return;
    goOnline();
    void table.join(code.toUpperCase());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const goOnline = () => {
    const st = g.current;
    clearTimeout(st.botTimer);
    st.botPlan = null;
    st.mode = { kind: "online" };
    st.seq = -1;
    st.phase = "wait";
    setMode({ kind: "online" });
    pushHud({ phase: "wait", winner: null, why: "", msg: "" });
  };
  const breakNow = () => (mode.kind === "online" ? goOnline() : newGame(mode));
  const breakRef = useRef(breakNow);
  breakRef.current = breakNow;
  useEffect(() => {
    if (ready && queued) {
      setQueued(false);
      breakRef.current();
    }
  }, [ready, queued]);
  const leaveOnline = () => {
    table.leave();
    setEnd(null);
    const st = g.current;
    st.mode = { kind: "bot", level: "medium" };
    st.phase = "menu";
    setMode({ kind: "bot", level: "medium" });
    pushHud({ phase: "menu" });
  };
  // the online card's × goes back to the start screen
  useOnlineClose(leaveOnline);

  const teach = () => {
    const st = g.current;
    if (st.phase !== "aim" || st.m.inHand) return;
    const d = decide(st.m, "hard", st.m.seed * 131 + st.m.shots);
    st.angle = Math.atan2(d.strike.dy, d.strike.dx);
    st.side = d.strike.side;
    st.top = d.strike.top;
    drawAim();
    pushHud();
    setMood("think");
    setQuip(t.teach);
    setLesson(t.teach);
  };

  const myTurn = hud.phase === "aim";
  const plate = (who: 0 | 1) => {
    const grp = hud.groups[who];
    const ids = grp === "solids" ? [1, 2, 3, 4, 5, 6, 7] : grp === "stripes" ? [9, 10, 11, 12, 13, 14, 15] : [];
    const on8 = !!grp && hud.left[who].length === 0;
    const active = hud.turn === who && hud.phase !== "over" && hud.phase !== "menu";
    const name = names(who);
    return (
      <div className={`${s.plate} ${who === 1 ? s.plateR : ""} ${active ? s.plateOn : ""}`}>
        <span className={`${s.avatar} ${who === 1 ? s.avatarB : ""}`}>{name.charAt(0)}</span>
        <span className={s.plateBody}>
          <span className={s.plateName}>{name}</span>
          <span className={s.slots}>
            {on8 ? (
              <Mini id={8} />
            ) : ids.length ? (
              ids.map((id) => (hud.left[who].includes(id) ? <Mini key={id} id={id} /> : <i key={id} className={s.slot} />))
            ) : (
              Array.from({ length: 7 }, (_, k) => <i key={k} className={s.slot} />)
            )}
          </span>
        </span>
      </div>
    );
  };

  return (
    <GameShell
      locale={locale}
      scene="pool"
      modes={[{ id: "play", label: t.title }]}
      mode="play"
      onMode={() => {
        // the online card's ×: back to the start screen. Read the picked mode, not the game's: picking the Online tile on the
        // start screen shows the card before goOnline() runs, so the game itself still thinks it's against Hops
        if (online || g.current.mode.kind === "online") leaveOnline();
      }}
      hideModes
      stats={null}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      end={online ? end : null}
      help={t.help}
      lesson={online ? null : lesson}
      teach={!online && hud.phase === "aim" && !hud.inHand ? { onClick: teach } : null}
      overlay={
        online && !end && (!tv || tv.status !== "playing") ? (
          <div className={s.onlineWrap}>
            <button type="button" className={s.back} onClick={leaveOnline} aria-label={t.changeMode}>
              <BackIcon />
            </button>
            <OnlineOverlay table={table} locale={locale} game="pool" look={s.olLook} />
          </div>
        ) : undefined
      }
      below={online && tv ? <OnlineBar table={table} locale={locale} colors={["#e2b464", "#6fb7ff"]} /> : undefined}
      edge
      noCoach
      noAudio
      hopInside
    >
    <div ref={wrapRef} data-own-full={full || undefined} className={`${s.wrap} ${full ? s.full : ""} ${land ? s.land : ""} ${hud.phase === "menu" || hud.phase === "over" ? s.menuOn : ""}`} onContextMenu={(e) => e.preventDefault()}>
      <canvas ref={canvasRef} className={s.canvas} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} />
      {!ready && !no3d && hud.phase !== "menu" && <div className={s.loading}>{t.loading}</div>}
      {no3d && <No3d locale={locale} />}

      {/* top: the two players either side of the 8 */}
      <div className={s.hud} data-pool-hud>
        {hud.phase !== "menu" && (
          <>
            {plate(0)}
            <div className={s.vs}>
              <Mini id={8} big />
            </div>
            {plate(1)}
          </>
        )}
      </div>

      {/* top corners: Hops and Teach me, view, sound, full screen · spin */}
      <div className={s.tl}>
      <HopChip className={s.hopChip} />
      <div className={s.tools}>
        <button type="button" className={s.tool} onClick={toggleView} aria-label={hud.view === "top" ? t.view3d : t.viewTop} title={hud.view === "top" ? `${t.view3d} (V)` : `${t.viewTop} (V)`}>
          {hud.view === "top" ? "3D" : "2D"}
        </button>
        <AudioMenu locale={locale} className={s.tool} noMusic />
        <button type="button" className={s.tool} onClick={toggleFull} aria-label={full ? t.exitFull : t.fullScreen} title={full ? `${t.exitFull} (Esc)` : t.fullScreen}>
          <FullIcon on={full} />
        </button>
      </div>
      </div>
      <button type="button" className={s.spinBtn} onClick={() => setSpinOpen((v) => !v)} aria-label={t.spin} title={t.spin} disabled={!myTurn}>
        <span className={s.spinDot} style={{ left: `${50 + (hud.side / 0.55) * 38}%`, top: `${50 - (hud.top / 0.55) * 38}%` }} />
      </button>

      {hud.msg ? <div className={s.toast}>{hud.msg}</div> : hud.phase === "aim" && hud.call >= 0 ? <div className={s.toast}>{fill(t.calling, { pocket: t[`pocket${hud.call}` as "pocket0"] })}</div> : null}

      {/* left: the ball return, potted balls in the order they dropped */}
      <div className={s.chute} aria-label={t.potted}>
        <div className={s.chuteIn}>
          {potted.map((id) => (
            <Mini key={id} id={id} />
          ))}
        </div>
      </div>

      {/* right: power */}
      <div className={`${s.power} ${myTurn ? "" : s.off}`} onPointerDown={onPowDown} onPointerMove={onPowMove} onPointerUp={onPowUp} onPointerCancel={onPowUp} aria-label={t.power}>
        <div className={s.powTube}>
          <div className={s.powFill} style={{ height: `${hud.power * 100}%` }} />
          <div className={s.powTicks} />
          <div className={s.powCue} style={{ transform: `translateY(${hud.power * 100}%)` }} />
        </div>
        <span className={s.powPct}>{hud.power > 0.01 ? `${Math.round(hud.power * 100)}` : t.pull}</span>
      </div>

      {/* bottom: fine aim */}
      <div className={s.bottom}>
        <div className={`${s.fine} ${myTurn ? "" : s.off}`} onPointerDown={onFineDown} onPointerMove={onFineMove} onPointerUp={onFineUp} onPointerCancel={onFineUp} aria-label={t.fine} title={t.fine} />
        {hud.phase === "roll" && (
          <button type="button" className={s.ff} onClick={() => (g.current.ff = true)} aria-label={t.ff}>
            ⏩
          </button>
        )}
      </div>

      {spinOpen && myTurn && (
        <div className={s.spinPad}>
          <div className={s.spinBall} onPointerDown={setSpin} onPointerMove={(e) => e.buttons && setSpin(e)}>
            <span className={s.spinDot} style={{ left: `${50 + (hud.side / 0.55) * 42}%`, top: `${50 - (hud.top / 0.55) * 42}%` }} />
          </div>
          <div className={s.spinRow}>
            <button
              type="button"
              onClick={() => {
                g.current.side = 0;
                g.current.top = 0;
                drawAim();
                pushHud();
              }}
            >
              {t.spinCentre}
            </button>
            <button type="button" onClick={() => setSpinOpen(false)}>
              {t.spinDone}
            </button>
          </div>
          <p className={s.spinHint}>{t.spinHint}</p>
        </div>
      )}

      {sideways && !turnHeld && (
        <div className={s.turn} role="dialog" aria-label={t.turnTitle}>
          <svg viewBox="0 0 64 64" width="72" height="72" aria-hidden="true" className={s.turnIcon}>
            <rect x="20" y="8" width="24" height="44" rx="5" fill="none" stroke="currentColor" strokeWidth="3" />
            <circle cx="32" cy="46" r="2" fill="currentColor" />
            <path d="M8 34a24 24 0 0 1 10-20 M8 34l-3-6 M8 34l6-2" fill="none" stroke="#e2b464" strokeWidth="3" strokeLinecap="round" />
          </svg>
          <b>{t.turnTitle}</b>
          <span>{t.turnSub}</span>
          <TurnExit locale={locale} />
        </div>
      )}

      {/* the start card shows while the 3D code is still on its way (it was the first ~6 s on a slow phone);
          only Break waits for the table */}
      {hud.phase === "menu" && !no3d && (
        <div className={s.lobby}>
          <div className={s.lobbyIn}>
            <div className={s.lobbyHead}>
              <span className={s.kicker}>
                <Mini id={8} /> {t.kicker}
              </span>
              <h2 className={s.title}>{t.title}</h2>
              <p className={s.sub}>{t.sub}</p>
            </div>
            <div className={s.grow} />
            <div className={s.group}>
              <span className={s.label}>{t.opponent}</span>
              <div className={s.tiles}>
                <button type="button" className={`${s.tile} ${mode.kind === "bot" ? s.tileOn : ""}`} aria-pressed={mode.kind === "bot"} onClick={() => setMode({ kind: "bot", level: mode.kind === "bot" ? mode.level : "medium" })}>
                  <span className={s.tileIcon}><BotIcon /></span>
                  <span className={s.tileName}>{t.vsHops}</span>
                  <span className={s.tileSub}>{t.vsHopsSub}</span>
                </button>
                <button type="button" className={`${s.tile} ${mode.kind === "two" ? s.tileOn : ""}`} aria-pressed={mode.kind === "two"} onClick={() => setMode({ kind: "two" })}>
                  <span className={s.tileIcon}><TwoIcon /></span>
                  <span className={s.tileName}>{t.pass}</span>
                  <span className={s.tileSub}>{t.passSub}</span>
                </button>
              </div>
              {table.available && !embedded && (
                <button type="button" className={`${s.tile} ${s.tileWide} ${mode.kind === "online" ? s.tileOn : ""}`} aria-pressed={mode.kind === "online"} onClick={() => setMode({ kind: "online" })}>
                  <span className={s.tileIcon}><GlobeIcon /></span>
                  <span className={s.tileName}>{o.online}</span>
                  <span className={s.tileSub}>{t.onlineSub}</span>
                </button>
              )}
              {mode.kind === "bot" && (
                <div className={s.seg} role="group" aria-label={t.difficulty}>
                  {(["easy", "medium", "hard"] as Level[]).map((l) => (
                    <button key={l} type="button" className={mode.level === l ? s.segOn : ""} aria-pressed={mode.level === l} onClick={() => setMode({ kind: "bot", level: l })}>
                      {t[l]}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className={`${s.group} ${s.clothRow}`}>
              <span className={s.label}>{t.cloth}</span>
              <div className={s.swatches}>
                {(Object.keys(CLOTH_SWATCH) as ClothColor[]).map((c) => (
                  <button key={c} type="button" className={`${s.swatch} ${cloth === c ? s.on : ""}`} style={{ ["--sw" as string]: CLOTH_SWATCH[c] }} onClick={() => setCloth(c)} aria-label={t[`cloth${c[0].toUpperCase()}${c.slice(1)}` as "clothGreen"]} aria-pressed={cloth === c} />
                ))}
              </div>
            </div>
            <button
              type="button"
              className={`${s.play} ${ready ? "" : "gl-fill"}`}
              style={ready ? undefined : ({ "--p": loadFrac ?? 0 } as React.CSSProperties)}
              aria-busy={!ready || undefined}
              onClick={() => (ready ? breakNow() : setQueued(true))}
            >
              {ready ? (mode.kind === "online" ? t.findGame : t.break) : `${t.loading} ${pct(loadFrac)}`.trim()}
            </button>
          </div>
        </div>
      )}

      {hud.phase === "over" && hud.winner !== null && !online && (
        <div className={`${s.lobby} ${s.end}`}>
          <div className={s.lobbyIn}>
            <div className={s.endHead}>
              <span className={`${s.bigAv} ${hud.winner === 1 ? s.bigAvB : ""}`}>
                <CrownIcon />
                {names(hud.winner).charAt(0)}
              </span>
              <h2 className={s.title}>{mode.kind === "bot" && hud.winner === 0 ? t.youWin : fill(t.wins, { name: names(hud.winner) })}</h2>
              <p className={s.sub}>{hud.why}</p>
            </div>
            <div className={s.racks}>
              {([0, 1] as const).map((who) => {
                const grp = hud.groups[who];
                const ids = grp === "solids" ? [1, 2, 3, 4, 5, 6, 7] : grp === "stripes" ? [9, 10, 11, 12, 13, 14, 15] : [];
                return (
                  <div key={who} className={s.rack}>
                    <span className={`${s.avatar} ${who === 1 ? s.avatarB : ""}`}>{names(who).charAt(0)}</span>
                    <span className={s.rackName}>
                      {names(who)}
                      {grp ? ` · ${grp === "solids" ? t.solids : t.stripes}` : ""}
                    </span>
                    <span className={s.slots}>
                      {ids.map((id) => (hud.left[who].includes(id) ? <i key={id} className={s.slot} /> : <Mini key={id} id={id} />))}
                      {hud.winner === who && hud.why === t.winWhy && <Mini id={8} />}
                    </span>
                  </div>
                );
              })}
            </div>
            {hud.stats && (
              <div className={s.stats}>
                {(() => {
                  const st = hud.stats[mode.kind === "bot" ? 0 : hud.winner];
                  return (
                    [
                      [t.shots, st.shots],
                      [t.pottedStat, st.potted],
                      [t.fouls, st.fouls],
                      [t.bestRun, st.best],
                    ] as const
                  ).map(([k, v]) => (
                    <div key={k} className={s.stat}>
                      <b>{v}</b>
                      <span>{k}</span>
                    </div>
                  ));
                })()}
              </div>
            )}
            <div className={s.grow} />
            <button type="button" className={s.play} onClick={() => newGame(mode)}>
              <AgainIcon /> {t.rematch}
            </button>
            <div className={s.lobbyTools}>
              <button type="button" className={s.ghost} onClick={() => { g.current.phase = "menu"; pushHud({ phase: "menu" }); }}>
                {t.changeMode}
              </button>
              <button type="button" className={s.ghost} onClick={share}>
                <ShareIcon /> {t.share}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
    </GameShell>
  );
}

function FullIcon({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ verticalAlign: "-4px" }}>
      {on ? <path d="M9 4v5H4 M15 4v5h5 M9 20v-5H4 M15 20v-5h5" /> : <path d="M4 9V4h5 M20 9V4h-5 M4 15v5h5 M20 15v5h-5" />}
    </svg>
  );
}

const svgProps = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;
function BotIcon() {
  return (
    <svg {...svgProps} width="22" height="22">
      <rect x="5" y="8" width="14" height="11" rx="3" />
      <path d="M12 4v4" />
      <circle cx="9.5" cy="13" r="1.2" fill="currentColor" />
      <circle cx="14.5" cy="13" r="1.2" fill="currentColor" />
    </svg>
  );
}
function TwoIcon() {
  return (
    <svg {...svgProps} width="22" height="22">
      <circle cx="8" cy="8" r="3" />
      <circle cx="16" cy="8" r="3" />
      <path d="M3 20c0-3 2.5-5 5-5s5 2 5 5 M11 20c0-3 2.5-5 5-5s5 2 5 5" />
    </svg>
  );
}
function AgainIcon() {
  return (
    <svg {...svgProps} width="20" height="20">
      <path d="M4 12a8 8 0 1 0 2.4-5.7 M4 4v4h4" />
    </svg>
  );
}
function ShareIcon() {
  return (
    <svg {...svgProps} width="16" height="16">
      <path d="M12 3v12 M7 8l5-5 5 5 M5 14v5h14v-5" />
    </svg>
  );
}
function CrownIcon() {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" className={s.crown}>
      <path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z" fill="currentColor" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg {...svgProps} width="22" height="22">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18 M12 3c3 3.5 3 14.5 0 18 M12 3c-3 3.5-3 14.5 0 18" />
    </svg>
  );
}
function BackIcon() {
  return (
    <svg {...svgProps} width="20" height="20">
      <path d="M15 5l-7 7 7 7" />
    </svg>
  );
}
