"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { RANKS, isRed, mulberry32, suitOf, type Card } from "../cards/cards";
import { celebrate } from "../cards/Cascade";
import { useTableSize } from "../cards/useTableSize";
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
  DEFAULT_RULES,
  bid as doBid,
  botBid,
  botPlay,
  canBid,
  decisionRand,
  legalCards,
  newMatch,
  nextHand,
  partnerOf,
  play as doPlay,
  refusal,
  sortHand,
  suggestBid,
  team,
  type Ev,
  type HandResult,
  type Level,
  type Match,
  type Play,
  type Roem,
  type Rules,
} from "./engine";
import { CardFace, CardView, NL_RANKS, RankCtx, SuitIcon, cardText } from "./KlaverCard";
import { klaverStrings } from "./strings";
import s from "./klaverjassen.module.css";

type Mode = "easy" | "medium" | "hard" | "online";
type Save = { mode: Mode; m: Match; seed: number; coached: boolean };

/** What the table server sends for a Klaverjassen game (tables/src/plugins/klaverjassen.ts). */
type OnlineGame = {
  size: number;
  hand: Card[];
  counts: number[];
  log: Ev[];
  proposed: number | null;
  round: 1 | 2;
  taker: number | null;
  trump: number | null;
  turn: number | null;
  phase: Match["phase"];
  dealer: number;
  handNo: number;
  score: [number, number];
  rules: Rules;
  last: HandResult | null;
  history: HandResult[];
  ready: boolean[];
  winner: 0 | 1 | null;
  n: number;
};

const RULES = "gl-klaverjassen-rules";
/** Seat → the friend sitting there: 0 you (star), 1 Pip, 2 Hops, 3 Shelly (Ludo's token faces). */
const CHAR = [0, 2, 1, 3];
/** Seat (relative to you) → where it sits: play goes to the left, so the next player is on your left. */
const POS = [0, 3, 2, 1];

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
const cleanRules = (r: Partial<Rules> | null): Rules => ({
  variant: r?.variant === "amsterdam" ? "amsterdam" : "rotterdam",
  deals: r?.deals === 8 ? 8 : 16,
  choose: r?.choose === "forced" ? "forced" : "draw",
});

/** Card sounds: a soft papery flick, a sharper one for a trump, the trick gathered in, a bell for roem. */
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
  roem() {
    tone(660, 0.08, { type: "triangle", vol: 0.08 });
    setTimeout(() => tone(880, 0.1, { type: "triangle", vol: 0.08 }), 90);
    setTimeout(() => tone(1320, 0.16, { type: "triangle", vol: 0.07 }), 180);
  },
};

/** Replay a deal's log up to `upto` events: the trump choice, what's on the table, who has taken what. */
function replay(log: Ev[], upto: number) {
  const bids: (number | "pass" | null)[] = [null, null, null, null];
  let round: 1 | 2 = 1;
  let passes = 0;
  let taker: number | null = null;
  let trump: number | null = null;
  const tricks = [0, 0];
  const played = [0, 0, 0, 0];
  let trick: Play[] = [];
  let last: { trick: Play[]; w: number; roem: Roem[] } | null = null;
  let justDone = false;
  for (let i = 0; i < Math.min(upto, log.length); i++) {
    const e = log[i];
    justDone = false;
    if (e.t === "bid") {
      if (e.suit === null) {
        bids[e.s] = "pass";
        if (++passes === 4) {
          round = 2;
          passes = 0;
        }
      } else {
        bids[e.s] = e.suit;
        taker = e.s;
        trump = e.suit;
      }
    } else if (e.t === "play") {
      trick = [...trick, { s: e.s, c: e.c }];
      played[e.s]++;
    } else {
      tricks[team(e.w)]++;
      last = { trick, w: e.w, roem: e.roem };
      trick = [];
      justDone = true;
    }
  }
  return { bids, round, taker, trump, tricks, played, trick, last, justDone };
}

/** `amsterdam`: the Amsterdam variation page, whose new games start with Amsterdam rules. */
export function Klaverjassen({ locale, amsterdam }: { locale: Locale; amsterdam?: boolean }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const t = klaverStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  // the Amsterdam page keeps its own game in progress
  const SAVE = amsterdam ? "gl-klaverjassen-ams-save" : "gl-klaverjassen-save";
  const ranks = locale === "nl" ? NL_RANKS : RANKS;
  const ct = (x: Card) => cardText(x, ranks);

  const [mode, setModeState] = useState<Mode>("easy");
  const [m, setMState] = useState<Match | null>(null);
  const [rules, setRules] = useState<Rules>(DEFAULT_RULES);
  const [setup, setSetup] = useState(false);
  const [sel, setSel] = useState<Card | null>(null);
  const [sweep, setSweep] = useState<"show" | "sweeping" | "gone">("gone");
  /** A bubble at a seat (roem), shown for a moment. */
  const [callout, setCallout] = useState<{ seat: number; text: string; key: number } | null>(null);
  const [teachFor, setTeachFor] = useState<unknown>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.setupBody);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [tally, setTally] = useState<Tally>({ w: 0, l: 0, d: 0 });
  const [end, setEnd] = useState<EndCard | null>(null);
  const [shake, setShake] = useState<Card | null>(null);
  const [visible, setVisible] = useState(true);
  const [padOpen, setPadOpen] = useState(false);

  const mRef = useRef<Match | null>(null);
  const modeRef = useRef<Mode>("easy");
  const seedRef = useRef(1);
  const coached = useRef(false);
  const timers = useRef<number[]>([]);
  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const seatEls = useRef<(HTMLDivElement | null)[]>([null, null, null, null]);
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
    game: "klaverjassen",
    locale,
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
    game: "klaverjassen",
    active: online,
    profile,
    setProfile: (p) => {
      setProfile(p);
      setTally(readTally("klaverjassen-online"));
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
    const saved = cleanRules(store<Rules>(RULES));
    setRules(amsterdam ? { ...saved, variant: "amsterdam" } : saved);
    const onVis = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      setTally(readTally("klaverjassen-online"));
      say("idle", o.pickTitle);
      void table.join(code.toUpperCase());
    } else {
      const sv = store<Save>(SAVE);
      if (sv && sv.m?.hands && sv.m.rules?.variant && sv.mode !== "online") {
        setMode(sv.mode);
        seedRef.current = sv.seed;
        coached.current = sv.coached;
        setTally(readTally(`klaverjassen-${sv.mode}`));
        setM(sv.m);
        say("happy", t.resume);
      } else {
        setTally(readTally("klaverjassen-easy"));
        setSetup(true);
      }
    }
    return () => {
      clearTimers();
      document.removeEventListener("visibilitychange", onVis);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const begin = (md: Mode, r: Rules = rules) => {
    unlock();
    clearTimers();
    setEnd(null);
    setSetup(false);
    setSel(null);
    setSweep("gone");
    coached.current = false;
    seedRef.current = (Math.random() * 2 ** 31) >>> 0;
    const fresh = newMatch(r, mulberry32(seedRef.current), 3);
    setM(fresh);
    setTally(readTally(`klaverjassen-${md}`));
    sfx.flag();
    cardSfx.gather();
    later(600, () => mRef.current === fresh && prompt(fresh));
  };

  function chooseMode(md: Mode) {
    clearTimers();
    setEnd(null);
    setSel(null);
    setMode(md);
    if (md === "online") {
      setM(null);
      setSetup(false);
      setTally(readTally("klaverjassen-online"));
      table.setProblem(null);
      say("idle", o.pickTitle);
      return;
    }
    store(SAVE, null);
    setM(null);
    setTally(readTally(`klaverjassen-${md}`));
    setSetup(true);
    say("idle", t.setupBody);
  }

  useEffect(() => {
    if (!m || mode === "online") return;
    if (m.phase === "over") store(SAVE, null);
    else store<Save>(SAVE, { mode, m, seed: seedRef.current, coached: coached.current });
  }, [m, mode, SAVE]);

  // ---- what happened: sounds, sparkles and Hops' comments --------------------------------------------
  const me = online ? (view?.you ?? 0) : 0;
  const rel = (seat: number) => (seat - me + 4) % 4;
  const pos = (seat: number) => POS[rel(seat)];
  const size_ = online ? (og?.size ?? 4) : 4;
  const nameOf = (seat: number) => {
    if (!online) return t.names[seat];
    if (seat === me) return o.you;
    if (seat >= size_) return o.hop;
    return round.nameOf(seat) || "…";
  };
  const teamName = (k: number) => (k === team(me) ? t.us : t.them);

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
  const call = (seat: number, text: string) => {
    setCallout({ seat, text, key: Date.now() + seat });
    later(1900, () => setCallout((x) => (x && x.seat === seat && x.text === text ? null : x)));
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
        if (before.round === 1 && after.round === 2) {
          const vh = (dealerNow() + 1) % 4;
          later(450, () => say("think", t.allPassed(nameOf(vh))));
        } else if (!quiet && e.s !== me) say("think", t.passSaid(nameOf(e.s)));
        return;
      }
      sfx.pop(6);
      haptic(10);
      say(team(e.s) === team(me) ? "happy" : "think", e.s === me ? t.youTake(t.suits[e.suit]) : t.tookSaid(nameOf(e.s), t.suits[e.suit]));
      later(300, () => cardSfx.gather());
      return;
    }
    if (e.t === "play") {
      const led = before.trick.length ? suitOf(before.trick[0].c) : null;
      if (led !== null && suitOf(e.c) === after.trump && led !== after.trump) cardSfx.trump();
      else cardSfx.flick();
      if (e.s === me) haptic(6);
      return;
    }
    // a trick was won
    const w = e.w;
    const mine = team(w) === team(me);
    const pts = e.roem.reduce((a, r) => a + r.pts, 0);
    later(120, () => {
      cardSfx.gather();
      if (mine) sfx.pop(6);
      sparkAt(w, pts > 0);
    });
    if (pts > 0) {
      cardSfx.roem();
      call(w, t.roemBubble(pts));
      if (!quiet) say(mine ? "happy" : "nervous", t.roemSaid(team(w) === team(me) ? t.us : t.them, e.roem.map((r) => t.roemKind[r.k]).join(" + "), pts));
    } else if (!quiet) {
      if (w === me) say("happy", Math.random() < 0.5 ? t.youTook : pick(t.quips.hopNice));
      else if (w === partnerOf(me)) say("happy", t.hopTook);
      else say("think", t.theyTook(nameOf(w)));
    }
  };
  const dealerNow = () => (online ? (og?.dealer ?? 0) : (mRef.current?.dealer ?? 0));

  const prompt = (mm: { phase: Match["phase"]; turn: number | null; trick: Play[]; round: 1 | 2 }, hold = false) => {
    if ((mm.phase !== "bid" && mm.phase !== "play") || mm.turn === null || hold) return;
    if (mm.turn === me) {
      if (mm.phase === "bid") say("idle", mm.round === 1 ? t.yourBid : t.round2Body);
      else say("idle", mm.trick.length ? t.yourPlay : t.yourLead);
    }
  };

  // ---- offline: bots take their turns -------------------------------------------------------------
  useEffect(() => {
    if (online || !m || setup || end || !visible) return;
    if (m.phase !== "bid" && m.phase !== "play") return;
    if (m.turn === 0) return;
    const lastEv = m.log[m.log.length - 1];
    const trickJustDone = !!lastEv && lastEv.t === "trick";
    const hadRoem = trickJustDone && lastEv.roem.length > 0;
    const justTaken = !!lastEv && lastEv.t === "bid" && lastEv.suit !== null;
    const delay = m.phase === "bid" ? 850 : justTaken ? 1100 : trickJustDone ? (hadRoem ? 1900 : 1150) : 620;
    const id = window.setTimeout(() => {
      const cur = mRef.current;
      if (!cur || cur !== m) return;
      const seat = cur.turn;
      const lv = levels(modeRef.current)[seat];
      const r = decisionRand(seedRef.current, cur, seat);
      const next = cur.phase === "bid" ? doBid(cur, seat, botBid(cur, seat, lv, r).suit) : doPlay(cur, seat, botPlay(cur, seat, lv, r).c);
      if (next) apply(next);
    }, delay);
    if (!trickJustDone && !justTaken && !(m.phase === "bid" && m.round === 2 && m.passes === 0 && lastEv?.t === "bid"))
      say("think", m.phase === "bid" ? t.bidding(t.names[m.turn]) : t.thinking(t.names[m.turn]));
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [m, online, setup, end, visible]);

  function apply(next: Match) {
    const prev = mRef.current;
    const from = prev && prev.handNo === next.handNo ? prev.log.length : 0;
    setM(next);
    setSel(null);
    for (let k = from; k < next.log.length; k++) {
      const kk = k;
      const e = next.log[kk];
      if (e.t === "trick") {
        // the fourth card lands first, then the trick goes to its winner
        setSweep("show");
        later(650, () => announce(next.log, kk));
        later(950, () => setSweep("sweeping"));
        later(1300, () => setSweep("gone"));
      } else announce(next.log, kk);
    }
    const last = next.log[next.log.length - 1];
    if (last?.t === "play") setSweep("gone");
    if (prev?.phase === "bid" && next.phase === "play") later(900, () => mRef.current === next && prompt(next));
    else if (next.phase === "play" && next.turn === 0) later(last?.t === "trick" ? 1400 : 0, () => mRef.current === next && prompt(next));
    else if (next.phase === "bid" && next.turn === 0) later(600, () => mRef.current === next && prompt(next));
    if (next.phase === "between" || next.phase === "over") later(1500, () => handOver(next));
  }

  const handComment = (res: HandResult, myT: number) => {
    const takers = team(res.taker);
    if (res.pit !== null) return { mood: (res.pit === myT ? "win" : "nervous") as Mood, text: pick(res.pit === myT ? t.quips.pitUs : t.quips.pitThem) };
    if (res.nat) return { mood: (takers === myT ? "nervous" : "happy") as Mood, text: pick(takers === myT ? t.quips.natUs : t.quips.natThem) };
    const good = res.pts[myT] >= res.pts[1 - myT];
    return { mood: (good ? "happy" : "think") as Mood, text: good ? t.handWon : t.handLost };
  };

  function handOver(mm: Match) {
    if (mRef.current !== mm) return;
    const res = mm.last!;
    if (res.pit === 0 || (res.nat && team(res.taker) === 1)) particles.current?.fireworks();
    if (mm.phase === "over") return finishMatch(mm);
    const h = handComment(res, 0);
    say(h.mood, mm.handNo >= mm.rules.deals ? t.tieMore : h.text);
  }

  function finishMatch(mm: Match) {
    const won = mm.winner === 0;
    const md = modeRef.current as "easy" | "medium" | "hard";
    const r = finishVs("klaverjassen", md, won ? "won" : "lost", profile, coached.current);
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
      cheer: () => {
        sfx.win();
        haptic([20, 40, 20, 40, 60]);
      },
      lake: () => particles.current?.fireworks(),
      show,
    });
  }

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
    const next = doBid(cur, 0, suit);
    if (next) apply(next);
  };

  // ---- online: reveal the table's events one at a time --------------------------------------------
  const [shown, setShown] = useState(0);
  const shownKey = useRef("");
  const revealing = online && !!og && shown < og.log.length;
  const variant = online ? (og?.rules.variant ?? "rotterdam") : (m?.rules.variant ?? rules.variant);

  const myLegal = useMemo(() => {
    if (online) {
      if (!og || og.phase !== "play" || og.turn !== me || og.trump === null) return [] as Card[];
      const d = replay(og.log, og.log.length);
      return legalCards(og.hand, d.trick, og.trump, me, og.rules.variant);
    }
    if (!m || m.phase !== "play" || m.turn !== 0 || m.trump === null) return [] as Card[];
    return legalCards(m.hands[0], m.trick, m.trump, 0, m.rules.variant);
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
    if (next) apply(next);
  };

  const refuse = (card: Card, hand: Card[], log: Ev[]) => {
    sfx.unflag();
    haptic([10, 30, 10]);
    setShake(card);
    setTimeout(() => setShake(null), 380);
    const d = replay(log, log.length);
    if (d.trump === null || !d.trick.length) return;
    const why = refusal(hand, d.trick, d.trump, me, variant, card);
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
      const start = first && og.log.length > 6 ? og.log.length : 0;
      setShown(start);
      setSweep("gone");
      setSel(null);
      if (start === 0 && og.handNo > 1) cardSfx.gather();
      if (start === og.log.length) prompt({ phase: og.phase, turn: og.turn, trick: replay(og.log, og.log.length).trick, round: og.round });
      return;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, og?.n, view?.round]);
  useEffect(() => {
    if (!online || !og || shown >= og.log.length) return;
    const e = og.log[shown];
    const prev = replay(og.log, shown);
    const delay = shown === 0 ? 450 : e.t === "trick" ? 650 : prev.justDone ? (prev.last?.roem.length ? 1300 : 700) : e.t === "bid" ? 650 : 560;
    const id = window.setTimeout(() => {
      const n = shown + 1;
      setShown(n);
      announce(og.log, shown);
      if (e.t === "trick") {
        setSweep("show");
        later(300, () => setSweep("sweeping"));
        later(650, () => setSweep("gone"));
      } else if (e.t === "play") setSweep("gone");
      const after = replay(og.log, n);
      if (n === og.log.length) later(after.justDone ? 900 : 60, () => prompt({ phase: og.phase, turn: og.turn, trick: after.trick, round: og.round }));
    }, delay);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, shown, og?.n]);

  const commented = useRef("");
  useEffect(() => {
    if (!online || !og || revealing || !og.last || (og.phase !== "between" && og.phase !== "over")) return;
    const key = `${view?.round}:${og.handNo}`;
    if (commented.current === key) return;
    commented.current = key;
    if (og.phase === "between") {
      const h = handComment(og.last, team(me));
      later(1300, () => say(h.mood, og.handNo >= og.rules.deals ? t.tieMore : h.text));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, og?.n, revealing]);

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
  const proposed = online ? (og?.proposed ?? null) : (m?.proposed ?? null);
  const hand: Card[] = useMemo(() => {
    if (!online) return m?.hands[0] ?? [];
    if (!og) return [];
    const later_ = og.log.slice(shown).filter((e): e is Extract<Ev, { t: "play" }> => e.t === "play" && e.s === me).map((e) => e.c);
    return sortHand([...og.hand, ...later_], d.trump);
  }, [online, m, og, shown, me, d.trump]);
  const counts = [0, 1, 2, 3].map((k) => (online ? (og ? 8 - d.played[k] : 0) : (m?.hands[k].length ?? 8)));
  const score = online ? (og?.score ?? [0, 0]) : (m?.score ?? [0, 0]);
  const dealsOf = online ? (og?.rules.deals ?? 16) : (m?.rules.deals ?? rules.deals);
  const history = online ? (og?.history ?? []) : (m?.history ?? []);
  const myTeam = team(me);
  const tableTrick = d.trick.length ? d.trick : d.justDone && d.last && sweep !== "gone" ? d.last.trick : [];
  const trickWinner = !d.trick.length && d.justDone && d.last ? d.last.w : null;
  const canAct = online ? onlineLive && !revealing && turn === me : myTurnOffline;
  const bidding = canAct && phase === "bid";
  const bidRound = online ? (revealing ? d.round : (og?.round ?? 1)) : (m?.round ?? 1);
  const dealer = dealerNow();

  // Teach me: the suggested bid or card, and why
  const lesson = useMemo(() => {
    if (teachFor !== m || online || !m || !myTurnOffline || setup) return null;
    if (m.phase === "bid") {
      const sb = suggestBid(m, 0);
      const w = sb.why;
      const text =
        w.kind === "play" ? t.teach.play(t.suits[w.suit], w.cards.map(ct).join(" ")) : w.kind === "forced" ? t.teach.forced(t.suits[w.suit], w.cards.map(ct).join(" ")) : t.teach.pass[w.why](t.suits[w.suit]);
      return { bid: sb.suit === null ? -1 : sb.suit, card: null as Card | null, text };
    }
    const r = mulberry32(seedRef.current ^ (m.log.length * 7919));
    const hp = botPlay(m, 0, "hard", r);
    const led = m.trick.length ? suitOf(m.trick[0].c) : suitOf(hp.c);
    const suitWord = t.suits[hp.why === "trump" || hp.why === "discard" ? led : suitOf(hp.c)];
    return { bid: null as number | null, card: hp.c, text: t.teach.card[hp.why](ct(hp.c), suitWord) };
    // eslint-disable-next-line react-hooks/exhaustive-deps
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

  // ---- geometry: big cards on computers and in full screen, the phone layout kept snug ----------------
  const W = Math.max(280, size.w || 340);
  // how far down the page the table starts (less in full screen), so the whole table and your hand fit on screen
  const [topOff, setTopOff] = useState(320);
  const tableOn = !!m || !!og;
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const id = window.setTimeout(() => setTopOff(Math.max(0, el.getBoundingClientRect().top + window.scrollY)), 60);
    return () => clearTimeout(id);
  }, [size.w, size.avail, tableOn]);
  const geo = useMemo(() => {
    const phone = W < 520;
    // table height is about 3.9 hand-card widths + 170 px (seats, rows, padding)
    const byHeight = (size.avail - topOff - 186) / 3.9;
    const cw = Math.round(phone ? Math.max(54, Math.min(90, W / 5, Math.max(60, byHeight))) : Math.max(70, Math.min(136, W / 5.6, byHeight)));
    const tw = Math.round(phone ? Math.max(50, Math.min(76, W / 6.4, cw * 0.86)) : Math.max(58, Math.min(116, cw * 0.84)));
    return { phone, cw, ch: Math.round(cw * 1.4), tw, th: Math.round(tw * 1.4) };
  }, [W, size.avail, topOff]);
  const prevHand = useRef<Card[]>([]);
  const fresh = useRef<{ cards: Card[]; until: number }>({ cards: [], until: 0 });
  if (hand !== prevHand.current) {
    const added = hand.filter((x) => !prevHand.current.includes(x));
    if (added.length > 2 && added.length < 9) fresh.current = { cards: added, until: Date.now() + 700 };
    prevHand.current = hand;
  }
  const isFresh = (card: Card) => fresh.current.cards.includes(card) && Date.now() < fresh.current.until;
  const n = hand.length;
  const step = n > 1 ? Math.min(geo.cw * 0.78, (W - 8 - geo.cw) / (n - 1)) : 0;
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

  // ---- modes, seats ------------------------------------------------------------------------------
  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    ...onlineMode(table, embedded, "online", o.online),
  ];
  const suitClass = (x: number) => (x === 1 || x === 2 ? s.redSuit : s.blackSuit);

  const chip = (seat: number) => {
    const b = d.bids[seat];
    if (d.taker === seat && trump !== null)
      return (
        <span className={s.takerChip}>
          <SuitIcon suit={trump} className={`${s.chipSuit} ${suitClass(trump)}`} />
          {t.taker}
        </span>
      );
    if (phase !== "bid") return "";
    if (b === "pass" && bidRound === 1) return t.passChip;
    if (turn === seat) return "…";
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
        className={`${s.seat} ${s[`seat${POS[r]}`]} ${active ? s.active : ""} ${team(seat) === myTeam ? s.ours : s.theirs}`}
      >
        <span className={s.avatar}>
          {avatar(seat)}
          {seat === dealer && <i className={s.dealerMark} aria-hidden="true" />}
        </span>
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
  const variantName = variant === "amsterdam" ? t.amsterdam : t.rotterdam;

  /** The score pad: one line per deal, roem in red under the points, like on a café beer mat. */
  const pad = (rows: HandResult[], highlightLast: boolean) => (
    <div className={s.pad}>
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>{t.us}</th>
            <th>{t.them}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((h, i) => (
            <tr key={i} className={highlightLast && i === rows.length - 1 ? s.padLast : undefined}>
              <td className={s.padNo}>
                {i + 1}
                {h.taker % 2 === myTeam ? "•" : ""}
              </td>
              {[myTeam, 1 - myTeam].map((k) => (
                <td key={k}>
                  {h.nat && team(h.taker) === k ? <span className={s.padNat}>{t.nat.replace(/!$/, "")}</span> : h.pts[k] - (h.nat ? h.roem[0] + h.roem[1] : h.roem[k])}
                  {(h.nat ? (team(h.taker) !== k ? h.roem[0] + h.roem[1] : 0) : h.roem[k]) > 0 && <small className={s.padRoem}>+{h.nat ? h.roem[0] + h.roem[1] : h.roem[k]}</small>}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th>Σ</th>
            <td>{score[myTeam]}</td>
            <td>{score[1 - myTeam]}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  );

  return (
    <RankCtx.Provider value={ranks}>
      <GameShell
        locale={locale}
        scene="klaverjassen"
        edge
        modes={modes}
        mode={mode}
        onMode={(id) => {
          if (online && id !== "online") table.leave();
          chooseMode(id as Mode);
        }}
        stats={
          <>
            <Stat label={`${t.us} / ${t.them}`}>
              <button type="button" className={s.score} onClick={() => setPadOpen(true)} aria-label={t.padTitle}>
                <span className={s.us}>
                  <small>{t.us}</small>
                  <b>{score[myTeam]}</b>
                </span>
                <span className={s.them}>
                  <small>{t.them}</small>
                  <b>{score[1 - myTeam]}</b>
                </span>
              </button>
            </Stat>
            <Stat label={trump !== null ? `${t.trump}: ${t.suits[trump]}` : t.trump}>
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
                  coached.current = true;
                  setTeachFor(m);
                },
                disabled: !m || !myTurnOffline || !!setup,
              }
        }
        below={
          online ? (
            <OnlineBar table={table} locale={locale} />
          ) : (
            <div className={s.controls}>
              <span className={s.meta}>
                {t.deal(handNo, dealsOf)} · {variantName}
              </span>
              <button type="button" className={s.ctl} onClick={() => setPadOpen(true)}>
                {t.padTitle}
              </button>
              <button data-newgame type="button" className={s.ctl} onClick={() => chooseMode(mode)}>
                {t.newGame}
              </button>
            </div>
          )
        }
        overlay={
          online ? (
            end ? null : (
              <OnlineOverlay table={table} locale={locale} game="klaverjassen" />
            )
          ) : setup ? (
            <div className={s.layer}>
              <div className={`${s.panel} ${s.setup}`} role="dialog" aria-label={t.setupTitle}>
                <h2>{t.setupTitle}</h2>
                <p>{t.setupBody}</p>
                <div className={s.lengths} role="group" aria-label={t.deals(16)}>
                  {([16, 8] as const).map((x) => (
                    <button
                      key={x}
                      type="button"
                      aria-pressed={rules.deals === x}
                      className={s.lenBtn}
                      onClick={() => {
                        const r = { ...rules, deals: x };
                        setRules(r);
                        store(RULES, r);
                        sfx.tap();
                      }}
                    >
                      {t.deals(x)}
                    </button>
                  ))}
                </div>
                <p className={s.optHead}>{t.rulesTitle}</p>
                <div className={s.opts} role="group" aria-label={t.rulesTitle}>
                  {(["rotterdam", "amsterdam"] as const).map((x) => (
                    <button
                      key={x}
                      type="button"
                      aria-pressed={rules.variant === x}
                      className={s.optBtn}
                      onClick={() => {
                        const r = { ...rules, variant: x };
                        setRules(r);
                        store(RULES, r);
                        sfx.tap();
                      }}
                    >
                      <b>{x === "rotterdam" ? t.rotterdam : t.amsterdam}</b>
                      <small>{x === "rotterdam" ? t.rotterdamBody : t.amsterdamBody}</small>
                    </button>
                  ))}
                </div>
                <p className={s.optHead}>{t.chooseTitle}</p>
                <div className={s.opts} role="group" aria-label={t.chooseTitle}>
                  {(["draw", "forced"] as const).map((x) => (
                    <button
                      key={x}
                      type="button"
                      aria-pressed={rules.choose === x}
                      className={s.optBtn}
                      onClick={() => {
                        const r = { ...rules, choose: x };
                        setRules(r);
                        store(RULES, r);
                        sfx.tap();
                      }}
                    >
                      <b>{x === "draw" ? t.drawOpt : t.forcedOpt}</b>
                      <small>{x === "draw" ? t.drawBody : t.forcedBody}</small>
                    </button>
                  ))}
                </div>
                <button type="button" className={s.go} onClick={() => begin(modeRef.current)} autoFocus>
                  {t.start}
                </button>
              </div>
            </div>
          ) : null
        }
      >
        <div
          ref={wrap}
          className={`${s.wrap} ${geo.phone ? s.phone : ""}`}
          style={{ "--cw": `${geo.cw}px`, "--ch": `${geo.ch}px`, "--tw": `${geo.tw}px`, "--th": `${geo.th}px` } as CSSProperties}
        >
          {showTable ? (
            <>
              <div className={s.tableGrid}>
                {[2, 1, 3].map((r) => seatBox((me + r) % 4))}
                <div className={s.center}>
                  <SponsorBoardMark locale={locale} size={0.55} opacity={0.2} />
                  {phase === "bid" && !bidding && !tableTrick.length && (
                    <div className={s.drawn}>
                      {proposed !== null && bidRound === 1 ? (
                        <>
                          <SuitIcon suit={proposed} className={`${s.drawnSuit} ${suitClass(proposed)}`} />
                          <small>{t.round1}</small>
                        </>
                      ) : (
                        <small>{t.pickTitle}</small>
                      )}
                    </div>
                  )}
                  {tableTrick.map((p, k) => {
                    const won = trickWinner !== null;
                    return (
                      <CardView
                        key={`${p.c}`}
                        c={p.c}
                        className={`${s.tcard} ${s[`from${pos(p.s)}`]} ${won && p.s === trickWinner ? s.winner : ""} ${won && sweep === "sweeping" ? s[`to${pos(trickWinner!)}`] : ""} ${trump !== null && suitOf(p.c) === trump ? s.trumpCard : ""}`}
                        style={{ zIndex: k + 1 }}
                      />
                    );
                  })}
                  {bidding && (
                    <div className={`${s.panel} ${s.bidPanel}`} role="group" aria-label={bidRound === 1 ? t.round1 : t.round2}>
                      {bidRound === 1 && proposed !== null ? (
                        <>
                          <div className={s.bidHead}>
                            <SuitIcon suit={proposed} className={`${s.bidSuit} ${suitClass(proposed)}`} />
                            <p className={s.bidTitle}>
                              <b>{t.round1}</b> {t.round1Body(t.suits[proposed])}
                            </p>
                          </div>
                          <div className={s.bidRow}>
                            <button type="button" className={`${s.bidBtn} ${s.bidMain} ${lesson?.bid === proposed ? s.hinted : ""}`} onClick={() => placeBid(proposed)}>
                              {t.play} <SuitIcon suit={proposed} className={s.btnSuit} />
                            </button>
                            <button type="button" className={`${s.bidBtn} ${s.passBtn} ${lesson?.bid === -1 ? s.hinted : ""}`} onClick={() => placeBid(null)}>
                              {t.pass}
                            </button>
                          </div>
                        </>
                      ) : (
                        <>
                          <p className={s.bidTitle}>
                            <b>{proposed === null ? t.pickTitle : t.round2}</b> {proposed === null ? t.pickBody : t.round2Body}
                          </p>
                          <div className={s.bidRow}>
                            {[0, 1, 2, 3]
                              .filter((x) => x !== proposed)
                              .map((x) => (
                                <button
                                  key={x}
                                  type="button"
                                  className={`${s.bidBtn} ${s.suitBtn} ${suitClass(x)} ${lesson?.bid === x ? s.hinted : ""}`}
                                  onClick={() => placeBid(x)}
                                  aria-label={`${t.trump}: ${t.suits[x]}`}
                                >
                                  <SuitIcon suit={x} className={s.btnSuitBig} />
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
                      style={{ transform: `translate3d(${x0 + i * step}px, ${up ? 0 : 14}px, 0)`, zIndex: i + 1, animationDelay: isFresh(card) ? `${fresh.current.cards.indexOf(card) * 60}ms` : undefined }}
                      aria-label={`${ct(card)}${isTrump ? ` (${t.trump})` : ""}`}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          e.stopPropagation();
                          playCard(card);
                        }
                      }}
                      onFocus={() => setSel(card)}
                    >
                      <CardFace c={card} compact={geo.cw < 46} />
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
              <div className={`${s.panel} ${s.summary}`} role="dialog" aria-label={t.deal(handNo, dealsOf)}>
                <h2>{summary.pit !== null ? t.pit : summary.nat ? t.nat : t.made(teamName(team(summary.taker)))}</h2>
                <p className={s.sumSub}>
                  {t.deal(handNo, dealsOf)} · {t.taker}: <b>{nameOf(summary.taker)}</b> <SuitIcon suit={summary.trump} className={`${s.chipSuit} ${suitClass(summary.trump)}`} />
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
                        [t.roem, (k: number) => (summary.roem[k] ? `+${summary.roem[k]}` : "—")],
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
                  {summary.nat && <li className={team(summary.taker) === myTeam ? s.noteThem : s.noteUs}>{t.natBody(teamName(1 - team(summary.taker)))}</li>}
                  {summary.pit !== null && <li className={summary.pit === myTeam ? s.noteUs : s.noteThem}>{t.pitBody(teamName(summary.pit))}</li>}
                  <li className={s.noteSmall}>{t.lastTrick}</li>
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
          {padOpen && (
            <div className={s.layer} onClick={() => setPadOpen(false)}>
              <div className={`${s.panel} ${s.summary}`} role="dialog" aria-label={t.padTitle} onClick={(e) => e.stopPropagation()}>
                <h2>{t.padTitle}</h2>
                <p className={s.sumSub}>
                  {t.deal(handNo, dealsOf)} · {variantName}
                </p>
                {pad(history, false)}
                <button type="button" className={s.go} onClick={() => setPadOpen(false)} autoFocus>
                  OK
                </button>
              </div>
            </div>
          )}
        </div>
        {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
        <Particles ref={particles} />
      </GameShell>
    </RankCtx.Provider>
  );
}

