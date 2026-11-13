"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, Stat, type EndCard } from "../shared/GameShell";
import { chrome, vsStrings } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import sh from "../shared/shell.module.css";
import { finishVs, readTally, type Tally } from "../shared/vs";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { useTableSize } from "../cards/useTableSize";
import { useSponsorBack } from "../shared/SponsorContext";
import { SponsorBoardMark } from "../shared/SponsorMark";
import { celebrate } from "../cards/Cascade";
import { SuitIcon, cardName } from "../cards/CardBoard";
import { Face } from "../cards/Face";
import cs from "../cards/cards.module.css";
import { TokenArt, COLORS } from "../ludo/Board";
import { RANKS, isRed, type Card } from "../cards/cards";
import {
  DEMANDABLE,
  RULES,
  RULE_IDS,
  advise,
  apply,
  cardPoints,
  choose,
  isAction,
  isDemand,
  isWild,
  legalPlays,
  newHand,
  options,
  top,
  type Ev,
  type Hand,
  type Level,
  type Move,
  type RuleId,
  type Why,
} from "./engine";
import { DEFAULT_RULES, callFor, crazyStrings } from "./strings";
import s from "./crazyeights.module.css";

type Mode = Level | "online";
type Save = { mode: Level; h: Hand; practice: boolean };

/** What the table server sends (tables/src/plugins/crazyeights.ts). Positions, not table seats. */
type OnlineGame = {
  pos: number[];
  me: number;
  rules: RuleId;
  hand: Card[];
  counts: number[];
  stock: number;
  top: Card;
  under: Card[];
  suit: number;
  turn: number;
  dir: 1 | -1;
  draw: number;
  wait: number;
  sit: number[];
  ask: { rank: number; by: number } | null;
  drawn: Card | null;
  called: boolean[];
  winner: number;
  legal: Card[];
  opts: { draw: boolean; take: boolean; keep: boolean };
  reveal: Card[][] | null;
  n: number;
  ev: (Ev & { n: number })[];
};

const SAVE = "gl-c8-save";
const FAST = "gl-c8-fast";
const RULES_KEY = "gl-c8-rules";
/** Timings in ms: [normal, fast] */
const T = { bot: [820, 330], first: [1000, 450] };
const SUIT_COLORS = ["#14303a", "#d7263d", "#d7263d", "#14303a"];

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

/** Layout of the table for a given width. */
function geometry(W: number, avail: number, phone: boolean) {
  const cw = Math.round(phone ? Math.min(66, Math.max(50, W / 6.2)) : Math.min(84, Math.max(60, W / 10.4)));
  const ch = Math.round(cw * 1.4);
  const usable = W - 16;
  const step = Math.min(cw * 0.72, (usable - cw) / 9);
  const twoRows = phone;
  const rowGap = Math.round(ch * 0.58);
  const handH = (twoRows ? ch + rowGap : ch) + 22;
  const tw = Math.round(cw * (phone ? 1.05 : 1));
  const th = Math.round(tw * 1.4);
  const topH = phone ? 50 : 78;
  const midH = Math.round(th * (phone ? 1.62 : 2.1));
  const H = Math.max(topH + midH + handH + 4, Math.min(avail - (phone ? 400 : 380), topH + midH + handH + 40));
  return { W, H, cw, ch, tw, th, step, twoRows, rowGap, topH, midH, handH };
}
type Geo = ReturnType<typeof geometry>;

/** Centre of each seat's spot, by display position: 0 you, 1 left, 2 top, 3 right. */
function seatXY(g: Geo, d: number) {
  if (d === 0) return { x: g.W / 2, y: g.H - g.handH / 2 };
  if (d === 2) return { x: g.W / 2, y: g.topH / 2 };
  const y = g.topH + g.midH / 2 - 8;
  return d === 1 ? { x: 34, y } : { x: g.W - 34, y };
}
/** Top-left of the discard pile and the stock. */
function pileXY(g: Geo) {
  return { x: g.W / 2 + 6, y: g.topH + g.midH / 2 - g.th / 2 };
}
function stockXY(g: Geo) {
  return { x: g.W / 2 - g.tw - 10, y: g.topH + g.midH / 2 - g.th / 2 };
}

export function CrazyEights({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const t = crazyStrings[locale];
  const o = onlineStrings[locale];
  const sponsorBack = useSponsorBack();
  const embedded = !!useEmbed();
  const [mode, setModeState] = useState<Mode>("easy");
  const [rules, setRulesState] = useState<RuleId>(DEFAULT_RULES[locale]);
  const [hand, setHandState] = useState<Hand | null>(null);
  const [hint, setHint] = useState<{ card: Card | null; btn: boolean; text: string } | null>(null);
  const [fast, setFast] = useState(false);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState("");
  const [profile, setProfile] = useState<Profile | null>(null);
  const [tally, setTally] = useState<Tally>({ w: 0, l: 0, d: 0 });
  const [end, setEnd] = useState<EndCard | null>(null);
  const [phone, setPhone] = useState(false);
  /** A wild or a Makao Jack waiting for its suit / demand. */
  const [choosing, setChoosing] = useState<{ c: Card; kind: "suit" | "ask" } | null>(null);
  const [armed, setArmed] = useState(false);
  /** The last card played, and by whom (display position), to fly it in from their seat. */
  const [flyFrom, setFlyFrom] = useState<{ c: Card; d: number } | null>(null);
  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const board = useRef<HTMLDivElement>(null);

  const handRef = useRef<Hand | null>(null);
  const modeRef = useRef<Mode>("easy");
  const rulesRef = useRef<RuleId>(DEFAULT_RULES[locale]);
  const fastRef = useRef(false);
  const practice = useRef(false);
  const busy = useRef(false);
  /** Mirrors `busy` so the table redraws when your turn starts, even if Hops says the same line again. */
  const [, setBusyTick] = useState(0);
  const setBusy = (b: boolean) => {
    if (busy.current === b) return;
    busy.current = b;
    setBusyTick((n) => n + 1);
  };
  const timers = useRef<number[]>([]);

  const setHand = (h: Hand | null) => {
    handRef.current = h;
    setHandState(h);
  };
  const setMode = (m: Mode) => {
    modeRef.current = m;
    setModeState(m);
  };
  const setRules = (r: RuleId) => {
    rulesRef.current = r;
    setRulesState(r);
    store(RULES_KEY, r);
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

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 640px)");
    setPhone(mq.matches);
    const on = () => setPhone(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const suitName = (su: number) => `${["♠", "♥", "♦", "♣"][su]} ${t.suits[su]}`;

  /** Hops' line about what just happened (the most telling event wins). `nameOf` by position. */
  const narrate = (evs: Ev[], nameOf: (p: number) => string, meP: number): boolean => {
    let said = false;
    const line = (m: Mood, text: string) => {
      say(m, text);
      said = true;
    };
    for (const e of evs) {
      const me = "p" in e && e.p === meP;
      if (e.k === "play" && e.suit !== undefined) line(me ? "happy" : "think", me ? t.youChanged(suitName(e.suit)) : t.changed(nameOf(e.p), suitName(e.suit)));
      else if (e.k === "play" && e.ask) line("think", t.demanded(nameOf(e.p), e.ask));
      else if (e.k === "draw" && e.why === "forced") line(me ? "nervous" : "happy", me ? t.youDrew(e.n) : t.drew(nameOf(e.p), e.n));
      else if (e.k === "wait") line(me ? "nervous" : "happy", t.sits(nameOf(e.p), e.n));
      else if (e.k === "skip") line(me ? "nervous" : "happy", me ? t.youSkipped : t.skipped(nameOf(e.p)));
      else if (e.k === "reverse") line("think", t.reversed);
      else if (e.k === "call") line(me ? "happy" : "nervous", t.called(nameOf(e.p), callFor(t, rulesRef.current)));
      else if (e.k === "forgot") line(me ? "nervous" : "happy", me ? t.youForgot(e.n) : t.forgot(nameOf(e.p), e.n));
      else if (e.k === "timeup") line("think", t.timeup);
    }
    return said;
  };

  /* ---------------------------------------------------------------- */
  /* Local game flow                                                    */
  /* ---------------------------------------------------------------- */

  const level = (): Level => (modeRef.current === "online" ? "medium" : modeRef.current);
  const save = () => {
    const h = handRef.current;
    const m = modeRef.current;
    if (!h || m === "online" || h.winner >= 0) return;
    store<Save>(SAVE, { mode: m, h, practice: practice.current });
  };

  function begin(m: Level, quiet = false, r: RuleId = rulesRef.current) {
    if (!quiet) unlock();
    clearTimers();
    setMode(m);
    setEnd(null);
    setHint(null);
    setChoosing(null);
    setArmed(false);
    setFlyFrom(null);
    practice.current = false;
    setTally(readTally(`crazyeights-${m}`));
    const h = newHand(r, Math.random, Math.floor(Math.random() * 4));
    setHand(h);
    if (!quiet) sfx.flag();
    say("idle", t.rulesHelp[r]);
    later("first", () => step(h));
  }

  /** After a move: talk about it, then let the bots play until it's your turn. */
  function step(h: Hand) {
    if (h.winner >= 0) return finish(h);
    save();
    if (h.turn === 0) {
      setBusy(false);
      const r = RULES[h.rules];
      if (h.drawn !== null) say("idle", t.drawnPlay);
      else if (h.draw > 0) say("nervous", t.answer(h.draw));
      else if (h.wait > 0) say("nervous", t.answerWait(h.wait));
      else if (h.ask) say("think", t.demandMust(h.ask.rank));
      else if (h.hands[0].length === 2 && legalPlays(h, 0).length) say("idle", t.lastTip(callFor(t, r.id)));
      return;
    }
    setBusy(true);
    later("bot", () => {
      const cur = handRef.current;
      if (cur !== h) return;
      const p = h.turn;
      const nh = apply(h, p, choose(h, p, level(), Math.random).m);
      if (!nh) return;
      show(nh, p);
      step(nh);
    });
  }

  /** Put a new state on the table, with sounds and Hops' line. */
  function show(nh: Hand, p: number) {
    setHand(nh);
    const played = nh.ev.find((e) => e.k === "play");
    if (played && played.k === "play") {
      setFlyFrom({ c: played.c, d: played.p });
      sfx.snap();
    } else if (nh.ev.some((e) => e.k === "draw")) sfx.pop(2);
    const said = narrate(nh.ev, (q) => t.names[q], 0);
    if (!said && p !== 0 && nh.turn !== 0 && nh.winner < 0) say(nh.turn === 1 ? "think" : "idle", t.thinking(t.names[nh.turn]));
    else if (!said && nh.turn === 0) say("idle", t.yourTurn);
  }

  function myMove(m: Move) {
    const h = handRef.current;
    if (!h || h.turn !== 0 || h.winner >= 0) return;
    const nh = apply(h, 0, m);
    if (!nh) return;
    setHint(null);
    setArmed(false);
    haptic(8);
    show(nh, 0);
    setBusy(true);
    if (nh.winner >= 0) return finish(nh);
    timers.current.push(window.setTimeout(() => step(nh), 260));
  }

  function finish(h: Hand) {
    setBusy(true);
    store(SAVE, null);
    const m = modeRef.current as Level;
    const youWon = h.winner === 0;
    const r = finishVs("crazyeights", m, youWon ? "won" : "lost", profile, practice.current);
    setProfile(r.profile);
    setTally(r.tally);
    const left = h.hands.reduce((n, x, i) => (i === 0 ? n : n + x.length), 0);
    const pts = h.hands.reduce((n, x, i) => (i === h.winner ? n : n + x.reduce((a, cc) => a + cardPoints(RULES[h.rules], cc), 0)), 0);
    const card: EndCard = {
      result: youWon ? "won" : "lost",
      title: youWon ? v.youWin : t.wins(t.names[h.winner]),
      body: youWon ? v.winBody : v.loseBody,
      stars: youWon ? (left >= 15 ? 3 : left >= 8 ? 2 : 1) : 0,
      cells: [
        { label: t.cardsLeft, value: String(h.hands[0].length) },
        { label: t.points, value: String(youWon ? pts : 0) },
        { label: t.turns, value: String(Math.ceil(h.turns / 4)) },
      ],
      xp: r.xp,
      hats: r.hats,
      leveled: r.leveled,
      primary: { label: c.playAgain, onClick: () => begin(m) },
    };
    if (youWon) {
      say("lost", pick(v.hop.lost));
      celebrate({
        cheer: () => {
          sfx.win();
          haptic([20, 40, 20, 40, 60]);
        },
        lake: () => particles.current?.fireworks(),
        show: () => setEnd(card),
      });
    } else {
      sfx.boom();
      say(h.winner === 1 ? "win" : "think", h.winner === 1 ? pick(v.hop.win) : t.wins(t.names[h.winner]));
      setTimeout(() => setEnd(card), 1300);
    }
  }

  /* ---------------------------------------------------------------- */
  /* Online                                                             */
  /* ---------------------------------------------------------------- */

  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const table = useTable({
    game: "crazyeights",
    locale,
    onNoOpponent: () => {
      begin("medium");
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
    game: "crazyeights",
    active: online,
    profile,
    setProfile: (p) => {
      setProfile(p);
      setTally(readTally("crazyeights-online"));
    },
    setEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
    narrate: false,
  });
  const view = round.view;
  const og = online && view?.g ? (view.g as OnlineGame) : null;
  const me = og?.me ?? 0;
  const dOf = (pos: number) => (pos - me + 4) % 4;

  /** Who sits at each position online: people by name, Hops in empty seats, his friends elsewhere. */
  const oNameOf = (pos: number) => {
    if (!og) return "";
    const seat = og.pos.indexOf(pos);
    if (pos === og.me) return o.you;
    if (seat >= 0) return round.nameOf(seat);
    const friendsList = [0, 1, 2, 3].filter((p) => !og.pos.includes(p));
    return [t.names[2], t.names[3]][friendsList.indexOf(pos)] ?? t.names[2];
  };
  const oCharOf = (pos: number) => {
    if (!og) return 0;
    const seat = og.pos.indexOf(pos);
    if (seat >= 0) return view?.seats[seat]?.bot ? 1 : 0;
    const friendsList = [0, 1, 2, 3].filter((p) => !og.pos.includes(p));
    return friendsList.indexOf(pos) === 1 ? 3 : 2;
  };

  // new events from the table: Hops says what happened, the played card flies in
  const seenN = useRef<{ round: number; n: number } | null>(null);
  useEffect(() => {
    if (!online || !og || !view) {
      seenN.current = null;
      return;
    }
    const prev = seenN.current;
    seenN.current = { round: view.round, n: og.n };
    rulesRef.current = og.rules;
    if (!prev || prev.round !== view.round) {
      if (view.status === "playing") {
        sfx.flag();
        say("idle", t.rulesHelp[og.rules]);
      }
      return;
    }
    const fresh = og.ev.filter((e) => e.n > prev.n);
    if (!fresh.length) return;
    const lastPlay = [...fresh].reverse().find((e) => e.k === "play");
    if (lastPlay && lastPlay.k === "play") {
      setFlyFrom({ c: lastPlay.c, d: dOf(lastPlay.p) });
      sfx.snap();
    } else if (fresh.some((e) => e.k === "draw")) sfx.pop(2);
    const said = narrate(fresh, oNameOf, og.me);
    if (!said && og.winner < 0) {
      if (og.turn === og.me) say("idle", t.yourTurn);
      else say("think", t.thinking(oNameOf(og.turn)));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, og?.n, view?.round, !!og]);

  // online: your turn's own advice (answer a draw, a demand…)
  useEffect(() => {
    if (!og || !online || view?.status !== "playing" || og.winner >= 0 || og.turn !== og.me) return;
    if (og.drawn !== null) say("idle", t.drawnPlay);
    else if (og.draw > 0) say("nervous", t.answer(og.draw));
    else if (og.wait > 0) say("nervous", t.answerWait(og.wait));
    else if (og.ask) say("think", t.demandMust(og.ask.rank));
    else if (og.hand.length === 2 && og.legal.length) say("idle", t.lastTip(callFor(t, og.rules)));
    setArmed(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [og?.n, og?.turn]);

  /* ---------------------------------------------------------------- */
  /* Taps                                                               */
  /* ---------------------------------------------------------------- */

  // the model the table is drawn from: the local game, or the table server's
  type Model = {
    rules: RuleId;
    hand: Card[];
    counts: number[];
    names: string[];
    chars: number[];
    called: boolean[];
    topCard: Card | null;
    under: Card[];
    stock: number;
    suit: number;
    dir: 1 | -1;
    draw: number;
    wait: number;
    ask: { rank: number; by: number } | null;
    turn: number | null;
    legal: Set<Card> | null;
    opts: { draw: boolean; take: boolean; keep: boolean };
    drawn: Card | null;
    sit: number[];
  };
  let model: Model;
  if (online && og) {
    const byD = <V,>(arr: V[]) => [0, 1, 2, 3].map((d) => arr[(d + me) % 4]);
    const mine = round.live && og.turn === og.me && og.winner < 0;
    model = {
      rules: og.rules,
      hand: og.hand,
      counts: byD(og.counts),
      names: [0, 1, 2, 3].map((d) => oNameOf((d + me) % 4)),
      chars: [0, 1, 2, 3].map((d) => oCharOf((d + me) % 4)),
      called: byD(og.called),
      topCard: og.top,
      under: og.under,
      stock: og.stock,
      suit: og.suit,
      dir: og.dir,
      draw: og.draw,
      wait: og.wait,
      ask: og.ask ? { rank: og.ask.rank, by: dOf(og.ask.by) } : null,
      turn: view?.status === "playing" && og.winner < 0 ? dOf(og.turn) : null,
      legal: mine ? new Set(og.legal) : null,
      opts: mine ? og.opts : { draw: false, take: false, keep: false },
      drawn: mine ? og.drawn : null,
      sit: byD(og.sit),
    };
  } else {
    const h = hand;
    const mine = !!h && h.turn === 0 && h.winner < 0 && !busy.current;
    model = {
      rules: h?.rules ?? rules,
      hand: h ? h.hands[0] : [],
      counts: h ? h.hands.map((x) => x.length) : [0, 0, 0, 0],
      names: t.names.slice(),
      chars: [0, 1, 2, 3],
      called: h?.called ?? [false, false, false, false],
      topCard: h ? top(h) : null,
      under: h ? h.pile.slice(-4, -1) : [],
      stock: h ? h.stock.length : 0,
      suit: h?.suit ?? 0,
      dir: h?.dir ?? 1,
      draw: h?.draw ?? 0,
      wait: h?.wait ?? 0,
      ask: h?.ask ?? null,
      turn: h && h.winner < 0 ? h.turn : null,
      legal: mine ? new Set(legalPlays(h!, 0)) : null,
      opts: mine ? options(h!) : { draw: false, take: false, keep: false },
      drawn: mine ? h!.drawn : null,
      sit: h?.sit ?? [0, 0, 0, 0],
    };
  }
  const R = RULES[model.rules];
  const myTurn = model.legal !== null;
  const callLabel = callFor(t, model.rules);

  /** Send a move: locally, or to the table. */
  const send = (m: Move) => {
    unlock();
    if (online) {
      if (!og || !round.live || og.turn !== og.me) return;
      table.send({ t: "move", m });
      setArmed(false);
      setHint(null);
      return;
    }
    myMove(m);
  };

  const whyNot = (card: Card) => {
    if (model.draw > 0) return t.answer(model.draw);
    if (model.wait > 0) return t.answerWait(model.wait);
    if (model.ask) return t.demandMust(model.ask.rank);
    if (R.noWildOnWild && isWild(R, card) && model.topCard !== null && isWild(R, model.topCard)) return t.noWildOnWild;
    return t.mustMatch;
  };

  const tapCard = (card: Card) => {
    unlock();
    if (!myTurn) return;
    if (!model.legal!.has(card)) {
      sfx.unflag();
      say("think", whyNot(card));
      return;
    }
    // a wild needs a suit, a Makao Jack a demand (unless it's the last card)
    if (isWild(R, card) && model.draw === 0 && model.hand.length > 1) return setChoosing({ c: card, kind: "suit" });
    if (isDemand(R, card) && model.hand.length > 1) return setChoosing({ c: card, kind: "ask" });
    sfx.tap();
    send({ k: "play", c: card, suit: isWild(R, card) ? model.suit : undefined, call: armed });
  };

  const pickSuit = (su: number) => {
    const ch = choosing;
    setChoosing(null);
    if (!ch) return;
    send({ k: "play", c: ch.c, suit: su, call: armed });
  };
  const pickAsk = (rank: number) => {
    const ch = choosing;
    setChoosing(null);
    if (!ch) return;
    send({ k: "play", c: ch.c, ask: rank, call: armed });
  };

  const tapStock = () => {
    if (!myTurn) return;
    if (model.opts.draw) send({ k: "draw" });
    else if (model.opts.take) send({ k: "take" });
  };

  /** "Teach me": Hops picks your move and says why. A taught game is practice. */
  const teachNow = () => {
    const h = handRef.current;
    if (!h || online || h.turn !== 0 || busy.current || h.winner >= 0) return;
    unlock();
    practice.current = true;
    const a = advise(h, 0);
    const text = t.teach[a.why as Why];
    setHint({ card: a.m.k === "play" ? a.m.c : null, btn: a.m.k !== "play", text });
    if (a.m.k === "play" && h.hands[0].length === 2) setArmed(true);
    say("think", text);
  };
  const toggleFast = () => {
    const f = !fastRef.current;
    fastRef.current = f;
    setFast(f);
    store(FAST, f);
  };

  /* ---------------------------------------------------------------- */
  /* Start-up                                                           */
  /* ---------------------------------------------------------------- */

  useEffect(() => {
    setProfile(loadProfile());
    const f = store<boolean>(FAST);
    fastRef.current = !!f;
    setFast(!!f);
    const r = store<RuleId>(RULES_KEY);
    if (r && RULE_IDS.includes(r)) {
      rulesRef.current = r;
      setRulesState(r);
    }
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      setTally(readTally("crazyeights-online"));
      say("idle", o.pickTitle);
      void table.join(code.toUpperCase());
      return clearTimers;
    }
    const sv = store<Save>(SAVE);
    if (sv?.h?.hands && sv.h.winner < 0 && sv.mode !== ("online" as string)) {
      setMode(sv.mode);
      setTally(readTally(`crazyeights-${sv.mode}`));
      practice.current = !!sv.practice;
      rulesRef.current = sv.h.rules;
      setRulesState(sv.h.rules);
      setHand(sv.h);
      say("happy", t.resume);
      timers.current.push(window.setTimeout(() => step(sv.h), 900));
    } else begin("easy", true);
    return clearTimers;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---------------------------------------------------------------- */
  /* Layout                                                             */
  /* ---------------------------------------------------------------- */

  const size = useTableSize(stage, true);
  const padX = useMemo(() => {
    const el = stage.current;
    if (!el) return 12;
    const st = getComputedStyle(el);
    return (parseFloat(st.paddingLeft) || 0) + (parseFloat(st.paddingRight) || 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size.w, phone]);
  const geo = useMemo(() => geometry(Math.max(280, (size.w || 372) - padX), size.avail, phone), [size.w, size.avail, phone, padX]);

  // where every card of my hand sits: one fanned row, or two on a phone once the hand is big
  const handPos = useMemo(() => {
    const n = model.hand.length;
    const two = geo.twoRows && n > 7;
    const rows = two ? [model.hand.slice(0, Math.ceil(n / 2)), model.hand.slice(Math.ceil(n / 2))] : [model.hand];
    const out = new Map<Card, { x: number; y: number; r: number; z: number }>();
    const top0 = geo.H - geo.handH + 14 + (two || !geo.twoRows ? 0 : Math.round(geo.rowGap / 2));
    rows.forEach((row, ri) => {
      const k = row.length;
      const step = Math.min(geo.step * (two ? 1.1 : 1), k > 1 ? (geo.W - 16 - geo.cw) / (k - 1) : 0);
      const width = geo.cw + step * (k - 1);
      const x0 = (geo.W - width) / 2;
      row.forEach((card, i) => {
        const off = i - (k - 1) / 2;
        out.set(card, { x: x0 + i * step, y: top0 + ri * geo.rowGap + off * off * 0.4, r: off * (k > 10 ? 0.9 : 1.5), z: 10 + ri * 40 + i });
      });
    });
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [model.hand.join(), geo]);
  const lastHand = useRef(new Map<Card, { x: number; y: number }>());
  handPos.forEach((p, k) => lastHand.current.set(k, { x: p.x + geo.cw / 2, y: p.y + geo.ch / 2 }));

  const onHandKey = (e: RKeyboardEvent<HTMLButtonElement>, i: number) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const list = board.current?.querySelectorAll<HTMLButtonElement>("button[data-hand]");
    if (!list?.length) return;
    const j = Math.max(0, Math.min(list.length - 1, i + (e.key === "ArrowRight" ? 1 : -1)));
    list[j].focus();
  };

  const modes: { id: string; label: string }[] = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    ...onlineMode(table, embedded, "online", o.online),
  ];

  const turnLabel =
    model.turn === null ? "—" : model.turn === 0 ? v.yourTurn : online ? o.theirTurn(model.names[model.turn]) : t.thinking(model.names[model.turn]);
  const lesson = online ? null : (hint?.text ?? null);

  // the big button under the table
  const btn = model.opts.take
    ? { label: model.draw > 0 ? t.take(model.draw) : t.wait(model.wait), move: { k: "take" } as Move }
    : model.opts.keep
      ? { label: t.keep, move: { k: "keep" } as Move }
      : { label: t.draw, move: { k: "draw" } as Move };
  const btnOn = myTurn && (model.opts.take || model.opts.keep || model.opts.draw);
  const canCall = myTurn && model.hand.length === 2 && model.legal!.size > 0;

  const pileAt = pileXY(geo);
  const stockAt = stockXY(geo);
  const topCard = model.topCard;
  const fly = flyFrom && topCard === flyFrom.c ? flyFrom : null;
  const from = fly ? ((fly.d === 0 && lastHand.current.get(fly.c)) || seatXY(geo, fly.d)) : null;
  // the suit to follow, shown when a wild changed it
  const suitShown = topCard !== null && isWild(R, topCard) && model.draw === 0;

  return (
    <GameShell
      locale={locale}
      scene="crazyeights"
      modes={modes}
      mode={mode}
      onMode={(m) => {
        if (online && m !== "online") table.leave();
        clearTimers();
        setChoosing(null);
        if (m === "online") {
          table.setProblem(null);
          setMode("online");
          setHand(null);
          setEnd(null);
          setHint(null);
          setTally(readTally("crazyeights-online"));
          store(SAVE, null);
          say("idle", o.pickTitle);
          return;
        }
        store(SAVE, null);
        begin(m as Level);
      }}
      stats={
        <>
          <span className={sh.turn}>
            <span className={sh.turnDot} style={{ background: model.turn === null ? "var(--surface-raised)" : COLORS[model.chars[model.turn]] }} />
            {turnLabel}
          </span>
          <Stat label={`${v.wins} / ${v.losses}`}>
            <span className={sh.score3}>
              <b>{tally.w}</b>–<b>{tally.l}</b>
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
      help={t.rulesHelp[model.rules]}
      lesson={lesson}
      teach={online ? null : { onClick: teachNow, disabled: !hand || hand.turn !== 0 || hand.winner >= 0 || busy.current }}
      below={
        online ? (
          <OnlineBar table={table} locale={locale} colors={COLORS} />
        ) : (
          <div className={s.rules} role="radiogroup" aria-label={t.rulesLabel}>
            <span className={s.rulesName}>{t.rulesLabel}</span>
            {RULE_IDS.map((id) => (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={rules === id}
                className={`${s.rule} ${rules === id ? s.ruleOn : ""}`}
                onClick={() => {
                  if (id === rulesRef.current) return;
                  setRules(id);
                  store(SAVE, null);
                  begin(modeRef.current === "online" ? "easy" : (modeRef.current as Level), false, id);
                  say("idle", `${t.newRules(t.rules[id])} ${t.rulesHelp[id]}`);
                }}
              >
                {t.rules[id]}
              </button>
            ))}
          </div>
        )
      }
      overlay={online ? end ? null : <OnlineOverlay table={table} locale={locale} game="crazyeights" /> : null}
    >
      <div className={s.wrap}>
        <div
          ref={board}
          className={s.table}
          style={{ width: geo.W, height: geo.H, "--cw": `${geo.cw}px`, "--ch": `${geo.ch}px` } as CSSProperties}
          role="group"
          aria-label={t.rulesHelp[model.rules]}
        >
          <SponsorBoardMark locale={locale} size={0.3} opacity={0.2} />
          {/* the three other players */}
          {[1, 2, 3].map((d) => {
            const at = seatXY(geo, d);
            return (
              <div
                key={`seat${d}`}
                className={`${s.seat} ${s[`seat${d}`]} ${model.turn === d ? s.seatTurn : ""}`}
                style={{ left: at.x, top: at.y, "--pc": COLORS[model.chars[d]] } as CSSProperties}
              >
                <span className={s.avatar} aria-hidden="true">
                  <TokenArt char={model.chars[d]} />
                </span>
                <span className={s.who}>
                  <b>{model.names[d]}</b>
                  <span className={s.count}>
                    {model.counts[d]}
                    {model.sit[d] > 0 && <em> −{model.sit[d]}</em>}
                  </span>
                </span>
                {model.called[d] && model.counts[d] === 1 && <span className={s.callTag}>{callLabel}</span>}
                <span className={s.backs} aria-label={`${model.counts[d]}`}>
                  {Array.from({ length: Math.min(12, model.counts[d]) }, (_, k) => (
                    <i key={k} className={`${cs.card} ${cs.back} ${s.c8back} ${s.mini}`} style={{ "--k": k } as CSSProperties}>
                      {sponsorBack ? <span className={cs.sponsorBack} style={{ backgroundImage: `url(${sponsorBack})` }} /> : <span className={cs.backArt} />}
                    </i>
                  ))}
                </span>
              </div>
            );
          })}

          {/* you */}
          <div className={`${s.mePlate} ${model.turn === 0 ? s.seatTurn : ""}`} style={{ top: geo.H - geo.handH - 16 } as CSSProperties}>
            <b>{model.names[0]}</b>
            <span className={s.count}>{model.hand.length}</span>
            {model.called[0] && model.hand.length === 1 && <span className={s.callTag}>{callLabel}</span>}
          </div>

          {/* the felt the cards land on */}
          <div
            className={s.felt}
            style={{ left: geo.W / 2, top: geo.topH + geo.midH / 2, width: Math.min(geo.W - 24, geo.tw * 4.6), height: geo.th * (phone ? 1.62 : 1.85) } as CSSProperties}
            aria-hidden="true"
          />
          {/* which way play goes */}
          <div
            className={`${s.ring} ${model.dir === -1 ? s.ringBack : ""}`}
            style={{ left: geo.W / 2, top: geo.topH + geo.midH / 2, width: geo.tw * 3.4, height: geo.th * 1.9 } as CSSProperties}
            aria-hidden="true"
          />

          {/* the stock: tap to draw */}
          <button
            type="button"
            className={`${cs.card} ${cs.back} ${s.c8back} ${s.stock} ${myTurn && (model.opts.draw || model.opts.take) ? s.stockOn : ""} ${hint?.btn ? s.hinted : ""}`}
            style={{ transform: `translate3d(${stockAt.x}px, ${stockAt.y}px, 0)`, width: geo.tw, height: geo.th, "--cw": `${geo.tw}px`, "--ch": `${geo.th}px` } as CSSProperties}
            onClick={tapStock}
            disabled={!myTurn || !(model.opts.draw || model.opts.take)}
            aria-label={`${t.stock} (${model.stock})`}
          >
            {sponsorBack ? <span className={cs.sponsorBack} style={{ backgroundImage: `url(${sponsorBack})` }} /> : <span className={cs.backArt} />}
            <span className={s.stockCount}>{model.stock}</span>
          </button>

          {/* the discard pile */}
          {model.under.map((cc, i) => (
            <div
              key={`u${cc}`}
              className={`${cs.card} ${isRed(cc) ? cs.red : cs.black} ${s.pileCard}`}
              style={
                {
                  transform: `translate3d(${pileAt.x}px, ${pileAt.y}px, 0) rotate(${[-9, 6, -4][i % 3]}deg)`,
                  width: geo.tw,
                  height: geo.th,
                  "--cw": `${geo.tw}px`,
                  "--ch": `${geo.th}px`,
                  zIndex: 20 + i,
                } as CSSProperties
              }
              aria-hidden="true"
            >
              <Face c={cc} compact={geo.tw < 46} />
            </div>
          ))}
          {topCard !== null && (
            <div
              key={`top${topCard}`}
              className={`${cs.card} ${isRed(topCard) ? cs.red : cs.black} ${s.pileCard} ${s.topCard} ${from ? s.fromSeat : ""}`}
              style={
                {
                  transform: `translate3d(${pileAt.x}px, ${pileAt.y}px, 0) rotate(2deg)`,
                  width: geo.tw,
                  height: geo.th,
                  "--cw": `${geo.tw}px`,
                  "--ch": `${geo.th}px`,
                  "--fx": `${(from?.x ?? 0) - geo.tw / 2}px`,
                  "--fy": `${(from?.y ?? 0) - geo.th / 2}px`,
                  zIndex: 30,
                } as CSSProperties
              }
              aria-label={`${t.pile}: ${cardName(topCard, locale)}`}
            >
              <Face c={topCard} compact={geo.tw < 46} />
            </div>
          )}
          {fly && isAction(R, fly.c) && (
            <span key={`imp${fly.c}`} className={s.impact} style={{ left: pileAt.x + geo.tw / 2, top: pileAt.y + geo.th / 2 } as CSSProperties} aria-hidden="true" />
          )}
          {suitShown && (
            <span
              className={s.suitBadge}
              style={{ left: pileAt.x + geo.tw - 8, top: pileAt.y - 10, color: SUIT_COLORS[model.suit] } as CSSProperties}
              aria-label={t.suits[model.suit]}
            >
              <SuitIcon suit={model.suit} className={s.suitIcon} />
            </span>
          )}
          {(model.draw > 0 || model.wait > 0 || model.ask) && (
            <span className={s.pending} style={{ left: geo.W / 2, top: geo.topH + geo.midH / 2 + geo.th / 2 + 6 } as CSSProperties}>
              {model.draw > 0 ? `+${model.draw}` : model.wait > 0 ? t.wait(model.wait) : `→ ${model.ask!.rank}`}
            </span>
          )}

          {/* your hand */}
          {model.hand.map((card, i) => {
            const p = handPos.get(card);
            if (!p) return null;
            const legal = model.legal ? model.legal.has(card) : true;
            const hinted = hint?.card === card;
            const drawn = model.drawn === card;
            const lift = drawn ? -Math.round(geo.ch * 0.2) : myTurn && legal ? -6 : 0;
            return (
              <button
                key={`h${card}`}
                type="button"
                data-hand="1"
                className={`${cs.card} ${isRed(card) ? cs.red : cs.black} ${s.handCard} ${myTurn && !legal ? s.dim : ""} ${hinted ? s.hinted : ""} ${drawn ? s.fresh : ""} ${myTurn && legal ? s.playable : ""}`}
                style={{ transform: `translate3d(${p.x}px, ${p.y + lift}px, 0) rotate(${p.r}deg)`, zIndex: p.z } as CSSProperties}
                onClick={() => tapCard(card)}
                onKeyDown={(e) => onHandKey(e, i)}
                aria-label={cardName(card, locale)}
                aria-disabled={myTurn && !legal ? true : undefined}
              >
                <Face c={card} compact={geo.cw < 46} />
              </button>
            );
          })}
        </div>

        <div className={s.dock}>
          {canCall ? (
            <button
              type="button"
              className={`${s.call} ${armed ? s.callOn : ""}`}
              aria-pressed={armed}
              onClick={() => {
                unlock();
                setArmed(true);
                sfx.tap();
              }}
            >
              {callLabel}
            </button>
          ) : (
            <span />
          )}
          <button
            type="button"
            className={`${s.drawBtn} ${hint?.btn ? s.hinted : ""}`}
            disabled={!btnOn}
            onClick={() => {
              if (!btnOn) return;
              sfx.tap();
              send(btn.move);
            }}
          >
            {btn.label}
          </button>
          {online ? (
            <span />
          ) : (
            <button type="button" className={`${s.side} ${fast ? s.sideOn : ""}`} aria-pressed={fast} onClick={toggleFast}>
              <span aria-hidden="true">⏩</span>
              {t.fast}
            </button>
          )}
        </div>
      </div>

      {/* pick the suit after a wild, or the rank a Makao Jack demands */}
      {choosing && (
        <div className={s.pickLayer} onClick={() => setChoosing(null)}>
          <div className={s.pickCard} role="dialog" aria-label={choosing.kind === "suit" ? t.pickSuit : t.ask} onClick={(e) => e.stopPropagation()}>
            <h2>{choosing.kind === "suit" ? t.pickSuit : t.ask}</h2>
            {choosing.kind === "suit" ? (
              <div className={s.suits}>
                {[0, 1, 3, 2].map((su) => (
                  <button key={su} type="button" className={s.suitBtn} style={{ color: SUIT_COLORS[su] }} onClick={() => pickSuit(su)} aria-label={t.suits[su]} autoFocus={su === 0}>
                    <SuitIcon suit={su} className={s.suitBig} />
                    <small>{t.suits[su]}</small>
                  </button>
                ))}
              </div>
            ) : (
              <div className={s.asks}>
                {DEMANDABLE.map((k) => (
                  <button key={k} type="button" className={s.askBtn} onClick={() => pickAsk(k)}>
                    {RANKS[k - 1]}
                  </button>
                ))}
                <button type="button" className={`${s.askBtn} ${s.askNone}`} onClick={() => pickAsk(0)}>
                  {t.askNone}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}
