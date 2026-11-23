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
import { EmoteBubble, OnlineBar, OnlineOverlay } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { useTable } from "../shared/useTable";
import { chrome, vsStrings } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, type Profile } from "../shared/profile";
import { haptic, noise, sfx, tone, unlock } from "../shared/sfx";
import { finishVs, readTally, type Tally } from "../shared/vs";
import {
  arrange,
  attach,
  botTurn,
  burracoBonus,
  canClose,
  cardCount,
  clone,
  discardCard,
  discardUses,
  drawStock,
  endStuck,
  isBurraco,
  isClean,
  isJoker,
  isWildCard,
  meldAttach,
  meldNew,
  meldPoints,
  newMatch,
  nextHand,
  teamOf,
  rankOf,
  sortHand,
  stuck,
  suitOf,
  takeDiscard,
  teach,
  type Card,
  type HandResult,
  type Level,
  type Match,
  type Meld,
  type Team,
} from "./engine";
import { burracoStrings } from "./strings";
import sh from "../shared/shell.module.css";
import s from "./burraco.module.css";

type Mode = "easy" | "medium" | "hard" | "online";
type Save = { mode: Mode; m: Match; coached: boolean };
/** What the table server sends for a Burraco table (tables/src/plugins/burraco.ts, `view`). */
type OnlineG = {
  size: 2 | 4;
  hand: Card[];
  counts: number[];
  teams: [Team, Team];
  pozzetti: number;
  discard: Card[];
  stock: number;
  mustUse: Card | null;
  turn: number | null;
  phase: Match["phase"];
  dealer: number;
  handNo: number;
  score: [number, number];
  target: number;
  result: HandResult | null;
  ready: boolean[];
  last: { seat: number; events: string[] } | null;
  n: number;
};
type Hint = { cards?: Card[]; meld?: number; pile?: boolean; stock?: boolean } | null;

const SAVE = "gl-burraco-save";
const FAST = "gl-burraco-fast";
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

/** Puts another player's name where a line says "Hops". In Turkish the case ending after the name follows the name's own
 *  sounds (Hops'un but Pip'in, Shelly'nin; Hops'a but Pip'e), so those endings are rebuilt for the new name. */
const DIGIT_TAIL = ["sıfır", "bir", "iki", "üç", "dört", "beş", "altı", "yedi", "sekiz", "dokuz"];
function trEndings(name: string): { gen: string; dat: string } {
  let w = name.toLowerCase();
  const d = w.match(/(\d)$/);
  if (d) w = DIGIT_TAIL[+d[1]];
  w = w.replace(/y$/, "i");
  const vowels = w.match(/[aıoueiöü]/g);
  const v = vowels ? vowels[vowels.length - 1] : "e";
  const endsVowel = /[aıoueiöü]$/.test(w);
  const g = "aı".includes(v) ? "ın" : "ei".includes(v) ? "in" : "ou".includes(v) ? "un" : "ün";
  const a = "aıou".includes(v) ? "a" : "e";
  return { gen: endsVowel ? `n${g}` : g, dat: endsVowel ? `y${a}` : a };
}
function withName(x: string, name: string, locale: Locale): string {
  if (name === "Hops") return x;
  if (locale === "tr") {
    const e = trEndings(name);
    x = x.replaceAll("Hops'un", `${name}'${e.gen}`).replaceAll("Hops'a", `${name}'${e.dat}`);
  }
  return x.replaceAll("Hops", name);
}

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

export function Burraco({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const t = burracoStrings[locale];

  const [mode, setModeState] = useState<Mode>("easy");
  const [players, setPlayers] = useState<2 | 4>(2);
  const [target, setTarget] = useState<1005 | 2005>(1005);
  const [mLocal, setMState] = useState<Match | null>(null);
  const [setup, setSetup] = useState(false);
  const [sel, setSel] = useState<Card[]>([]);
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
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const setMode = (x: Mode) => {
    modeRef.current = x;
    setModeState(x);
  };

  // ---- online ------------------------------------------------------------------------------------
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const table = useTable({
    game: "burraco",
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
    game: "burraco",
    active: online,
    profile,
    setProfile: (p) => {
      setProfile(p);
      setTally(readTally("burraco-online"));
    },
    setEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
  });
  const view = round.view;
  const og = online && view?.g ? (view.g as OnlineG) : null;
  const me = online ? (view?.you ?? 0) : 0;

  /** The server's table turned so that I sit at seat 0 and my team is team 0: all the drawing and checking below then works the same online and against Hops. */
  const vm = useMemo<Match | null>(() => {
    if (!og) return null;
    const N = og.size;
    const rot = (j: number) => (me + j) % N;
    const flip = me % 2 === 1;
    const sw = <V,>(a: [V, V]): [V, V] => (flip ? [a[1], a[0]] : a);
    const tm = flip ? (x: 0 | 1 | -1) => (x === -1 ? x : ((1 - x) as 0 | 1)) : (x: 0 | 1 | -1) => x;
    const result: HandResult | null = og.result
      ? {
          ...og.result,
          closer: tm(og.result.closer),
          closerSeat: og.result.closerSeat < 0 ? -1 : (og.result.closerSeat - me + N) % N,
          rows: flip ? [og.result.rows[1], og.result.rows[0]] : og.result.rows,
          score: sw(og.result.score),
          winner: og.result.winner === null ? null : (tm(og.result.winner) as 0 | 1),
        }
      : null;
    return {
      seed: 0,
      target: og.target,
      handNo: og.handNo,
      players: N,
      dealer: (og.dealer - me + N) % N,
      turn: og.turn === null ? 0 : (og.turn - me + N) % N,
      phase: og.phase,
      stock: Array(og.stock).fill(-1),
      discard: og.discard,
      pozzetti: Array.from({ length: og.pozzetti }, () => [] as Card[]),
      hands: Array.from({ length: N }, (_, j) => (rot(j) === me ? og.hand : (Array(og.counts[rot(j)]).fill(-1) as Card[]))),
      teams: sw(og.teams),
      mustUse: og.mustUse,
      score: sw(og.score),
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
      setTally(readTally("burraco-online"));
      say("idle", o.pickTitle);
      void table.join(code.toUpperCase());
      return clearTimers;
    }
    const sv = store<Save>(SAVE);
    if (sv && sv.m?.hands && sv.m.score?.length === 2 && sv.mode !== "online") {
      setMode(sv.mode);
      setPlayers(sv.m.players);
      coached.current = sv.coached;
      setTally(readTally(`burraco-${sv.mode}`));
      setM(sv.m);
      say("happy", t.resume);
    } else {
      setTally(readTally("burraco-easy"));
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

  const begin = (md: Mode, target: number, np: 2 | 4 = players) => {
    unlock();
    clearTimers();
    setEnd(null);
    setSetup(false);
    setSel([]);
    setHint(null);
    setLesson(null);
    setNote(null);
    setBusy(false);
    coached.current = false;
    setMode(md);
    setPlayers(np);
    setTally(readTally(`burraco-${md}`));
    const nm = newMatch((Math.random() * 2 ** 31) >>> 0, target, np - 1, np);
    setM(nm);
    sfx.flag();
    say("happy", t.yourDraw);
  };

  const toSetup = (md: Mode) => {
    clearTimers();
    store(SAVE, null);
    setMode(md);
    setEnd(null);
    setM(null);
    setSel([]);
    setHint(null);
    setLesson(null);
    setNote(null);
    setBusy(false);
    setTally(readTally(`burraco-${md}`));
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
    const won = mm.score[0] > mm.score[1];
    const r = finishVs("burraco", modeRef.current, won ? "won" : "lost", profileRef.current, coached.current);
    setProfile(r.profile);
    setTally(r.tally);
    const card: EndCard = {
      result: won ? "won" : "lost",
      title: won ? v.youWin : mm.players === 4 ? t.theyWin : t.wins,
      body: won ? v.winBody : v.loseBody,
      stars: won ? (mm.score[0] - mm.score[1] >= 500 ? 3 : mm.score[0] - mm.score[1] >= 200 ? 2 : 1) : 0,
      cells: [
        { label: mm.players === 4 ? t.we : t.us, value: String(mm.score[0]) },
        { label: mm.players === 4 ? t.they : t.them, value: String(mm.score[1]) },
        { label: t.hand, value: String(mm.handNo + 1) },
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

  /** Look at the match after any change: end of hand, a stuck deck, or Hops to move. */
  const settle = (mm: Match) => {
    if (mm.phase === "draw" && stuck(mm)) {
      endStuck(mm);
      say("think", t.stockOut);
    }
    setM(mm);
    if (mm.phase === "over") {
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
    const four = cur.players === 4;
    const name = four ? t.names[seat] : "Hops";
    const tm = teamOf(seat);
    const mm = clone(cur);
    const pile = mm.discard.length;
    const meldCards = (x: Match) => x.teams[tm].melds.reduce((a, q) => a + q.cards.length, 0);
    const burr = (x: Match) => x.teams[tm].melds.filter(isBurraco).length;
    const before = { cards: meldCards(mm), burr: burr(mm), poz: mm.teams[tm].poz };
    const { events } = botTurn(mm, lvl);
    const nm = (x: string) => withName(x, name, locale);
    const parts: string[] = [nm(events.includes("takeDiscard") ? t.hopsTakes(pile) : t.hopsDraws)];
    const laid = meldCards(mm) - before.cards;
    if (laid > 0) parts.push(nm(t.hopsMelds2(laid)));
    if (burr(mm) > before.burr) parts.push(nm(t.hopsBurraco));
    if (!before.poz && mm.teams[tm].poz) parts.push(four ? t.teamPoz(name) : t.hopsPozzetto);
    if (mm.phase === "handEnd" || mm.phase === "over") {
      if (mm.result && mm.result.closerSeat === seat) parts.push(nm(t.hopsCloses));
    }
    sound.flick();
    if (burr(mm) > before.burr) sound.meld();
    say(burr(mm) > before.burr ? "happy" : "think", parts.join(" "));
    if (cardCount(mm) !== 108) console.warn("burraco: card count", cardCount(mm));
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
    setHint(null);
    setLesson(null);
    if (played) sound.flick();
    settle(mm);
  };
  /** Play the checked move: locally, or as a message to the table (the table checks it again and sends the new state back). */
  const commit = (mm: Match, real: Record<string, unknown>, played = true) => {
    if (!online) return after(mm, played);
    setSel([]);
    setHint(null);
    setLesson(null);
    if (played) sound.flick();
    sendMove(real);
  };
  const reason = (why: string, mm: Match) => {
    if (why === "close") flash(t.needBurraco);
    else if (why === "mustUse") flash(t.mustUse(cardText(mm.mustUse ?? 0, t.joker)));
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

  const pozCheck = (before: Match, mm: Match) => {
    if (!before.teams[0].poz && mm.teams[0].poz) say("happy", t.youPozzetto);
  };

  const onMeld = () => {
    const cur = mRef.current;
    if (!cur || !myTurn || cur.phase !== "play" || sel.length < 3) return;
    const mm = clone(cur);
    const r = meldNew(mm, sel);
    if (!r.ok) return reason(r.why, mm);
    const made = mm.teams[0].melds[mm.teams[0].melds.length - 1];
    if (made && isBurraco(made)) {
      sound.meld();
      say("happy", t.previewBurraco(isClean(made), burracoBonus(made)));
    } else sound.meld();
    setNote(null);
    pozCheck(cur, mm);
    commit(mm, { meld: sel.slice() }, false);
  };

  const onAttach = (idx: number) => {
    const cur = mRef.current;
    if (!cur || !myTurn || cur.phase !== "play" || !sel.length) return;
    const mm = clone(cur);
    const had = isBurraco(mm.teams[0].melds[idx]);
    const r = meldAttach(mm, idx, sel);
    if (!r.ok) return reason(r.why, mm);
    const nx = mm.teams[0].melds[idx];
    if (nx && !had && isBurraco(nx)) say("happy", t.previewBurraco(isClean(nx), burracoBonus(nx)));
    sound.meld();
    setNote(null);
    pozCheck(cur, mm);
    commit(mm, { attach: { idx, cards: sel.slice() } }, false);
  };

  const onDiscard = (card?: Card) => {
    const cur = mRef.current;
    const pickCard = card ?? sel[0];
    if (!cur || !myTurn || cur.phase !== "play" || pickCard === undefined) return;
    const mm = clone(cur);
    const r = discardCard(mm, pickCard);
    if (!r.ok) {
      setShake(pickCard);
      later(320, () => setShake(null));
      return reason(r.why, mm);
    }
    setNote(null);
    pozCheck(cur, mm);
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
    let text = "";
    if (l.kind === "takeDiscard") {
      setHint({ pile: true });
      text = t.lessonTake;
    } else if (l.kind === "draw") {
      setHint({ stock: true });
      text = t.lessonDraw;
    } else if (l.kind === "attach") {
      setHint({ cards: l.cards, meld: l.meld });
      text = t.lessonAttach(cardText(l.cards[0], t.joker));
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
  const myHand = m?.hands[0];
  const mine = m?.teams[0];
  const theirs = m?.teams[1];
  const four = m?.players === 4;
  const usL = four ? t.we : t.us;
  const themL = four ? t.they : t.them;
  const drawPhase = !!m && myTurn && m.phase === "draw";
  const canTake = useMemo(() => !!m && drawPhase && !!discardUses(m, 0), [m, drawPhase]);
  const hand = useMemo(() => {
    if (!myHand) return [] as Card[];
    return byRank ? myHand.slice().sort((a, b) => (isJoker(a) ? 99 : rankOf(a)) - (isJoker(b) ? 99 : rankOf(b)) || a - b) : sortHand(myHand);
  }, [myHand, byRank]);

  const geo = fitMeld(box.w, box.h, hand.length);
  const cwHand = geo.hand;
  const cwMeld = geo.meld;
  const cwPile = geo.pile;
  const handRows: Card[][] = [];
  for (let i = 0; i < hand.length; i += geo.perRow) handRows.push(hand.slice(i, i + geo.perRow));
  const over = -(1 - geo.step / cwHand);

  // what the selected cards would do
  const preview = useMemo(() => {
    if (!m || !mine || !myTurn) return null;
    if (m.phase === "draw") return null;
    if (!sel.length) return m.mustUse !== null ? { text: t.mustUse(cardText(m.mustUse, t.joker)), bad: false } : { text: t.pickCards, bad: false };
    if (sel.length >= 3) {
      const mel = arrange(sel);
      if (mel) {
        const pts = meldPoints(mel);
        return { text: isBurraco(mel) ? t.previewBurraco(isClean(mel), burracoBonus(mel)) : t.previewNew(sel.length, pts), bad: false };
      }
    }
    // would it extend a meld on the table?
    const idx = mine.melds.findIndex((q) => attach(q, sel));
    if (idx >= 0) {
      const nx = attach(mine.melds[idx], sel)!;
      const gain = sel.reduce((a, x) => a + (isWildCard(x) ? 20 : 5), 0);
      void gain;
      return { text: isBurraco(nx) && !isBurraco(mine.melds[idx]) ? t.previewBurraco(isClean(nx), burracoBonus(nx)) : t.previewAdd(sel.length, meldPoints(nx) - meldPoints(mine.melds[idx])), bad: false };
    }
    return { text: sel.length === 1 ? "" : t.bad, bad: sel.length > 1 };
  }, [m, mine, myTurn, sel, t]);

  const meldTargets = useMemo(() => new Set(mine && myTurn && m?.phase === "play" && sel.length ? mine.melds.map((q, i) => (attach(q, sel) ? i : -1)).filter((i) => i >= 0) : []), [mine, myTurn, m, sel]);

  const turnLabel =
    !m || m.phase === "handEnd" || m.phase === "over"
      ? "—"
      : m.turn !== 0
        ? four || online
          ? withName(t.hopsTurn, seatName(m.turn), locale)
          : t.hopsTurn
        : v.yourTurn;
  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    ...onlineMode(table, embedded, "online", o.online),
  ];

  const flag = (q: Meld) => (isClean(q) ? t.cleanFlag : t.dirtyFlag);
  const renderMelds = (list: Meld[], mine: boolean) =>
    list.length ? (
      <div className={s.melds}>
        {list.map((q, i) => {
          const inner = q.cards.map((cd, k) => (
            <Pip key={cd} c={cd} cw={cwMeld} joker={t.joker} compact wild={k === q.wild} className={k ? s.over : undefined} />
          ));
          const attr = {
            className: s.meld,
            "data-burraco": isBurraco(q) || undefined,
            "data-clean": isClean(q) || undefined,
            "data-flag": flag(q),
            "data-hint": (mine && hint?.meld === i) || undefined,
          };
          return mine ? (
            <button key={i} type="button" {...attr} data-target={meldTargets.has(i) || undefined} disabled={!meldTargets.has(i)} onClick={() => onAttach(i)} aria-label={`${t.addBtn} ${i + 1}`}>
              {inner}
            </button>
          ) : (
            <span key={i} {...attr}>
              {inner}
            </span>
          );
        })}
      </div>
    ) : (
      <span className={s.none}>{t.none}</span>
    );

  const showTable = online ? !!m && table.phase === "live" : !!m && !setup;
  const top = m && m.discard.length ? m.discard[m.discard.length - 1] : null;
  const pozLeft = m ? m.pozzetti.length : 0;
  const hintCards = new Set(hint?.cards ?? []);

  return (
    <GameShell
      locale={locale}
      room={{
        id: "burraco",
        title: gameName("burraco", locale),
        flat: true,
        options: online
          ? undefined
          : [
              { label: ROOM_STRINGS[locale].players, items: [{ id: "2", label: t.players2 }, { id: "4", label: t.players4 }], value: String(players), onPick: (id) => setPlayers(id === "4" ? 4 : 2) },
              { label: ROOM_STRINGS[locale].length, items: [{ id: "1005", label: t.quick }, { id: "2005", label: t.full }], value: String(target), onPick: (id) => setTarget(id === "2005" ? 2005 : 1005) },
            ],
        onPlay: online ? undefined : (md) => begin(md as Mode, target),
        inPlay: showTable,
      }}
      scene="burraco"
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
      overlay={online && !end ? <OnlineOverlay table={table} locale={locale} game="burraco" /> : undefined}
    >
      <div className={`${s.wrap} ${mt.frame} ${geo.small ? mt.small : ""}`} ref={wrap}>
        {!showTable || !m ? (
          online ? null : (
          <div className={s.panel}>
            <h3>{players === 4 ? t.players4 : t.setupTitle}</h3>
            <p>{players === 4 ? t.partnersBody : t.setupBody}</p>
            <div className={s.buttons} role="group" aria-label={t.players4}>
              <button type="button" className={`${s.btn} ${players === 2 ? "" : s.ghost}`} aria-pressed={players === 2} onClick={() => setPlayers(2)}>
                {t.players2}
              </button>
              <button type="button" className={`${s.btn} ${players === 4 ? "" : s.ghost}`} aria-pressed={players === 4} onClick={() => setPlayers(4)}>
                {t.players4}
              </button>
            </div>
            <button type="button" className={s.btn} onClick={() => begin(mode, 1005)}>
              {t.quick}
            </button>
            <button type="button" className={`${s.btn} ${s.ghost}`} onClick={() => begin(mode, 2005)}>
              {t.full}
            </button>
          </div>
          )
        ) : (
          <>
            <section className={mt.zone} aria-label={four ? t.theirMelds : t.hopsMelds}>
              <p className={mt.zoneHead}>
                <span>{four ? t.theirMelds : online ? withName(t.hopsMelds, seatName(1), locale) : t.hopsMelds}</span>
                <small>
                  {themL} {m.score[1]}
                </small>
                <small className={mt.push}>
                  {four ? `${seatName(1)} ${m.hands[1].length} · ${seatName(3)} ${m.hands[3].length}` : `${m.hands[1].length}`} ♦
                </small>
              </p>
              <div className={mt.zoneBody} data-phase={m.phase} data-scores={`${m.score[0]}-${m.score[1]}`}>
                {renderMelds(theirs?.melds ?? [], false)}
              </div>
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
                <button
                  type="button"
                  className={`${s.pile} ${s.spread}`}
                  style={{ "--cw": `${cwPile}px`, "--ch": `${Math.round(cwPile * 1.4)}px`, width: Math.round(cwPile * (1 + Math.max(0, Math.min(m.discard.length, 6) - 1) * 0.42)) } as CSSProperties}
                  data-empty={top === null || undefined}
                  data-can={canTake || undefined}
                  data-hint={hint?.pile || undefined}
                  disabled={!drawPhase}
                  onClick={onTake}
                  aria-label={`${t.takeBtn} (${m.discard.length})`}
                >
                  {/* the whole pile goes to whoever takes it: show its last cards spread out */}
                  {m.discard.slice(-6).map((cd, k) => (
                    <Pip key={cd} c={cd} cw={cwPile} joker={t.joker} className={k ? s.spreadCard : undefined} />
                  ))}
                  {m.discard.length > 0 && <span className={s.count}>{m.discard.length}</span>}
                </button>
                {t.discards}
              </div>
              <div className={mt.stripItem}>
                <span className={s.poz} style={{ "--cw": `${Math.round(cwPile * 0.62)}px`, "--ch": `${Math.round(cwPile * 0.62 * 1.4)}px`, height: Math.round(cwPile * 1.4) } as CSSProperties}>
                  {[0, 1].map((p) => {
                    const taken = (p === 0 ? mine?.poz : theirs?.poz) ?? false;
                    return (
                      <span key={p} className={s.poz} data-taken={taken || undefined} style={{ alignItems: "flex-end" }}>
                        <span className={s.pozMini}>{!taken && <CardBack sponsor={sponsorBack ?? null} />}</span>
                      </span>
                    );
                  })}
                </span>
                {t.pozzetto} {pozLeft < 2 ? `· ${t.taken} ${2 - pozLeft}/2` : ""}
              </div>
            </div>

            <section className={`${mt.zone} ${mt.mine}`} aria-label={four ? t.ourMelds : t.yourMelds}>
              <p className={mt.zoneHead}>
                <span>{four ? t.ourMelds : t.yourMelds}</span>
                <small>
                  {usL} {m.score[0]}
                </small>
                <small className={mt.push}>
                  {four ? `${seatName(2)} ${m.hands[2].length} · ` : ""}
                  {mine && canClose(mine) ? "✓ " + t.pozzetto : ""}
                </small>
              </p>
              <div className={mt.zoneBody}>{renderMelds(mine?.melds ?? [], true)}</div>
            </section>

            <div className={mt.actions}>
              <p className={mt.prompt} data-on={myTurn || undefined} data-bad={(note?.bad || preview?.bad) || undefined} aria-live="polite">
                {note?.text || preview?.text || (drawPhase ? t.yourDraw : turnLabel)}
              </p>
              <div className={mt.btns}>
                <button type="button" className={mt.btn} onClick={() => setByRank((x) => !x)}>
                  {t.sort}
                </button>
                <button type="button" className={mt.btn} disabled={!myTurn || m.phase !== "play" || sel.length < 3 || !arrange(sel)} onClick={onMeld}>
                  {t.meldBtn}
                </button>
                <button type="button" className={`${mt.btn} ${mt.gold}`} disabled={!myTurn || m.phase !== "play" || meldTargets.size === 0} onClick={() => onAttach([...meldTargets][0])}>
                  {t.addBtn}
                </button>
                <button type="button" className={mt.btn} disabled={!myTurn || m.phase !== "play" || sel.length !== 1} onClick={() => onDiscard()}>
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
                <p>{m.result.closer === 0 ? t.closedBy(usL) : m.result.closer === 1 ? t.closedBy(themL) : t.stockOut}</p>
                <table className={s.sum}>
                  <thead>
                    <tr>
                      <th />
                      <th>{usL}</th>
                      <th>{themL}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(
                      [
                        [t.rowMelds, "melds"],
                        [t.rowBurraco, "burraco"],
                        [t.rowClose, "close"],
                        [t.rowHand, "hand"],
                        [t.rowPozzetto, "poz"],
                      ] as const
                    )
                      .filter(([, k]) => m.result!.rows.some((r) => r[k] !== 0))
                      .map(([label, k]) => (
                        <tr key={k}>
                          <td>{label}</td>
                          {m.result!.rows.map((r, i) => (
                            <td key={i} className={r[k] < 0 ? s.neg : undefined}>
                              {r[k] > 0 && k !== "melds" ? "+" : ""}
                              {r[k]}
                            </td>
                          ))}
                        </tr>
                      ))}
                    <tr className="total" style={{ fontWeight: 800 }}>
                      <td>{t.rowTotal}</td>
                      {m.result.rows.map((r, i) => (
                        <td key={i}>{r.total}</td>
                      ))}
                    </tr>
                  </tbody>
                </table>
                {online && og?.ready[me] ? (
                  <p>{t.waitingFor(og.ready.filter((x) => !x).length)}</p>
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
                    setSel([]);
                    setHint(null);
                    setLesson(null);
                    setNote(null);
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
