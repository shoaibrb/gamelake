"use client";

import { ROOM_STRINGS } from "../shared/cardroom/strings";
import { gameName } from "@/lib/gameNames";
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import { RANKS } from "../cards/cards";
import { celebrate } from "../cards/Cascade";
import { Face } from "../cards/Face";
import cs from "../cards/cards.module.css";
import { fitMeld, useBox } from "../cards/meldLayout";
import mt from "../cards/meldTable.module.css";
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
import {
  arrange,
  attach,
  botTurn,
  cardCount,
  clone,
  discardCard,
  discardUse,
  drawStock,
  endStuck,
  fitsSwap,
  isJoker,
  meldAttach,
  meldNew,
  meldPoints,
  newMatch,
  nextHand,
  open,
  rankOf,
  sortHand,
  stuck,
  suitOf,
  swapJoker,
  takeDiscard,
  teach,
  type Card,
  type HandResult,
  type Level,
  type Match,
  type TableMeld,
  OPEN_POINTS,
  OUT_AT,
} from "./engine";
import { scala40Strings } from "./strings";
import sh from "../shared/shell.module.css";
import s from "./scala40.module.css";

type Mode = "easy" | "medium" | "hard" | "online";
type Save = { mode: Mode; m: Match; coached: boolean };
type Hint = { cards?: Card[]; meld?: number; pile?: boolean; stock?: boolean } | null;
/** What the table server sends for a Scala 40 table (tables/src/plugins/scala40.ts, `view`). */
type OnlineG = {
  size: number;
  hand: Card[];
  counts: number[];
  melds: TableMeld[];
  opened: boolean[];
  out: boolean[];
  total: number[];
  discard: Card[];
  stock: number;
  mustUse: Card | null;
  turn: number | null;
  phase: Match["phase"];
  dealer: number;
  handNo: number;
  result: HandResult | null;
  ready: boolean[];
  last: { seat: number; events: string[] } | null;
  n: number;
};

const SAVE = "gl-scala40-save";
const FAST = "gl-scala40-fast";
const SUITS = ["♠", "♥", "♦", "♣"];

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

/** Card text for messages, e.g. "Q♠" (the variation selector keeps iPhones from drawing an emoji). */
const cardText = (c: Card, joker: string) => (isJoker(c) ? joker : `${RANKS[rankOf(c) - 1]}${SUITS[suitOf(c)]}︎`);

const sound = {
  flick() {
    noise(0.06, { from: 4200, to: 1500, vol: 0.18 });
    tone(320, 0.04, { type: "triangle", vol: 0.05 });
  },
  meld() {
    tone(523, 0.08, { type: "triangle", vol: 0.08 });
    setTimeout(() => tone(784, 0.12, { type: "triangle", vol: 0.08 }), 90);
  },
  pile() {
    noise(0.18, { from: 2400, to: 600, vol: 0.12 });
  },
};

function CardBack({ sponsor }: { sponsor: string | null }) {
  return sponsor ? (
    <span className={cs.sponsorBack} style={{ backgroundImage: `url(${sponsor})`, borderRadius: "inherit" }} />
  ) : (
    <span className={s.backFace} />
  );
}

/** A face-up card (or joker) in a box that is `cw` wide. */
function Pip({ c, cw, joker, wild, className, compact }: { c: Card; cw: number; joker: string; wild?: boolean; className?: string; compact?: boolean }) {
  return (
    <span className={`${s.cw} ${className ?? ""}`} data-wild={wild || undefined} style={{ "--cw": `${cw}px`, "--ch": `${Math.round(cw * 1.4)}px` } as CSSProperties}>
      {isJoker(c) ? (
        <span className={s.joker} data-red={c % 2 === 0}>
          <small>{joker}</small>
          <b>★</b>
        </span>
      ) : (
        <span className={`${cs.card} ${suitOf(c) === 1 || suitOf(c) === 2 ? cs.red : cs.black}`}>
          <Face c={c} compact={compact} />
        </span>
      )}
    </span>
  );
}

export function Scala40({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const t = scala40Strings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();

  const [mode, setModeState] = useState<Mode>("easy");
  const [players, setPlayers] = useState(2);
  const [mLocal, setMState] = useState<Match | null>(null);
  const [setup, setSetup] = useState(false);
  const [sel, setSel] = useState<Card[]>([]);
  const [staged, setStaged] = useState<Card[][]>([]);
  const [hint, setHint] = useState<Hint>(null);
  const [lesson, setLesson] = useState<string | null>(null);
  const [byRank, setByRank] = useState(false);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<{ text: string; bad: boolean } | null>(null);
  const [shake, setShake] = useState<Card | null>(null);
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
  const box = useBox(wrap);
  const sponsorBack = useWornBack();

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
    game: "scala40",
    locale,
    // quick match found nobody: a normal Medium game with Hops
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
    game: "scala40",
    active: online,
    profile,
    setProfile: (p) => {
      setProfile(p);
      setTally(readTally("scala40-online"));
    },
    setEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
  });
  const view = round.view;
  const og = online && view?.g ? (view.g as OnlineG) : null;
  const me = online ? (view?.you ?? 0) : 0;

  /** The server's table turned so that I sit at seat 0: all the drawing and checking below then works the same online and against Hops. */
  const vm = useMemo<Match | null>(() => {
    if (!og) return null;
    const N = og.size;
    const rot = (j: number) => (me + j) % N;
    const back = (seat: number) => (seat < 0 ? -1 : (seat - me + N) % N);
    const arr = <V,>(a: V[]) => Array.from({ length: N }, (_, j) => a[rot(j)]);
    const result: HandResult | null = og.result
      ? {
          closer: back(og.result.closer),
          add: arr(og.result.add),
          opened: arr(og.result.opened),
          total: arr(og.result.total),
          fell: og.result.fell.map(back),
          winner: og.result.winner === null ? null : back(og.result.winner),
        }
      : null;
    return {
      seed: 0,
      handNo: og.handNo,
      players: N,
      dealer: back(og.dealer),
      turn: og.turn === null ? 0 : back(og.turn),
      phase: og.phase,
      stock: Array(og.stock).fill(-1),
      discard: og.discard,
      hands: Array.from({ length: N }, (_, j) => (rot(j) === me ? og.hand : (Array(og.counts[rot(j)]).fill(-1) as Card[]))),
      melds: og.melds.map((x) => ({ ...x, owner: back(x.owner) })),
      opened: arr(og.opened),
      out: arr(og.out),
      total: arr(og.total),
      mustUse: og.mustUse,
      result,
      turns: 0,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [og?.n, og?.phase, me]);
  const m = online ? vm : mLocal;
  if (online) mRef.current = vm;
  const seatName = (j: number) => (online ? round.nameOf((me + j) % (og?.size ?? 2)) || "…" : t.names[j]);
  const sendMove = (mv: Record<string, unknown>) => table.send({ t: "move", m: mv });

  // a move by someone else: a flick of sound
  const lastN = useRef(-1);
  useEffect(() => {
    if (!og) return;
    if (lastN.current >= 0 && og.last && og.last.seat !== me && og.n !== lastN.current) sound.flick();
    lastN.current = og.n;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [og?.n]);

  useEffect(() => {
    setProfile(loadProfile());
    fast.current = store<string>(FAST) === "1";
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      setTally(readTally("scala40-online"));
      say("idle", o.pickTitle);
      void table.join(code.toUpperCase());
      return clearTimers;
    }
    const sv = store<Save>(SAVE);
    if (sv && sv.m?.hands && sv.m.melds && sv.mode !== "online") {
      setMode(sv.mode);
      setPlayers(sv.m.players);
      coached.current = sv.coached;
      setTally(readTally(`scala40-${sv.mode}`));
      setM(sv.m);
      say("happy", t.resume);
    } else {
      setTally(readTally("scala40-easy"));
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

  const resetPlay = () => {
    setSel([]);
    setStaged([]);
    setHint(null);
    setLesson(null);
    setNote(null);
    setBusy(false);
  };

  const begin = (md: Mode, np: number = players) => {
    unlock();
    clearTimers();
    setEnd(null);
    setSetup(false);
    resetPlay();
    coached.current = false;
    setMode(md);
    setPlayers(np);
    setTally(readTally(`scala40-${md}`));
    const nm = newMatch((Math.random() * 2 ** 31) >>> 0, np, np - 1);
    setM(nm);
    sfx.flag();
    say("happy", t.yourDraw);
    settle(nm);
  };

  const toSetup = (md: Mode) => {
    clearTimers();
    store(SAVE, null);
    setMode(md);
    setEnd(null);
    setM(null);
    resetPlay();
    setTally(readTally(`scala40-${md}`));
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
    const won = mm.result?.winner === 0;
    const r = finishVs("scala40", modeRef.current, won ? "won" : "lost", profileRef.current, coached.current);
    setProfile(r.profile);
    setTally(r.tally);
    const winner = mm.result?.winner ?? -1;
    const best = Math.min(...mm.total.filter((_, i) => i !== 0));
    const card: EndCard = {
      result: won ? "won" : "lost",
      title: won ? v.youWin : winner > 0 ? t.winsTitle(t.names[winner]) : t.youOut,
      body: won ? v.winBody : v.loseBody,
      stars: won ? (mm.total[0] <= 40 ? 3 : mm.total[0] <= 70 ? 2 : 1) : 0,
      cells: [
        { label: t.names[0], value: String(mm.total[0]) },
        { label: t.goal, value: String(OUT_AT) },
        { label: t.hand, value: String(mm.handNo + 1) },
      ],
      xp: r.xp,
      hats: r.hats,
      leveled: r.leveled,
      primary: { label: c.playAgain, onClick: () => toSetup(modeRef.current) },
    };
    void best;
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

  /** Look at the match after any change: end of hand, a stuck deck, or someone else to move. */
  const settle = (mm: Match) => {
    if (mm.phase === "draw" && stuck(mm)) {
      endStuck(mm);
      say("think", t.stockOut);
    }
    setM(mm);
    if (mm.phase === "over" || (mm.phase === "handEnd" && mm.out[0])) {
      later(900, () => finishGame(mm));
      return;
    }
    if (mm.phase === "handEnd") {
      sfx.flag();
      return;
    }
    if (mm.turn !== 0) {
      setBusy(true);
      later(1000, () => hopsMove());
    } else setBusy(false);
  };

  const hopsMove = () => {
    const cur = mRef.current;
    if (!cur || cur.turn === 0 || (cur.phase !== "draw" && cur.phase !== "play")) return;
    const lvl: Level = modeRef.current === "online" ? "medium" : modeRef.current;
    const seat = cur.turn;
    const name = t.names[seat];
    const mm = clone(cur);
    const { events } = botTurn(mm, lvl);
    const parts: string[] = [events.includes("takeDiscard") ? t.takes(name) : t.draws(name)];
    if (events.includes("open")) parts.push(t.opens(name));
    else if (events.some((e) => e === "meld" || e === "attach")) parts.push(t.lays(name));
    if (events.includes("swap")) parts.push(t.swaps(name));
    if (mm.result && mm.result.closer === seat) parts.push(t.goesOut(name));
    sound.flick();
    if (events.includes("open")) sound.meld();
    say(events.includes("open") ? "happy" : "think", parts.join(" "));
    if (cardCount(mm) !== 108) console.warn("scala40: card count", cardCount(mm));
    settle(mm);
    if (mm.phase === "draw" || mm.phase === "play") say("idle", mm.turn === 0 ? `${parts.join(" ")} ${t.yourDraw}` : parts.join(" "));
  };

  // ---- my actions --------------------------------------------------------------------------------
  const myTurn = !!m && m.turn === 0 && !busy && (m.phase === "draw" || m.phase === "play") && !end && (!online || round.live);
  const flash = (text: string, bad = true) => {
    setNote({ text, bad });
    if (bad) {
      sfx.pop(1);
      haptic(10);
    }
  };
  const after = (mm: Match, played = true) => {
    setSel([]);
    setStaged([]);
    setHint(null);
    setLesson(null);
    if (played) sound.flick();
    settle(mm);
  };
  /** Play the checked move: locally, or as a message to the table (the table checks it again and sends the new state back). */
  const commit = (mm: Match, real: Record<string, unknown>, played = true) => {
    if (!online) return after(mm, played);
    setSel([]);
    setStaged([]);
    setHint(null);
    setLesson(null);
    if (played) sound.flick();
    sendMove(real);
  };
  const reason = (why: string, mm: Match) => {
    if (why === "mustUse") flash(t.mustUse(cardText(mm.mustUse ?? 0, t.joker)));
    else if (why === "points") flash(t.openShort(stagedPts));
    else if (why === "notOpen") flash(t.needOpen);
    else flash(t.bad);
  };

  const onDraw = () => {
    const cur = mRef.current;
    if (!cur || !myTurn || cur.phase !== "draw") return;
    const mm = clone(cur);
    if (!drawStock(mm)) {
      flash(t.noTake);
      return;
    }
    setNote(null);
    commit(mm, { draw: true });
    say("idle", t.yourPlay);
  };

  const onTake = () => {
    const cur = mRef.current;
    if (!cur || !myTurn || cur.phase !== "draw") return;
    const mm = clone(cur);
    if (!takeDiscard(mm)) {
      flash(t.noTake);
      return;
    }
    sound.pile();
    setNote(null);
    commit(mm, { take: true }, false);
    say("idle", t.mustUse(cardText(mm.mustUse ?? 0, t.joker)));
  };

  const stagedPts = staged.reduce((a, g) => a + (arrange(g) ? meldPoints(arrange(g)!) : 0), 0);

  /** Lay down: before opening the meld is set aside until the lay-down reaches 40; after opening it goes straight to the table. */
  const onLay = () => {
    const cur = mRef.current;
    if (!cur || !myTurn || cur.phase !== "play" || sel.length < 3) return;
    if (!arrange(sel)) return flash(t.bad);
    if (!cur.opened[0]) {
      setStaged((p) => [...p, sel]);
      setSel([]);
      setNote(null);
      sound.meld();
      return;
    }
    const mm = clone(cur);
    const r = meldNew(mm, sel);
    if (!r.ok) return reason(r.why, mm);
    sound.meld();
    setNote(null);
    commit(mm, { meld: sel.slice() }, false);
  };

  const onOpen = () => {
    const cur = mRef.current;
    if (!cur || !myTurn || cur.phase !== "play" || !staged.length) return;
    const mm = clone(cur);
    const r = open(mm, staged);
    if (!r.ok) return reason(r.why, mm);
    sound.meld();
    setNote(null);
    say("happy", t.youOpen);
    commit(mm, { open: staged.map((g) => g.slice()) }, false);
  };

  const onAttach = (idx: number) => {
    const cur = mRef.current;
    if (!cur || !myTurn || cur.phase !== "play" || !sel.length) return;
    if (!cur.opened[0]) return flash(t.needOpen);
    const mm = clone(cur);
    const swap = sel.length === 1 && fitsSwap(cur.melds[idx], sel[0]);
    const r = swap ? swapJoker(mm, idx, sel[0]) : meldAttach(mm, idx, sel);
    if (!r.ok) return reason(r.why, mm);
    sound.meld();
    setNote(null);
    commit(mm, swap ? { swap: { idx, card: sel[0] } } : { attach: { idx, cards: sel.slice() } }, false);
  };

  const onDiscard = (card?: Card) => {
    const cur = mRef.current;
    const pickCard = card ?? sel[0];
    if (!cur || !myTurn || cur.phase !== "play" || pickCard === undefined) return;
    if (staged.length) return flash(t.openShort(stagedPts));
    const mm = clone(cur);
    const r = discardCard(mm, pickCard);
    if (!r.ok) {
      setShake(pickCard);
      later(320, () => setShake(null));
      return reason(r.why, mm);
    }
    setNote(null);
    commit(mm, { discard: pickCard });
  };

  const onCard = (card: Card) => {
    if (!myTurn) return;
    setNote(null);
    setHint(null);
    unlock();
    sfx.pop(2);
    setSel((p) => (p.includes(card) ? p.filter((x) => x !== card) : [...p, card]));
  };

  const teachNow = () => {
    const cur = mRef.current;
    if (!cur || !myTurn || online) return;
    const l = teach(cur, 0);
    if (!l) return;
    coached.current = true;
    setSel([]);
    setStaged([]);
    let text = "";
    if (l.kind === "takeDiscard") {
      setHint({ pile: true });
      text = t.lessonTake;
    } else if (l.kind === "draw") {
      setHint({ stock: true });
      text = t.lessonDraw;
    } else if (l.kind === "open") {
      setHint({ cards: l.groups.flat() });
      text = t.lessonOpen(l.points);
    } else if (l.kind === "attach") {
      setHint({ cards: l.cards, meld: l.meld });
      text = t.lessonAttach(cardText(l.cards[0], t.joker));
    } else if (l.kind === "swap") {
      setHint({ cards: [l.card], meld: l.meld });
      text = t.lessonSwap(cardText(l.card, t.joker));
    } else if (l.kind === "meld") {
      setHint({ cards: l.cards });
      text = t.lessonMeld;
    } else {
      setHint({ cards: [l.card] });
      text = t.lessonDiscard(cardText(l.card, t.joker));
    }
    setLesson(text);
    say("happy", text);
  };

  // ---- derived -----------------------------------------------------------------------------------
  const stagedIds = useMemo(() => new Set(staged.flat()), [staged]);
  const myHand = m?.hands[0];
  const N = m?.players ?? players;
  const drawPhase = !!m && myTurn && m.phase === "draw";
  const canTake = useMemo(() => !!m && drawPhase && discardUse(m, 0), [m, drawPhase]);
  const hand = useMemo(() => {
    if (!myHand) return [] as Card[];
    const h = myHand.filter((x) => !stagedIds.has(x));
    return byRank ? h.slice().sort((a, b) => (isJoker(a) ? 99 : rankOf(a)) - (isJoker(b) ? 99 : rankOf(b)) || a - b) : sortHand(h);
  }, [myHand, byRank, stagedIds]);

  const geo = fitMeld(box.w, box.h, hand.length, 1.4);
  const cwHand = geo.hand;
  const cwMeld = geo.meld;
  const cwPile = geo.pile;
  const handRows: Card[][] = [];
  for (let i = 0; i < hand.length; i += geo.perRow) handRows.push(hand.slice(i, i + geo.perRow));
  const over = -(1 - geo.step / cwHand);

  const opened = !!m?.opened[0];
  // what the selected cards would do
  const preview = useMemo(() => {
    if (!m || !myTurn) return null;
    if (m.phase === "draw") return null;
    if (staged.length) return { text: stagedPts >= OPEN_POINTS ? t.stagedLine(stagedPts) : `${t.stagedLine(stagedPts)} · ${t.openShort(stagedPts)}`, bad: false };
    if (!sel.length) return m.mustUse !== null ? { text: t.mustUse(cardText(m.mustUse, t.joker)), bad: false } : { text: t.pickCards, bad: false };
    if (sel.length >= 3) {
      const mel = arrange(sel);
      if (mel) return { text: t.previewNew(sel.length, meldPoints(mel)), bad: false };
    }
    if (opened) {
      if (sel.length === 1 && m.melds.some((x) => fitsSwap(x, sel[0]))) return { text: t.previewSwap, bad: false };
      if (m.melds.some((x) => attach(x, sel))) return { text: t.previewAdd(sel.length), bad: false };
    }
    return { text: sel.length === 1 ? "" : t.bad, bad: sel.length > 1 };
  }, [m, myTurn, sel, staged, stagedPts, opened, t]);

  const meldTargets = useMemo(
    () =>
      new Set(
        m && myTurn && m.phase === "play" && opened && sel.length
          ? m.melds.map((q, i) => (attach(q, sel) || (sel.length === 1 && fitsSwap(q, sel[0])) ? i : -1)).filter((i) => i >= 0)
          : [],
      ),
    [m, myTurn, opened, sel],
  );

  const turnLabel = !m || m.phase === "handEnd" || m.phase === "over" ? "—" : m.turn !== 0 ? t.hopsTurn(seatName(m.turn)) : v.yourTurn;
  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    ...onlineMode(table, embedded, "online", o.online),
  ];

  const renderMeld = (q: TableMeld, i: number) => {
    const inner = q.cards.map((cd, k) => <Pip key={cd} c={cd} cw={cwMeld} joker={t.joker} compact wild={k === q.wild} className={k ? s.over : undefined} />);
    const attr = {
      className: s.meld,
      "data-mine": q.owner === 0 || undefined,
      "data-hint": hint?.meld === i || undefined,
    };
    return (
      <button key={i} type="button" {...attr} data-target={meldTargets.has(i) || undefined} disabled={!meldTargets.has(i)} onClick={() => onAttach(i)} aria-label={`${seatName(q.owner)} ${i + 1}`}>
        {inner}
      </button>
    );
  };

  const showTable = online ? !!m && table.phase === "live" : !!m && !setup;
  const top = m && m.discard.length ? m.discard[m.discard.length - 1] : null;
  const hintCards = new Set(hint?.cards ?? []);
  const myReady = online && og ? !!og.ready[me] : false;

  return (
    <GameShell
      locale={locale}
      room={{
        id: "scala40",
        title: gameName("scala40", locale),
        flat: true,
        options: online ? undefined : [{ label: ROOM_STRINGS[locale].players, items: [2, 3, 4].map((n) => ({ id: String(n), label: n === 2 ? t.players2 : n === 3 ? t.players3 : t.players4 })), value: String(players), onPick: (id) => setPlayers(Number(id)) }],
        onPlay: online ? undefined : (md) => begin(md as Mode, players),
        inPlay: showTable,
      }}
      scene="scala40"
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
          <Stat label={`${v.wins} / ${v.losses}`}>
            <b>{tally.w}</b>–<b>{tally.l}</b>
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
      lesson={lesson}
      teach={online ? null : { onClick: teachNow, disabled: !myTurn }}
      below={online ? <OnlineBar table={table} locale={locale} /> : undefined}
      overlay={online && !end ? <OnlineOverlay table={table} locale={locale} game="scala40" /> : undefined}
    >
      <div className={`${s.wrap} ${mt.frame} ${geo.small ? mt.small : ""}`} ref={wrap}>
        {!showTable || !m ? (
          online ? null : (
            <div className={s.panel}>
              <h3>{t.setupTitle}</h3>
              <p>{t.setupBody}</p>
              <div className={s.buttons} role="group" aria-label={t.setupTitle}>
                {[2, 3, 4].map((n) => (
                  <button key={n} type="button" className={`${s.btn} ${players === n ? "" : s.ghost}`} aria-pressed={players === n} onClick={() => setPlayers(n)}>
                    {n === 2 ? t.players2 : n === 3 ? t.players3 : t.players4}
                  </button>
                ))}
              </div>
              <button type="button" className={s.btn} onClick={() => begin(mode, players)}>
                {t.deal}
              </button>
            </div>
          )
        ) : (
          <>
            <div className={s.opps} data-phase={m.phase}>
              {Array.from({ length: N }, (_, j) => (
                <span key={j} className={s.opp} data-turn={(m.turn === j && (m.phase === "draw" || m.phase === "play")) || undefined} data-out={m.out[j] || undefined}>
                  {seatName(j)} <b>{m.total[j]}</b>
                  <small>{m.out[j] ? t.outLabel : `${m.hands[j].length} ♦`}</small>
                </span>
              ))}
              <span className={s.opp}>
                <small>{t.goal}</small>
              </span>
            </div>

            <section className={mt.zone} aria-label={t.onTable}>
              <p className={mt.zoneHead}>
                <span>{t.onTable}</span>
                <small className={mt.push}>{m.opened.map((x, j) => (x ? seatName(j) : null)).filter(Boolean).join(" · ")}</small>
              </p>
              <div className={mt.zoneBody}>{m.melds.length ? <div className={s.melds}>{m.melds.map(renderMeld)}</div> : <span className={s.none}>{t.none}</span>}</div>
            </section>

            <div className={mt.strip}>
              <div className={mt.stripItem} data-live={(drawPhase && m.stock.length > 0) || undefined}>
                <button type="button" className={s.pile} style={{ "--cw": `${cwPile}px`, "--ch": `${Math.round(cwPile * 1.4)}px` } as CSSProperties} data-empty={!m.stock.length || undefined} data-can={(drawPhase && m.stock.length > 0) || undefined} data-hint={hint?.stock || undefined} disabled={!drawPhase || !m.stock.length} onClick={onDraw} aria-label={`${t.drawBtn} (${m.stock.length})`}>
                  {m.stock.length > 0 && <CardBack sponsor={sponsorBack ?? null} />}
                  <span className={s.count}>{m.stock.length}</span>
                </button>
                {t.stock}
              </div>
              <div className={mt.stripItem} data-live={canTake || undefined}>
                <button type="button" className={s.pile} style={{ "--cw": `${cwPile}px`, "--ch": `${Math.round(cwPile * 1.4)}px` } as CSSProperties} data-empty={top === null || undefined} data-can={canTake || undefined} data-hint={hint?.pile || undefined} disabled={!drawPhase} onClick={onTake} aria-label={`${t.takeBtn} (${m.discard.length})`}>
                  {top !== null && <Pip c={top} cw={cwPile} joker={t.joker} />}
                  {m.discard.length > 0 && <span className={s.count}>{m.discard.length}</span>}
                </button>
                {t.discards}
              </div>
            </div>

            {staged.length > 0 && (
              <section className={`${mt.zone} ${mt.mine} ${s.stagedZone}`} aria-label={t.stagedLine(stagedPts)}>
                <p className={mt.zoneHead}>
                  <span>{t.stagedLine(stagedPts)}</span>
                </p>
                <div className={s.staged}>
                  {staged.map((g, i) => (
                    <span key={i} style={{ display: "inline-flex" }}>
                      {g.map((cd, k) => (
                        <Pip key={cd} c={cd} cw={cwMeld} joker={t.joker} compact className={k ? s.over : undefined} />
                      ))}
                    </span>
                  ))}
                </div>
              </section>
            )}

            <div className={mt.actions}>
              <p className={mt.prompt} data-on={myTurn || undefined} data-bad={(note?.bad || preview?.bad) || undefined} aria-live="polite">
                {note?.text || preview?.text || (drawPhase ? t.yourDraw : turnLabel)}
              </p>
              <div className={mt.btns}>
                <button type="button" className={mt.btn} onClick={() => setByRank((x) => !x)}>
                  {t.sort}
                </button>
                {staged.length > 0 ? (
                  <>
                    <button type="button" className={mt.btn} onClick={() => setStaged([])}>
                      {t.undoBtn}
                    </button>
                    <button type="button" className={mt.btn} disabled={!myTurn || sel.length < 3 || !arrange(sel)} onClick={onLay}>
                      {t.stageBtn}
                    </button>
                    <button type="button" className={`${mt.btn} ${mt.gold}`} disabled={!myTurn || stagedPts < OPEN_POINTS} onClick={onOpen}>
                      {t.openBtn(stagedPts)}
                    </button>
                  </>
                ) : (
                  <>
                    <button type="button" className={`${mt.btn} ${mt.gold}`} disabled={!myTurn || m.phase !== "play" || sel.length < 3 || !arrange(sel)} onClick={onLay}>
                      {opened ? t.layBtn : t.stageBtn}
                    </button>
                    <button type="button" className={mt.btn} disabled={!myTurn || m.phase !== "play" || meldTargets.size === 0} onClick={() => onAttach([...meldTargets][0])}>
                      {t.addBtn}
                    </button>
                  </>
                )}
                <button type="button" className={mt.btn} disabled={!myTurn || m.phase !== "play" || sel.length !== 1 || staged.length > 0} onClick={() => onDiscard()}>
                  {t.discardBtn}
                </button>
              </div>
            </div>

            <div className={mt.hand}>
              {handRows.map((row, ri) => (
                <div key={ri} className={mt.handRow}>
                  {row.map((cd) => (
                    <button
                      key={cd}
                      type="button"
                      className={s.hc}
                      style={{ "--cw": `${cwHand}px`, "--ch": `${Math.round(cwHand * 1.4)}px`, "--over": over } as CSSProperties}
                      data-sel={sel.includes(cd) || undefined}
                      data-hint={hintCards.has(cd) || undefined}
                      data-shake={shake === cd || undefined}
                      aria-pressed={sel.includes(cd)}
                      aria-label={cardText(cd, t.joker)}
                      onClick={() => onCard(cd)}
                    >
                      <Pip c={cd} cw={cwHand} joker={t.joker} />
                    </button>
                  ))}
                </div>
              ))}
            </div>

            {m.phase === "handEnd" && m.result && (
              <div className={s.panel} role="dialog" aria-label={t.handOver(m.handNo + 1)}>
                <h3>{t.handOver(m.handNo + 1)}</h3>
                <p>{m.result.closer >= 0 ? t.wentOut(seatName(m.result.closer)) : t.stockOut}</p>
                <table className={s.sum}>
                  <thead>
                    <tr>
                      <th />
                      {Array.from({ length: N }, (_, j) => (
                        <th key={j}>{seatName(j)}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>{t.thisHand}</td>
                      {m.result.add.map((a, j) => (
                        <td key={j} className={a > 0 ? s.neg : undefined}>
                          {a > 0 ? `+${a}` : a}
                        </td>
                      ))}
                    </tr>
                    <tr className="total" style={{ fontWeight: 800 }}>
                      <td>{t.total}</td>
                      {m.result.total.map((a, j) => (
                        <td key={j} className={m.result!.fell.includes(j) || m.out[j] ? s.neg : undefined}>
                          {a}
                          {m.out[j] ? ` ✕` : ""}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
                {m.result.opened.some((x, j) => !x && j !== m.result!.closer && !m.out[j] && m.result!.add[j] === 100) && (
                  <p>
                    {m.result.opened
                      .map((x, j) => (!x && j !== m.result!.closer && m.result!.add[j] === 100 ? `${seatName(j)}: ${t.neverOpened}` : null))
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                )}
                {online && (myReady || m.out[0]) ? (
                  <p>{t.waitingFor(og ? og.ready.filter((x, j) => !x && !og.out[j]).length : 0)}</p>
                ) : (
                  <button
                    type="button"
                    className={s.btn}
                    onClick={() => {
                      if (online) {
                        sendMove({ next: true });
                        return;
                      }
                      const nm = nextHand(m);
                      resetPlay();
                      setM(nm);
                      sfx.flag();
                      say("happy", t.yourDraw);
                      settle(nm);
                    }}
                  >
                    {t.nextHand}
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </div>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}
