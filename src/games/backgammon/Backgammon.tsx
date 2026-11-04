"use client";

import { memo, useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, Stat, type EndCard } from "../shared/GameShell";
import { SponsorBoardMark } from "../shared/SponsorMark";
import { chrome, vsStrings } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { finishVs, readTally, type AnyVsMode, type Tally } from "../shared/vs";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import sh from "../shared/shell.module.css";
import {
  applyStep,
  BAR,
  diceOf,
  isWon,
  legalSteps,
  mayDouble,
  OFF,
  other,
  pips,
  removeDie,
  scoreGame,
  startBoard,
  winKind,
  type Board,
  type Cube,
  type Lesson,
  type Level,
  type MatchInfo,
  type Side,
  type Step,
} from "./engine";
import { think, type BrainReq } from "./brain";
import { bgSfx } from "./sounds";
import { bgStrings } from "./strings";
import s from "./backgammon.module.css";

/* ---------------- board geometry (units: one point is 1 wide) ---------------- */

const F = 0.24; // frame
const BARW = 1.0;
const TRAY = 0.86;
const D = 0.92; // checker
const PH = 4.6; // point length: five checkers
const MID = 1.3;
const XL = F;
const XB = F + 6;
const XR = XB + BARW;
const XE = XR + 6;
const XT = XE + F;
const W = XT + TRAY + F;
const H = 2 * F + 2 * PH + MID;
const SLAB = PH / 15;
const CUBE = 0.82;
const DIE = 0.86;

/** Left edge of the column of board point A (numbered from side 0: 1–6 bottom right … 24 top right). */
function colX(A: number) {
  if (A <= 6) return XR + (6 - A);
  if (A <= 12) return XL + (12 - A);
  if (A <= 18) return XL + (A - 13);
  return XR + (A - 19);
}
const isTop = (A: number) => A >= 13;
/** A side's own point number → board point A (side 0's numbering). */
const absOf = (side: Side, p: number) => (side === 0 ? p : 25 - p);

/** Where a checker sits: its side, its own point (25 bar, 0 off), its place in the stack and the stack's size. */
function spot(side: Side, p: number, k: number, n: number): { x: number; y: number; slab: boolean } {
  if (p === OFF) {
    const x = XT + 0.08;
    return { x, y: side === 0 ? H - F - (k + 1) * SLAB : F + k * SLAB, slab: true };
  }
  if (p === BAR) {
    const room = PH - 1.1;
    const st = n * D <= room ? D : (room - D) / (n - 1);
    const x = XB + (BARW - D) / 2;
    return { x, y: side === 0 ? H / 2 + 0.5 + k * st : H / 2 - 0.5 - D - k * st, slab: false };
  }
  const A = absOf(side, p);
  const st = n <= 5 ? D : (PH - D) / (n - 1);
  return { x: colX(A) + (1 - D) / 2, y: isTop(A) ? F + k * st : H - F - D - k * st, slab: false };
}

type Loc = number | "bar" | "off";
/** The area of a point (or a side's bar / tray half), for highlights and taps. */
function zone(loc: Loc, side: Side) {
  if (loc === "off") return { x: XT, y: side === 0 ? H / 2 : F, w: TRAY, h: H / 2 - F };
  if (loc === "bar") return { x: XB, y: side === 0 ? H / 2 : F, w: BARW, h: H / 2 - F };
  return { x: colX(loc), y: isTop(loc) ? F : H - F - PH, w: 1, h: PH };
}
const pct = (v: number, of: number) => `${(v / of) * 100}%`;
const box = (r: { x: number; y: number; w: number; h: number }): CSSProperties => ({ left: pct(r.x, W), top: pct(r.y, H), width: pct(r.w, W), height: pct(r.h, H) });

/* ---------------- game state ---------------- */

type Ids = number[][][];
type Phase = "idle" | "setup" | "opening" | "decide" | "move" | "offer" | "between" | "over";
type Ended = { winner: Side; pts: number; kind: number; drop: boolean };
type G = {
  b: Board;
  ids: Ids;
  turn: Side;
  phase: Phase;
  /** The roll being played; during the opening, each side's single die. */
  dice: number[] | null;
  open: [number, number] | null;
  left: number[];
  undo: { b: Board; ids: Ids; left: number[] }[];
  /** This turn's steps, in the mover's own point numbers. */
  played: Step[];
  cube: Cube;
  /** The side that offered the cube (phase "offer"). */
  offer: Side | null;
  match: MatchInfo;
  crawfordDone: boolean;
  game: number;
  ended: Ended | null;
};

let idSeq = 0;
const makeIds = (b: Board): Ids => b.map((h) => h.map((n) => Array.from({ length: n }, () => ++idSeq)));
function moveIds(ids: Ids, side: Side, from: number, to: number, hit: boolean): Ids {
  const c = ids.map((h) => h.map((a) => a.slice()));
  const id = c[side][from].pop();
  if (id !== undefined) c[side][to].push(id);
  if (hit) {
    const o = other(side);
    const h = c[o][25 - to].pop();
    if (h !== undefined) c[o][BAR].push(h);
  }
  return c;
}
const sameBoard = (a: Board, b: Board) => a[0].join() === b[0].join() && a[1].join() === b[1].join();

function freshGame(match: MatchInfo, crawfordDone: boolean, game: number): G {
  const b = startBoard();
  return {
    b,
    ids: makeIds(b),
    turn: 0,
    phase: "opening",
    dice: null,
    open: null,
    left: [],
    undo: [],
    played: [],
    cube: { v: 1, owner: null },
    offer: null,
    match,
    crawfordDone,
    game,
    ended: null,
  };
}
const idleGame = (): G => ({ ...freshGame({ to: 5, score: [0, 0], cubeOn: true, crawford: false }, false, 0), phase: "idle" });

/** Every place the checker on `from` can reach with the dice left (one die or several), with the steps to get there. */
function reach(b: Board, side: Side, left: number[], from: number): Map<number, Step[]> {
  const out = new Map<number, Step[]>();
  let layer: { me: number[]; op: number[]; left: number[]; at: number; path: Step[] }[] = [{ me: b[side], op: b[other(side)], left, at: from, path: [] }];
  while (layer.length) {
    const next: typeof layer = [];
    for (const st of layer) {
      for (const step of legalSteps(st.me, st.op, st.left)) {
        if (step.from !== st.at) continue;
        const path = [...st.path, step];
        const prev = out.get(step.to);
        const hitsOnWay = (p: Step[]) => p.slice(0, -1).filter((q) => q.hit).length;
        if (!prev || (prev.length === path.length && hitsOnWay(path) < hitsOnWay(prev))) out.set(step.to, path);
        if (step.to !== OFF && !prev) {
          const a = applyStep(st.me, st.op, step.from, step.to);
          next.push({ me: a.me, op: a.op, left: removeDie(st.left, step.die), at: step.to, path });
        }
      }
    }
    layer = next;
  }
  return out;
}

/* ---------------- the online game as the table sends it (tables/src/plugins/backgammon.ts) ---------------- */

type Rel = "me" | "them";
type OnlineG = {
  b: Board;
  turn: Rel;
  phase: "roll" | "move" | "cube";
  dice: number[] | null;
  cube: { v: number; owner: Rel | null };
  score: [number, number];
  to: number;
  crawford: boolean;
  game: number;
  open: [number, number];
  n: number;
  ev:
    | { k: "move"; side: Rel; steps: number[][] }
    | { k: "double"; side: Rel; v: number }
    | { k: "take"; side: Rel }
    | { k: "drop"; side: Rel }
    | { k: "roll"; side: Rel }
    | null;
  ended: { winner: Rel; pts: number; kind: number; cube: number; drop: boolean; game: number } | null;
  over: Rel | null;
};
const sideOf = (r: Rel | null): Side | null => (r === "me" ? 0 : r === "them" ? 1 : null);

function fromOg(og: OnlineG, prev: G): G {
  const turn = sideOf(og.turn) ?? 0;
  const moving = og.phase === "move" && !!og.dice && og.over === null;
  return {
    ...prev,
    b: og.b,
    ids: sameBoard(prev.b, og.b) ? prev.ids : makeIds(og.b),
    turn,
    phase: og.over !== null ? "over" : og.phase === "roll" ? "decide" : og.phase === "cube" ? "offer" : "move",
    dice: moving ? og.dice : null,
    open: null,
    left: moving && og.dice ? diceOf(og.dice[0], og.dice[1]) : [],
    undo: [],
    played: [],
    cube: { v: og.cube.v, owner: sideOf(og.cube.owner) },
    offer: og.phase === "cube" ? turn : null,
    match: { to: og.to, score: og.score, cubeOn: true, crawford: og.crawford },
    crawfordDone: false,
    game: og.game,
    ended: null,
  };
}

/* ---------------- the component ---------------- */

const SETUP_KEY = "gl-backgammon-setup";
const roll1 = () => 1 + Math.floor(Math.random() * 6);
function pick<T>(l: T[]) {
  return l[Math.floor(Math.random() * l.length)];
}

export function Backgammon({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const x = bgStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<AnyVsMode>("easy");
  const [g, setGState] = useState<G>(() => ({ ...idleGame(), phase: "setup" }));
  const gRef = useRef(g);
  const set = useCallback((n: G) => {
    gRef.current = n;
    setGState(n);
  }, []);
  const [setup, setSetup] = useState<{ to: number; cube: boolean }>({ to: 5, cube: locale !== "tr" });
  const [rolling, setRolling] = useState(false);
  const [busy, setBusy] = useState(false);
  const [thinking, setThinking] = useState(false);
  const [sel, setSel] = useState<number | null>(null);
  const [drag, setDrag] = useState<{ id: number; dx: number; dy: number } | null>(null);
  const [lastMarks, setLastMarks] = useState<number[]>([]);
  const [lesson, setLesson] = useState<{ text: string; from: Loc[]; to: Loc[] } | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(v.hop.idle[0]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const profileRef = useRef<Profile | null>(null);
  profileRef.current = profile;
  const [tally, setTally] = useState<Tally>({ w: 0, l: 0, d: 0 });
  const [end, setEnd] = useState<EndCard | null>(null);
  const [armed, setArmed] = useState(false);
  const [u, setU] = useState(26);
  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const worker = useRef<Worker | null>(null);
  const askSeq = useRef(0);
  const reqId = useRef(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const coached = useRef(false);
  const dragRef = useRef<{ from: number; id: number; x0: number; y0: number; moved: boolean } | null>(null);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  /** Online: the table event the board shows, and whether our own move is on its way. */
  const shown = useRef<{ round: number; game: number; n: number } | null>(null);
  const sent = useRef(false);
  const passTimer = useRef<string>("");

  useEffect(() => {
    setProfile(loadProfile());
    setTally(readTally("backgammon-easy"));
    try {
      const raw = localStorage.getItem(SETUP_KEY);
      if (raw) {
        const j = JSON.parse(raw) as { to?: number; cube?: boolean };
        setSetup((cur) => ({ to: j.to === 1 || j.to === 3 || j.to === 5 ? j.to : cur.to, cube: typeof j.cube === "boolean" ? j.cube : cur.cube }));
      }
    } catch {
      /* storage unavailable */
    }
    // opened from an invite link: go straight to that table
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      reset("online");
      void table.join(code.toUpperCase());
    }
    try {
      worker.current = new Worker(new URL("./bot.worker.ts", import.meta.url));
    } catch {
      worker.current = null;
    }
    const t = timers.current;
    return () => {
      worker.current?.terminate();
      t.forEach(clearTimeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // the board's unit in pixels, for the dice and the cube
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => setU(el.getBoundingClientRect().width / W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(setTimeout(fn, ms));
  };
  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);

  /** Ask Hops (in the worker when there is one). */
  const ask = <T,>(req: BrainReq): Promise<T> =>
    new Promise((resolve) => {
      const w = worker.current;
      if (!w) {
        setTimeout(() => resolve(think(req) as T), 30);
        return;
      }
      const id = ++askSeq.current;
      let answered = false;
      const on = (e: MessageEvent<{ id: number; out: unknown }>) => {
        if (e.data.id !== id || answered) return;
        answered = true;
        w.removeEventListener("message", on);
        resolve(e.data.out as T);
      };
      w.addEventListener("message", on);
      w.postMessage({ id, req });
      // a worker that never answers (it failed to load): think here instead
      setTimeout(() => {
        if (answered) return;
        answered = true;
        w.removeEventListener("message", on);
        resolve(think(req) as T);
      }, 6000);
    });

  const reset = useCallback(
    (m: AnyVsMode) => {
      reqId.current++;
      timers.current.forEach(clearTimeout);
      timers.current = [];
      shown.current = null;
      sent.current = false;
      coached.current = false;
      setMode(m);
      set(m === "online" ? idleGame() : { ...idleGame(), phase: "setup" });
      setRolling(false);
      setBusy(false);
      setThinking(false);
      setSel(null);
      setDrag(null);
      setLastMarks([]);
      setLesson(null);
      setEnd(null);
      setArmed(false);
      setTally(readTally(`backgammon-${m}`));
      say("idle", m === "online" ? o.pickTitle : m === "2p" ? x.setupTitle : pick(v.hop.idle));
    },
    [say, set, v, x.setupTitle, o.pickTitle],
  );

  const table = useTable({
    game: "backgammon",
    locale,
    onNoOpponent: () => {
      reset("medium");
      say("happy", o.hopSits);
    },
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (!mine) sfx.pop(4);
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
  });
  const online = mode === "online";
  const ogRef = useRef<OnlineG | undefined>(undefined);
  const round = useOnlineRound({
    table,
    locale,
    game: "backgammon",
    active: online,
    profile,
    setProfile: (p) => {
      setProfile(p);
      setTally(readTally("backgammon-online"));
    },
    setEnd: (e) => {
      const og0 = ogRef.current;
      setEnd(e && og0 ? { ...e, body: x.matchBody(og0.score[0], og0.score[1], og0.to) } : e);
    },
    say,
    fireworks: () => particles.current?.fireworks(),
    narrate: false,
  });
  const og = online ? (round.view?.g as OnlineG | undefined) : undefined;
  ogRef.current = og;
  const rv = round.view;
  const themName = rv ? round.nameOf(rv.you === 0 ? 1 : 0) : o.hop;

  /** Who plays this side from this screen. */
  const human = (side: Side) => mode === "2p" || side === 0;
  const sideName = (side: Side) => (mode === "2p" ? (side === 0 ? x.green : x.wood) : side === 0 ? "" : online ? themName : o.hop);
  const level: Level = mode === "easy" || mode === "medium" || mode === "hard" ? mode : "medium";

  /* ---------- where things are on screen (for particles) ---------- */
  const centerOf = (side: Side, p: number) => {
    const b = wrapRef.current?.getBoundingClientRect();
    const st = stage.current?.getBoundingClientRect();
    if (!b || !st) return { x: 0, y: 0 };
    const r = p === OFF ? zone("off", side) : p === BAR ? zone("bar", side) : zone(absOf(side, p), side);
    return { x: b.left - st.left + ((r.x + r.w / 2) / W) * b.width, y: b.top - st.top + ((r.y + (isTop(absOf(side, p)) ? D / 2 : r.h - D / 2)) / H) * b.height };
  };

  /** One checker moves one die; returns the new state (the caller sets it). */
  const stepState = (cur: G, side: Side, st: Step): G => {
    const me = cur.b[side];
    const op = cur.b[other(side)];
    const a = applyStep(me, op, st.from, st.to);
    const b: Board = side === 0 ? [a.me, a.op] : [a.op, a.me];
    return {
      ...cur,
      b,
      ids: moveIds(cur.ids, side, st.from, st.to, a.hit),
      left: removeDie(cur.left, st.die),
      undo: [...cur.undo, { b: cur.b, ids: cur.ids, left: cur.left }],
      played: [...cur.played, st],
    };
  };

  /** The effects of one step: sound, ripple or splash, and Hops' reaction to hits. */
  const stepFx = (side: Side, st: Step) => {
    later(() => {
      const pt = centerOf(side, st.to);
      if (st.hit) {
        particles.current?.splash(pt.x, pt.y, 1);
        bgSfx.hit();
        haptic([12, 30, 12]);
      } else if (st.to === OFF) {
        particles.current?.ripple(pt.x, pt.y, 26, "#C8F53B");
        bgSfx.off();
        haptic(8);
      } else {
        particles.current?.ripple(pt.x, pt.y, 22, side === 0 ? "#C8F53B" : "#FFB36B");
        bgSfx.land();
        haptic(6);
      }
    }, 260);
  };

  /* ---------- the flow of a local game ---------- */

  const startMatch = (to: number, cubeOn: boolean) => {
    unlock();
    try {
      localStorage.setItem(SETUP_KEY, JSON.stringify({ to, cube: cubeOn }));
    } catch {
      /* storage unavailable */
    }
    reqId.current++;
    coached.current = false;
    setLastMarks([]);
    set(freshGame({ to, score: [0, 0], cubeOn: cubeOn && to > 1, crawford: false }, false, 1));
    openingRoll();
  };

  const openingRoll = () => {
    const id = reqId.current;
    set({ ...gRef.current, phase: "opening", open: null, dice: null });
    setRolling(true);
    setBusy(true);
    say("think", x.opening);
    bgSfx.rattle();
    later(() => {
      if (id !== reqId.current) return;
      const a = roll1();
      let b = roll1();
      // a tie is rolled again; one re-roll in two is shown, the rest happen out of sight
      if (a === b && Math.random() < 0.5) {
        while (a === b) b = roll1();
      }
      set({ ...gRef.current, open: [a, b] });
      setRolling(false);
      if (a === b) {
        say("think", x.tie);
        later(() => id === reqId.current && openingRoll(), 1100);
        return;
      }
      const side: Side = a > b ? 0 : 1;
      say(side === 0 ? "happy" : "idle", mode === "2p" ? x.sideStarts(sideName(side)) : side === 0 ? x.youStart : x.hopStarts);
      later(() => {
        if (id !== reqId.current) return;
        set({ ...gRef.current, turn: side, phase: "move", dice: [a, b], open: null, left: diceOf(a, b), undo: [], played: [] });
        setBusy(false);
        afterRoll();
      }, 1200);
    }, 700);
  };

  const beginTurn = (side: Side) => {
    const id = reqId.current;
    const cur = gRef.current;
    const n: G = { ...cur, turn: side, phase: "decide", dice: null, left: [], undo: [], played: [] };
    set(n);
    setSel(null);
    setLesson(null);
    if (!mayDouble(n.match, n.cube, side)) {
      rollFor();
      return;
    }
    if (human(side)) {
      say("idle", mode === "2p" ? x.sideRollOrDouble(sideName(side)) : x.rollOrDouble);
      return;
    }
    setThinking(true);
    say("think", pick(v.hop.think));
    void ask<boolean>({ kind: "double", me: n.b[1], op: n.b[0], m: n.match, cube: n.cube, side: 1, level }).then((yes) => {
      if (id !== reqId.current) return;
      later(() => {
        if (id !== reqId.current) return;
        setThinking(false);
        if (yes) offerDouble(1);
        else rollFor();
      }, 450);
    });
  };

  const rollFor = () => {
    const id = reqId.current;
    set({ ...gRef.current, phase: "move", dice: null, left: [] });
    setRolling(true);
    bgSfx.rattle();
    later(() => {
      if (id !== reqId.current) return;
      const a = roll1();
      const b = roll1();
      set({ ...gRef.current, dice: [a, b], left: diceOf(a, b) });
      setRolling(false);
      callRoll(gRef.current.turn, a, b);
      afterRoll();
    }, 650);
  };

  /** Hops calls out doubles (and, in Turkish, the famous rolls by name). */
  const callRoll = (side: Side, a: number, b: number) => {
    const name = a === b ? x.doubles[a] : x.rollName(a, b);
    if (!name) return;
    say(side === 0 || mode === "2p" ? "nervous" : "happy", name);
  };

  const afterRoll = () => {
    const id = reqId.current;
    const cur = gRef.current;
    const side = cur.turn;
    const legal = legalSteps(cur.b[side], cur.b[other(side)], cur.left);
    if (!legal.length) {
      later(() => id === reqId.current && say("think", mode === "2p" ? x.sideNoMove(sideName(side)) : side === 0 ? x.noMove : x.hopNoMove), 500);
      setBusy(true);
      later(() => {
        if (id !== reqId.current) return;
        setBusy(false);
        endTurn();
      }, 2000);
      return;
    }
    if (human(side)) {
      const from = new Set(legal.map((q) => q.from));
      setSel(from.size === 1 ? [...from][0] : null);
      return;
    }
    hopsPlay();
  };

  const hopsPlay = () => {
    const id = reqId.current;
    const cur = gRef.current;
    setThinking(true);
    const started = Date.now();
    void ask<Step[]>({ kind: "play", me: cur.b[1], op: cur.b[0], dice: cur.left, level }).then((steps) => {
      if (id !== reqId.current) return;
      later(
        () => {
          if (id !== reqId.current) return;
          setThinking(false);
          setBusy(true);
          let hit = false;
          steps.forEach((st, k) => {
            later(() => {
              if (id !== reqId.current) return;
              set(stepState(gRef.current, 1, st));
              stepFx(1, st);
              if (st.hit) hit = true;
            }, k * 440);
          });
          later(() => {
            if (id !== reqId.current) return;
            setBusy(false);
            const n = gRef.current;
            if (n.b[0][BAR] && [1, 2, 3, 4, 5, 6].every((p) => n.b[1][p] >= 2)) say("happy", x.hopClosed);
            else if (hit) say("happy", pick(x.hopHits));
            else if (!isWon(n.b[1])) say("idle", v.yourTurn);
            endTurn();
          }, steps.length * 440 + 260);
        },
        Math.max(0, 500 - (Date.now() - started)),
      );
    });
  };

  const endTurn = () => {
    const cur = gRef.current;
    const side = cur.turn;
    if (isWon(cur.b[side])) {
      const kind = winKind(cur.b[other(side)]);
      gameOver(side, kind * cur.cube.v, kind, false);
      return;
    }
    setLastMarks(cur.played.flatMap((q) => [q.from, q.to]).filter((p) => p >= 1 && p <= 24).map((p) => absOf(side, p)));
    beginTurn(other(side));
  };

  const offerDouble = (side: Side) => {
    const id = reqId.current;
    const cur = gRef.current;
    const nv = cur.cube.v * 2;
    set({ ...cur, phase: "offer", offer: side });
    setLesson(null);
    bgSfx.cube();
    haptic(15);
    const resp = other(side);
    if (human(resp)) {
      say(side === 1 && mode !== "2p" ? "happy" : "think", mode === "2p" ? x.sideDoubles(sideName(side), sideName(resp), nv) : x.hopDoubles(nv));
      return;
    }
    // Hops answers your double
    setThinking(true);
    say("think", pick(v.hop.think));
    void ask<boolean>({ kind: "take", me: cur.b[1], op: cur.b[0], m: cur.match, cube: cur.cube, side: 1, level }).then((yes) => {
      if (id !== reqId.current) return;
      later(() => {
        if (id !== reqId.current) return;
        setThinking(false);
        answer(yes);
      }, 700);
    });
  };

  /** The doubled side takes (the cube doubles and goes to them; the doubler rolls) or passes (the game is lost at the old value). */
  const answer = (take: boolean) => {
    const cur = gRef.current;
    const offerer = cur.offer ?? cur.turn;
    const resp = other(offerer);
    if (!take) {
      gameOver(offerer, cur.cube.v, 1, true);
      return;
    }
    const nv = cur.cube.v * 2;
    // the doubler rolls next; no roll-or-double buttons in between (the cube now belongs to the taker)
    set({ ...cur, cube: { v: nv, owner: resp }, offer: null, phase: "move", dice: null, left: [] });
    bgSfx.cube();
    say(resp === 1 && mode !== "2p" ? "happy" : "idle", mode === "2p" ? x.sideTakes(sideName(resp), nv) : resp === 1 ? x.hopTakes(nv) : x.youTake(nv));
    later(() => rollFor(), 700);
  };

  const gameOver = (winner: Side, pts: number, kind: number, drop: boolean) => {
    const cur = gRef.current;
    const r = scoreGame(cur.match, winner, pts, cur.crawfordDone);
    const match: MatchInfo = { ...cur.match, score: r.score, crawford: r.crawford };
    set({ ...cur, phase: r.over ? "over" : "between", match, crawfordDone: r.crawfordDone, ended: { winner, pts, kind, drop }, offer: null, dice: null, left: [] });
    setSel(null);
    setLesson(null);
    setLastMarks([]);
    const two = mode === "2p";
    const text = drop
      ? two
        ? x.sideWinsGame(sideName(winner), 1, pts)
        : winner === 0
          ? x.theyPassed(o.hop, pts)
          : x.youPassed(o.hop, pts)
      : two
        ? x.sideWinsGame(sideName(winner), kind, pts)
        : winner === 0
          ? x.youWinGame(kind, pts)
          : x.hopWinsGame(kind, pts);
    say(two ? "happy" : winner === 0 ? "nervous" : "happy", text);
    if (winner === 0 || two) {
      bgSfx.cube();
      if (kind > 1) particles.current?.fireworks();
    } else sfx.unflag();
    if (r.over) later(() => finishMatch(winner, match), 1100);
  };

  const nextGame = () => {
    const cur = gRef.current;
    reqId.current++;
    set(freshGame({ ...cur.match }, cur.crawfordDone, cur.game + 1));
    setLastMarks([]);
    if (cur.match.crawford) say("think", x.crawford);
    later(() => openingRoll(), cur.match.crawford ? 1400 : 0);
  };

  const finishMatch = (winner: Side, m: MatchInfo) => {
    const two = mode === "2p";
    const result: "won" | "lost" = two || winner === 0 ? "won" : "lost";
    const r = finishVs("backgammon", mode, result, profileRef.current, coached.current);
    setProfile(r.profile);
    setTally(r.tally);
    if (result === "won") {
      later(() => {
        sfx.win();
        haptic([20, 40, 20, 40, 60]);
        particles.current?.fireworks();
      }, 200);
      if (!two) say("lost", pick(v.hop.lost));
    } else {
      sfx.boom();
      haptic([60, 40, 120]);
      say("win", pick(v.hop.win));
    }
    later(
      () =>
        setEnd({
          result,
          title: two ? (winner === 0 ? x.greenWins : x.woodWins) : winner === 0 ? v.youWin : v.hopWins,
          body: `${x.matchBody(m.score[0], m.score[1], m.to)} ${two ? "" : result === "won" ? v.winBody : v.loseBody}`.trim(),
          cells: [
            { label: x.matchTo(m.to), value: `${m.score[0]}–${m.score[1]}` },
            { label: v.wins, value: String(r.tally.w) },
            { label: v.losses, value: String(r.tally.l) },
          ],
          xp: r.xp,
          hats: r.hats,
          leveled: r.leveled,
          primary: { label: c.playAgain, onClick: () => reset(mode) },
        }),
      1300,
    );
  };

  /* ---------- online: follow the table ---------- */

  const otherMoves = (steps: number[][], then: () => void) => {
    const id = reqId.current;
    setBusy(true);
    let hit = false;
    steps.forEach((q, k) => {
      later(() => {
        if (id !== reqId.current) return;
        const st: Step = { from: q[0], to: q[1], die: q[2], hit: q[3] === 1 };
        set(stepState(gRef.current, 1, st));
        stepFx(1, st);
        if (st.hit) hit = true;
      }, k * 420);
    });
    later(() => {
      if (id !== reqId.current) return;
      setBusy(false);
      if (hit) say("think", pick(x.hopHits));
      then();
    }, steps.length * 420 + 240);
  };

  /** A new game at the table: show the opening roll, then the position. */
  const onlineOpening = (n: OnlineG) => {
    const id = reqId.current;
    setBusy(true);
    setLastMarks([]);
    set({ ...fromOg(n, gRef.current), phase: "opening", open: n.open, dice: null, left: [] });
    const me = n.open[0] > n.open[1];
    say(me ? "happy" : "idle", me ? x.youStart : x.theyStart(themName));
    bgSfx.rattle();
    later(() => {
      if (id !== reqId.current) return;
      set(fromOg(n, gRef.current));
      say(me ? "idle" : "think", me ? v.yourTurn : o.theirTurn(themName));
      setBusy(false);
    }, 1500);
  };

  useEffect(() => {
    if (!online || busy) return;
    const tv = round.view;
    if (!og || !tv) {
      if (shown.current) {
        shown.current = null;
        set(idleGame());
        setLastMarks([]);
      }
      return;
    }
    const prev = shown.current;
    const cur = { round: tv.round, game: og.game, n: og.n };
    if (prev && prev.round === cur.round && prev.n === cur.n && prev.game === cur.game) return;
    const fresh = !prev || prev.round !== cur.round;
    const contiguous = !fresh && og.n === prev.n + 1;
    const ev = og.ev;
    shown.current = cur;
    sent.current = false;
    setSel(null);
    const g0 = gRef.current;
    // a game just ended (the match may go on with a new one)
    const gameEnded = !fresh && (og.game !== g0.game || og.over !== null) && !!og.ended && og.ended.game === g0.game;
    const settle = () => {
      if (gameEnded && og.ended) {
        const e = og.ended;
        const winner = sideOf(e.winner) ?? 0;
        set({ ...gRef.current, phase: og.over !== null ? "over" : "between", ended: { winner, pts: e.pts, kind: e.kind, drop: e.drop }, match: { to: og.to, score: og.score, cubeOn: true, crawford: og.crawford }, dice: null, left: [], offer: null });
        const text = e.drop ? (winner === 0 ? x.theyPassed(themName, e.pts) : x.youPassed(themName, e.pts)) : winner === 0 ? x.youWinGame(e.kind, e.pts) : x.sideWinsGame(themName, e.kind, e.pts);
        say(winner === 0 ? "happy" : "think", text);
        if (winner === 0 && e.kind > 1) particles.current?.fireworks();
        if (og.over === null) {
          const id = reqId.current;
          setBusy(true);
          later(() => {
            if (id !== reqId.current) return;
            onlineOpening(og);
          }, 2800);
        }
        return;
      }
      if (fresh && og.n === 0 && og.over === null) {
        onlineOpening(og);
        return;
      }
      const n = fromOg(og, gRef.current);
      const newRoll = n.phase === "move" && !!n.dice && (g0.phase !== "move" || g0.turn !== n.turn || (g0.dice ?? []).join() !== n.dice.join() || contiguous);
      set(n);
      if (contiguous && ev?.k === "move") setLastMarks(ev.steps.flatMap((q) => [ev.side === "me" ? q[0] : 25 - q[0], ev.side === "me" ? q[1] : 25 - q[1]]).filter((a) => a > 0 && a < 25));
      if (newRoll && n.dice && !fresh) {
        setRolling(true);
        bgSfx.rattle();
        const [a, b] = n.dice;
        const id = reqId.current;
        later(() => {
          if (id !== reqId.current) return;
          setRolling(false);
          callRoll(n.turn, a, b);
        }, 600);
      }
      if (ev?.k === "double" && og.phase === "cube") {
        bgSfx.cube();
        say(ev.side === "them" ? "think" : "idle", ev.side === "them" ? x.theyDouble(themName, ev.v) : x.waitAnswer(themName));
      } else if (ev?.k === "take" && contiguous) {
        bgSfx.cube();
        say("idle", ev.side === "them" ? x.theyTake(themName, og.cube.v) : x.youTake(og.cube.v));
      } else if (n.phase === "decide" && n.turn === 0) say("idle", x.rollOrDouble);
      else if (n.turn === 0 && n.phase === "move") say("idle", v.yourTurn);
      else if (n.turn === 1 && n.phase !== "over") say("think", o.theirTurn(themName));
    };
    if (contiguous && ev?.k === "move" && ev.side === "them" && og.game >= g0.game) otherMoves(ev.steps, settle);
    else settle();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, og, busy, round.view?.round, round.view?.status]);

  // online: no move possible with my roll, so the turn goes back at once
  useEffect(() => {
    if (!online || !og || busy || rolling || sent.current) return;
    if (g.phase !== "move" || g.turn !== 0 || !g.dice || og.phase !== "move" || og.turn !== "me") return;
    if (legalSteps(g.b[0], g.b[1], g.left).length || g.undo.length) return;
    const k = `${og.game}:${og.n}`;
    if (passTimer.current === k) return;
    passTimer.current = k;
    say("think", x.noMove);
    const id = reqId.current;
    later(() => {
      if (id !== reqId.current || sent.current) return;
      sent.current = true;
      table.send({ t: "move", m: { steps: [] } });
    }, 1600);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, og, g, busy, rolling]);

  /* ---------- your moves ---------- */

  const mover = g.turn;
  const canMove =
    g.phase === "move" &&
    !!g.dice &&
    !rolling &&
    !busy &&
    !thinking &&
    human(mover) &&
    (!online || (round.myTurn && og?.phase === "move" && !sent.current));
  const legal = useMemo(() => (canMove ? legalSteps(g.b[mover], g.b[other(mover)], g.left) : []), [canMove, g, mover]);
  const sources = useMemo(() => new Set(legal.map((q) => q.from)), [legal]);
  const targets = useMemo(() => (sel !== null && canMove ? reach(g.b, mover, g.left, sel) : new Map<number, Step[]>()), [sel, canMove, g, mover]);
  const turnDone = g.phase === "move" && !!g.dice && human(mover) && !rolling && !busy && legal.length === 0 && g.undo.length > 0;

  const playPath = (path: Step[]) => {
    const id = reqId.current;
    setSel(null);
    setLesson(null);
    setDrag(null);
    sfx.tap();
    path.forEach((st, k) => {
      const run = () => {
        if (id !== reqId.current) return;
        set(stepState(gRef.current, mover, st));
        stepFx(mover, st);
        if (st.hit && mode !== "2p") say("nervous", pick(x.youHit));
      };
      if (k === 0) run();
      else later(run, k * 220);
    });
    if (path.length > 1) {
      setBusy(true);
      later(() => id === reqId.current && setBusy(false), (path.length - 1) * 220 + 40);
    }
    later(() => {
      if (id !== reqId.current) return;
      const cur = gRef.current;
      const ms = cur.turn;
      if (isWon(cur.b[ms])) {
        if (online) submit();
        else endTurn();
        return;
      }
      const more = legalSteps(cur.b[ms], cur.b[other(ms)], cur.left);
      if (!more.length) say("idle", x.tapDone);
      else {
        const from = new Set(more.map((q) => q.from));
        if (from.size === 1) setSel([...from][0]);
      }
    }, (path.length - 1) * 220 + 60);
  };

  /** Pick a place on the board: select a checker that can move, or move the selected one there. */
  const choose = (loc: Loc | null): boolean => {
    unlock();
    if (!canMove || loc === null) return false;
    const p = loc === "bar" ? BAR : loc === "off" ? OFF : mover === 0 ? loc : 25 - loc;
    if (sel !== null) {
      const path = targets.get(p);
      if (path) {
        playPath(path);
        return false;
      }
    }
    if (sources.has(p)) {
      setSel(p);
      sfx.tap();
      return true;
    }
    setSel(null);
    if (g.b[mover][BAR] && p !== BAR && g.b[mover][p]) {
      say("think", x.teach.enter("", 0));
      sfx.unflag();
    }
    return false;
  };

  const locAt = (cx: number, cy: number): Loc | null => {
    const r = wrapRef.current?.getBoundingClientRect();
    if (!r) return null;
    const ux = ((cx - r.left) / r.width) * W;
    const uy = ((cy - r.top) / r.height) * H;
    if (ux < 0 || uy < 0 || ux > W || uy > H) return null;
    if (ux >= XT - 0.1) return "off";
    if (ux >= XB && ux < XR) return "bar";
    const top = uy < H / 2;
    if (ux < XB) {
      const col = Math.max(0, Math.min(5, Math.floor(ux - XL)));
      return top ? 13 + col : 12 - col;
    }
    const col = Math.max(0, Math.min(5, Math.floor(ux - XR)));
    return top ? 19 + col : 6 - col;
  };

  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const loc = locAt(e.clientX, e.clientY);
    if (choose(loc)) {
      const p = loc === "bar" ? BAR : typeof loc === "number" ? (mover === 0 ? loc : 25 - loc) : -1;
      const stack = p >= 0 ? g.ids[mover][p] : [];
      const id = stack[stack.length - 1];
      if (id === undefined) return;
      dragRef.current = { from: p, id, x0: e.clientX, y0: e.clientY, moved: false };
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        /* pointer already gone */
      }
    }
  };
  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d) return;
    const dx = e.clientX - d.x0;
    const dy = e.clientY - d.y0;
    if (!d.moved && Math.hypot(dx, dy) > 8) d.moved = true;
    if (d.moved) setDrag({ id: d.id, dx, dy });
  };
  const onUp = (e: RPointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    dragRef.current = null;
    if (!d) return;
    setDrag(null);
    if (!d.moved) return;
    const loc = locAt(e.clientX, e.clientY);
    if (loc === null) return;
    const p = loc === "bar" ? BAR : loc === "off" ? OFF : mover === 0 ? loc : 25 - loc;
    const path = reach(g.b, mover, g.left, d.from).get(p);
    if (path) playPath(path);
  };

  const undo = () => {
    const cur = gRef.current;
    if (!cur.undo.length || busy || rolling) return;
    const last = cur.undo[cur.undo.length - 1];
    set({ ...cur, b: last.b, ids: last.ids, left: last.left, undo: cur.undo.slice(0, -1), played: cur.played.slice(0, -1) });
    setSel(null);
    setLesson(null);
    sfx.unflag();
  };

  const submit = () => {
    sent.current = true;
    table.send({ t: "move", m: { steps: gRef.current.played.map((q) => [q.from, q.to, q.die]) } });
  };

  const done = () => {
    unlock();
    if (!turnDone) return;
    setLesson(null);
    if (online) {
      submit();
      return;
    }
    endTurn();
  };

  const doRoll = () => {
    unlock();
    if (g.phase !== "decide" || !human(g.turn) || busy || thinking) return;
    if (online) {
      if (!round.myTurn || sent.current) return;
      sent.current = true;
      table.send({ t: "move", m: { roll: true } });
      return;
    }
    setLesson(null);
    rollFor();
  };
  const doDouble = () => {
    unlock();
    if (g.phase !== "decide" || !human(g.turn) || busy || thinking || !mayDouble(g.match, g.cube, g.turn)) return;
    if (online) {
      if (!round.myTurn || sent.current) return;
      sent.current = true;
      table.send({ t: "move", m: { double: true } });
      return;
    }
    offerDouble(g.turn);
  };
  const responder = g.offer !== null ? other(g.offer) : null;
  const canAnswer = g.phase === "offer" && responder !== null && human(responder) && !thinking && !busy && (!online || (round.myTurn && !sent.current));
  const doAnswer = (take: boolean) => {
    unlock();
    if (!canAnswer) return;
    setLesson(null);
    if (online) {
      sent.current = true;
      table.send({ t: "move", m: take ? { take: true } : { drop: true } });
      return;
    }
    answer(take);
  };

  /* ---------- Teach me ---------- */

  const teachable = !online && !busy && !rolling && !thinking && ((g.phase === "move" && canMove && legal.length > 0) || (g.phase === "decide" && human(g.turn)) || canAnswer);
  const useTeach = () => {
    unlock();
    if (!teachable) return;
    const id = reqId.current;
    const cur = gRef.current;
    const side = cur.phase === "offer" && responder !== null ? responder : cur.turn;
    const me = cur.b[side];
    const op = cur.b[other(side)];
    const opp = mode === "2p" ? x.opp.friend : x.opp.hop;
    coached.current = true;
    if (cur.phase === "move") {
      void ask<Lesson | null>({ kind: "teach", me, op, dice: cur.left }).then((l) => {
        if (id !== reqId.current || !l) return;
        const from: Loc[] = l.steps.map((q) => (q.from === BAR ? "bar" : absOf(side, q.from)));
        const to: Loc[] = l.steps.map((q) => (q.to === OFF ? "off" : absOf(side, q.to)));
        const text = x.teach[l.kind](opp, l.n);
        setLesson({ text, from, to });
        const first = l.steps[0];
        if (first) setSel(first.from);
        say("think", text);
        sfx.flag();
      });
    } else if (cur.phase === "decide") {
      void ask<"double" | "roll">({ kind: "teachCube", me, op, m: cur.match, cube: cur.cube, side }).then((a) => {
        if (id !== reqId.current) return;
        const text = a === "double" ? x.teachDouble(opp) : x.teachRoll(opp);
        setLesson({ text, from: [], to: [] });
        say("think", text);
        sfx.flag();
      });
    } else {
      void ask<boolean>({ kind: "take", me, op, m: cur.match, cube: cur.cube, side, level: "hard" }).then((t) => {
        if (id !== reqId.current) return;
        const text = t ? x.teachTake(opp) : x.teachPass(opp);
        setLesson({ text, from: [], to: [] });
        say("think", text);
        sfx.flag();
      });
    }
  };

  /* ---------- what to show ---------- */

  const modes: { id: AnyVsMode; label: string }[] = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "2p", label: v.twoPlayer },
    ...(onlineMode(table, embedded, "online", o.online) as { id: AnyVsMode; label: string }[]),
  ];
  const playing = g.phase === "decide" || g.phase === "move" || g.phase === "offer";
  const actor = g.phase === "offer" && responder !== null ? responder : g.turn;
  const turnLabel = !playing
    ? ""
    : online
      ? actor === 0
        ? v.yourTurn
        : o.theirTurn(themName)
      : mode === "2p"
        ? actor === 0
          ? x.greenTurn
          : x.woodTurn
        : actor === 0
          ? v.yourTurn
          : v.hopTurn;
  /** Point numbers are shown from the side of whoever plays from this screen (in 2-player, whoever is to move). */
  const persp: Side = mode === "2p" && playing ? g.turn : 0;
  const shownScore = g.match.score;
  const showCube = g.match.cubeOn && g.match.to > 1 && g.phase !== "setup" && g.phase !== "idle";
  const seatColors = !rv || rv.you === 0 ? ["#7ccf4f", "#9a6334"] : ["#9a6334", "#7ccf4f"];
  const teachFrom = new Set(lesson?.from ?? []);
  const teachTo = new Set(lesson?.to ?? []);
  const diceSide: Side = g.turn;

  // the dice on the board: used ones go dim
  const diceShown: { v: number; used: boolean }[] = [];
  if (g.dice && (g.phase === "move" || g.phase === "between")) {
    const all = diceOf(g.dice[0], g.dice[1]);
    const usedN = all.length - g.left.length;
    if (all.length === 4) all.forEach((d, i) => diceShown.push({ v: d, used: i < usedN }));
    else {
      let rest = g.left.slice();
      for (const d of all) {
        const i = rest.indexOf(d);
        diceShown.push({ v: d, used: i < 0 });
        if (i >= 0) rest = rest.slice(0, i).concat(rest.slice(i + 1));
      }
    }
  }

  const controls = (() => {
    const btn = (label: string, onClick: () => void, disabled: boolean, primary = false, key = label) => (
      <button key={key} type="button" className={`${sh.btn} ${primary ? s.primary : ""}`} onClick={onClick} disabled={disabled}>
        {label}
      </button>
    );
    const row: ReactNode[] = [];
    if (g.phase === "decide" && human(g.turn) && !(online && !round.myTurn)) {
      if (mayDouble(g.match, g.cube, g.turn)) row.push(btn(`${x.double} ×${g.cube.v * 2}`, doDouble, busy || thinking, false, "dbl"));
      row.push(btn(`🎲 ${x.roll}`, doRoll, busy || thinking, true, "roll"));
    } else if (g.phase === "offer" && canAnswer) {
      row.push(btn(x.pass, () => doAnswer(false), false, false, "pass"));
      row.push(btn(`${x.take} ×${g.cube.v * 2}`, () => doAnswer(true), false, true, "take"));
    } else if (g.phase === "between" && !online) {
      row.push(btn(`${x.nextGame} →`, nextGame, busy, true, "next"));
    } else if (g.phase !== "setup" && g.phase !== "idle") {
      row.push(btn(`↶ ${v.undo}`, undo, !g.undo.length || busy || rolling || !human(g.turn) || g.phase !== "move" || (online && sent.current), false, "undo"));
      row.push(btn(`${x.done} ✓`, done, !turnDone || (online && sent.current), true, "done"));
    }
    if (!online && g.phase !== "setup")
      row.push(
        <button
          key="new"
          type="button"
          className={`${sh.btn} ${s.small}`}
          onClick={() => {
            if (g.phase === "over" || g.phase === "idle" || armed) {
              setArmed(false);
              reset(mode);
              return;
            }
            setArmed(true);
            later(() => setArmed(false), 3000);
          }}
        >
          {armed ? x.sure : x.newMatch}
        </button>,
      );
    return row;
  })();

  const opp1 = mode === "2p" ? x.wood : online ? themName : o.hop;
  const whose = (side: Side) => (side === 0 ? (mode === "2p" ? x.green : x.you) : opp1);


  return (
    <GameShell
      locale={locale}
      scene="chess"
      modes={modes}
      mode={mode}
      onMode={(m) => {
        if (online && m !== "online") table.leave();
        if (m === "online") table.setProblem(null);
        reset(m as AnyVsMode);
      }}
      stats={
        <>
          <span className={sh.turn}>
            <span className={`${sh.turnDot} ${actor === 0 ? s.dotG : s.dotW}`} />
            {turnLabel || "—"}
          </span>
          <Stat label={`${x.matchTo(g.match.to)}: ${shownScore[0]}–${shownScore[1]}`}>
            <span className={sh.score3}>
              <b>{shownScore[0]}</b>–<b>{shownScore[1]}</b>
              <small className={s.to}>/{g.match.to}</small>
            </span>
          </Stat>
        </>
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={end}
      help={x.help}
      lesson={lesson?.text}
      teach={!online ? { onClick: useTeach, disabled: !teachable } : null}
      overlay={online && !end ? <OnlineOverlay table={table} locale={locale} game="backgammon" /> : undefined}
      below={
        <>
          <div className={`${sh.controls} ${s.controls}`}>{controls}</div>
          {online && <OnlineBar table={table} locale={locale} colors={seatColors} />}
        </>
      }
    >
      <div
        ref={wrapRef}
        className={s.wrap}
        style={{ "--u": `${u}px` } as CSSProperties}
        role="group"
        aria-label={x.board}
        // the position for the end-to-end checks (checks/backgammon.mjs): nothing here is secret
        data-state={JSON.stringify({ b: g.b, turn: g.turn, phase: g.phase, left: g.left, offer: g.offer, cube: g.cube, score: g.match.score, idle: !rolling && !busy && !thinking, sel })}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={() => {
          dragRef.current = null;
          setDrag(null);
        }}
      >
        <BoardArt persp={persp} />
        <div className={s.mark} style={box({ x: XL, y: F + 0.6, w: 6, h: H - 2 * F - 1.2 })}>
          <SponsorBoardMark locale={locale} size={0.55} opacity={0.2} />
        </div>

        {/* last move, legal targets and Teach me highlights */}
        {lastMarks.map((a, i) => (
          <span key={`l${i}-${a}`} className={`${s.zone} ${s.last}`} style={box(zone(a, 0))} />
        ))}
        {[...targets.keys()].map((p) => {
          const loc: Loc = p === OFF ? "off" : absOf(mover, p);
          return <span key={`t${p}`} className={`${s.zone} ${s.target} ${isTop(typeof loc === "number" ? loc : 0) ? s.fromTop : ""}`} style={box(zone(loc, mover))} />;
        })}
        {[...teachTo].map((loc) => (
          <span key={`tt${loc}`} className={`${s.zone} ${s.teachTo}`} style={box(zone(loc, mover))} />
        ))}
        {[...teachFrom].map((loc) => (
          <span key={`tf${loc}`} className={`${s.zone} ${s.teachFrom}`} style={box(zone(loc, mover))} />
        ))}

        {/* pip counts in the tray */}
        <span className={`${s.pip} ${s.pipTop}`} style={box({ x: XT, y: H / 2 - 0.62, w: TRAY, h: 0.6 })}>
          <i className={s.dotW} />
          {pips(g.b[1])}
        </span>
        <span className={`${s.pip}`} style={box({ x: XT, y: H / 2 + 0.02, w: TRAY, h: 0.6 })}>
          <i className={s.dotG} />
          {pips(g.b[0])}
        </span>

        {/* checkers */}
        <div className={s.layer} aria-hidden="true">
          {([0, 1] as Side[]).map((side) =>
            g.ids[side].map((stack, p) =>
              stack.map((id, k) => {
                const n = stack.length;
                const sp = spot(side, p, k, n);
                const top = k === n - 1;
                const isSel = top && side === mover && sel === p && canMove;
                const can = top && side === mover && sel === null && canMove && sources.has(p);
                const dragging = drag && drag.id === id;
                const style: CSSProperties = {
                  left: pct(sp.x, W),
                  top: pct(sp.y, H),
                  width: pct(sp.slab ? TRAY - 0.16 : D, W),
                  height: pct(sp.slab ? SLAB * 0.86 : D, H),
                  zIndex: dragging ? 60 : 10 + k,
                  transform: dragging ? `translate(${drag.dx}px, ${drag.dy}px) scale(1.12)` : undefined,
                };
                return (
                  <span
                    key={id}
                    className={`${s.ck} ${side === 0 ? s.green : s.wood} ${sp.slab ? s.slab : ""} ${isSel ? s.sel : ""} ${can ? s.can : ""} ${dragging ? s.dragging : ""}`}
                    style={style}
                  >
                    {top && n > 5 && p !== OFF && <b className={s.count}>{n}</b>}
                  </span>
                );
              }),
            ),
          )}
        </div>

        {/* the cube */}
        {showCube && (
          <span
            className={`${s.cube} ${g.phase === "offer" ? s.cubeOffer : ""}`}
            style={box({
              x: XB + (BARW - CUBE) / 2,
              y: g.phase === "offer" || g.cube.owner === null ? H / 2 - CUBE / 2 : g.cube.owner === 0 ? H - F - CUBE - 0.06 : F + 0.06,
              w: CUBE,
              h: CUBE,
            })}
            aria-label={x.cube(g.phase === "offer" ? g.cube.v * 2 : g.cube.v)}
            role="img"
          >
            {g.phase === "offer" ? g.cube.v * 2 : g.cube.owner === null ? 64 : g.cube.v}
          </span>
        )}

        {/* dice */}
        {g.phase === "opening" && (
          <>
            {(rolling || g.open) && <Die v={g.open?.[0] ?? 6} rolling={rolling} dark={false} used={false} style={dieAt(XR + 3 - DIE / 2)} />}
            {(rolling || g.open) && <Die v={g.open?.[1] ?? 1} rolling={rolling} dark used={false} style={dieAt(XL + 3 - DIE / 2)} />}
          </>
        )}
        {g.phase === "move" && rolling && (
          <>
            <Die v={3} rolling dark={diceSide === 1} used={false} style={dieAt((diceSide === 0 ? XR : XL) + 3 - DIE - 0.08)} />
            <Die v={5} rolling dark={diceSide === 1} used={false} style={dieAt((diceSide === 0 ? XR : XL) + 3 + 0.08)} />
          </>
        )}
        {!rolling &&
          diceShown.map((d, i) => {
            const n = diceShown.length;
            const gap = 0.14;
            const x0 = (diceSide === 0 ? XR : XL) + 3 - (n * DIE + (n - 1) * gap) / 2;
            return <Die key={`${g.game}-${i}`} v={d.v} rolling={false} dark={diceSide === 1} used={d.used} style={dieAt(x0 + i * (DIE + gap))} />;
          })}

        {/* keyboard: every point is a button */}
        <div className={s.keys}>
          {Array.from({ length: 24 }, (_, i) => i + 1).map((A) => {
            const own = g.b[0][A] ? g.b[0][A] : 0;
            const theirs = g.b[1][25 - A] ? g.b[1][25 - A] : 0;
            const label = `${x.point(persp === 0 ? A : 25 - A)}${own ? `, ${x.checkers(own, whose(0))}` : ""}${theirs ? `, ${x.checkers(theirs, whose(1))}` : ""}`;
            return (
              <button
                key={A}
                type="button"
                className={s.key}
                style={box(zone(A, 0))}
                aria-label={label}
                tabIndex={canMove ? 0 : -1}
                onClick={(e) => {
                  if (e.detail === 0) choose(A);
                }}
              />
            );
          })}
          <button type="button" className={s.key} style={box(zone("bar", mover))} aria-label={x.bar} tabIndex={canMove ? 0 : -1} onClick={(e) => e.detail === 0 && choose("bar")} />
          <button type="button" className={s.key} style={box(zone("off", mover))} aria-label={x.off} tabIndex={canMove ? 0 : -1} onClick={(e) => e.detail === 0 && choose("off")} />
        </div>

        {/* between games */}
        {(g.phase === "between" || (g.phase === "over" && !end)) && g.ended && (
          <div className={s.banner} role="status">
            <small>{x.game(g.game)}</small>
            <b>
              {g.ended.drop
                ? mode === "2p"
                  ? x.sideWinsGame(sideName(g.ended.winner), 1, g.ended.pts)
                  : g.ended.winner === 0
                    ? x.theyPassed(opp1, g.ended.pts)
                    : x.youPassed(opp1, g.ended.pts)
                : mode === "2p" || (online && g.ended.winner === 1)
                  ? x.sideWinsGame(g.ended.winner === 0 ? x.green : opp1, g.ended.kind, g.ended.pts)
                  : g.ended.winner === 0
                    ? x.youWinGame(g.ended.kind, g.ended.pts)
                    : x.hopWinsGame(g.ended.kind, g.ended.pts)}
            </b>
            <span className={s.bannerScore}>
              <i className={s.dotG} />
              {g.match.score[0]} – {g.match.score[1]}
              <i className={s.dotW} />
              <small>{x.matchTo(g.match.to)}</small>
            </span>
            {g.match.crawford && g.phase === "between" && <small className={s.note}>{x.crawford}</small>}
          </div>
        )}

        {/* before a match */}
        {g.phase === "setup" && !online && (
          <div className={s.setup} role="dialog" aria-label={x.setupTitle}>
            <b className={s.setupTitle}>{x.setupTitle}</b>
            <div className={s.setupRow}>
              <span>{x.lengthLabel}</span>
              <div className={s.chips} role="group" aria-label={x.lengthLabel}>
                {[1, 3, 5].map((n) => (
                  <button key={n} type="button" aria-pressed={setup.to === n} className={s.chip} onClick={() => setSetup({ ...setup, to: n })}>
                    {x.pts(n)}
                  </button>
                ))}
              </div>
            </div>
            <div className={s.setupRow}>
              <span>{x.cubeLabel}</span>
              <div className={s.chips} role="group" aria-label={x.cubeLabel}>
                {[true, false].map((on) => (
                  <button key={String(on)} type="button" aria-pressed={setup.cube === on && setup.to > 1} disabled={setup.to === 1} className={s.chip} onClick={() => setSetup({ ...setup, cube: on })}>
                    {on ? x.cubeOn : x.cubeOff}
                  </button>
                ))}
              </div>
            </div>
            <small className={s.note}>{x.cubeHelp}</small>
            {mode !== "2p" && (tally.w > 0 || tally.l > 0) && (
              <span className={s.tally}>
                {v.wins} <b>{tally.w}</b> · {v.losses} <b>{tally.l}</b>
              </span>
            )}
            <button type="button" className={s.start} onClick={() => startMatch(setup.to, setup.cube)}>
              {x.start}
            </button>
          </div>
        )}
      </div>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}

const dieAt = (x: number): CSSProperties => ({ left: pct(x, W), top: pct(H / 2 - DIE / 2, H), width: pct(DIE, W), height: pct(DIE, H) });

/* ---------------- the board: a wooden case on the lake with sand and coral points ---------------- */

const BoardArt = memo(function BoardArt({ persp }: { persp: Side }) {
  const S = 100;
  const tri = (A: number) => {
    const x0 = colX(A) * S;
    const top = isTop(A);
    const base = top ? F * S : (H - F) * S;
    const tip = top ? (F + PH * 0.97) * S : (H - F - PH * 0.97) * S;
    return `M${x0 + 5} ${base} L${x0 + 50} ${tip} L${x0 + 95} ${base} Z`;
  };
  const label = (A: number) => {
    const top = isTop(A);
    const y = top ? (F + PH + 0.32) * S : (H - F - PH - 0.32) * S;
    return (
      <text key={`n${A}`} x={(colX(A) + 0.5) * S} y={y} className={s.num} textAnchor="middle" dominantBaseline="central">
        {persp === 0 ? A : 25 - A}
      </text>
    );
  };
  const pts = Array.from({ length: 24 }, (_, i) => i + 1);
  return (
    <svg className={s.art} viewBox={`0 0 ${W * S} ${H * S}`} preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="bg-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a36a3a" />
          <stop offset=".5" stopColor="#7d4b24" />
          <stop offset="1" stopColor="#5f3518" />
        </linearGradient>
        <linearGradient id="bg-bar" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5a3217" />
          <stop offset=".5" stopColor="#8a5629" />
          <stop offset="1" stopColor="#5a3217" />
        </linearGradient>
        <radialGradient id="bg-water" cx=".5" cy=".5" r=".75">
          <stop offset="0" stopColor="#1d8796" />
          <stop offset=".7" stopColor="#13606f" />
          <stop offset="1" stopColor="#0c4652" />
        </radialGradient>
        <linearGradient id="bg-sand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2dcaa" />
          <stop offset="1" stopColor="#d9b06a" />
        </linearGradient>
        <linearGradient id="bg-coral" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ee8a5f" />
          <stop offset="1" stopColor="#c6553a" />
        </linearGradient>
        <linearGradient id="bg-tray" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2b1708" />
          <stop offset="1" stopColor="#40230e" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width={W * S} height={H * S} rx="34" fill="url(#bg-wood)" />
      <rect x="6" y="6" width={W * S - 12} height={H * S - 12} rx="30" fill="none" stroke="#c89a62" strokeOpacity=".55" strokeWidth="4" />
      {[XL, XR].map((x0) => (
        <g key={x0}>
          <rect x={x0 * S} y={F * S} width={6 * S} height={(H - 2 * F) * S} rx="10" fill="url(#bg-water)" />
          <path
            d={`M${x0 * S + 40} ${(H / 2) * S - 18} q60 -14 120 0 t120 0 M${x0 * S + 330} ${(H / 2) * S + 22} q50 -12 100 0 t100 0`}
            stroke="#8fe8ff"
            strokeOpacity=".16"
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
          />
        </g>
      ))}
      {pts.map((A) => (
        <g key={A}>
          <path d={tri(A)} fill="#062a33" opacity=".28" transform={`translate(0 ${isTop(A) ? 8 : -8})`} />
          <path d={tri(A)} fill={A % 2 ? "url(#bg-sand)" : "url(#bg-coral)"} />
        </g>
      ))}
      <rect x={XB * S} y="0" width={BARW * S} height={H * S} fill="url(#bg-bar)" />
      <path d={`M${(XB + BARW / 2) * S} ${F * S} V${(H - F) * S}`} stroke="#3b200b" strokeOpacity=".5" strokeWidth="3" />
      <rect x={XT * S} y={F * S} width={TRAY * S} height={(H - 2 * F) * S} rx="10" fill="url(#bg-tray)" />
      <path d={`M${XT * S + 8} ${(H / 2) * S} H${(XT + TRAY) * S - 8}`} stroke="#c89a62" strokeOpacity=".35" strokeWidth="3" />
      {pts.map(label)}
    </svg>
  );
});

/* ---------------- dice: little 3D cubes that tumble ---------------- */

const PIPS: Record<number, number[]> = {
  1: [4],
  2: [2, 6],
  3: [2, 4, 6],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};
const FACE_ROT: Record<number, string> = {
  1: "rotateX(0deg) rotateY(0deg)",
  2: "rotateY(-90deg)",
  3: "rotateX(-90deg)",
  4: "rotateX(90deg)",
  5: "rotateY(90deg)",
  6: "rotateY(180deg)",
};

function Die({ v: val, rolling, dark, used, style }: { v: number; rolling: boolean; dark: boolean; used: boolean; style: CSSProperties }) {
  return (
    <span className={`${s.die} ${dark ? s.dieDark : ""} ${used ? s.used : ""}`} style={style} aria-hidden="true">
      <span className={`${s.dieSpin} ${rolling ? s.spinning : ""}`}>
        <span className={s.cube3} style={{ transform: `rotateX(-14deg) rotateY(18deg) ${FACE_ROT[val] ?? FACE_ROT[1]}` }}>
          {[1, 2, 3, 4, 5, 6].map((f) => (
            <span key={f} className={`${s.face} ${s[`f${f}`]}`}>
              {Array.from({ length: 9 }, (_, k) => (
                <i key={k} className={PIPS[f].includes(k) ? s.dp : undefined} />
              ))}
            </span>
          ))}
        </span>
      </span>
    </span>
  );
}
