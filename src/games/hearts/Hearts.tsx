"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as RKeyboardEvent,
} from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, Stat, type EndCard } from "../shared/GameShell";
import { chrome, vsStrings } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import sh from "../shared/shell.module.css";
import { finishVs, readTally, type Tally } from "../shared/vs";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { takeDailyLink, todayKey } from "../shared/dailies";
import { dailyNumber } from "../minesweeper/engine";
import { useTableSize } from "../cards/useTableSize";
import { useSponsorBack } from "../shared/SponsorContext";
import { SponsorBoardMark } from "../shared/SponsorMark";
import {
  Cascade,
  ClassicFelt,
  celebrate,
  useClassicCards,
} from "../cards/Cascade";
import type { BoardPile } from "../cards/CardBoard";
import { cardName } from "../cards/CardBoard";
import { CardFace } from "./CardFace";
import cs from "../cards/cards.module.css";
import { TokenArt, COLORS } from "../ludo/Board";
import { isRed, suitOf, type Card } from "../cards/cards";
import {
  HEARTS,
  PASS_OFFSET,
  QS,
  advisePass,
  advisePlay,
  botPass,
  botPlay,
  dailyDeal,
  dailyRand,
  finishHand,
  handPoints,
  legalPlays,
  moonHand,
  newGame,
  planMoon,
  playCard,
  pointsOf,
  setPass,
  winnerOf,
  type Game,
  type Hand,
  type Level,
  type PassDir,
  type Play,
} from "./engine";
import { heartsStrings } from "./strings";
import s from "./hearts.module.css";

type Mode = Level | "daily" | "online";
type Ui = "pass" | "got" | "play" | "summary" | "over";
type Summary = {
  pts: number[];
  moon: number;
  handNo: number;
  scores: number[];
  over: boolean;
};
type Save = {
  mode: Mode;
  game: Game;
  moon: boolean[];
  youMoon: boolean;
  practice: boolean;
  day?: string;
};

/** What the table server sends (tables/src/plugins/hearts.ts). Positions, not table seats. */
type OnlineEv =
  | { n: number; k: "play"; pos: number; c: Card }
  | { n: number; k: "trick"; pos: number; pts: number }
  | { n: number; k: "hand"; pts: number[]; moon: number };
type OnlineGame = {
  pos: number[];
  me: number;
  hand: Card[];
  counts: number[];
  phase: "pass" | "play" | "done";
  dir: PassDir;
  turn: number;
  trick: Play[];
  count: number;
  broken: boolean;
  taken: number[];
  passed: boolean;
  got: Card[] | null;
  legal: Card[];
  scores: number[];
  handNo: number;
  over: boolean;
  done: { pts: number[]; moon: number } | null;
  ready: boolean[];
  n: number;
  ev: OnlineEv[];
};

const SAVE = "gl-hearts-save";
const FAST = "gl-hearts-fast";
/** Timings in ms: [normal, fast] */
const T = {
  bot: [640, 260],
  firstBot: [900, 400],
  pause: [950, 480],
  collect: [430, 300],
  got: [1700, 1000],
};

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
  const cw = Math.round(
    phone
      ? Math.min(66, Math.max(50, W / 6.2))
      : Math.min(84, Math.max(60, W / 10.4)),
  );
  const ch = Math.round(cw * 1.4);
  const usable = W - 16;
  const twoRows = (usable - cw) / 12 < cw * 0.46;
  const perRow = twoRows ? 7 : 13;
  // on a phone, two rows of 6–7: every card shows at least ~44 × 44 px to tap, and its corner index
  const step = Math.min(
    cw * (twoRows ? 0.82 : 0.72),
    (usable - cw) / (perRow - 1),
  );
  const rowGap = Math.round(ch * (twoRows ? 0.58 : 0.5));
  const handH = (twoRows ? ch + rowGap : ch) + 22;
  const tw = Math.round(cw * (phone ? 0.94 : 0.9));
  const th = Math.round(tw * 1.4);
  const topH = phone ? 54 : 78;
  const midH = Math.round(th * (phone ? 1.85 : 2.0));
  const H = Math.max(
    topH + midH + handH + 4,
    Math.min(avail - (phone ? 400 : 380), topH + midH + handH + 40),
  );
  return { W, H, cw, ch, tw, th, step, twoRows, rowGap, topH, midH, handH };
}
type Geo = ReturnType<typeof geometry>;

/** Centre of each seat's spot (avatar), by display position: 0 you, 1 left, 2 top, 3 right. */
function seatXY(g: Geo, d: number) {
  if (d === 0) return { x: g.W / 2, y: g.H - g.handH / 2 };
  if (d === 2) return { x: g.W / 2, y: g.topH / 2 };
  const y = g.topH + g.midH / 2 - 8;
  return d === 1 ? { x: 34, y } : { x: g.W - 34, y };
}
/** Where a card played by display position `d` lands in the middle. */
function trickXY(g: Geo, d: number) {
  const cx = g.W / 2;
  const cy = g.topH + g.midH / 2;
  const dx = [0, -0.62, 0, 0.62][d] * g.tw;
  const dy = [0.3, -0.02, -0.3, 0.02][d] * g.th;
  return { x: cx + dx - g.tw / 2, y: cy + dy - g.th / 2 };
}

export function Hearts({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const t = heartsStrings[locale];
  const o = onlineStrings[locale];
  // a sponsor's picture on the card backs (set per game in the admin portal)
  const sponsorBack = useSponsorBack();
  const embedded = !!useEmbed();
  const [mode, setModeState] = useState<Mode>("easy");
  const [game, setGameState] = useState<Game | null>(null);
  const [ui, setUiState] = useState<Ui>("pass");
  const [sel, setSel] = useState<Card[]>([]);
  const [shown, setShown] = useState<{ trick: Play[]; collect: number | null }>(
    { trick: [], collect: null },
  );
  const [got, setGot] = useState<Card[]>([]);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [hint, setHint] = useState<{ cards: Card[]; text: string } | null>(
    null,
  );
  const [fast, setFast] = useState(false);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState("");
  const [profile, setProfile] = useState<Profile | null>(null);
  const [tally, setTally] = useState<Tally>({ w: 0, l: 0, d: 0 });
  const [end, setEnd] = useState<EndCard | null>(null);
  const [daily, setDaily] = useState<{
    day: string;
    par: number | null;
    done: { pts: number; par: number } | null;
  } | null>(null);
  const [dailyDone, setDailyDone] = useState(false);
  const [phone, setPhone] = useState(false);
  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const board = useRef<HTMLDivElement>(null);
  const {
    classic,
    toggle: toggleClassic,
    cascade,
    live: classicLive,
  } = useClassicCards("hearts");

  const gameRef = useRef<Game | null>(null);
  const uiRef = useRef<Ui>("pass");
  const modeRef = useRef<Mode>("easy");
  const fastRef = useRef(false);
  const selRef = useRef<Card[]>([]);
  const moonRef = useRef<boolean[]>([false, false, false, false]);
  const youMoon = useRef(false);
  const practice = useRef(false);
  const busy = useRef(false);
  /** Hops just said something about the last play (hearts broken, the Queen): don't talk over it. */
  const noted = useRef(false);
  const randRef = useRef<() => number>(Math.random);
  const dailyRef = useRef<{
    day: string;
    par: number;
    botPasses: Card[][];
  } | null>(null);
  const timers = useRef<number[]>([]);

  const setGame = (g: Game | null) => {
    gameRef.current = g;
    setGameState(g);
  };
  const setUi = (u: Ui) => {
    uiRef.current = u;
    setUiState(u);
  };
  const setMode = (m: Mode) => {
    modeRef.current = m;
    setModeState(m);
  };
  const later = (key: keyof typeof T, fn: () => void, mult = 1) => {
    timers.current.push(
      window.setTimeout(fn, T[key][fastRef.current ? 1 : 0] * mult),
    );
  };
  const clearTimers = () => {
    timers.current.forEach((id) => clearTimeout(id));
    timers.current = [];
  };
  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);
  const name = (p: number) => t.names[p];
  const level = (): Level =>
    modeRef.current === "daily" || modeRef.current === "online"
      ? "medium"
      : modeRef.current;

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 640px)");
    setPhone(mq.matches);
    const on = () => setPhone(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  /* ---------------------------------------------------------------- */
  /* Local game flow                                                    */
  /* ---------------------------------------------------------------- */

  const save = () => {
    const g = gameRef.current;
    const m = modeRef.current;
    if (!g || m === "online") return;
    store<Save>(SAVE, {
      mode: m,
      game: g,
      moon: moonRef.current,
      youMoon: youMoon.current,
      practice: practice.current,
      day: dailyRef.current?.day,
    });
  };

  function begin(m: Mode, quiet = false) {
    if (!quiet) unlock();
    clearTimers();
    setMode(m);
    setEnd(null);
    setSummary(null);
    setShown({ trick: [], collect: null });
    setGot([]);
    setHint(null);
    selRef.current = [];
    setSel([]);
    practice.current = false;
    cascade.current?.clear();
    if (m === "daily") {
      const day = todayKey();
      const already = store<{ pts: number; par: number }>(
        `gl-hearts-daily-${day}`,
      );
      const d = dailyDeal(day);
      dailyRef.current = { day, par: d.par, botPasses: d.botPasses };
      randRef.current = dailyRand(day);
      setDaily({ day, par: d.par, done: already });
      setTally(readTally("hearts-daily"));
      const g: Game = {
        scores: [0, 0, 0, 0],
        handNo: 0,
        hand: d.hand,
        history: [],
        moons: [],
        over: false,
        target: 100,
      };
      setGame(g);
      enterHand(g);
      say("happy", t.dailyIntro(d.par));
      return;
    }
    dailyRef.current = null;
    setDaily(null);
    randRef.current = Math.random;
    setTally(readTally(`hearts-${m}`));
    const g = newGame(Math.random);
    setGame(g);
    enterHand(g);
    if (!quiet) sfx.flag();
  }

  function enterHand(g: Game) {
    const h = g.hand;
    setShown({ trick: [], collect: null });
    setGot([]);
    selRef.current = [];
    setSel([]);
    if (h.phase === "pass") {
      setUi("pass");
      say(
        "idle",
        modeRef.current === "daily" && h.count === 0 && dailyRef.current
          ? t.dailyIntro(dailyRef.current.par)
          : g.handNo
            ? t.newHand(g.handNo + 1, h.dir)
            : t.passPick(h.dir),
      );
    } else {
      say("idle", t.hold);
      startPlay(g);
    }
    save();
  }

  function showPassHint(h: Hand) {
    const a = advisePass(h.hands[0]);
    setHint({ cards: a.cards, text: t.teachPass[a.why] });
    say("think", t.teachPass[a.why]);
  }

  function doPass() {
    const g = gameRef.current;
    if (!g || uiRef.current !== "pass" || selRef.current.length !== 3) return;
    unlock();
    const first = setPass(g.hand, 0, selRef.current);
    if (!first) return;
    let h: Hand = first;
    const dl = dailyRef.current;
    for (const p of [1, 2, 3]) {
      const cards: Card[] = dl
        ? dl.botPasses[p - 1]
        : botPass(h.hands[p], level(), randRef.current);
      h = setPass(h, p, cards) ?? h;
    }
    const ng = { ...g, hand: h };
    setGame(ng);
    setHint(null);
    selRef.current = [];
    setSel([]);
    sfx.snap();
    haptic(10);
    const mine = h.got?.[0] ?? [];
    setGot(mine);
    setUi("got");
    const from = (4 - PASS_OFFSET[h.dir]) % 4;
    say("happy", t.got(name(from)));
    later("got", () => startPlay(ng));
  }

  function startPlay(g: Game) {
    const h = g.hand;
    moonRef.current = [0, 1, 2, 3].map(
      (p) => p !== 0 && planMoon(h, p, level()),
    );
    youMoon.current = moonHand(h.hands[0]);
    setGot([]);
    setUi("play");
    save();
    next(g, true);
  }

  function next(g: Game, first = false) {
    const h = g.hand;
    if (h.phase === "done") {
      handEnd(g);
      return;
    }
    if (h.turn === 0) {
      busy.current = false;
      const lead = !h.trick.length && h.count === 0;
      say("idle", lead ? t.lead2c : t.yourTurn);
      return;
    }
    busy.current = true;
    setHint(null);
    // whose turn it is, unless Hops is still talking about what just happened
    if (!noted.current || first)
      say(h.turn === 1 ? "think" : "idle", t.thinking(name(h.turn)));
    noted.current = false;
    later(first ? "firstBot" : "bot", () => {
      const cur = gameRef.current;
      if (!cur || cur !== g) return;
      const p = h.turn;
      playOne(
        cur,
        p,
        botPlay(h, p, level(), randRef.current, moonRef.current[p]),
      );
    });
  }

  function showPlayHint(h: Hand) {
    const a = advisePlay(h, 0, youMoon.current);
    if (!a) return;
    const text = t.teachPlay[a.why];
    setHint({ cards: [a.card], text });
    say("think", text);
  }

  function playOne(g: Game, p: number, card: Card) {
    const before = g.hand;
    const h = playCard(before, p, card);
    if (!h) return;
    const ng = { ...g, hand: h };
    setGame(ng);
    setHint(null);
    sfx.snap();
    if (p === 0) haptic(8);
    noted.current = false;
    if (!before.broken && h.broken) {
      noted.current = true;
      say("nervous", t.broken);
      const pt = pointAt(trickXY(geoRef.current, p));
      particles.current?.ripple(
        pt.x + geoRef.current.tw / 2,
        pt.y + geoRef.current.th / 2,
        34,
        "#ff5e7e",
      );
    }
    const finished = h.count > before.count;
    if (!finished) {
      setShown({ trick: h.trick, collect: null });
      next(ng);
      return;
    }
    // the trick is complete: let everyone see it, then sweep it to whoever took it
    const plays = h.last!.plays;
    const w = h.last!.winner;
    const pts = plays.reduce((n, x) => n + pointsOf(x.c), 0);
    setShown({ trick: plays, collect: null });
    busy.current = true;
    later("pause", () => {
      setShown({ trick: plays, collect: w });
      const at = seatXY(geoRef.current, w);
      const pt = pointAt({ x: at.x, y: at.y });
      if (plays.some((x) => x.c === QS)) {
        noted.current = true;
        sfx.boom();
        particles.current?.splash(pt.x, pt.y, 16);
        if (w === 0) {
          haptic([30, 40, 30]);
          say("nervous", t.youQueen);
        } else say(w === 1 ? "nervous" : "happy", t.tookQueen(name(w)));
      } else if (pts > 0) {
        sfx.unflag();
        particles.current?.ripple(pt.x, pt.y, 26, "#ff5e7e");
        if (w === 0) {
          noted.current = true;
          say("think", t.youTook(pts));
        }
      } else sfx.pop(3);
      later("collect", () => {
        setShown({ trick: [], collect: null });
        save();
        next(ng);
      });
    });
  }

  function handEnd(g: Game) {
    busy.current = true;
    const { pts, moon } = handPoints(g.hand);
    if (moon >= 0) {
      sfx.win();
      if (moon === 0) particles.current?.fireworks();
      say(
        moon === 0 ? "win" : "nervous",
        moon === 0 ? t.moonYou : t.moonOther(name(moon)),
      );
    }
    if (modeRef.current === "daily") {
      setTimeout(() => finishDaily(pts[0]), moon >= 0 ? 1400 : 400);
      return;
    }
    const ng = finishHand(g, randRef.current);
    setGame(ng);
    store<Save>(
      SAVE,
      ng.over
        ? null
        : {
            mode: modeRef.current,
            game: ng,
            moon: [false, false, false, false],
            youMoon: false,
            practice: practice.current,
          },
    );
    setSummary({
      pts,
      moon,
      handNo: g.handNo + 1,
      scores: ng.scores,
      over: ng.over,
    });
    setUi("summary");
    if (moon < 0) {
      const best = pts.indexOf(Math.min(...pts));
      say(best === 0 ? "happy" : "idle", t.handOver(g.handNo + 1));
    }
  }

  function afterSummary() {
    const g = gameRef.current;
    setSummary(null);
    if (!g) return;
    unlock();
    if (g.over) finish(g);
    else enterHand(g);
  }

  function finish(g: Game) {
    setUi("over");
    store(SAVE, null);
    const m = modeRef.current as Level;
    const w = winnerOf(g);
    const youWon = w === 0;
    const r = finishVs(
      "hearts",
      m,
      youWon ? "won" : "lost",
      profile,
      practice.current,
    );
    setProfile(r.profile);
    setTally(r.tally);
    const sorted = g.scores.slice().sort((a, b) => a - b);
    const place = sorted.indexOf(g.scores[0]) + 1;
    const margin = sorted[1] - sorted[0];
    const stars = youWon ? (margin >= 25 ? 3 : margin >= 10 ? 2 : 1) : 0;
    const card: EndCard = {
      result: youWon ? "won" : "lost",
      title: youWon ? v.youWin : t.wins(name(w)),
      body: youWon ? v.winBody : v.loseBody,
      stars,
      cells: [
        { label: t.score, value: String(g.scores[0]) },
        { label: "#", value: `${place}/4` },
        { label: t.hands, value: String(g.history.length) },
      ],
      xp: r.xp,
      hats: r.hats,
      leveled: r.leveled,
      primary: { label: c.playAgain, onClick: () => begin(m) },
    };
    if (youWon) {
      say("lost", pick(v.hop.lost));
      celebrate({
        classic: classicLive.current,
        cascade: cascade.current,
        table: winTable,
        cheer: () => {
          sfx.win();
          haptic([20, 40, 20, 40, 60]);
        },
        lake: () => particles.current?.fireworks(),
        show: () => setEnd(card),
      });
    } else {
      sfx.boom();
      say(
        w === 1 ? "win" : "think",
        w === 1 ? pick(v.hop.win) : t.wins(name(w)),
      );
      setTimeout(() => setEnd(card), 1300);
    }
  }

  function finishDaily(pts: number) {
    setUi("over");
    store(SAVE, null);
    const dl = dailyRef.current!;
    const won = pts <= dl.par;
    const p0 = profile ?? loadProfile();
    const r = recordGame(p0, {
      won,
      score: Math.max(0, 100 + (dl.par - pts) * 10),
      difficulty: "hearts-daily",
      daily: dl.day,
      practice: practice.current,
    });
    setProfile({ ...p0 });
    store(`gl-hearts-daily-${dl.day}`, { pts, par: dl.par });
    setDailyDone(true);
    setDaily({ day: dl.day, par: dl.par, done: { pts, par: dl.par } });
    const diff = pts - dl.par;
    const card: EndCard = {
      result: won ? "won" : "lost",
      title: c.dailyTitle(dailyNumber()),
      body: won ? t.dailyWin(pts, dl.par) : t.dailyLose(pts, dl.par),
      stars: won ? (diff <= -6 ? 3 : diff < 0 ? 2 : 1) : 0,
      cells: [
        { label: t.points, value: String(pts) },
        { label: t.par, value: String(dl.par) },
        { label: "±", value: diff > 0 ? `+${diff}` : String(diff) },
      ],
      xp: r.xpGained,
      hats: r.newHats,
      leveled: r.leveledUp,
      share: `${won ? "🏆" : "🃏"} ${t.points} ${pts} · ${t.par} ${dl.par}`,
      primary: { label: t.dailyAgain, onClick: () => begin("medium") },
    };
    if (won) {
      say("lost", t.dailyWin(pts, dl.par));
      celebrate({
        classic: classicLive.current,
        cascade: cascade.current,
        table: winTable,
        cheer: () => sfx.win(),
        lake: () => particles.current?.fireworks(),
        show: () => setEnd(card),
      });
    } else {
      say("think", t.dailyLose(pts, dl.par));
      setTimeout(() => setEnd(card), 1000);
    }
  }

  /** The classic win: every card, one pile per suit in the middle, bounces off the table. */
  const winTable = () => {
    const g = geoRef.current;
    const piles: BoardPile[] = [0, 1, 2, 3].map((d) => {
      const at = trickXY(g, d);
      // Kings fly first, like the old desktop games
      return {
        key: `found${d}`,
        x: at.x,
        y: at.y,
        cards: Array.from({ length: 13 }, (_, r) => ({
          id: d * 13 + r,
          up: true,
        })),
        slot: "none" as const,
      };
    });
    return { board: board.current, piles, cw: g.tw, ch: g.th };
  };

  /* ---------------------------------------------------------------- */
  /* Taps                                                               */
  /* ---------------------------------------------------------------- */

  const onlineAct = useRef<{ tap: (c: Card) => void; pass: () => void }>({
    tap: () => {},
    pass: () => {},
  });

  const tapCard = (card: Card) => {
    unlock();
    if (modeRef.current === "online") return onlineAct.current.tap(card);
    const g = gameRef.current;
    if (!g) return;
    if (uiRef.current === "pass") {
      const cur = selRef.current;
      const nextSel = cur.includes(card)
        ? cur.filter((x) => x !== card)
        : cur.length < 3
          ? [...cur, card]
          : [...cur.slice(1), card];
      selRef.current = nextSel;
      setSel(nextSel);
      sfx.tap();
      return;
    }
    if (uiRef.current !== "play" || busy.current || g.hand.turn !== 0) return;
    const legal = legalPlays(g.hand, 0);
    if (!legal.includes(card)) {
      sfx.unflag();
      say("think", whyNot(g.hand, card));
      return;
    }
    setHint(null);
    busy.current = true;
    playOne(g, 0, card);
  };

  const whyNot = (
    h: Hand | { trick: Play[]; count: number; broken: boolean },
    card: Card,
  ) => {
    if (h.trick.length) {
      if (h.count === 0 && suitOf(card) !== suitOf(h.trick[0].c)) {
        return pointsOf(card) > 0 ? t.firstClean : t.follow;
      }
      return t.follow;
    }
    if (h.count === 0) return t.lead2c;
    if (suitOf(card) === HEARTS && !h.broken) return t.notBroken;
    return t.yourTurn;
  };

  /** "Teach me": Hops picks the cards to pass, or the card to play, and says why. A taught game is practice. */
  const teachNow = () => {
    const g = gameRef.current;
    if (!g || modeRef.current === "online") return;
    unlock();
    if (uiRef.current === "pass") {
      practice.current = true;
      showPassHint(g.hand);
    } else if (uiRef.current === "play" && g.hand.turn === 0 && !busy.current) {
      practice.current = true;
      showPlayHint(g.hand);
    }
  };
  const toggleFast = () => {
    const f = !fastRef.current;
    fastRef.current = f;
    setFast(f);
    store(FAST, f);
  };

  /* ---------------------------------------------------------------- */
  /* Online                                                             */
  /* ---------------------------------------------------------------- */

  const [emote, setEmote] = useState<{
    text: string;
    mine: boolean;
    key: number;
  } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const table = useTable({
    game: "hearts",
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
    game: "hearts",
    active: online,
    profile,
    setProfile: (p) => {
      setProfile(p);
      setTally(readTally("hearts-online"));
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
  /** Display trick while the table's plays are shown one by one. */
  const [oShown, setOShown] = useState<{
    trick: { d: number; c: Card }[];
    collect: number | null;
  }>({ trick: [], collect: null });
  const [oBusy, setOBusy] = useState(false);
  const [oSel, setOSel] = useState<Card[]>([]);
  const [oGot, setOGot] = useState<Card[]>([]);
  const seenN = useRef<{ round: number; n: number } | null>(null);
  const otimers = useRef<number[]>([]);
  const clearO = () => {
    otimers.current.forEach((id) => clearTimeout(id));
    otimers.current = [];
  };
  useEffect(() => clearO, []);

  /** Who sits at each position online: people by name, Hops in empty seats, his pond friends elsewhere. */
  const oNameOf = (pos: number) => {
    if (!og) return "";
    const seat = og.pos.indexOf(pos);
    if (seat === me && seat >= 0 && og.pos[seat] === og.me) return o.you;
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

  // new events from the table: show each play in turn, sweep tricks, announce the hand
  useEffect(() => {
    if (!online || !og || !view) {
      seenN.current = null;
      clearO();
      setOShown({ trick: [], collect: null });
      setOBusy(false);
      return;
    }
    const prev = seenN.current;
    seenN.current = { round: view.round, n: og.n };
    if (!prev || prev.round !== view.round) {
      clearO();
      setOBusy(false);
      setOShown({
        trick: og.trick.map((x) => ({ d: dOf(x.p), c: x.c })),
        collect: null,
      });
      if (view.status === "playing") sfx.flag();
      return;
    }
    const fresh = og.ev.filter((e) => e.n > prev.n);
    if (!fresh.length) return;
    clearO();
    setOBusy(true);
    let at = 0;
    const step = 520;
    const cur: { d: number; c: Card }[] = [];
    // the plays already on the table before these events
    const before = oShownRef.current.trick;
    cur.push(...before);
    for (const e of fresh) {
      if (e.k === "play") {
        otimers.current.push(
          window.setTimeout(() => {
            if (cur.length >= 4) cur.length = 0;
            cur.push({ d: dOf(e.pos), c: e.c });
            setOShown({ trick: cur.slice(), collect: null });
            sfx.snap();
          }, at),
        );
        at += step;
      } else if (e.k === "trick") {
        at += 500;
        otimers.current.push(
          window.setTimeout(() => {
            const d = dOf(e.pos);
            setOShown({ trick: cur.slice(), collect: d });
            const qs = cur.some((x) => x.c === QS);
            if (qs) {
              sfx.boom();
              say(
                d === 0 ? "nervous" : "happy",
                d === 0 ? t.youQueen : t.tookQueen(oNameOf(e.pos)),
              );
            } else if (e.pts > 0) sfx.unflag();
            cur.length = 0;
          }, at),
        );
        at += 420;
        otimers.current.push(
          window.setTimeout(() => setOShown({ trick: [], collect: null }), at),
        );
      } else if (e.k === "hand") {
        otimers.current.push(
          window.setTimeout(() => {
            if (e.moon >= 0) {
              sfx.win();
              say(
                dOf(e.moon) === 0 ? "win" : "nervous",
                dOf(e.moon) === 0 ? t.moonYou : t.moonOther(oNameOf(e.moon)),
              );
            }
          }, at),
        );
      }
    }
    otimers.current.push(window.setTimeout(() => setOBusy(false), at + 10));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, og?.n, view?.round, !!og]);
  const oShownRef = useRef(oShown);
  oShownRef.current = oShown;

  // a new hand online: clear the pick; after the pass, show what came in
  const oPhaseKey = og
    ? `${view?.round}:${og.handNo}:${og.phase}:${og.passed}`
    : "";
  const prevPhase = useRef("");
  useEffect(() => {
    if (!og) return;
    const was = prevPhase.current;
    prevPhase.current = oPhaseKey;
    if (og.phase === "pass") {
      setOSel([]);
      if (!og.passed && !og.done) say("idle", t.passPick(og.dir));
      else if (og.passed) say("think", t.waitPass);
    } else if (og.phase === "play" && was.endsWith(":pass:true") && og.got) {
      setOGot(og.got);
      const id = window.setTimeout(() => setOGot([]), 1800);
      otimers.current.push(id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [oPhaseKey]);

  const oMyTurn =
    !!og &&
    round.live &&
    og.phase === "play" &&
    !og.done &&
    og.turn === og.me &&
    !oBusy;
  useEffect(() => {
    if (
      !og ||
      !online ||
      view?.status !== "playing" ||
      og.done ||
      og.phase !== "play"
    )
      return;
    if (oBusy) return;
    if (og.turn === og.me)
      say("idle", !og.trick.length && og.count === 0 ? t.lead2c : t.yourTurn);
    else say("think", t.thinking(oNameOf(og.turn)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [og?.n, oBusy, og?.phase]);

  onlineAct.current = {
    tap: (card) => {
      if (!og || !round.live) return;
      if (og.phase === "pass" && !og.passed && !og.done) {
        setOSel((cur) =>
          cur.includes(card)
            ? cur.filter((x) => x !== card)
            : cur.length < 3
              ? [...cur, card]
              : [...cur.slice(1), card],
        );
        sfx.tap();
        return;
      }
      if (!oMyTurn) return;
      if (!og.legal.includes(card)) {
        sfx.unflag();
        say("think", whyNot(og, card));
        return;
      }
      table.send({ t: "move", m: { card } });
    },
    pass: () => {
      if (!og || og.phase !== "pass" || og.passed || oSel.length !== 3) return;
      table.send({ t: "move", m: { pass: oSel } });
      setOSel([]);
      sfx.snap();
    },
  };

  /* ---------------------------------------------------------------- */
  /* Start-up                                                           */
  /* ---------------------------------------------------------------- */

  useEffect(() => {
    setProfile(loadProfile());
    const f = store<boolean>(FAST);
    fastRef.current = !!f;
    setFast(!!f);
    setDailyDone(!!store(`gl-hearts-daily-${todayKey()}`));
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      setTally(readTally("hearts-online"));
      say("idle", o.pickTitle);
      void table.join(code.toUpperCase());
      return clearTimers;
    }
    if (takeDailyLink()) {
      begin("daily");
      return clearTimers;
    }
    const sv = store<Save>(SAVE);
    if (
      sv?.game?.hand &&
      sv.mode !== "online" &&
      (sv.mode !== "daily" || sv.day === todayKey())
    ) {
      setMode(sv.mode);
      setTally(readTally(`hearts-${sv.mode}`));
      moonRef.current = sv.moon ?? [false, false, false, false];
      youMoon.current = !!sv.youMoon;
      practice.current = !!sv.practice;
      if (sv.mode === "daily") {
        const d = dailyDeal(sv.day!);
        dailyRef.current = { day: sv.day!, par: d.par, botPasses: d.botPasses };
        randRef.current = dailyRand(sv.day!);
        setDaily({ day: sv.day!, par: d.par, done: null });
      }
      setGame(sv.game);
      const h = sv.game.hand;
      if (h.phase === "pass") enterHand(sv.game);
      else {
        setUi("play");
        say("happy", t.resume);
        timers.current.push(window.setTimeout(() => next(sv.game), 900));
      }
    } else begin("easy", true);
    return clearTimers;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---------------------------------------------------------------- */
  /* Layout                                                             */
  /* ---------------------------------------------------------------- */

  // measure the stage, not the table's own box: the stage centres its content, so the table would size itself
  const size = useTableSize(stage, true);
  const padX = useMemo(() => {
    const el = stage.current;
    if (!el) return 12;
    const cs2 = getComputedStyle(el);
    return (
      (parseFloat(cs2.paddingLeft) || 0) + (parseFloat(cs2.paddingRight) || 0)
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size.w, phone]);
  const geo = useMemo(
    () => geometry(Math.max(280, (size.w || 372) - padX), size.avail, phone),
    [size.w, size.avail, phone, padX],
  );
  const geoRef = useRef(geo);
  geoRef.current = geo;
  const pointAt = (p: { x: number; y: number }) => {
    const b = board.current?.getBoundingClientRect();
    const st = stage.current?.getBoundingClientRect();
    if (!b || !st) return { x: 0, y: 0 };
    return { x: b.left - st.left + p.x, y: b.top - st.top + p.y };
  };

  // the model the table is drawn from: the local game, or the table server's
  type Model = {
    hand: Card[];
    counts: number[];
    names: string[];
    chars: number[];
    scores: number[];
    taken: number[];
    trick: { d: number; c: Card }[];
    collect: number | null;
    turn: number | null;
    legal: Set<Card> | null;
    picking: boolean;
    sel: Card[];
    got: Card[];
  };
  let model: Model;
  if (online && og) {
    const byD = (arr: number[]) => [0, 1, 2, 3].map((d) => arr[(d + me) % 4]);
    const counts = byD(og.counts);
    model = {
      hand: og.done ? [] : og.hand,
      counts: og.done ? [0, 0, 0, 0] : counts,
      names: [0, 1, 2, 3].map((d) => oNameOf((d + me) % 4)),
      chars: [0, 1, 2, 3].map((d) => oCharOf((d + me) % 4)),
      scores: byD(og.scores),
      taken: byD(og.taken),
      trick: oShown.trick,
      collect: oShown.collect,
      turn:
        view?.status === "playing" && og.phase === "play" && !og.done && !oBusy
          ? dOf(og.turn)
          : null,
      legal: oMyTurn ? new Set(og.legal) : null,
      picking: og.phase === "pass" && !og.passed && !og.done && round.live,
      sel: oSel,
      got: oGot,
    };
  } else {
    const h = game?.hand;
    const legal =
      h && ui === "play" && h.turn === 0 && !busy.current
        ? new Set(legalPlays(h, 0))
        : null;
    model = {
      hand: h ? h.hands[0] : [],
      counts: h ? h.hands.map((x) => x.length) : [13, 13, 13, 13],
      names: t.names.slice(),
      chars: [0, 1, 2, 3],
      scores: game?.scores ?? [0, 0, 0, 0],
      taken: h
        ? h.taken.map((x) => x.reduce((n, cc) => n + pointsOf(cc), 0))
        : [0, 0, 0, 0],
      trick: shown.trick.map((x) => ({ d: x.p, c: x.c })),
      collect: shown.collect,
      turn: h && ui === "play" && h.phase === "play" ? h.turn : null,
      legal,
      picking: ui === "pass",
      sel,
      got,
    };
  }

  // where every card of my hand sits
  const handPos = useMemo(() => {
    const n = model.hand.length;
    const rows =
      geo.twoRows && n > 7
        ? [
            model.hand.slice(0, Math.ceil(n / 2)),
            model.hand.slice(Math.ceil(n / 2)),
          ]
        : [model.hand];
    const out = new Map<Card, { x: number; y: number; r: number; z: number }>();
    const top0 = geo.H - geo.handH + 14;
    rows.forEach((row, ri) => {
      const k = row.length;
      const step = Math.min(
        geo.step,
        k > 1 ? (geo.W - 16 - geo.cw) / (k - 1) : 0,
      );
      const width = geo.cw + step * (k - 1);
      const x0 = (geo.W - width) / 2;
      row.forEach((card, i) => {
        const mid = (k - 1) / 2;
        const off = i - mid;
        out.set(card, {
          x: x0 + i * step,
          y: top0 + ri * geo.rowGap + off * off * (geo.twoRows ? 0.35 : 0.5),
          r: off * (geo.twoRows ? 1.3 : 1.6),
          z: 10 + ri * 20 + i,
        });
      });
    });
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [model.hand.join(), geo]);
  // where my cards last sat, so a played card flies from there into the middle
  const lastHand = useRef(new Map<Card, { x: number; y: number }>());
  handPos.forEach((p, k) =>
    lastHand.current.set(k, { x: p.x + geo.cw / 2, y: p.y + geo.ch / 2 }),
  );

  const hintCards = new Set(hint?.cards ?? []);
  const myTurn = model.legal !== null;
  const selCount = model.sel.length;

  // keyboard: arrows move between your cards, Enter / Space plays or picks the focused one
  const onHandKey = (e: RKeyboardEvent<HTMLButtonElement>, i: number) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const list =
      board.current?.querySelectorAll<HTMLButtonElement>("button[data-hand]");
    if (!list?.length) return;
    const j = Math.max(
      0,
      Math.min(list.length - 1, i + (e.key === "ArrowRight" ? 1 : -1)),
    );
    list[j].focus();
  };

  const modes: {
    id: string;
    label: string;
    daily?: boolean;
    done?: boolean;
  }[] = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "daily", label: c.daily, daily: true, done: dailyDone },
    ...onlineMode(table, embedded, "online", o.online),
  ];

  const turnLabel =
    model.turn === null
      ? "—"
      : model.turn === 0
        ? v.yourTurn
        : online
          ? o.theirTurn(model.names[model.turn])
          : t.thinking(model.names[model.turn]);
  const dir = online ? og?.dir : game?.hand.dir;
  const passing = model.picking;
  const showPassBtn = passing;
  const lesson = online ? null : (hint?.text ?? null);
  const dailyPar = daily?.par;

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
          setSummary(null);
          setEnd(null);
          setHint(null);
          setTally(readTally("hearts-online"));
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
            <span
              className={sh.turnDot}
              style={{
                background:
                  model.turn === null
                    ? "var(--surface-raised)"
                    : COLORS[model.chars[model.turn]],
              }}
            />
            {turnLabel}
          </span>
          {mode === "daily" ? (
            <Stat label={t.par}>
              <span className={sh.score3}>
                {t.par} <b>{dailyPar ?? "…"}</b>
              </span>
            </Stat>
          ) : (
            <Stat label={`${v.wins} / ${v.losses}`}>
              <span className={sh.score3}>
                <b>{tally.w}</b>–<b>{tally.l}</b>
              </span>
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
      teach={
        online
          ? null
          : {
              onClick: teachNow,
              disabled: !game || !(ui === "pass" || (ui === "play" && game.hand.turn === 0)),
            }
      }
      classic={{ on: classic, onToggle: toggleClassic, bg: "#0b7a3b" }}
      below={
        online ? (
          <OnlineBar table={table} locale={locale} colors={COLORS} />
        ) : undefined
      }
      overlay={
        online ? (
          end ? null : (
            <OnlineOverlay table={table} locale={locale} game="hearts" />
          )
        ) : null
      }
    >
      {classic && <ClassicFelt />}
      <div ref={wrap} className={s.wrap}>
        <div
          ref={board}
          className={`${s.table} ${classic ? `${cs.classic} ${s.classic}` : ""}`}
          style={
            {
              width: geo.W,
              height: geo.H,
              "--cw": `${geo.cw}px`,
              "--ch": `${geo.ch}px`,
            } as CSSProperties
          }
          role="group"
          aria-label={t.help}
        >
          {/* a sponsor's logo, faint in the middle of the table where the tricks land */}
          <SponsorBoardMark locale={locale} size={0.3} opacity={0.2} />
          {/* the three other players */}
          {[1, 2, 3].map((d) => {
            const at = seatXY(geo, d);
            return (
              <div
                key={`seat${d}`}
                className={`${s.seat} ${s[`seat${d}`]} ${model.turn === d ? s.seatTurn : ""}`}
                style={
                  {
                    left: at.x,
                    top: at.y,
                    "--pc": COLORS[model.chars[d]],
                  } as CSSProperties
                }
              >
                <span className={s.avatar} aria-hidden="true">
                  <TokenArt char={model.chars[d]} />
                </span>
                <span className={s.who}>
                  <b>{model.names[d]}</b>
                  <span className={s.pts}>
                    {model.scores[d]}
                    {model.taken[d] > 0 && <em> +{model.taken[d]}</em>}
                  </span>
                </span>
                <span className={s.backs} aria-label={`${model.counts[d]}`}>
                  {Array.from(
                    { length: Math.min(13, model.counts[d]) },
                    (_, k) => (
                      <i
                        key={k}
                        className={`${cs.card} ${cs.back} ${s.mini}`}
                        style={{ "--k": k } as CSSProperties}
                      >
                        {sponsorBack ? (
                          <span className={cs.sponsorBack} style={{ backgroundImage: `url(${sponsorBack})` }} />
                        ) : (
                          <span className={cs.backArt} />
                        )}
                      </i>
                    ),
                  )}
                </span>
              </div>
            );
          })}

          {/* you */}
          <div
            className={`${s.mePlate} ${model.turn === 0 ? s.seatTurn : ""}`}
            style={{ top: geo.H - geo.handH - 16 } as CSSProperties}
          >
            <b>{model.names[0]}</b>
            <span className={s.pts}>
              {model.scores[0]}
              {model.taken[0] > 0 && <em> +{model.taken[0]}</em>}
            </span>
            {dir && dir !== "hold" && passing && (
              <span className={s.dirTag}>{t.dir[dir]}</span>
            )}
          </div>

          {/* the trick in the middle */}
          {model.trick.map((x, i) => {
            const at = trickXY(geo, x.d);
            const from =
              (x.d === 0 && lastHand.current.get(x.c)) || seatXY(geo, x.d);
            const to =
              model.collect !== null ? seatXY(geo, model.collect) : null;
            const style = {
              width: geo.tw,
              height: geo.th,
              "--cw": `${geo.tw}px`,
              "--ch": `${geo.th}px`,
              transform: to
                ? `translate3d(${to.x - geo.tw / 2}px, ${to.y - geo.th / 2}px, 0) scale(.35)`
                : `translate3d(${at.x}px, ${at.y}px, 0) rotate(${[-3, 4, 2, -4][x.d]}deg)`,
              "--fx": `${from.x - geo.tw / 2}px`,
              "--fy": `${from.y - geo.th / 2}px`,
              zIndex: 60 + i,
              opacity: to ? 0 : 1,
            } as CSSProperties;
            return (
              <div
                key={`t${x.c}`}
                className={`${cs.card} ${isRed(x.c) ? cs.red : cs.black} ${s.trickCard} ${s.fromSeat}`}
                style={style}
                aria-label={cardName(x.c)}
              >
                <CardFace c={x.c} classic={classic} compact={geo.cw < 46} />
              </div>
            );
          })}

          {/* your hand */}
          {model.hand.map((card, i) => {
            const p = handPos.get(card);
            if (!p) return null;
            const legal = model.legal ? model.legal.has(card) : true;
            const picked = model.sel.includes(card);
            const fresh = model.got.includes(card);
            const hinted = hintCards.has(card);
            // in two rows the front row lifts less, so the row behind stays easy to tap
            const front = geo.twoRows && p.z >= 30;
            const lift =
              picked || fresh
                ? -Math.round(geo.ch * (front ? 0.12 : picked ? 0.22 : 0.16))
                : myTurn && legal
                  ? -4
                  : 0;
            return (
              <button
                key={`h${card}`}
                type="button"
                data-hand="1"
                className={`${cs.card} ${isRed(card) ? cs.red : cs.black} ${s.handCard} ${myTurn && !legal ? s.dim : ""} ${picked ? s.picked : ""} ${fresh ? s.fresh : ""} ${hinted ? s.hinted : ""} ${myTurn && legal ? s.playable : ""}`}
                style={
                  {
                    transform: `translate3d(${p.x}px, ${p.y + lift}px, 0) rotate(${p.r}deg)`,
                    zIndex: p.z,
                  } as CSSProperties
                }
                onClick={() => tapCard(card)}
                onKeyDown={(e) => onHandKey(e, i)}
                aria-label={cardName(card)}
                aria-pressed={passing ? picked : undefined}
                aria-disabled={myTurn && !legal ? true : undefined}
              >
                <CardFace c={card} classic={classic} compact={geo.cw < 46} />
              </button>
            );
          })}
        </div>

        <div className={s.dock}>
          <span />
          {showPassBtn ? (
            <button
              type="button"
              className={s.passBtn}
              disabled={selCount !== 3}
              onClick={() => (online ? onlineAct.current.pass() : doPass())}
            >
              {t.passBtn} {dir && dir !== "hold" ? arrow(dir) : ""}{" "}
              <small>{selCount}/3</small>
            </button>
          ) : (
            <span className={s.dockNote}>
              {online && og?.phase === "pass" && og.passed ? t.waitPass : ""}
            </span>
          )}
          {online ? (
            <span />
          ) : (
            <button
              type="button"
              className={`${s.side} ${fast ? s.sideOn : ""}`}
              aria-pressed={fast}
              onClick={toggleFast}
            >
              <span aria-hidden="true">⏩</span>
              {t.fast}
            </button>
          )}
        </div>
      </div>

      {/* end of a hand: the points, and the running totals */}
      {(summary || (online && og?.done && !oBusy && !end)) && (
        <div className={s.sumLayer}>
          <div
            className={`${s.sum} ${classic ? s.sumClassic : ""}`}
            role="dialog"
            aria-label={t.handOver(summary?.handNo ?? og?.handNo ?? 1)}
          >
            <h2>{t.handOver(summary ? summary.handNo : (og?.handNo ?? 0))}</h2>
            <table>
              <thead>
                <tr>
                  <th />
                  <th>{t.thisHand}</th>
                  <th>{t.total}</th>
                </tr>
              </thead>
              <tbody>
                {[0, 1, 2, 3].map((d) => {
                  const pts = summary
                    ? summary.pts[d]
                    : og
                      ? og.done!.pts[(d + me) % 4]
                      : 0;
                  const tot = summary
                    ? summary.scores[d]
                    : og
                      ? og.scores[(d + me) % 4]
                      : 0;
                  const moon = summary
                    ? summary.moon === d
                    : og
                      ? og.done!.moon === (d + me) % 4
                      : false;
                  return (
                    <tr key={d} className={d === 0 ? s.meRow : ""}>
                      <td>
                        <span className={s.sumAvatar} aria-hidden="true">
                          <TokenArt char={model.chars[d]} />
                        </span>
                        {model.names[d]}
                      </td>
                      <td>
                        {pts > 0 ? `+${pts}` : "0"}
                        {moon && " 🌙"}
                      </td>
                      <td>
                        <b>{tot}</b>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {online && og ? (
              og.ready[view?.you ?? 0] ? (
                <p className={s.sumWait}>{t.ready}</p>
              ) : (
                <button
                  type="button"
                  className={s.go}
                  onClick={() => table.send({ t: "move", m: { next: true } })}
                  autoFocus
                >
                  {t.nextHand}
                </button>
              )
            ) : (
              <button
                type="button"
                className={s.go}
                onClick={afterSummary}
                autoFocus
              >
                {summary?.over ? t.results : t.nextHand}
              </button>
            )}
          </div>
        </div>
      )}
      {online && (
        <EmoteBubble
          key={emote?.key}
          text={emote?.text ?? null}
          mine={!!emote?.mine}
        />
      )}
      <Particles ref={particles} />
      <Cascade ref={cascade} />
    </GameShell>
  );
}

const arrow = (d: PassDir) =>
  d === "left" ? "←" : d === "right" ? "→" : d === "across" ? "↑" : "";
