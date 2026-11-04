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
  botBid,
  botPlay,
  canBlind,
  decisionRand,
  explain,
  hardPlay,
  legal,
  newMatch,
  nextHand,
  partnerOf,
  play as doPlay,
  pow,
  sortHand,
  SPADE,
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
import { CardFace, CardView, cardText } from "./SpadesCard";
import { spadesStrings } from "./strings";
import s from "./spades.module.css";

type Mode = "easy" | "medium" | "hard" | "daily" | "online";
type Save = { mode: Mode; m: Match; seed: number; coached: boolean; day?: string; par?: number };

/** What the table server sends for a Spades game (tables/src/plugins/spades.ts). */
type OnlineGame = {
  size: number;
  hand: Card[];
  counts: number[];
  log: Ev[];
  bids: (number | null)[];
  blind: boolean[];
  tricks: number[];
  turn: number | null;
  phase: Match["phase"];
  dealer: number;
  handNo: number;
  broken: boolean;
  score: [number, number];
  bags: [number, number];
  target: number;
  last: HandResult | null;
  ready: boolean[];
  winner: 0 | 1 | null;
  n: number;
};

const SAVE = "gl-spades-save";
const RULES = "gl-spades-rules";
/** Seat → the pond friend sitting there: 0 you (star), 1 Pip, 2 Hops, 3 Shelly (Ludo's token faces). */
const CHAR = [0, 2, 1, 3];
const DAILY_RULES: Rules = { target: 500, blindNil: false };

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

/** Card sounds: a soft papery flick, and a little chime when a trick comes your way. */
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

/** Replay a hand's log up to `upto` events: what's on the table, who has taken what. */
function replay(log: Ev[], upto: number) {
  const bids: (number | null)[] = [null, null, null, null];
  const blind = [false, false, false, false];
  const tricks = [0, 0, 0, 0];
  const played = [0, 0, 0, 0];
  let trick: Play[] = [];
  let last: { trick: Play[]; w: number } | null = null;
  let broken = false;
  for (let i = 0; i < Math.min(upto, log.length); i++) {
    const e = log[i];
    if (e.t === "bid") {
      bids[e.s] = e.b;
      blind[e.s] = !!e.blind;
      continue;
    }
    trick = [...trick, { s: e.s, c: e.c }];
    played[e.s]++;
    if (suitOf(e.c) === SPADE) broken = true;
    if (trick.length === 4) {
      const w = trick[winningIndex(trick)].s;
      tricks[w]++;
      last = { trick, w };
      trick = [];
    }
  }
  const prev = upto > 0 ? log[upto - 1] : null;
  return { bids, blind, tricks, played, trick, last, broken, justDone: !!prev && prev.t === "play" && trick.length === 0 && !!last };
}

export function Spades({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const t = spadesStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();

  const [mode, setModeState] = useState<Mode>("easy");
  const [m, setMState] = useState<Match | null>(null);
  const [rules, setRules] = useState<Rules>({ target: 500, blindNil: true });
  const [setup, setSetup] = useState(false);
  const [sel, setSel] = useState<Card | null>(null);
  const [peeked, setPeeked] = useState(true);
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
  const { classic, toggle: toggleClassic, cascade, live: classicLive } = useClassicCards("spades");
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
  const levels = (md: Mode): Level[] => {
    const opp: Level = md === "easy" ? "easy" : md === "hard" ? "hard" : "medium";
    return ["hard", opp, md === "hard" ? "hard" : "medium", opp];
  };

  // ---- online ------------------------------------------------------------------------------------
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const table = useTable({
    game: "spades",
    locale,
    // quick match found nobody: a normal Medium game with Hops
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
    game: "spades",
    active: online,
    profile,
    setProfile: (p) => {
      setProfile(p);
      setTally(readTally("spades-online"));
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
    if (r && typeof r.target === "number") setRules({ target: r.target === 250 ? 250 : 500, blindNil: r.blindNil !== false });
    const onVis = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    const p = loadProfile();
    setDailyDone(isDailyDone(p, "spades"));
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      setTally(readTally("spades-online"));
      say("idle", o.pickTitle);
      void table.join(code.toUpperCase());
    } else {
      const deep = takeDailyLink();
      const sv = store<Save>(SAVE);
      if (sv && sv.m?.hands && (!deep || sv.mode === "daily") && (sv.mode !== "daily" || sv.day === todayKey())) {
        setMode(sv.mode);
        seedRef.current = sv.seed;
        coached.current = sv.coached;
        parRef.current = sv.par ?? null;
        setPar(sv.par ?? null);
        setTally(readTally(`spades-${sv.mode === "daily" ? "medium" : sv.mode}`));
        setM(sv.m);
        say("happy", t.resume);
      } else if (deep) beginDaily();
      else {
        setTally(readTally("spades-easy"));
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
    const fresh = newMatch(r, mulberry32(seedRef.current), 3);
    setM(fresh);
    setPeeked(!canBlind(fresh, 0));
    setTally(readTally(`spades-${md}`));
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
    seedRef.current = hashSeed(`gamelake-spades-${day}`);
    const fresh = newMatch(DAILY_RULES, mulberry32(seedRef.current), 3);
    // par: the same deal, played out with Hard in your seat and everyone else exactly as in your game
    const parGame = autoplay(fresh, ["hard", "medium", "medium", "medium"], seedRef.current);
    const p = parGame.last?.teams[0].pts ?? 0;
    parRef.current = p;
    setPar(p);
    setM(fresh);
    setPeeked(true);
    setTally(readTally("spades-medium"));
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
      setTally(readTally("spades-online"));
      table.setProblem(null);
      say("idle", o.pickTitle);
      return;
    }
    store(SAVE, null);
    setM(null);
    setTally(readTally(`spades-${md}`));
    setSetup(true);
    say("idle", t.setupBody);
  }

  // save the game as it goes
  useEffect(() => {
    if (!m || mode === "online") return;
    if (m.phase === "over" || (mode === "daily" && m.phase !== "bid" && m.phase !== "play")) store(SAVE, null);
    else store<Save>(SAVE, { mode, m, seed: seedRef.current, coached: coached.current, ...(mode === "daily" ? { day: todayKey(), par: parRef.current ?? 0 } : {}) });
  }, [m, mode]);

  // ---- what happened: sounds, sparkles and Hops' comments --------------------------------------------
  const nameOf = useCallback(
    (seat: number) => {
      if (modeRef.current === "online" && table.view) return seat === table.view.you ? o.you : round.nameOf(seat);
      return t.names[seat];
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, o, table.view],
  );
  const me = online ? (view?.you ?? 0) : 0;
  const rel = (seat: number) => (seat - me + 4) % 4;

  const sparkAt = (seat: number, burst: boolean) => {
    const el = seatEls.current[rel(seat)];
    const st = stage.current?.getBoundingClientRect();
    const b = el?.getBoundingClientRect();
    if (!st || !b) return;
    const x = b.left - st.left + b.width / 2;
    const y = b.top - st.top + b.height / 2;
    if (burst) particles.current?.burst(x, y);
    else particles.current?.ripple(x, y, 26, "#C8F53B");
  };

  /** One event just happened (offline, or revealed from the table's log). */
  const announce = (log: Ev[], i: number, bidsAfter: (number | null)[], quiet = false) => {
    const e = log[i];
    if (!e) return;
    const before = replay(log, i);
    const after = replay(log, i + 1);
    if (e.t === "bid") {
      sfx.pop(Math.min(8, e.b));
      if (!quiet && e.s !== me) say("think", e.b === 0 ? (e.blind ? t.blindSaid(nameOf(e.s)) : t.nilSaid(nameOf(e.s))) : t.bidSaid(nameOf(e.s), e.b));
      return;
    }
    const ledSuit = before.trick.length ? suitOf(before.trick[0].c) : null;
    if (ledSuit !== null && suitOf(e.c) === SPADE && ledSuit !== SPADE) cardSfx.trump();
    else cardSfx.flick();
    if (e.s === me) haptic(6);
    if (!before.broken && after.broken && ledSuit !== null && ledSuit !== SPADE && !quiet) say("nervous", t.broken);
    if (after.justDone && after.last) {
      const w = after.last.w;
      const mine = team(w) === team(me);
      later(380, () => {
        cardSfx.gather();
        if (mine) sfx.pop(6);
        sparkAt(w, false);
      });
      // a nil bidder's first trick
      const wasNil = bidsAfter[w] === 0 && before.tricks[w] === 0;
      if (wasNil) {
        later(300, () => sfx.unflag());
        say(mine ? "nervous" : "happy", t.nilBust(nameOf(w)));
      } else if (!quiet) {
        if (w === me) say("happy", Math.random() < 0.5 ? t.youTook : pick(t.quips.hopNice));
        else if (w === partnerOf(me)) say("happy", t.hopTook);
        else say("think", t.theyTook(nameOf(w)));
      }
    }
  };

  /** Hops (or the table) says whose turn it is. */
  const prompt = (mm: { phase: Match["phase"]; turn: number | null; trick: Play[]; log: Ev[] }, hold = false) => {
    if ((mm.phase !== "bid" && mm.phase !== "play") || mm.turn === null || hold) return;
    if (mm.turn === me) {
      if (mm.phase === "bid") say("idle", t.yourBid);
      else say("idle", mm.trick.length ? t.yourPlay : t.yourLead);
    }
  };

  // ---- offline: bots take their turns -------------------------------------------------------------
  useEffect(() => {
    if (online || !m || setup || end || !visible) return;
    if (m.phase !== "bid" && m.phase !== "play") return;
    if (m.turn === 0) return;
    const lastEv = m.log[m.log.length - 1];
    const trickJustDone = !!lastEv && lastEv.t === "play" && m.trick.length === 0;
    const delay = m.phase === "bid" ? 650 : trickJustDone ? 1150 : 620;
    const id = window.setTimeout(() => {
      const cur = mRef.current;
      if (!cur || cur !== m) return;
      const seat = cur.turn;
      const lv = levels(modeRef.current)[seat];
      const r = decisionRand(seedRef.current, cur, seat);
      let next: Match | null;
      if (cur.phase === "bid") next = doBid(cur, seat, botBid(cur, seat, lv, r).b);
      else next = doPlay(cur, seat, (lv === "hard" ? hardPlay(cur, seat, r) : botPlay(cur, seat, lv, r)).c);
      if (next) apply(next);
    }, delay);
    if (m.turn !== 0 && !(trickJustDone && m.phase === "play")) say("think", m.phase === "bid" ? t.bidding(t.names[m.turn]) : t.thinking(t.names[m.turn]));
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [m, online, setup, end, visible]);

  /** Apply the next state (offline): comments, sounds, the trick sweep, the end of a hand. */
  function apply(next: Match) {
    const i = next.log.length - 1;
    const prevPhase = mRef.current?.phase;
    setM(next);
    setSel(null);
    announce(next.log, i, next.bids);
    const ev = next.log[i];
    if (ev?.t === "play" && next.trick.length === 0) {
      setSweep("show");
      later(950, () => setSweep("sweeping"));
      later(1300, () => setSweep("gone"));
    } else if (ev?.t === "play") setSweep("gone");
    if (prevPhase === "bid" && next.phase === "play") later(250, () => prompt(next));
    else if (next.phase === "play" && next.turn === 0 && next.trick.length !== 0) prompt(next);
    else if (next.phase === "play" && next.turn === 0) later(900, () => mRef.current === next && prompt(next));
    else if (next.phase === "bid" && next.turn === 0) later(500, () => mRef.current === next && prompt(next));
    if (next.phase === "between" || next.phase === "over") later(1200, () => handOver(next));
  }

  function handOver(mm: Match) {
    if (mRef.current !== mm) return;
    const res = mm.last!;
    if (modeRef.current === "daily") return finishDaily(mm);
    if (mm.phase === "over") return finishMatch(mm);
    const us = res.teams[0].pts;
    const them = res.teams[1].pts;
    say(us >= them ? "happy" : "think", us >= them ? t.handWon : t.handLost);
  }

  function finishMatch(mm: Match) {
    const won = mm.winner === 0;
    const md = modeRef.current as "easy" | "medium" | "hard";
    const r = finishVs("spades", md, won ? "won" : "lost", profile, coached.current);
    setProfile(r.profile);
    setTally(r.tally);
    say(won ? "win" : "lost", won ? pick(t.quips.hopWin) : pick(t.quips.hopOops));
    const show = () =>
      setEnd({
        result: won ? "won" : "lost",
        title: won ? v.youWin : v.loseBody.split(".")[0] + ".",
        body: won ? v.winBody : v.loseBody,
        cells: [
          { label: t.us, value: String(mm.score[0]) },
          { label: t.them, value: String(mm.score[1]) },
          { label: v.wins, value: String(r.tally.w) },
        ],
        xp: r.xp,
        hats: r.hats,
        leveled: r.leveled,
        primary: { label: c.playAgain, onClick: () => begin(md) },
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
    const pts = mm.last!.teams[0].pts;
    const p0 = parRef.current ?? 0;
    const won = pts >= p0;
    const pr = profile ?? loadProfile();
    const r = recordGame(pr, { won, score: Math.max(0, pts), difficulty: "spades-daily", daily: todayKey(), practice: coached.current });
    setProfile({ ...pr });
    setDailyDone(true);
    store(SAVE, null);
    const verdict = pts > p0 ? t.beatPar : pts === p0 ? t.matchedPar : t.underPar;
    say(won ? "win" : "think", verdict);
    const show = () =>
      setEnd({
        result: won ? "won" : "lost",
        title: verdict,
        body: t.dailyIntro(p0),
        stars: pts > p0 ? 3 : pts === p0 ? 2 : 1,
        cells: [
          { label: t.yourScore, value: String(pts) },
          { label: t.par, value: String(p0) },
          { label: t.took, value: `${mm.tricks[0] + mm.tricks[2]}/13` },
        ],
        xp: r.xpGained,
        hats: r.newHats,
        leveled: r.leveledUp,
        share: `${t.yourScore} ${pts} · ${t.par} ${p0} ${pts > p0 ? "🏆" : pts === p0 ? "🤝" : "🐸"}`,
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
      x: w * [0.5, 0.25, 0.5, 0.75][k] - geo.tw / 2,
      y: h * [0.72, 0.5, 0.28, 0.5][k] - geo.th / 2,
      cards: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((r) => ({ id: k * 13 + r, up: true })),
      slot: "foundation" as const,
    }));
    return { board, piles, cw: geo.tw, ch: geo.th };
  };

  // ---- the player's moves -------------------------------------------------------------------------
  const myTurnOffline = !online && !!m && m.turn === 0 && (m.phase === "bid" || m.phase === "play") && !setup && !end;
  const onlineLive = online && !!og && round.live;

  const placeBid = (b: number, blind = false) => {
    unlock();
    if (online) {
      if (!og || og.phase !== "bid" || og.turn !== me || revealing) return;
      table.send({ t: "move", m: { bid: b } });
      return;
    }
    const cur = mRef.current;
    if (!cur || !myTurnOffline || cur.phase !== "bid") return;
    const next = doBid(cur, 0, b, blind);
    if (!next) return;
    setPeeked(true);
    say("happy", b === 0 ? (blind ? t.blindSaid(t.names[0]) : t.nilSaid(t.names[0])) : t.bidSaid(t.names[0], b));
    apply(next);
  };

  const myLegal = useMemo(() => {
    if (online) {
      if (!og || og.phase !== "play" || og.turn !== me) return [] as Card[];
      const d = replay(og.log, og.log.length);
      return legal({ hands: [og.hand, og.hand, og.hand, og.hand], trick: d.trick, broken: d.broken }, 0);
    }
    if (!m || m.phase !== "play" || m.turn !== 0) return [] as Card[];
    return legal(m, 0);
  }, [m, og, online, me]);

  const playCard = (card: Card) => {
    unlock();
    if (online) {
      if (!onlineLive || revealing || !og || og.turn !== me || og.phase !== "play") return;
      if (!myLegal.includes(card)) return refuse(card, og.log);
      setSel(null);
      table.send({ t: "move", m: { card } });
      return;
    }
    const cur = mRef.current;
    if (!cur || !myTurnOffline || cur.phase !== "play") return;
    if (!myLegal.includes(card)) return refuse(card, cur.log);
    const next = doPlay(cur, 0, card);
    if (!next) return;
    apply(next);
  };

  const refuse = (card: Card, log: Ev[]) => {
    sfx.unflag();
    haptic([10, 30, 10]);
    setShake(card);
    setTimeout(() => setShake(null), 380);
    const d = replay(log, log.length);
    if (d.trick.length) say("nervous", t.mustFollow(suitOf(d.trick[0].c)));
    else say("nervous", t.notBroken);
  };

  // ---- online: reveal the table's events one at a time --------------------------------------------
  const [shown, setShown] = useState(0);
  const shownKey = useRef("");
  const revealing = online && !!og && shown < og.log.length;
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
      if (start === og.log.length) prompt({ phase: og.phase, turn: og.turn, trick: replay(og.log, og.log.length).trick, log: og.log });
      return;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, og?.n, view?.round]);
  useEffect(() => {
    if (!online || !og || shown >= og.log.length) return;
    const e = og.log[shown];
    const prev = replay(og.log, shown);
    const delay = shown === 0 ? 350 : prev.justDone ? 1150 : e.t === "bid" ? 520 : 560;
    const id = window.setTimeout(() => {
      const n = shown + 1;
      setShown(n);
      announce(og.log, shown, replay(og.log, n).bids);
      const after = replay(og.log, n);
      if (after.justDone) {
        setSweep("show");
        later(950, () => setSweep("sweeping"));
        later(1300, () => setSweep("gone"));
      } else if (e.t === "play") setSweep("gone");
      if (n === og.log.length) later(after.justDone ? 1000 : 60, () => prompt({ phase: og.phase, turn: og.turn, trick: after.trick, log: og.log }));
    }, delay);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, shown, og?.n]);

  // a player left mid-game and Hops took their seat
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
  const phase: Match["phase"] | null = online ? (og ? (revealing ? (og.phase === "bid" || d.bids.some((b) => b === null) ? "bid" : "play") : og.phase) : null) : (m?.phase ?? null);
  const turn = online ? (og && !revealing ? og.turn : null) : m && (m.phase === "bid" || m.phase === "play") ? m.turn : null;
  const hand: Card[] = useMemo(() => {
    if (!online) return m?.hands[0] ?? [];
    if (!og) return [];
    const later_ = og.log.slice(shown).filter((e): e is Extract<Ev, { t: "play" }> => e.t === "play" && e.s === me).map((e) => e.c);
    return sortHand([...og.hand, ...later_]);
  }, [online, m, og, shown, me]);
  const counts = online ? [0, 1, 2, 3].map((k) => (og ? 13 - d.played[k] : 0)) : (m?.hands.map((h) => h.length) ?? [13, 13, 13, 13]);
  const score = online ? (og?.score ?? [0, 0]) : (m?.score ?? [0, 0]);
  const bags = online ? (og?.bags ?? [0, 0]) : (m?.bags ?? [0, 0]);
  const target = online ? (og?.target ?? 250) : (m?.rules.target ?? rules.target);
  const myTeam = team(me);
  const tableTrick = d.trick.length ? d.trick : d.justDone && d.last && sweep !== "gone" ? d.last.trick : [];
  const trickWinner = !d.trick.length && d.justDone && d.last ? d.last.w : null;
  const canAct = online ? onlineLive && !revealing && turn === me : myTurnOffline && !(m && m.phase === "play" && sweep === "show" && false);
  const bidding = canAct && phase === "bid";
  const blindOffer = !online && bidding && !peeked && !!m && canBlind(m, 0);
  const showHand = !blindOffer;

  // Teach me: the suggested bid or card, and why
  const lesson = useMemo(() => {
    if (teachFor !== m || online || !m || !myTurnOffline || setup) return null;
    if (m.phase === "bid") {
      if (blindOffer) return null;
      const sb = suggestBid(m, 0);
      const w = sb.why;
      const text =
        w.kind === "nil"
          ? t.teach.nil
          : w.kind === "coverNil"
            ? t.teach.coverNil(w.n)
            : w.winners.length
              ? t.teach.count(w.n, w.winners.map(cardText).join(" "))
              : t.teach.countNone(w.n);
      return { bid: sb.b, card: null as Card | null, text };
    }
    const r = mulberry32(seedRef.current ^ (m.log.length * 7919));
    const hp = hardPlay(m, 0, r);
    const why = explain(m, 0, hp.c);
    const led = m.trick.length ? suitOf(m.trick[0].c) : suitOf(hp.c);
    const nilOpp = [1, 3].find((k) => m.bids[k] === 0 && m.tricks[k] === 0) ?? 1;
    const text = t.teach.play[why](cardText(hp.c), t.suits[why === "discard" || why === "trump" ? led : suitOf(hp.c)], t.names[nilOpp]);
    return { bid: null as number | null, card: hp.c, text };
  }, [teachFor, online, m, myTurnOffline, setup, blindOffer, t]);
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
    if (!showHand || (!canAct && !(online || myTurnOffline))) return;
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

  const seatName = (seat: number) => (online ? (seat === me ? o.you : round.nameOf(seat) || "…") : t.names[seat]);
  const chip = (seat: number) => {
    const b = d.bids[seat];
    if (b === null) return phase === "bid" && turn === seat ? "…" : "";
    if (b === 0) return `${d.blind[seat] ? t.blindChip : t.nilChip}${d.tricks[seat] ? ` ✗` : ""}`;
    return `${d.tricks[seat]}/${b}`;
  };
  const avatar = (seat: number) => {
    if (!online) return <TokenArt char={CHAR[seat]} />;
    const p = view?.seats[seat];
    if (seat >= (og?.size ?? 4) || p?.bot) return <TokenArt char={1} />;
    return <TokenArt char={seat === me ? 0 : CHAR[rel(seat)] === 1 ? 0 : CHAR[rel(seat)]} />;
  };

  const seatBox = (seat: number) => {
    const r = rel(seat);
    const active = turn === seat;
    return (
      <div
        key={seat}
        ref={(el) => {
          seatEls.current[r] = el;
        }}
        className={`${s.seat} ${s[`seat${r}`]} ${active ? s.active : ""} ${team(seat) === myTeam ? s.ours : s.theirs}`}
      >
        <span className={s.avatar}>{avatar(seat)}</span>
        <span className={s.seatText}>
          <b>{seatName(seat)}</b>
          <small className={s.chip}>{chip(seat) || " "}</small>
        </span>
        {r !== 0 && (
          <span className={s.backs} aria-label={`${counts[seat]}`}>
            {Array.from({ length: Math.min(5, Math.ceil(counts[seat] / 3)) }, (_, k) => (
              <i key={k} />
            ))}
          </span>
        )}
      </div>
    );
  };

  const summary = (online ? (og && !revealing && (og.phase === "between" || og.phase === "over") ? og.last : null) : m && (m.phase === "between" || (m.phase === "over" && mode === "daily" && !end)) && sweep === "gone" ? m.last : null) as HandResult | null;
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
    setPeeked(!canBlind(nm, 0));
    cardSfx.gather();
    later(400, () => prompt(nm));
  };
  const myReady = online && og ? !!og.ready[me] : false;

  const handNo = online ? (og?.handNo ?? 1) : (m?.handNo ?? 1);
  const showTable = online ? !!og && table.phase === "live" : !!m;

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
          <Stat label={`${t.us} / ${t.them}`}>
            <span className={s.score}>
              <span className={s.us}>
                <small>{t.us}</small>
                <b>{score[myTeam]}</b>
              </span>
              <span className={s.them}>
                <small>{t.them}</small>
                <b>{score[1 - myTeam]}</b>
              </span>
            </span>
          </Stat>
          <Stat label={t.bags}>
            <span className={s.bagStat}>
              <small>{t.bags}</small>
              <b>
                {bags[myTeam]}·{bags[1 - myTeam]}
              </b>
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
              disabled: !m || !myTurnOffline || !!setup || blindOffer,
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
                  {t.hand(handNo)} · {t.to(target)}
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
            <OnlineOverlay table={table} locale={locale} game="spades" />
          )
        ) : setup ? (
          <div className={s.layer}>
            <div className={`${s.panel} ${s.setup}`} role="dialog" aria-label={t.setupTitle}>
              <h2>{t.setupTitle}</h2>
              <p>{t.setupBody}</p>
              <div className={s.lengths} role="group" aria-label={t.setupTitle}>
                {[250, 500].map((x) => (
                  <button
                    key={x}
                    type="button"
                    aria-pressed={rules.target === x}
                    className={s.lenBtn}
                    onClick={() => {
                      const r = { ...rules, target: x };
                      setRules(r);
                      store(RULES, r);
                      sfx.tap();
                    }}
                  >
                    {x === 250 ? t.short : t.long}
                  </button>
                ))}
              </div>
              <label className={s.toggle}>
                <input
                  type="checkbox"
                  checked={rules.blindNil}
                  onChange={(e) => {
                    const r = { ...rules, blindNil: e.target.checked };
                    setRules(r);
                    store(RULES, r);
                  }}
                />
                <span>
                  <b>{t.blindOpt}</b>
                  <small>{t.blindOptBody}</small>
                </span>
              </label>
              <span className={s.team} aria-hidden="true">
                {[0, 2, 1, 3].map((k) => (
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
              {[2, 1, 3].map((r) => seatBox((me + r) % 4))}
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
                {phase === "bid" && !bidding && !tableTrick.length && <span className={s.centerNote}>{t.bidBody}</span>}
                {bidding && (
                  <div className={`${s.panel} ${s.bidPanel}`} role="group" aria-label={t.bidTitle}>
                    {blindOffer ? (
                      <>
                        <p className={s.bidTitle}>{t.blindOffer}</p>
                        <div className={s.bidRow}>
                          <button type="button" className={`${s.bidBtn} ${s.bidWide}`} onClick={() => placeBid(0, true)}>
                            {t.blindNil}
                          </button>
                          <button
                            type="button"
                            className={`${s.bidBtn} ${s.bidWide} ${s.bidMain}`}
                            onClick={() => {
                              setPeeked(true);
                              cardSfx.flick();
                            }}
                          >
                            {t.showCards}
                          </button>
                        </div>
                      </>
                    ) : (
                      <>
                        <p className={s.bidTitle}>
                          <b>{t.bidTitle}</b> {t.bidBody}
                        </p>
                        <div className={s.bidGrid}>
                          {Array.from({ length: 14 }, (_, b) => (
                            <button
                              key={b}
                              type="button"
                              className={`${s.bidBtn} ${b === 0 ? s.bidNil : ""} ${lesson?.bid === b ? s.hinted : ""}`}
                              onClick={() => placeBid(b)}
                              aria-label={b === 0 ? t.nil : String(b)}
                            >
                              {b === 0 ? t.nil : b}
                            </button>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>
            <div className={s.meRow}>
              {seatBox(me)}
              {phase === "play" && turn === me && canAct && <span className={s.yourTurn}>{tableTrick.length && trickWinner === null ? t.yourPlay : t.yourLead}</span>}
            </div>
            <div
              className={s.hand}
              style={{ height: geo.ch + 18 }}
              onPointerDown={onHandDown}
              onPointerMove={onHandMove}
              onPointerUp={onHandUp}
              onPointerCancel={() => (drag.current = null)}
              role="group"
              aria-label={t.bidTitle}
            >
              {hand.map((card, i) => {
                const ok = phase === "play" && canAct ? myLegal.includes(card) : true;
                const up = sel === card && phase === "play" && canAct;
                return (
                  <button
                    key={card}
                    type="button"
                    tabIndex={phase === "play" && canAct && ok ? 0 : -1}
                    className={`${s.hcard} ${showHand ? (card % 52 >= 13 && card % 52 < 39 ? s.red : s.black) : s.back} ${ok ? "" : s.dim} ${up ? s.raised : ""} ${lesson?.card === card ? s.hinted : ""} ${shake === card ? s.shake : ""}`}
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
                    {showHand ? (
                      <CardFace c={card} classic={classic} compact={geo.cw < 46} />
                    ) : sponsorBack ? (
                      <span className={s.sponsorBack} style={{ backgroundImage: `url(${sponsorBack})` }} />
                    ) : (
                      <span className={s.backArt} />
                    )}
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
              <h2>{t.hand(handNo)}</h2>
              <table className={s.sumTable}>
                <thead>
                  <tr>
                    <th />
                    <th>{t.us}</th>
                    <th>{t.them}</th>
                  </tr>
                </thead>
                <tbody>
                  {(
                    [
                      [t.bid, (k: number) => String(summary.teams[k].bid || "—")],
                      [t.took, (k: number) => String(summary.teams[k].took)],
                      [t.points, (k: number) => `${summary.teams[k].pts > 0 ? "+" : ""}${summary.teams[k].pts}`],
                      [t.bags, (k: number) => `+${summary.teams[k].bags} (${summary.bags[k]})`],
                      [t.total, (k: number) => String(summary.score[k])],
                    ] as [string, (k: number) => string][]
                  ).map(([label, f]) => (
                    <tr key={label}>
                      <th>{label}</th>
                      <td>{f(myTeam)}</td>
                      <td>{f(1 - myTeam)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <ul className={s.notes}>
                {[myTeam, 1 - myTeam].map((k) => (
                  <li key={k} className={k === myTeam ? s.noteUs : s.noteThem}>
                    {summary.teams[k].bid ? (summary.teams[k].made ? `${k === myTeam ? t.us : t.them}: ${t.made}` : `${k === myTeam ? t.us : t.them}: ${t.set}`) : null}
                    {summary.teams[k].nils.map((x) => (
                      <span key={x.s}> {x.made ? t.nilMade(seatName(x.s), x.blind ? 200 : 100) : t.nilFailed(seatName(x.s), x.blind ? 200 : 100)}</span>
                    ))}
                    {summary.teams[k].penalty && <span> {t.penalty}</span>}
                  </li>
                ))}
              </ul>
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

export { pow };
