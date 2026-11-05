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
import { Die3D, FlatDie } from "../farkle/Dice";
import {
  BONUS,
  BONUS_AT,
  DICE,
  LOWER,
  ROLLS,
  UPPER,
  canRoll,
  choices,
  countsOf,
  dailyDice,
  dailyPar,
  decide,
  faceOf,
  isUpper,
  isYatzy,
  newGame,
  randomDice,
  roll,
  score,
  totals,
  turnsPerPlayer,
  type Box,
  type Level,
  type Plan,
  type Rules,
  type Sheet,
  type State,
} from "./engine";
import { yatzyStrings } from "./strings";
import s from "./yatzy.module.css";

type Mode = VsMode | "daily" | "online";
/** setup: who's playing · idle: waiting for the turn's first roll · rolling · pick: keep dice, roll or score · busy: a score plays out */
type Phase = "setup" | "idle" | "rolling" | "pick" | "busy" | "over";
type Seat = { kind: "human" | "bot"; char: number };
type Save = { mode: Mode; seats: Seat[]; game: State; day?: string; teach?: boolean };
/** What the table server sends (tables/src/plugins/yatzy.ts). */
type OnlineEv = {
  n: number;
  seat: number;
  roll: number[] | null;
  held: boolean[] | null;
  box: Box | null;
  pts: number;
  extra: boolean;
  bonus: boolean;
};
type OnlineGame = {
  rules: Rules;
  sheets: Sheet[];
  extra: number[];
  cur: number;
  dice: number[];
  held: boolean[];
  rolls: number;
  turnNo: number;
  yatzys: number[];
  n: number;
  last: OnlineEv | null;
};
/** Each die's little offset and turn in its slot, and where it was thrown from. */
type Spot = { dx: number; dy: number; r: number; fx: number; fy: number; d: number };
type Tray = { id: number; spots: Spot[]; rolling: boolean[] };
type Flash = { kind: "yatzy" | "pts" | "bonus" | "zero"; text: string; key: number };
type Hint = { held?: boolean[]; box?: Box; text: string };

const SAVE = "gl-yatzy-save";
const FAST = "gl-yatzy-fast";
const RULES_KEY = "gl-yatzy-rules";
const NONE = [false, false, false, false, false];

/** Timings in ms: [normal, fast] */
const T = {
  roll: [700, 380],
  botRoll: [600, 260],
  botSel: [650, 260],
  botAct: [550, 240],
  score: [1100, 600],
  yatzy: [1500, 900],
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
/** Hops' score on today's dice, worked out once a day. */
function parFor(day: string): number {
  const hit = store<{ day: string; par: number }>("gl-yatzy-par");
  if (hit && hit.day === day && Number.isFinite(hit.par)) return hit.par;
  const par = dailyPar(day);
  store("gl-yatzy-par", { day, par });
  return par;
}

const newSpot = (k: number): Spot => ({
  dx: Math.round((Math.random() - 0.5) * 8),
  dy: Math.round((Math.random() - 0.5) * 22),
  r: Math.round((Math.random() - 0.5) * 50),
  fx: Math.round(-30 + Math.random() * 60),
  fy: Math.round(50 + Math.random() * 40),
  d: k * 45 + Math.round(Math.random() * 40),
});
/** New spots for the dice being rolled; kept dice stay where they are. */
const throwSpots = (old: Spot[], rolling: boolean[]) => rolling.map((r, k) => (r || !old[k] ? newSpot(k) : old[k]));
const EMPTY_TRAY: Tray = { id: 0, spots: [], rolling: NONE };

/** Dice sounds, made from the shared synth (the same rattle as Farkle). */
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
  write(pts: number) {
    tone(880, 0.07, { type: "square", vol: 0.04 });
    tone(pts >= 25 ? 1319 : 1175, 0.22, { type: "square", vol: 0.045, delay: 0.07 });
    tone(587, 0.2, { type: "triangle", vol: 0.09, delay: 0.07 });
  },
  zero() {
    tone(330, 0.16, { type: "triangle", vol: 0.14, slide: 0.85 });
    tone(262, 0.3, { type: "triangle", vol: 0.14, slide: 0.8, delay: 0.15 });
  },
  yatzy() {
    [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, k) => tone(f, k === 6 ? 0.4 : 0.11, { type: "triangle", vol: 0.13, delay: k * 0.08 }));
    [392, 523, 659].forEach((f, k) => tone(f, 0.5, { type: "square", vol: 0.03, delay: 0.5 + k * 0.02 }));
  },
  bonus() {
    [659, 880, 1175].forEach((f, k) => tone(f, 0.14, { type: "triangle", vol: 0.12, delay: k * 0.07 }));
  },
};

/** The best named shape in a roll, for Hops to react to. */
function shapeOf(rules: Rules, dice: number[]): "yatzy" | "large" | "small" | "full" | "four" | null {
  if (dice.length !== DICE) return null;
  if (isYatzy(dice)) return "yatzy";
  const c = countsOf(dice);
  const has = (a: number[]) => a.every((f) => c[f] > 0);
  if (rules === "classic" ? has([1, 2, 3, 4, 5]) || has([2, 3, 4, 5, 6]) : has([2, 3, 4, 5, 6])) return "large";
  if (rules === "classic" ? has([1, 2, 3, 4]) || has([2, 3, 4, 5]) || has([3, 4, 5, 6]) : has([1, 2, 3, 4, 5])) return "small";
  const shape = c
    .slice(1)
    .filter((x) => x > 0)
    .sort((a, b) => a - b)
    .join("");
  if (shape === "23") return "full";
  if (shape === "14") return "four";
  return null;
}

export function Yatzy({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const t = yatzyStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const fmt = useCallback((n: number) => n.toLocaleString(locale), [locale]);

  const [mode, setModeState] = useState<Mode>("easy");
  const [count, setCount] = useState(2);
  const [rulesPick, setRulesPick] = useState<Rules>("classic");
  const [seats, setSeatsState] = useState<Seat[]>([
    { kind: "human", char: 0 },
    { kind: "bot", char: 1 },
  ]);
  const [game, setGameState] = useState<State>(() => newGame(2));
  const [phase, setPhaseState] = useState<Phase>("setup");
  const [tray, setTray] = useState<Tray>(EMPTY_TRAY);
  const [held, setHeldState] = useState<boolean[]>(NONE);
  const [viewSeat, setViewSeat] = useState(0);
  const [armed, setArmed] = useState<Box | null>(null);
  const [justScored, setJustScored] = useState<{ seat: number; box: Box; key: number } | null>(null);
  const [botBox, setBotBox] = useState<Box | null>(null);
  /** The dice just scored, still on the felt while the score plays out. */
  const [shown, setShown] = useState<number[] | null>(null);
  const [flash, setFlash] = useState<Flash | null>(null);
  const [fast, setFast] = useState(false);
  const [sheetHelp, setSheetHelp] = useState(false);
  const [teachOn, setTeachOn] = useState(false);
  const [hint, setHint] = useState<Hint | null>(null);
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
  const heldRef = useRef<boolean[]>(NONE);
  const armedRef = useRef<Box | null>(null);
  const fastRef = useRef(false);
  const teachRef = useRef(false);
  const teachUsed = useRef(false);
  const countRef = useRef(2);
  const rulesRef = useRef<Rules>("classic");
  const dailyRef = useRef<{ day: string; par: number } | null>(null);
  const timers = useRef<number[]>([]);
  const flashKey = useRef(0);
  const rollId = useRef(0);
  /** Online: what a tap or a button does (set each render). */
  const onlineAct = useRef<{ tap: (i: number) => void; roll: () => void; box: (b: Box) => void }>({
    tap: () => {},
    roll: () => {},
    box: () => {},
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
  const setHeld = (h: boolean[]) => {
    heldRef.current = h;
    setHeldState(h);
  };
  const arm = (b: Box | null) => {
    armedRef.current = b;
    setArmed(b);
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
  const celebrate = () => {
    dsfx.yatzy();
    haptic([30, 40, 30, 40, 80]);
    const r = trayRef.current?.getBoundingClientRect();
    const st = stage.current?.getBoundingClientRect();
    if (r && st) particles.current?.burst(r.left - st.left + r.width / 2, r.top - st.top + r.height / 2);
    window.setTimeout(() => particles.current?.fireworks(), 250);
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
    m === "daily" ? [{ kind: "human", char: 0 }] : Array.from({ length: n }, (_, i) => ({ kind: m === "2p" || i === 0 ? "human" : "bot", char: i }));
  const isMe = (i: number) => modeRef.current !== "2p" && seatsRef.current[i]?.kind === "human";

  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const table = useTable({
    game: "yatzy",
    locale,
    // quick match found nobody: a normal Medium game against Hops
    onNoOpponent: () => {
      countRef.current = 2;
      setCount(2);
      setMode("medium");
      setTally(readTally("yatzy-medium"));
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
    const rp = store<Rules>(RULES_KEY) === "nordic" ? "nordic" : "classic";
    rulesRef.current = rp;
    setRulesPick(rp);
    setDailyDone(!!store(`gl-yatzy-daily-${todayKey()}`));
    // opened from an invite link: go straight to that table
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      setTally(readTally("yatzy-online"));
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
      sv.game?.sheets?.length &&
      sv.seats?.length === sv.game.sheets.length &&
      (sv.game.rules === "classic" || sv.game.rules === "nordic") &&
      (sv.mode !== "daily" || sv.day === todayKey())
    ) {
      setMode(sv.mode);
      countRef.current = sv.mode === "daily" ? 2 : sv.seats.length;
      setCount(countRef.current);
      setSeats(sv.seats);
      setTally(readTally(`yatzy-${sv.mode}`));
      teachUsed.current = !!sv.teach;
      if (sv.mode === "daily" && sv.day) {
        const d = { day: sv.day, par: parFor(sv.day) };
        dailyRef.current = d;
        setDaily(d);
      }
      resume(sv.game);
    } else setTally(readTally("yatzy-easy"));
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
    setTally(readTally(`yatzy-${m}`));
    setEnd(null);
    setHeld(NONE);
    arm(null);
    setHint(null);
    setBotBox(null);
    setFlash(null);
    setJustScored(null);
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
    setGame(newGame(st.length, { rules: rulesRef.current }));
    setViewSeat(0);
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
    teachUsed.current = teachRef.current;
    sfx.flag();
    startTurn(newGame(st.length, { rules: rulesRef.current }));
  };

  function beginDaily() {
    clearTimers();
    const day = todayKey();
    const d = { day, par: parFor(day) };
    dailyRef.current = d;
    setDaily(d);
    setMode("daily");
    setTally(readTally("yatzy-daily"));
    setSeats(seatsFor("daily", 1));
    setEnd(null);
    setHeld(NONE);
    setTray(EMPTY_TRAY);
    teachUsed.current = teachRef.current;
    startTurn(newGame(1, { rules: "classic" }));
    say("happy", store(`gl-yatzy-daily-${day}`) ? t.daily.done : t.daily.intro(fmt(d.par)));
  }

  /** A saved game: back to the dice that were on the table, or to the start of the turn. */
  function resume(g: State) {
    if (g.rolls > 0 && g.dice.length === DICE && !g.over) {
      setGame(g);
      setViewSeat(g.cur);
      setHeld(g.held);
      setTray({ id: ++rollId.current, spots: throwSpots([], NONE), rolling: NONE });
      setPhase("pick");
      if (seatsRef.current[g.cur]?.kind === "bot") botStep(g);
      else say("happy", t.resume);
      return;
    }
    startTurn(g, true);
  }

  function startTurn(g: State, resumed = false) {
    setFlash(null);
    setShown(null);
    setHeld(NONE);
    arm(null);
    setHint(null);
    setBotBox(null);
    setGame(g);
    setTray(EMPTY_TRAY);
    setViewSeat(g.cur);
    if (g.over) {
      finish(g);
      return;
    }
    save(g);
    setPhase("idle");
    const p = seatsRef.current[g.cur];
    if (p.kind === "bot") {
      say(p.char === 1 ? "think" : "idle", t.rolling(nameOf(g.cur)));
      later("botRoll", () => doRoll());
    } else if (resumed) say("happy", t.resume);
    else if (modeRef.current === "2p") say("idle", t.passTo(nameOf(g.cur)));
    else if (modeRef.current === "daily" && g.turnNo > 0) say("idle", `${t.daily.turnOf(g.turnNo + 1, turnsPerPlayer(g.rules))} · ${t.tapRoll}`);
    else if (modeRef.current !== "daily" || g.turnNo > 0) say("idle", t.tapRoll);
    if (p.kind === "human" && teachRef.current) setHint({ text: t.teach.start });
  }

  function doRoll() {
    const ph = phaseRef.current;
    if (ph !== "idle" && ph !== "pick") return;
    const g = gameRef.current;
    if (g.over) return;
    const h = g.rolls === 0 ? NONE : heldRef.current;
    const n = canRoll(g, h);
    if (!n) return;
    const dl = dailyRef.current;
    const fresh = modeRef.current === "daily" && dl ? dailyDice(dl.day, g.turnNo, g.rolls, n) : randomDice(n, Math.random);
    const next = roll(g, h, fresh);
    if (!next) return;
    const rolling = h.map((x) => !x);
    setPhase("rolling");
    setHint(null);
    arm(null);
    setBotBox(null);
    dsfx.rattle();
    setGame(next);
    setTray((tr) => ({ id: g.rolls === 0 ? ++rollId.current : tr.id, spots: throwSpots(g.rolls === 0 ? [] : tr.spots, rolling), rolling }));
    later("roll", () => land(next, rolling));
  }

  function land(g: State, rolling: boolean[]) {
    setTray((tr) => ({ ...tr, rolling: NONE }));
    dsfx.land(rolling.filter(Boolean).length);
    const human = seatsRef.current[g.cur]?.kind === "human";
    if (human) haptic(8);
    save(g);
    setPhase("pick");
    const shape = shapeOf(g.rules, g.dice);
    if (shape === "yatzy") {
      showFlash("yatzy", t.yatzyShout);
      celebrate();
    }
    if (!human) {
      if (shape) say("happy", t.saw[shape]);
      botStep(g);
      return;
    }
    if (teachRef.current) showHint(g);
    else if (shape) say(shape === "yatzy" ? "win" : "happy", t.saw[shape]);
    else if (g.rolls >= ROLLS) say("idle", t.lastRoll);
    else say("idle", t.afterRoll(ROLLS - g.rolls));
  }

  const diceText = (faces: number[]) => faces.slice().sort((a, b) => a - b).join("-");

  /** Hops' one-line reason for a plan. */
  function lessonFor(g: State, p: Plan): string {
    const name = (b: Box) => t.box[b];
    if (p.kind === "roll") {
      const kept = g.dice.filter((_, i) => p.held[i]);
      const r = DICE - kept.length;
      if (!kept.length) return t.teach.rerollAll;
      const d = diceText(kept);
      const cc = countsOf(kept);
      const kinds = cc.filter((x) => x > 0).length;
      const aim = p.aim;
      // name the plan by what the kept dice are building, as long as that's what Hops is going for
      if (aim === "small" || aim === "large") return t.teach.keepRun(d, r);
      if (aim === "full" && kept.length === 4 && cc.filter((x) => x === 2).length === 2) return t.teach.keepPairs(d);
      if (kinds === 1 && kept.length >= 2 && aim !== "chance" && aim !== "full") return t.teach.keepSame(d, r);
      if (aim) return t.teach.keepAim(d, r, name(aim));
      return kinds === 1 ? t.teach.keepSame(d, r) : t.teach.keepAim(d, r, name("chance"));
    }
    if (p.zero) return t.teach.scoreZero(name(p.box));
    if (p.full) return t.teach.scoreFull(p.pts, name(p.box));
    const up = totals(g.rules, g.sheets[g.cur]).upper;
    if (isUpper(p.box) && up < BONUS_AT && p.pts >= 3 * faceOf(p.box)) return t.teach.scoreBonus(p.pts, name(p.box));
    return t.teach.scoreBest(p.pts, name(p.box));
  }

  function showHint(g: State) {
    const p = decide(g, "hard");
    if (!p) return;
    const text = lessonFor(g, p);
    teachUsed.current = true;
    setHint(p.kind === "roll" ? { held: p.held, text } : { box: p.box, text });
    say("think", text);
  }

  function botStep(g: State) {
    const p = decide(g, level());
    if (!p) return;
    const ch = seatsRef.current[g.cur]?.char ?? 1;
    later("botSel", () => {
      if (phaseRef.current !== "pick") return;
      if (p.kind === "roll") {
        say(ch === 1 ? "think" : "idle", t.thinking(nameOf(g.cur)));
        setHeld(p.held);
        if (p.held.some(Boolean)) sfx.pop(3);
        later("botAct", () => doRoll());
      } else {
        setBotBox(p.box);
        sfx.pop(5);
        later("botAct", () => doScore(p.box));
      }
    });
  }

  function doScore(box: Box) {
    if (phaseRef.current !== "pick") return;
    const g = gameRef.current;
    const r = score(g, box);
    if (!r) {
      sfx.unflag();
      return;
    }
    const who = g.cur;
    const human = seatsRef.current[who]?.kind === "human";
    const mine = isMe(who);
    setPhase("busy");
    setHint(null);
    arm(null);
    setBotBox(null);
    setShown(g.dice);
    setGame(r.state);
    setViewSeat(who);
    setJustScored({ seat: who, box, key: ++flashKey.current });
    const boxName = t.box[box];
    const nm = mine ? t.names[0] : nameOf(who);
    if (r.pts > 0) {
      dsfx.write(r.pts);
      showFlash("pts", `+${r.pts}`);
    } else {
      dsfx.zero();
      showFlash("zero", "0");
    }
    if (human) haptic(r.pts ? 12 : [20, 30, 20]);
    const good = isUpper(box) ? r.pts >= 3 * faceOf(box) : r.pts >= 20;
    let line = r.pts > 0 ? (mine ? t.youScored(r.pts, boxName, good) : t.scored(nameOf(who), r.pts, boxName)) : mine ? t.youZero(boxName) : t.zeroed(nameOf(who), boxName);
    if (r.extra) {
      line = t.extraYatzy(nm);
      showFlash("yatzy", "+100");
    } else if (r.bonus) {
      line = t.bonusGot(nm, BONUS[g.rules]);
      window.setTimeout(() => dsfx.bonus(), 250);
      showFlash("bonus", `+${BONUS[g.rules]}`);
    }
    const ch = seatsRef.current[who]?.char ?? 0;
    say(mine || modeRef.current === "2p" ? (r.pts ? "happy" : "nervous") : ch === 1 ? "happy" : "idle", line);
    save(r.state);
    later(r.extra ? "yatzy" : "score", () => startTurn(r.state));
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
    const r = finishVs("yatzy", m, result, null, teachUsed.current);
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
    const tot = g.sheets.map((sh0, i) => totals(g.rules, sh0, g.extra[i]));
    const others = tot.filter((_, i) => i !== who).map((x) => x.total);
    const margin = tot[who].total - Math.max(0, ...others);
    const stars = margin >= 60 ? 3 : margin >= 25 ? 2 : 1;
    setTimeout(
      () =>
        setEnd({
          result,
          title: draw ? t.tie : m === "2p" ? t.wins(winName) : youWon ? v.youWin : t.wins(winName),
          body: draw ? v.drawBody : youWon ? (m === "2p" ? undefined : v.winBody) : v.loseBody,
          stars: m === "2p" || !youWon ? undefined : stars,
          cells: [
            { label: t.score, value: fmt(tot[who].total) },
            { label: t.bonus, value: tot[who].bonus ? `+${tot[who].bonus}` : "—" },
            { label: t.yatzys, value: String(g.yatzys[who] ?? 0) },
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
    const tot = totals(g.rules, g.sheets[0], g.extra[0]);
    const pts = tot.total;
    const won = pts >= dl.par;
    const first = !store(`gl-yatzy-daily-${dl.day}`);
    const p0 = profile ?? loadProfile();
    const r = recordGame(p0, { won, score: pts, difficulty: "yatzy-daily", daily: dl.day, practice: teachUsed.current || !first });
    setProfile({ ...p0 });
    if (first) store(`gl-yatzy-daily-${dl.day}`, { pts, par: dl.par });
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
          stars: won ? (diff >= 50 ? 3 : diff >= 20 ? 2 : 1) : 0,
          cells: [
            { label: t.score, value: fmt(pts) },
            { label: t.daily.par, value: fmt(dl.par) },
            { label: t.bonus, value: tot.bonus ? `+${tot.bonus}` : "—" },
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

  const localHuman = () => seatsRef.current[gameRef.current.cur]?.kind === "human";

  const tapDie = (i: number) => {
    unlock();
    if (modeRef.current === "online") return onlineAct.current.tap(i);
    const g = gameRef.current;
    if (phaseRef.current !== "pick" || !localHuman() || g.rolls >= ROLLS) return;
    toggleHold(i);
  };
  const toggleHold = (i: number) => {
    const h = heldRef.current.slice();
    h[i] = !h[i];
    setHeld(h);
    arm(null);
    sfx.pop(h[i] ? 5 : 1);
  };

  const pressRoll = () => {
    unlock();
    if (modeRef.current === "online") return onlineAct.current.roll();
    if (!localHuman()) return;
    doRoll();
  };
  /** Tap a box: score it (a box that would score 0 needs a second tap). */
  const tapBox = (b: Box) => {
    unlock();
    if (modeRef.current === "online") return onlineAct.current.box(b);
    const g = gameRef.current;
    if (phaseRef.current !== "pick" || !localHuman()) return;
    const ch = choices(g.rules, g.sheets[g.cur], g.dice).find((x) => x.box === b);
    if (!ch) {
      sfx.unflag();
      return;
    }
    if (ch.pts === 0 && armedRef.current !== b) {
      arm(b);
      sfx.tap();
      say("think", t.confirmZero(t.box[b]));
      return;
    }
    doScore(b);
  };

  // keyboard: 1–5 keeps a die, Space/Enter or R rolls
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA")) return;
      if (/^[1-5]$/.test(e.key)) tapDie(Number(e.key) - 1);
      else if ((e.key === " " || e.key === "Enter" || e.key === "r" || e.key === "R") && !(el && el.tagName === "BUTTON")) {
        e.preventDefault();
        pressRoll();
      } else if (e.key === "Escape") setSheetHelp(false);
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
    if (!localHuman()) return;
    if (phaseRef.current === "pick") showHint(g);
    else if (phaseRef.current === "idle") {
      teachUsed.current = true;
      setHint({ text: t.teach.start });
      say("think", t.teach.start);
    }
  };
  const toggleFast = () => {
    const f = !fastRef.current;
    fastRef.current = f;
    setFast(f);
    store(FAST, f);
  };
  const chooseRules = (r: Rules) => {
    rulesRef.current = r;
    setRulesPick(r);
    store(RULES_KEY, r);
    setGame(newGame(seatsRef.current.length, { rules: r }));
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
    game: "yatzy",
    active: online,
    profile,
    setProfile: (p) => {
      setProfile(p);
      setTally(readTally("yatzy-online"));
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
  const [oRolling, setORolling] = useState(false);
  const otimers = useRef<number[]>([]);
  const seen = useRef<{ round: number; n: number } | null>(null);
  const lastOg = useRef<OnlineGame | null>(null);
  const oName = (i: number) => (i === me ? o.you : round.nameOf(i));
  const clearOTimers = () => {
    otimers.current.forEach((id) => clearTimeout(id));
    otimers.current = [];
  };
  const oLater = (ms: number, fn: () => void) => otimers.current.push(window.setTimeout(fn, ms));

  // a new event from the table: tumble the dice or write the score, and Hops says what happened
  useEffect(() => {
    if (!online || !og || !view) {
      seen.current = null;
      lastOg.current = null;
      clearOTimers();
      setOBusy(false);
      setORolling(false);
      return;
    }
    const prev = seen.current;
    const before = lastOg.current;
    lastOg.current = og;
    if (prev && prev.round === view.round && prev.n === og.n) return;
    seen.current = { round: view.round, n: og.n };
    clearOTimers();
    setOBusy(false);
    setORolling(false);
    arm(null);
    const playing = view.status === "playing";
    const sayTurn = () => {
      if (!playing) return;
      if (og.cur !== me) say("think", o.theirTurn(oName(og.cur)));
      else if (og.rolls === 0) say("idle", t.tapRoll);
      else if (og.rolls >= ROLLS) say("idle", t.lastRoll);
      else say("idle", t.afterRoll(ROLLS - og.rolls));
    };
    const showNow = () => {
      setFlash(null);
      setShown(null);
      setViewSeat(og.cur);
      setHeld(og.rolls > 0 ? og.held : NONE);
      setTray(og.dice.length ? { id: ++rollId.current, spots: throwSpots([], NONE), rolling: NONE } : EMPTY_TRAY);
    };
    const L = og.last;
    // a new round, or (re)joining a game in progress: just show it
    if (!prev || prev.round !== view.round || og.n - prev.n > 1 || !L || L.n !== og.n) {
      showNow();
      if (playing && og.n === 0) sfx.flag();
      sayTurn();
      return;
    }
    if (L.box) {
      setViewSeat(L.seat);
      setJustScored({ seat: L.seat, box: L.box, key: ++flashKey.current });
      if (before?.dice.length === DICE) setShown(before.dice);
      else setTray(EMPTY_TRAY);
      const nm = L.seat === me ? t.names[0] : oName(L.seat);
      if (L.pts > 0) {
        dsfx.write(L.pts);
        showFlash("pts", `+${L.pts}`);
      } else {
        dsfx.zero();
        showFlash("zero", "0");
      }
      if (L.extra) showFlash("yatzy", "+100");
      else if (L.bonus) showFlash("bonus", `+${BONUS[og.rules]}`);
      const boxName = t.box[L.box];
      say(
        L.seat === me ? "happy" : "think",
        L.extra
          ? t.extraYatzy(nm)
          : L.bonus
            ? t.bonusGot(nm, BONUS[og.rules])
            : L.pts > 0
              ? L.seat === me
                ? t.youScored(L.pts, boxName, isUpper(L.box) ? L.pts >= 3 * faceOf(L.box) : L.pts >= 20)
                : t.scored(oName(L.seat), L.pts, boxName)
              : L.seat === me
                ? t.youZero(boxName)
                : t.zeroed(oName(L.seat), boxName),
      );
      setHeld(NONE);
      oLater(T.score[0], () => {
        showNow();
        sayTurn();
      });
      return;
    }
    if (L.roll && L.held) {
      const rolling = L.held.map((x) => !x);
      setViewSeat(L.seat);
      setHeld(L.held);
      setORolling(true);
      setTray((tr) => ({ id: rolling.every(Boolean) ? ++rollId.current : tr.id, spots: throwSpots(rolling.every(Boolean) ? [] : tr.spots, rolling), rolling }));
      dsfx.rattle();
      if (L.seat !== me) say("think", t.rolling(oName(L.seat)));
      oLater(T.roll[0], () => {
        setORolling(false);
        setTray((tr) => ({ ...tr, rolling: NONE }));
        dsfx.land(rolling.filter(Boolean).length);
        if (L.seat === me) haptic(8);
        const shape = shapeOf(og.rules, og.dice);
        if (shape === "yatzy") {
          showFlash("yatzy", t.yatzyShout);
          celebrate();
        }
        if (shape) say("happy", t.saw[shape]);
        else sayTurn();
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

  const oMyTurn = !!og && round.myTurn && og.cur === me && view?.status === "playing";
  const oCanAct = oMyTurn && !oBusy && !oRolling;
  const oCanHold = oCanAct && !!og && og.rolls > 0 && og.rolls < ROLLS;
  const oCanRoll = oCanAct && !!og && (og.rolls === 0 || (og.rolls < ROLLS && held.some((x) => !x)));
  onlineAct.current = {
    tap: (i) => {
      if (!og || !oCanHold || i >= DICE) return;
      toggleHold(i);
    },
    roll: () => {
      if (!og || !oCanRoll) return;
      setOBusy(true);
      table.send({ t: "move", m: { act: "roll", held: og.rolls === 0 ? NONE : heldRef.current } });
    },
    box: (b) => {
      if (!og || !oCanAct || og.rolls === 0) return;
      const ch = choices(og.rules, og.sheets[me] ?? {}, og.dice).find((x) => x.box === b);
      if (!ch) {
        sfx.unflag();
        return;
      }
      if (ch.pts === 0 && armedRef.current !== b) {
        arm(b);
        sfx.tap();
        say("think", t.confirmZero(t.box[b]));
        return;
      }
      setOBusy(true);
      table.send({ t: "move", m: { act: "score", box: b } });
    },
  };

  /* ---------------- what's on screen ---------------- */
  const D = (() => {
    if (online) {
      const n = view?.size ?? 2;
      const g = og;
      return {
        n,
        rules: (g?.rules ?? "classic") as Rules,
        sheets: g?.sheets ?? Array.from({ length: n }, () => ({}) as Sheet),
        extra: g?.extra ?? Array.from({ length: n }, () => 0),
        cur: g?.cur ?? 0,
        dice: g?.dice ?? [],
        rolls: g?.rolls ?? 0,
        names: Array.from({ length: n }, (_, i) => (i === me ? o.you : round.nameOf(i) || "…")),
        chars: Array.from({ length: n }, (_, i) => i),
        active: !!g && view?.status === "playing",
      };
    }
    const n = seats.length;
    return {
      n,
      rules: game.rules,
      sheets: game.sheets,
      extra: game.extra,
      cur: game.cur,
      dice: game.dice,
      rolls: game.rolls,
      names: seats.map((st, i) => (mode === "2p" ? t.player(i + 1) : t.names[st.char])),
      chars: seats.map((st) => st.char),
      active: phase !== "setup",
    };
  })();

  const rollingNow = tray.rolling.some(Boolean);
  const humanTurn = online ? oMyTurn : (phase === "idle" || phase === "pick") && seats[game.cur]?.kind === "human";
  const canHold = online ? oCanHold : humanTurn && phase === "pick" && game.rolls < ROLLS;
  const canScore = online ? oCanAct && !!og && og.rolls > 0 : humanTurn && phase === "pick";
  const rollReady = online ? oCanRoll : humanTurn && (phase === "idle" || (phase === "pick" && game.rolls < ROLLS && held.some((x) => !x)));
  const rollsLeft = ROLLS - D.rolls;
  const scoredDice = D.dice.length !== DICE && shown?.length === DICE;
  const diceOnFelt = D.dice.length === DICE ? D.dice : (shown ?? []);
  const showDice = diceOnFelt.length === DICE && tray.spots.length === DICE;
  const vs = Math.min(viewSeat, D.n - 1);
  const viewSheet: Sheet = D.sheets[vs] ?? {};
  // what this roll would score in each open box (on the sheet of the player rolling)
  const previews = new Map<Box, number>();
  if (D.active && vs === D.cur && D.rolls > 0 && D.dice.length === DICE && !rollingNow)
    for (const ch of choices(D.rules, viewSheet, D.dice)) previews.set(ch.box, ch.pts);
  const best = previews.size ? Math.max(...previews.values()) : 0;
  const totalsOf = (i: number) => totals(D.rules, D.sheets[i] ?? {}, D.extra[i] ?? 0);
  const vt = totalsOf(vs);
  const top = Math.max(...Array.from({ length: D.n }, (_, i) => totalsOf(i).total));
  const joker = previews.size > 0 && D.rules === "classic" && isYatzy(D.dice) && viewSheet.yatzy !== undefined;

  const turnLabel = online
    ? og && view?.status === "playing"
      ? og.cur === me
        ? v.yourTurn
        : o.theirTurn(round.nameOf(og.cur))
      : "—"
    : phase === "setup" || phase === "over"
      ? "—"
      : mode === "daily"
        ? t.daily.turnOf(Math.min(turnsPerPlayer(game.rules), game.turnNo + 1), turnsPerPlayer(game.rules))
        : seats[game.cur]?.kind === "human" && mode !== "2p"
          ? v.yourTurn
          : t.turnOf(D.names[game.cur]);
  const curColor = D.active ? COLORS[D.chars[D.cur] ?? 0] : "var(--surface-raised)";

  const boxRow = (b: Box) => {
    const filled = viewSheet[b];
    const pv = previews.get(b);
    const open = filled === undefined;
    const can = canScore && vs === D.cur && pv !== undefined;
    const hinted = (hint?.box === b || botBox === b) && open;
    const just = justScored && justScored.seat === vs && justScored.box === b;
    const f = faceOf(b);
    const extraHere = b === "yatzy" && (D.extra[vs] ?? 0) > 0;
    const cls = [
      s.row,
      open ? s.rowOpen : s.rowDone,
      pv !== undefined ? s.rowCan : "",
      pv !== undefined && pv > 0 && pv === best ? s.rowBest : "",
      pv === 0 ? s.rowZero : "",
      open && previews.size > 0 && pv === undefined ? s.rowBlocked : "",
      hinted ? s.rowHint : "",
      armed === b ? s.rowArmed : "",
      just ? s.rowJust : "",
    ].join(" ");
    const inner = (
      <>
        <span className={s.rowLabel}>
          {f > 0 && (
            <span className={s.rowDie}>
              <FlatDie value={f} size={15} />
            </span>
          )}
          <span className={s.rowName}>{t.box[b]}</span>
          {extraHere && <span className={s.extraTag}>+{100 * (D.extra[vs] ?? 0)}</span>}
        </span>
        <b className={s.rowVal} key={just ? justScored?.key : undefined}>
          {open ? (pv !== undefined ? pv : "") : filled}
        </b>
      </>
    );
    return can ? (
      <button key={b} type="button" className={cls} onClick={() => tapBox(b)} aria-label={`${t.box[b]}: ${pv}`}>
        {inner}
      </button>
    ) : (
      <div key={b} className={cls}>
        {inner}
      </div>
    );
  };

  const sheetEl = (
    <div className={s.sheet} data-rules={D.rules} style={{ "--pc": COLORS[D.chars[vs] ?? 0] } as CSSProperties}>
      <div className={s.col}>
        <div className={s.colHead}>
          <span>{t.upper}</span>
          <button type="button" className={s.helpBtn} onClick={() => setSheetHelp(true)} aria-label={t.rules}>
            ?
          </button>
        </div>
        {UPPER.map(boxRow)}
        <div className={`${s.row} ${s.rowBonus} ${vt.bonus ? s.bonusGot : ""}`}>
          <span className={s.rowLabel}>
            <span className={s.rowName}>{t.bonus}</span>
            <small className={s.bonusOf}>{t.bonusOf(vt.upper, BONUS_AT)}</small>
          </span>
          <b className={s.rowVal}>{vt.bonus ? `+${vt.bonus}` : `+${BONUS[D.rules]}`}</b>
          <i className={s.bonusBar} style={{ width: `${Math.min(100, (vt.upper / BONUS_AT) * 100)}%` }} aria-hidden="true" />
        </div>
      </div>
      <div className={s.col}>
        <div className={s.colHead}>
          <span>{t.lower}</span>
        </div>
        {LOWER[D.rules].map(boxRow)}
      </div>
      <div className={s.totalRow}>
        <span>{t.total}</span>
        <b key={vt.total}>{fmt(vt.total)}</b>
      </div>
    </div>
  );

  const helpEl = sheetHelp ? (
    <div className={s.helpLayer} onClick={() => setSheetHelp(false)}>
      <div className={s.help} role="dialog" aria-label={t.sheetTitle} onClick={(e) => e.stopPropagation()}>
        <h2>{t.sheetTitle}</h2>
        <p className={s.helpUpper}>{t.upperHelp(BONUS[D.rules])}</p>
        <ul>
          {LOWER[D.rules].map((b) => (
            <li key={b}>
              <b>{t.box[b]}</b>
              <span>{t.lowerHelp[D.rules][b]}</span>
            </li>
          ))}
        </ul>
        <p className={s.helpNote}>{t.sheetNote[D.rules]}</p>
        <button type="button" className={s.go} onClick={() => setSheetHelp(false)} autoFocus>
          {t.close}
        </button>
      </div>
    </div>
  ) : null;

  return (
    <GameShell
      locale={locale}
      scene="solitaire"
      modes={modes}
      mode={mode}
      onMode={(m) => {
        if (online && m !== "online") table.leave();
        if (m === "online") table.setProblem(null);
        setSheetHelp(false);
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
      end={end}
      help={t.help}
      coach={{ id: "yatzy", title: t.title, steps: t.coach }}
      lesson={online ? null : (hint?.text ?? null)}
      teach={!online ? { onClick: toggleTeach, on: teachOn } : null}
      below={online ? <OnlineBar table={table} locale={locale} colors={COLORS} /> : undefined}
      overlay={
        helpEl ??
        (online ? (
          end ? null : (
            <OnlineOverlay table={table} locale={locale} game="yatzy" />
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
                      setGame(newGame(st.length, { rules: rulesRef.current }));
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
              <div className={s.rulesPick} role="group" aria-label={t.rulesLabel}>
                {(["classic", "nordic"] as Rules[]).map((r) => (
                  <button key={r} type="button" aria-pressed={rulesPick === r} className={s.ruleBtn} onClick={() => chooseRules(r)}>
                    <b>{r === "classic" ? t.classic : t.nordic}</b>
                    <small>{r === "classic" ? t.classicHint : t.nordicHint}</small>
                  </button>
                ))}
              </div>
              <button type="button" className={s.go} onClick={begin} autoFocus>
                {t.start}
              </button>
            </div>
          </div>
        ) : null)
      }
    >
      <div className={s.wrap}>
        <div className={s.tabs} role="tablist" aria-label={t.score} data-n={D.n + (mode === "daily" ? 1 : 0)} style={{ "--n": D.n + (mode === "daily" ? 1 : 0) } as CSSProperties}>
          {Array.from({ length: D.n }, (_, i) => {
            const tot = totalsOf(i).total;
            const on = D.active && i === D.cur;
            return (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={vs === i}
                className={`${s.tab} ${on ? s.tabOn : ""} ${vs === i ? s.tabView : ""}`}
                style={{ "--pc": COLORS[D.chars[i] ?? i] } as CSSProperties}
                onClick={() => {
                  setViewSeat(i);
                  sfx.tap();
                }}
              >
                <span className={s.tabTop}>
                  <span className={s.av} aria-hidden="true">
                    <TokenArt char={D.chars[i] ?? i} />
                  </span>
                  <span className={s.pname}>{D.names[i]}</span>
                </span>
                <b className={s.ptotal} key={tot}>
                  {fmt(tot)}
                </b>
                {tot === top && tot > 0 && D.n > 1 && <span className={s.lead} aria-hidden="true" />}
              </button>
            );
          })}
          {mode === "daily" && daily && (
            <div className={`${s.tab} ${s.tabPar}`} style={{ "--pc": COLORS[1] } as CSSProperties}>
              <span className={s.tabTop}>
                <span className={s.av} aria-hidden="true">
                  <TokenArt char={1} />
                </span>
                <span className={s.pname}>{t.daily.par}</span>
              </span>
              <b className={s.ptotal}>{fmt(daily.par)}</b>
            </div>
          )}
        </div>

        <div className={s.play}>
          <div ref={trayRef} className={s.tray}>
            <span className={s.felt} aria-hidden="true" />
            {/* the sponsor's logo printed on the felt, under the dice */}
            <SponsorBoardMark locale={locale} size={0.3} opacity={0.3} />
            {showDice
              ? diceOnFelt.map((f, i) => {
                  const sp = tray.spots[i];
                  const rolling = tray.rolling[i];
                  const kept = held[i] && D.rolls > 0;
                  const hinted = !!hint?.held && hint.held[i] && !kept;
                  const unhint = !!hint?.held && !hint.held[i] && kept;
                  return (
                    <button
                      key={`${tray.id}-${i}`}
                      type="button"
                      className={`${s.die} ${rolling ? s.thrown : ""} ${kept ? s.kept : ""} ${hinted ? s.hinted : ""} ${unhint ? s.unhint : ""} ${canHold && !rollingNow ? s.live : ""} ${scoredDice ? s.scored : ""}`}
                      style={
                        {
                          left: `${10 + i * 20}%`,
                          "--dx": `${sp.dx}px`,
                          "--dy": `${sp.dy}px`,
                          "--fx": `${sp.fx}px`,
                          "--fy": `${sp.fy}px`,
                          "--dl": `${sp.d}ms`,
                          "--pc": curColor,
                        } as CSSProperties
                      }
                      onClick={() => tapDie(i)}
                      disabled={!canHold || rollingNow}
                      aria-pressed={kept}
                      aria-label={`${f}${kept ? ` · ${t.kept}` : ""}`}
                    >
                      <span className={s.lift}>
                        <Die3D value={f} rolling={rolling} spin={sp.r} />
                      </span>
                      {kept && <span className={s.keptTag}>{t.kept}</span>}
                    </button>
                  );
                })
              : D.active && (
                  <span className={s.trayHint} aria-hidden="true">
                    {Array.from({ length: DICE }, (_, i) => (
                      <FlatDie key={i} value={6} size={20} />
                    ))}
                  </span>
                )}
            {joker && <span className={s.jokerTag}>{t.joker}</span>}
            {flash && (
              <span
                key={flash.key}
                className={`${s.flash} ${flash.kind === "yatzy" ? s.flashYatzy : flash.kind === "zero" ? s.flashZero : flash.kind === "bonus" ? s.flashBonus : s.flashPts}`}
                role="status"
              >
                {flash.text}
              </span>
            )}
          </div>

          <div className={s.dock}>
            <button
              type="button"
              className={`${s.btn} ${s.rollBtn} ${hint?.held || (hint && !hint.box && humanTurn) ? s.btnHint : ""}`}
              onClick={pressRoll}
              disabled={!rollReady}
            >
              <span className={s.btnIcon} aria-hidden="true">
                <FlatDie value={5} size={18} />
              </span>
              {t.roll}
              <span className={s.pips} aria-label={t.rollsLeft(D.active ? rollsLeft : ROLLS)}>
                {Array.from({ length: ROLLS }, (_, k) => (
                  <i key={k} className={k < (D.active ? rollsLeft : ROLLS) ? s.pipOn : undefined} />
                ))}
              </span>
            </button>
            {!online && (
              <button type="button" className={`${s.side} ${fast ? s.sideOn : ""}`} aria-pressed={fast} onClick={toggleFast} title={t.fast}>
                <span aria-hidden="true">⏩</span>
                <span className={s.sideLabel}>{t.fast}</span>
              </button>
            )}
          </div>
        </div>

        {sheetEl}
      </div>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}
