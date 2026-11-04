"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { isRed, mulberry32, suitOf, type Card } from "../cards/cards";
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
  bid as doBid,
  botBid,
  botPlay,
  canBid,
  cardOf,
  decisionRand,
  explain,
  hardPlay,
  legalCards,
  newMatch,
  nextHand,
  partnerOf,
  play as doPlay,
  points,
  refusal,
  sortHand,
  suggestBid,
  team,
  winningIndex,
  type Annonce,
  type Ev,
  type HandResult,
  type Level,
  type Match,
  type Play,
  type Rules,
} from "./engine";
import { CardFace, CardView, SuitIcon, cardText } from "./BeloteCard";
import { beloteStrings } from "./strings";
import s from "./belote.module.css";

type Mode = "easy" | "medium" | "hard" | "online";
type Save = { mode: Mode; m: Match; seed: number; coached: boolean };

/** What the table server sends for a Belote game (tables/src/plugins/belote.ts). */
type OnlineGame = {
  size: number;
  hand: Card[];
  five: Card[];
  counts: number[];
  log: Ev[];
  turned: Card;
  round: 1 | 2;
  taker: number | null;
  trump: number | null;
  turn: number | null;
  phase: Match["phase"];
  dealer: number;
  handNo: number;
  passedOut: boolean;
  score: [number, number];
  litige: number;
  target: number;
  last: HandResult | null;
  ready: boolean[];
  winner: 0 | 1 | null;
  n: number;
};

const SAVE = "gl-belote-save";
const RULES = "gl-belote-rules";
const TARGETS = [500, 1000, 1500];
/** Seat → the pond friend sitting there: 0 you (star), 1 Pip, 2 Hops, 3 Shelly (Ludo's token faces). */
const CHAR = [0, 2, 1, 3];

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

/** Card sounds: a soft papery flick, a sharper one for a trump, and the trick gathered in. */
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
  call() {
    tone(660, 0.08, { type: "triangle", vol: 0.08 });
    setTimeout(() => tone(880, 0.12, { type: "triangle", vol: 0.08 }), 90);
  },
};

type Shown = { s: number; anns: Annonce[] };
/** Replay a deal's log up to `upto` events: the bidding, what's on the table, who has taken what. */
function replay(log: Ev[], upto: number) {
  const bids: (number | "pass" | null)[] = [null, null, null, null];
  let round: 1 | 2 = 1;
  let passes = 0;
  let taker: number | null = null;
  let trump: number | null = null;
  let takeAt = -1;
  const tricks = [0, 0];
  const pts = [0, 0];
  const played = [0, 0, 0, 0];
  let trick: Play[] = [];
  let last: { trick: Play[]; w: number } | null = null;
  const shows: Shown[] = [];
  for (let i = 0; i < Math.min(upto, log.length); i++) {
    const e = log[i];
    if (e.t === "bid") {
      if (e.suit === null) {
        bids[e.s] = "pass";
        passes++;
        if (passes === 4 && round === 1) {
          round = 2;
          passes = 0;
          bids.fill(null);
        }
      } else {
        bids[e.s] = e.suit;
        taker = e.s;
        trump = e.suit;
        takeAt = i;
      }
      continue;
    }
    if (e.t === "show") {
      shows.push({ s: e.s, anns: e.anns });
      continue;
    }
    trick = [...trick, { s: e.s, c: e.c }];
    played[e.s]++;
    if (trick.length === 4) {
      const w = trick[winningIndex(trick, trump ?? 0)].s;
      tricks[team(w)]++;
      pts[team(w)] += trick.reduce((a, p) => a + points(p.c, trump), 0);
      last = { trick, w };
      trick = [];
    }
  }
  let k = Math.min(upto, log.length) - 1;
  while (k >= 0 && log[k].t === "show") k--;
  const prev = k >= 0 ? log[k] : null;
  return { bids, round, taker, trump, takeAt, tricks, pts, played, trick, last, shows, justDone: !!prev && prev.t === "play" && trick.length === 0 && !!last };
}

export function Belote({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const t = beloteStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();

  const [mode, setModeState] = useState<Mode>("easy");
  const [m, setMState] = useState<Match | null>(null);
  const [rules, setRules] = useState<Rules>({ target: 1000, annonces: false });
  const [setup, setSetup] = useState(false);
  const [sel, setSel] = useState<Card | null>(null);
  const [sweep, setSweep] = useState<"show" | "sweeping" | "gone">("gone");
  /** The turned card flying to the taker: "show" in the middle, "go" on its way. */
  const [deliver, setDeliver] = useState<{ card: Card; to: number; step: "show" | "go" } | null>(null);
  /** A call said at a seat (belote, rebelote, an annonce), shown as a bubble for a moment. */
  const [callout, setCallout] = useState<{ seat: number; text: string; key: number } | null>(null);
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
  const timers = useRef<number[]>([]);
  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const center = useRef<HTMLDivElement>(null);
  const seatEls = useRef<(HTMLDivElement | null)[]>([null, null, null, null]);
  const { classic, toggle: toggleClassic, cascade, live: classicLive } = useClassicCards("belote");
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
    game: "belote",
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
    game: "belote",
    active: online,
    profile,
    setProfile: (p) => {
      setProfile(p);
      setTally(readTally("belote-online"));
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
    if (r && typeof r.target === "number") setRules({ target: TARGETS.includes(r.target) ? r.target : 1000, annonces: r.annonces === true });
    const onVis = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      setTally(readTally("belote-online"));
      say("idle", o.pickTitle);
      void table.join(code.toUpperCase());
    } else {
      const sv = store<Save>(SAVE);
      if (sv && sv.m?.hands && sv.m.five && sv.mode !== "online") {
        setMode(sv.mode);
        seedRef.current = sv.seed;
        coached.current = sv.coached;
        setTally(readTally(`belote-${sv.mode}`));
        setM(sv.m);
        say("happy", t.resume);
      } else {
        setTally(readTally("belote-easy"));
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
    setDeliver(null);
    cascade.current?.clear();
    coached.current = false;
    seedRef.current = (Math.random() * 2 ** 31) >>> 0;
    const fresh = newMatch(r, mulberry32(seedRef.current), 3);
    setM(fresh);
    setTally(readTally(`belote-${md}`));
    sfx.flag();
    cardSfx.gather();
    later(600, () => mRef.current === fresh && prompt(fresh));
  };

  function chooseMode(md: Mode) {
    clearTimers();
    setEnd(null);
    setSel(null);
    setDeliver(null);
    setMode(md);
    if (md === "online") {
      setM(null);
      setSetup(false);
      setTally(readTally("belote-online"));
      table.setProblem(null);
      say("idle", o.pickTitle);
      return;
    }
    store(SAVE, null);
    setM(null);
    setTally(readTally(`belote-${md}`));
    setSetup(true);
    say("idle", t.setupBody);
  }

  // save the game as it goes
  useEffect(() => {
    if (!m || mode === "online") return;
    if (m.phase === "over") store(SAVE, null);
    else store<Save>(SAVE, { mode, m, seed: seedRef.current, coached: coached.current });
  }, [m, mode]);

  // ---- what happened: sounds, sparkles and Hops' comments --------------------------------------------
  const me = online ? (view?.you ?? 0) : 0;
  const rel = (seat: number) => (seat - me + 4) % 4;
  const size_ = online ? (og?.size ?? 4) : 4;
  const nameOf = (seat: number) => {
    if (!online) return t.names[seat];
    if (seat === me) return o.you;
    if (seat >= size_) return o.hop;
    return round.nameOf(seat) || "…";
  };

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

  const annText = (anns: Annonce[]) => anns.map((a) => `${t.ann[a.k]} (${a.cards.map(cardText).join(" ")})`).join(", ");
  const call = (seat: number, text: string) => {
    setCallout({ seat, text, key: Date.now() + seat });
    later(1700, () => setCallout((x) => (x && x.seat === seat && x.text === text ? null : x)));
  };

  /** One event just happened (offline, or revealed from the table's log). */
  const announce = (log: Ev[], i: number, quiet = false) => {
    const e = log[i];
    if (!e) return;
    const before = replay(log, i);
    const after = replay(log, i + 1);
    if (e.t === "bid") {
      if (e.suit === null) {
        sfx.tap();
        if (!quiet && e.s !== me) say("think", t.passSaid(nameOf(e.s)));
        if (before.round === 1 && after.round === 2) later(500, () => say("think", t.secondRound));
        return;
      }
      sfx.pop(6);
      haptic(10);
      say(team(e.s) === team(me) ? "happy" : "think", e.s === me ? t.youTake(t.suit1[e.suit]) : t.tookSaid(nameOf(e.s), t.suit1[e.suit]));
      // the turned card goes to the taker, the rest of the deal follows
      setDeliver({ card: turnedNow(), to: e.s, step: "show" });
      later(60, () => setDeliver((d) => (d ? { ...d, step: "go" } : d)));
      later(700, () => setDeliver(null));
      later(380, () => cardSfx.gather());
      return;
    }
    if (e.t === "show") {
      sfx.pop(7);
      say(team(e.s) === team(me) ? "happy" : "think", t.annShown(nameOf(e.s), annText(e.anns), e.anns.reduce((a, x) => a + x.pts, 0)));
      call(e.s, `+${e.anns.reduce((a, x) => a + x.pts, 0)}`);
      return;
    }
    const trump = after.trump;
    const ledSuit = before.trick.length ? suitOf(before.trick[0].c) : null;
    if (ledSuit !== null && suitOf(e.c) === trump && ledSuit !== trump) cardSfx.trump();
    else cardSfx.flick();
    if (e.s === me) haptic(6);
    if (e.bel) {
      cardSfx.call();
      call(e.s, e.bel === 1 ? t.belote : t.rebelote);
      if (!quiet) say(team(e.s) === team(me) ? "happy" : "nervous", t.said(nameOf(e.s), e.bel === 1 ? t.belote : t.rebelote));
    } else if (e.ann?.length) {
      cardSfx.call();
      const what = e.ann.map((k) => t.ann[k]).join(" + ");
      call(e.s, `${what}!`);
      if (!quiet) say("think", t.annSaid(nameOf(e.s), what));
    }
    if (after.justDone && after.last) {
      const w = after.last.w;
      const mine = team(w) === team(me);
      later(380, () => {
        cardSfx.gather();
        if (mine) sfx.pop(6);
        sparkAt(w, false);
      });
      if (!quiet && !e.bel && !e.ann?.length) {
        if (w === me) say("happy", Math.random() < 0.5 ? t.youTook : pick(t.quips.hopNice));
        else if (w === partnerOf(me)) say("happy", t.hopTook);
        else say("think", t.theyTook(nameOf(w)));
      }
    }
  };
  /** The turned card of the deal on screen (for the take animation). */
  const turnedNow = () => (online ? (og?.turned ?? 0) : (mRef.current?.turned ?? 0));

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
    const trickJustDone = !!lastEv && lastEv.t !== "bid" && m.trick.length === 0;
    const justTaken = !!lastEv && lastEv.t === "bid" && lastEv.suit !== null;
    // a call (belote, an annonce) or a thrown-in deal stays in Hops' bubble a moment
    const called = !!lastEv && lastEv.t === "play" && (!!lastEv.bel || !!lastEv.ann?.length);
    const thrownIn = m.passedOut && !m.log.length;
    const annShown = !!lastEv && lastEv.t === "show";
    const delay = m.phase === "bid" ? (thrownIn ? 1600 : 800) : justTaken ? 1100 : annShown ? 2300 : trickJustDone ? 1150 : 620;
    const id = window.setTimeout(() => {
      const cur = mRef.current;
      if (!cur || cur !== m) return;
      const seat = cur.turn;
      const lv = levels(modeRef.current)[seat];
      const r = decisionRand(seedRef.current, cur, seat);
      let next: Match | null;
      if (cur.phase === "bid") next = doBid(cur, seat, botBid(cur, seat, lv, r).suit, mulberry32(seedRef.current + cur.handNo * 101 + 7));
      else next = doPlay(cur, seat, (lv === "hard" ? hardPlay(cur, seat, r) : botPlay(cur, seat, lv, r)).c);
      if (next) apply(next);
    }, delay);
    if (!(trickJustDone && m.phase === "play") && !justTaken && !called && !thrownIn) say("think", m.phase === "bid" ? t.bidding(t.names[m.turn]) : t.thinking(t.names[m.turn]));
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [m, online, setup, end, visible]);

  /** Apply the next state (offline): comments, sounds, the trick sweep, the end of a deal. */
  function apply(next: Match) {
    const prev = mRef.current;
    if (prev && next.handNo !== prev.handNo && next.passedOut) {
      // everyone passed twice: the cards are thrown in and dealt again
      setM(next);
      setSel(null);
      say("think", t.allPassed);
      cardSfx.gather();
      later(900, () => mRef.current === next && prompt(next));
      return;
    }
    const i = next.log.length - 1;
    setM(next);
    setSel(null);
    // a show event follows the play that ended the first trick: announce both
    let first = i;
    while (first > 0 && next.log[first].t === "show") first--;
    for (let k = first; k <= i; k++) {
      const kk = k;
      if (kk === first) announce(next.log, kk);
      else later(900 + (kk - first) * 700, () => announce(next.log, kk));
    }
    const ev = next.log[first];
    if (ev?.t === "play" && next.trick.length === 0) {
      setSweep("show");
      later(950, () => setSweep("sweeping"));
      later(1300, () => setSweep("gone"));
    } else if (ev?.t === "play") setSweep("gone");
    if (prev?.phase === "bid" && next.phase === "play") later(900, () => mRef.current === next && prompt(next));
    else if (next.phase === "play" && next.turn === 0 && next.trick.length !== 0) prompt(next);
    else if (next.phase === "play" && next.turn === 0) later(900, () => mRef.current === next && prompt(next));
    else if (next.phase === "bid" && next.turn === 0) later(500, () => mRef.current === next && prompt(next));
    if (next.phase === "between" || next.phase === "over") later(1200, () => handOver(next));
  }

  /** Hops' word on a finished deal. */
  const handComment = (res: HandResult, myT: number) => {
    const takers = team(res.taker);
    if (res.capot !== null) return { mood: (res.capot === myT ? "win" : "nervous") as Mood, text: pick(res.capot === myT ? t.quips.capotUs : t.quips.capotThem) };
    if (res.dedans) return { mood: (takers === myT ? "nervous" : "happy") as Mood, text: pick(takers === myT ? t.quips.dedansUs : t.quips.dedansThem) };
    if (res.litige) return { mood: "think" as Mood, text: t.litige(res.card[takers] + res.ann[takers]) };
    const good = res.pts[myT] >= res.pts[1 - myT];
    return { mood: (good ? "happy" : "think") as Mood, text: good ? t.handWon : t.handLost };
  };

  function handOver(mm: Match) {
    if (mRef.current !== mm) return;
    const res = mm.last!;
    if (res.capot === 0 || (res.dedans && team(res.taker) === 1)) particles.current?.fireworks();
    if (mm.phase === "over") return finishMatch(mm);
    const h = handComment(res, 0);
    say(h.mood, h.text);
  }

  function finishMatch(mm: Match) {
    const won = mm.winner === 0;
    const md = modeRef.current as "easy" | "medium" | "hard";
    const r = finishVs("belote", md, won ? "won" : "lost", profile, coached.current);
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

  /** Where the classic win launches its cards from: one pile per suit, at the four trick spots. */
  const winTable = () => {
    const board = center.current;
    const w = board?.clientWidth ?? 200;
    const h = board?.clientHeight ?? 160;
    const piles: BoardPile[] = [0, 1, 2, 3].map((k) => ({
      key: `found${k}`,
      x: w * [0.5, 0.75, 0.5, 0.25][k] - geo.tw / 2,
      y: h * [0.72, 0.5, 0.28, 0.5][k] - geo.th / 2,
      cards: [7, 8, 9, 10, 11, 12, 13, 1].map((r) => ({ id: cardOf(k, r), up: true })),
      slot: "foundation" as const,
    }));
    return { board, piles, cw: geo.tw, ch: geo.th };
  };

  // ---- the player's moves -------------------------------------------------------------------------
  const myTurnOffline = !online && !!m && m.turn === 0 && (m.phase === "bid" || m.phase === "play") && !setup && !end;
  const onlineLive = online && !!og && round.live;

  const placeBid = (suit: number | null) => {
    unlock();
    if (online) {
      if (!og || og.phase !== "bid" || og.turn !== me || revealing) return;
      table.send({ t: "move", m: suit === null ? { pass: true } : { take: suit } });
      return;
    }
    const cur = mRef.current;
    if (!cur || !myTurnOffline || cur.phase !== "bid" || !canBid(cur, 0, suit)) return;
    const next = doBid(cur, 0, suit, mulberry32(seedRef.current + cur.handNo * 101 + 7));
    if (!next) return;
    apply(next);
  };

  // ---- online: reveal the table's events one at a time --------------------------------------------
  const [shown, setShown] = useState(0);
  const shownKey = useRef("");
  const revealing = online && !!og && shown < og.log.length;

  const myLegal = useMemo(() => {
    if (online) {
      if (!og || og.phase !== "play" || og.turn !== me || og.trump === null) return [] as Card[];
      const d = replay(og.log, og.log.length);
      return legalCards(og.hand, d.trick, og.trump, me);
    }
    if (!m || m.phase !== "play" || m.turn !== 0 || m.trump === null) return [] as Card[];
    return legalCards(m.hands[0], m.trick, m.trump, 0);
  }, [m, og, online, me]);

  const playCard = (card: Card) => {
    unlock();
    if (online) {
      if (!onlineLive || revealing || !og || og.turn !== me || og.phase !== "play") return;
      if (!myLegal.includes(card)) return refuse(card, og.hand, og.log);
      setSel(null);
      table.send({ t: "move", m: { card } });
      return;
    }
    const cur = mRef.current;
    if (!cur || !myTurnOffline || cur.phase !== "play") return;
    if (!myLegal.includes(card)) return refuse(card, cur.hands[0], cur.log);
    const next = doPlay(cur, 0, card);
    if (!next) return;
    apply(next);
  };

  const refuse = (card: Card, hand: Card[], log: Ev[]) => {
    sfx.unflag();
    haptic([10, 30, 10]);
    setShake(card);
    setTimeout(() => setShake(null), 380);
    const d = replay(log, log.length);
    if (d.trump === null || !d.trick.length) return;
    const why = refusal(hand, d.trick, d.trump, me, card);
    if (why) say("nervous", t.refuse[why](t.suits[suitOf(d.trick[0].c)]));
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
      // joining a deal already under way: show it as it is
      const start = first && og.log.length > 6 ? og.log.length : 0;
      setShown(start);
      setSweep("gone");
      setDeliver(null);
      setSel(null);
      if (start === 0 && og.handNo > 1) cardSfx.gather();
      if (og.passedOut && start === 0) say("think", t.allPassed);
      if (start === og.log.length) prompt({ phase: og.phase, turn: og.turn, trick: replay(og.log, og.log.length).trick, log: og.log });
      return;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, og?.n, view?.round]);
  useEffect(() => {
    if (!online || !og || shown >= og.log.length) return;
    const e = og.log[shown];
    const prev = replay(og.log, shown);
    const delay = shown === 0 ? (og.passedOut ? 1200 : 450) : prev.justDone ? 1150 : e.t === "show" ? 900 : e.t === "bid" ? 650 : 560;
    const id = window.setTimeout(() => {
      const n = shown + 1;
      setShown(n);
      announce(og.log, shown);
      const after = replay(og.log, n);
      if (e.t === "play" && after.justDone) {
        setSweep("show");
        later(950, () => setSweep("sweeping"));
        later(1300, () => setSweep("gone"));
      } else if (e.t === "play") setSweep("gone");
      if (n === og.log.length) later(after.justDone ? 1000 : 60, () => prompt({ phase: og.phase, turn: og.turn, trick: after.trick, log: og.log }));
    }, delay);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, shown, og?.n]);

  // the deal ended online: Hops' word on it once it's all shown
  const commented = useRef("");
  useEffect(() => {
    if (!online || !og || revealing || !og.last || (og.phase !== "between" && og.phase !== "over")) return;
    const key = `${view?.round}:${og.handNo}`;
    if (commented.current === key) return;
    commented.current = key;
    if (og.phase === "between") {
      const h = handComment(og.last, team(me));
      later(1300, () => say(h.mood, h.text));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, og?.n, revealing]);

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
  const phase: Match["phase"] | null = online ? (og ? (revealing ? (d.taker === null ? "bid" : "play") : og.phase) : null) : (m?.phase ?? null);
  const turn = online ? (og && !revealing ? og.turn : null) : m && (m.phase === "bid" || m.phase === "play") ? m.turn : null;
  const trump = d.trump;
  const turned = online ? (og?.turned ?? null) : (m?.turned ?? null);
  const hand: Card[] = useMemo(() => {
    if (!online) return m?.hands[0] ?? [];
    if (!og) return [];
    if (og.taker === null) return og.hand;
    // the take isn't shown yet: still the first five cards
    if (d.takeAt < 0) return og.five;
    const later_ = og.log.slice(shown).filter((e): e is Extract<Ev, { t: "play" }> => e.t === "play" && e.s === me).map((e) => e.c);
    return sortHand([...og.hand, ...later_], og.trump);
  }, [online, m, og, shown, me, d.takeAt]);
  const counts = online
    ? [0, 1, 2, 3].map((k) => (!og ? 0 : d.taker === null ? 5 : 8 - d.played[k]))
    : (m?.hands.map((h) => h.length) ?? [5, 5, 5, 5]);
  const score = online ? (og?.score ?? [0, 0]) : (m?.score ?? [0, 0]);
  const target = online ? (og?.target ?? 500) : (m?.rules.target ?? rules.target);
  const myTeam = team(me);
  const tableTrick = d.trick.length ? d.trick : d.justDone && d.last && sweep !== "gone" ? d.last.trick : [];
  const trickWinner = !d.trick.length && d.justDone && d.last ? d.last.w : null;
  const canAct = online ? onlineLive && !revealing && turn === me : myTurnOffline;
  const bidding = canAct && phase === "bid";
  const bidRound = online ? (revealing ? d.round : (og?.round ?? 1)) : (m?.round ?? 1);

  // Teach me: the suggested bid or card, and why
  const lesson = useMemo(() => {
    if (teachFor !== m || online || !m || !myTurnOffline || setup) return null;
    if (m.phase === "bid") {
      const sb = suggestBid(m, 0);
      const w = sb.why;
      const text = w.kind === "take" ? t.teach.take(t.suit1[w.suit], w.cards.map(cardText).join(" ")) : t.teach.pass[w.why](t.suit1[w.suit ?? suitOf(m.turned)]);
      return { bid: sb.suit === null ? -1 : sb.suit, card: null as Card | null, text };
    }
    const r = mulberry32(seedRef.current ^ (m.log.length * 7919));
    const hp = hardPlay(m, 0, r);
    const why = explain(m, 0, hp.c);
    const led = m.trick.length ? suitOf(m.trick[0].c) : suitOf(hp.c);
    const suitWord = why === "leadMaster" ? t.suit1[suitOf(hp.c)] : t.suits[why === "trump" || why === "discard" ? led : suitOf(hp.c)];
    const text = t.teach.play[why](cardText(hp.c), suitWord);
    return { bid: null as number | null, card: hp.c, text };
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
    const cw = Math.round(Math.max(54, Math.min(88, W / 5.2)));
    const tw = Math.round(Math.max(48, Math.min(72, W / 6.8)));
    return { phone, cw, ch: Math.round(cw * 1.4), tw, th: Math.round(tw * 1.4) };
  }, [W]);
  // cards that just arrived in the hand drop in from the deck (worked out while drawing, so they never flash in place first)
  const prevHand = useRef<Card[]>([]);
  const fresh = useRef<{ cards: Card[]; until: number }>({ cards: [], until: 0 });
  if (hand !== prevHand.current) {
    const added = hand.filter((x) => !prevHand.current.includes(x));
    if (added.length && added.length < 9) fresh.current = { cards: added, until: Date.now() + 700 };
    prevHand.current = hand;
  }
  const isFresh = (card: Card) => fresh.current.cards.includes(card) && Date.now() < fresh.current.until;
  const n = hand.length;
  const step = n > 1 ? Math.min(geo.cw * 0.74, (W - 8 - geo.cw) / (n - 1)) : 0;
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
    if (phase !== "play" || !canAct) return;
    const card = cardAt(e.clientX, e.currentTarget);
    if (card === null) return;
    if (e.pointerType === "mouse") {
      playCard(card);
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
    ...onlineMode(table, embedded, "online", o.online),
  ];

  const chip = (seat: number) => {
    const b = d.bids[seat];
    if (d.taker === seat && trump !== null)
      return (
        <span className={s.takerChip}>
          <SuitIcon suit={trump} className={`${s.chipSuit} ${trump === 1 || trump === 2 ? s.redSuit : ""}`} />
          {t.taker}
        </span>
      );
    if (phase !== "bid") return "";
    if (b === "pass") return t.passChip;
    if (b === null && turn === seat) return "…";
    return "";
  };
  const avatar = (seat: number) => {
    if (!online) return <TokenArt char={CHAR[seat]} />;
    const p = view?.seats[seat];
    if (seat >= size_ || p?.bot) return <TokenArt char={1} />;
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
          <small className={s.chip}>{chip(seat) || " "}</small>
        </span>
        {r !== 0 && (
          <span className={s.backs} aria-label={`${counts[seat]}`}>
            {Array.from({ length: Math.min(4, Math.ceil(counts[seat] / 2)) }, (_, k) => (
              <i key={k} />
            ))}
          </span>
        )}
        {callout && callout.seat === seat && (
          <span key={callout.key} className={s.callout} role="status">
            {callout.text}
          </span>
        )}
      </div>
    );
  };

  const summary = (online ? (og && !revealing && (og.phase === "between" || og.phase === "over") ? og.last : null) : m && m.phase === "between" && sweep === "gone" ? m.last : null) as HandResult | null;
  const [summaryOpen, setSummaryOpen] = useState(false);
  useEffect(() => {
    if (!summary) {
      setSummaryOpen(false);
      return;
    }
    const id = window.setTimeout(() => setSummaryOpen(true), 700);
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
  const suitClass = (x: number) => (x === 1 || x === 2 ? s.redSuit : s.blackSuit);
  const showDeck = phase === "bid" && turned !== null && !tableTrick.length;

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
          <Stat label={trump !== null ? `${t.trump}: ${t.suit1[trump]}` : t.trump}>
            <span className={s.trumpStat}>
              <small>{t.trump}</small>
              {trump !== null ? <SuitIcon suit={trump} className={`${s.trumpIcon} ${suitClass(trump)}`} /> : <b>–</b>}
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
              {m && m.litige > 0 && <> · {t.litige(m.litige).split("!")[0]}!</>}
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
            <OnlineOverlay table={table} locale={locale} game="belote" />
          )
        ) : setup ? (
          <div className={s.layer}>
            <div className={`${s.panel} ${s.setup}`} role="dialog" aria-label={t.setupTitle}>
              <h2>{t.setupTitle}</h2>
              <p>{t.setupBody}</p>
              <div className={s.lengths} role="group" aria-label={t.setupBody}>
                {TARGETS.map((x) => (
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
                    {t.lengths(x)}
                  </button>
                ))}
              </div>
              <label className={s.toggle}>
                <input
                  type="checkbox"
                  checked={rules.annonces}
                  onChange={(e) => {
                    const r = { ...rules, annonces: e.target.checked };
                    setRules(r);
                    store(RULES, r);
                  }}
                />
                <span>
                  <b>{t.annOpt}</b>
                  <small>{t.annOptBody}</small>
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
                {showDeck && !bidding && (
                  <div className={s.deck} aria-label={turned !== null ? cardText(turned) : undefined}>
                    <span className={`${s.card} ${s.back} ${s.talon}`}>{sponsorBack ? <span className={s.sponsorBack} style={{ backgroundImage: `url(${sponsorBack})` }} /> : <span className={s.backArt} />}</span>
                    {turned !== null && <CardView c={turned} classic={classic} className={s.turned} />}
                  </div>
                )}
                {deliver && <CardView c={deliver.card} classic={classic} className={`${s.tcard} ${s.deliver} ${deliver.step === "go" ? s[`to${rel(deliver.to)}`] : ""}`} />}
                {tableTrick.map((p, k) => {
                  const r = rel(p.s);
                  const won = trickWinner !== null;
                  return (
                    <CardView
                      key={`${p.c}`}
                      c={p.c}
                      classic={classic}
                      className={`${s.tcard} ${s[`from${r}`]} ${won && p.s === trickWinner ? s.winner : ""} ${won && sweep === "sweeping" ? s[`to${rel(trickWinner!)}`] : ""} ${trump !== null && suitOf(p.c) === trump ? s.trumpCard : ""}`}
                      style={{ zIndex: k + 1 }}
                    />
                  );
                })}
                {bidding && turned !== null && (
                  <div className={`${s.panel} ${s.bidPanel}`} role="group" aria-label={bidRound === 1 ? t.round1 : t.round2}>
                    <div className={s.bidHead}>
                      <CardView c={turned} classic={classic} className={s.miniCard} />
                      <p className={s.bidTitle}>
                        <b>{bidRound === 1 ? t.round1 : t.round2}</b> {bidRound === 1 ? t.round1Body(t.suit1[suitOf(turned)]) : t.round2Body}
                      </p>
                    </div>
                    <div className={s.bidRow}>
                      {bidRound === 1 ? (
                        <button type="button" className={`${s.bidBtn} ${s.bidMain} ${lesson?.bid === suitOf(turned) ? s.hinted : ""}`} onClick={() => placeBid(suitOf(turned))}>
                          {t.take} <SuitIcon suit={suitOf(turned)} className={s.btnSuit} />
                        </button>
                      ) : (
                        [0, 1, 2, 3]
                          .filter((x) => x !== suitOf(turned))
                          .map((x) => (
                            <button
                              key={x}
                              type="button"
                              className={`${s.bidBtn} ${s.suitBtn} ${suitClass(x)} ${lesson?.bid === x ? s.hinted : ""}`}
                              onClick={() => placeBid(x)}
                              aria-label={`${t.take}: ${t.suit1[x]}`}
                            >
                              <SuitIcon suit={x} className={s.btnSuitBig} />
                            </button>
                          ))
                      )}
                      <button type="button" className={`${s.bidBtn} ${s.passBtn} ${lesson?.bid === -1 ? s.hinted : ""}`} onClick={() => placeBid(null)}>
                        {t.pass}
                      </button>
                    </div>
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
              aria-label={t.yourPlay}
            >
              {hand.map((card, i) => {
                const ok = phase === "play" && canAct ? myLegal.includes(card) : true;
                const up = sel === card && phase === "play" && canAct;
                const isTrump = trump !== null && suitOf(card) === trump;
                return (
                  <button
                    key={card}
                    type="button"
                    tabIndex={phase === "play" && canAct && ok ? 0 : -1}
                    className={`${s.hcard} ${isRed(card) ? s.red : s.black} ${ok ? "" : s.dim} ${up ? s.raised : ""} ${lesson?.card === card ? s.hinted : ""} ${shake === card ? s.shake : ""} ${isTrump ? s.trumpCard : ""} ${isFresh(card) ? s.fresh : ""}`}
                    style={{ transform: `translate3d(${x0 + i * step}px, ${up ? 0 : 14}px, 0)`, zIndex: i + 1, animationDelay: isFresh(card) ? `${fresh.current.cards.indexOf(card) * 70}ms` : undefined }}
                    aria-label={`${cardText(card)}${isTrump ? ` (${t.trump})` : ""}`}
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
              <h2>
                {summary.capot !== null ? t.capot : summary.dedans ? t.dedans : t.hand(handNo)}
              </h2>
              <p className={s.sumSub}>
                {t.taker}: <b>{nameOf(summary.taker)}</b> <SuitIcon suit={summary.trump} className={`${s.chipSuit} ${suitClass(summary.trump)}`} />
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
                      [t.cards, (k: number) => String(summary.card[k])],
                      ...(summary.belote[0] + summary.belote[1] ? [[t.beloteRow, (k: number) => (summary.belote[k] ? `+${summary.belote[k]}` : "—")]] : []),
                      ...(summary.ann[0] + summary.ann[1] ? [[t.annRow, (k: number) => (summary.ann[k] ? `+${summary.ann[k]}` : "—")]] : []),
                      [t.dealPts, (k: number) => `+${summary.pts[k]}`],
                      [t.total, (k: number) => String(summary.score[k])],
                    ] as [string, (k: number) => string][]
                  ).map(([label, f]) => (
                    <tr key={label} className={label === t.total ? s.totalRow : undefined}>
                      <th>{label}</th>
                      <td>{f(myTeam)}</td>
                      <td>{f(1 - myTeam)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <ul className={s.notes}>
                {summary.made && summary.capot === null && <li className={team(summary.taker) === myTeam ? s.noteUs : s.noteThem}>{t.made}</li>}
                {summary.dedans && <li className={team(summary.taker) === myTeam ? s.noteThem : s.noteUs}>{t.dedansBody}</li>}
                {summary.capot !== null && <li className={summary.capot === myTeam ? s.noteUs : s.noteThem}>{t.capotBody(summary.capot === myTeam ? t.us : t.them)}</li>}
                {summary.litige && <li>{t.litige(summary.card[team(summary.taker)] + summary.ann[team(summary.taker)])}</li>}
                {summary.litigeIn && <li>{t.litigeIn(summary.litigeIn.team === myTeam ? t.us : t.them, summary.litigeIn.pts)}</li>}
                {summary.capot === null && <li className={s.noteSmall}>{t.dixDeDer}</li>}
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

