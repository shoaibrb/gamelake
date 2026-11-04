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
import { TokenArt, COLORS } from "../ludo/Board";
import {
  DAILY_TURNS,
  DICE,
  ENTRY,
  TARGET,
  canBank,
  dailyDice,
  dailyPar,
  decide,
  expandPick,
  keep,
  newGame,
  partsOf,
  randomDice,
  roll,
  scoreOf,
  shrinkPick,
  usable,
  type Decision,
  type Level,
  type State,
} from "./engine";
import { Die3D, FlatDie } from "./Dice";
import { farkleStrings } from "./strings";
import s from "./farkle.module.css";

type Mode = VsMode | "daily" | "online";
/** setup: who's playing · idle: waiting for a roll · rolling · pick: choose dice · busy: a keep, bank or Farkle plays out */
type Phase = "setup" | "idle" | "rolling" | "pick" | "busy" | "over";
type Seat = { kind: "human" | "bot"; char: number };
type Save = { mode: Mode; seats: Seat[]; game: State; day?: string; teach?: boolean };
/** What the table server sends (tables/src/plugins/farkle.ts). */
type OnlineEv = {
  n: number;
  seat: number;
  kept: number[] | null;
  pts: number;
  hot: boolean;
  roll: number[] | null;
  farkle: boolean;
  banked: number | null;
  before: number;
};
type OnlineGame = {
  scores: number[];
  cur: number;
  turnPts: number;
  dice: number[];
  sets: number[][];
  left: number;
  final: number | null;
  farkles: number[];
  hots: number[];
  bestTurn: number[];
  n: number;
  last: OnlineEv | null;
};
/** Where each die lies in the tray (% of the tray), its turn, and where it was thrown from. */
type Spot = { x: number; y: number; r: number; fx: number; fy: number; d: number };
type Tray = { id: number; faces: number[]; spots: Spot[]; rolling: boolean; dead: boolean; gone: number[] };
/** While a bank or a Farkle plays out, the bars and the set-aside dice show the turn that just ended. */
type Frozen = { cur: number; turnPts: number; sets: number[][] };
type Flash = { kind: "farkle" | "hot" | "bank"; text: string; key: number };

const SAVE = "gl-farkle-save";
const FAST = "gl-farkle-fast";
const ENTRY_KEY = "gl-farkle-entry";

/** Timings in ms: [normal, fast] */
const T = {
  roll: [700, 400],
  botRoll: [550, 250],
  botSel: [500, 220],
  botAct: [600, 260],
  keep: [260, 120],
  hot: [1000, 600],
  farkle: [1700, 1000],
  bank: [1200, 650],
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
const pick = <V,>(l: readonly V[]) => l[Math.floor(Math.random() * l.length)];

/** Scatter n dice over a 4 × 2 grid of spots, a little off-centre and turned. */
function makeSpots(n: number): Spot[] {
  const cells = Array.from({ length: 8 }, (_, i) => i).sort(() => Math.random() - 0.5).slice(0, n);
  return cells.map((c, k) => ({
    x: 13 + (c % 4) * 24.7 + (Math.random() - 0.5) * 7,
    y: 28 + Math.floor(c / 4) * 44 + (Math.random() - 0.5) * 10,
    r: Math.round((Math.random() - 0.5) * 70),
    fx: Math.round(40 + Math.random() * 70),
    fy: Math.round(30 + Math.random() * 50),
    d: k * 35 + Math.round(Math.random() * 40),
  }));
}
const EMPTY_TRAY: Tray = { id: 0, faces: [], spots: [], rolling: false, dead: false, gone: [] };

/** Dice sounds, made from the shared synth. */
const dsfx = {
  rattle() {
    for (let k = 0; k < 9; k++) {
      noise(0.03, { from: 2600 + Math.random() * 2400, to: 1200, vol: 0.13, delay: k * 0.055 + Math.random() * 0.02 });
      if (k % 3 === 0) tone(900 + Math.random() * 500, 0.02, { type: "square", vol: 0.025, delay: k * 0.055 });
    }
  },
  land(n: number) {
    for (let k = 0; k < Math.min(n, 4); k++) {
      noise(0.04, { from: 3400, to: 900, vol: 0.2, delay: k * 0.045 });
      tone(700 - k * 60, 0.05, { type: "triangle", vol: 0.08, delay: k * 0.045 });
    }
  },
  farkle() {
    tone(392, 0.2, { type: "triangle", vol: 0.16, slide: 0.92 });
    tone(349, 0.2, { type: "triangle", vol: 0.16, slide: 0.92, delay: 0.2 });
    tone(294, 0.55, { type: "triangle", vol: 0.18, slide: 0.7, delay: 0.4 });
  },
  bank() {
    tone(988, 0.08, { type: "square", vol: 0.05 });
    tone(1319, 0.3, { type: "square", vol: 0.05, delay: 0.08 });
    tone(660, 0.25, { type: "triangle", vol: 0.1, delay: 0.08 });
  },
  hot() {
    [523, 659, 784, 1047, 1319].forEach((f, k) => tone(f, 0.12, { type: "triangle", vol: 0.12, delay: k * 0.07 }));
  },
};

export function Farkle({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const t = farkleStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const fmt = useCallback((n: number) => n.toLocaleString(locale), [locale]);

  const [mode, setModeState] = useState<Mode>("easy");
  const [count, setCount] = useState(2);
  const [entryRule, setEntryRule] = useState(false);
  const [seats, setSeatsState] = useState<Seat[]>([
    { kind: "human", char: 0 },
    { kind: "bot", char: 1 },
  ]);
  const [game, setGameState] = useState<State>(() => newGame(2));
  const [phase, setPhaseState] = useState<Phase>("setup");
  const [tray, setTray] = useState<Tray>(EMPTY_TRAY);
  const [sel, setSelState] = useState<number[]>([]);
  const [frozen, setFrozen] = useState<Frozen | null>(null);
  const [flash, setFlash] = useState<Flash | null>(null);
  const [nudge, setNudge] = useState<number | null>(null);
  const [fast, setFast] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [teachOn, setTeachOn] = useState(false);
  const [hint, setHint] = useState<{ keep: number[]; act: "roll" | "bank"; text: string } | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.setupTitle);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [tally, setTally] = useState<Tally>({ w: 0, l: 0, d: 0 });
  const [end, setEnd] = useState<EndCard | null>(null);
  const [daily, setDaily] = useState<{ day: string; par: number } | null>(null);
  const [dailyDone, setDailyDone] = useState(false);
  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const trayRef = useRef<HTMLDivElement>(null);

  // the latest values, for timers
  const gameRef = useRef(game);
  const phaseRef = useRef<Phase>("setup");
  const modeRef = useRef<Mode>("easy");
  const seatsRef = useRef(seats);
  const selRef = useRef<number[]>([]);
  const fastRef = useRef(false);
  const teachRef = useRef(false);
  const teachUsed = useRef(false);
  const countRef = useRef(2);
  const entryRef = useRef(false);
  const dailyRef = useRef<{ day: string; par: number } | null>(null);
  const timers = useRef<number[]>([]);
  const flashKey = useRef(0);
  const rollId = useRef(0);
  /** Online: what a tap or a button does (set each render). */
  const onlineAct = useRef<{ tap: (i: number) => void; roll: () => void; bank: () => void }>({
    tap: () => {},
    roll: () => {},
    bank: () => {},
  });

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
  const setSel = (x: number[]) => {
    selRef.current = x;
    setSelState(x);
  };
  const later = (key: keyof typeof T, fn: () => void, mult = 1) => {
    timers.current.push(window.setTimeout(fn, T[key][fastRef.current ? 1 : 0] * mult));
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
    m === "daily" ? [{ kind: "human", char: 0 }] : Array.from({ length: n }, (_, i) => ({ kind: m === "2p" || i === 0 ? "human" : "bot", char: i }));

  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const table = useTable({
    game: "farkle",
    locale,
    // quick match found nobody: a normal Medium game against Hops
    onNoOpponent: () => {
      countRef.current = 2;
      setCount(2);
      setMode("medium");
      setTally(readTally("farkle-medium"));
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
    const er = !!store<boolean>(ENTRY_KEY);
    entryRef.current = er;
    setEntryRule(er);
    setDailyDone(!!store(`gl-farkle-daily-${todayKey()}`));
    // opened from an invite link: go straight to that table
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      setTally(readTally("farkle-online"));
      say("idle", o.pickTitle);
      void table.join(code.toUpperCase());
      return clearTimers;
    }
    if (takeDailyLink()) {
      beginDaily();
      return clearTimers;
    }
    const sv = store<Save>(SAVE);
    if (sv && sv.game?.scores?.length && sv.seats?.length === sv.game.scores.length && (sv.mode !== "daily" || sv.day === todayKey())) {
      setMode(sv.mode);
      countRef.current = sv.mode === "daily" ? 2 : sv.seats.length;
      setCount(countRef.current);
      setSeats(sv.seats);
      setTally(readTally(`farkle-${sv.mode}`));
      teachUsed.current = !!sv.teach;
      if (sv.mode === "daily" && sv.day) {
        const d = { day: sv.day, par: dailyPar(sv.day) };
        dailyRef.current = d;
        setDaily(d);
      }
      resume(sv.game);
    } else setTally(readTally("farkle-easy"));
    return clearTimers;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const save = (g: State) => {
    if (modeRef.current === "online") return;
    store<Save>(SAVE, {
      mode: modeRef.current,
      seats: seatsRef.current,
      game: g,
      day: dailyRef.current?.day,
      teach: teachUsed.current,
    });
  };

  /** Back to the "who's playing" card for a mode. */
  const toSetup = (m: Mode) => {
    clearTimers();
    setMode(m);
    setTally(readTally(`farkle-${m}`));
    setEnd(null);
    setSel([]);
    setHint(null);
    setFrozen(null);
    setFlash(null);
    setTray(EMPTY_TRAY);
    store(SAVE, null);
    dailyRef.current = null;
    setDaily(null);
    if (m === "daily") {
      beginDaily();
      return;
    }
    const st = seatsFor(m, countRef.current);
    setSeats(st);
    setGame(newGame(st.length));
    setPhase("setup");
    say("idle", m === "online" ? o.pickTitle : t.setupTitle);
  };

  const begin = () => {
    unlock();
    clearTimers();
    const m = modeRef.current;
    const st = seatsFor(m, countRef.current);
    setSeats(st);
    setEnd(null);
    setFrozen(null);
    teachUsed.current = teachRef.current;
    sfx.flag();
    startTurn(newGame(st.length, { minEntry: entryRef.current }));
  };

  function beginDaily() {
    clearTimers();
    const day = todayKey();
    const d = { day, par: dailyPar(day) };
    dailyRef.current = d;
    setDaily(d);
    setMode("daily");
    setTally(readTally("farkle-daily"));
    setSeats(seatsFor("daily", 1));
    setEnd(null);
    setFrozen(null);
    setSel([]);
    setTray(EMPTY_TRAY);
    teachUsed.current = teachRef.current;
    startTurn(newGame(1, { limit: DAILY_TURNS }));
    say("happy", store(`gl-farkle-daily-${day}`) ? t.daily.done : t.daily.intro(fmt(d.par)));
  }

  /** A saved game: back to the start of the turn, or to the dice that were on the table. */
  function resume(g: State) {
    if (g.dice.length) {
      setGame(g);
      setTray({ ...EMPTY_TRAY, id: ++rollId.current, faces: g.dice, spots: makeSpots(g.dice.length) });
      setPhase("pick");
      if (seatsRef.current[g.cur]?.kind === "bot") botPick(g);
      else say("happy", t.resume);
      return;
    }
    startTurn(g, true);
  }

  function startTurn(g: State, resumed = false) {
    setFrozen(null);
    setFlash(null);
    setSel([]);
    setHint(null);
    setGame(g);
    setTray(EMPTY_TRAY);
    if (g.over) {
      finish(g);
      return;
    }
    save(g);
    setPhase("idle");
    const p = seatsRef.current[g.cur];
    const top = Math.max(0, ...g.scores.filter((_, i) => i !== g.cur));
    if (p.kind === "bot") {
      say(p.char === 1 ? "think" : "idle", t.rolling(nameOf(g.cur)));
      later("botRoll", () => doRoll());
    } else if (resumed) say("happy", t.resume);
    else if (g.final !== null && g.final !== g.cur) say("nervous", t.beat(fmt(top)));
    else if (modeRef.current === "2p") say("idle", t.passTo(nameOf(g.cur)));
    else if (modeRef.current === "daily" && g.turnNo > 0) say("idle", `${t.daily.turnOf(g.turnNo + 1, DAILY_TURNS)} · ${t.tapRoll}`);
    else if (modeRef.current !== "daily" || g.turnNo > 0) say("idle", t.tapRoll);
  }

  function doRoll() {
    if (phaseRef.current !== "idle") return;
    const g = gameRef.current;
    if (g.over) return;
    const dl = dailyRef.current;
    const faces = modeRef.current === "daily" && dl ? dailyDice(dl.day, g.turnNo, g.rolls, g.left) : randomDice(g.left, Math.random);
    setPhase("rolling");
    setHint(null);
    dsfx.rattle();
    setTray({ id: ++rollId.current, faces, spots: makeSpots(faces.length), rolling: true, dead: false, gone: [] });
    later("roll", () => land(g, faces));
  }

  function land(g: State, faces: number[]) {
    setTray((tr) => ({ ...tr, rolling: false }));
    dsfx.land(faces.length);
    const human = seatsRef.current[g.cur]?.kind === "human";
    if (human) haptic(8);
    const r = roll(g, faces);
    if (!r) return;
    if (r.farkle) {
      setPhase("busy");
      setFrozen({ cur: g.cur, turnPts: g.turnPts, sets: g.sets });
      setTray((tr) => ({ ...tr, rolling: false, dead: true }));
      showFlash("farkle", t.farkle);
      dsfx.farkle();
      haptic([40, 60, 40]);
      const pts = fmt(g.turnPts);
      const ch = seatsRef.current[g.cur]?.char ?? 0;
      if (modeRef.current === "daily") say("nervous", t.youFarkled(pts));
      else if (modeRef.current === "2p") say("nervous", t.farkled(nameOf(g.cur), pts));
      // Hops teases you when you Farkle, and is sorry for himself when he does
      else if (human) say("happy", t.youFarkled(pts));
      else say(ch === 1 ? "nervous" : "think", t.farkled(nameOf(g.cur), pts));
      later("farkle", () => startTurn(r.state));
      return;
    }
    setGame(r.state);
    save(r.state);
    setPhase("pick");
    if (!human) {
      botPick(r.state);
      return;
    }
    if (teachRef.current) showHint(r.state);
    else if (r.state.rolls === 1 && r.state.turnPts === 0) say("idle", t.pick);
  }

  const keepText = (g: State, idx: number[]) =>
    idx
      .map((i) => g.dice[i])
      .sort((a, b) => a - b)
      .join(" + ");

  function lessonFor(g: State, d: Decision): string {
    const k = keepText(g, d.keep);
    const w = d.why;
    let text =
      w.kind === "hot"
        ? t.teach.hot(k)
        : w.kind === "win"
          ? t.teach.win(k, fmt(g.scores[g.cur] + w.total))
          : w.kind === "chase"
            ? g.minEntry && g.scores[g.cur] === 0 && w.total < ENTRY
              ? t.teach.entry(k, fmt(w.need))
              : t.teach.chase(k, fmt(w.need))
            : w.kind === "bank"
              ? t.teach.bank(k, w.next, w.risk)
              : t.teach.roll(k, w.next, w.risk);
    if (w.fewer) text += ` ${t.teach.fewer}`;
    return text;
  }

  function showHint(g: State) {
    const d = decide(g, "hard");
    if (!d) return;
    const text = lessonFor(g, d);
    teachUsed.current = true;
    setHint({ keep: d.keep, act: d.act, text });
    say("think", text);
  }

  function botPick(g: State) {
    const d = decide(g, level());
    if (!d) return;
    const ch = seatsRef.current[g.cur]?.char ?? 1;
    say(ch === 1 ? "think" : "idle", t.picking(nameOf(g.cur)));
    later("botSel", () => {
      if (phaseRef.current !== "pick") return;
      setSel(d.keep);
      sfx.pop(3);
      later("botAct", () => act(d.act, d.keep));
    });
  }

  function act(kind: "roll" | "bank", idx: number[]) {
    if (phaseRef.current !== "pick") return;
    const g = gameRef.current;
    const k = keep(g, idx, kind);
    if (!k) {
      sfx.unflag();
      return;
    }
    const faces = idx.map((i) => g.dice[i]);
    const human = seatsRef.current[g.cur]?.kind === "human";
    setSel([]);
    setHint(null);
    setTray((tr) => ({ ...tr, gone: idx }));
    if (kind === "bank") {
      setPhase("busy");
      const total = g.turnPts + k.pts;
      setFrozen({ cur: g.cur, turnPts: total, sets: [...g.sets, faces] });
      setGame(k.state);
      dsfx.bank();
      showFlash("bank", `+${fmt(total)}`);
      const reached = g.final === null && k.state.final === g.cur;
      const ch = seatsRef.current[g.cur]?.char ?? 0;
      if (reached) say(human && modeRef.current !== "2p" ? "nervous" : "happy", human && modeRef.current !== "2p" ? t.youFinal : t.finalRound(nameOf(g.cur)));
      else if (human && modeRef.current !== "2p") say(modeRef.current === "daily" ? "happy" : "nervous", t.youBanked(fmt(total)));
      else say(ch === 1 ? "happy" : "idle", t.banked(nameOf(g.cur), fmt(total)));
      later("bank", () => startTurn(k.state));
      return;
    }
    setGame(k.state);
    setPhase("idle");
    if (k.hot) {
      showFlash("hot", t.hotLabel);
      dsfx.hot();
      haptic([20, 30, 20]);
      const r = trayRef.current?.getBoundingClientRect();
      const st = stage.current?.getBoundingClientRect();
      if (r && st) particles.current?.burst(r.left - st.left + r.width / 2, r.top - st.top + r.height / 2);
      say("happy", t.hotDice);
      later("hot", () => doRoll());
    } else later("keep", () => doRoll());
  }

  function finish(g: State) {
    setPhase("over");
    store(SAVE, null);
    if (modeRef.current === "daily") {
      finishDaily(g);
      return;
    }
    const m = modeRef.current as VsMode;
    const w = g.winner;
    const draw = w === "draw" || w === null;
    const youWon = !draw && (m === "2p" || w === 0);
    const result: "won" | "lost" | "draw" = draw ? "draw" : youWon ? "won" : "lost";
    const r = finishVs("farkle", m, result, null, teachUsed.current);
    setProfile(r.profile);
    setTally(r.tally);
    const winName = typeof w === "number" ? nameOf(w) : "";
    if (result === "won") {
      setTimeout(() => {
        sfx.win();
        haptic([20, 40, 20, 40, 60]);
        particles.current?.fireworks();
      }, 300);
      say(m === "2p" ? "win" : "lost", m === "2p" ? t.wins(winName) : pick(v.hop.lost));
    } else if (result === "lost") {
      sfx.boom();
      const ch = seatsRef.current[w as number]?.char;
      say(ch === 1 ? "win" : "think", ch === 1 ? pick(v.hop.win) : t.wins(winName));
    } else say("think", t.tie);
    const who = m === "2p" && typeof w === "number" ? w : 0;
    const others = g.scores.filter((_, i) => i !== who);
    const margin = g.scores[who] - Math.max(0, ...others);
    const stars = margin >= 3000 ? 3 : margin >= 1000 ? 2 : 1;
    setTimeout(
      () =>
        setEnd({
          result,
          title: draw ? t.tie : m === "2p" ? t.wins(winName) : youWon ? v.youWin : t.wins(winName),
          body: draw ? v.drawBody : youWon ? (m === "2p" ? undefined : v.winBody) : v.loseBody,
          stars: m === "2p" || !youWon ? undefined : stars,
          cells: [
            { label: t.score, value: fmt(g.scores[who]) },
            { label: t.bestTurn, value: fmt(g.bestTurn[who]) },
            { label: t.farkles, value: String(g.farkles[who]) },
          ],
          xp: r.xp,
          hats: r.hats,
          leveled: r.leveled,
          primary: { label: c.playAgain, onClick: begin },
          secondary: { label: t.changePlayers, onClick: () => toSetup(m) },
        }),
      1300,
    );
  }

  function finishDaily(g: State) {
    const dl = dailyRef.current;
    if (!dl) return;
    const pts = g.scores[0];
    const won = pts >= dl.par;
    const first = !store(`gl-farkle-daily-${dl.day}`);
    const p0 = profile ?? loadProfile();
    const r = recordGame(p0, { won, score: pts, difficulty: "farkle-daily", daily: dl.day, practice: teachUsed.current || !first });
    setProfile({ ...p0 });
    if (first) store(`gl-farkle-daily-${dl.day}`, { pts, par: dl.par });
    setDailyDone(true);
    const diff = pts - dl.par;
    if (won) {
      setTimeout(() => {
        sfx.win();
        particles.current?.fireworks();
      }, 300);
      say("lost", t.daily.win(fmt(pts), fmt(dl.par)));
    } else say("happy", t.daily.lose(fmt(pts), fmt(dl.par)));
    setTimeout(
      () =>
        setEnd({
          result: won ? "won" : "lost",
          title: c.dailyTitle(dailyNumber()),
          body: won ? t.daily.win(fmt(pts), fmt(dl.par)) : t.daily.lose(fmt(pts), fmt(dl.par)),
          stars: won ? (diff >= 1500 ? 3 : diff >= 500 ? 2 : 1) : 0,
          cells: [
            { label: t.score, value: fmt(pts) },
            { label: t.daily.par, value: fmt(dl.par) },
            { label: t.bestTurn, value: fmt(g.bestTurn[0]) },
          ],
          xp: r.xpGained,
          hats: r.newHats,
          leveled: r.leveledUp,
          share: `🎲 ${c.dailyTitle(dailyNumber())} · ${fmt(pts)} (${t.daily.par} ${fmt(dl.par)})`,
          primary: { label: t.daily.again, onClick: () => toSetup("medium") },
        }),
      1100,
    );
  }

  /* ---------------- input ---------------- */

  const localCanPick = () => phaseRef.current === "pick" && seatsRef.current[gameRef.current.cur]?.kind === "human";

  const tapDie = (i: number) => {
    unlock();
    if (modeRef.current === "online") return onlineAct.current.tap(i);
    if (!localCanPick()) return;
    const g = gameRef.current;
    toggle(g.dice, i);
  };
  /** Pick or unpick a die; one die of a triple brings the other two along. */
  const toggle = (dice: number[], i: number) => {
    const cur = selRef.current;
    if (cur.includes(i)) {
      setSel(shrinkPick(dice, cur, i));
      sfx.pop(1);
      return;
    }
    const next = expandPick(dice, cur, i);
    if (!next) {
      if (!usable(dice)[i]) {
        sfx.unflag();
        setNudge(i);
        window.setTimeout(() => setNudge(null), 420);
        say("think", t.deadDie);
        return;
      }
      // can't join this pick (e.g. a lone 2 next to a triple of 4s): start a new pick with it
      const fresh = expandPick(dice, [], i);
      if (fresh) setSel(fresh);
      sfx.pop(5);
      return;
    }
    setSel(next);
    sfx.pop(Math.min(8, 2 + next.length));
  };

  const pressRoll = () => {
    unlock();
    if (modeRef.current === "online") return onlineAct.current.roll();
    const g = gameRef.current;
    if (seatsRef.current[g.cur]?.kind !== "human") return;
    if (phaseRef.current === "idle" && !g.dice.length) {
      doRoll();
      return;
    }
    if (phaseRef.current === "pick") act("roll", selRef.current);
  };
  const pressBank = () => {
    unlock();
    if (modeRef.current === "online") return onlineAct.current.bank();
    if (!localCanPick()) return;
    act("bank", selRef.current);
  };

  // keyboard: 1–6 picks a die, Space/Enter or R rolls, B banks
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA")) return;
      if (/^[1-6]$/.test(e.key)) tapDie(Number(e.key) - 1);
      else if ((e.key === " " || e.key === "Enter" || e.key === "r" || e.key === "R") && !(el && el.tagName === "BUTTON")) {
        e.preventDefault();
        pressRoll();
      } else if (e.key === "b" || e.key === "B") pressBank();
      else if (e.key === "Escape") setSheet(false);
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
    const g = gameRef.current;
    if (seatsRef.current[g.cur]?.kind !== "human") return;
    if (phaseRef.current === "pick") showHint(g);
    else if (phaseRef.current === "idle") {
      teachUsed.current = true;
      setHint({ keep: [], act: "roll", text: t.teach.start });
      say("think", t.teach.start);
    }
  };
  const toggleFast = () => {
    const f = !fastRef.current;
    fastRef.current = f;
    setFast(f);
    store(FAST, f);
  };
  const toggleEntry = () => {
    const on = !entryRef.current;
    entryRef.current = on;
    setEntryRule(on);
    store(ENTRY_KEY, on);
    sfx.tap();
  };

  const modes: { id: Mode; label: string; daily?: boolean; done?: boolean }[] = [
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
    game: "farkle",
    active: online,
    profile,
    setProfile: (p) => {
      setProfile(p);
      setTally(readTally("farkle-online"));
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
  const otimers = useRef<number[]>([]);
  const seen = useRef<{ round: number; n: number } | null>(null);
  const prevG = useRef<OnlineGame | null>(null);
  const oName = (i: number) => (i === me ? o.you : round.nameOf(i));
  const clearOTimers = () => {
    otimers.current.forEach((id) => clearTimeout(id));
    otimers.current = [];
  };
  const oLater = (ms: number, fn: () => void) => otimers.current.push(window.setTimeout(fn, ms));

  // a new event from the table: tumble the dice, play out a Farkle or a bank, and Hops says what happened
  useEffect(() => {
    if (!online || !og || !view) {
      seen.current = null;
      prevG.current = null;
      clearOTimers();
      setOBusy(false);
      return;
    }
    const prev = seen.current;
    if (prev && prev.round === view.round && prev.n === og.n) return;
    seen.current = { round: view.round, n: og.n };
    const before = prevG.current;
    prevG.current = og;
    clearOTimers();
    setOBusy(false);
    setSel([]);
    const playing = view.status === "playing";
    const sayTurn = () => {
      if (!playing) return;
      const top = Math.max(0, ...og.scores.filter((_, i) => i !== og.cur));
      if (og.cur !== me) say("think", o.theirTurn(oName(og.cur)));
      else if (og.dice.length) say("idle", t.pick);
      else if (og.final !== null && og.final !== me) say("nervous", t.beat(fmt(top)));
      else say("idle", t.tapRoll);
    };
    const showNow = () => {
      setFrozen(null);
      setFlash(null);
      setTray(og.dice.length ? { ...EMPTY_TRAY, id: ++rollId.current, faces: og.dice, spots: makeSpots(og.dice.length) } : EMPTY_TRAY);
    };
    const L = og.last;
    // a new round, or (re)joining a game in progress: just show it
    if (!prev || prev.round !== view.round || og.n - prev.n > 1 || !L || L.n !== og.n) {
      showNow();
      if (playing && og.n === 0) sfx.flag();
      sayTurn();
      return;
    }
    const setsBefore = before?.sets ?? [];
    const keptSets = L.kept ? [...setsBefore, L.kept] : setsBefore;
    if (L.banked !== null) {
      setFrozen({ cur: L.seat, turnPts: L.banked, sets: keptSets });
      setTray((tr) => ({ ...tr, rolling: false, dead: false, gone: tr.faces.map((_, i) => i) }));
      dsfx.bank();
      showFlash("bank", `+${fmt(L.banked)}`);
      const reached = before?.final === null && og.final === L.seat;
      if (reached) say(L.seat === me ? "happy" : "nervous", L.seat === me ? t.youFinal : t.finalRound(oName(L.seat)));
      else say(L.seat === me ? "happy" : "think", L.seat === me ? t.youBanked(fmt(L.banked)) : t.banked(oName(L.seat), fmt(L.banked)));
      oLater(T.bank[0], () => {
        showNow();
        sayTurn();
      });
      return;
    }
    if (L.roll) {
      const faces = L.roll;
      setFrozen({ cur: L.seat, turnPts: L.before, sets: keptSets });
      if (L.hot) {
        showFlash("hot", t.hotLabel);
        dsfx.hot();
      }
      setTray({ id: ++rollId.current, faces, spots: makeSpots(faces.length), rolling: true, dead: false, gone: [] });
      dsfx.rattle();
      if (L.seat !== me) say("think", t.rolling(oName(L.seat)));
      oLater(T.roll[0], () => {
        setTray((tr) => ({ ...tr, rolling: false, dead: L.farkle }));
        dsfx.land(faces.length);
        if (L.seat === me) haptic(8);
        if (!L.farkle) {
          setFrozen(null);
          sayTurn();
          return;
        }
        showFlash("farkle", t.farkle);
        dsfx.farkle();
        if (L.seat === me) say("happy", t.youFarkled(fmt(L.before)));
        else say("think", t.farkled(oName(L.seat), fmt(L.before)));
        oLater(T.farkle[0], () => {
          showNow();
          sayTurn();
        });
      });
      return;
    }
    showNow();
    sayTurn();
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

  const oMyTurn = !!og && round.myTurn && og.cur === me && !frozen;
  const oCanPick = oMyTurn && og.dice.length > 0 && !oBusy && !tray.rolling;
  const oCanRoll = oMyTurn && !oBusy && !tray.rolling && (og.dice.length === 0 || (sel.length > 0 && scoreOf(sel.map((i) => og.dice[i] ?? 0)) > 0));
  onlineAct.current = {
    tap: (i) => {
      if (!og || !oCanPick || i >= og.dice.length) return;
      toggle(og.dice, i);
    },
    roll: () => {
      if (!og || !oCanRoll) return;
      setOBusy(true);
      table.send({ t: "move", m: og.dice.length ? { keep: selRef.current, act: "roll" } : { act: "roll" } });
    },
    bank: () => {
      if (!og || !oCanPick) return;
      const pts = scoreOf(selRef.current.map((i) => og.dice[i] ?? 0));
      if (!pts) return;
      setOBusy(true);
      table.send({ t: "move", m: { keep: selRef.current, act: "bank" } });
    },
  };

  /* ---------------- what's on screen ---------------- */
  const D = (() => {
    if (online) {
      const n = view?.size ?? 2;
      const g = og;
      return {
        n,
        scores: g?.scores ?? Array.from({ length: n }, () => 0),
        cur: frozen?.cur ?? g?.cur ?? 0,
        turnPts: frozen?.turnPts ?? g?.turnPts ?? 0,
        sets: frozen?.sets ?? g?.sets ?? [],
        left: g?.left ?? DICE,
        dice: g?.dice ?? [],
        final: g?.final ?? null,
        names: Array.from({ length: n }, (_, i) => (i === me ? o.you : round.nameOf(i) || "…")),
        chars: Array.from({ length: n }, (_, i) => i),
        active: !!g && view?.status === "playing",
        minEntry: false,
      };
    }
    const n = seats.length;
    return {
      n,
      scores: game.scores,
      cur: frozen?.cur ?? game.cur,
      turnPts: frozen?.turnPts ?? game.turnPts,
      sets: frozen?.sets ?? game.sets,
      left: game.left,
      dice: game.dice,
      final: game.final,
      names: seats.map((st, i) => (mode === "2p" ? t.player(i + 1) : t.names[st.char])),
      chars: seats.map((st) => st.char),
      active: phase !== "setup",
      minEntry: game.minEntry,
    };
  })();

  const canPickNow = online ? oCanPick : phase === "pick" && seats[game.cur]?.kind === "human";
  const selFaces = sel.map((i) => D.dice[i] ?? 0);
  const selPts = sel.length && canPickNow ? scoreOf(selFaces) : 0;
  const hotNext = selPts > 0 && sel.length === D.dice.length;
  const nextDice = selPts > 0 ? D.left - sel.length || DICE : D.left;
  const atStart = D.dice.length === 0;
  const humanTurn = online ? oMyTurn : (phase === "idle" || phase === "pick") && seats[game.cur]?.kind === "human";
  const rollReady = online ? oCanRoll : humanTurn && ((phase === "idle" && atStart) || (phase === "pick" && selPts > 0));
  const bankReady =
    canPickNow && selPts > 0 && (online ? true : canBank(game, game.turnPts + selPts));
  const deadMask = canPickNow && D.dice.length && !tray.rolling ? usable(D.dice) : null;
  const parts = selPts > 0 ? partsOf(selFaces) : [];
  // name the combinations, unless the pick is only single 1s and 5s
  const partLine = parts.some((p) => p.kind !== "one" && p.kind !== "five") ? parts.map(t.part).join(" · ") : "";
  const top = Math.max(...D.scores);

  const turnLabel = online
    ? og && view?.status === "playing"
      ? og.cur === me
        ? v.yourTurn
        : o.theirTurn(round.nameOf(og.cur))
      : "—"
    : phase === "setup" || phase === "over"
      ? "—"
      : mode === "daily"
        ? t.daily.turnOf(Math.min(DAILY_TURNS, game.turnNo + 1), DAILY_TURNS)
        : seats[game.cur]?.kind === "human" && mode !== "2p"
          ? v.yourTurn
          : t.turnOf(D.names[game.cur]);
  const curColor = D.active ? COLORS[D.chars[D.cur] ?? 0] : "var(--surface-raised)";

  const sheetEl = sheet ? (
          <div className={s.sheetLayer} onClick={() => setSheet(false)}>
            <div className={s.sheet} role="dialog" aria-label={t.sheetTitle} onClick={(e) => e.stopPropagation()}>
              <h2>{t.sheetTitle}</h2>
              <ul>
                {(
                  [
                    [[1], t.sheet.one, fmt(100)],
                    [[5], t.sheet.five, fmt(50)],
                    [[1, 1, 1], t.sheet.three1, fmt(1000)],
                    [[4, 4, 4], t.sheet.three, t.faceTimes],
                    [[3, 3, 3, 3], t.sheet.four, fmt(1000)],
                    [[6, 6, 6, 6, 6], t.sheet.five5, fmt(2000)],
                    [[2, 2, 2, 2, 2, 2], t.sheet.six, fmt(3000)],
                    [[1, 2, 3, 4, 5, 6], t.sheet.straight, fmt(1500)],
                    [[2, 2, 4, 4, 6, 6], t.sheet.pairs, fmt(1500)],
                    [[3, 3, 3, 3, 6, 6], t.sheet.fourPair, fmt(1500)],
                    [[2, 2, 2, 5, 5, 5], t.sheet.triplets, fmt(2500)],
                  ] as [number[], string, string][]
                ).map(([dice, label, pts]) => (
                  <li key={label}>
                    <span className={s.sheetDice}>
                      {dice.map((f, k) => (
                        <FlatDie key={k} value={f} size={15} />
                      ))}
                    </span>
                    <span className={s.sheetLabel}>{label}</span>
                    <b>{pts}</b>
                  </li>
                ))}
              </ul>
              <p>{t.sheetNote}</p>
              <button type="button" className={s.go} onClick={() => setSheet(false)} autoFocus>
                {t.close}
              </button>
            </div>
          </div>
  ) : null;

  return (
    <GameShell
      locale={locale}
      scene="mahjong"
      modes={modes}
      mode={mode}
      onMode={(m) => {
        if (online && m !== "online") table.leave();
        if (m === "online") table.setProblem(null);
        setSheet(false);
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
          ) : (
            mode !== "2p" && (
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
      shake={flash?.kind === "farkle"}
      end={end}
      help={t.help}
      lesson={online ? null : (hint?.text ?? null)}
      teach={!online ? { onClick: toggleTeach, on: teachOn } : null}
      below={online ? <OnlineBar table={table} locale={locale} colors={COLORS} /> : undefined}
      overlay={
        sheetEl ??
        (online ? (
          end ? null : (
            <OnlineOverlay table={table} locale={locale} game="farkle" />
          )
        ) : phase === "setup" ? (
          <div className={s.setupLayer}>
            <div className={s.setup} role="dialog" aria-label={t.setupTitle}>
              <h2>{t.setupTitle}</h2>
              <p>{mode === "2p" ? t.setupFriends : t.setupBots}</p>
              <div className={s.counts} role="group" aria-label={t.setupTitle}>
                {[2, 3, 4].map((n) => (
                  <button
                    key={n}
                    type="button"
                    aria-pressed={count === n}
                    className={s.countBtn}
                    onClick={() => {
                      countRef.current = n;
                      setCount(n);
                      sfx.tap();
                      const st = seatsFor(modeRef.current, n);
                      setSeats(st);
                      setGame(newGame(st.length));
                    }}
                  >
                    <b>{t.players(n)}</b>
                    <span className={s.faces}>
                      {Array.from({ length: n }, (_, i) => (
                        <span key={i} className={s.face0} title={mode === "2p" ? t.player(i + 1) : t.names[i]}>
                          <TokenArt char={i} />
                        </span>
                      ))}
                    </span>
                    <small>{mode === "2p" ? "" : t.names.slice(0, n).join(" · ")}</small>
                  </button>
                ))}
              </div>
              <button type="button" className={s.rule} aria-pressed={entryRule} onClick={toggleEntry}>
                <span className={s.switch} aria-hidden="true" />
                <span>
                  <b>{t.entryRule}</b>
                  <small>{t.entryHint}</small>
                </span>
              </button>
              <button type="button" className={s.go} onClick={begin} autoFocus>
                {t.start}
              </button>
            </div>
          </div>
        ) : null)
      }
    >
      <div className={s.wrap}>
        <div className={s.players} data-n={D.n + (mode === "daily" ? 1 : 0)} style={{ "--n": D.n + (mode === "daily" ? 1 : 0) } as CSSProperties}>
          {D.scores.map((sc, i) => {
            const on = D.active && i === D.cur;
            return (
              <div
                key={i}
                className={`${s.chip} ${on ? s.chipOn : ""} ${D.final === i ? s.chipFinal : ""}`}
                style={{ "--pc": COLORS[D.chars[i] ?? i] } as CSSProperties}
              >
                <span className={s.chipTop}>
                  <span className={s.av} aria-hidden="true">
                    <TokenArt char={D.chars[i] ?? i} />
                  </span>
                  <span className={s.pname}>{D.names[i]}</span>
                </span>
                <b className={s.pscore} key={sc}>
                  {fmt(sc)}
                </b>
                <span className={s.bar} aria-hidden="true">
                  <i style={{ width: `${Math.min(100, (sc / TARGET) * 100)}%` }} />
                  {on && D.turnPts > 0 && <i className={s.barTurn} style={{ left: `${Math.min(100, (sc / TARGET) * 100)}%`, width: `${Math.min(100 - Math.min(100, (sc / TARGET) * 100), (D.turnPts / TARGET) * 100)}%` }} />}
                </span>
                {on && D.turnPts > 0 && <span className={s.turnBadge}>+{fmt(D.turnPts)}</span>}
                {D.final === i && <span className={s.crown} aria-hidden="true">★</span>}
                {sc === top && sc > 0 && D.final !== i && <span className={s.lead} aria-hidden="true" />}
              </div>
            );
          })}
          {mode === "daily" && daily && (
            <div className={`${s.chip} ${s.chipPar}`} style={{ "--pc": COLORS[1] } as CSSProperties}>
              <span className={s.chipTop}>
                <span className={s.av} aria-hidden="true">
                  <TokenArt char={1} />
                </span>
                <span className={s.pname}>{t.daily.par}</span>
              </span>
              <b className={s.pscore}>{fmt(daily.par)}</b>
              <span className={s.bar} aria-hidden="true">
                <i style={{ width: `${Math.min(100, (daily.par / Math.max(daily.par, game.scores[0], 1)) * 100)}%` }} />
              </span>
            </div>
          )}
        </div>

        <div ref={trayRef} className={`${s.tray} ${tray.dead ? s.trayDead : ""}`}>
          <span className={s.felt} aria-hidden="true" />
          {/* the sponsor's logo printed on the felt, under the dice */}
          <SponsorBoardMark locale={locale} size={0.34} opacity={0.3} />
          {tray.faces.map((f, i) => {
            const sp = tray.spots[i];
            if (!sp) return null;
            const picked = sel.includes(i);
            const hinted = !!hint && hint.keep.includes(i) && !picked;
            const dead = !!deadMask && !deadMask[i];
            const gone = tray.gone.includes(i);
            return (
              <button
                key={`${tray.id}-${i}`}
                type="button"
                className={`${s.die} ${tray.rolling ? s.thrown : ""} ${picked ? s.picked : ""} ${hinted ? s.hinted : ""} ${dead ? s.dead : ""} ${gone ? s.gone : ""} ${nudge === i ? s.nudge : ""} ${canPickNow && !tray.rolling ? s.live : ""}`}
                style={
                  {
                    left: `${sp.x}%`,
                    top: `${sp.y}%`,
                    "--fx": `${sp.fx}px`,
                    "--fy": `${sp.fy}px`,
                    "--dl": `${sp.d}ms`,
                    "--pc": curColor,
                  } as CSSProperties
                }
                onClick={() => tapDie(i)}
                disabled={!canPickNow || tray.rolling}
                aria-pressed={picked}
                aria-label={`${f}`}
              >
                <span className={s.lift}>
                  <Die3D value={f} rolling={tray.rolling} spin={sp.r} />
                </span>
              </button>
            );
          })}
          {!tray.faces.length && D.active && (
            <span className={s.trayHint} aria-hidden="true">
              {Array.from({ length: D.left }, (_, i) => (
                <FlatDie key={i} value={6} size={18} />
              ))}
            </span>
          )}
          {flash && (
            <span
              key={flash.key}
              className={`${s.flash} ${flash.kind === "farkle" ? s.flashFarkle : flash.kind === "hot" ? s.flashHot : s.flashBank}`}
              role="status"
            >
              {flash.text}
            </span>
          )}
        </div>

        <div className={s.aside}>
          <span className={s.sets} aria-label={t.turn}>
            {D.sets.slice(-4).map((set, k) => (
              <span key={k} className={s.set}>
                {set.map((f, j) => (
                  <FlatDie key={j} value={f} tint={COLORS[D.chars[D.cur] ?? 0]} />
                ))}
              </span>
            ))}
          </span>
          <span className={s.turnTotal}>
            <small>{t.turn}</small>
            <b key={D.turnPts}>{fmt(D.turnPts)}</b>
            {sel.length > 0 && canPickNow && (
              <em className={selPts ? s.selOk : s.selBad} title={partLine}>
                {selPts ? `+${fmt(selPts)}` : "✕"}
              </em>
            )}
          </span>
          <button type="button" className={s.rulesBtn} onClick={() => setSheet(true)} aria-label={t.rules}>
            ?
          </button>
        </div>
        <p className={s.selLine} aria-live="polite">
          {sel.length > 0 && canPickNow ? (selPts ? partLine || " " : t.notScoring) : D.minEntry && humanTurn && D.scores[D.cur] === 0 ? t.entryHint : " "}
        </p>

        <div className={s.dock}>
          <button
            type="button"
            className={`${s.btn} ${s.rollBtn} ${hotNext ? s.hotBtn : ""} ${hint?.act === "roll" ? s.btnHint : ""}`}
            onClick={pressRoll}
            disabled={!rollReady}
          >
            <span className={s.btnIcon} aria-hidden="true">
              <FlatDie value={5} size={18} />
            </span>
            {hotNext ? `${t.hotLabel} ${t.rollN(DICE)}` : t.rollN(nextDice)}
          </button>
          <button
            type="button"
            className={`${s.btn} ${s.bankBtn} ${hint?.act === "bank" ? s.btnHint : ""}`}
            onClick={pressBank}
            disabled={!bankReady}
          >
            {t.bank}
            {selPts > 0 && <b>{fmt(D.turnPts + selPts)}</b>}
          </button>
          {!online && (
            <button type="button" className={`${s.side} ${fast ? s.sideOn : ""}`} aria-pressed={fast} onClick={toggleFast} title={t.fast}>
              <span aria-hidden="true">⏩</span>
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
