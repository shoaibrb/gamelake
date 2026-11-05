"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { mulberry32, suitOf, type Card } from "../cards/cards";
import { Cascade, ClassicFelt, celebrate, useClassicCards } from "../cards/Cascade";
import type { BoardPile } from "../cards/CardBoard";
import { useTableSize } from "../cards/useTableSize";
import { useSponsorBack } from "../shared/SponsorContext";
import { SponsorBoardMark } from "../shared/SponsorMark";
import { TokenArt } from "../ludo/Board";
import { dailyNumber, hashSeed, todayKey } from "../minesweeper/engine";
import { isDailyDone, takeDailyLink } from "../shared/dailies";
import { useEmbed } from "../shared/EmbedContext";
import { GameShell, Stat, type EndCard } from "../shared/GameShell";
import { chrome, vsStrings } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { EmoteBubble, OnlineBar, OnlineOverlay } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, noise, sfx, tone, unlock } from "../shared/sfx";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { useTable } from "../shared/useTable";
import { finishVs, readTally, type Tally } from "../shared/vs";
import {
  autoplay,
  bid as doBid,
  bidOptions,
  botStep,
  botTrump,
  canPass,
  chooseTrump,
  decisionRand,
  explain,
  hardPlay,
  HAND_CHOICES,
  legalFor,
  minBid,
  newMatch,
  nextHand,
  PASS,
  play as doPlay,
  pow,
  sortHand,
  suggestBid,
  team,
  winningIndex,
  type Ev,
  type HandResult,
  type Level,
  type Match,
  type Play,
  type Rules,
} from "./engine";
import { CardFace, CardView, SuitIcon, cardText } from "./BatakCard";
import { batakStrings } from "./strings";
import s from "./batak.module.css";

type Mode = "easy" | "medium" | "hard" | "daily" | "online";
type Save = { mode: Mode; m: Match; seed: number; coached: boolean; day?: string; par?: number };

/** What the table server sends for a Batak game (tables/src/plugins/batak.ts). */
type OnlineGame = {
  size: number;
  hand: Card[];
  counts: number[];
  log: Ev[];
  bids: (number | null)[];
  high: number;
  bidder: number | null;
  trump: number | null;
  tricks: number[];
  turn: number | null;
  phase: Match["phase"];
  dealer: number;
  handNo: number;
  of: number;
  score: number[];
  last: HandResult | null;
  history: HandResult[];
  ready: boolean[];
  winner: number | null;
  n: number;
};

const SAVE = "gl-batak-save";
const RULES = "gl-batak-rules";
/** Seat → the pond friend sitting there: 0 you (star), 1 Shelly (right), 2 Hops (across), 3 Pip (left). */
const CHAR = [0, 3, 1, 2];
const DAILY_RULES: Rules = { variant: "solo", hands: 5 };
const ONLINE_RULES: Rules = { variant: "solo", hands: 5 };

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
const isRedSuit = (su: number) => su === 1 || su === 2;

/** Card sounds: a soft papery flick, a sharper one for a trump, and a sweep when a trick is gathered. */
const cardSfx = {
  flick() {
    noise(0.06, { from: 4200, to: 1500, vol: 0.18 });
    tone(320, 0.04, { type: "triangle", vol: 0.05 });
  },
  trump() {
    noise(0.08, { from: 5200, to: 900, vol: 0.24 });
    tone(220, 0.12, { type: "triangle", vol: 0.1, slide: 0.6 });
  },
  gather() {
    noise(0.18, { from: 2400, to: 600, vol: 0.12 });
  },
};

/** Replay a hand's log up to `upto` events: the auction, trumps, what's on the table, who has taken what. */
function replay(log: Ev[], upto: number) {
  const bids: (number | null)[] = [null, null, null, null];
  let high = 0;
  let bidder: number | null = null;
  let trump: number | null = null;
  const tricks = [0, 0, 0, 0];
  const played = [0, 0, 0, 0];
  let trick: Play[] = [];
  let last: { trick: Play[]; w: number } | null = null;
  let broken = false;
  for (let i = 0; i < Math.min(upto, log.length); i++) {
    const e = log[i];
    if (e.t === "bid") {
      bids[e.s] = e.b;
      if (e.b !== PASS) {
        high = e.b;
        bidder = e.s;
      }
      continue;
    }
    if (e.t === "trump") {
      trump = e.suit;
      continue;
    }
    trick = [...trick, { s: e.s, c: e.c }];
    played[e.s]++;
    if (suitOf(e.c) === trump) broken = true;
    if (trick.length === 4) {
      const w = trick[winningIndex(trick, trump)].s;
      tricks[w]++;
      last = { trick, w };
      trick = [];
    }
  }
  const prev = upto > 0 ? log[upto - 1] : null;
  return { bids, high, bidder, trump, tricks, played, trick, last, broken, justDone: !!prev && prev.t === "play" && trick.length === 0 && !!last };
}

export function Batak({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const t = batakStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();

  const [mode, setModeState] = useState<Mode>("easy");
  const [m, setMState] = useState<Match | null>(null);
  const [rules, setRules] = useState<Rules>({ variant: "solo", hands: 5 });
  const [setup, setSetup] = useState(false);
  const [sel, setSel] = useState<Card | null>(null);
  const [sweep, setSweep] = useState<"show" | "sweeping" | "gone">("gone");
  /** "Teach me" was asked for this position (the game state object); it goes once you act. */
  const [teachFor, setTeachFor] = useState<unknown>(null);
  // a sponsor's picture on the card backs (set per game in the admin portal)
  const sponsorBack = useSponsorBack();
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.setupBody);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [tally, setTally] = useState<Tally>({ w: 0, l: 0, d: 0 });
  const [end, setEnd] = useState<EndCard | null>(null);
  const [par, setPar] = useState<number | null>(null);
  const [dailyDone, setDailyDone] = useState(false);
  const [shake, setShake] = useState<Card | null>(null);
  const [visible, setVisible] = useState(true);

  const mRef = useRef<Match | null>(null);
  const modeRef = useRef<Mode>("easy");
  const seedRef = useRef(1);
  const coached = useRef(false);
  const parRef = useRef<number | null>(null);
  const timers = useRef<number[]>([]);
  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const center = useRef<HTMLDivElement>(null);
  const seatEls = useRef<(HTMLDivElement | null)[]>([null, null, null, null]);
  const { classic, toggle: toggleClassic, cascade, live: classicLive } = useClassicCards("batak");
  const size = useTableSize(wrap, true);

  const later = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms));
  const clearTimers = () => {
    timers.current.forEach((id) => clearTimeout(id));
    timers.current = [];
  };
  const say = useCallback((md: Mood, text: string) => {
    setMood(md);
    setQuip(text);
  }, []);
  const setM = (x: Match | null) => {
    mRef.current = x;
    setMState(x);
  };
  const setMode = (x: Mode) => {
    modeRef.current = x;
    setModeState(x);
  };
  /** Levels by seat: the pond friends play at the chosen level; Hard's look-ahead is also your par. */
  const levels = (md: Mode, variant: Rules["variant"]): Level[] => {
    const opp: Level = md === "easy" ? "easy" : md === "hard" ? "hard" : "medium";
    // partners: Hops across is on your side, and plays well for you
    return ["hard", opp, variant === "partners" ? (md === "hard" ? "hard" : "medium") : opp, opp];
  };

  // ---- online ------------------------------------------------------------------------------------
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const table = useTable({
    game: "batak",
    locale,
    // quick match found nobody: a normal Medium game against the pond friends
    onNoOpponent: () => {
      chooseMode("medium");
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
  const round = useOnlineRound({
    table,
    locale,
    game: "batak",
    active: online,
    profile,
    setProfile: (p) => {
      setProfile(p);
      setTally(readTally("batak-online"));
    },
    setEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
    narrate: false,
  });
  const view = round.view;
  const og = online && view?.g ? (view.g as OnlineGame) : null;

  // ---- start, resume, modes ----------------------------------------------------------------------
  useEffect(() => {
    setProfile(loadProfile());
    const r = store<Rules>(RULES);
    if (r && (r.variant === "solo" || r.variant === "partners")) setRules({ variant: r.variant, hands: (HAND_CHOICES as readonly number[]).includes(r.hands) ? r.hands : 5 });
    const onVis = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    const p = loadProfile();
    setDailyDone(isDailyDone(p, "batak"));
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      setTally(readTally("batak-online"));
      say("idle", o.pickTitle);
      void table.join(code.toUpperCase());
    } else {
      const deep = takeDailyLink();
      const sv = store<Save>(SAVE);
      if (sv && sv.m?.hands && sv.m.score?.length === 4 && (!deep || sv.mode === "daily") && (sv.mode !== "daily" || sv.day === todayKey())) {
        setMode(sv.mode);
        seedRef.current = sv.seed;
        coached.current = sv.coached;
        parRef.current = sv.par ?? null;
        setPar(sv.par ?? null);
        setTally(readTally(`batak-${sv.mode === "daily" ? "medium" : sv.mode}`));
        setM(sv.m);
        say("happy", t.resume);
      } else if (deep) beginDaily();
      else {
        setTally(readTally("batak-easy"));
        setSetup(true);
      }
    }
    return () => {
      clearTimers();
      document.removeEventListener("visibilitychange", onVis);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** A new game in the current (or given) mode with the chosen rules. */
  const begin = (md: Mode, r: Rules = rules) => {
    unlock();
    clearTimers();
    setEnd(null);
    setSetup(false);
    setSel(null);
    setSweep("gone");
    cascade.current?.clear();
    coached.current = false;
    seedRef.current = (Math.random() * 2 ** 31) >>> 0;
    parRef.current = null;
    setPar(null);
    setM(newMatch(r, mulberry32(seedRef.current), 3));
    setTally(readTally(`batak-${md}`));
    sfx.flag();
  };

  function beginDaily() {
    unlock();
    clearTimers();
    setMode("daily");
    setEnd(null);
    setSetup(false);
    setSel(null);
    setSweep("gone");
    cascade.current?.clear();
    coached.current = false;
    const day = todayKey();
    seedRef.current = hashSeed(`gamelake-batak-${day}`);
    const fresh = newMatch(DAILY_RULES, mulberry32(seedRef.current), 3);
    // par: the same deal, played out with Hard in your seat and everyone else exactly as in your game
    const parGame = autoplay(fresh, ["hard", "medium", "medium", "medium"], seedRef.current);
    const p = parGame.last?.pts[0] ?? 0;
    parRef.current = p;
    setPar(p);
    setM(fresh);
    setTally(readTally("batak-medium"));
    say("happy", t.dailyIntro(p));
  }

  function chooseMode(md: Mode) {
    clearTimers();
    setEnd(null);
    setSel(null);
    if (md === "daily") {
      store(SAVE, null);
      beginDaily();
      return;
    }
    setMode(md);
    if (md === "online") {
      setM(null);
      setSetup(false);
      setTally(readTally("batak-online"));
      table.setProblem(null);
      say("idle", o.pickTitle);
      return;
    }
    store(SAVE, null);
    setM(null);
    setTally(readTally(`batak-${md}`));
    setSetup(true);
    say("idle", t.setupBody);
  }

  // save the game as it goes
  useEffect(() => {
    if (!m || mode === "online") return;
    if (m.phase === "over" || (mode === "daily" && m.phase === "between")) store(SAVE, null);
    else store<Save>(SAVE, { mode, m, seed: seedRef.current, coached: coached.current, ...(mode === "daily" ? { day: todayKey(), par: parRef.current ?? 0 } : {}) });
  }, [m, mode]);

  // ---- who is who ------------------------------------------------------------------------------------
  const me = online ? (view?.you ?? 0) : 0;
  const rel = (seat: number) => (seat - me + 4) % 4;
  const partnersGame = !online && (m?.rules.variant ?? rules.variant) === "partners";
  const nameOf = (seat: number) => {
    if (!online) return t.names[seat];
    if (seat === me) return o.you;
    if (seat >= (og?.size ?? 4)) return t.names[seat];
    return round.nameOf(seat) || "…";
  };
  const nameRef = useRef(nameOf);
  nameRef.current = nameOf;

  const sparkAt = (seat: number) => {
    const el = seatEls.current[rel(seat)];
    const st = stage.current?.getBoundingClientRect();
    const b = el?.getBoundingClientRect();
    if (!st || !b) return;
    particles.current?.ripple(b.left - st.left + b.width / 2, b.top - st.top + b.height / 2, 26, "#C8F53B");
  };

  /** One event just happened (offline, or revealed from the table's log). */
  const announce = (log: Ev[], i: number, quiet = false) => {
    const e = log[i];
    if (!e) return;
    const name = nameRef.current;
    const before = replay(log, i);
    const after = replay(log, i + 1);
    if (e.t === "bid") {
      sfx.pop(e.b === PASS ? 1 : Math.min(8, e.b - 2));
      if (!quiet && e.s !== me) say("think", e.b === PASS ? t.passSaid(name(e.s)) : t.bidSaid(name(e.s), e.b));
      return;
    }
    if (e.t === "trump") {
      cardSfx.trump();
      if (e.s !== me) say("happy", t.trumpSaid(name(e.s), t.suits[e.suit]));
      return;
    }
    const ledSuit = before.trick.length ? suitOf(before.trick[0].c) : null;
    if (ledSuit !== null && suitOf(e.c) === after.trump && ledSuit !== after.trump) cardSfx.trump();
    else cardSfx.flick();
    if (e.s === me) haptic(6);
    if (!before.broken && after.broken && ledSuit !== null && ledSuit !== after.trump && !quiet) say("nervous", t.broken(t.suits[after.trump ?? 0]));
    if (after.justDone && after.last) {
      const w = after.last.w;
      const mine = w === me || (partnersGame && team(w) === team(me));
      later(380, () => {
        cardSfx.gather();
        if (mine) sfx.pop(6);
        sparkAt(w);
      });
      if (!quiet) {
        if (w === me) say("happy", Math.random() < 0.5 ? t.youTook : pick(t.quips.nice));
        else if (mine) say("happy", t.partnerTook);
        else say("think", t.theyTook(name(w)));
      }
    }
  };

  /** Hops says whose turn it is when it's yours. */
  const prompt = (mm: { phase: Match["phase"]; turn: number | null; trick: Play[] }) => {
    if (mm.turn !== me) return;
    if (mm.phase === "bid") say("idle", t.yourBid);
    else if (mm.phase === "trump") say("happy", t.yourTrump);
    else if (mm.phase === "play") say("idle", mm.trick.length ? t.yourPlay : t.yourLead);
  };

  // ---- offline: the pond friends take their turns ---------------------------------------------------
  useEffect(() => {
    if (online || !m || setup || end || !visible) return;
    if (m.phase !== "bid" && m.phase !== "trump" && m.phase !== "play") return;
    if (m.turn === 0) return;
    const lastEv = m.log[m.log.length - 1];
    const trickJustDone = !!lastEv && lastEv.t === "play" && m.trick.length === 0;
    const delay = m.phase === "bid" ? 700 : m.phase === "trump" ? 900 : trickJustDone ? 1150 : 620;
    const id = window.setTimeout(() => {
      const cur = mRef.current;
      if (!cur || cur !== m) return;
      const lv = levels(modeRef.current, cur.rules.variant)[cur.turn];
      const next = botStep(cur, lv, decisionRand(seedRef.current, cur, cur.turn));
      if (next) apply(next);
    }, delay);
    if (!(trickJustDone && m.phase === "play")) say("think", m.phase === "bid" ? t.bidding(t.names[m.turn]) : m.phase === "trump" ? t.choosing(t.names[m.turn]) : t.thinking(t.names[m.turn]));
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [m, online, setup, end, visible]);

  /** Apply the next state (offline): comments, sounds, the trick sweep, the end of a hand. */
  function apply(next: Match) {
    const i = next.log.length - 1;
    const prevPhase = mRef.current?.phase;
    setM(next);
    setSel(null);
    announce(next.log, i);
    const ev = next.log[i];
    if (ev?.t === "play" && next.trick.length === 0) {
      setSweep("show");
      later(950, () => setSweep("sweeping"));
      later(1300, () => setSweep("gone"));
    } else if (ev?.t === "play") setSweep("gone");
    if (prevPhase === "bid" && next.phase === "trump" && next.bidder !== null) {
      if (next.bidder !== 0) later(450, () => mRef.current === next && say("happy", t.wonBid(t.names[next.bidder!], next.high)));
      else later(300, () => mRef.current === next && prompt(next));
    } else if (prevPhase === "trump" && next.phase === "play") later(700, () => mRef.current === next && prompt(next));
    else if (next.phase === "play" && next.turn === 0 && next.trick.length !== 0) prompt(next);
    else if (next.phase === "play" && next.turn === 0) later(900, () => mRef.current === next && prompt(next));
    else if (next.phase === "bid" && next.turn === 0) later(500, () => mRef.current === next && prompt(next));
    if (next.phase === "between" || next.phase === "over") later(1200, () => handOver(next));
  }

  /** Who did what with the contract this hand, in a line. */
  const verdict = (res: HandResult) => {
    if (res.bidder === me) return res.made ? t.youMade(res.bid) : t.youDown(res.bid);
    const who = nameRef.current(res.bidder);
    return res.made ? t.made(who, res.bid) : t.down(who, res.bid);
  };

  function handOver(mm: Match) {
    if (mRef.current !== mm) return;
    const res = mm.last!;
    if (modeRef.current === "daily") return finishDaily(mm);
    if (mm.phase === "over") return finishMatch(mm);
    const partners = mm.rules.variant === "partners";
    const mine = res.pts[0];
    const best = Math.max(...res.pts);
    if (mm.handNo >= mm.rules.hands) return say("nervous", t.extraHand);
    if (res.bidder === 0 || (partners && team(res.bidder) === 0)) say(res.made ? "happy" : "lost", verdict(res));
    else say(mine >= best ? "happy" : "think", `${verdict(res)} ${mine >= best ? t.handWon : t.handLost}`);
  }

  function finishMatch(mm: Match) {
    const partners = mm.rules.variant === "partners";
    const won = mm.winner === 0;
    // the best of the others, to show next to your score
    const rival = mm.winner !== null && mm.winner !== 0 ? mm.winner : [1, 2, 3].reduce((a, b) => (mm.score[b] > mm.score[a] ? b : a));
    const md = modeRef.current as "easy" | "medium" | "hard";
    const r = finishVs("batak", md, won ? "won" : "lost", profile, coached.current);
    setProfile(r.profile);
    setTally(r.tally);
    say(won ? "win" : "lost", won ? pick(t.quips.win) : pick(t.quips.oops));
    const show = () =>
      setEnd({
        result: won ? "won" : "lost",
        title: won ? v.youWin : partners ? v.loseBody.split(".")[0] + "." : t.wins(t.names[rival]),
        body: won ? v.winBody : v.loseBody,
        cells: partners
          ? [
              { label: t.us, value: String(mm.score[0]) },
              { label: t.them, value: String(mm.score[1]) },
              { label: v.wins, value: String(r.tally.w) },
            ]
          : [
              { label: t.score, value: String(mm.score[0]) },
              { label: t.names[rival], value: String(mm.score[rival]) },
              { label: v.wins, value: String(r.tally.w) },
            ],
        xp: r.xp,
        hats: r.hats,
        leveled: r.leveled,
        primary: { label: c.playAgain, onClick: () => begin(md, mm.rules) },
        secondary: { label: t.newGame, onClick: () => chooseMode(md) },
      });
    if (!won) {
      sfx.boom();
      setTimeout(show, 900);
      return;
    }
    celebrate({
      classic: classicLive.current,
      cascade: cascade.current,
      table: winTable,
      cheer: () => {
        sfx.win();
        haptic([20, 40, 20, 40, 60]);
      },
      lake: () => particles.current?.fireworks(),
      show,
    });
  }

  function finishDaily(mm: Match) {
    const pts = mm.last!.pts[0];
    const p0 = parRef.current ?? 0;
    const won = pts >= p0;
    const pr = profile ?? loadProfile();
    const r = recordGame(pr, { won, score: Math.max(0, pts), difficulty: "batak-daily", daily: todayKey(), practice: coached.current });
    setProfile({ ...pr });
    setDailyDone(true);
    store(SAVE, null);
    const verdictText = pts > p0 ? t.beatPar : pts === p0 ? t.matchedPar : t.underPar;
    say(won ? "win" : "think", verdictText);
    const show = () =>
      setEnd({
        result: won ? "won" : "lost",
        title: verdictText,
        body: `${verdict(mm.last!)} ${t.dailyIntro(p0)}`,
        stars: pts > p0 ? 3 : pts === p0 ? 2 : 1,
        cells: [
          { label: t.yourScore, value: String(pts) },
          { label: t.par, value: String(p0) },
          { label: t.took, value: `${mm.last!.tricks[0]}/13` },
        ],
        xp: r.xpGained,
        hats: r.newHats,
        leveled: r.leveledUp,
        share: `${t.yourScore} ${pts} · ${t.par} ${p0} ${pts > p0 ? "🏆" : pts === p0 ? "🤝" : "😅"}`,
        primary: { label: c.playAgain, onClick: () => chooseMode("medium") },
      });
    if (!won) return setTimeout(show, 700);
    celebrate({
      classic: classicLive.current,
      cascade: cascade.current,
      table: winTable,
      cheer: () => {
        sfx.win();
        haptic([20, 40, 20, 40, 60]);
      },
      lake: () => particles.current?.fireworks(),
      show,
    });
  }

  /** Where the classic win launches its cards from: one pile per suit, at the four trick spots. */
  const winTable = () => {
    const board = center.current;
    const w = board?.clientWidth ?? 200;
    const h = board?.clientHeight ?? 160;
    const piles: BoardPile[] = [0, 1, 2, 3].map((k) => ({
      key: `found${k}`,
      x: w * [0.5, 0.75, 0.5, 0.25][k] - geo.tw / 2,
      y: h * [0.72, 0.5, 0.28, 0.5][k] - geo.th / 2,
      cards: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((r) => ({ id: k * 13 + r, up: true })),
      slot: "foundation" as const,
    }));
    return { board, piles, cw: geo.tw, ch: geo.th };
  };

  // ---- the player's moves -------------------------------------------------------------------------
  const acting = (ph: Match["phase"] | null | undefined) => ph === "bid" || ph === "trump" || ph === "play";
  const myTurnOffline = !online && !!m && m.turn === 0 && acting(m.phase) && !setup && !end;
  const onlineLive = online && !!og && round.live;

  // ---- online: reveal the table's events one at a time --------------------------------------------
  const [shown, setShown] = useState(0);
  const shownKey = useRef("");
  const revealing = online && !!og && shown < og.log.length;

  const placeBid = (b: number) => {
    unlock();
    if (online) {
      if (!og || og.phase !== "bid" || og.turn !== me || revealing) return;
      table.send({ t: "move", m: { bid: b } });
      return;
    }
    const cur = mRef.current;
    if (!cur || !myTurnOffline || cur.phase !== "bid") return;
    const next = doBid(cur, 0, b);
    if (!next) return;
    sfx.tap();
    apply(next);
  };

  const pickTrump = (suit: number) => {
    unlock();
    if (online) {
      if (!og || og.phase !== "trump" || og.turn !== me || revealing) return;
      table.send({ t: "move", m: { trump: suit } });
      return;
    }
    const cur = mRef.current;
    if (!cur || !myTurnOffline || cur.phase !== "trump") return;
    const next = chooseTrump(cur, 0, suit);
    if (!next) return;
    apply(next);
  };

  const myLegal = useMemo(() => {
    if (online) {
      if (!og || og.phase !== "play" || og.turn !== me) return [] as Card[];
      const d = replay(og.log, og.log.length);
      return legalFor(og.hand, { trick: d.trick, broken: d.broken, trump: d.trump });
    }
    if (!m || m.phase !== "play" || m.turn !== 0) return [] as Card[];
    return legalFor(m.hands[0], m);
  }, [m, og, online, me]);

  const playCard = (card: Card) => {
    unlock();
    if (online) {
      if (!onlineLive || revealing || !og || og.turn !== me || og.phase !== "play") return;
      if (!myLegal.includes(card)) return refuse(card, og.log, og.hand);
      setSel(null);
      table.send({ t: "move", m: { card } });
      return;
    }
    const cur = mRef.current;
    if (!cur || !myTurnOffline || cur.phase !== "play") return;
    if (!myLegal.includes(card)) return refuse(card, cur.log, cur.hands[0]);
    const next = doPlay(cur, 0, card);
    if (!next) return;
    apply(next);
  };

  /** Not allowed: shake the card and say which rule it breaks. */
  const refuse = (card: Card, log: Ev[], hand: Card[]) => {
    sfx.unflag();
    haptic([10, 30, 10]);
    setShake(card);
    setTimeout(() => setShake(null), 380);
    const d = replay(log, log.length);
    const tr = d.trump ?? 0;
    if (!d.trick.length) return say("nervous", t.notBroken(t.suits[tr]));
    const led = suitOf(d.trick[0].c);
    const topOf = (su: number) => d.trick.filter((p) => suitOf(p.c) === su).reduce<Card | null>((a, p) => (a === null || pow(p.c) > pow(a) ? p.c : a), null);
    if (hand.some((x) => suitOf(x) === led)) {
      if (suitOf(card) !== led) return say("nervous", t.mustFollow(t.suits[led]));
      return say("nervous", t.mustRaise(cardText(topOf(led) ?? d.trick[0].c)));
    }
    if (suitOf(card) !== tr) return say("nervous", t.mustTrump(t.suits[led]));
    const topT = topOf(tr);
    say("nervous", topT === null ? t.mustTrump(t.suits[led]) : t.mustOver(cardText(topT)));
  };

  useEffect(() => {
    if (!online || !og || !view) {
      shownKey.current = "";
      return;
    }
    const key = `${view.round}:${og.handNo}`;
    if (shownKey.current !== key) {
      const first = shownKey.current === "";
      shownKey.current = key;
      // joining a hand already under way: show it as it is
      const start = first && og.log.length > 6 ? og.log.length : 0;
      setShown(start);
      setSweep("gone");
      setSel(null);
      if (start === 0 && og.handNo > 1) cardSfx.gather();
      if (start === og.log.length) prompt({ phase: og.phase, turn: og.turn, trick: replay(og.log, og.log.length).trick });
      return;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, og?.n, view?.round]);
  useEffect(() => {
    if (!online || !og || shown >= og.log.length) return;
    const e = og.log[shown];
    const prev = replay(og.log, shown);
    const delay = shown === 0 ? 350 : prev.justDone ? 1150 : e.t === "bid" ? 560 : e.t === "trump" ? 700 : 560;
    const id = window.setTimeout(() => {
      const n = shown + 1;
      setShown(n);
      announce(og.log, shown);
      const after = replay(og.log, n);
      if (after.justDone) {
        setSweep("show");
        later(950, () => setSweep("sweeping"));
        later(1300, () => setSweep("gone"));
      } else if (e.t === "play") setSweep("gone");
      if (n === og.log.length) later(after.justDone ? 1000 : 60, () => prompt({ phase: og.phase, turn: og.turn, trick: after.trick }));
    }, delay);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, shown, og?.n]);

  // a player left mid-game and a pond friend took their seat
  const bots = view ? view.seats.map((p) => !!p?.bot) : [];
  const botsSeen = useRef("");
  useEffect(() => {
    if (!online || !view) return;
    const key = `${view.round}:${bots.join()}`;
    const before = botsSeen.current;
    botsSeen.current = key;
    if (view.status !== "playing" || !before.startsWith(`${view.round}:`)) return;
    const was = before.slice(before.indexOf(":") + 1).split(",");
    const i = bots.findIndex((b, k) => b && was[k] === "false");
    if (i >= 0) say("happy", t.hopTakes(view.seats[i]?.name ?? ""));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, view?.round, bots.join()]);

  // ---- what to draw --------------------------------------------------------------------------------
  const log = online ? (og?.log ?? []) : (m?.log ?? []);
  const upto = online ? shown : log.length;
  const d = replay(log, upto);
  // while the table's events are being revealed: the phase as of the last one shown
  const auctionDone = d.high === 13 || (d.high > 0 && d.bids.filter((b) => b !== PASS).length === 1);
  const phase: Match["phase"] | null = online ? (og ? (revealing ? (d.trump !== null ? "play" : auctionDone ? "trump" : "bid") : og.phase) : null) : (m?.phase ?? null);
  const turn = online ? (og && !revealing ? og.turn : null) : m && acting(m.phase) ? m.turn : null;
  const trump = d.trump;
  const hand: Card[] = useMemo(() => {
    if (!online) return sortHand(m?.hands[0] ?? [], m?.phase === "play" ? m.trump : null);
    if (!og) return [];
    const later_ = og.log.slice(shown).filter((e): e is Extract<Ev, { t: "play" }> => e.t === "play" && e.s === me).map((e) => e.c);
    return sortHand([...og.hand, ...later_], trump);
  }, [online, m, og, shown, me, trump]);
  const counts = online ? [0, 1, 2, 3].map((k) => (og ? 13 - d.played[k] : 0)) : (m?.hands.map((h) => h.length) ?? [13, 13, 13, 13]);
  // totals: while a hand is being revealed, the score before it
  const score = online ? (og ? (revealing && og.last && (og.phase === "between" || og.phase === "over") ? og.score.map((x, i) => x - (og.last?.pts[i] ?? 0)) : og.score) : [0, 0, 0, 0]) : (m?.score ?? [0, 0, 0, 0]);
  const handsTotal = online ? (og?.of ?? ONLINE_RULES.hands) : (m?.rules.hands ?? rules.hands);
  const variant = online ? "solo" : (m?.rules.variant ?? rules.variant);
  const minB = minBid({ variant });
  const tableTrick = d.trick.length ? d.trick : d.justDone && d.last && sweep !== "gone" ? d.last.trick : [];
  const trickWinner = !d.trick.length && d.justDone && d.last ? d.last.w : null;
  const canAct = online ? onlineLive && !revealing && turn === me : myTurnOffline;
  const bidding = canAct && phase === "bid";
  const naming = canAct && phase === "trump";
  const forcedNow = bidding && !canPass({ bids: d.bids, high: d.high, dealer: online ? (og?.dealer ?? 0) : (m?.dealer ?? 0) }, me);

  // Teach me: the suggested bid, trump or card, and why
  const lesson = useMemo(() => {
    if (teachFor !== m || online || !m || !myTurnOffline || setup) return null;
    if (m.phase === "bid") {
      const sb = suggestBid(m, 0);
      const w = sb.why;
      const text =
        w.kind === "pass"
          ? t.teach.pass
          : w.kind === "partner"
            ? t.teach.partner
            : w.kind === "forced"
              ? t.teach.forced(w.n, t.suits[w.trump])
              : w.winners.length
                ? t.teach.bid(w.n, t.suits[w.trump], w.winners.map(cardText).join(" "))
                : t.teach.bidNone(w.n, t.suits[w.trump]);
      return { bid: sb.b, suit: null as number | null, card: null as Card | null, text };
    }
    if (m.phase === "trump") {
      const bt = botTrump(m, 0, "hard");
      const len = m.hands[0].filter((x) => suitOf(x) === bt.suit).length;
      return { bid: null as number | null, suit: bt.suit, card: null as Card | null, text: t.teach.trump(t.suits[bt.suit], len) };
    }
    const r = mulberry32(seedRef.current ^ (m.log.length * 7919));
    const hp = hardPlay(m, 0, r);
    const why = explain(m, 0, hp.c);
    const led = m.trick.length ? suitOf(m.trick[0].c) : suitOf(hp.c);
    // the card to beat: the highest of the suit led (must raise), the highest trump (over-trump), or the winner
    const topOf = (su: number | null) => m.trick.filter((p) => suitOf(p.c) === su).reduce<Card | null>((a, p) => (a === null || pow(p.c) > pow(a) ? p.c : a), null);
    const top = (why === "mustRaise" ? topOf(led) : why === "overTrump" ? topOf(m.trump) : null) ?? (m.trick.length ? m.trick[winningIndex(m.trick, m.trump)].c : hp.c);
    const text = t.teach.play[why](cardText(hp.c), t.suits[why === "discard" || why === "trump" ? led : suitOf(hp.c)], cardText(top));
    return { bid: null as number | null, suit: null as number | null, card: hp.c, text };
  }, [teachFor, online, m, myTurnOffline, setup, t]);
  useEffect(() => {
    if (lesson) say("think", lesson.text);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson?.text]);

  // keyboard: ← → pick a card, Enter or Space plays it
  const kb = useRef({ legal: myLegal, sel, play: playCard, hand });
  kb.current = { legal: myLegal, sel, play: playCard, hand };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA")) return;
      const k = kb.current;
      if (!k.legal.length) return;
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        const order = k.hand.filter((x) => k.legal.includes(x));
        const i = k.sel === null ? -1 : order.indexOf(k.sel);
        const n = e.key === "ArrowRight" ? (i + 1) % order.length : (i - 1 + order.length) % order.length;
        setSel(order[i < 0 ? 0 : n]);
        sfx.tap();
      } else if ((e.key === "Enter" || e.key === " ") && k.sel !== null && !(el && el.tagName === "BUTTON")) {
        e.preventDefault();
        k.play(k.sel);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // ---- geometry ------------------------------------------------------------------------------------
  const W = Math.max(280, size.w || 340);
  const geo = useMemo(() => {
    const phone = W < 520;
    const cw = Math.round(Math.max(50, Math.min(84, W / 5.5)));
    const tw = Math.round(Math.max(46, Math.min(70, W / 7)));
    return { phone, cw, ch: Math.round(cw * 1.4), tw, th: Math.round(tw * 1.4) };
  }, [W]);
  const n = hand.length;
  const step = n > 1 ? Math.min(geo.cw * 0.62, (W - 8 - geo.cw) / (n - 1)) : 0;
  const x0 = (W - (geo.cw + step * Math.max(0, n - 1))) / 2;

  // touch: slide along the hand to pick a card, tap the picked card again to play it; a mouse click plays
  const drag = useRef<{ id: number; moved: boolean; start: Card | null; x: number } | null>(null);
  const cardAt = (clientX: number, el: HTMLElement) => {
    const x = clientX - el.getBoundingClientRect().left - x0;
    if (!n) return null;
    const i = x >= step * (n - 1) ? n - 1 : Math.max(0, Math.floor(x / Math.max(1, step)));
    if (x < 0 || x > step * (n - 1) + geo.cw) return null;
    return hand[i];
  };
  const onHandDown = (e: RPointerEvent<HTMLDivElement>) => {
    const card = cardAt(e.clientX, e.currentTarget);
    if (card === null) return;
    if (e.pointerType === "mouse") {
      if (phase === "play" && canAct) playCard(card);
      return;
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { id: e.pointerId, moved: false, start: sel, x: e.clientX };
    if (card !== sel) {
      setSel(card);
      sfx.tap();
    }
  };
  const onHandMove = (e: RPointerEvent<HTMLDivElement>) => {
    const dr = drag.current;
    if (!dr || dr.id !== e.pointerId) return;
    if (Math.abs(e.clientX - dr.x) > 6) dr.moved = true;
    const card = cardAt(e.clientX, e.currentTarget);
    if (card !== null && card !== sel) {
      setSel(card);
      sfx.tap();
    }
  };
  const onHandUp = (e: RPointerEvent<HTMLDivElement>) => {
    const dr = drag.current;
    drag.current = null;
    if (!dr || dr.id !== e.pointerId) return;
    const card = cardAt(e.clientX, e.currentTarget);
    if (!dr.moved && card !== null && card === dr.start && phase === "play" && canAct) playCard(card);
    else if (card !== null && phase === "play" && canAct && myLegal.includes(card)) say("idle", t.tapAgain);
  };

  // ---- modes, stats ------------------------------------------------------------------------------
  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "daily", label: c.daily, daily: true, done: dailyDone },
    ...onlineMode(table, embedded, "online", o.online),
  ];

  const chip = (seat: number) => {
    if (phase === "bid" || (phase === "trump" && d.bidder !== seat)) {
      const b = d.bids[seat];
      if (b === null) return phase === "bid" && turn === seat ? "…" : "";
      return b === PASS ? t.pass : String(b);
    }
    if (phase === "trump") return `${t.bidLabel} ${d.high}`;
    // the contract's progress (partners: the side's tricks together)
    if (d.bidder === seat) return `${d.tricks[seat] + (partnersGame ? d.tricks[(seat + 2) % 4] : 0)}/${d.high}`;
    return t.tricksChip(d.tricks[seat]);
  };
  const avatar = (seat: number) => {
    if (!online) return <TokenArt char={CHAR[seat]} />;
    const p = view?.seats[seat];
    if (seat >= (og?.size ?? 4) || p?.bot) return <TokenArt char={CHAR[seat] || 1} />;
    return <TokenArt char={seat === me ? 0 : CHAR[rel(seat)] === 1 ? 0 : CHAR[rel(seat)]} />;
  };
  const scoreOf = (seat: number) => score[seat] ?? 0;

  const seatBox = (seat: number) => {
    const r = rel(seat);
    const active = turn === seat;
    const sc = scoreOf(seat);
    return (
      <div
        key={seat}
        ref={(el) => {
          seatEls.current[r] = el;
        }}
        className={`${s.seat} ${s[`seat${r}`]} ${active ? s.active : ""} ${partnersGame ? (team(seat) === team(me) ? s.ours : s.theirs) : ""}`}
      >
        <span className={s.avatar}>
          {avatar(seat)}
          <span className={`${s.pts} ${sc < 0 ? s.neg : ""}`} aria-label={`${t.score} ${sc}`}>
            {sc}
          </span>
        </span>
        <span className={s.seatText}>
          <b>{nameOf(seat)}</b>
          <small className={`${s.chip} ${d.bidder === seat && phase !== "bid" ? s.bidderMark : ""}`}>{chip(seat) || " "}</small>
        </span>
        {r !== 0 && (
          <span className={s.backs} aria-label={`${counts[seat]}`}>
            {Array.from({ length: Math.min(5, Math.ceil(counts[seat] / 3)) }, (_, k) => (
              <i key={k} style={sponsorBack ? { backgroundImage: `url(${sponsorBack})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined} />
            ))}
          </span>
        )}
      </div>
    );
  };

  const summary = (online ? (og && !revealing && (og.phase === "between" || og.phase === "over") ? og.last : null) : m && (m.phase === "between" || (m.phase === "over" && mode === "daily" && !end)) && sweep === "gone" ? m.last : null) as HandResult | null;
  const history = online ? (og?.history ?? []) : (m?.history ?? []);
  const [summaryOpen, setSummaryOpen] = useState(false);
  useEffect(() => {
    if (!summary) {
      setSummaryOpen(false);
      return;
    }
    const id = window.setTimeout(() => setSummaryOpen(true), 500);
    return () => clearTimeout(id);
  }, [summary]);
  const nextHandOffline = () => {
    const cur = mRef.current;
    if (!cur || cur.phase !== "between") return;
    unlock();
    const nm = nextHand(cur, mulberry32(seedRef.current + cur.handNo * 101));
    setSweep("gone");
    setM(nm);
    cardSfx.gather();
    later(400, () => prompt(nm));
  };
  const myReady = online && og ? !!og.ready[me] : false;

  const handNo = online ? (og?.handNo ?? 1) : (m?.handNo ?? 1);
  const showTable = online ? !!og && table.phase === "live" : !!m;
  /** Score sheet columns: the four players (you first, then round to the right), or the two sides. */
  const cols = partnersGame ? [team(me), 1 - team(me)] : [0, 1, 2, 3].map((k) => (me + k) % 4);
  const colName = (k: number) => (partnersGame ? (k === team(me) ? t.us : t.them) : nameOf(k));
  const colPts = (res: HandResult, k: number) => res.pts[k];
  const colTotal = (k: number) => score[k] ?? 0;
  const topTotal = Math.max(...cols.map(colTotal));
  const myTotal = partnersGame ? score[team(me)] : score[me];

  const contractBadge =
    phase && phase !== "between" && phase !== "over" ? (
      <div className={s.contract} aria-live="polite">
        {trump !== null ? (
          <span className={`${s.trumpBig} ${isRedSuit(trump) ? s.suitRed : s.suitBlack}`} aria-label={`${t.trumpLabel}: ${t.suits[trump]}`}>
            <SuitIcon suit={trump} />
          </span>
        ) : (
          <span className={`${s.trumpBig} ${s.bidBig}`}>{d.high > 0 ? d.high : "–"}</span>
        )}
        <small>{trump !== null ? t.trumpLabel : t.bidLabel}</small>
        <span className={s.contractWho}>
          {trump !== null && <b>{d.high}</b>} {d.bidder !== null ? nameOf(d.bidder) : ""}
        </span>
      </div>
    ) : null;

  return (
    <GameShell
      locale={locale}
      scene="solitaire"
      modes={modes}
      mode={mode}
      onMode={(id) => {
        if (online && id !== "online") table.leave();
        chooseMode(id as Mode);
      }}
      stats={
        <>
          {partnersGame ? (
            <Stat label={`${t.us} / ${t.them}`}>
              <span className={s.score}>
                <span className={s.us}>
                  <small>{t.us}</small>
                  <b>{score[team(me)]}</b>
                </span>
                <span className={s.them}>
                  <small>{t.them}</small>
                  <b>{score[1 - team(me)]}</b>
                </span>
              </span>
            </Stat>
          ) : (
            <Stat label={t.score}>
              <span className={s.score}>
                <span className={s.us}>
                  <small>{t.score}</small>
                  <b>{myTotal}</b>
                </span>
              </span>
            </Stat>
          )}
          <Stat label={t.handsLabel}>
            <span className={s.bagStat}>
              <small>{t.handsLabel}</small>
              <b>{mode === "daily" ? "1/1" : `${handNo}/${handsTotal}`}</b>
            </span>
          </Stat>
          {mode !== "daily" && mode !== "online" && (
            <Stat label={`${v.wins} / ${v.losses}`}>
              <span className="sr-only">{`${tally.w}–${tally.l}`}</span>
            </Stat>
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
      lesson={online ? null : (lesson?.text ?? null)}
      teach={
        online
          ? null
          : {
              onClick: () => {
                if (!m || !myTurnOffline || setup) return;
                unlock();
                // a taught game is practice: it doesn't count as a win
                coached.current = true;
                setTeachFor(m);
              },
              disabled: !m || !myTurnOffline || !!setup,
            }
      }
      classic={{ on: classic, onToggle: toggleClassic, bg: "#0b7a3b" }}
      below={
        online ? (
          <OnlineBar table={table} locale={locale} />
        ) : (
          <div className={s.controls}>
            <span className={s.meta}>
              {mode === "daily" ? (
                <>
                  {c.dailyTitle(dailyNumber())} · {t.par} <b>{par ?? "…"}</b>
                </>
              ) : (
                <>
                  {variant === "partners" ? t.partners : t.solo} · {handNo > handsTotal ? t.hand(handNo) : t.handOf(handNo, handsTotal)}
                </>
              )}
            </span>
            {mode !== "daily" && (
              <button type="button" className={s.ctl} onClick={() => chooseMode(mode)}>
                {t.newGame}
              </button>
            )}
          </div>
        )
      }
      overlay={
        online ? (
          end ? null : (
            <OnlineOverlay table={table} locale={locale} game="batak" />
          )
        ) : setup ? (
          <div className={s.layer}>
            <div className={`${s.panel} ${s.setup}`} role="dialog" aria-label={t.setupTitle}>
              <h2>{t.setupTitle}</h2>
              <p>{t.setupBody}</p>
              <div className={s.variants} role="group" aria-label={t.setupTitle}>
                {(["solo", "partners"] as const).map((x) => (
                  <button
                    key={x}
                    type="button"
                    aria-pressed={rules.variant === x}
                    className={s.varBtn}
                    onClick={() => {
                      const r = { ...rules, variant: x };
                      setRules(r);
                      store(RULES, r);
                      sfx.tap();
                    }}
                  >
                    <b>{x === "solo" ? t.solo : t.partners}</b>
                    <small>{x === "solo" ? t.soloBody : t.partnersBody}</small>
                  </button>
                ))}
              </div>
              <p className={s.optLabel}>{t.handsLabel}</p>
              <div className={s.lengths} role="group" aria-label={t.handsLabel}>
                {HAND_CHOICES.map((x) => (
                  <button
                    key={x}
                    type="button"
                    aria-pressed={rules.hands === x}
                    className={s.lenBtn}
                    onClick={() => {
                      const r = { ...rules, hands: x };
                      setRules(r);
                      store(RULES, r);
                      sfx.tap();
                    }}
                  >
                    {t.hands(x)}
                  </button>
                ))}
              </div>
              <span className={s.team} aria-hidden="true">
                {(rules.variant === "partners" ? [0, 2, 1, 3] : [0, 1, 2, 3]).map((k) => (
                  <span key={k} className={s.teamFace}>
                    <TokenArt char={CHAR[k]} />
                  </span>
                ))}
              </span>
              <button type="button" className={s.go} onClick={() => begin(modeRef.current)} autoFocus>
                {t.deal}
              </button>
            </div>
          </div>
        ) : null
      }
    >
      {classic && <ClassicFelt />}
      <div ref={wrap} className={`${s.wrap} ${classic ? s.classic : ""} ${geo.phone ? s.phone : ""}`} style={{ "--cw": `${geo.cw}px`, "--ch": `${geo.ch}px`, "--tw": `${geo.tw}px`, "--th": `${geo.th}px` } as CSSProperties}>
        {showTable ? (
          <>
            <div className={s.tableGrid}>
              {contractBadge}
              {[2, 3, 1].map((r) => seatBox((me + r) % 4))}
              <div ref={center} className={s.center}>
                <SponsorBoardMark locale={locale} size={0.55} opacity={0.2} />
                {tableTrick.map((p, k) => {
                  const r = rel(p.s);
                  const won = trickWinner !== null;
                  return (
                    <CardView
                      key={`${p.c}`}
                      c={p.c}
                      classic={classic}
                      className={`${s.tcard} ${s[`from${r}`]} ${won && p.s === trickWinner ? s.winner : ""} ${won && sweep === "sweeping" ? s[`to${rel(trickWinner!)}`] : ""}`}
                      style={{ zIndex: k + 1 }}
                    />
                  );
                })}
                {(phase === "bid" || phase === "trump") && !bidding && !naming && !tableTrick.length && (
                  <span className={s.centerNote}>{phase === "trump" && d.bidder !== null ? t.choosing(nameOf(d.bidder)) : turn !== null ? t.bidding(nameOf(turn)) : t.bidLabel}</span>
                )}
                {bidding && (
                  <div className={`${s.panel} ${s.bidPanel}`} role="group" aria-label={t.bidTitle}>
                    <p className={s.bidTitle}>
                      <b>{t.bidTitle}</b> {forcedNow ? t.forced(minB) : d.high > 0 && d.bidder !== null ? t.bidOver(d.high, nameOf(d.bidder)) : t.bidOpen(minB)}
                    </p>
                    <div className={s.bidGrid5}>
                      {Array.from({ length: 14 - minB }, (_, k) => minB + k).map((b) => (
                        <button
                          key={b}
                          type="button"
                          className={`${s.bidBtn} ${lesson?.bid === b ? s.hinted : ""}`}
                          disabled={!bidOptions({ rules: { variant, hands: handsTotal }, high: d.high }).includes(b)}
                          onClick={() => placeBid(b)}
                          aria-label={String(b)}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                    <button type="button" className={`${s.passBtn} ${lesson?.bid === PASS ? s.hinted : ""}`} disabled={forcedNow} onClick={() => placeBid(PASS)}>
                      {t.pass}
                    </button>
                  </div>
                )}
                {naming && (
                  <div className={`${s.panel} ${s.bidPanel}`} role="group" aria-label={t.trumpTitle}>
                    <p className={s.bidTitle}>
                      <b>{t.trumpTitle}</b> {t.trumpBody(d.high)}
                    </p>
                    <div className={s.trumpRow}>
                      {[0, 1, 3, 2].map((su) => (
                        <button key={su} type="button" className={`${s.trumpBtn} ${isRedSuit(su) ? s.suitRed : s.suitBlack} ${lesson?.suit === su ? s.hinted : ""}`} onClick={() => pickTrump(su)} aria-label={t.suits[su]}>
                          <SuitIcon suit={su} />
                          <span>{t.suits[su]}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div className={s.meRow}>
              {seatBox(me)}
              {phase === "play" && turn === me && canAct && <span className={s.yourTurn}>{tableTrick.length && trickWinner === null ? t.turnTag : t.leadTag}</span>}
            </div>
            <div
              className={s.hand}
              style={{ height: geo.ch + 18 }}
              onPointerDown={onHandDown}
              onPointerMove={onHandMove}
              onPointerUp={onHandUp}
              onPointerCancel={() => (drag.current = null)}
              role="group"
              aria-label={nameOf(me)}
            >
              {hand.map((card, i) => {
                const ok = phase === "play" && canAct ? myLegal.includes(card) : true;
                const up = sel === card && phase === "play" && canAct;
                return (
                  <button
                    key={card}
                    type="button"
                    tabIndex={phase === "play" && canAct && ok ? 0 : -1}
                    className={`${s.hcard} ${card % 52 >= 13 && card % 52 < 39 ? s.red : s.black} ${ok ? "" : s.dim} ${up ? s.raised : ""} ${lesson?.card === card ? s.hinted : ""} ${shake === card ? s.shake : ""}`}
                    style={{ transform: `translate3d(${x0 + i * step}px, ${up ? 0 : 14}px, 0)`, zIndex: i + 1 }}
                    aria-label={cardText(card)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        e.stopPropagation();
                        playCard(card);
                      }
                    }}
                    onFocus={() => setSel(card)}
                  >
                    <CardFace c={card} classic={classic} compact={geo.cw < 46} />
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <div className={s.placeholder} />
        )}
        {summary && summaryOpen && !end && (
          <div className={s.layer}>
            <div className={`${s.panel} ${s.summary}`} role="dialog" aria-label={t.hand(handNo)}>
              <h2>{handNo > handsTotal || mode === "daily" ? t.hand(handNo) : t.handOf(handNo, handsTotal)}</h2>
              <p className={`${s.verdict} ${summary.made ? s.verdictUp : s.verdictDown}`}>
                {verdict(summary)}{" "}
                <span className={isRedSuit(summary.trump) ? s.suitRed : ""} aria-label={`${t.trumpLabel}: ${t.suits[summary.trump]}`}>
                  {["♠", "♥", "♦", "♣"][summary.trump]}︎
                </span>
              </p>
              <div className={s.sheetWrap}>
                <table className={s.sheet}>
                  <thead>
                    <tr>
                      <th />
                      {cols.map((k) => (
                        <th key={k}>{colName(k)}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {history.map((res, h) => (
                      <tr key={h}>
                        <th>{h + 1}</th>
                        {cols.map((k) => {
                          const isBid = partnersGame ? team(res.bidder) === k : res.bidder === k;
                          const p = colPts(res, k);
                          return (
                            <td key={k} className={`${isBid ? s.bidCell : ""} ${p < 0 ? s.neg : ""}`}>
                              {p > 0 ? `+${p}` : p}
                              {isBid && (
                                <small>
                                  {t.bid} {res.bid}
                                  {["♠", "♥", "♦", "♣"][res.trump]}︎
                                </small>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr>
                      <th>{t.total}</th>
                      {cols.map((k) => (
                        <td key={k} className={`${colTotal(k) === topTotal ? s.lead : ""} ${colTotal(k) < 0 ? s.neg : ""}`}>
                          {colTotal(k)}
                        </td>
                      ))}
                    </tr>
                  </tfoot>
                </table>
              </div>
              {mode === "daily" ? null : online ? (
                og?.phase === "between" &&
                (myReady ? (
                  <p className={s.wait}>{t.waitingFor(og.ready.filter((x) => !x).length)}</p>
                ) : (
                  <button type="button" className={s.go} onClick={() => table.send({ t: "move", m: { next: true } })} autoFocus>
                    {t.nextHand}
                  </button>
                ))
              ) : (
                m?.phase === "between" && (
                  <button type="button" className={s.go} onClick={nextHandOffline} autoFocus>
                    {t.nextHand}
                  </button>
                )
              )}
            </div>
          </div>
        )}
      </div>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
      <Cascade ref={cascade} />
    </GameShell>
  );
}
