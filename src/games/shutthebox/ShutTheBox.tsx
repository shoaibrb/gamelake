"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, Stat, type EndCard } from "../shared/GameShell";
import { SponsorBoardMark } from "../shared/SponsorMark";
import { chrome, vsStrings } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, noise, sfx, tone, unlock } from "../shared/sfx";
import sh from "../shared/shell.module.css";
import { finishVs, readTally, type Tally, type VsMode } from "../shared/vs";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { takeDailyLink, todayKey } from "../shared/dailies";
import { dailyNumber } from "../minesweeper/engine";
import { Die3D } from "../farkle/Dice";
import {
  canOneDie,
  dailyDice,
  dailyPar,
  decide,
  endRound,
  fits,
  full,
  isStuck,
  lesson,
  newGame,
  oneDieOk,
  randomDice,
  roll,
  shut,
  sumOf,
  target,
  tilesOf,
  total,
  type Level,
  type State,
  type Tiles,
} from "./engine";
import { stbStrings } from "./strings";
import s from "./shutthebox.module.css";

type Mode = "solo" | VsMode | "daily" | "online";
/** setup: who's playing · idle: waiting for a roll · rolling · pick: shut tiles · busy: something plays out */
type Phase = "setup" | "idle" | "rolling" | "pick" | "busy" | "over";
type Seat = { kind: "human" | "bot"; char: number };
type Save = { mode: Mode; seats: Seat[]; game: State; day?: string; teach?: boolean };
/** What the table server sends (tables/src/plugins/shutthebox.ts). */
type OnlineEv = {
  n: number;
  seat: number;
  kind: "roll" | "shut";
  dice: number[];
  open: number;
  mask: number;
  stuck: boolean;
  score: number | null;
};
type OnlineGame = {
  tiles: Tiles;
  cur: number;
  open: number;
  dice: number[];
  rolls: number;
  scores: (number | null)[];
  shutBy: number | null;
  n: number;
  last: OnlineEv | null;
};
/** Each die's little offset and turn on the felt, and where it was thrown from. */
type Spot = { dx: number; dy: number; r: number; fx: number; fy: number; d: number };
type Tray = { id: number; spots: Spot[]; rolling: boolean };
type Flash = { kind: "shut" | "stuck"; text: string; key: number };
type Hint = { mask?: number; one?: boolean; roll?: boolean; text: string };
type SoloStats = { played: number; sum: number; best: number | null; shut: number; streak: number; bestStreak: number };

const SAVE = "gl-shutthebox-save";
const FAST = "gl-shutthebox-fast";
const SETUP = "gl-shutthebox-setup";
const STATS = "gl-shutthebox-solo";
const ONE_KEY = "gl-shutthebox-one";

/** Seat colours: you, Hops, Pip, Shelly (calm, readable on the dark table). */
const SEAT = ["#f2b86b", "#7cc7d9", "#c6a6ec", "#9fd6a2"];

/** Timings in ms: [normal, fast] */
const T = {
  roll: [720, 380],
  botRoll: [700, 300],
  botPick: [650, 280],
  botShut: [520, 240],
  shut: [520, 300],
  stuck: [1700, 900],
  shutBox: [1700, 1100],
};

function store<V>(k: string, v?: V | null): V | null {
  try {
    if (v === undefined) {
      const raw = localStorage.getItem(k);
      return raw ? (JSON.parse(raw) as V) : null;
    }
    if (v === null) localStorage.removeItem(k);
    else localStorage.setItem(k, JSON.stringify(v));
  } catch {
    /* storage unavailable */
  }
  return null;
}

/** Hops' score on today's dice, worked out once a day. */
function parFor(day: string): number {
  const hit = store<{ day: string; par: number }>("gl-shutthebox-par");
  if (hit && hit.day === day && Number.isFinite(hit.par)) return hit.par;
  const par = dailyPar(day);
  store("gl-shutthebox-par", { day, par });
  return par;
}

const newSpot = (k: number): Spot => ({
  dx: Math.round((Math.random() - 0.5) * 16),
  dy: Math.round((Math.random() - 0.5) * 18),
  r: Math.round((Math.random() - 0.5) * 50),
  fx: Math.round(-40 + Math.random() * 80),
  fy: Math.round(50 + Math.random() * 40),
  d: k * 60 + Math.round(Math.random() * 40),
});
const EMPTY_TRAY: Tray = { id: 0, spots: [], rolling: false };
const join = (mask: number) => tilesOf(mask).sort((a, b) => b - a).join(" + ");

/** A test hook for automated checks: faces queued on window.__glDice are rolled first. */
function queued(n: number): number[] | null {
  const q = (window as unknown as { __glDice?: unknown }).__glDice;
  if (!Array.isArray(q) || q.length < n) return null;
  const out = q.splice(0, n).map((x) => Math.max(1, Math.min(6, Math.round(Number(x)) || 1)));
  return out;
}

/** Wooden clacks and the dice, from the shared synth. */
const bsfx = {
  rattle() {
    for (let k = 0; k < 8; k++) {
      noise(0.03, { from: 2600 + Math.random() * 2400, to: 1200, vol: 0.12, delay: k * 0.055 + Math.random() * 0.02 });
      if (k % 3 === 0) tone(900 + Math.random() * 500, 0.02, { type: "square", vol: 0.022, delay: k * 0.055 });
    }
  },
  land(n: number) {
    for (let k = 0; k < n; k++) {
      noise(0.04, { from: 3400, to: 900, vol: 0.2, delay: k * 0.05 });
      tone(700 - k * 60, 0.05, { type: "triangle", vol: 0.08, delay: k * 0.05 });
    }
  },
  /** A tile flipping down onto the wood. */
  clack(k = 0) {
    noise(0.045, { from: 2400, to: 500, vol: 0.26, delay: k * 0.07 });
    tone(196 - k * 6, 0.07, { type: "triangle", vol: 0.12, delay: k * 0.07 });
  },
  pick(on: boolean) {
    tone(on ? 620 : 470, 0.05, { type: "triangle", vol: 0.07 });
  },
  stuck() {
    tone(392, 0.18, { type: "triangle", vol: 0.11, slide: 0.9 });
    tone(294, 0.32, { type: "triangle", vol: 0.11, slide: 0.85, delay: 0.16 });
  },
  /** Every tile shut: a soft, rising chime. */
  shutBox() {
    [523, 659, 784, 1047].forEach((f, k) => tone(f, k === 3 ? 0.7 : 0.26, { type: "sine", vol: 0.12, delay: k * 0.13 }));
    [392, 523, 659].forEach((f, k) => tone(f, 0.9, { type: "triangle", vol: 0.04, delay: 0.55 + k * 0.03 }));
  },
  /** Tiles standing back up for the next round. */
  reset(n: number) {
    for (let k = 0; k < n; k++) noise(0.02, { from: 3000, to: 1500, vol: 0.07, delay: k * 0.035 });
  },
};

export function ShutTheBox({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const t = stbStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const fmt = useCallback((n: number) => n.toLocaleString(locale), [locale]);

  const [mode, setModeState] = useState<Mode>("solo");
  const [count, setCount] = useState(2);
  const [tilesPick, setTilesPick] = useState<Tiles>(9);
  const [seats, setSeatsState] = useState<Seat[]>([{ kind: "human", char: 0 }]);
  const [game, setGameState] = useState<State>(() => newGame(1));
  const [phase, setPhaseState] = useState<Phase>("setup");
  const [tray, setTray] = useState<Tray>(EMPTY_TRAY);
  /** The dice from the last roll, left on the felt (dimmed) after tiles are shut. */
  const [lastDice, setLastDice] = useState<number[] | null>(null);
  const [sel, setSelState] = useState(0);
  const [botSel, setBotSel] = useState(0);
  const [one, setOneState] = useState(true);
  const [flash, setFlash] = useState<Flash | null>(null);
  const [nudge, setNudge] = useState<{ tile: number; key: number } | null>(null);
  const [boxShut, setBoxShut] = useState(false);
  const [fast, setFast] = useState(false);
  const [teachOn, setTeachOn] = useState(false);
  const [hint, setHint] = useState<Hint | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.setupTitle);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [tally, setTally] = useState<Tally>({ w: 0, l: 0, d: 0 });
  const [end, setEnd] = useState<EndCard | null>(null);
  const [daily, setDaily] = useState<{ day: string; par: number } | null>(null);
  const [dailyDone, setDailyDone] = useState(false);
  const [stats, setStats] = useState<Record<string, SoloStats>>({});
  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  // the latest values, for timers
  const gameRef = useRef(game);
  const phaseRef = useRef<Phase>("setup");
  const modeRef = useRef<Mode>("solo");
  const seatsRef = useRef(seats);
  const selRef = useRef(0);
  const oneRef = useRef(true);
  const fastRef = useRef(false);
  const teachRef = useRef(false);
  const teachUsed = useRef(false);
  const countRef = useRef(2);
  const tilesRef = useRef<Tiles>(9);
  const firstRef = useRef(0);
  const dailyRef = useRef<{ day: string; par: number } | null>(null);
  const timers = useRef<number[]>([]);
  const flashKey = useRef(0);
  const rollId = useRef(0);
  /** Online: what a tap or a button does (set each render). */
  const onlineAct = useRef<{ tap: (n: number) => void; roll: () => void }>({ tap: () => {}, roll: () => {} });

  const setGame = (g: State) => {
    gameRef.current = g;
    setGameState(g);
  };
  const setPhase = (p: Phase) => {
    phaseRef.current = p;
    setPhaseState(p);
  };
  const setMode = (m: Mode) => {
    modeRef.current = m;
    setModeState(m);
  };
  const setSeats = (st: Seat[]) => {
    seatsRef.current = st;
    setSeatsState(st);
  };
  const setSel = (m: number) => {
    selRef.current = m;
    setSelState(m);
  };
  const setOne = (x: boolean) => {
    oneRef.current = x;
    setOneState(x);
  };
  const later = (key: keyof typeof T, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, T[key][fastRef.current ? 1 : 0]));
  };
  const clearTimers = () => {
    timers.current.forEach((id) => clearTimeout(id));
    timers.current = [];
  };
  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);
  const showFlash = (kind: Flash["kind"], text: string) => setFlash({ kind, text, key: ++flashKey.current });
  const throwDice = (n: number) => setTray({ id: ++rollId.current, spots: Array.from({ length: n }, (_, k) => newSpot(k)), rolling: true });

  /** Every tile shut: a calm glow along the box, a chime and a little splash of light. */
  const celebrate = () => {
    setBoxShut(true);
    bsfx.shutBox();
    haptic([20, 40, 20, 40, 60]);
    const r = boxRef.current?.getBoundingClientRect();
    const st = stage.current?.getBoundingClientRect();
    if (r && st) {
      particles.current?.burst(r.left - st.left + r.width / 2, r.top - st.top + r.height * 0.3);
      window.setTimeout(() => particles.current?.burst(r.left - st.left + r.width * 0.25, r.top - st.top + r.height * 0.25), 260);
      window.setTimeout(() => particles.current?.burst(r.left - st.left + r.width * 0.75, r.top - st.top + r.height * 0.25), 480);
    }
  };

  const nameOf = (i: number) => {
    const st = seatsRef.current[i];
    if (modeRef.current === "2p") return t.player(i + 1);
    return t.names[st?.char ?? i];
  };
  const level = (): Level => {
    const m = modeRef.current;
    return m === "easy" || m === "medium" || m === "hard" ? m : "medium";
  };
  const seatsFor = (m: Mode, n: number): Seat[] =>
    m === "solo" || m === "daily"
      ? [{ kind: "human", char: 0 }]
      : Array.from({ length: n }, (_, i) => ({ kind: m === "2p" || i === 0 ? "human" : "bot", char: i }));
  const isMe = (i: number) => modeRef.current !== "2p" && seatsRef.current[i]?.kind === "human";

  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const table = useTable({
    game: "shutthebox",
    locale,
    // quick match found nobody: a normal Medium game against Hops
    onNoOpponent: () => {
      countRef.current = 2;
      setCount(2);
      setMode("medium");
      setTally(readTally("shutthebox-medium"));
      begin();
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

  useEffect(() => {
    setProfile(loadProfile());
    const f = !!store<boolean>(FAST);
    fastRef.current = f;
    setFast(f);
    setOne(store<boolean>(ONE_KEY) !== false);
    const su = store<{ tiles?: number; count?: number }>(SETUP);
    if (su?.tiles === 12) {
      tilesRef.current = 12;
      setTilesPick(12);
    }
    if (su?.count && su.count >= 2 && su.count <= 4) {
      countRef.current = su.count;
      setCount(su.count);
    }
    setStats(store<Record<string, SoloStats>>(STATS) ?? {});
    setDailyDone(!!store(`gl-shutthebox-daily-${todayKey()}`));
    // opened from an invite link: go straight to that table
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      setTally(readTally("shutthebox-online"));
      say("idle", o.pickTitle);
      void table.join(code.toUpperCase());
      return clearTimers;
    }
    if (takeDailyLink()) {
      beginDaily();
      return clearTimers;
    }
    const sv = store<Save>(SAVE);
    if (
      sv &&
      sv.game &&
      Array.isArray(sv.game.scores) &&
      sv.seats?.length === sv.game.n &&
      (sv.game.tiles === 9 || sv.game.tiles === 12) &&
      !sv.game.over &&
      (sv.mode !== "daily" || sv.day === todayKey())
    ) {
      setMode(sv.mode);
      if (sv.mode !== "solo" && sv.mode !== "daily") {
        countRef.current = sv.seats.length;
        setCount(sv.seats.length);
      }
      tilesRef.current = sv.game.tiles;
      setTilesPick(sv.game.tiles);
      setSeats(sv.seats);
      setTally(readTally(`shutthebox-${sv.mode}`));
      teachUsed.current = !!sv.teach;
      firstRef.current = sv.game.first;
      if (sv.mode === "daily" && sv.day) {
        const d = { day: sv.day, par: parFor(sv.day) };
        dailyRef.current = d;
        setDaily(d);
      }
      resume(sv.game);
    } else {
      setTally(readTally("shutthebox-solo"));
      say("idle", t.setupSolo);
    }
    return clearTimers;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const save = (g: State) => {
    if (modeRef.current === "online") return;
    store<Save>(SAVE, { mode: modeRef.current, seats: seatsRef.current, game: g, day: dailyRef.current?.day, teach: teachUsed.current });
  };

  const resetView = () => {
    setSel(0);
    setBotSel(0);
    setHint(null);
    setFlash(null);
    setBoxShut(false);
    setLastDice(null);
    setTray(EMPTY_TRAY);
  };

  /** Back to the "who's playing" card for a mode. */
  const toSetup = (m: Mode) => {
    clearTimers();
    setMode(m);
    setTally(readTally(`shutthebox-${m}`));
    setEnd(null);
    resetView();
    store(SAVE, null);
    dailyRef.current = null;
    setDaily(null);
    if (m === "daily") {
      beginDaily();
      return;
    }
    const st = seatsFor(m, countRef.current);
    setSeats(st);
    firstRef.current = 0;
    setGame(newGame(st.length, { tiles: tilesRef.current }));
    setPhase("setup");
    say("idle", m === "online" ? o.pickTitle : m === "solo" ? t.setupSolo : m === "2p" ? t.setupFriends : t.setupBots);
  };

  function begin() {
    unlock();
    clearTimers();
    const m = modeRef.current;
    const st = seatsFor(m, countRef.current);
    setSeats(st);
    setEnd(null);
    resetView();
    teachUsed.current = teachRef.current;
    store(SETUP, { tiles: tilesRef.current, count: countRef.current });
    sfx.flag();
    startRound(newGame(st.length, { tiles: tilesRef.current, first: firstRef.current % st.length }));
  }

  /** Play again: the next player starts this time. */
  const again = () => {
    firstRef.current = (firstRef.current + 1) % Math.max(1, seatsRef.current.length);
    begin();
  };

  function beginDaily() {
    clearTimers();
    const day = todayKey();
    const d = { day, par: parFor(day) };
    dailyRef.current = d;
    setDaily(d);
    setMode("daily");
    setTally(readTally("shutthebox-daily"));
    setSeats(seatsFor("daily", 1));
    setEnd(null);
    resetView();
    teachUsed.current = teachRef.current;
    startRound(newGame(1, { tiles: 9 }), false, true);
    say("happy", store(`gl-shutthebox-daily-${day}`) ? t.daily.done : t.daily.intro(d.par));
  }

  /** A saved game: back to the dice on the table, or to the next roll. */
  function resume(g: State) {
    if (g.dice.length && !isStuck(g)) {
      setGame(g);
      setTray({ id: ++rollId.current, spots: g.dice.map((_, k) => newSpot(k)), rolling: false });
      setPhase("pick");
      if (seatsRef.current[g.cur]?.kind === "bot") botStep(g);
      else say("happy", t.resume);
      return;
    }
    if (g.dice.length) {
      // the round had already run out of fits: settle it
      const next = endRound(g);
      if (next) {
        if (next.over) {
          setGame(next);
          finish(next);
        } else startRound(next);
        return;
      }
    }
    startRound(g, true);
  }

  /** The prompt for whoever is about to roll. */
  function rollPrompt(g: State, resumed = false) {
    const p = seatsRef.current[g.cur];
    if (p?.kind === "bot") return;
    if (teachRef.current) {
      showHint(g);
      return;
    }
    if (resumed) say("happy", t.resume);
    else if (canOneDie(g)) say("idle", t.chooseDice);
    else say("idle", t.tapRoll);
  }

  /** A player's round begins: the tiles stand up, the dice are cleared. */
  function startRound(g: State, resumed = false, quiet = false) {
    resetView();
    setGame(g);
    if (g.over) {
      finish(g);
      return;
    }
    save(g);
    setPhase("idle");
    if (g.done > 0) bsfx.reset(g.tiles);
    const p = seatsRef.current[g.cur];
    const goal = target(g);
    if (p.kind === "bot") {
      say(p.char === 1 ? "think" : "idle", `${t.roundOf(nameOf(g.cur))}${goal !== null ? ` · ${t.toBeat(goal)}` : ""}`);
      later("botRoll", () => doRoll());
      return;
    }
    if (quiet) return;
    if (teachRef.current) showHint(g);
    else if (resumed) say("happy", t.resume);
    else if (modeRef.current === "2p") say("idle", `${t.passTo(nameOf(g.cur))}${goal !== null ? ` ${t.toBeat(goal)}` : ""}`);
    else if (goal !== null) say("idle", `${t.toBeat(goal)} ${t.tapRoll}`);
    else say("idle", t.tapRoll);
  }

  function doRoll() {
    const ph = phaseRef.current;
    if (ph !== "idle") return;
    const g = gameRef.current;
    if (g.over || g.dice.length) return;
    const bot = seatsRef.current[g.cur]?.kind === "bot";
    let useOne = false;
    if (canOneDie(g)) {
      if (bot) {
        const p = decide(g, level());
        useOne = p?.kind === "roll" && p.one;
      } else useOne = oneRef.current;
    }
    const n = useOne ? 1 : 2;
    const dl = dailyRef.current;
    const faces = queued(n) ?? (modeRef.current === "daily" && dl ? dailyDice(dl.day, g.rolls, n) : randomDice(n, Math.random));
    const next = roll(g, faces);
    if (!next) return;
    setPhase("rolling");
    setHint(null);
    setSel(0);
    setBotSel(0);
    setLastDice(null);
    bsfx.rattle();
    setGame(next);
    throwDice(n);
    later("roll", () => land(next));
  }

  function land(g: State) {
    setTray((tr) => ({ ...tr, rolling: false }));
    bsfx.land(g.dice.length);
    const human = seatsRef.current[g.cur]?.kind === "human";
    if (human) haptic(8);
    const sum = total(g.dice);
    if (isStuck(g)) {
      const score = sumOf(g.open);
      setPhase("busy");
      bsfx.stuck();
      showFlash("stuck", String(score));
      say(isMe(g.cur) || modeRef.current === "2p" || modeRef.current === "solo" ? "nervous" : "idle", isMe(g.cur) ? t.stuckYou(sum, score) : t.stuckOther(nameOf(g.cur), sum, score));
      later("stuck", () => {
        const next = endRound(g);
        if (!next) return;
        if (next.over) {
          setGame(next);
          setLastDice(g.dice);
          finish(next);
        } else startRound(next);
      });
      return;
    }
    save(g);
    setPhase("pick");
    if (!human) {
      botStep(g);
      return;
    }
    if (teachRef.current) showHint(g);
    else say("idle", t.pick(sum));
  }

  /** "Teach me": Hops picks the best move and says why, in plain words. */
  function showHint(g: State) {
    const l = lesson(g);
    if (!l) return;
    teachUsed.current = true;
    let h: Hint;
    if (l.kind === "roll") h = { roll: true, text: t.teach.start };
    else if (l.kind === "dice") {
      const p1 = l.f1 / 6;
      const p2 = l.f2 / 36;
      const text = l.one
        ? p1 >= p2
          ? t.teach.oneDie(l.f1, l.f2)
          : t.teach.oneLow
        : p2 >= 1 && p1 >= 1
          ? t.teach.twoAll
          : p2 >= p1
            ? t.teach.twoDice(l.f1, l.f2)
            : t.teach.twoBig;
      h = { one: l.one, roll: true, text };
    } else {
      const x = join(l.mask);
      const text =
        (g.open & ~l.mask) === 0
          ? t.teach.last(x)
          : l.only
            ? t.teach.only(x, total(g.dice))
            : l.alt !== null && l.pct > l.altPct
              ? t.teach.best(x, l.pct, join(l.alt), l.altPct)
              : t.teach.high(x);
      h = { mask: l.mask, text };
    }
    setHint(h);
    say("think", h.text);
  }

  function botStep(g: State) {
    const p = decide(g, level());
    if (!p || p.kind !== "shut") return;
    const ch = seatsRef.current[g.cur]?.char ?? 1;
    later("botPick", () => {
      if (phaseRef.current !== "pick") return;
      setBotSel(p.mask);
      sfx.pop(3);
      say(ch === 1 ? "happy" : "idle", t.shuts(nameOf(g.cur), join(p.mask)));
      later("botShut", () => doShut(p.mask));
    });
  }

  function doShut(mask: number) {
    if (phaseRef.current !== "pick") return;
    const g = gameRef.current;
    const next = shut(g, mask);
    if (!next) return;
    const who = g.cur;
    setPhase("busy");
    setHint(null);
    setSel(0);
    setBotSel(0);
    setLastDice(g.dice);
    setGame(next);
    tilesOf(mask).forEach((_, k) => window.setTimeout(() => bsfx.clack(0), 90 + k * 70));
    if (seatsRef.current[who]?.kind === "human") haptic(10);
    if (next.over) {
      // the box is shut: an instant win
      store(SAVE, null);
      later("shut", () => {
        celebrate();
        showFlash("shut", t.shutShout);
        say(isMe(who) || modeRef.current === "2p" || modeRef.current === "solo" || modeRef.current === "daily" ? "win" : "happy", isMe(who) || modeRef.current === "solo" || modeRef.current === "daily" ? t.youShutBox : t.otherShutBox(nameOf(who)));
        later("shutBox", () => finish(next));
      });
      return;
    }
    save(next);
    later("shut", () => {
      setPhase("idle");
      if (seatsRef.current[next.cur]?.kind === "bot") later("botRoll", () => doRoll());
      else rollPrompt(next);
    });
  }

  function finish(g: State) {
    setPhase("over");
    store(SAVE, null);
    const m = modeRef.current;
    if (m === "daily") {
      finishDaily(g);
      return;
    }
    if (m === "solo") {
      finishSolo(g);
      return;
    }
    const vm = m as VsMode;
    const w = g.winner;
    const draw = w === "draw" || w === null;
    const youWon = !draw && (vm === "2p" || w === 0);
    const result: "won" | "lost" | "draw" = draw ? "draw" : youWon ? "won" : "lost";
    const r = finishVs("shutthebox", vm, result, null, teachUsed.current);
    setProfile(r.profile);
    setTally(r.tally);
    const winName = typeof w === "number" ? nameOf(w) : "";
    if (result === "won") {
      window.setTimeout(() => {
        sfx.win();
        if (g.shutBy === null) particles.current?.fireworks();
      }, 300);
      if (g.shutBy === null) say(vm === "2p" ? "win" : "lost", vm === "2p" ? t.wins(winName) : t.winBody);
    } else if (result === "lost") {
      if (g.shutBy === null) {
        sfx.unflag();
        say(seatsRef.current[w as number]?.char === 1 ? "win" : "think", t.wins(winName));
      }
    } else say("think", t.tie);
    const who = vm === "2p" && typeof w === "number" ? w : 0;
    const mine = g.scores[who] ?? 0;
    const others = g.scores.filter((x, i): x is number => i !== who && x !== null);
    const margin = others.length ? Math.min(...others) - mine : 99;
    const stars = g.shutBy === who ? 3 : margin >= 10 ? 2 : 1;
    const shutTitle = g.shutBy !== null ? (isMe(g.shutBy) ? t.youShutBox : t.otherShutBox(nameOf(g.shutBy))) : null;
    window.setTimeout(
      () =>
        setEnd({
          result,
          title: shutTitle ?? (draw ? t.tie : vm === "2p" ? t.wins(winName) : youWon ? v.youWin : t.wins(winName)),
          body: draw ? undefined : youWon ? (vm === "2p" ? undefined : t.winBody) : t.loseBody,
          stars: vm === "2p" || !youWon ? undefined : stars,
          cells: g.scores.slice(0, 4).map((x, i) => ({ label: nameOf(i), value: x === null ? "—" : fmt(x) })),
          xp: r.xp,
          hats: r.hats,
          leveled: r.leveled,
          primary: { label: c.playAgain, onClick: again },
          secondary: { label: t.changePlayers, onClick: () => toSetup(vm) },
        }),
      900,
    );
  }

  function finishSolo(g: State) {
    const score = g.scores[0] ?? sumOf(g.open);
    const key = String(g.tiles);
    const all = store<Record<string, SoloStats>>(STATS) ?? {};
    const prev = all[key] ?? { played: 0, sum: 0, best: null, shut: 0, streak: 0, bestStreak: 0 };
    const practice = teachUsed.current;
    let newBest = false;
    const now: SoloStats = { ...prev };
    if (!practice) {
      now.played++;
      now.sum += score;
      newBest = prev.best !== null && score < prev.best;
      if (prev.best === null || score < prev.best) now.best = score;
      if (score === 0) {
        now.shut++;
        now.streak++;
        now.bestStreak = Math.max(now.bestStreak, now.streak);
      } else now.streak = 0;
      all[key] = now;
      store(STATS, all);
      setStats({ ...all });
    }
    const cap = g.tiles === 12 ? 78 : 45;
    const p0 = profile ?? loadProfile();
    // Solo rounds earn XP but stay off the leaderboards (those are wins against Hops and the Daily)
    const r = recordGame(p0, { won: true, score: Math.round(((cap - score) / cap) * 600), difficulty: "shutthebox-solo", practice: true });
    setProfile({ ...p0 });
    const good = g.tiles === 12 ? 24 : 6;
    const okAt = g.tiles === 12 ? 40 : 12;
    const stars = score === 0 ? 3 : score <= good ? 2 : score <= okAt ? 1 : 0;
    if (score > 0) say(stars ? "happy" : "nervous", t.soloBody(score));
    window.setTimeout(
      () =>
        setEnd({
          result: stars ? "won" : "lost",
          title: score === 0 ? t.soloEnd.shut : stars >= 2 ? t.soloEnd.good : stars ? t.soloEnd.ok : t.soloEnd.tough,
          body: t.soloBody(score),
          stars: stars || undefined,
          cells: [
            { label: t.score, value: fmt(score) },
            { label: t.best, value: now.best === null ? "—" : fmt(now.best) },
            { label: t.average, value: now.played ? (now.sum / now.played).toLocaleString(locale, { maximumFractionDigits: 1 }) : "—" },
            { label: t.streak, value: fmt(now.streak) },
          ],
          xp: r.xpGained,
          hats: r.newHats,
          leveled: r.leveledUp,
          newBest,
          primary: { label: c.playAgain, onClick: begin },
          secondary: { label: t.changePlayers, onClick: () => toSetup("solo") },
        }),
      score === 0 ? 400 : 900,
    );
  }

  function finishDaily(g: State) {
    const dl = dailyRef.current;
    if (!dl) return;
    const pts = g.scores[0] ?? sumOf(g.open);
    const won = pts <= dl.par;
    const first = !store(`gl-shutthebox-daily-${dl.day}`);
    const p0 = profile ?? loadProfile();
    const r = recordGame(p0, { won, score: Math.round(((45 - pts) / 45) * 600), difficulty: "shutthebox-daily", daily: dl.day, practice: teachUsed.current || !first });
    setProfile({ ...p0 });
    if (first) store(`gl-shutthebox-daily-${dl.day}`, { pts, par: dl.par });
    setDailyDone(true);
    if (won && g.shutBy === null)
      window.setTimeout(() => {
        sfx.win();
        particles.current?.fireworks();
      }, 300);
    if (g.shutBy === null) say(won ? "win" : "happy", won ? t.daily.win(pts, dl.par) : t.daily.lose(pts, dl.par));
    window.setTimeout(
      () =>
        setEnd({
          result: won ? "won" : "lost",
          title: c.dailyTitle(dailyNumber()),
          body: won ? t.daily.win(pts, dl.par) : t.daily.lose(pts, dl.par),
          stars: won ? (pts === 0 ? 3 : pts < dl.par ? 2 : 1) : 0,
          cells: [
            { label: t.score, value: fmt(pts) },
            { label: t.daily.par, value: fmt(dl.par) },
            { label: t.openSum, value: String(tilesOf(g.open).length) },
          ],
          xp: r.xpGained,
          hats: r.newHats,
          leveled: r.leveledUp,
          share: `${c.dailyTitle(dailyNumber())} · ${t.score} ${fmt(pts)} (${t.daily.par} ${fmt(dl.par)})`,
          primary: { label: t.daily.again, onClick: () => toSetup("solo") },
        }),
      g.shutBy === null ? 1000 : 400,
    );
  }

  /* ---------------- input ---------------- */

  const localHuman = () => seatsRef.current[gameRef.current.cur]?.kind === "human";

  /** Tap a tile while picking: add it to the set (shut as soon as the set adds up), or take it back out. */
  const pickTile = (tl: number, open: number, dice: number[], tiles: Tiles, commit: (mask: number) => void) => {
    const bit = 1 << (tl - 1);
    if (!(open & bit)) return;
    const cur = selRef.current;
    if (cur & bit) {
      setSel(cur & ~bit);
      bsfx.pick(false);
      return;
    }
    const want = total(dice);
    const next = cur | bit;
    const ok = fits(tiles, open, want).some((m) => (m & next) === next);
    if (!ok) {
      sfx.unflag();
      setNudge({ tile: tl, key: Date.now() });
      say("think", sumOf(next) > want ? t.tooMuch(want) : t.pick(want));
      return;
    }
    setSel(next);
    bsfx.pick(true);
    if (sumOf(next) === want) commit(next);
  };

  const tapTile = (tl: number) => {
    unlock();
    if (modeRef.current === "online") return onlineAct.current.tap(tl);
    const g = gameRef.current;
    if (phaseRef.current !== "pick" || !localHuman()) return;
    pickTile(tl, g.open, g.dice, g.tiles, (m) => doShut(m));
  };

  const pressRoll = () => {
    unlock();
    if (modeRef.current === "online") return onlineAct.current.roll();
    if (!localHuman()) return;
    doRoll();
  };

  const chooseOne = (x: boolean) => {
    setOne(x);
    store(ONE_KEY, x);
    sfx.tap();
  };

  // keyboard: 1–9 picks a tile, Space/Enter or R rolls
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA")) return;
      if (/^[1-9]$/.test(e.key)) tapTile(Number(e.key));
      else if ((e.key === " " || e.key === "Enter" || e.key === "r" || e.key === "R") && !(el && el.tagName === "BUTTON")) {
        e.preventDefault();
        pressRoll();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleTeach = () => {
    const on = !teachRef.current;
    teachRef.current = on;
    setTeachOn(on);
    if (!on) {
      setHint(null);
      return;
    }
    if (!localHuman()) return;
    if (phaseRef.current === "pick" || phaseRef.current === "idle") showHint(gameRef.current);
  };
  const toggleFast = () => {
    const f = !fastRef.current;
    fastRef.current = f;
    setFast(f);
    store(FAST, f);
  };

  const modes: { id: Mode; label: string; daily?: boolean; done?: boolean }[] = [
    { id: "solo", label: t.solo },
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "2p", label: t.friends },
    { id: "daily", label: c.daily, daily: true, done: dailyDone },
    ...(onlineMode(table, embedded, "online", o.online) as { id: Mode; label: string }[]),
  ];

  /* ---------------- online: the table server owns the game and rolls the dice ---------------- */
  const round = useOnlineRound({
    table,
    locale,
    game: "shutthebox",
    active: online,
    profile,
    setProfile: (p) => {
      setProfile(p);
      setTally(readTally("shutthebox-online"));
    },
    setEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
    // Hops narrates the rolls himself, below
    narrate: false,
  });
  const view = round.view;
  const og = online && view?.g ? (view.g as OnlineGame) : null;
  const me = view?.you ?? 0;
  const [oBusy, setOBusy] = useState(false);
  /** While a roll nothing fitted plays out, the box still shows that seat's tiles. */
  const [hold, setHold] = useState<{ open: number; dice: number[]; cur: number } | null>(null);
  const otimers = useRef<number[]>([]);
  const seen = useRef<{ round: number; n: number } | null>(null);
  const oName = (i: number) => (i === me ? o.you : round.nameOf(i));
  const clearOTimers = () => {
    otimers.current.forEach((id) => clearTimeout(id));
    otimers.current = [];
  };
  const oLater = (ms: number, fn: () => void) => otimers.current.push(window.setTimeout(fn, ms));

  // a new event from the table: tumble the dice or flip the tiles, and Hops says what happened
  useEffect(() => {
    if (!online || !og || !view) {
      seen.current = null;
      clearOTimers();
      setOBusy(false);
      setHold(null);
      return;
    }
    const prev = seen.current;
    if (prev && prev.round === view.round && prev.n === og.n) return;
    seen.current = { round: view.round, n: og.n };
    clearOTimers();
    setOBusy(false);
    setSel(0);
    setHold(null);
    const playing = view.status === "playing";
    const sayTurn = () => {
      if (!playing) return;
      if (og.cur !== me) say("think", t.roundOf(oName(og.cur)));
      else if (og.dice.length) say("idle", t.pick(total(og.dice)));
      else if (oneDieOk(og.tiles, og.open)) say("idle", t.chooseDice);
      else {
        const sc = og.scores.filter((x, i): x is number => x !== null && i !== me);
        say("idle", sc.length ? `${t.toBeat(Math.min(...sc))} ${t.tapRoll}` : t.tapRoll);
      }
    };
    const showNow = () => {
      setFlash(null);
      setBoxShut(false);
      setLastDice(null);
      setTray(og.dice.length ? { id: ++rollId.current, spots: og.dice.map((_, k) => newSpot(k)), rolling: false } : EMPTY_TRAY);
    };
    const L = og.last;
    // a new round, or (re)joining a game in progress: just show it
    if (!prev || prev.round !== view.round || og.n - prev.n > 1 || !L || L.n !== og.n) {
      showNow();
      if (playing && og.n === 0) sfx.flag();
      sayTurn();
      return;
    }
    if (L.kind === "shut") {
      setLastDice(L.dice);
      setTray((tr) => ({ ...tr, rolling: false }));
      tilesOf(L.mask).forEach((_, k) => window.setTimeout(() => bsfx.clack(0), 60 + k * 70));
      if (L.open === 0) {
        setHold({ open: 0, dice: [], cur: L.seat });
        oLater(T.shut[0], () => {
          celebrate();
          showFlash("shut", t.shutShout);
          say(L.seat === me ? "win" : "happy", L.seat === me ? t.youShutBox : t.otherShutBox(oName(L.seat)));
        });
        return;
      }
      if (L.seat !== me) say("think", t.shuts(oName(L.seat), join(L.mask)));
      oLater(T.shut[0], sayTurn);
      return;
    }
    // a roll
    setLastDice(null);
    if (L.stuck) setHold({ open: L.open, dice: L.dice, cur: L.seat });
    throwDice(L.dice.length);
    bsfx.rattle();
    if (L.seat !== me) say("think", t.rolling(oName(L.seat)));
    oLater(T.roll[0], () => {
      setTray((tr) => ({ ...tr, rolling: false }));
      bsfx.land(L.dice.length);
      if (L.seat === me) haptic(8);
      if (!L.stuck) {
        sayTurn();
        return;
      }
      const sum = total(L.dice);
      const score = L.score ?? sumOf(L.open);
      bsfx.stuck();
      showFlash("stuck", String(score));
      say(L.seat === me ? "nervous" : "idle", L.seat === me ? t.stuckYou(sum, score) : t.stuckOther(oName(L.seat), sum, score));
      oLater(T.stuck[0], () => {
        setHold(null);
        showNow();
        if (playing) bsfx.reset(og.tiles);
        sayTurn();
      });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, og?.n, view?.round, !!og]);
  useEffect(() => clearOTimers, []);

  // a player left mid-game and Hops took their seat: say so
  const bots = view ? view.seats.map((p) => !!p?.bot) : [];
  const botsSeen = useRef<string>("");
  useEffect(() => {
    if (!online || !view) return;
    const key = `${view.round}:${bots.join()}`;
    const before = botsSeen.current;
    botsSeen.current = key;
    if (view.status !== "playing" || !before.startsWith(`${view.round}:`)) return;
    const was = before.slice(before.indexOf(":") + 1).split(",");
    const i = bots.findIndex((b, k) => b && was[k] === "false");
    if (i >= 0) say("happy", t.onlineHopTakes(view.seats[i]?.name ?? ""));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, view?.round, bots.join()]);

  const oMyTurn = !!og && round.myTurn && og.cur === me && view?.status === "playing" && !hold;
  const oCanAct = oMyTurn && !oBusy && !tray.rolling;
  const oSend = (m: unknown) => {
    setOBusy(true);
    table.send({ t: "move", m });
    // the table normally answers at once; if it doesn't, free the board again
    oLater(5000, () => {
      setOBusy(false);
      setSel(0);
    });
  };
  onlineAct.current = {
    tap: (tl) => {
      if (!og || !oCanAct || !og.dice.length) return;
      pickTile(tl, og.open, og.dice, og.tiles, (mask) => oSend({ act: "shut", mask }));
    },
    roll: () => {
      if (!og || !oCanAct || og.dice.length) return;
      oSend({ act: "roll", one: oneDieOk(og.tiles, og.open) && oneRef.current });
    },
  };

  /* ---------------- what's on screen ---------------- */
  const D = (() => {
    if (online) {
      const n = view?.size ?? 2;
      const g = og;
      return {
        n,
        tiles: (g?.tiles ?? 9) as Tiles,
        open: hold ? hold.open : (g?.open ?? full(9)),
        dice: hold ? hold.dice : (g?.dice ?? []),
        cur: hold ? hold.cur : (g?.cur ?? 0),
        scores: g?.scores ?? Array.from({ length: n }, () => null),
        names: Array.from({ length: n }, (_, i) => (i === me ? o.you : round.nameOf(i) || "…")),
        active: !!g && view?.status === "playing",
        shutBy: g?.shutBy ?? null,
      };
    }
    return {
      n: seats.length,
      tiles: game.tiles,
      open: game.open,
      dice: game.dice,
      cur: game.cur,
      scores: game.scores,
      names: seats.map((st, i) => (mode === "2p" ? t.player(i + 1) : t.names[st.char])),
      active: phase !== "setup",
      shutBy: game.shutBy,
    };
  })();

  const humanTurn = online ? oMyTurn : (phase === "idle" || phase === "pick") && seats[game.cur]?.kind === "human";
  const picking = online ? oCanAct && D.dice.length > 0 : humanTurn && phase === "pick";
  const rollReady = online ? oCanAct && D.dice.length === 0 : humanTurn && phase === "idle";
  const oneOk = D.active && D.dice.length === 0 && oneDieOk(D.tiles, D.open) && D.open !== 0;
  const want = D.dice.length ? total(D.dice) : 0;
  // tiles that can still be part of a set adding up to the roll (with what's picked so far)
  const live = picking ? fits(D.tiles, D.open, want).filter((m) => (m & sel) === sel).reduce((a, m) => a | m, 0) : 0;
  const openSum = sumOf(D.open);
  const diceShown = D.dice.length ? D.dice : (lastDice ?? []);
  const showDice = diceShown.length > 0 && tray.spots.length >= diceShown.length;
  const solo = mode === "solo";
  const stat = stats[String(tilesPick)];
  const strip = !solo && D.active && D.n + (mode === "daily" ? 1 : 0) > 1;
  const seatColor = (i: number) => SEAT[(online ? i : seats[i]?.char ?? i) % SEAT.length];
  const curColor = D.active ? (solo || mode === "daily" ? SEAT[0] : seatColor(D.cur)) : "var(--surface-raised)";

  const turnLabel = online
    ? og && view?.status === "playing"
      ? og.cur === me
        ? t.yourRound
        : t.roundOf(round.nameOf(og.cur))
      : "—"
    : phase === "setup" || phase === "over"
      ? "—"
      : seats[game.cur]?.kind === "human" && mode !== "2p"
        ? t.yourRound
        : t.roundOf(D.names[game.cur]);

  const tileEl = (n: number, i: number) => {
    const bit = 1 << (n - 1);
    const isOpen = (D.open & bit) !== 0;
    const picked = isOpen && (sel & bit) !== 0;
    const bots0 = isOpen && (botSel & bit) !== 0;
    const hinted = isOpen && !!hint?.mask && (hint.mask & bit) !== 0 && !picked;
    const dim = picking && isOpen && !picked && !(live & bit);
    const st = !isOpen ? t.tileState.shut : picked ? t.tileState.picked : t.tileState.open;
    return (
      <button
        key={n}
        type="button"
        className={[
          s.tile,
          isOpen ? s.up : s.down,
          picked ? s.picked : "",
          bots0 ? s.botPick : "",
          hinted ? s.hinted : "",
          dim ? s.dim : "",
          picking && isOpen ? s.live : "",
        ].join(" ")}
        style={{ "--i": i, "--pc": curColor } as CSSProperties}
        onClick={() => tapTile(n)}
        disabled={!picking || !isOpen}
        aria-pressed={picked}
        aria-label={t.tile(n, st)}
        data-tile={n}
      >
        <span key={nudge?.tile === n ? nudge.key : 0} className={`${s.flap} ${nudge?.tile === n ? s.nudge : ""}`}>
          <span className={s.front}>
            <b>{n}</b>
          </span>
          <span className={s.back}>
            <i>{n}</i>
          </span>
        </span>
      </button>
    );
  };

  const statusOf = (i: number) => {
    const sc = D.scores[i];
    if (D.shutBy === i) return t.status.shut;
    if (sc !== null && sc !== undefined) return fmt(sc);
    if (D.active && i === D.cur) return t.status.playing;
    return t.status.wait;
  };

  return (
    <GameShell
      locale={locale}
      scene="lake"
      modes={modes}
      mode={mode}
      onMode={(m) => {
        if (online && m !== "online") table.leave();
        if (m === "online") table.setProblem(null);
        toSetup(m as Mode);
      }}
      stats={
        <>
          <span className={sh.turn}>
            <span className={sh.turnDot} style={{ background: curColor }} />
            {turnLabel}
          </span>
          {mode === "daily" ? (
            <Stat label={t.daily.par}>
              <span className={sh.score3}>
                <b>{daily ? fmt(daily.par) : "…"}</b>
              </span>
            </Stat>
          ) : solo ? (
            <Stat label={t.best}>
              <span className={sh.score3}>
                {t.best} <b>{stat?.best === null || stat?.best === undefined ? "—" : fmt(stat.best)}</b>
              </span>
            </Stat>
          ) : (
            mode !== "2p" &&
            !online && (
              <Stat label={`${v.wins} / ${v.losses}`}>
                <span className={sh.score3}>
                  <b>{tally.w}</b>–<b>{tally.l}</b>
                </span>
              </Stat>
            )
          )}
        </>
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={end}
      help={t.help}
      lesson={online ? null : (hint?.text ?? null)}
      teach={!online ? { onClick: toggleTeach, on: teachOn } : null}
      below={online ? <OnlineBar table={table} locale={locale} colors={SEAT} /> : undefined}
      overlay={
        online ? (
          end ? null : (
            <OnlineOverlay table={table} locale={locale} game="shutthebox" />
          )
        ) : phase === "setup" ? (
          <div className={s.setupLayer}>
            <div className={s.setup} role="dialog" aria-label={solo ? t.soloTitle : t.setupTitle}>
              <h2>{solo ? t.soloTitle : t.setupTitle}</h2>
              <p>{solo ? t.setupSolo : mode === "2p" ? t.setupFriends : t.setupBots}</p>
              {!solo && (
                <div className={s.counts} role="group" aria-label={t.setupTitle}>
                  {[2, 3, 4].map((n) => (
                    <button
                      key={n}
                      type="button"
                      aria-pressed={count === n}
                      className={s.pickBtn}
                      onClick={() => {
                        countRef.current = n;
                        setCount(n);
                        sfx.tap();
                        const st = seatsFor(modeRef.current, n);
                        setSeats(st);
                        setGame(newGame(st.length, { tiles: tilesRef.current }));
                      }}
                    >
                      <b>{t.players(n)}</b>
                      <span className={s.faces} aria-hidden="true">
                        {Array.from({ length: n }, (_, i) => (
                          <span key={i} className={s.chipAv} style={{ "--pc": SEAT[i] } as CSSProperties}>
                            {(mode === "2p" ? String(i + 1) : t.names[i]).slice(0, 1)}
                          </span>
                        ))}
                      </span>
                      <small>{mode === "2p" ? "" : t.names.slice(0, n).join(" · ")}</small>
                    </button>
                  ))}
                </div>
              )}
              <div className={s.tilesPick} role="group" aria-label={t.tilesLabel}>
                {([9, 12] as Tiles[]).map((n) => (
                  <button
                    key={n}
                    type="button"
                    aria-pressed={tilesPick === n}
                    className={s.pickBtn}
                    onClick={() => {
                      tilesRef.current = n;
                      setTilesPick(n);
                      setGame(newGame(seatsRef.current.length, { tiles: n }));
                      sfx.tap();
                    }}
                  >
                    <b>
                      {t.tilesLabel} 1–{n}
                    </b>
                    <small>{t.tilesHint(n)}</small>
                  </button>
                ))}
              </div>
              <button type="button" className={s.go} onClick={begin} autoFocus>
                {t.start}
              </button>
            </div>
          </div>
        ) : null
      }
    >
      <div
        className={s.wrap}
        data-state={online ? (og ? (oMyTurn ? (D.dice.length ? "pick" : "idle") : "wait") : "lobby") : phase}
        data-scores={D.scores.map((x) => (x === null ? "-" : x)).join(",")}
        data-open={tilesOf(D.open).join(",")}
        style={{ "--n": D.tiles } as CSSProperties}
      >
        {strip && (
          <div className={s.strip} data-n={D.n + (mode === "daily" ? 1 : 0)}>
            {Array.from({ length: D.n }, (_, i) => (
              <div
                key={i}
                className={`${s.chip} ${D.active && i === D.cur && D.scores[i] === null ? s.chipOn : ""} ${D.shutBy === i ? s.chipShut : ""}`}
                style={{ "--pc": mode === "daily" ? SEAT[0] : seatColor(i) } as CSSProperties}
              >
                <span className={s.chipAv} aria-hidden="true">
                  {D.names[i].slice(0, 1)}
                </span>
                <span className={s.chipName}>{D.names[i]}</span>
                <b className={s.chipVal}>{statusOf(i)}</b>
              </div>
            ))}
            {mode === "daily" && daily && (
              <div className={`${s.chip} ${s.chipPar}`} style={{ "--pc": SEAT[1] } as CSSProperties}>
                <span className={s.chipAv} aria-hidden="true">
                  H
                </span>
                <span className={s.chipName}>{t.daily.par}</span>
                <b className={s.chipVal}>{fmt(daily.par)}</b>
              </div>
            )}
          </div>
        )}

        <div ref={boxRef} className={`${s.box} ${boxShut ? s.boxShut : ""}`} data-tiles={D.tiles}>
          <div className={s.rack}>{Array.from({ length: D.tiles }, (_, i) => tileEl(i + 1, i))}</div>
          <div className={s.felt}>
            {/* the sponsor's logo printed inside the box, on the felt under the dice */}
            <SponsorBoardMark locale={locale} size={0.34} opacity={0.3} />
            <span className={s.plate} aria-live="polite">
              {D.dice.length ? (
                <>
                  {t.rollSum} <b>{want}</b>
                  {sel ? (
                    <>
                      {" · "}
                      {t.picked} <b>{sumOf(sel)}</b>
                    </>
                  ) : null}
                </>
              ) : (
                <>
                  {t.openSum} <b>{openSum}</b>
                </>
              )}
            </span>
            {showDice ? (
              diceShown.map((f, i) => {
                const sp = tray.spots[i];
                const left = diceShown.length === 1 ? 50 : i === 0 ? 37 : 63;
                return (
                  <span
                    key={`${tray.id}-${i}`}
                    className={`${s.die} ${tray.rolling ? s.thrown : ""} ${!D.dice.length ? s.spent : ""}`}
                    style={
                      {
                        left: `${left}%`,
                        "--dx": `${sp.dx}px`,
                        "--dy": `${sp.dy}px`,
                        "--fx": `${sp.fx}px`,
                        "--fy": `${sp.fy}px`,
                        "--dl": `${sp.d}ms`,
                      } as CSSProperties
                    }
                    aria-label={String(f)}
                    role="img"
                  >
                    <Die3D value={f} rolling={tray.rolling} spin={sp.r} />
                  </span>
                );
              })
            ) : (
              D.active && <span className={s.feltHint} aria-hidden="true" />
            )}
            {flash && (
              <span key={flash.key} className={`${s.flash} ${flash.kind === "shut" ? s.flashShut : s.flashStuck}`} role="status">
                {flash.kind === "stuck" ? (
                  <>
                    <small>{t.score}</small>
                    {flash.text}
                  </>
                ) : (
                  flash.text
                )}
              </span>
            )}
          </div>
        </div>

        <div className={s.dock}>
          {oneOk && (
            <div className={s.diceSeg} role="group" aria-label={t.diceLabel}>
              {[true, false].map((x) => (
                <button
                  key={String(x)}
                  type="button"
                  aria-pressed={one === x}
                  className={`${s.segBtn} ${hint?.one === x && hint.roll ? s.segHint : ""}`}
                  onClick={() => chooseOne(x)}
                  disabled={!rollReady}
                >
                  {x ? t.oneDie : t.twoDice}
                </button>
              ))}
            </div>
          )}
          <button type="button" className={`${s.rollBtn} ${hint?.roll && rollReady ? s.rollHint : ""}`} onClick={pressRoll} disabled={!rollReady}>
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2.2" />
              <circle cx="8.5" cy="8.5" r="1.7" fill="currentColor" />
              <circle cx="12" cy="12" r="1.7" fill="currentColor" />
              <circle cx="15.5" cy="15.5" r="1.7" fill="currentColor" />
            </svg>
            {t.roll}
          </button>
          {!online && (
            <button type="button" className={`${s.side} ${fast ? s.sideOn : ""}`} aria-pressed={fast} onClick={toggleFast} title={t.fast}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 6 L11 12 L4 18 M13 6 L20 12 L13 18" />
              </svg>
              <span className={s.sideLabel}>{t.fast}</span>
            </button>
          )}
        </div>
      </div>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}
