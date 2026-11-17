"use client";

/**
 * Pool (8-ball), playtest build: vs Hops (Easy / Medium / Hard) or two players on one device.
 * Aim by dragging on the table (top view: the cue points at your finger; 3D view: drag sideways to turn),
 * fine-tune with the thin wheel, pull the power bar down and let go to shoot. Spin from the cue-ball button.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import { type Ball, R, MAX_SPEED, castAim, clone, simulate, strike, TABLE, HALF_L, HALF_W } from "./engine";
import { type Match, type Outcome, apply, groupOf, judge, left, newMatch, onEight, placeOk, targets } from "./rules";
import { decide, type Level } from "./ai";
import type { PoolScene, CamMode, ClothColor, TableSkin } from "./scene";
import { clack, cueHit, pocketDrop, poolSound, thump, unlockAudio } from "./audio";
import s from "./pool.module.css";

type Mode = { kind: "bot"; level: Level } | { kind: "two" };
type Phase = "menu" | "aim" | "roll" | "bot" | "over";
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
  if (h <= 480 && w > h * 1.3) sc.setInsets(46, 60, 30, 42);
  else if (w <= 560) sc.setInsets(56, 50, 58, 28);
  else if (w <= 820) sc.setInsets(76, 66, 60, 48);
  else sc.setInsets(74, 68, 62, 46);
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

const LEVEL_NAME: Record<Level, string> = { easy: "Easy", medium: "Medium", hard: "Hard" };

const POCKET_NAMES = ["bottom-left corner", "top-left corner", "bottom-right corner", "top-right corner", "bottom side", "top side"];

export default function Pool() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<PoolScene | null>(null);
  const [ready, setReady] = useState(false);
  const [mode, setMode] = useState<Mode>({ kind: "bot", level: "medium" });
  const [cloth, setCloth] = useState<ClothColor>("green");
  const [sound, setSound] = useState(true);
  const [spinOpen, setSpinOpen] = useState(false);
  const [full, setFull] = useState(false);
  const [potted, setPotted] = useState<number[]>([]);
  /** a phone on its side (or any short, wide frame): the HUD moves to the edges so the table keeps its height */
  const [land, setLand] = useState(false);
  const [fsHint, setFsHint] = useState(false);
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
  });

  const cueBall = () => g.current.m.balls.find((b) => b.id === 0)!;

  const human = useCallback(() => g.current.mode.kind === "two" || g.current.m.turn === 0, []);

  const names = useCallback((who: 0 | 1) => (g.current.mode.kind === "two" ? `Player ${who + 1}` : who === 0 ? "You" : `Hops · ${LEVEL_NAME[(g.current.mode as { level: Level }).level]}`), []);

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
    const guide = st.mode.kind === "two" ? GUIDE.two : GUIDE[st.mode.level];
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
          ? "8-ball in the called pocket"
          : st.m.over.why === "early8"
            ? `${loser} sank the 8 too early`
            : st.m.over.why === "foul8"
              ? `${loser} fouled on the 8`
              : `${loser} sank the 8 in the wrong pocket`;
      sceneRef.current?.hideCue();
      sceneRef.current?.setCamera("top");
      pushHud({ winner: w, why, stats: [{ ...st.stats[0] }, { ...st.stats[1] }] });
      return;
    }
    if (human()) {
      st.phase = "aim";
      const sc = sceneRef.current;
      if (sc) sc.setCamera(st.view, { x: cueBall().x, y: cueBall().y, dx: Math.cos(st.angle), dy: Math.sin(st.angle) });
      drawAim();
      pushHud();
      if (st.m.inHand) say(st.m.inHand === "kitchen" ? "Ball in hand behind the line: drag the cue ball" : "Ball in hand: drag the cue ball anywhere");
      else if (st.m.breakShot) say("Break! Pull the power bar right down for a big one");
    } else {
      st.phase = "bot";
      pushHud();
      sceneRef.current?.setCamera("top");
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
    (v: number, side: number, top: number, call: number) => {
      const st = g.current;
      const balls = clone(st.m.balls);
      const cue = balls.find((b) => b.id === 0)!;
      strike(cue, { dx: Math.cos(st.angle), dy: Math.sin(st.angle), v, side, top });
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
      if (st.view === "aim") sceneRef.current?.setCamera("watch", { x: cue.x, y: cue.y, dx: Math.cos(st.angle), dy: Math.sin(st.angle) });
      pushHud({ msg: "" });
    },
    [pushHud],
  );

  const finishShot = useCallback(() => {
    const st = g.current;
    const o = st.outcome!;
    const before = st.m;
    st.m = apply(before, st.after, o);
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
          ? "the cue ball went down"
          : o.foul === "nohit"
            ? "no ball was hit"
            : o.foul === "wrongfirst"
              ? "the wrong ball was hit first"
              : o.foul === "norail"
                ? "no ball touched a cushion after contact"
                : "a ball left the table";
      say(`Foul: ${why}. Ball in hand for ${names(st.m.turn)}`, 3200);
    } else if (o.assigned) {
      const gg = st.m.groups[before.turn];
      say(`${who} ${who === "You" ? "are" : "is"} ${gg}`);
    } else if (o.respotted8) say("The 8 went down on the break: it goes back on the spot");
    else if (st.m.turn === before.turn && o.potted.length) say(o.potted.length > 1 ? "Great shot!" : "Nice!", 1400);
    else if (st.m.turn !== before.turn) say(`${names(st.m.turn)}'s turn`, 1600);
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
      sc = new PoolScene(canvasRef.current, { phone, cloth });
      sc.setSkin(readSkin());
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
      const s2 = sceneRef.current;
      if (!s2) return;
      s2.resize();
      fitHud(s2, canvasRef.current);
      const c = canvasRef.current;
      if (c) setLand(c.clientHeight <= 480 && c.clientWidth > c.clientHeight * 1.3);
      const st = g.current;
      if (st.view === "top" || st.phase !== "aim") s2.setCamera("top");
      else drawAim();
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
      if (st.m.inHand) st.m = { ...st.m, inHand: null };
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
      if (st.m.inHand) st.m = { ...st.m, inHand: null };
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
        if (st.m.inHand) st.m = { ...st.m, inHand: null };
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
      if (st.view === "top" || st.phase !== "aim") sc.setCamera("top");
      else drawAim();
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
      if (next && !document.fullscreenElement) await document.documentElement.requestFullscreen?.();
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

  // turning a phone on its side: offer full screen once (a tap is needed to ask the browser)
  useEffect(() => {
    if (!land || full) return;
    setFsHint(true);
    const t = setTimeout(() => setFsHint(false), 7000);
    return () => clearTimeout(t);
  }, [land, full]);

  const share = async () => {
    const text = hud.winner === 0 && mode.kind === "bot" ? `I beat Hops at 8-ball Pool on GameLake` : `8-ball Pool on GameLake`;
    try {
      if (navigator.share) await navigator.share({ title: "8-ball Pool", text, url: location.href });
      else {
        await navigator.clipboard.writeText(`${text} ${location.href}`);
        say("Link copied", 1600);
      }
    } catch {
      /* closed the share sheet */
    }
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
    <div ref={wrapRef} className={`${s.wrap} ${full ? s.full : ""} ${land ? s.land : ""}`} onContextMenu={(e) => e.preventDefault()}>
      <canvas ref={canvasRef} className={s.canvas} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} />
      {!ready && <div className={s.loading}>Racking the balls…</div>}

      {/* top: the two players either side of the 8 */}
      <div className={s.hud}>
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

      {/* top corners: view, sound, full screen · spin */}
      <div className={s.tools}>
        <button type="button" className={s.tool} onClick={toggleView} aria-label={hud.view === "top" ? "3D view" : "Top view"} title={hud.view === "top" ? "3D view (V)" : "Top view (V)"}>
          {hud.view === "top" ? "3D" : "2D"}
        </button>
        <button type="button" className={s.tool} onClick={() => setSound((v) => !v)} aria-label="Sound" title="Sound">
          <SoundIcon on={sound} />
        </button>
        <button type="button" className={s.tool} onClick={toggleFull} aria-label={full ? "Exit full screen" : "Full screen"} title={full ? "Exit full screen (Esc)" : "Full screen"}>
          <FullIcon on={full} />
        </button>
      </div>
      <button type="button" className={s.spinBtn} onClick={() => setSpinOpen((v) => !v)} aria-label="Spin" title="Spin" disabled={!myTurn}>
        <span className={s.spinDot} style={{ left: `${50 + (hud.side / 0.55) * 38}%`, top: `${50 - (hud.top / 0.55) * 38}%` }} />
      </button>

      {hud.msg ? <div className={s.toast}>{hud.msg}</div> : hud.phase === "aim" && hud.call >= 0 ? <div className={s.toast}>Calling the 8: {POCKET_NAMES[hud.call]}</div> : null}

      {/* left: the ball return, potted balls in the order they dropped */}
      <div className={s.chute} aria-label="Potted balls">
        <div className={s.chuteIn}>
          {potted.map((id) => (
            <Mini key={id} id={id} />
          ))}
        </div>
      </div>

      {/* right: power */}
      <div className={`${s.power} ${myTurn ? "" : s.off}`} onPointerDown={onPowDown} onPointerMove={onPowMove} onPointerUp={onPowUp} onPointerCancel={onPowUp} aria-label="Power: drag down and let go">
        <div className={s.powTube}>
          <div className={s.powFill} style={{ height: `${hud.power * 100}%` }} />
          <div className={s.powTicks} />
          <div className={s.powCue} style={{ transform: `translateY(${hud.power * 100}%)` }} />
        </div>
        <span className={s.powPct}>{hud.power > 0.01 ? `${Math.round(hud.power * 100)}` : "Pull"}</span>
      </div>

      {/* bottom: fine aim */}
      <div className={s.bottom}>
        <div className={`${s.fine} ${myTurn ? "" : s.off}`} onPointerDown={onFineDown} onPointerMove={onFineMove} onPointerUp={onFineUp} onPointerCancel={onFineUp} aria-label="Fine aim" title="Fine aim: drag sideways" />
        {hud.phase === "roll" && (
          <button type="button" className={s.ff} onClick={() => (g.current.ff = true)} aria-label="Fast forward">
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
              Centre
            </button>
            <button type="button" onClick={() => setSpinOpen(false)}>
              Done
            </button>
          </div>
          <p className={s.spinHint}>Top = follow · Bottom = draw · Sides = english</p>
        </div>
      )}

      {land && fsHint && !full && hud.phase !== "menu" && (
        <button type="button" className={s.fsHint} onClick={() => { setFsHint(false); void toggleFull(); }}>
          <FullIcon on={false} /> Tap for full screen
        </button>
      )}

      {hud.phase === "menu" && ready && (
        <div className={s.lobby}>
          <div className={s.lobbyIn}>
            <div className={s.lobbyHead}>
              <span className={s.kicker}>
                <Mini id={8} /> 8-ball
              </span>
              <h2 className={s.title}>Pool</h2>
              <p className={s.sub}>Pot your group, then the 8. Call the pocket for the 8.</p>
            </div>
            <div className={s.grow} />
            <div className={s.group}>
              <span className={s.label}>Opponent</span>
              <div className={s.tiles}>
                <button type="button" className={`${s.tile} ${mode.kind === "bot" ? s.tileOn : ""}`} aria-pressed={mode.kind === "bot"} onClick={() => setMode({ kind: "bot", level: mode.kind === "bot" ? mode.level : "medium" })}>
                  <span className={s.tileIcon}><BotIcon /></span>
                  <span className={s.tileName}>Vs Hops</span>
                  <span className={s.tileSub}>Play the computer</span>
                </button>
                <button type="button" className={`${s.tile} ${mode.kind === "two" ? s.tileOn : ""}`} aria-pressed={mode.kind === "two"} onClick={() => setMode({ kind: "two" })}>
                  <span className={s.tileIcon}><TwoIcon /></span>
                  <span className={s.tileName}>Pass &amp; play</span>
                  <span className={s.tileSub}>Two players, one device</span>
                </button>
              </div>
              {mode.kind === "bot" && (
                <div className={s.seg} role="group" aria-label="Difficulty">
                  {(["easy", "medium", "hard"] as Level[]).map((l) => (
                    <button key={l} type="button" className={mode.level === l ? s.segOn : ""} aria-pressed={mode.level === l} onClick={() => setMode({ kind: "bot", level: l })}>
                      {LEVEL_NAME[l]}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className={`${s.group} ${s.clothRow}`}>
              <span className={s.label}>Cloth</span>
              <div className={s.swatches}>
                {(Object.keys(CLOTH_SWATCH) as ClothColor[]).map((c) => (
                  <button key={c} type="button" className={`${s.swatch} ${cloth === c ? s.on : ""}`} style={{ ["--sw" as string]: CLOTH_SWATCH[c] }} onClick={() => setCloth(c)} aria-label={`${c} cloth`} aria-pressed={cloth === c} />
                ))}
              </div>
            </div>
            <button type="button" className={s.play} onClick={() => newGame(mode)}>
              Break
            </button>
            <div className={s.lobbyTools}>
              <button type="button" className={s.ghost} onClick={() => setSound((v) => !v)} aria-pressed={sound}>
                <SoundIcon on={sound} /> {sound ? "Sound on" : "Sound off"}
              </button>
              <button type="button" className={s.ghost} onClick={toggleFull}>
                <FullIcon on={full} /> {full ? "Exit full screen" : "Full screen"}
              </button>
            </div>
          </div>
        </div>
      )}

      {hud.phase === "over" && hud.winner !== null && (
        <div className={`${s.lobby} ${s.end}`}>
          <div className={s.lobbyIn}>
            <div className={s.endHead}>
              <span className={`${s.bigAv} ${hud.winner === 1 ? s.bigAvB : ""}`}>
                <CrownIcon />
                {names(hud.winner).charAt(0)}
              </span>
              <h2 className={s.title}>{names(hud.winner) === "You" ? "You win" : `${names(hud.winner)} wins`}</h2>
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
                      {grp ? ` · ${grp === "solids" ? "Solids" : "Stripes"}` : ""}
                    </span>
                    <span className={s.slots}>
                      {ids.map((id) => (hud.left[who].includes(id) ? <i key={id} className={s.slot} /> : <Mini key={id} id={id} />))}
                      {hud.winner === who && hud.why.startsWith("8-ball") && <Mini id={8} />}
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
                      ["Shots", st.shots],
                      ["Potted", st.potted],
                      ["Fouls", st.fouls],
                      ["Best run", st.best],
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
              <AgainIcon /> Rematch
            </button>
            <div className={s.lobbyTools}>
              <button type="button" className={s.ghost} onClick={() => { g.current.phase = "menu"; pushHud({ phase: "menu" }); }}>
                Change mode
              </button>
              <button type="button" className={s.ghost} onClick={share}>
                <ShareIcon /> Share
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function FullIcon({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ verticalAlign: "-4px" }}>
      {on ? <path d="M9 4v5H4 M15 4v5h5 M9 20v-5H4 M15 20v-5h5" /> : <path d="M4 9V4h5 M20 9V4h-5 M4 15v5h5 M20 15v5h-5" />}
    </svg>
  );
}

function SoundIcon({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ verticalAlign: "-4px" }}>
      <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" />
      {on ? <path d="M16.5 8.5a5 5 0 0 1 0 7 M19 6a8.5 8.5 0 0 1 0 12" /> : <path d="M17 9l5 6 M22 9l-5 6" />}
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
