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
import { CardFace, CardView, NL_RANKS, RankCtx, SuitIcon, cardText } from "../klaverjassen/KlaverCard";
import {
  bid as doBid,
  botBid,
  botPlay,
  canBid,
  cardsThisRound,
  decisionRand,
  hookBid,
  legal,
  newMatch,
  nextRound,
  play as doPlay,
  sequence,
  suggestBid,
  type Ev,
  type Level,
  type Match,
  type Play,
  type Preset,
  type RoundResult,
  type Rules,
} from "./engine";
import { plumpStrings } from "./strings";
import k from "../klaverjassen/klaverjassen.module.css";
import s from "./plump.module.css";

type Mode = "easy" | "medium" | "hard" | "online";
type Save = { mode: Mode; m: Match; seed: number; coached: boolean };
type OnlineGame = Omit<Match, "hands"> & { hand: Card[]; counts: number[]; size: number; ready: boolean[]; n: number };

const SAVE = "gl-plump-save";
const RULES = "gl-plump-rules";
const CHAR = [0, 2, 1, 3];
const POS = [0, 3, 2, 1];
/** The rules people know by this page's name: Plump in Sweden, Boerenbridge in the Netherlands, Oh Hell elsewhere. */
export const localPreset = (l: Locale): Preset => (l === "sv" ? "plump" : l === "nl" ? "boeren" : "ohhell");

function store<V>(key: string, v?: V | null): V | null {
  try {
    if (v === undefined) {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as V) : null;
    }
    if (v === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(v));
  } catch {
    /* storage unavailable */
  }
  return null;
}
const pick = <V,>(l: readonly V[]) => l[Math.floor(Math.random() * l.length)];

const cardSfx = {
  flick() {
    noise(0.06, { from: 4200, to: 1500, vol: 0.18 });
    tone(320, 0.04, { type: "triangle", vol: 0.05 });
  },
  gather() {
    noise(0.18, { from: 2400, to: 600, vol: 0.12 });
  },
  exact() {
    tone(660, 0.08, { type: "triangle", vol: 0.08 });
    setTimeout(() => tone(990, 0.14, { type: "triangle", vol: 0.08 }), 90);
  },
};

function replay(log: Ev[], upto: number) {
  let trick: Play[] = [];
  let last: { trick: Play[]; w: number } | null = null;
  let justDone = false;
  const bids: (number | null)[] = [null, null, null, null];
  const took = [0, 0, 0, 0];
  const played = [0, 0, 0, 0];
  for (let i = 0; i < Math.min(upto, log.length); i++) {
    const e = log[i];
    justDone = false;
    if (e.t === "bid") bids[e.s] = e.n;
    else if (e.t === "play") {
      trick = [...trick, { s: e.s, c: e.c }];
      played[e.s]++;
    } else {
      last = { trick, w: e.w };
      took[e.w]++;
      trick = [];
      justDone = true;
    }
  }
  return { trick, last, justDone, bids, took, played };
}

export function Plump({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const t = plumpStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const ranks = locale === "nl" ? NL_RANKS : RANKS;
  const ct = (x: Card) => cardText(x, ranks);
  const defaultRules: Rules = { preset: localPreset(locale), length: "full" };

  const [mode, setModeState] = useState<Mode>("easy");
  const [m, setMState] = useState<Match | null>(null);
  const [rules, setRules] = useState<Rules>(defaultRules);
  const [setup, setSetup] = useState(false);
  const [sel, setSel] = useState<Card | null>(null);
  const [sweep, setSweep] = useState<"show" | "sweeping" | "gone">("gone");
  const [callout, setCallout] = useState<{ seat: number; text: string; key: number } | null>(null);
  const [teachFor, setTeachFor] = useState<unknown>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.setupBody);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [tally, setTally] = useState<Tally>({ w: 0, l: 0, d: 0 });
  const [end, setEnd] = useState<EndCard | null>(null);
  const [shake, setShake] = useState<Card | null>(null);
  const [visible, setVisible] = useState(true);
  const [sheetOpen, setSheetOpen] = useState(false);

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
  const levelOf = (md: Mode): Level => (md === "hard" ? "hard" : md === "medium" ? "medium" : "easy");

  // ---- online ------------------------------------------------------------------------------------
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const table = useTable({
    game: "plump",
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
    game: "plump",
    active: online,
    profile,
    setProfile: (p) => {
      setProfile(p);
      setTally(readTally("plump-online"));
    },
    setEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
    narrate: false,
  });
  const view = round.view;
  const og = online && view?.g ? (view.g as OnlineGame) : null;

  useEffect(() => {
    setProfile(loadProfile());
    const r = store<Rules>(RULES);
    if (r && ["plump", "ohhell", "boeren"].includes(r.preset)) setRules({ preset: r.preset, length: r.length === "short" ? "short" : "full" });
    const onVis = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      setTally(readTally("plump-online"));
      say("idle", o.pickTitle);
      void table.join(code.toUpperCase());
    } else {
      const sv = store<Save>(SAVE);
      if (sv && sv.m?.hands && sv.m.rules?.preset && sv.mode !== "online") {
        setMode(sv.mode);
        seedRef.current = sv.seed;
        coached.current = sv.coached;
        setTally(readTally(`plump-${sv.mode}`));
        setM(sv.m);
        say("happy", t.resume);
      } else {
        setTally(readTally("plump-easy"));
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
    setTally(readTally(`plump-${md}`));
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
      setTally(readTally("plump-online"));
      table.setProblem(null);
      say("idle", o.pickTitle);
      return;
    }
    store(SAVE, null);
    setM(null);
    setTally(readTally(`plump-${md}`));
    setSetup(true);
    say("idle", t.setupBody);
  }

  useEffect(() => {
    if (!m || mode === "online") return;
    if (m.phase === "over") store(SAVE, null);
    else store<Save>(SAVE, { mode, m, seed: seedRef.current, coached: coached.current });
  }, [m, mode]);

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
    later(1800, () => setCallout((x) => (x && x.seat === seat && x.text === text ? null : x)));
  };

  const announce = (log: Ev[], i: number) => {
    const e = log[i];
    if (!e) return;
    if (e.t === "bid") {
      sfx.tap();
      call(e.s, String(e.n));
      if (e.s !== me) say("think", t.bidSaid(nameOf(e.s), e.n));
      return;
    }
    if (e.t === "play") {
      cardSfx.flick();
      if (e.s === me) haptic(6);
      return;
    }
    later(120, () => {
      cardSfx.gather();
      sparkAt(e.w, false);
    });
    say(e.w === me ? "happy" : "think", e.w === me ? t.youTrick : t.trickWon(nameOf(e.w)));
  };

  const prompt = (mm: { phase: Match["phase"]; turn: number | null; trick: Play[] }) => {
    if (mm.turn !== me) return;
    if (mm.phase === "bid") say("idle", t.yourBid);
    else if (mm.phase === "play") say("idle", mm.trick.length ? t.yourPlay : t.yourLead);
  };

  useEffect(() => {
    if (online || !m || setup || end || !visible) return;
    if (m.phase !== "bid" && m.phase !== "play") return;
    if (m.turn === 0) return;
    const lastEv = m.log[m.log.length - 1];
    const delay = lastEv?.t === "trick" ? 1200 : m.phase === "bid" ? 750 : lastEv?.t === "bid" ? 1000 : 620;
    const id = window.setTimeout(() => {
      const cur = mRef.current;
      if (!cur || cur !== m) return;
      const seat = cur.turn;
      const lv = levelOf(modeRef.current);
      const r = decisionRand(seedRef.current, cur, seat);
      const next = cur.phase === "bid" ? doBid(cur, seat, botBid(cur, seat, lv, r).n) : doPlay(cur, seat, botPlay(cur, seat, lv, r).c);
      if (next) apply(next);
    }, delay);
    if (lastEv?.t !== "trick") say("think", m.phase === "bid" ? t.bidding(t.names[m.turn]) : t.thinking(t.names[m.turn]));
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [m, online, setup, end, visible]);

  function apply(next: Match) {
    const prev = mRef.current;
    const from = prev && prev.round === next.round ? prev.log.length : 0;
    setM(next);
    setSel(null);
    for (let i = from; i < next.log.length; i++) {
      const e = next.log[i];
      const ii = i;
      if (e.t === "trick") {
        setSweep("show");
        later(600, () => announce(next.log, ii));
        later(950, () => setSweep("sweeping"));
        later(1300, () => setSweep("gone"));
      } else announce(next.log, ii);
    }
    const last = next.log[next.log.length - 1];
    if (last?.t === "play") setSweep("gone");
    if ((next.phase === "play" || next.phase === "bid") && next.turn === 0) later(last?.t === "trick" ? 1400 : 300, () => mRef.current === next && prompt(next));
    if (next.phase === "between" || next.phase === "over") later(1500, () => roundOver(next));
  }

  function roundOver(mm: Match) {
    if (mRef.current !== mm) return;
    const res = mm.history[mm.history.length - 1];
    const exact = res.bids[0] === res.took[0];
    if (exact) {
      cardSfx.exact();
      sparkAt(0, true);
    }
    say(exact ? "happy" : "nervous", exact ? pick(t.quips.exact) : pick(t.quips.plumped));
    if (mm.phase === "over") later(1200, () => finishMatch(mm));
  }

  function finishMatch(mm: Match) {
    const won = mm.winner === 0;
    const md = modeRef.current as "easy" | "medium" | "hard";
    const r = finishVs("plump", md, won ? "won" : "lost", profile, coached.current);
    setProfile(r.profile);
    setTally(r.tally);
    say(won ? "win" : "lost", won ? pick(t.quips.hopWin) : pick(t.quips.hopOops));
    const show = () =>
      setEnd({
        result: won ? "won" : "lost",
        title: won ? v.youWin : v.loseBody.split(".")[0] + ".",
        body: won ? v.winBody : v.loseBody,
        cells: [
          { label: t.score, value: String(mm.score[0]) },
          { label: t.made, value: `${mm.history.filter((h) => h.bids[0] === h.took[0]).length}/${mm.history.length}` },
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

  // ---- online reveal -------------------------------------------------------------------------------
  const [shown, setShown] = useState(0);
  const shownKey = useRef("");
  const revealing = online && !!og && shown < og.log.length;
  useEffect(() => {
    if (!online || !og || !view) {
      shownKey.current = "";
      return;
    }
    const key = `${view.round}:${og.round}`;
    if (shownKey.current !== key) {
      const first = shownKey.current === "";
      shownKey.current = key;
      const start = first && og.log.length > 4 ? og.log.length : 0;
      setShown(start);
      setSweep("gone");
      setSel(null);
      if (start === 0 && og.round > 0) cardSfx.gather();
      return;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, og?.n, view?.round]);
  useEffect(() => {
    if (!online || !og || shown >= og.log.length) return;
    const e = og.log[shown];
    const prev = replay(og.log, shown);
    const delay = shown === 0 ? 400 : e.t === "trick" ? 600 : prev.justDone ? 700 : e.t === "bid" ? 550 : 520;
    const id = window.setTimeout(() => {
      const n = shown + 1;
      setShown(n);
      announce(og.log, shown);
      if (e.t === "trick") {
        setSweep("show");
        later(300, () => setSweep("sweeping"));
        later(650, () => setSweep("gone"));
      } else if (e.t === "play") setSweep("gone");
      if (n === og.log.length) {
        const after = replay(og.log, n);
        later(after.justDone ? 900 : 60, () => prompt({ phase: og.phase, turn: og.turn, trick: after.trick }));
      }
    }, delay);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, shown, og?.n]);

  const bots = view ? view.seats.map((p) => !!p?.bot) : [];
  const botsSeen = useRef("");
  useEffect(() => {
    if (!online || !view) return;
    const key = `${view.round}:${bots.join()}`;
    const before = botsSeen.current;
    botsSeen.current = key;
    if (view.status !== "playing" || !before.startsWith(`${view.round}:`)) return;
    const was = before.slice(before.indexOf(":") + 1).split(",");
    const i = bots.findIndex((b, q) => b && was[q] === "false");
    if (i >= 0) say("happy", t.hopTakes(view.seats[i]?.name ?? ""));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, view?.round, bots.join()]);

  // ---- state to draw -------------------------------------------------------------------------------
  const cur: (Omit<Match, "hands"> & { hands?: Card[][] }) | null = online ? og : m;
  const log = cur?.log ?? [];
  const upto = online ? shown : log.length;
  const d = replay(log, upto);
  const phase = cur ? (online && revealing ? (d.bids.some((b) => b === null) ? "bid" : "play") : cur.phase) : null;
  const turn = cur && !(online && revealing) && (cur.phase === "bid" || cur.phase === "play") ? cur.turn : null;
  const myTurn = online ? !!og && round.live && turn === me : !!m && turn === 0 && !setup && !end;
  const score = cur?.score ?? [0, 0, 0, 0];
  const trump = cur?.trump ?? null;
  const nCards = cur ? cardsThisRound(cur) : 0;
  const rulesNow = cur?.rules ?? rules;
  const seqLen = sequence(rulesNow).length;
  const myHand: Card[] = useMemo(() => {
    if (!online) return m?.hands[0] ?? [];
    if (!og) return [];
    const later_ = og.log.slice(shown).filter((e): e is Extract<Ev, { t: "play" }> => e.t === "play" && e.s === me).map((e) => e.c);
    return [...og.hand, ...later_];
  }, [online, m, og, shown, me]);
  const counts = [0, 1, 2, 3].map((q) => (cur ? nCards - d.played[q] : 0));
  const tableTrick = d.trick.length ? d.trick : d.justDone && d.last && sweep !== "gone" ? d.last.trick : [];
  const trickWinner = !d.trick.length && d.justDone && d.last ? d.last.w : null;

  const myLegal = useMemo(() => {
    if (!myTurn || phase !== "play" || !cur) return [] as Card[];
    return legal({ hands: [0, 1, 2, 3].map((q) => (q === me ? myHand : [])), trick: cur.trick }, me);
  }, [myTurn, phase, cur, me, myHand]);
  const banned = cur && myTurn && phase === "bid" ? hookBid({ ...cur, turn: me }) : null;

  const send = (mv: unknown) => table.send({ t: "move", m: mv });
  const placeBid = (n: number) => {
    unlock();
    if (!myTurn || phase !== "bid" || n === banned) return;
    if (online) return send({ bid: n });
    const cm = mRef.current;
    if (!cm || !canBid(cm, 0, n)) return;
    const next = doBid(cm, 0, n);
    if (next) apply(next);
  };
  const playCard = (card: Card) => {
    unlock();
    if (!myTurn || phase !== "play") return;
    if (!myLegal.includes(card)) {
      sfx.unflag();
      haptic([10, 30, 10]);
      setShake(card);
      setTimeout(() => setShake(null), 380);
      if (cur?.trick.length) say("nervous", t.follow(t.suits[suitOf(cur.trick[0].c)]));
      return;
    }
    setSel(null);
    if (online) return send({ card });
    const cm = mRef.current;
    if (!cm) return;
    const next = doPlay(cm, 0, card);
    if (next) apply(next);
  };

  const lesson = useMemo(() => {
    if (teachFor !== m || online || !m || !myTurn || setup) return null;
    if (m.phase === "bid") {
      const sb = suggestBid(m, 0);
      const w = sb.why;
      const why = w.kind === "hook" ? t.teach.hookWhy(w.banned) : t.teach.countWhy(w.aces, w.trumps);
      return { bid: sb.n, card: null as Card | null, text: t.teach.bid(sb.n, why) };
    }
    const bp = botPlay(m, 0, "hard", mulberry32(seedRef.current ^ (m.log.length * 7919)));
    return { bid: null as number | null, card: bp.c, text: t.teach.card[bp.why](ct(bp.c)) };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [teachFor, online, m, myTurn, setup, t]);
  useEffect(() => {
    if (lesson) say("think", lesson.text);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson?.text]);

  const kb = useRef({ legal: myLegal, sel, play: playCard, hand: myHand });
  kb.current = { legal: myLegal, sel, play: playCard, hand: myHand };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA")) return;
      const q = kb.current;
      if (!q.legal.length) return;
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        const order = q.hand.filter((x) => q.legal.includes(x));
        const i = q.sel === null ? -1 : order.indexOf(q.sel);
        const n = e.key === "ArrowRight" ? (i + 1) % order.length : (i - 1 + order.length) % order.length;
        setSel(order[i < 0 ? 0 : n]);
        sfx.tap();
      } else if ((e.key === "Enter" || e.key === " ") && q.sel !== null && !(el && el.tagName === "BUTTON")) {
        e.preventDefault();
        q.play(q.sel);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // ---- geometry ----------------------------------------------------------------------------------------
  const W = Math.max(280, size.w || 340);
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
    const byHeight = (size.avail - topOff - 196) / 3.9;
    const cw = Math.round(phone ? Math.max(54, Math.min(88, W / 5, Math.max(60, byHeight))) : Math.max(70, Math.min(132, W / 5.8, byHeight)));
    const tw = Math.round(phone ? Math.max(50, Math.min(74, cw * 0.86)) : Math.max(58, Math.min(110, cw * 0.84)));
    return { phone, cw, ch: Math.round(cw * 1.4), tw, th: Math.round(tw * 1.4) };
  }, [W, size.avail, topOff]);
  const n = myHand.length;
  const step = n > 1 ? Math.min(geo.cw * 0.78, (W - 8 - geo.cw) / (n - 1)) : 0;
  const x0 = (W - (geo.cw + step * Math.max(0, n - 1))) / 2;

  const drag = useRef<{ id: number; moved: boolean; start: Card | null; x: number } | null>(null);
  const cardAt = (clientX: number, el: HTMLElement) => {
    const x = clientX - el.getBoundingClientRect().left - x0;
    if (!n) return null;
    const i = x >= step * (n - 1) ? n - 1 : Math.max(0, Math.floor(x / Math.max(1, step)));
    if (x < 0 || x > step * (n - 1) + geo.cw) return null;
    return myHand[i];
  };
  const canPlay = myTurn && phase === "play";
  const onHandDown = (e: RPointerEvent<HTMLDivElement>) => {
    if (!canPlay) return;
    const card = cardAt(e.clientX, e.currentTarget);
    if (card === null) return;
    if (e.pointerType === "mouse") return playCard(card);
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
    if (!dr.moved && card !== null && card === dr.start && canPlay) playCard(card);
    else if (card !== null && canPlay && myLegal.includes(card)) say("idle", t.tapAgain);
  };

  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    ...onlineMode(table, embedded, "online", o.online),
  ];
  const avatar = (seat: number) => {
    if (!online) return <TokenArt char={CHAR[seat]} />;
    const p = view?.seats[seat];
    if (seat >= size_ || p?.bot) return <TokenArt char={1} />;
    return <TokenArt char={seat === me ? 0 : CHAR[rel(seat)] === 1 ? 0 : CHAR[rel(seat)]} />;
  };
  const seatBox = (seat: number) => {
    const r = rel(seat);
    const b = d.bids[seat];
    const took = d.took[seat];
    const state = b === null ? "" : took === b ? s.onBid : took > b ? s.overBid : "";
    return (
      <div
        key={seat}
        ref={(el) => {
          seatEls.current[r] = el;
        }}
        className={`${k.seat} ${k[`seat${POS[r]}`]} ${turn === seat ? k.active : ""}`}
      >
        <span className={k.avatar}>
          {avatar(seat)}
          {cur && seat === cur.dealer && <i className={k.dealerMark} aria-hidden="true" />}
        </span>
        <span className={k.seatText}>
          <b>{nameOf(seat)}</b>
          <small className={`${k.chip} ${s.bidChip} ${state}`}>{b === null ? (turn === seat && phase === "bid" ? "…" : " ") : t.takenOf(took, b)}</small>
        </span>
        <span className={s.seatScore}>{score[seat]}</span>
        {r !== 0 && (
          <span className={k.backs} aria-label={`${counts[seat]}`}>
            {Array.from({ length: Math.min(5, Math.ceil(counts[seat] / 2)) }, (_, q) => (
              <i key={q} />
            ))}
          </span>
        )}
        {callout && callout.seat === seat && (
          <span key={callout.key} className={`${k.callout} ${s.bidCall}`} role="status">
            {callout.text}
          </span>
        )}
      </div>
    );
  };

  const lastRound = cur?.history[cur.history.length - 1] ?? null;
  const summary = (online ? (og && !revealing && (og.phase === "between" || og.phase === "over") ? lastRound : null) : m && m.phase === "between" && sweep === "gone" ? lastRound : null) as RoundResult | null;
  const [summaryOpen, setSummaryOpen] = useState(false);
  useEffect(() => {
    if (!summary) {
      setSummaryOpen(false);
      return;
    }
    const id = window.setTimeout(() => setSummaryOpen(true), 800);
    return () => clearTimeout(id);
  }, [summary]);
  const nextRoundOffline = () => {
    const cm = mRef.current;
    if (!cm || cm.phase !== "between") return;
    unlock();
    const nm = nextRound(cm, mulberry32(seedRef.current + cm.round * 101));
    setSweep("gone");
    setM(nm);
    cardSfx.gather();
    later(400, () => prompt(nm));
  };
  const showTable = online ? !!og && table.phase === "live" : !!m;
  const order = [0, 1, 2, 3].map((q) => (me + q) % 4);

  /** The score sheet ("protokoll"): a row per round, bids and points, a missed bid struck through. */
  const sheet = (hist: RoundResult[]) => (
    <div className={s.sheet}>
      <table>
        <thead>
          <tr>
            <th>#</th>
            {order.map((q) => (
              <th key={q}>{nameOf(q)}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {hist.map((h, i) => (
            <tr key={i}>
              <td className={s.rNo}>{h.cards}</td>
              {order.map((q) => {
                const ok = h.bids[q] === h.took[q];
                return (
                  <td key={q} className={ok ? s.ok : s.miss}>
                    <small>{h.bids[q]}</small>
                    {ok ? h.pts[q] : h.pts[q] ? h.pts[q] : <s>{t.plump.replace(/!$/, "")}</s>}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th>Σ</th>
            {order.map((q) => (
              <td key={q}>{score[q]}</td>
            ))}
          </tr>
        </tfoot>
      </table>
    </div>
  );

  const bidOptions = Array.from({ length: nCards + 1 }, (_, i) => i);

  return (
    <RankCtx.Provider value={ranks}>
      <GameShell
        locale={locale}
        scene="plump"
        edge
        modes={modes}
        mode={mode}
        onMode={(id) => {
          if (online && id !== "online") table.leave();
          chooseMode(id as Mode);
        }}
        stats={
          <>
            <Stat label={t.score}>
              <button type="button" className={s.scoreBtn} onClick={() => setSheetOpen(true)} aria-label={t.sheetTitle}>
                <small>{t.score}</small>
                <b>{score[me]}</b>
              </button>
            </Stat>
            <Stat label={trump !== null ? `${t.trump}: ${t.suits[trump]}` : t.noTrump}>
              <span className={s.trumpStat}>
                <small>{t.trump}</small>
                {trump !== null ? <SuitIcon suit={trump} className={`${k.trumpIcon} ${trump === 1 || trump === 2 ? k.redSuit : k.blackSuit}`} /> : <b>–</b>}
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
                  if (!m || !myTurn || setup) return;
                  unlock();
                  coached.current = true;
                  setTeachFor(m);
                },
                disabled: !m || !myTurn || !!setup,
              }
        }
        below={
          online ? (
            <OnlineBar table={table} locale={locale} />
          ) : (
            <div className={k.controls}>
              <span className={k.meta}>
                {cur ? `${t.round(cur.round + 1, seqLen)} · ${t.cards(nCards)} · ${t.presetName[rulesNow.preset]}` : ""}
              </span>
              <button type="button" className={k.ctl} onClick={() => setSheetOpen(true)}>
                {t.sheetTitle}
              </button>
              <button data-newgame type="button" className={k.ctl} onClick={() => chooseMode(mode)}>
                {t.newGame}
              </button>
            </div>
          )
        }
        overlay={
          online ? (
            end ? null : (
              <OnlineOverlay table={table} locale={locale} game="plump" />
            )
          ) : setup ? (
            <div className={k.layer}>
              <div className={`${k.panel} ${k.setup}`} role="dialog" aria-label={t.setupTitle}>
                <h2>
                  {t.setupTitle}: {t.presetName[rules.preset]}
                </h2>
                <p>{t.setupBody}</p>
                <p className={k.optHead}>{t.rulesTitle}</p>
                <div className={s.presets} role="group" aria-label={t.rulesTitle}>
                  {(["plump", "ohhell", "boeren"] as const).map((x) => (
                    <button
                      key={x}
                      type="button"
                      aria-pressed={rules.preset === x}
                      className={k.optBtn}
                      onClick={() => {
                        const r = { ...rules, preset: x };
                        setRules(r);
                        store(RULES, r);
                        sfx.tap();
                      }}
                    >
                      <b>{t.presetName[x]}</b>
                      <small>{t.presetBody[x]}</small>
                    </button>
                  ))}
                </div>
                <p className={k.optHead}>{t.lengthTitle}</p>
                <div className={k.lengths} role="group" aria-label={t.lengthTitle}>
                  {(["full", "short"] as const).map((x) => (
                    <button
                      key={x}
                      type="button"
                      aria-pressed={rules.length === x}
                      className={k.lenBtn}
                      onClick={() => {
                        const r = { ...rules, length: x };
                        setRules(r);
                        store(RULES, r);
                        sfx.tap();
                      }}
                    >
                      {x === "full" ? t.full(sequence({ ...rules, length: "full" }).length) : t.short(sequence({ ...rules, length: "short" }).length)}
                    </button>
                  ))}
                </div>
                <button type="button" className={k.go} onClick={() => begin(modeRef.current)} autoFocus>
                  {t.start}
                </button>
              </div>
            </div>
          ) : null
        }
      >
        <div
          ref={wrap}
          className={`${k.wrap} ${s.wrap} ${geo.phone ? k.phone : ""}`}
          style={{ "--cw": `${geo.cw}px`, "--ch": `${geo.ch}px`, "--tw": `${geo.tw}px`, "--th": `${geo.th}px` } as CSSProperties}
        >
          {showTable ? (
            <>
              <div className={k.tableGrid}>
                {[2, 1, 3].map((r) => seatBox((me + r) % 4))}
                <div className={k.center}>
                  <SponsorBoardMark locale={locale} size={0.55} opacity={0.2} />
                  {cur?.turned !== null && cur?.turned !== undefined && !tableTrick.length && (
                    <div className={s.turned}>
                      <CardView c={cur.turned} className={s.turnedCard} />
                      <small>{t.trump}</small>
                    </div>
                  )}
                  {tableTrick.map((p, q) => {
                    const won = trickWinner !== null;
                    return (
                      <CardView
                        key={`${p.c}`}
                        c={p.c}
                        className={`${k.tcard} ${k[`from${pos(p.s)}`]} ${won && p.s === trickWinner ? k.winner : ""} ${won && sweep === "sweeping" ? k[`to${pos(trickWinner!)}`] : ""} ${trump !== null && suitOf(p.c) === trump ? k.trumpCard : ""}`}
                        style={{ zIndex: q + 1 }}
                      />
                    );
                  })}
                  {myTurn && phase === "bid" && (
                    <div className={`${k.panel} ${k.bidPanel} ${s.bidPanel}`} role="group" aria-label={t.bidTitle(nCards)}>
                      <p className={k.bidTitle}>
                        <b>{t.bidTitle(nCards)}</b> {t.bidBody}
                      </p>
                      <div className={s.bidGrid}>
                        {bidOptions.map((x) => (
                          <button key={x} type="button" disabled={x === banned} className={`${s.bidNum} ${lesson?.bid === x ? k.hinted : ""}`} onClick={() => placeBid(x)}>
                            {x}
                          </button>
                        ))}
                      </div>
                      {banned !== null && <p className={s.hook}>{t.hook(banned)}</p>}
                    </div>
                  )}
                </div>
              </div>
              <div className={k.meRow}>
                {seatBox(me)}
                {canPlay && <span className={k.yourTurn}>{d.trick.length ? t.yourPlay : t.yourLead}</span>}
              </div>
              <div
                className={k.hand}
                style={{ height: geo.ch + 18 }}
                onPointerDown={onHandDown}
                onPointerMove={onHandMove}
                onPointerUp={onHandUp}
                onPointerCancel={() => (drag.current = null)}
                role="group"
                aria-label={t.yourPlay}
              >
                {myHand.map((card, i) => {
                  const ok = canPlay ? myLegal.includes(card) : true;
                  const up = sel === card && canPlay;
                  const isTrump = trump !== null && suitOf(card) === trump;
                  return (
                    <button
                      key={card}
                      type="button"
                      tabIndex={canPlay && ok ? 0 : -1}
                      className={`${k.hcard} ${isRed(card) ? k.red : k.black} ${ok ? "" : k.dim} ${up ? k.raised : ""} ${lesson?.card === card ? k.hinted : ""} ${shake === card ? k.shake : ""} ${isTrump ? k.trumpCard : ""}`}
                      style={{ transform: `translate3d(${x0 + i * step}px, ${up ? 0 : 14}px, 0)`, zIndex: i + 1 }}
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
            <div className={k.placeholder} />
          )}
          {summary && summaryOpen && !end && (
            <div className={k.layer}>
              <div className={`${k.panel} ${k.summary}`} role="dialog" aria-label={t.roundTitle((cur?.round ?? 0) + 1)}>
                <h2>{summary.bids[me] === summary.took[me] ? t.made : t.plump}</h2>
                <p className={k.sumSub}>
                  {t.roundTitle((cur?.round ?? 0) + 1)} · {t.cards(summary.cards)}
                </p>
                <table className={k.sumTable}>
                  <thead>
                    <tr>
                      <th />
                      <th>{t.bidCol}</th>
                      <th>{t.tookCol}</th>
                      <th>{t.ptsCol}</th>
                      <th>{t.total}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {order.map((q) => (
                      <tr key={q} className={summary.bids[q] === summary.took[q] ? s.okRow : s.missRow}>
                        <th>{nameOf(q)}</th>
                        <td>{summary.bids[q]}</td>
                        <td>{summary.took[q]}</td>
                        <td>{summary.pts[q] > 0 ? `+${summary.pts[q]}` : summary.pts[q] < 0 ? summary.pts[q] : "—"}</td>
                        <td>{score[q]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {online ? (
                  og?.phase === "between" &&
                  (og.ready[me] ? (
                    <p className={k.wait}>{t.waitingFor(og.ready.filter((x) => !x).length)}</p>
                  ) : (
                    <button type="button" className={k.go} onClick={() => send({ next: true })} autoFocus>
                      {t.nextRound}
                    </button>
                  ))
                ) : (
                  m?.phase === "between" && (
                    <button type="button" className={k.go} onClick={nextRoundOffline} autoFocus>
                      {t.nextRound}
                    </button>
                  )
                )}
              </div>
            </div>
          )}
          {sheetOpen && (
            <div className={k.layer} onClick={() => setSheetOpen(false)}>
              <div className={`${k.panel} ${k.summary} ${s.sheetPanel}`} role="dialog" aria-label={t.sheetTitle} onClick={(e) => e.stopPropagation()}>
                <h2>{t.sheetTitle}</h2>
                {sheet(cur?.history ?? [])}
                <button type="button" className={k.go} onClick={() => setSheetOpen(false)} autoFocus>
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
