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
import { useEmbed } from "../shared/EmbedContext";
import { GameShell, Stat, type EndCard } from "../shared/GameShell";
import { chrome, vsStrings } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { EmoteBubble, OnlineBar, OnlineOverlay } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, type Profile } from "../shared/profile";
import { haptic, noise, sfx, tone, unlock } from "../shared/sfx";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { useTable } from "../shared/useTable";
import { finishVs, readTally, type Tally } from "../shared/vs";
import {
  BID_STEP,
  bid as doBid,
  botStep,
  botTrump,
  canPass,
  chooseTrump,
  counterPts,
  decisionRand,
  explain,
  hardPlay,
  legalFor,
  MAX_BID,
  meldCards,
  meldPoints,
  meldTotal,
  MIN_BID,
  minNext,
  newMatch,
  nextHand,
  partnerOf,
  PASS,
  play as doPlay,
  sortHand,
  startPlay,
  suggestBid,
  team,
  TARGET,
  teamMeld,
  winningIndex,
  type Ev,
  type HandResult,
  type Level,
  type Match,
  type Meld,
  type Play,
  type Rules,
} from "./engine";
import { CardFace, CardView, MiniCard, SuitIcon, cardText } from "./PinochleCard";
import { pinochleStrings } from "./strings";
import s from "./pinochle.module.css";

type Mode = "easy" | "medium" | "hard" | "online";
type Save = { mode: Mode; m: Match; seed: number; coached: boolean };

/** What the table server sends for a Pinochle game (tables/src/plugins/pinochle.ts). */
type OnlineGame = {
  size: number;
  hand: Card[];
  counts: number[];
  log: Ev[];
  bids: (number | null)[];
  high: number;
  bidder: number | null;
  trump: number | null;
  melds: Meld[][];
  tricks: number[];
  counters: [number, number];
  turn: number | null;
  phase: Match["phase"];
  dealer: number;
  handNo: number;
  score: [number, number];
  target: number;
  last: HandResult | null;
  ready: boolean[];
  winner: 0 | 1 | null;
  n: number;
};

const SAVE = "gl-pinochle-save";
const RULES = "gl-pinochle-rules";
/** Test hook: quicker bots (set by the page checks). */
const FAST = "gl-pinochle-fast";
/** Seat → who sits there: 0 you (star), 1 Hops (left), 2 Shelly (across, your partner), 3 Pip (right). */
const CHAR = [0, 1, 3, 2];
const TARGETS = [1000, TARGET] as const;
const SUIT_GLYPH = ["♠", "♥", "♦", "♣"];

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
  meld() {
    tone(523, 0.08, { type: "triangle", vol: 0.08 });
    setTimeout(() => tone(784, 0.12, { type: "triangle", vol: 0.08 }), 90);
  },
};

/** Replay a hand's log up to `upto` events: the auction, trumps, what's on the table, who has taken what. */
function replay(log: Ev[], upto: number) {
  const bids: (number | null)[] = [null, null, null, null];
  let high = 0;
  let bidder: number | null = null;
  let trump: number | null = null;
  const tricks = [0, 0, 0, 0];
  const counters = [0, 0];
  const played = [0, 0, 0, 0];
  let plays = 0;
  let trick: Play[] = [];
  let last: { trick: Play[]; w: number } | null = null;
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
    plays++;
    if (trick.length === 4) {
      const w = trick[winningIndex(trick, trump)].s;
      tricks[w]++;
      counters[team(w)] += trick.reduce((a, p) => a + counterPts(p.c), 0);
      last = { trick, w };
      trick = [];
    }
  }
  const prev = upto > 0 ? log[upto - 1] : null;
  return { bids, high, bidder, trump, tricks, counters, played, plays, trick, last, justDone: !!prev && prev.t === "play" && trick.length === 0 && !!last };
}

export function Pinochle({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const t = pinochleStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();

  const [mode, setModeState] = useState<Mode>("easy");
  const [m, setMState] = useState<Match | null>(null);
  const [rules, setRules] = useState<Rules>({ target: TARGET });
  const [setup, setSetup] = useState(false);
  const [sel, setSel] = useState<Card | null>(null);
  const [sweep, setSweep] = useState<"show" | "sweeping" | "gone">("gone");
  const [bidVal, setBidVal] = useState(MIN_BID);
  /** "Teach me" was asked for this position (the game state object); it goes once you act. */
  const [teachFor, setTeachFor] = useState<unknown>(null);
  // a sponsor's picture on the card backs (set per game in the admin portal)
  const sponsorBack = useSponsorBack();
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.setupBody);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [tally, setTally] = useState<Tally>({ w: 0, l: 0, d: 0 });
  const [end, setEnd] = useState<EndCard | null>(null);
  const [shake, setShake] = useState<Card | null>(null);
  const [visible, setVisible] = useState(true);

  const mRef = useRef<Match | null>(null);
  const modeRef = useRef<Mode>("easy");
  const seedRef = useRef(1);
  const coached = useRef(false);
  const fast = useRef(false);
  const timers = useRef<number[]>([]);
  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const center = useRef<HTMLDivElement>(null);
  const seatEls = useRef<(HTMLDivElement | null)[]>([null, null, null, null]);
  const { classic, toggle: toggleClassic, cascade, live: classicLive } = useClassicCards("pinochle");
  const size = useTableSize(wrap, true);

  /** A pause, shorter in the page checks. */
  const ms = (x: number) => Math.round(fast.current ? x * 0.15 : x);
  const later = (x: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms(x)));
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
  /** Levels by seat: the opponents play at the chosen level; Shelly, your partner, plays well for you. */
  const levels = (md: Mode): Level[] => {
    const opp: Level = md === "easy" ? "easy" : md === "hard" ? "hard" : "medium";
    return ["hard", opp, md === "hard" ? "hard" : "medium", opp];
  };

  // ---- online ------------------------------------------------------------------------------------
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const table = useTable({
    game: "pinochle",
    locale,
    // quick match found nobody: a normal Medium game with the bots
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
    game: "pinochle",
    active: online,
    profile,
    setProfile: (p) => {
      setProfile(p);
      setTally(readTally("pinochle-online"));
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
    fast.current = store<string>(FAST) === "1";
    const r = store<Rules>(RULES);
    if (r && (TARGETS as readonly number[]).includes(r.target)) setRules({ target: r.target });
    const onVis = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      setTally(readTally("pinochle-online"));
      say("idle", o.pickTitle);
      void table.join(code.toUpperCase());
    } else {
      const sv = store<Save>(SAVE);
      if (sv && sv.m?.hands && sv.m.score?.length === 2 && sv.mode !== "online") {
        setMode(sv.mode);
        seedRef.current = sv.seed;
        coached.current = sv.coached;
        setTally(readTally(`pinochle-${sv.mode}`));
        setM(sv.m);
        say("happy", t.resume);
      } else {
        setTally(readTally("pinochle-easy"));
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
    setM(newMatch(r, mulberry32(seedRef.current), 3));
    setTally(readTally(`pinochle-${md}`));
    sfx.flag();
  };

  function chooseMode(md: Mode) {
    clearTimers();
    setEnd(null);
    setSel(null);
    setMode(md);
    if (md === "online") {
      setM(null);
      setSetup(false);
      setTally(readTally("pinochle-online"));
      table.setProblem(null);
      say("idle", o.pickTitle);
      return;
    }
    store(SAVE, null);
    setM(null);
    setTally(readTally(`pinochle-${md}`));
    setSetup(true);
    say("idle", t.setupBody);
  }

  // save the game as it goes
  useEffect(() => {
    if (!m || mode === "online") return;
    if (m.phase === "over") store(SAVE, null);
    else store<Save>(SAVE, { mode, m, seed: seedRef.current, coached: coached.current });
  }, [m, mode]);

  // ---- who is who ------------------------------------------------------------------------------------
  const me = online ? (view?.you ?? 0) : 0;
  const rel = (seat: number) => (seat - me + 4) % 4;
  const myTeam = team(me);
  const nameOf = (seat: number) => {
    if (!online) return t.names[seat];
    if (seat === me) return o.you;
    if (seat >= (og?.size ?? 4)) return t.names[rel(seat)];
    return round.nameOf(seat) || "…";
  };
  const nameRef = useRef(nameOf);
  nameRef.current = nameOf;
  const sideName = (tm: number) => (tm === myTeam ? t.us : t.them);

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
      sfx.pop(e.b === PASS ? 1 : Math.min(8, 2 + (e.b - MIN_BID) / 20));
      if (!quiet && e.s !== me) say("think", e.b === PASS ? t.passSaid(name(e.s)) : t.bidSaid(name(e.s), e.b));
      return;
    }
    if (e.t === "trump") {
      cardSfx.trump();
      later(350, () => cardSfx.meld());
      say("happy", e.s === me ? t.meldLook : t.trumpSaid(name(e.s), t.suits[e.suit]));
      return;
    }
    const ledSuit = before.trick.length ? suitOf(before.trick[0].c) : null;
    if (ledSuit !== null && suitOf(e.c) === after.trump && ledSuit !== after.trump) cardSfx.trump();
    else cardSfx.flick();
    if (e.s === me) haptic(6);
    if (after.justDone && after.last) {
      const w = after.last.w;
      const mine = team(w) === myTeam;
      later(380, () => {
        cardSfx.gather();
        if (mine) sfx.pop(6);
        sparkAt(w);
      });
      if (!quiet) {
        const pts = after.last.trick.reduce((a, p) => a + counterPts(p.c), 0);
        if (w === me) say("happy", pts >= 20 ? t.youTookPts(pts) : Math.random() < 0.5 ? t.youTook : pick(t.quips.nice));
        else if (mine) say("happy", t.partnerTook(name(w), pts));
        else say("think", t.theyTook(name(w), pts));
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

  // ---- offline: the bots take their turns ---------------------------------------------------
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
      const lv = levels(modeRef.current)[cur.turn];
      const next = botStep(cur, lv, decisionRand(seedRef.current, cur, cur.turn));
      if (next) apply(next);
    }, ms(delay));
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
    if (prevPhase !== "meld") announce(next.log, i);
    const ev = next.log[i];
    if (ev?.t === "play" && next.trick.length === 0 && prevPhase === "play") {
      setSweep("show");
      later(950, () => setSweep("sweeping"));
      later(1300, () => setSweep("gone"));
    } else if (ev?.t === "play") setSweep("gone");
    if (prevPhase === "bid" && next.phase === "trump" && next.bidder !== null) {
      if (next.bidder !== 0) later(450, () => mRef.current === next && say("happy", t.wonBid(t.names[next.bidder!], next.high)));
      else later(300, () => mRef.current === next && prompt(next));
    } else if (prevPhase === "meld" && next.phase === "play") later(300, () => mRef.current === next && prompt(next));
    else if (next.phase === "play" && next.turn === 0 && next.trick.length !== 0) prompt(next);
    else if (next.phase === "play" && next.turn === 0) later(900, () => mRef.current === next && prompt(next));
    else if (next.phase === "bid" && next.turn === 0) later(500, () => mRef.current === next && prompt(next));
    if (next.phase === "between" || next.phase === "over") later(1200, () => handOver(next));
  }

  /** Who did what with the bid this hand, in a line. */
  const verdict = (res: HandResult) => {
    if (res.bidder === me) return res.made ? t.youMade(res.bid) : t.youSet(res.bid);
    const who = nameRef.current(res.bidder);
    return res.made ? t.made(who, res.bid) : t.set(who, res.bid);
  };

  function handOver(mm: Match) {
    if (mRef.current !== mm) return;
    const res = mm.last!;
    if (mm.phase === "over") return say(mm.winner === 0 ? "win" : "think", verdict(res));
    const ours = team(res.bidder) === 0;
    if (ours) say(res.made ? "happy" : "lost", verdict(res));
    else say(res.pts[0] >= res.pts[1] ? "happy" : "think", `${verdict(res)} ${res.pts[0] >= res.pts[1] ? t.handWon : t.handLost}`);
  }

  /** The finished game whose final score was asked for (its last hand's sheet closes then). */
  const [finished, setFinished] = useState<Match | null>(null);
  function finishMatch(mm: Match) {
    if (finished === mm) return;
    setFinished(mm);
    const won = mm.winner === 0;
    const md = modeRef.current as "easy" | "medium" | "hard";
    const r = finishVs("pinochle", md, won ? "won" : "lost", profile, coached.current);
    setProfile(r.profile);
    setTally(r.tally);
    say(won ? "win" : "lost", won ? pick(t.quips.win) : pick(t.quips.oops));
    const show = () =>
      setEnd({
        result: won ? "won" : "lost",
        title: won ? t.endWin : t.endLose,
        body: won ? t.endWinBody(mm.handNo) : t.endLoseBody(mm.handNo),
        cells: [
          { label: t.us, value: String(mm.score[0]) },
          { label: t.them, value: String(mm.score[1]) },
          { label: t.hands, value: String(mm.handNo) },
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
      setTimeout(show, ms(900));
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
    if (b !== PASS) say("happy", t.bidSaid(t.names[0], b));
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

  /** Everyone has looked at the melds: on to the tricks. */
  const meldDone = () => {
    unlock();
    if (online) {
      if (!og || og.phase !== "meld" || og.ready[me] || revealing) return;
      table.send({ t: "move", m: { ready: true } });
      return;
    }
    const cur = mRef.current;
    if (!cur || cur.phase !== "meld") return;
    sfx.tap();
    apply(startPlay(cur));
  };

  const myLegal = useMemo(() => {
    if (online) {
      if (!og || og.phase !== "play" || og.turn !== me) return [] as Card[];
      const d = replay(og.log, og.log.length);
      return legalFor(og.hand, d.trick, d.trump);
    }
    if (!m || m.phase !== "play" || m.turn !== 0) return [] as Card[];
    return legalFor(m.hands[0], m.trick, m.trump);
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
    if (!d.trick.length) return;
    const tr = d.trump ?? 0;
    const led = suitOf(d.trick[0].c);
    const win = d.trick[winningIndex(d.trick, d.trump)].c;
    if (hand.some((x) => suitOf(x) === led)) {
      if (suitOf(card) !== led) return say("nervous", t.mustFollow(t.suits[led]));
      return say("nervous", t.mustHead(cardText(win)));
    }
    if (suitOf(card) !== tr) return say("nervous", t.mustTrump(t.suits[led]));
    say("nervous", t.mustOver(cardText(win)));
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

  // a player left mid-game and a bot took their seat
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
  const auctionDone = d.high > 0 && d.bids.filter((b) => b !== PASS).length === 1;
  const onlinePhase = (g: OnlineGame): Match["phase"] => {
    if (!revealing) return g.phase;
    if (d.plays > 0) return "play";
    if (d.trump !== null) return g.phase === "meld" ? "meld" : "play";
    return auctionDone || d.high === MAX_BID ? "trump" : "bid";
  };
  const phase: Match["phase"] | null = online ? (og ? onlinePhase(og) : null) : (m?.phase ?? null);
  const turn = online ? (og && !revealing ? og.turn : null) : m && acting(m.phase) ? m.turn : null;
  const trump = d.trump;
  const melds: Meld[][] = (online ? og?.melds : m?.melds) ?? [[], [], [], []];
  const showMelds = trump !== null && (phase === "meld" || phase === "play" || phase === "between" || phase === "over");
  const hand: Card[] = useMemo(() => {
    if (!online) return sortHand(m?.hands[0] ?? [], m?.trump ?? null);
    if (!og) return [];
    const later_ = og.log.slice(shown).filter((e): e is Extract<Ev, { t: "play" }> => e.t === "play" && e.s === me).map((e) => e.c);
    return sortHand([...og.hand, ...later_], trump);
  }, [online, m, og, shown, me, trump]);
  const counts = online ? [0, 1, 2, 3].map((k) => (og ? 12 - d.played[k] : 0)) : (m?.hands.map((h) => h.length) ?? [12, 12, 12, 12]);
  // totals: while a hand is being revealed, the score before it
  const score: [number, number] = online
    ? og
      ? revealing && og.last && (og.phase === "between" || og.phase === "over")
        ? [og.score[0] - og.last.pts[0], og.score[1] - og.last.pts[1]]
        : og.score
      : [0, 0]
    : (m?.score ?? [0, 0]);
  const target = online ? (og?.target ?? 1000) : (m?.rules.target ?? rules.target);
  const tableTrick = d.trick.length ? d.trick : d.justDone && d.last && sweep !== "gone" ? d.last.trick : [];
  const trickWinner = !d.trick.length && d.justDone && d.last ? d.last.w : null;
  const canAct = online ? onlineLive && !revealing && turn === me : myTurnOffline;
  const bidding = canAct && phase === "bid";
  const naming = canAct && phase === "trump";
  const dealer = online ? (og?.dealer ?? 0) : (m?.dealer ?? 0);
  const forcedNow = bidding && !canPass({ bids: d.bids, high: d.high, dealer }, me);
  const lo = minNext(d.high);

  // a fresh bid turn starts at the lowest bid allowed
  useEffect(() => {
    if (bidding) setBidVal(lo);
  }, [bidding, lo]);

  // Teach me: the suggested bid, trump or card, and why
  const lesson = useMemo(() => {
    if (teachFor !== m || online || !m || !myTurnOffline || setup) return null;
    if (m.phase === "bid") {
      const sb = suggestBid(m, 0);
      const w = sb.why;
      const text =
        w.kind === "pass"
          ? t.teach.pass(w.limit, t.suits[w.trump], w.meld)
          : w.kind === "partner"
            ? t.teach.partner(t.names[2])
            : w.kind === "forced"
              ? t.teach.forced(w.n, t.suits[w.trump], w.meld)
              : t.teach.bid(w.n, t.suits[w.trump], w.meld, w.tricks, w.limit);
      return { bid: sb.b, suit: null as number | null, card: null as Card | null, text };
    }
    if (m.phase === "trump") {
      const bt = botTrump(m, 0, "hard");
      const len = m.hands[0].filter((x) => suitOf(x) === bt.suit).length;
      return { bid: null as number | null, suit: bt.suit, card: null as Card | null, text: t.teach.trump(t.suits[bt.suit], bt.meld, len) };
    }
    const r = mulberry32(seedRef.current ^ (m.log.length * 7919));
    const hp = hardPlay(m, 0, r);
    const why = explain(m, 0, hp.c);
    const led = m.trick.length ? suitOf(m.trick[0].c) : suitOf(hp.c);
    const top = m.trick.length ? m.trick[winningIndex(m.trick, m.trump)].c : hp.c;
    const text = t.teach.play[why](cardText(hp.c), t.suits[why === "discard" || why === "trump" || why === "mustTrump" ? led : suitOf(hp.c)], cardText(top), t.names[2]);
    return { bid: null as number | null, suit: null as number | null, card: hp.c, text };
  }, [teachFor, online, m, myTurnOffline, setup, t]);
  useEffect(() => {
    if (!lesson) return;
    say("think", lesson.text);
    if (lesson.bid) setBidVal(lesson.bid);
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
  const modes = [{ id: "easy", label: c.easy }, { id: "medium", label: c.medium }, { id: "hard", label: c.hard }, ...onlineMode(table, embedded, "online", o.online)];

  const meldOf = (seat: number) => meldTotal(melds[seat] ?? []);
  const chip = (seat: number) => {
    if (phase === "bid" || (phase === "trump" && d.bidder !== seat)) {
      const b = d.bids[seat];
      if (b === null) return phase === "bid" && turn === seat ? "…" : "";
      return b === PASS ? t.pass : String(b);
    }
    if (phase === "trump") return `${t.bidLabel} ${d.high}`;
    if (showMelds) return t.meldChip(meldOf(seat));
    return "";
  };
  const avatar = (seat: number) => {
    if (!online) return <TokenArt char={CHAR[seat]} />;
    const p = view?.seats[seat];
    if (seat >= (og?.size ?? 4) || p?.bot) return <TokenArt char={CHAR[rel(seat)] || 1} />;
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
          <b>{nameOf(seat)}</b>
          <small className={`${s.chip} ${d.bidder === seat && phase !== "bid" ? s.bidderMark : ""}`}>{chip(seat) || " "}</small>
        </span>
        {r !== 0 && (
          <span className={s.backs} aria-label={`${counts[seat]}`}>
            {Array.from({ length: Math.min(4, Math.ceil(counts[seat] / 3)) }, (_, k) => (
              <i key={k} style={sponsorBack ? { backgroundImage: `url(${sponsorBack})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined} />
            ))}
          </span>
        )}
      </div>
    );
  };

  const summary = (online ? (og && !revealing && (og.phase === "between" || og.phase === "over") ? og.last : null) : m && (m.phase === "between" || (m.phase === "over" && finished !== m)) && sweep === "gone" ? m.last : null) as HandResult | null;
  const [summaryOpen, setSummaryOpen] = useState(false);
  useEffect(() => {
    if (!summary) {
      setSummaryOpen(false);
      return;
    }
    const id = window.setTimeout(() => setSummaryOpen(true), ms(500));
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
  const bidTeam = d.bidder !== null ? team(d.bidder) : null;
  /** This hand so far: each side's meld plus the counters it has taken. */
  const handSoFar = (tm: number) => teamMeld(melds, tm) + d.counters[tm];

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

  const tallyBadge =
    trump !== null && (phase === "play" || phase === "meld") && bidTeam !== null ? (
      <div className={s.tally} aria-label={t.thisHand}>
        <small>{t.thisHand}</small>
        {[myTeam, 1 - myTeam].map((tm) => (
          <span key={tm} className={tm === myTeam ? s.tallyUs : s.tallyThem}>
            {sideName(tm)} <b>{handSoFar(tm)}</b>
            {tm === bidTeam && <i>/{d.high}</i>}
          </span>
        ))}
      </div>
    ) : null;

  /** The melds laid on the table: each side, each player, what they showed. */
  const meldPanel =
    showMelds && phase === "meld" && trump !== null && d.bidder !== null && !end ? (
      <div className={`${s.layer} ${s.meldLayer}`}>
        <div className={`${s.panel} ${s.meldPanel}`} role="dialog" aria-label={t.meldTitle}>
          <h2>
            {t.meldTitle}
            <span className={`${s.meldTrump} ${isRedSuit(trump) ? s.suitRed : s.suitBlack}`} aria-label={`${t.trumpLabel}: ${t.suits[trump]}`}>
              <SuitIcon suit={trump} />
            </span>
          </h2>
          <p className={s.meldLine}>{t.meldLine(nameOf(d.bidder), d.high, t.suits[trump])}</p>
          {[myTeam, 1 - myTeam].map((tm) => {
            const tot = teamMeld(melds, tm);
            const seats = tm === myTeam ? [me, partnerOf(me)] : [(me + 1) % 4, (me + 3) % 4];
            return (
              <section key={tm} className={`${s.meldTeam} ${tm === myTeam ? s.ours : s.theirs}`}>
                <header>
                  <b>{sideName(tm)}</b>
                  <span className={s.meldSum}>{tot}</span>
                  {tm === bidTeam && <small>{tot >= d.high ? t.covered : t.needs(d.high - tot)}</small>}
                </header>
                {seats.map((seat) => {
                  const ms_ = melds[seat] ?? [];
                  return (
                    <div key={seat} className={s.meldRow}>
                      <span className={s.meldWho}>
                        <span className={s.meldFace}>{avatar(seat)}</span>
                        <span>
                          {nameOf(seat)}
                          <b>{meldTotal(ms_)}</b>
                        </span>
                      </span>
                      <span className={s.meldBody}>
                        {ms_.length ? (
                          <>
                            <span className={s.meldTags}>
                              {ms_.map((x, k) => (
                                <span key={k} className={s.meldTag}>
                                  {t.meldNames[x.k](x.n, x.suit === null ? "" : `${SUIT_GLYPH[x.suit]}\uFE0E`)} <b>{x.pts}</b>
                                </span>
                              ))}
                            </span>
                            <span className={s.meldCards} aria-label={meldCards(ms_).map(cardText).join(" ")}>
                              {meldCards(ms_).map((cd) => (
                                <MiniCard key={cd} c={cd} />
                              ))}
                            </span>
                          </>
                        ) : (
                          <span className={s.meldNone}>{t.meldNone}</span>
                        )}
                      </span>
                    </div>
                  );
                })}
              </section>
            );
          })}
          {online ? (
            myReady ? (
              <p className={s.wait}>{t.waitingFor(og?.ready.filter((x) => !x).length ?? 0)}</p>
            ) : (
              <button type="button" className={s.go} onClick={meldDone} disabled={revealing} autoFocus>
                {t.readyBtn}
              </button>
            )
          ) : (
            <button type="button" className={s.go} onClick={meldDone} autoFocus>
              {t.playBtn}
            </button>
          )}
        </div>
      </div>
    ) : null;

  const stepBid = (dir: number) => {
    sfx.tap();
    setBidVal((x) => Math.max(lo, Math.min(MAX_BID, x + dir)));
  };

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
          <Stat label={t.to(target)}>
            <span className={s.bagStat}>
              <small>{t.goal}</small>
              <b>{target}</b>
            </span>
          </Stat>
          {mode !== "online" && (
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
              {t.hand(handNo)} · {t.to(target)}
            </span>
            <button type="button" className={s.ctl} onClick={() => chooseMode(mode)}>
              {t.newGame}
            </button>
          </div>
        )
      }
      overlay={
        online ? (
          end ? null : (
            <OnlineOverlay table={table} locale={locale} game="pinochle" />
          )
        ) : setup ? (
          <div className={s.layer}>
            <div className={`${s.panel} ${s.setup}`} role="dialog" aria-label={t.setupTitle}>
              <h2>{t.setupTitle}</h2>
              <p>{t.setupBody}</p>
              <div className={s.lengths} role="group" aria-label={t.setupTitle}>
                {TARGETS.map((x) => (
                  <button
                    key={x}
                    type="button"
                    aria-pressed={rules.target === x}
                    className={s.lenBtn}
                    onClick={() => {
                      const r = { target: x };
                      setRules(r);
                      store(RULES, r);
                      sfx.tap();
                    }}
                  >
                    {x === TARGET ? t.full : t.quick}
                  </button>
                ))}
              </div>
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
              {contractBadge}
              {tallyBadge}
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
                {(phase === "bid" || phase === "trump") && !bidding && !naming && !tableTrick.length && (
                  <span className={s.centerNote}>{phase === "trump" && d.bidder !== null ? t.choosing(nameOf(d.bidder)) : turn !== null ? t.bidding(nameOf(turn)) : t.bidLabel}</span>
                )}
                {bidding && (
                  <div className={`${s.panel} ${s.bidPanel}`} role="group" aria-label={t.bidTitle}>
                    <p className={s.bidTitle}>
                      <b>{t.bidTitle}</b> {forcedNow ? t.forced : d.high > 0 && d.bidder !== null ? t.bidOver(d.high, nameOf(d.bidder)) : t.bidOpen}
                    </p>
                    <div className={s.stepper}>
                      <button type="button" className={s.stepBtn} onClick={() => stepBid(-BID_STEP)} disabled={bidVal <= lo} aria-label={t.less}>
                        −
                      </button>
                      <output className={s.bidValue} aria-live="polite">
                        {bidVal}
                      </output>
                      <button type="button" className={s.stepBtn} onClick={() => stepBid(BID_STEP)} disabled={bidVal >= MAX_BID} aria-label={t.more}>
                        +
                      </button>
                      <button type="button" className={`${s.stepBtn} ${s.stepWide}`} onClick={() => stepBid(5 * BID_STEP)} disabled={bidVal >= MAX_BID}>
                        +50
                      </button>
                    </div>
                    <div className={s.bidRow}>
                      <button type="button" className={`${s.passBtn} ${lesson?.bid === PASS ? s.hinted : ""}`} disabled={forcedNow} onClick={() => placeBid(PASS)}>
                        {t.pass}
                      </button>
                      <button type="button" className={`${s.bidGo} ${lesson?.bid && lesson.bid === bidVal ? s.hinted : ""}`} onClick={() => placeBid(bidVal)}>
                        {t.bidBtn(bidVal)}
                      </button>
                    </div>
                  </div>
                )}
                {naming && (
                  <div className={`${s.panel} ${s.bidPanel}`} role="group" aria-label={t.trumpTitle}>
                    <p className={s.bidTitle}>
                      <b>{t.trumpTitle}</b> {t.trumpBody(d.high)}
                    </p>
                    <div className={s.trumpRow}>
                      {[0, 1, 3, 2].map((su) => (
                        <button key={su} type="button" className={`${s.trumpBtn} ${isRedSuit(su) ? s.suitRed : s.suitBlack} ${lesson?.suit === su ? s.hinted : ""}`} onClick={() => pickTrump(su)} aria-label={`${t.suits[su]}: ${t.meldIf(meldPoints(hand, su))}`}>
                          <SuitIcon suit={su} />
                          <span>{t.suits[su]}</span>
                          <small>{t.meldIf(meldPoints(hand, su))}</small>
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
                    className={`${s.hcard} ${isRedSuit(suitOf(card)) ? s.red : s.black} ${ok ? "" : s.dim} ${up ? s.raised : ""} ${lesson?.card === card ? s.hinted : ""} ${shake === card ? s.shake : ""}`}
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
        {meldPanel}
        {summary && summaryOpen && !end && (
          <div className={s.layer}>
            <div className={`${s.panel} ${s.summary}`} role="dialog" aria-label={t.hand(handNo)}>
              <h2>{t.hand(handNo)}</h2>
              <p className={`${s.verdict} ${team(summary.bidder) === myTeam ? (summary.made ? s.verdictUp : s.verdictDown) : summary.made ? s.verdictDown : s.verdictUp}`}>
                {verdict(summary)}{" "}
                <span className={isRedSuit(summary.trump) ? s.suitRed : ""} aria-label={`${t.trumpLabel}: ${t.suits[summary.trump]}`}>
                  {SUIT_GLYPH[summary.trump]}︎
                </span>
              </p>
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
                      [t.bid, (k: number) => (team(summary.bidder) === k ? String(summary.bid) : "—"), ""],
                      [t.meld, (k: number) => (summary.kept[k] ? String(summary.meld[k]) : `0 (${summary.meld[k]})`), ""],
                      [t.counters, (k: number) => String(summary.counters[k]), ""],
                      [t.handPts, (k: number) => `${summary.pts[k] > 0 ? "+" : ""}${summary.pts[k]}`, s.handRow],
                      [t.total, (k: number) => String(summary.score[k]), s.totalRow],
                    ] as [string, (k: number) => string, string][]
                  ).map(([label, f, cls]) => (
                    <tr key={label} className={cls}>
                      <th>{label}</th>
                      {[myTeam, 1 - myTeam].map((k) => (
                        <td key={k} className={label === t.handPts && summary.pts[k] < 0 ? s.neg : ""}>
                          {f(k)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <ul className={s.notes}>
                {[myTeam, 1 - myTeam].map((k) => (
                  <li key={k} className={k === myTeam ? s.noteUs : s.noteThem}>
                    {team(summary.bidder) === k && (summary.made ? t.madeNote(summary.meld[k] * (summary.kept[k] ? 1 : 0) + summary.counters[k], summary.bid) : t.setNote(summary.meld[k] * (summary.kept[k] ? 1 : 0) + summary.counters[k], summary.bid))}
                    {!summary.kept[k] && summary.meld[k] > 0 && <span> {t.noTrick(sideName(k))}</span>}
                    {summary.lastTrick === k && <span> {t.lastTrick(sideName(k))}</span>}
                  </li>
                ))}
              </ul>
              {online ? (
                og?.phase === "between" &&
                (myReady ? (
                  <p className={s.wait}>{t.waitingFor(og.ready.filter((x) => !x).length)}</p>
                ) : (
                  <button type="button" className={s.go} onClick={() => table.send({ t: "move", m: { next: true } })} autoFocus>
                    {t.nextHand}
                  </button>
                ))
              ) : (
                m &&
                (m.phase === "between" ? (
                  <button type="button" className={s.go} onClick={nextHandOffline} autoFocus>
                    {t.nextHand}
                  </button>
                ) : (
                  <button type="button" className={s.go} onClick={() => finishMatch(m)} autoFocus>
                    {t.finalBtn}
                  </button>
                ))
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
