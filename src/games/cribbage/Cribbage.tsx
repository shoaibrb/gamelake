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
import { Cascade, ClassicFelt, celebrate, useClassicCards } from "../cards/Cascade";
import type { BoardPile } from "../cards/CardBoard";
import { cardName } from "../cards/CardBoard";
import { CardFace } from "../hearts/CardFace";
import cs from "../cards/cards.module.css";
import { TokenArt } from "../ludo/Board";
import { isRed, label, type Card } from "../cards/cards";
import {
  adviseDiscard,
  advisePeg,
  botDiscard,
  botPeg,
  discard,
  newGame,
  nextHand,
  other,
  playCard,
  skunkOf,
  viewOf,
  type Ev,
  type Game,
  type Level,
  type Play,
  type Score,
  type Seat,
  type ShowCount,
  type View,
} from "./engine";
import { CribBoard } from "./Board";
import { cribbageStrings } from "./strings";
import s from "./cribbage.module.css";

type Mode = Level | "online";
type V = View & { ready?: boolean[] };
type Save = { mode: Level; game: Game; practice: boolean };
type Pegs = [[number, number], [number, number]];

/** What the table shows, which trails the game while its events are played out one by one. */
type Disp = {
  dealNo: number;
  pile: Play[];
  old: Play[];
  count: number;
  scores: Score;
  pegs: Pegs;
  starter: Card | null;
  thrown: [boolean, boolean];
  /** Hands counted in the show so far. */
  counts: ShowCount[];
  /** Lines shown of the last count, and whether its total is in. */
  lines: number;
  counted: boolean;
  call: { text: string; seat: Seat; key: number } | null;
};

const SAVE = "gl-cribbage-save";
const FAST = "gl-cribbage-fast";
/** Timings in ms: [normal, fast] */
const T = {
  bot: [800, 320],
  deal: [650, 300],
  thrown: [380, 180],
  cut: [900, 420],
  play: [520, 240],
  scored: [950, 480],
  go: [800, 400],
  reset: [650, 320],
  showStart: [650, 280],
  line: [560, 230],
  showEnd: [1100, 520],
};
const ME_COLOR = "#FFC93C";
const HOPS_COLOR = "#B6EE2E";
const THEM_COLOR = "#3FB2F5";

function store<X>(k: string, v?: X | null): X | null {
  try {
    if (v === undefined) {
      const raw = localStorage.getItem(k);
      return raw ? (JSON.parse(raw) as X) : null;
    }
    if (v === null) localStorage.removeItem(k);
    else localStorage.setItem(k, JSON.stringify(v));
  } catch {
    /* storage unavailable */
  }
  return null;
}
const pickOne = <X,>(l: readonly X[]) => l[Math.floor(Math.random() * l.length)];

/** Front and back peg for a score and the score before the last points. */
const pegsFor = (score: number, back: number): [number, number] => (score === 0 ? [-1, 0] : [back, score]);
/** The back peg jumps to the new score. */
function hop(p: [number, number], score: number): [number, number] {
  const hi = Math.max(p[0], p[1]);
  if (score === hi) return p;
  return p[0] < p[1] ? [score, p[1]] : [p[0], score];
}
function blankDisp(scores: Score = [0, 0], pegs: Pegs = [
  [-1, 0],
  [-1, 0],
]): Disp {
  return { dealNo: 0, pile: [], old: [], count: 0, scores, pegs, starter: null, thrown: [false, false], counts: [], lines: 0, counted: false, call: null };
}
function dispFrom(v: V): Disp {
  return {
    dealNo: v.dealNo,
    pile: v.series,
    old: v.old,
    count: v.count,
    scores: v.scores,
    pegs: [pegsFor(v.scores[0], v.backs[0]), pegsFor(v.scores[1], v.backs[1])],
    starter: v.starter,
    thrown: v.me === 0 ? [!!v.thrown, v.oppThrown] : [v.oppThrown, !!v.thrown],
    counts: v.shows,
    lines: v.shows.length ? v.shows[v.shows.length - 1].items.length : 0,
    counted: true,
    call: null,
  };
}

/** Layout of the table for a given width. */
function geometry(W: number, phone: boolean) {
  const cw = Math.round(phone ? Math.min(62, Math.max(46, (W - 16) / 6.1)) : Math.min(86, Math.max(60, W / 9.6)));
  const ch = Math.round(cw * 1.4);
  const tw = Math.round(cw * 0.8);
  const th = Math.round(tw * 1.4);
  const ow = Math.round(cw * 0.52);
  const oh = Math.round(ow * 1.4);
  const boardH = phone ? Math.round(Math.max(104, W * 0.3)) : Math.round(Math.min(168, Math.max(120, W * 0.2)));
  const gap = phone ? 8 : 12;
  const topY = boardH + gap;
  const topH = Math.max(oh, 38) + 8;
  const midY = topY + topH + gap;
  const midH = th + 30;
  const handY = midY + midH + gap;
  const handH = 26 + ch + 8;
  const H = handY + handH;
  return { W, H, cw, ch, tw, th, ow, oh, boardH, gap, topY, topH, midY, midH, handY, handH };
}
type Geo = ReturnType<typeof geometry>;

/** Where the cards of the middle row go: the deck and starter, the pile, the crib. */
function midXY(g: Geo) {
  const y = g.midY + 24;
  const deckX = 6;
  const starterX = deckX + Math.round(g.tw * 0.5);
  const cribX = g.W - g.tw - 6;
  const pileL = starterX + g.tw + 10;
  const pileR = cribX - 10;
  return { y, deckX, starterX, cribX, pileL, pileR };
}

type Sprite = {
  key: string;
  c: Card | null;
  x: number;
  y: number;
  w: number;
  h: number;
  z: number;
  r?: number;
  from?: { x: number; y: number };
  cls?: string;
};

export function Cribbage({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const vs = vsStrings[locale];
  const t = cribbageStrings[locale];
  const o = onlineStrings[locale];
  const sponsorBack = useSponsorBack();
  const embedded = !!useEmbed();
  const [mode, setModeState] = useState<Mode>("easy");
  const [game, setGameState] = useState<Game | null>(null);
  const [sel, setSel] = useState<Card[]>([]);
  const [hint, setHint] = useState<{ cards: Card[]; text: string } | null>(null);
  const [fast, setFast] = useState(false);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState("");
  const [profile, setProfile] = useState<Profile | null>(null);
  const [tally, setTally] = useState<Tally>({ w: 0, l: 0, d: 0 });
  const [end, setEndState] = useState<EndCard | null>(null);
  const [phone, setPhone] = useState(false);
  const [disp, setDispState] = useState<Disp>(() => blankDisp());
  const [busy, setBusyState] = useState(false);
  /** Which finished count of the show is open (null: the latest). */
  const [showTab, setShowTab] = useState<number | null>(null);
  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const board = useRef<HTMLDivElement>(null);
  const { classic, toggle: toggleClassic, cascade, live: classicLive } = useClassicCards("cribbage");

  const gameRef = useRef<Game | null>(null);
  const profileRef = useRef<Profile | null>(null);
  profileRef.current = profile;
  const modeRef = useRef<Mode>("easy");
  const fastRef = useRef(false);
  const practice = useRef(false);
  const dispRef = useRef(disp);
  const busyRef = useRef(false);
  const timers = useRef<number[]>([]);
  const ptimers = useRef<number[]>([]);
  const queue = useRef<Ev[]>([]);
  const seen = useRef<{ key: string; n: number } | null>(null);
  const localId = useRef(0);
  /** Finishes the show count being animated at once (a tap on the panel). */
  const skipNow = useRef<(() => void) | null>(null);
  const pendingEnd = useRef<EndCard | null>(null);
  /** The timer that plays the next queued event. */
  const nextId = useRef<number | null>(null);

  const setGame = (g: Game | null) => {
    gameRef.current = g;
    setGameState(g);
  };
  const setMode = (m: Mode) => {
    modeRef.current = m;
    setModeState(m);
  };
  const setDisp = (f: (d: Disp) => Disp) => {
    dispRef.current = f(dispRef.current);
    setDispState(dispRef.current);
  };
  const setBusy = (b: boolean) => {
    busyRef.current = b;
    setBusyState(b);
  };
  /** An end card waits until the table has finished showing what happened. */
  const setEnd = useCallback((e: EndCard | null) => {
    if (e && busyRef.current) {
      pendingEnd.current = e;
      return;
    }
    pendingEnd.current = null;
    setEndState(e);
  }, []);
  const ms = (k: keyof typeof T) => T[k][fastRef.current ? 1 : 0];
  const later = (fn: () => void, d: number) => {
    timers.current.push(window.setTimeout(fn, d));
  };
  const clearTimers = () => {
    timers.current.forEach((id) => clearTimeout(id));
    timers.current = [];
  };
  const clearPlayer = () => {
    ptimers.current.forEach((id) => clearTimeout(id));
    ptimers.current = [];
    queue.current = [];
    skipNow.current = null;
    nextId.current = null;
    setBusy(false);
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

  /* ---------------------------------------------------------------- */
  /* Online                                                             */
  /* ---------------------------------------------------------------- */

  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const table = useTable({
    game: "cribbage",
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
  const ogRef = useRef<V | null>(null);
  const round = useOnlineRound({
    table,
    locale,
    game: "cribbage",
    active: online,
    profile,
    setProfile: (p) => {
      setProfile(p);
      setTally(readTally("cribbage-online"));
    },
    // the end card carries the skunk, and waits for the show to finish counting
    setEnd: (e) => {
      const og0 = ogRef.current;
      if (e && og0?.over && og0.winner !== null) {
        const lo = og0.scores[other(og0.winner)];
        const sk = lo < 61 ? 2 : lo < 91 ? 1 : 0;
        const loser = og0.winner === og0.me ? round.nameOf(other(og0.me)) : t.you;
        e = {
          ...e,
          body: sk ? (sk === 2 ? t.doubleSkunk(loser) : t.skunk(loser)) : e.body,
          cells: [
            ...e.cells,
            { label: t.score, value: `${og0.scores[og0.me]}–${og0.scores[other(og0.me)]}` },
            ...(sk ? [{ label: "🦨", value: sk === 2 ? t.doubleSkunkLabel : t.skunkLabel }] : []),
          ],
        };
      }
      setEnd(e);
    },
    say,
    fireworks: () => particles.current?.fireworks(),
    narrate: false,
  });
  const view = round.view;
  const og = online && view?.g ? (view.g as V) : null;
  ogRef.current = og;

  /* ---------------------------------------------------------------- */
  /* The model: the local game or the table's view, from my side        */
  /* ---------------------------------------------------------------- */

  const v: V | null = online ? og : game ? viewOf(game, 0) : null;
  const vRef = useRef(v);
  vRef.current = v;
  const me: Seat = v?.me ?? 0;
  const opp = other(me);
  const oppName = online ? (view ? round.nameOf(opp) : "") || "…" : "Hops";
  const oppIsHops = !online || !!view?.seats[opp]?.bot;
  const oppColor = oppIsHops ? HOPS_COLOR : THEM_COLOR;
  const srcKey = online ? (view ? `online:${view.code}:${view.round}` : "online") : `local:${localId.current}`;

  /* ---------------------------------------------------------------- */
  /* Playing the events out                                             */
  /* ---------------------------------------------------------------- */

  const callKey = useRef(0);
  const call = (text: string, seat: Seat) => {
    callKey.current++;
    setDisp((d) => ({ ...d, call: { text, seat, key: callKey.current } }));
  };
  const scoreTo = (sc: Score) =>
    setDisp((d) => ({ ...d, scores: sc, pegs: [hop(d.pegs[0], sc[0]), hop(d.pegs[1], sc[1])] as Pegs }));

  /** Show one event; returns how long to wait before the next. */
  function apply(e: Ev): number {
    const cur = vRef.current;
    const meNow = cur?.me ?? 0;
    const who = (p: Seat) => (p === meNow ? t.you : oppNameRef.current);
    switch (e.k) {
      case "deal": {
        setShowTab(null);
        setSel([]);
        setHint(null);
        setDisp((d) => ({ ...blankDisp(d.scores, d.pegs), dealNo: e.no }));
        sfx.flag();
        say("idle", t.pickTwo(t.cribOf(oppNameRef.current, e.dealer === meNow)));
        return ms("deal");
      }
      case "thrown":
        setDisp((d) => {
          const thrown = d.thrown.slice() as [boolean, boolean];
          thrown[e.p] = true;
          return { ...d, thrown };
        });
        sfx.snap();
        return ms("thrown");
      case "cut":
        setDisp((d) => ({ ...d, starter: e.c }));
        sfx.flag();
        if (e.heels) {
          // the dealer is whoever the 2 points went to
          const dealer: Seat = e.score[0] !== dispRef.current.scores[0] ? 0 : 1;
          scoreTo(e.score);
          call(t.heelsCall, dealer);
          say(dealer === meNow ? "happy" : "nervous", t.heels(oppNameRef.current, dealer === meNow));
          haptic(15);
          return ms("cut") + ms("scored");
        }
        say("idle", t.cutCard(label(e.c)));
        return ms("cut");
      case "play":
        setDisp((d) => ({ ...d, pile: [...d.pile, { p: e.p, c: e.c }], count: e.count }));
        sfx.snap();
        if (e.pts > 0) {
          scoreTo(e.score);
          call(e.pegs.map((x) => t.call(x.k, x.n, x.pts)).join(" · "), e.p);
          sfx.pop(Math.min(8, e.pts));
          if (e.p === meNow) haptic(12);
          else if (!online) say("happy", pickOne(vs.hop.happy));
          return ms("scored");
        }
        return ms("play");
      case "go":
        call(t.go, e.p);
        say(e.p === meNow ? "think" : "idle", t.saysGo(who(e.p), e.p === meNow));
        sfx.tap();
        return ms("go");
      case "point":
        scoreTo(e.score);
        call(e.last ? t.lastPoint : t.goPoint, e.p);
        sfx.pop(1);
        return ms("go");
      case "reset":
        setDisp((d) => ({ ...d, old: [...d.old, ...d.pile], pile: [], count: 0, call: null }));
        return ms("reset");
      case "show":
        return showCount(e.show, e.score);
      case "win":
        if (!online) {
          const g = gameRef.current;
          if (g) finish(g);
        }
        return 0;
    }
  }

  /** A hand counted in the show, line by line ("Fifteen 2, fifteen 4, a pair is 6…"), then the pegs move. */
  function showCount(sc: ShowCount, score: Score): number {
    const meNow = vRef.current?.me ?? 0;
    setShowTab(null);
    setDisp((d) => ({ ...d, old: [...d.old, ...d.pile], pile: [], count: 0, call: null, counts: [...d.counts, sc], lines: 0, counted: false }));
    const n = sc.items.length;
    const start = ms("showStart");
    const step = ms("line");
    const local: number[] = [];
    let done = false;
    const finishCount = () => {
      if (done) return;
      done = true;
      local.forEach((id) => clearTimeout(id));
      setDisp((d) => ({ ...d, lines: n, counted: true }));
      scoreTo(score);
      const chant = chantOf(sc);
      if (sc.p === meNow) {
        say(sc.total >= 12 ? "happy" : "idle", chant);
        if (sc.total >= 12) {
          const r = board.current?.getBoundingClientRect();
          const st = stage.current?.getBoundingClientRect();
          if (r && st) particles.current?.splash(r.left - st.left + r.width / 2, r.top - st.top + r.height / 2, 14);
          haptic([20, 30, 20]);
        }
      } else say(sc.total >= 12 ? "win" : "think", chant);
      if (sc.total > 0) sfx.flag();
    };
    for (let k = 1; k <= n; k++) {
      const id = window.setTimeout(() => {
        setDisp((d) => ({ ...d, lines: k }));
        sfx.pop(Math.min(8, k));
        // Hops counts it out loud as it builds up
        say(sc.p === meNow ? "happy" : "think", chantOf(sc, k));
      }, start + (k - 1) * step);
      local.push(id);
      ptimers.current.push(id);
    }
    const fin = window.setTimeout(finishCount, start + n * step + 150);
    local.push(fin);
    ptimers.current.push(fin);
    skipNow.current = () => {
      finishCount();
      skipNow.current = null;
      // and move on sooner
      if (nextId.current !== null) {
        clearTimeout(nextId.current);
        nextId.current = window.setTimeout(run, ms("showEnd") * 0.6);
        ptimers.current.push(nextId.current);
      }
    };
    return start + n * step + 150 + ms("showEnd");
  }

  const chantOf = (sc: ShowCount, upTo = sc.items.length) => {
    if (!sc.items.length) return t.nineteen;
    let tot = 0;
    const parts = sc.items.slice(0, upTo).map((it) => {
      tot += it.pts;
      return t.line(it.k, it.cards.length, tot);
    });
    const s0 = parts.join(", ");
    return s0.charAt(0).toUpperCase() + s0.slice(1) + (upTo < sc.items.length ? "…" : ".");
  };

  const oppNameRef = useRef(oppName);
  oppNameRef.current = oppName;

  /** Play queued events one after another. */
  const run = () => {
    const e = queue.current.shift();
    nextId.current = null;
    if (!e) {
      skipNow.current = null;
      setBusy(false);
      if (pendingEnd.current) {
        const pe = pendingEnd.current;
        pendingEnd.current = null;
        setEndState(pe);
      }
      return;
    }
    setBusy(true);
    // a fresh count needs a moment for everyone to see the last cards first
    const pre = e.k === "reset" ? ms("reset") : 0;
    const go = () => {
      const wait = apply(e);
      nextId.current = window.setTimeout(run, wait);
      ptimers.current.push(nextId.current);
    };
    if (pre) ptimers.current.push(window.setTimeout(go, pre));
    else go();
  };

  // new events from the game (or the table): queue them; a new game or a gap redraws the table at once
  useEffect(() => {
    if (!v) {
      seen.current = null;
      clearPlayer();
      setBusy(false);
      return;
    }
    const prev = seen.current;
    seen.current = { key: srcKey, n: v.n };
    if (!prev || prev.key !== srcKey) {
      clearPlayer();
      dispRef.current = dispFrom(v);
      setDispState(dispRef.current);
      // a table joined mid-deal: say what to do
      if (online && v.phase === "discard" && !v.thrown) say("idle", t.pickTwo(t.cribOf(oppName, v.dealer === me)));
      return;
    }
    const fresh = v.ev.filter((e) => e.n > prev.n);
    if (!fresh.length) return;
    if (fresh[0].n !== prev.n + 1) {
      clearPlayer();
      setBusy(false);
      dispRef.current = dispFrom(v);
      setDispState(dispRef.current);
      return;
    }
    const idle = !busyRef.current;
    queue.current.push(...fresh);
    if (idle) run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [srcKey, v?.n]);

  useEffect(
    () => () => {
      ptimers.current.forEach((id) => clearTimeout(id));
      timers.current.forEach((id) => clearTimeout(id));
    },
    [],
  );

  /* ---------------------------------------------------------------- */
  /* Local game flow                                                    */
  /* ---------------------------------------------------------------- */

  const level = (): Level => (modeRef.current === "online" ? "medium" : modeRef.current);

  const save = (g: Game) => {
    const m = modeRef.current;
    if (m === "online") return;
    store<Save>(SAVE, g.over ? null : { mode: m, game: g, practice: practice.current });
  };
  /** Hops throws his two cards as soon as the cards are dealt. */
  const hopsThrows = (g: Game): Game => {
    const h = g.hand;
    if (h.phase !== "discard" || h.thrown[1]) return g;
    return discard(g, 1, botDiscard(h.hands[1], h.dealer === 1, level(), Math.random)) ?? g;
  };
  const commit = (g: Game) => {
    setGame(g);
    save(g);
  };

  function begin(m: Mode, quiet = false) {
    if (!quiet) unlock();
    clearTimers();
    setMode(m);
    setEndState(null);
    pendingEnd.current = null;
    setHint(null);
    setSel([]);
    practice.current = false;
    cascade.current?.clear();
    setTally(readTally(`cribbage-${m}`));
    localId.current++;
    // a fresh game starts on a clean table, then its first events play out
    const g0 = newGame(Math.random, Math.random() < 0.5 ? 0 : 1);
    seen.current = { key: `local:${localId.current}`, n: 0 };
    clearPlayer();
    dispRef.current = blankDisp();
    setDispState(dispRef.current);
    commit(hopsThrows(g0));
  }

  // Hops' pegging turns, once the table has caught up
  useEffect(() => {
    if (online || !game || busy || game.over || end) return;
    const h = game.hand;
    if (h.phase === "peg" && h.turn === 1) {
      const g = game;
      const id = window.setTimeout(() => {
        if (gameRef.current !== g) return;
        const ng = playCard(g, 1, botPeg(g.hand, 1, level(), Math.random));
        if (ng) commit(ng);
      }, ms("bot"));
      timers.current.push(id);
      say("think", t.thinking("Hops"));
      return () => clearTimeout(id);
    }
    if (h.phase === "peg" && h.turn === 0) say("idle", t.yourTurn(h.count));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [game, busy, online, end]);

  function nextDeal() {
    unlock();
    if (online) {
      table.send({ t: "move", m: { next: true } });
      return;
    }
    const g = gameRef.current;
    if (!g || g.over || g.hand.phase !== "done") return;
    commit(hopsThrows(nextHand(g, Math.random)));
  }

  function finish(g: Game) {
    store(SAVE, null);
    const m = modeRef.current as Level;
    const youWon = g.winner === 0;
    const sk = skunkOf(g);
    const r = finishVs("cribbage", m, youWon ? "won" : "lost", profileRef.current, practice.current);
    setProfile(r.profile);
    setTally(r.tally);
    const margin = Math.abs(g.scores[0] - g.scores[1]);
    const loser = youWon ? "Hops" : t.you;
    const card: EndCard = {
      result: youWon ? "won" : "lost",
      title: youWon ? vs.youWin : t.wins("Hops"),
      body: sk ? (sk === 2 ? t.doubleSkunk(loser) : t.skunk(loser)) : youWon ? vs.winBody : vs.loseBody,
      stars: youWon ? (sk ? 3 : margin >= 15 ? 2 : 1) : 0,
      cells: [
        { label: t.score, value: `${g.scores[0]}–${g.scores[1]}` },
        { label: t.deal, value: String(g.dealNo) },
        ...(sk ? [{ label: "🦨", value: sk === 2 ? t.doubleSkunkLabel : t.skunkLabel }] : []),
      ],
      xp: r.xp,
      hats: r.hats,
      leveled: r.leveled,
      primary: { label: c.playAgain, onClick: () => begin(m) },
    };
    if (youWon) {
      say("lost", pickOne(vs.hop.lost));
      celebrate({
        classic: classicLive.current,
        cascade: cascade.current,
        table: winTable,
        cheer: () => {
          sfx.win();
          haptic([20, 40, 20, 40, 60]);
        },
        lake: () => particles.current?.fireworks(),
        show: () => setEndState(card),
      });
    } else {
      sfx.boom();
      say("win", pickOne(vs.hop.win));
      later(() => setEndState(card), 1400);
    }
  }

  /** The classic win: every card, a pile per suit along the middle, bounces off the table. */
  const winTable = () => {
    const g = geoRef.current;
    const m = midXY(g);
    const piles: BoardPile[] = [0, 1, 2, 3].map((k) => ({
      key: `found${k}`,
      x: m.pileL + k * (g.tw + 6),
      y: m.y,
      cards: Array.from({ length: 13 }, (_, r) => ({ id: k * 13 + r, up: true })),
      slot: "none" as const,
    }));
    return { board: board.current, piles, cw: g.tw, ch: g.th };
  };

  /* ---------------------------------------------------------------- */
  /* Taps                                                               */
  /* ---------------------------------------------------------------- */

  const canThrow = !!v && v.phase === "discard" && !v.thrown && !v.over && (!online || round.live);
  const myTurn = !!v && v.phase === "peg" && v.turn === me && !v.over && !busy && (!online || round.live);
  const legal = useMemo(() => new Set(myTurn && v ? v.legal : []), [myTurn, v]);

  const tapCard = (card: Card) => {
    unlock();
    if (!v || end) return;
    if (v.phase === "discard") {
      if (!canThrow) return;
      setSel((cur) => (cur.includes(card) ? cur.filter((x) => x !== card) : cur.length < 2 ? [...cur, card] : [cur[1], card]));
      sfx.tap();
      return;
    }
    if (v.phase !== "peg") return;
    if (!myTurn) {
      if (v.turn !== me) say("think", t.notYet);
      return;
    }
    if (!legal.has(card)) {
      sfx.unflag();
      say("think", t.tooHigh(v.count));
      return;
    }
    setHint(null);
    haptic(8);
    if (online) {
      table.send({ t: "move", m: { card } });
      return;
    }
    const g = gameRef.current;
    if (!g) return;
    const ng = playCard(g, 0, card);
    if (ng) commit(ng);
  };

  const throwCards = () => {
    if (!canThrow || sel.length !== 2 || !v) return;
    unlock();
    setHint(null);
    const cards = sel.slice();
    setSel([]);
    if (online) {
      table.send({ t: "move", m: { discard: cards } });
      say("think", t.waitThrow(oppName));
      return;
    }
    const g = gameRef.current;
    if (!g) return;
    const ng = discard(g, 0, cards);
    if (ng) commit(ng);
  };

  /** "Teach me": the two cards worth the most to throw, or the best card to peg, and why. A taught game is practice. */
  const teachNow = () => {
    if (online || !v) return;
    unlock();
    if (canThrow) {
      practice.current = true;
      const a = adviseDiscard(v.hand, v.dealer === me);
      const crib = t.cribOf("Hops", v.dealer === me);
      const toss = `${label(a.toss[0])} ${t.and} ${label(a.toss[1])}`;
      const text = `${t.teachDiscard(toss, a.keep.map(label).join(" "), a.now, (Math.round(a.hand * 10) / 10).toLocaleString(locale))} ${t.cribNote[a.note](crib)}`;
      setSel(a.toss);
      setHint({ cards: a.toss, text });
      say("think", text);
      const g = gameRef.current;
      if (g) save(g);
      return;
    }
    if (myTurn && game) {
      const a = advisePeg(game.hand, 0, Math.random);
      if (!a) return;
      practice.current = true;
      const text = t.teachPeg[a.why](a.count, a.run);
      setHint({ cards: [a.card], text });
      say("think", text);
    }
  };
  const toggleFast = () => {
    const f = !fastRef.current;
    fastRef.current = f;
    setFast(f);
    store(FAST, f);
  };

  // a new deal clears the pick
  useEffect(() => {
    setSel([]);
  }, [v?.dealNo, srcKey]);

  // online: say whose turn it is once the table has caught up
  useEffect(() => {
    if (!online || !og || busy || view?.status !== "playing") return;
    if (og.phase === "peg") {
      if (og.turn === og.me) say("idle", t.yourTurn(og.count));
      else say("think", t.thinking(oppName));
    } else if (og.phase === "discard" && og.thrown && !og.oppThrown) say("think", t.waitThrow(oppName));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, og?.n, busy, view?.status]);

  /* ---------------------------------------------------------------- */
  /* Start-up                                                           */
  /* ---------------------------------------------------------------- */

  useEffect(() => {
    setProfile(loadProfile());
    const f = store<boolean>(FAST);
    fastRef.current = !!f;
    setFast(!!f);
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      setTally(readTally("cribbage-online"));
      say("idle", o.pickTitle);
      void table.join(code.toUpperCase());
      return clearTimers;
    }
    const sv = store<Save>(SAVE);
    if (sv?.game?.hand && !sv.game.over && (sv.mode === "easy" || sv.mode === "medium" || sv.mode === "hard")) {
      setMode(sv.mode);
      setTally(readTally(`cribbage-${sv.mode}`));
      practice.current = !!sv.practice;
      localId.current++;
      setGame(sv.game);
      say("happy", t.resume);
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
  const geo = useMemo(() => geometry(Math.min(phone ? 640 : 860, Math.max(280, (size.w || 372) - padX)), phone), [size.w, phone, padX]);
  const geoRef = useRef(geo);
  geoRef.current = geo;
  const mid = midXY(geo);

  const hintCards = new Set(hint?.cards ?? []);
  const discarding = !!v && v.phase === "discard";
  const myCards: Card[] = !v ? [] : v.phase === "discard" ? v.hand : v.phase === "peg" ? v.left : [];

  // where my cards sit
  const handPos = useMemo(() => {
    const n = myCards.length;
    const out = new Map<Card, { x: number; y: number; r: number }>();
    const maxStep = geo.cw + (phone ? 4 : 10);
    const step = n > 1 ? Math.min(maxStep, (geo.W - 12 - geo.cw) / (n - 1)) : 0;
    const width = geo.cw + step * (n - 1);
    const x0 = (geo.W - width) / 2;
    myCards.forEach((card, i) => {
      const off = i - (n - 1) / 2;
      out.set(card, { x: x0 + i * step, y: geo.handY + 26 + off * off * 1.2, r: off * 1.6 });
    });
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [myCards.join(), geo, phone]);
  const lastHand = useRef(new Map<Card, { x: number; y: number }>());
  handPos.forEach((p, k) => lastHand.current.set(k, { x: p.x, y: p.y }));

  // the other player's backs, centred in the top row
  const oppCount = !v
    ? 0
    : v.phase === "discard"
      ? disp.thrown[opp]
        ? 4
        : 6
      : v.phase === "peg"
        ? 4 - [...disp.pile, ...disp.old].filter((x) => x.p === opp).length
        : 0;
  const oppRowY = geo.topY + (geo.topH - geo.oh) / 2;
  const oppStep = geo.ow * 0.62;
  // centred, but clear of the name plate on the left
  const oppX0 = Math.max((geo.W - (geo.ow + oppStep * Math.max(0, oppCount - 1))) / 2, phone ? 182 : 230);
  const oppSeat = { x: geo.W / 2 - geo.tw / 2, y: geo.topY };

  const sprites: Sprite[] = [];
  if (v && disp.dealNo) {
    // the deck, and the starter turned on it
    sprites.push({ key: "deck", c: null, x: mid.deckX, y: mid.y, w: geo.tw, h: geo.th, z: 2, cls: s.deck });
    if (disp.starter !== null)
      sprites.push({ key: `st${disp.starter}`, c: disp.starter, x: mid.starterX, y: mid.y, w: geo.tw, h: geo.th, z: 3, r: 4, from: { x: mid.deckX, y: mid.y } });
    // the crib
    const cribCards: { key: string; from: { x: number; y: number } }[] = [];
    const mine = v.thrown ?? [];
    for (const p of [other(v.dealer), v.dealer] as Seat[]) {
      if (!disp.thrown[p]) continue;
      if (p === me) mine.forEach((cc) => cribCards.push({ key: `k${cc}`, from: lastHand.current.get(cc) ?? { x: geo.W / 2, y: geo.handY } }));
      else [0, 1].forEach((i) => cribCards.push({ key: `ko${i}`, from: oppSeat }));
    }
    if (!(v.phase === "done" && disp.counts.length >= 3))
      cribCards.forEach((k, i) => sprites.push({ key: k.key, c: null, x: mid.cribX + i * 1.5, y: mid.y - i * 1.5, w: geo.tw, h: geo.th, z: 10 + i, from: k.from }));
    // the pile
    const n = disp.pile.length;
    const pStep = n > 1 ? Math.min(geo.tw * 0.5, (mid.pileR - mid.pileL - geo.tw) / Math.max(1, n - 1)) : 0;
    const pW = geo.tw + pStep * Math.max(0, n - 1);
    const px0 = mid.pileL + Math.max(0, (mid.pileR - mid.pileL - pW) / 2);
    disp.pile.forEach((x, i) =>
      sprites.push({
        key: `p${x.c}`,
        c: x.c,
        x: px0 + i * pStep,
        y: mid.y + (x.p === me ? 3 : -3),
        w: geo.tw,
        h: geo.th,
        z: 30 + i,
        r: x.p === me ? 2 : -2,
        from: x.p === me ? (lastHand.current.get(x.c) ?? { x: geo.W / 2, y: geo.handY }) : oppSeat,
        cls: hintCards.has(x.c) ? s.hinted : undefined,
      }),
    );
    // cards from earlier counts lie face down in front of whoever played them
    const myOld = disp.old.filter((x) => x.p === me);
    const theirOld = disp.old.filter((x) => x.p !== me);
    myOld.forEach((x, i) => sprites.push({ key: `o${x.c}`, c: null, x: geo.W - geo.tw - 6 - i * 2, y: geo.handY + 26 + (geo.ch - geo.th) - i * 2, w: geo.tw, h: geo.th, z: 5 + i, from: { x: mid.pileL, y: mid.y } }));
    theirOld.forEach((x, i) => sprites.push({ key: `o${x.c}`, c: null, x: geo.W - geo.ow - 8 - i * 2, y: oppRowY - i * 1.5, w: geo.ow, h: geo.oh, z: 5 + i, from: { x: mid.pileL, y: mid.y } }));
    // the other hand, face down
    for (let i = 0; i < oppCount; i++) sprites.push({ key: `b${i}`, c: null, x: oppX0 + i * oppStep, y: oppRowY, w: geo.ow, h: geo.oh, z: 20 + i, r: (i - (oppCount - 1) / 2) * 3, from: { x: mid.deckX, y: mid.y } });
  }

  const myPlate = { score: disp.scores[me], color: ME_COLOR };
  const theirPlate = { score: disp.scores[opp], color: oppColor };
  const turnSeat: Seat | null = v && !busy && v.phase === "peg" && !v.over ? v.turn : null;
  const myDealer = v?.dealer === me;
  const cribLabel = v ? t.cribOf(oppName, myDealer) : t.crib;

  // the show panel: the count being made, or one picked from the tabs
  const counts = disp.counts;
  const showing = counts.length > 0;
  const tab = showTab !== null && showTab < counts.length && disp.counted ? showTab : counts.length - 1;
  const sc = showing ? counts[tab] : null;
  const latest = tab === counts.length - 1;
  const lines = sc ? (latest ? disp.lines : sc.items.length) : 0;
  const counted = latest ? disp.counted : true;
  const shownItems = sc ? sc.items.slice(0, lines) : [];
  const running = shownItems.reduce((a, x) => a + x.pts, 0);
  const lit = new Set(lines > 0 && sc && !counted ? sc.items[lines - 1].cards : []);
  const showFinished = !!v && v.phase === "done" && !busy && counts.length >= v.shows.length;
  const iAmReady = online && og ? !!og.ready?.[og.me] : false;

  const state = !v
    ? "wait"
    : v.over && !busy
      ? "over"
      : canThrow && !busy
        ? "discard"
        : myTurn
          ? "peg"
          : showFinished && !v.over
            ? "show"
            : "wait";

  const onHandKey = (e: RKeyboardEvent<HTMLButtonElement>, i: number) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const list = board.current?.querySelectorAll<HTMLButtonElement>("button[data-hand]");
    if (!list?.length) return;
    list[Math.max(0, Math.min(list.length - 1, i + (e.key === "ArrowRight" ? 1 : -1)))].focus();
  };

  const modes = [{ id: "easy", label: c.easy }, { id: "medium", label: c.medium }, { id: "hard", label: c.hard }, ...onlineMode(table, embedded, "online", o.online)];

  const turnLabel = !v
    ? "—"
    : v.over
      ? "—"
      : v.phase === "discard"
        ? v.thrown
          ? t.waitThrow(oppName)
          : t.toCrib
        : turnSeat === null
          ? "—"
          : turnSeat === me
            ? vs.yourTurn
            : online
              ? o.theirTurn(oppName)
              : t.thinking(oppName);
  const lesson = online ? null : (hint?.text ?? null);
  const renderBack = () => (sponsorBack ? <span className={cs.sponsorBack} style={{ backgroundImage: `url(${sponsorBack})` }} /> : <span className={cs.backArt} />);

  return (
    <GameShell
      locale={locale}
      scene="solitaire"
      modes={modes}
      mode={mode}
      onMode={(m) => {
        if (online && m !== "online") table.leave();
        clearTimers();
        if (m === "online") {
          table.setProblem(null);
          setMode("online");
          setGame(null);
          setEndState(null);
          setHint(null);
          setTally(readTally("cribbage-online"));
          store(SAVE, null);
          say("idle", o.pickTitle);
          return;
        }
        store(SAVE, null);
        begin(m as Mode);
      }}
      stats={
        <>
          <span className={sh.turn}>
            <span className={sh.turnDot} style={{ background: turnSeat === null ? "var(--surface-raised)" : turnSeat === me ? ME_COLOR : oppColor }} />
            {turnLabel}
          </span>
          <Stat label={`${vs.wins} / ${vs.losses}`}>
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
      help={t.help}
      coach={{ id: "cribbage", title: t.coachTitle, steps: t.coach }}
      lesson={lesson}
      teach={online ? null : { onClick: teachNow, disabled: !(canThrow || myTurn) }}
      classic={{ on: classic, onToggle: toggleClassic, bg: "#0b7a3b" }}
      below={online ? <OnlineBar table={table} locale={locale} colors={me === 0 ? [ME_COLOR, oppColor] : [oppColor, ME_COLOR]} /> : undefined}
      overlay={online ? end ? null : <OnlineOverlay table={table} locale={locale} game="cribbage" /> : null}
    >
      {classic && <ClassicFelt />}
      <div className={s.wrap}>
        <div
          ref={board}
          className={`${s.table} ${classic ? `${cs.classic} ${s.classic}` : ""}`}
          style={{ width: geo.W, height: geo.H } as CSSProperties}
          role="group"
          aria-label={t.help}
          data-state={state}
          data-scores={`${disp.scores[me]}-${disp.scores[opp]}`}
        >
          <div className={s.boardAt} style={{ height: geo.boardH }}>
            <CribBoard
              width={geo.W}
              height={geo.boardH}
              top={{ pegs: disp.pegs[opp], color: oppColor, label: t.pegsAt(oppName, disp.scores[opp]) }}
              bottom={{ pegs: disp.pegs[me], color: ME_COLOR, label: t.pegsAt(t.you, disp.scores[me]) }}
              classic={classic}
              locale={locale}
              label={t.board}
            />
          </div>

          {/* the other player */}
          <div className={`${s.plate} ${turnSeat === opp ? s.plateTurn : ""}`} style={{ left: 6, top: geo.topY + (geo.topH - 36) / 2, "--pc": theirPlate.color } as CSSProperties}>
            <span className={s.avatar} aria-hidden="true">
              <TokenArt char={oppIsHops ? 1 : 3} />
            </span>
            <span className={s.who}>
              <b>{oppName}</b>
              <span className={s.pts}>{theirPlate.score}</span>
            </span>
            {v && v.dealer === opp && <span className={s.dealerTag}>{t.crib}</span>}
          </div>

          {/* the count, over the pile */}
          {v && v.phase === "peg" && (
            <div className={`${s.count} ${disp.count >= 25 ? s.countHigh : ""}`} style={{ left: (mid.pileL + mid.pileR) / 2, top: geo.midY }} aria-live="polite">
              {t.count} <b>{disp.count}</b>
            </div>
          )}
          {v && disp.dealNo > 0 && (
            <span className={s.cribLabel} style={{ left: mid.cribX + geo.tw / 2, top: mid.y + geo.th + 3 }}>
              {cribLabel}
            </span>
          )}

          {/* the cards on the table */}
          {sprites.map((p) => (
            <div
              key={p.key}
              className={`${cs.card} ${p.c === null ? cs.back : isRed(p.c) ? cs.red : cs.black} ${s.sprite} ${p.from ? s.fly : ""} ${p.cls ?? ""}`}
              style={
                {
                  width: p.w,
                  height: p.h,
                  "--cw": `${p.w}px`,
                  "--ch": `${p.h}px`,
                  transform: `translate3d(${p.x}px, ${p.y}px, 0) rotate(${p.r ?? 0}deg)`,
                  "--fx": `${p.from?.x ?? p.x}px`,
                  "--fy": `${p.from?.y ?? p.y}px`,
                  zIndex: p.z,
                } as CSSProperties
              }
              aria-label={p.c !== null ? cardName(p.c) : undefined}
              aria-hidden={p.c === null ? true : undefined}
            >
              {p.c !== null ? <CardFace c={p.c} classic={classic} compact={p.w < 46} /> : renderBack()}
            </div>
          ))}

          {/* a call-out over the pile: 15 for 2, Go… */}
          {disp.call && (
            <div
              key={disp.call.key}
              className={`${s.call} ${disp.call.seat === me ? s.callMe : s.callThem}`}
              style={{ left: (mid.pileL + mid.pileR) / 2, top: disp.call.seat === me ? mid.y + geo.th - 6 : mid.y - 4, "--pc": disp.call.seat === me ? ME_COLOR : oppColor } as CSSProperties}
            >
              {disp.call.text}
            </div>
          )}

          {/* you */}
          <div className={`${s.plate} ${s.mePlate} ${turnSeat === me ? s.plateTurn : ""}`} style={{ left: 6, top: geo.handY - 2, "--pc": myPlate.color } as CSSProperties}>
            <span className={s.dot} aria-hidden="true" />
            <span className={s.who}>
              <b>{t.you}</b>
              <span className={s.pts}>{myPlate.score}</span>
            </span>
            {v && v.dealer === me && <span className={s.dealerTag}>{t.crib}</span>}
          </div>

          {/* your hand */}
          {myCards.map((card, i) => {
            const p = handPos.get(card);
            if (!p) return null;
            const ok = myTurn ? legal.has(card) : true;
            const picked = discarding && sel.includes(card);
            const lift = picked ? -Math.round(geo.ch * 0.2) : myTurn && ok ? -4 : 0;
            return (
              <button
                key={`h${card}`}
                type="button"
                data-hand="1"
                data-legal={myTurn && ok ? "1" : undefined}
                className={`${cs.card} ${isRed(card) ? cs.red : cs.black} ${s.handCard} ${s.fly} ${myTurn && !ok ? s.dim : ""} ${picked ? s.picked : ""} ${hintCards.has(card) ? s.hinted : ""} ${(myTurn && ok) || canThrow ? s.playable : ""}`}
                style={
                  {
                    width: geo.cw,
                    height: geo.ch,
                    "--cw": `${geo.cw}px`,
                    "--ch": `${geo.ch}px`,
                    transform: `translate3d(${p.x}px, ${p.y + lift}px, 0) rotate(${p.r}deg)`,
                    "--fx": `${mid.deckX}px`,
                    "--fy": `${mid.y}px`,
                    zIndex: 40 + i,
                  } as CSSProperties
                }
                onClick={() => tapCard(card)}
                onKeyDown={(e) => onHandKey(e, i)}
                aria-label={cardName(card)}
                aria-pressed={discarding ? picked : undefined}
                aria-disabled={myTurn && !ok ? true : undefined}
              >
                <CardFace c={card} classic={classic} compact={geo.cw < 46} />
              </button>
            );
          })}

          {/* the show: each hand counted out loud, with the cards that score lit up */}
          {sc && (
            <div
              className={`${s.show} ${classic ? s.showClassic : ""}`}
              style={{ top: geo.topY, height: geo.H - geo.topY }}
              role="dialog"
              aria-label={t.showOf(oppName, sc.p === me, sc.crib)}
              onClick={() => skipNow.current?.()}
            >
              {counts.length > 1 && (
                <div className={s.tabs} role="tablist">
                  {counts.map((x, i) => (
                    <button
                      key={i}
                      type="button"
                      role="tab"
                      aria-selected={i === tab}
                      className={`${s.tab} ${i === tab ? s.tabOn : ""}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowTab(i);
                      }}
                    >
                      {t.showOf(oppName, x.p === me, x.crib)} <b>{i === counts.length - 1 && !disp.counted ? "…" : x.total}</b>
                    </button>
                  ))}
                </div>
              )}
              <h2 className={s.showHead} style={{ "--pc": sc.p === me ? ME_COLOR : oppColor } as CSSProperties}>
                <span>{t.showOf(oppName, sc.p === me, sc.crib)}</span>
                <b key={running} className={s.running}>
                  {running}
                </b>
              </h2>
              <div className={s.showCards}>
                {[...sc.cards, sc.starter].map((cc, i) => (
                  <span
                    key={cc}
                    className={`${s.showSlot} ${i === 4 ? s.showStarter : ""}`}
                    style={{ width: geo.tw, height: geo.th, "--cw": `${geo.tw}px`, "--ch": `${geo.th}px`, animationDelay: `${i * 60}ms` } as CSSProperties}
                  >
                    <span className={`${cs.card} ${isRed(cc) ? cs.red : cs.black} ${lit.has(cc) ? s.lit : ""}`} aria-label={cardName(cc)}>
                      <CardFace c={cc} classic={classic} compact={geo.tw < 46} />
                    </span>
                  </span>
                ))}
              </div>
              <ol className={s.lines} aria-live="polite">
                {(() => {
                  let tot = 0;
                  return shownItems.map((it, i) => {
                    tot += it.pts;
                    return (
                      <li key={i} className={i === lines - 1 && !counted ? s.lineNew : ""}>
                        {t.line(it.k, it.cards.length, tot)}
                      </li>
                    );
                  });
                })()}
                {counted && !sc.items.length && <li className={s.zero}>{t.nineteen}</li>}
              </ol>
              {!counted && <p className={s.skip}>{t.tapSkip}</p>}
              {showFinished && !v?.over && (
                <div className={s.showFoot}>
                  {iAmReady ? (
                    <p className={s.wait}>{t.waitNext(oppName)}</p>
                  ) : (
                    <button
                      type="button"
                      data-next="1"
                      className={s.go}
                      onClick={(e) => {
                        e.stopPropagation();
                        nextDeal();
                      }}
                      autoFocus
                    >
                      {t.nextDeal}
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        <div className={s.dock}>
          <span />
          {discarding && v && !v.thrown ? (
            <button type="button" className={s.cribBtn} disabled={sel.length !== 2 || !canThrow} onClick={throwCards}>
              {t.toCrib} <small>{sel.length}/2</small>
            </button>
          ) : (
            <span className={s.dockNote}>{discarding && v?.thrown && !v.oppThrown ? t.waitThrow(oppName) : ""}</span>
          )}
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
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
      <Cascade ref={cascade} />
    </GameShell>
  );
}
