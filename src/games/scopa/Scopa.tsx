"use client";

import { ROOM_STRINGS } from "../shared/cardroom/strings";
import { gameName } from "@/lib/gameNames";
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import { celebrate } from "../cards/Cascade";
import { useTableSize } from "../cards/useTableSize";
import { useTableHeight } from "../cards/meldLayout";
import { useEmbed } from "../shared/EmbedContext";
import { useWornBack } from "../shared/SponsorContext";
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
import { ItalianBack, ItalianCard } from "../briscola/ItalianCard";
import {
  botMove,
  clone,
  newMatch,
  nextDeal,
  options,
  playCard,
  rankOf,
  sortHand,
  suitOf,
  teach,
  teamOf,
  TARGET,
  type Card,
  type DealScore,
  type Last,
  type Level,
  type Match,
  type Result,
} from "./engine";
import { scopaStrings } from "./strings";
import sh from "../shared/shell.module.css";
import s from "./scopa.module.css";
import { warmDeck } from "../shared/napoletane/deck";

type Mode = "easy" | "medium" | "hard" | "online";
type Save = { mode: Mode; m: Match; coached: boolean };
type Lingering = { view: Card[]; take: Card[]; card: Card; seat: number; scopa: boolean } | null;
type Summary = { deal: number; score: DealScore; over: boolean } | null;
/** What the table server sends for a Scopa table (tables/src/plugins/scopa.ts, `view`). */
type OnlineG = {
  size: number;
  hand: Card[];
  counts: number[];
  table: Card[];
  stock: number;
  turn: number | null;
  phase: Match["phase"];
  piles: number[];
  scope: number[];
  totals: [number, number];
  deal: number;
  last: Last | null;
  sum: { deal: number; score: DealScore } | null;
  result: Result | null;
  n: number;
};

const SAVE = "gl-scopa-save";
const FAST = "gl-scopa-fast";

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
const clamp = (x: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, x));

const sound = {
  flick() {
    noise(0.06, { from: 4200, to: 1500, vol: 0.18 });
    tone(320, 0.04, { type: "triangle", vol: 0.05 });
  },
  take() {
    tone(523, 0.08, { type: "triangle", vol: 0.08 });
    setTimeout(() => tone(784, 0.12, { type: "triangle", vol: 0.08 }), 90);
  },
  sweep() {
    noise(0.28, { from: 900, to: 4200, vol: 0.14 });
    [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, 0.12, { type: "triangle", vol: 0.08 }), 60 + i * 70));
  },
};

export function Scopa({ locale }: { locale: Locale }) {
  useEffect(() => warmDeck(), []);
  const c = chrome(locale);
  const v = vsStrings[locale];
  const t = scopaStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();

  const [mode, setModeState] = useState<Mode>("easy");
  const [players, setPlayers] = useState(2);
  const [mLocal, setMState] = useState<Match | null>(null);
  const [setup, setSetup] = useState(false);
  const [hint, setHint] = useState<{ card: Card; take: Card[] } | null>(null);
  const [lesson, setLesson] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [linger, setLinger] = useState<Lingering>(null);
  const [summary, setSummary] = useState<Summary>(null);
  const [sel, setSel] = useState<{ card: Card; take: Card[] } | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.setupBody);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [tally, setTally] = useState<Tally>({ w: 0, l: 0, d: 0 });
  const [end, setEnd] = useState<EndCard | null>(null);

  const mRef = useRef<Match | null>(null);
  const modeRef = useRef<Mode>("easy");
  const coached = useRef(false);
  const fast = useRef(false);
  const timers = useRef<number[]>([]);
  const profileRef = useRef<Profile | null>(null);
  profileRef.current = profile;
  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const size = useTableSize(wrap, true);
  const sponsorBack = useWornBack() ?? null;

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

  // ---- online ------------------------------------------------------------------------------------
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const table = useTable({
    game: "scopa",
    locale,
    onNoOpponent: () => {
      toSetup("medium");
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
    game: "scopa",
    active: online,
    profile,
    setProfile: (p) => {
      setProfile(p);
      setTally(readTally("scopa-online"));
    },
    setEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
  });
  const view = round.view;
  const og = online && view?.g ? (view.g as OnlineG) : null;
  const me = online ? (view?.you ?? 0) : 0;

  /** The server's table turned so that I sit at seat 0: the drawing below then works the same online and against Hops. */
  const vm = useMemo<Match | null>(() => {
    if (!og) return null;
    const N = og.size;
    const rot = (j: number) => (me + j) % N;
    const back = (seat: number) => (seat - me + N) % N;
    const mine = teamOf(N, me);
    const swap = <X,>(p: [X, X]): [X, X] => (mine === 0 ? p : [p[1], p[0]]);
    const result: Result | null = og.result
      ? { winner: og.result.winner === null ? null : og.result.winner === mine ? 0 : 1, score: swap(og.result.score) }
      : null;
    return {
      seed: 0,
      players: N,
      first: 0,
      deal: og.deal,
      turn: og.turn === null ? -1 : back(og.turn),
      hands: Array.from({ length: N }, (_, j) => (j === 0 ? og.hand : (Array(og.counts[rot(j)]).fill(-1) as Card[]))),
      table: og.table,
      stock: Array(og.stock).fill(-1),
      won: Array.from({ length: N }, (_, j) => Array(og.piles[rot(j)]).fill(-1) as Card[]),
      scope: Array.from({ length: N }, (_, j) => og.scope[rot(j)]),
      lastTaker: -1,
      totals: swap(og.totals),
      phase: og.phase,
      last: og.last ? { ...og.last, seat: back(og.last.seat) } : null,
      lastDeal: og.sum ? { teams: swap(og.sum.score.teams) } : null,
      result,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [og?.n, og?.phase, me]);
  const m = online ? vm : mLocal;
  if (online) mRef.current = vm;
  const seatName = (j: number) => (online ? round.nameOf((me + j) % (og?.size ?? 2)) || "…" : t.names[j]);
  const sendMove = (mv: Record<string, unknown>) => table.send({ t: "move", m: mv });

  const startLinger = (l: Last) => {
    const capture = l.take.length > 0;
    setLinger({ view: capture ? l.before.concat([l.card]) : [], take: capture ? l.take.concat([l.card]) : [], card: l.card, seat: l.seat, scopa: l.scopa });
  };

  // online: show the move that was just made for a moment (the server answers at once)
  const lastKey = og?.last ? `${og.n}-${og.last.card}` : "";
  const lastN = useRef(-1);
  useEffect(() => {
    if (!og || !vm) return;
    if (lastN.current >= 0 && og.last && og.n !== lastN.current && vm.last && vm.last.seat !== 0) sound.flick();
    lastN.current = og.n;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [og?.n]);
  useEffect(() => {
    if (!lastKey || !vm?.last) return;
    setSel(null);
    startLinger(vm.last);
    if (vm.last.scopa) sound.sweep();
    else if (vm.last.take.length) sound.take();
    const id = window.setTimeout(() => setLinger(null), ms(1200));
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lastKey]);
  // online: the score of a finished deal
  const sumKey = og?.sum ? `${og.sum.deal}-${og.result ? "x" : ""}` : "";
  useEffect(() => {
    if (!sumKey || !og?.sum) return;
    const id = window.setTimeout(() => setSummary({ deal: og.sum!.deal, score: vm?.lastDeal ?? og.sum!.score, over: false }), ms(1250));
    const id2 = window.setTimeout(() => setSummary(null), ms(7500));
    return () => {
      clearTimeout(id);
      clearTimeout(id2);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sumKey]);

  useEffect(() => {
    setProfile(loadProfile());
    fast.current = store<string>(FAST) === "1";
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      setTally(readTally("scopa-online"));
      say("idle", o.pickTitle);
      void table.join(code.toUpperCase());
      return clearTimers;
    }
    const sv = store<Save>(SAVE);
    if (sv && sv.m?.hands && sv.mode !== "online") {
      setMode(sv.mode);
      setPlayers(sv.m.players);
      coached.current = sv.coached;
      setTally(readTally(`scopa-${sv.mode}`));
      setM(sv.m);
      say("happy", t.resume);
      if (sv.m.phase === "over") store(SAVE, null);
      else if (sv.m.phase === "dealover") {
        nextDeal(sv.m);
        setM(clone(sv.m));
        settle(sv.m);
      } else if (sv.m.turn !== 0) {
        setBusy(true);
        later(900, () => hopsMove());
      }
    } else {
      setTally(readTally("scopa-easy"));
      setSetup(true);
    }
    return clearTimers;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!mLocal || mode === "online") return;
    if (mLocal.phase === "over") store(SAVE, null);
    else store<Save>(SAVE, { mode, m: mLocal, coached: coached.current });
  }, [mLocal, mode]);

  const reset = () => {
    clearTimers();
    setEnd(null);
    setHint(null);
    setLesson(null);
    setBusy(false);
    setLinger(null);
    setSummary(null);
    setSel(null);
  };

  const begin = (md: Mode, np: number = players) => {
    unlock();
    reset();
    setSetup(false);
    coached.current = false;
    setMode(md);
    setPlayers(np);
    setTally(readTally(`scopa-${md}`));
    const nm = newMatch((Math.random() * 2 ** 31) >>> 0, np, 0);
    setM(nm);
    sfx.flag();
    say("happy", t.yourTurn);
    settle(nm);
  };

  const toSetup = (md: Mode) => {
    reset();
    store(SAVE, null);
    setMode(md);
    setM(null);
    setTally(readTally(`scopa-${md}`));
    if (md === "online") {
      setSetup(false);
      table.setProblem(null);
      say("idle", o.pickTitle);
      return;
    }
    setSetup(true);
    say("idle", t.setupBody);
  };

  // ---- flow --------------------------------------------------------------------------------------
  const finishGame = (mm: Match) => {
    const r0 = mm.result;
    const won = r0?.winner === 0;
    const r = finishVs("scopa", modeRef.current, won ? "won" : "lost", profileRef.current, coached.current);
    setProfile(r.profile);
    setTally(r.tally);
    const sc = r0?.score ?? [0, 0];
    const team = mm.players === 4;
    const card: EndCard = {
      result: won ? "won" : "lost",
      title: won ? (team ? t.teamWinsTitle : v.youWin) : team ? t.teamLosesTitle : t.winsTitle(t.names[1]),
      body: won ? v.winBody : v.loseBody,
      stars: won ? (sc[0] - sc[1] >= 5 ? 3 : 2) : 0,
      cells: [
        { label: t.myPts, value: String(sc[0]) },
        { label: t.theirPts, value: String(sc[1]) },
      ],
      xp: r.xp,
      hats: r.hats,
      leveled: r.leveled,
      primary: { label: c.playAgain, onClick: () => toSetup(modeRef.current) },
    };
    if (won) {
      say("win", pick(v.hop.lost));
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
      say("win", pick(v.hop.win));
      later(1400, () => setEnd(card));
    }
  };

  /** What happens once a move is on the table and shown: the next player, or the end of a deal or game. */
  const settle = (mm: Match) => {
    setM(mm);
    if (mm.phase === "over") {
      setSummary({ deal: mm.deal, score: mm.lastDeal!, over: true });
      later(2600, () => {
        setSummary(null);
        finishGame(mm);
      });
      return;
    }
    if (mm.phase === "dealover") {
      setBusy(true);
      setSummary({ deal: mm.deal, score: mm.lastDeal!, over: false });
      return;
    }
    if (mm.turn !== 0) {
      setBusy(true);
      later(950, () => hopsMove());
    } else setBusy(false);
  };

  const continueDeal = () => {
    const cur = mRef.current;
    if (!cur || cur.phase !== "dealover") return;
    unlock();
    const mm = clone(cur);
    nextDeal(mm);
    setSummary(null);
    say("happy", t.dealTitle(mm.deal));
    settle(mm);
  };

  const afterMove = (mm: Match, seat: number, card: Card) => {
    setM(mm);
    setBusy(true);
    if (mm.last) startLinger(mm.last);
    if (mm.last?.scopa) {
      sound.sweep();
      say(teamOf(mm.players, seat) === 0 ? "happy" : "think", t.sweepTxt(t.names[seat]));
    } else if (mm.last?.take.length) {
      sound.take();
      if (seat !== 0) say("think", t.takesTxt(t.names[seat], cardLabel(card), mm.last.take.length + 1));
    }
    later(1150, () => {
      setLinger(null);
      settle(mm);
    });
  };

  const cardLabel = (cd: Card) => t.cardName(t.ranks[rankOf(cd) - 1], t.suits[suitOf(cd)]);

  const hopsMove = () => {
    const cur = mRef.current;
    if (!cur || cur.turn <= 0 || cur.phase !== "play") return;
    const lvl: Level = modeRef.current === "online" ? "medium" : (modeRef.current as Level);
    const seat = cur.turn;
    const mm = clone(cur);
    const ch = botMove(mm, lvl);
    if (!ch) return;
    sound.flick();
    if (!ch.take.length) say("think", t.playsTxt(t.names[seat], cardLabel(ch.card)));
    afterMove(mm, seat, ch.card);
  };

  // ---- my actions --------------------------------------------------------------------------------
  const myTurn =
    !!m && m.turn === 0 && !busy && m.phase === "play" && !end && !linger && !summary && (!online || round.live);

  const doPlay = (card: Card, take: Card[]) => {
    const cur = mRef.current;
    if (!cur || !myTurn) return;
    unlock();
    setHint(null);
    setLesson(null);
    setSel(null);
    sound.flick();
    if (online) {
      sendMove({ play: card, take });
      return;
    }
    const mm = clone(cur);
    if (!playCard(mm, card, take)) return;
    afterMove(mm, 0, card);
  };

  const onHand = (card: Card) => {
    const cur = mRef.current;
    if (!cur || !myTurn) return;
    if (sel?.card === card) {
      setSel(null);
      return;
    }
    const opts = options(cur.table, card);
    if (opts.length <= 1) return doPlay(card, opts[0] ?? []);
    setSel({ card, take: [] });
    setHint(null);
    say("idle", t.pickCapture);
  };

  /** While choosing a capture: the options still open after the cards picked so far. */
  const open = useMemo(() => {
    if (!sel || !m) return [] as Card[][];
    return options(m.table, sel.card).filter((opt) => sel.take.every((x) => opt.includes(x)));
  }, [sel, m]);
  const cand = useMemo(() => new Set(open.flat().filter((x) => !sel?.take.includes(x))), [open, sel]);

  /** "Your 7 takes 3 + 4 or 7": every capture still open for the card picked in the hand. */
  const takeLine = sel && open.length ? t.takeLine(String(rankOf(sel.card)), open.map((o) => o.map((x) => rankOf(x)).join(" + "))) : "";

  const onTable = (card: Card) => {
    if (!sel || !myTurn || !cand.has(card)) return;
    const take = sel.take.concat([card]);
    const left = options(m!.table, sel.card).filter((opt) => take.every((x) => opt.includes(x)));
    if (left.length === 1) doPlay(sel.card, left[0]);
    else setSel({ card: sel.card, take });
  };

  const teachNow = () => {
    const cur = mRef.current;
    if (!cur || !myTurn || online) return;
    const ch = teach(cur, 0);
    if (!ch) return;
    coached.current = true;
    setSel(null);
    setHint({ card: ch.card, take: ch.take });
    const text =
      ch.kind === "scopa"
        ? t.lessonScopa
        : ch.kind === "settebello"
          ? t.lessonSeven
          : ch.kind === "coins"
            ? t.lessonCoins
            : ch.kind === "sevens"
              ? t.lessonSevens
              : ch.kind === "take"
                ? t.lessonTake(ch.take.length + 1)
                : ch.kind === "lay"
                  ? t.lessonLay
                  : t.lessonLayLow;
    setLesson(text);
    say("happy", text);
  };

  // ---- derived -----------------------------------------------------------------------------------
  const W = size.w || 360;
  // the table's own height (approved table layout, 23 Nov 2026): cards grow with it on the page and in full screen alike
  const availH = useTableHeight(wrap);
  const N = m?.players ?? players;
  // approved duel layout (23 Nov 2026): the hand and the table cards are the biggest things on screen
  const cwH = clamp(Math.floor(Math.min(W * 0.26, (availH * 0.28) / 1.7)), 54, 150);
  const cwD = clamp(Math.floor(W * 0.09), 30, 56);
  const cwO = clamp(Math.floor(W * (N === 4 ? 0.075 : 0.1)), 24, 52);
  const shownN = (linger && linger.view.length ? linger.view : (m?.table ?? [])).length;
  const feltH = availH - (cwO * 1.7 + 50) - 70 - (cwH * 1.7 + 24) - 40;
  const feltW = W - (cwD + 24) - 24;
  const cwT = (() => {
    const n = Math.max(shownN, 4);
    const cap = Math.min(132, Math.floor(W * 0.3), Math.floor(cwH * 0.92));
    let best = 38;
    for (let r = 1; r <= 3; r++) {
      const cols = Math.ceil(n / r);
      const byW = (feltW - (cols - 1) * 10) / cols;
      const byH = (feltH - (r - 1) * 10 - 20) / (r * 1.7);
      best = Math.max(best, Math.floor(Math.min(byW, byH, cap)));
    }
    return best;
  })();
  const hand = m ? sortHand(m.hands[0]) : [];
  /** Wide tables get the score card of the approved duel layout; narrow ones keep the score in the bar. */
  const wide = W >= 700;
  const teamPile = (tm: number) => {
    if (!m) return "";
    const seats = N === 4 ? [tm, tm + 2] : [tm];
    return t.pileLine(seats.reduce((a, j) => a + m.won[j].length, 0), seats.reduce((a, j) => a + m.scope[j], 0));
  };
  const shown = linger && linger.view.length ? linger.view : (m?.table ?? []);
  const tot = m?.totals ?? [0, 0];
  const turnLabel = !m ? "" : m.phase !== "play" ? "—" : m.turn > 0 ? t.hopsTurn(seatName(m.turn)) : m.turn === 0 && !linger ? v.yourTurn : "";
  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    ...onlineMode(table, embedded, "online", o.online),
  ];
  const showTable = online ? !!m && table.phase === "live" : !!m && !setup;
  const opps = m ? Array.from({ length: N - 1 }, (_, i) => i + 1) : [];
  const teamLabel = (tm: number) => (N === 2 ? seatName(tm) : `${seatName(tm)} + ${seatName(tm + 2)}`);
  const pileOf = (j: number) => t.pileLine(m?.won[j].length ?? 0, m?.scope[j] ?? 0);

  const sumRows = (d: DealScore): { label: string; a: string; b: string; pa: number; pb: number }[] => {
    const [x, y] = d.teams;
    return [
      { label: t.rowCards, a: String(x.cards), b: String(y.cards), pa: x.pts[0], pb: y.pts[0] },
      { label: t.rowCoins, a: String(x.coins), b: String(y.coins), pa: x.pts[1], pb: y.pts[1] },
      { label: t.rowSeven, a: x.seven ? "✓" : "–", b: y.seven ? "✓" : "–", pa: x.pts[2], pb: y.pts[2] },
      { label: t.rowPrime, a: x.prime === null ? "–" : String(x.prime), b: y.prime === null ? "–" : String(y.prime), pa: x.pts[3], pb: y.pts[3] },
      { label: t.rowScope, a: String(x.scope), b: String(y.scope), pa: x.pts[4], pb: y.pts[4] },
    ];
  };

  return (
    <GameShell
      locale={locale}
      room={{
        id: "scopa",
        title: gameName("scopa", locale),
        options: online ? undefined : [{ label: ROOM_STRINGS[locale].players, items: [2, 4].map((n) => ({ id: String(n), label: n === 2 ? t.players2 : t.players4 })), value: String(players), onPick: (id) => setPlayers(Number(id)) }],
        onPlay: online ? undefined : (md) => begin(md as Mode, players),
        inPlay: showTable,
      }}
      scene="scopa"
      modes={modes}
      mode={mode}
      onMode={(x) => {
        if (online && x !== "online") table.leave();
        toSetup(x as Mode);
      }}
      stats={
        <>
          <span className={sh.turn}>
            <span className={sh.turnDot} style={{ background: m && m.turn === 0 && turnLabel ? "var(--splash)" : m && m.turn > 0 ? "#f2b84b" : "var(--surface-raised)" }} />
            {turnLabel}
          </span>
          {!wide && (
            <Stat label={`${t.pointsLabel} (${TARGET})`}>
              <b>{tot[0]}</b>–<b>{tot[1]}</b>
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
      lesson={lesson}
      teach={online ? null : { onClick: teachNow, disabled: !myTurn }}
      below={online ? <OnlineBar table={table} locale={locale} /> : undefined}
      overlay={online && !end ? <OnlineOverlay table={table} locale={locale} game="scopa" /> : undefined}
    >
      <div className={s.wrap} ref={wrap}>
        {!showTable || !m ? (
          online ? null : (
            <div className={s.panel}>
              <h3>{t.setupTitle}</h3>
              <p>{t.setupBody}</p>
              <div className={s.buttons} role="group" aria-label={t.setupTitle}>
                {[2, 4].map((n) => (
                  <button key={n} type="button" className={`${s.btn} ${players === n ? "" : s.ghost}`} aria-pressed={players === n} onClick={() => setPlayers(n)}>
                    {n === 2 ? t.players2 : t.players4}
                  </button>
                ))}
              </div>
              <button type="button" className={s.btn} onClick={() => begin(mode, players)}>
                {t.deal}
              </button>
            </div>
          )
        ) : (
          <div className={s.table} role="group" aria-label={t.help} data-phase={m.phase} style={{ "--ct": `${cwT}px` } as CSSProperties}>
            {wide && (
              <div className={s.scoreCard} aria-label={`${t.pointsLabel} (${TARGET})`}>
                <div className={s.scoreHead}>
                  <span>{t.pointsLabel}</span>
                  <span>{TARGET}</span>
                </div>
                {[0, 1].map((tm) => (
                  <div key={tm} className={s.scoreRow} data-me={tm === 0 || undefined}>
                    <span>{teamLabel(tm)}</span>
                    <small>{teamPile(tm)}</small>
                    <b>{tot[tm]}</b>
                  </div>
                ))}
              </div>
            )}
            <div className={s.opps}>
              {opps.map((j) => (
                <span key={j} className={s.opp} data-turn={(m.turn === j && m.phase === "play") || undefined}>
                  <span>{seatName(j)}</span>
                  <span className={s.fan} style={{ "--cw": `${cwO}px` } as CSSProperties} aria-hidden>
                    {m.hands[j].map((_, k, all) => {
                      const d = k - (all.length - 1) / 2;
                      return (
                        <span key={k} style={{ "--r": `${d * 4}deg`, "--y": `${d * d * 0.5}px` } as CSSProperties}>
                          <ItalianBack cw={cwO} sponsor={sponsorBack} />
                        </span>
                      );
                    })}
                  </span>
                  <small>{pileOf(j)}</small>
                  {N === 4 && j === 2 && <small>{t.partner}</small>}
                </span>
              ))}
            </div>

            <div className={s.mid}>
              <div className={s.deck} style={{ "--cw": `${cwD}px` } as CSSProperties}>
                {m.stock.length > 0 && (
                  <span className={s.deckStack}>
                    <ItalianBack cw={cwD} sponsor={sponsorBack} />
                    {m.stock.length > 3 && <ItalianBack cw={cwD} sponsor={sponsorBack} />}
                  </span>
                )}
                <span className={s.deckCount} aria-label={t.deck}>
                  {m.stock.length}
                </span>
              </div>
              <div className={s.felt} style={{ "--ct": `${cwT}px`, minHeight: `${Math.max(Math.round(cwT * 1.7 + 24), Math.round(feltH))}px` } as CSSProperties} aria-live="polite">
                {shown.length === 0 && <span className={s.hint}>{t.emptyTable}</span>}
                {shown.map((cd) => {
                  const takeIt = !!linger && linger.take.includes(cd);
                  const isCand = !!sel && cand.has(cd);
                  const picked = !!sel && sel.take.includes(cd);
                  const hintIt = !!hint && hint.take.includes(cd);
                  return (
                    <button
                      key={cd}
                      type="button"
                      className={s.tc}
                      style={{ "--ct": `${cwT}px` } as CSSProperties}
                      data-cand={isCand || undefined}
                      data-pick={picked || undefined}
                      data-hint={hintIt || undefined}
                      data-take={takeIt || undefined}
                      data-new={(!!linger && linger.card === cd && !takeIt) || undefined}
                      aria-label={cardLabel(cd)}
                      disabled={!isCand}
                      onClick={() => onTable(cd)}
                    >
                      <ItalianCard c={cd} cw={cwT} />
                    </button>
                  );
                })}
                {linger?.scopa && <span className={s.sweep}>Scopa!</span>}
              </div>
            </div>

            <div className={s.prompt} aria-live="polite">
              {takeLine && <span className={s.pill}>{takeLine}</span>}
              <span className={s.line} data-on={(myTurn && !linger) || undefined}>
                {myTurn && !linger ? (sel ? t.pickCapture : t.pickCard) : turnLabel}
              </span>
            </div>
            <div className={s.hand}>
              {hand.map((cd) => (
                <button
                  key={cd}
                  type="button"
                  className={s.hc}
                  style={{ "--cw": `${cwH}px` } as CSSProperties}
                  data-sel={sel?.card === cd || undefined}
                  aria-label={cardLabel(cd)}
                  disabled={!myTurn}
                  onClick={() => onHand(cd)}
                >
                  <ItalianCard c={cd} cw={cwH} hint={hint?.card === cd} />
                </button>
              ))}
            </div>
            <div className={s.status}>
              {t.dealTitle(m.deal)} · {pileOf(0)}
            </div>

            {summary && (
              <div className={s.sum}>
                <div className={s.sumBox} role="dialog" aria-label={t.dealTitle(summary.deal)}>
                  <h3>{t.dealTitle(summary.deal)}</h3>
                  <div className={`${s.sumRow} ${s.sumHead}`}>
                    <span />
                    <span>{teamLabel(0)}</span>
                    <span>{teamLabel(1)}</span>
                  </div>
                  {sumRows(summary.score).map((r) => (
                    <div key={r.label} className={s.sumRow}>
                      <span>{r.label}</span>
                      <span>
                        <small>{r.a}</small>
                        {r.pa > 0 && <b>+{r.pa}</b>}
                      </span>
                      <span>
                        <small>{r.b}</small>
                        {r.pb > 0 && <b>+{r.pb}</b>}
                      </span>
                    </div>
                  ))}
                  <div className={s.sumRow}>
                    <span>
                      <b style={{ marginLeft: 0 }}>{t.rowTotal}</b>
                    </span>
                    <span>
                      <b>{summary.score.teams[0].total}</b>
                    </span>
                    <span>
                      <b>{summary.score.teams[1].total}</b>
                    </span>
                  </div>
                  {!online && !summary.over && (
                    <button type="button" className={s.btn} onClick={continueDeal}>
                      {t.nextDeal}
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}
