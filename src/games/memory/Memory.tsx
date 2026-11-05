"use client";

import { memo, useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { useTableSize } from "../cards/useTableSize";
import { dailyNumber, todayKey } from "../minesweeper/engine";
import { ClockIcon, GameShell, Stat, type EndCard } from "../shared/GameShell";
import { chrome, vsStrings } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, noise, sfx, tone, unlock } from "../shared/sfx";
import sh from "../shared/shell.module.css";
import { takeDailyLink } from "../shared/dailies";
import { useEmbed } from "../shared/EmbedContext";
import { useSponsorLogo } from "../shared/SponsorContext";
import { SPONSOR_LOGO_ALT } from "../shared/SponsorMark";
import { EmoteBubble, OnlineBar, OnlineOverlay, SEAT_COLORS } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { finishVs, readTally, type Tally } from "../shared/vs";
import {
  DAILY_SIZE,
  SIZES,
  SIZE_IDS,
  THEMES,
  THEME_IDS,
  botPick,
  canFlip,
  dailyLayout,
  deal,
  fitBoard,
  flip,
  isOver,
  isSize,
  isTheme,
  leaders,
  newGame,
  newMind,
  observe,
  pairsLeft,
  scoreFor,
  starsFor,
  teach,
  type Flip,
  type Game,
  type Hint,
  type Level,
  type Mind,
  type SizeId,
  type Theme,
} from "./engine";
import { ART } from "./art";
import { memStrings } from "./strings";
import s from "./memory.module.css";

type Mode = "solo" | Level | "2p" | "daily" | "online";
type Setup = { size: SizeId; theme: Theme; players: number };
type Save = {
  mode: Exclude<Mode, "online">;
  setup: Setup;
  g: Game;
  secs: number;
  mind: Mind;
  day?: string;
  coached: boolean;
};
/** What the table server sends (tables/src/plugins/memory.ts). */
type OnlineGame = {
  a: number;
  b: number;
  pics: number[];
  owner: number[];
  open: number[];
  cur: number;
  scores: number[];
  turns: number[];
  flips: number;
  n: number;
  last: { n: number; seat: number; kind: "first" | "match" | "miss"; at: number; pic: number; other: number; otherPic: number } | null;
};
type Best = Partial<Record<SizeId, { turns: number; secs: number }>>;

const SAVE = "gl-memory-save";
const SETUP = "gl-memory-setup";
const BEST = "gl-memory-best";
const FIRST = "gl-memory-first";
const dailyKey = (day: string) => `gl-memory-daily-${day}`;

/** Timings in ms. */
const T = { miss: 1050, hopStart: 650, hopSecond: 760, hopAgain: 620 };
const isLevel = (m: Mode): m is Level => m === "easy" || m === "medium" || m === "hard";
const DEFAULT_SETUP: Setup = { size: "4x4", theme: "critters", players: 2 };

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
const fmtTime = (secs: number) => `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`;

/* ---------------- sounds ---------------- */
const flipSound = () => {
  noise(0.06, { from: 3200, to: 1200, vol: 0.1 });
  tone(620, 0.05, { type: "triangle", vol: 0.05, slide: 1.3 });
};
const matchSound = (streak: number) => {
  const base = 523 * Math.pow(1.06, Math.min(6, streak));
  [1, 1.26, 1.5].forEach((m, k) => tone(base * m, 0.16, { type: "triangle", vol: 0.12, delay: k * 0.07 }));
};
const missSound = () => tone(330, 0.16, { type: "sine", vol: 0.1, slide: 0.7 });

/* ---------------- one card ---------------- */
type CardProps = {
  i: number;
  up: boolean;
  pic: number;
  /** Owner's colour once taken (vs / friends / online), or the lime glow in solo. */
  ring: string | null;
  got: boolean;
  wrong: boolean;
  hinted: boolean;
  twin: boolean;
  live: boolean;
  label: string;
  theme: Theme;
  col: number;
  row: number;
  logo: string | null;
  logoAlt: string;
  onTap: (i: number) => void;
  setRef: (i: number, el: HTMLButtonElement | null) => void;
};
const Card = memo(function Card(p: CardProps) {
  return (
    <button
      type="button"
      ref={(el) => p.setRef(p.i, el)}
      data-card={p.i}
      data-up={p.up ? "1" : undefined}
      data-pic={p.up ? p.pic : undefined}
      data-taken={p.ring ? "1" : undefined}
      className={`${s.card} ${p.up ? s.up : ""} ${p.ring ? s.taken : ""} ${p.got ? s.got : ""} ${p.wrong ? s.wrong : ""} ${p.hinted ? s.hinted : ""} ${p.twin ? s.twin : ""} ${p.live ? s.live : ""}`}
      style={{ gridColumn: p.col + 1, gridRow: p.row + 1, "--ring": p.ring ?? "transparent" } as CSSProperties}
      onClick={() => p.onTap(p.i)}
      aria-label={p.label}
      aria-disabled={!p.live || undefined}
    >
      <span className={s.inner}>
        <span className={`${s.face} ${s.back} ${s[`back_${p.theme}`]}`} aria-hidden="true">
          {p.logo ? (
            // the sponsor's logo in the middle of every card back (gamelake.com only)
            // eslint-disable-next-line @next/next/no-img-element -- sponsor picture served by the API
            <img className={s.backLogo} src={p.logo} alt={p.logoAlt} />
          ) : (
            <svg className={s.emblem} viewBox="0 0 40 40" aria-hidden="true">
              <path d="M20 20.5 L36.4 17.6 C37 28.5 29.6 36 20 36 C10.6 36 4 29 4 20.5 C4 11.2 11.2 5 20 5 C26.8 5 32 8.4 34.6 13.4Z" fill="currentColor" />
              <path d="M20 20.5 L9.5 11.5 M20 20.5 L7 27 M20 20.5 L24 33.5" stroke="rgba(0,0,0,.16)" strokeWidth="1.3" strokeLinecap="round" />
              <path d="M27 27.5 C24 27.5 22 25.8 21.6 23.6 C23.6 23.4 25.6 24.4 27 26.4 C28.4 24.4 30.4 23.4 32.4 23.6 C32 25.8 30 27.5 27 27.5Z" fill="#F48FB1" />
              <path d="M27 27 C25.4 25 25.4 21.6 27 19.2 C28.6 21.6 28.6 25 27 27Z" fill="#E2457F" />
            </svg>
          )}
        </span>
        <span className={`${s.face} ${s.front}`} aria-hidden="true">
          {p.up && p.pic >= 0 && <svg className={s.pic} viewBox="0 0 100 100" dangerouslySetInnerHTML={{ __html: ART[p.pic] ?? "" }} />}
        </span>
      </span>
    </button>
  );
});

export function Memory({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const t = memStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const logo = useSponsorLogo()?.src ?? null;

  const [mode, setModeState] = useState<Mode>("solo");
  const [setup, setSetupState] = useState<Setup>(DEFAULT_SETUP);
  const [phase, setPhaseState] = useState<"setup" | "play" | "over">("play");
  const [game, setGameState] = useState<Game>(() => newGame(new Array(SIZES["4x4"].pairs * 2).fill(-1), 1));
  const [miss, setMissState] = useState<[number, number] | null>(null);
  const [got, setGot] = useState<number[]>([]);
  const [hint, setHint] = useState<(Hint & { text: string }) | null>(null);
  const [secs, setSecs] = useState(0);
  const [best, setBest] = useState<Best>({});
  const [tally, setTally] = useState<Tally>({ w: 0, l: 0, d: 0 });
  const [dailyDone, setDailyDone] = useState(false);
  const [hopBusy, setHopBusy] = useState(false);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState("");
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [ready, setReady] = useState(false);
  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLButtonElement | null)[]>([]);

  // the latest values, for timers
  const modeRef = useRef<Mode>("solo");
  const setupRef = useRef<Setup>(DEFAULT_SETUP);
  const phaseRef = useRef<"setup" | "play" | "over">("play");
  const gameRef = useRef(game);
  const missRef = useRef<[number, number] | null>(null);
  const mindRef = useRef<Mind>([]);
  /** Seconds before `since`, and when the clock last started (null while stopped). */
  const clock = useRef<{ base: number; since: number | null }>({ base: 0, since: null });
  const hiddenPause = useRef(false);
  const dayRef = useRef<string | null>(null);
  const coached = useRef(false);
  const timers = useRef<number[]>([]);
  const missTimer = useRef<number | null>(null);

  const setMode = (m: Mode) => {
    modeRef.current = m;
    setModeState(m);
  };
  const setSetup = (x: Setup) => {
    setupRef.current = x;
    setSetupState(x);
    store(SETUP, x);
  };
  const setPhase = (p: "setup" | "play" | "over") => {
    phaseRef.current = p;
    setPhaseState(p);
  };
  const setGame = (g: Game) => {
    gameRef.current = g;
    setGameState(g);
  };
  const setMiss = (m: [number, number] | null) => {
    missRef.current = m;
    setMissState(m);
  };
  const later = (ms: number, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, ms));
  };
  const clearTimers = () => {
    timers.current.forEach((id) => clearTimeout(id));
    timers.current = [];
    if (missTimer.current) clearTimeout(missTimer.current);
    missTimer.current = null;
  };
  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);

  const picName = (id: number) => t.pics[id] ?? "";
  const nameOf = (i: number) => {
    const m = modeRef.current;
    if (isLevel(m)) return i === 0 ? t.you : o.hop;
    return t.player(i + 1);
  };
  const secsNow = () => {
    const k = clock.current;
    return Math.round(k.base + (k.since !== null ? (Date.now() - k.since) / 1000 : 0));
  };
  const stopClock = () => {
    clock.current = { base: secsNow(), since: null };
  };
  const timed = (m: Mode) => m === "solo" || m === "daily";
  const hopsTurn = (g = gameRef.current) => isLevel(modeRef.current) && g.cur === 1 && !isOver(g);

  /* ---------------- saving ---------------- */
  const save = () => {
    const m = modeRef.current;
    if (m === "online" || phaseRef.current !== "play") return;
    store<Save>(SAVE, {
      mode: m,
      setup: setupRef.current,
      g: gameRef.current,
      secs: secsNow(),
      mind: mindRef.current,
      day: dayRef.current ?? undefined,
      coached: coached.current,
    });
  };

  /* ---------------- starting a game ---------------- */
  /** A fresh board for the current mode and setup (or today's Daily board). */
  function begin(m: Mode = modeRef.current) {
    unlock();
    clearTimers();
    setEnd(null);
    setMiss(null);
    setGot([]);
    setHint(null);
    setHopBusy(false);
    coached.current = false;
    clock.current = { base: 0, since: null };
    setSecs(0);
    const st = setupRef.current;
    let g: Game;
    if (m === "daily") {
      const day = todayKey();
      dayRef.current = day;
      g = newGame(dailyLayout(day), 1);
    } else {
      dayRef.current = null;
      const n = m === "2p" ? st.players : isLevel(m) ? 2 : 1;
      let first = 0;
      if (isLevel(m)) {
        // you and Hops take turns going first
        const k = (store<number>(FIRST) ?? 0) + 1;
        store(FIRST, k);
        first = k % 2 === 0 ? 1 : 0;
      }
      g = newGame(deal(SIZES[st.size].pairs, THEMES[st.theme], Math.random), n, first);
    }
    mindRef.current = newMind(g.layout.length);
    setGame(g);
    setPhase("play");
    if (m === "daily") {
      const done = store<{ turns: number; secs: number }>(dailyKey(dayRef.current!));
      say("happy", done ? t.daily.done(done.turns, fmtTime(done.secs)) : t.daily.intro(dailyNumber()));
    } else if (m === "solo") say("idle", t.hop.soloStart);
    else if (m === "2p") say("idle", t.hop.friendsStart(nameOf(g.cur)));
    else if (g.cur === 1) say("happy", t.hop.vsHopFirst);
    else say("idle", t.hop.vsYouFirst);
    sfx.flag();
    save();
    if (hopsTurn(g)) later(T.hopStart + 400, hopStep);
  }

  /** Switch mode: online opens the table card, Friends asks how many first, the rest start at once. */
  const toMode = (m: Mode) => {
    clearTimers();
    setMode(m);
    setEnd(null);
    setMiss(null);
    setHint(null);
    setHopBusy(false);
    store(SAVE, null);
    if (isLevel(m) || m === "online") setTally(readTally(`memory-${m}`));
    if (m === "online") {
      setPhase("setup");
      say("idle", o.pickTitle);
      return;
    }
    if (m === "2p") {
      setPhase("setup");
      setGame(newGame(deal(SIZES[setupRef.current.size].pairs, THEMES[setupRef.current.theme], Math.random), setupRef.current.players));
      say("idle", t.setupFriends);
      return;
    }
    begin(m);
  };

  /* ---------------- playing ---------------- */
  const pointOf = (i: number) => {
    const el = cards.current[i];
    const st = stage.current?.getBoundingClientRect();
    const r = el?.getBoundingClientRect();
    if (!r || !st) return null;
    return { x: r.left - st.left + r.width / 2, y: r.top - st.top + r.height / 2 };
  };

  /** Turn the mismatched pair back over. */
  const closeMiss = () => {
    if (missTimer.current) clearTimeout(missTimer.current);
    missTimer.current = null;
    setMiss(null);
  };

  function afterFlip(f: Flip, byHop: boolean) {
    const g = f.g;
    const m = modeRef.current;
    const human = !byHop;
    setGame(g);
    if (isLevel(m)) mindRef.current = observe(mindRef.current, g, f.at, m, Math.random);
    flipSound();
    if (human) haptic(6);
    setHint(null);
    if (f.kind === "first") {
      save();
      return;
    }
    if (f.kind === "match") {
      matchSound(g.streak);
      haptic([12, 30, 18]);
      setGot([f.other, f.at]);
      const a = pointOf(f.at);
      const b = pointOf(f.other);
      const who = byHop ? 1 : f.g.owner[f.at];
      const color = m === "solo" || m === "daily" ? "#C8F53B" : SEAT_COLORS[who % SEAT_COLORS.length];
      if (a) particles.current?.ripple(a.x, a.y, 34, color);
      if (b) particles.current?.ripple(b.x, b.y, 34, color);
      if (a && g.streak >= 3) particles.current?.burst(a.x, a.y);
      const left = pairsLeft(g);
      if (isOver(g)) {
        save();
        finish(g);
        return;
      }
      if (byHop) say("happy", g.streak >= 2 ? t.hop.hopAgain : t.hop.hopMatch(picName(g.layout[f.at])));
      else if (m === "2p") say("happy", t.hop.friendMatch(nameOf(g.cur), picName(g.layout[f.at])));
      else if (left === 1) say("happy", t.hop.last);
      else if (g.streak >= 2) say(isLevel(m) ? "nervous" : "happy", t.hop.combo(g.streak));
      else say(isLevel(m) ? "nervous" : "happy", pick(t.hop.match));
      save();
      if (byHop) later(T.hopAgain, hopStep);
      return;
    }
    // a miss: both cards stay up for a moment, then turn back
    missSound();
    setMiss([f.other, f.at]);
    missTimer.current = window.setTimeout(() => {
      missTimer.current = null;
      setMiss(null);
      if (hopsTurn()) hopStep();
      else if (byHop) say("idle", t.hop.yourTurnAfterHop);
    }, T.miss);
    if (byHop) say("nervous", pick(t.hop.hopMiss));
    else if (m === "2p") say("idle", t.hop.passTo(nameOf(g.cur)));
    else if (isLevel(m)) say("think", pick(t.hop.miss));
    else say("think", pick(t.hop.miss));
    save();
  }

  /** Hops turns one card (his turn is two of these, and more after a pair). */
  function hopStep() {
    const g = gameRef.current;
    const m = modeRef.current;
    if (!isLevel(m) || !hopsTurn(g) || phaseRef.current !== "play") {
      setHopBusy(false);
      return;
    }
    setHopBusy(true);
    if (g.open.length === 0) say("think", pick(t.hop.hopThinking));
    const wait = g.open.length === 0 ? T.hopStart : T.hopSecond;
    later(wait, () => {
      const g2 = gameRef.current;
      if (!hopsTurn(g2) || phaseRef.current !== "play") return;
      const i = botPick(g2, mindRef.current, m, Math.random);
      const f = flip(g2, i);
      if (!f) return;
      afterFlip(f, true);
      if (f.kind === "first") hopStep();
      else if (f.kind === "miss") setHopBusy(false);
    });
  }

  const tapCard = (i: number) => {
    if (modeRef.current === "online") return onlineTap(i);
    if (phaseRef.current !== "play") return;
    const g = gameRef.current;
    if (hopsTurn(g)) return;
    // a mismatched pair still showing: tapping on puts it away at once
    if (missRef.current) closeMiss();
    if (!canFlip(g, i)) {
      if (g.owner[i] < 0 && !g.open.includes(i)) sfx.unflag();
      return;
    }
    unlock();
    if (timed(modeRef.current) && clock.current.since === null) clock.current = { ...clock.current, since: Date.now() };
    const f = flip(g, i);
    if (f) afterFlip(f, false);
  };

  function finish(g: Game) {
    clearTimers();
    setPhase("over");
    setHopBusy(false);
    stopClock();
    const time = secsNow();
    setSecs(time);
    store(SAVE, null);
    const m = modeRef.current;
    const st = setupRef.current;
    const pairs = g.layout.length / 2;
    const practice = coached.current;
    if (m === "solo" || m === "daily") {
      const turns = g.turns[0];
      const stars = starsFor(turns, pairs);
      const score = scoreFor(turns, time, pairs);
      let newBest = false;
      let dayFirst = false;
      const p0 = profile ?? loadProfile();
      if (m === "daily") {
        const day = dayRef.current ?? todayKey();
        dayFirst = !store(dailyKey(day));
        if (dayFirst && !practice) {
          store(dailyKey(day), { turns, secs: time });
          setDailyDone(true);
        }
      } else if (!practice) {
        const b = store<Best>(BEST) ?? {};
        const prev = b[st.size];
        if (!prev || turns < prev.turns || (turns === prev.turns && time < prev.secs)) {
          newBest = !!prev;
          b[st.size] = { turns, secs: time };
          store(BEST, b);
          setBest(b);
        }
      }
      // Solo boards earn XP but stay off the leaderboards (those are wins against Hops and the Daily)
      const r = recordGame(p0, {
        won: true,
        score,
        difficulty: m === "daily" ? "memory-daily" : "memory-solo",
        daily: m === "daily" && dayFirst && !practice ? (dayRef.current ?? todayKey()) : null,
        secs: time,
        practice: m === "solo" || practice || (m === "daily" && !dayFirst),
      });
      setProfile({ ...p0 });
      later(300, () => {
        sfx.win();
        haptic([20, 40, 20, 40, 60]);
        particles.current?.fireworks();
      });
      say("win", t.end.soloTitles[stars - 1]);
      const bestNow = m === "solo" ? (store<Best>(BEST) ?? {})[st.size] : null;
      later(1100, () =>
        setEnd({
          result: "won",
          title: m === "daily" ? c.dailyTitle(dailyNumber()) : t.end.soloTitles[stars - 1],
          body: t.end.soloBody(turns, fmtTime(time)),
          stars,
          cells: [
            { label: t.turns, value: String(turns) },
            { label: t.time, value: fmtTime(time) },
            m === "daily"
              ? { label: t.pairs, value: String(pairs) }
              : { label: t.best, value: bestNow ? `${bestNow.turns} · ${fmtTime(bestNow.secs)}` : "—" },
          ],
          xp: r.xpGained,
          hats: r.newHats,
          leveled: r.leveledUp,
          newBest,
          share: m === "daily" ? `🃏 ${c.dailyTitle(dailyNumber())} · ${turns} ${t.turns.toLowerCase()} · ${fmtTime(time)} ${"⭐".repeat(stars)}` : undefined,
          primary: m === "daily" ? { label: t.daily.again, onClick: () => toMode("solo") } : { label: c.playAgain, onClick: () => begin("solo") },
          secondary: m === "daily" ? undefined : { label: t.end.change, onClick: openSetup },
        }),
      );
      return;
    }
    const top = leaders(g);
    if (m === "2p") {
      const r = finishVs("memory", "2p", "won", profile, practice);
      setProfile(r.profile);
      const tie = top.length > 1;
      later(300, () => {
        sfx.win();
        particles.current?.fireworks();
      });
      const title = tie ? t.end.tie : t.end.winsWith(nameOf(top[0]), g.scores[top[0]]);
      say("win", title);
      later(1100, () =>
        setEnd({
          result: "won",
          title,
          body: tie ? t.end.tieBody(g.scores[top[0]]) : undefined,
          cells: g.scores.map((n, i) => ({ label: nameOf(i), value: String(n) })),
          xp: r.xp,
          hats: r.hats,
          leveled: r.leveled,
          primary: { label: c.playAgain, onClick: () => begin("2p") },
          secondary: { label: t.end.change, onClick: openSetup },
        }),
      );
      return;
    }
    // against Hops
    const [mine, his] = g.scores;
    const result: "won" | "lost" | "draw" = mine > his ? "won" : mine < his ? "lost" : "draw";
    const r = finishVs("memory", m as Level, result, profile, practice);
    setProfile(r.profile);
    setTally(r.tally);
    if (result === "won") {
      later(300, () => {
        sfx.win();
        haptic([20, 40, 20, 40, 60]);
        particles.current?.fireworks();
      });
      say("lost", pick(v.hop.lost));
    } else if (result === "lost") {
      sfx.boom();
      say("win", pick(v.hop.win));
    } else say("think", v.draw);
    const margin = mine - his;
    const stars = margin >= Math.ceil(pairs / 3) ? 3 : margin >= 2 ? 2 : 1;
    later(1100, () =>
      setEnd({
        result,
        title: result === "won" ? v.youWin : result === "lost" ? v.hopWins : v.draw,
        body: result === "won" ? t.end.youWinBody(mine, his) : result === "lost" ? t.end.hopWinsBody(mine, his) : v.drawBody,
        stars: result === "won" ? stars : undefined,
        cells: [
          { label: t.end.yourPairs, value: String(mine) },
          { label: t.end.hopPairs, value: String(his) },
          { label: v.wins, value: String(r.tally.w) },
        ],
        xp: r.xp,
        hats: r.hats,
        leveled: r.leveled,
        primary: { label: c.playAgain, onClick: () => begin(m) },
        secondary: { label: t.end.change, onClick: openSetup },
      }),
    );
  }

  /* ---------------- Teach me ---------------- */
  const canTeach = () =>
    modeRef.current !== "online" && phaseRef.current === "play" && !hopsTurn() && !isOver(gameRef.current);
  const showHint = () => {
    if (!canTeach()) return;
    if (missRef.current) closeMiss();
    const g = gameRef.current;
    const h = teach(g, Math.random);
    if (!h) return;
    const text =
      h.kind === "twin"
        ? t.teach.twin(picName(h.pic), h.ago)
        : h.kind === "pair"
          ? t.teach.pair(picName(h.pic))
          : h.kind === "fresh"
            ? h.twinUnseen
              ? t.teach.noTwin(picName(g.layout[g.open[0]]))
              : t.teach.fresh
            : t.teach.any;
    coached.current = true;
    setHint({ ...h, text });
    say("think", text);
    save();
    cards.current[h.at]?.focus({ preventScroll: true });
  };

  /* ---------------- setup card ---------------- */
  function openSetup() {
    clearTimers();
    setEnd(null);
    setMiss(null);
    setHint(null);
    setHopBusy(false);
    store(SAVE, null);
    setPhase("setup");
    const m = modeRef.current;
    say("idle", m === "2p" ? t.setupFriends : isLevel(m) ? t.setupVs(c[m]) : t.setupSolo);
  }

  // the clock for Solo and the Daily
  const ticking = phase === "play" && (mode === "solo" || mode === "daily");
  useEffect(() => {
    if (!ticking) return;
    const id = window.setInterval(() => setSecs(secsNow()), 500);
    return () => clearInterval(id);
  }, [ticking]);
  // a hidden tab pauses the clock
  useEffect(() => {
    const on = () => {
      if (document.hidden) {
        if (clock.current.since !== null) {
          stopClock();
          hiddenPause.current = true;
        }
      } else if (hiddenPause.current) {
        hiddenPause.current = false;
        if (phaseRef.current === "play") clock.current = { ...clock.current, since: Date.now() };
      }
    };
    document.addEventListener("visibilitychange", on);
    return () => document.removeEventListener("visibilitychange", on);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---------------- online ---------------- */
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const table = useTable({
    game: "memory",
    locale,
    // quick match found nobody: a normal Medium game against Hops
    onNoOpponent: () => {
      setMode("medium");
      setTally(readTally("memory-medium"));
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
    game: "memory",
    active: online,
    profile,
    setProfile: (p) => {
      setProfile(p);
      setTally(readTally("memory-online"));
    },
    setEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
    // Hops says what each flip did himself, below
    narrate: false,
  });
  const view = round.view;
  const og = online && view?.g ? (view.g as OnlineGame) : null;
  const me = view?.you ?? 0;
  const oName = (i: number) => (i === me ? o.you : round.nameOf(i));
  const [oMiss, setOMiss] = useState<{ a: number; b: number; pa: number; pb: number } | null>(null);
  const oMissAt = useRef(0);
  const seen = useRef<{ round: number; n: number } | null>(null);
  useEffect(() => {
    if (!online || !og || !view) {
      seen.current = null;
      setOMiss(null);
      return;
    }
    const prev = seen.current;
    if (prev && prev.round === view.round && prev.n === og.n) return;
    seen.current = { round: view.round, n: og.n };
    const playing = view.status === "playing";
    const sayTurn = () => {
      if (!playing) return;
      if (og.cur === me) say("idle", o.yourTurn);
      else say("think", o.theirTurn(oName(og.cur)));
    };
    const L = og.last;
    if (!prev || prev.round !== view.round || !L || L.n !== og.n) {
      setOMiss(null);
      setGot([]);
      if (playing && og.n === 0) sfx.flag();
      sayTurn();
      return;
    }
    flipSound();
    if (L.kind === "first") {
      setOMiss(null);
      return;
    }
    if (L.kind === "match") {
      setOMiss(null);
      matchSound(1);
      setGot([L.other, L.at]);
      const a = pointOf(L.at);
      if (a) particles.current?.ripple(a.x, a.y, 34, SEAT_COLORS[L.seat % SEAT_COLORS.length]);
      if (L.seat === me) {
        haptic([12, 30, 18]);
        say("happy", t.online.youMatch);
      } else say("think", t.online.theyMatch(oName(L.seat), picName(L.pic)));
      return;
    }
    missSound();
    setOMiss({ a: L.other, b: L.at, pa: L.otherPic, pb: L.pic });
    oMissAt.current = Date.now();
    say("think", L.seat === me ? t.online.youMiss : t.online.theyMiss(oName(L.seat)));
    const n = og.n;
    const id = window.setTimeout(() => {
      if (seen.current?.n !== n) return;
      setOMiss(null);
      sayTurn();
    }, T.miss + 150);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, og?.n, view?.round, !!og]);

  // a player left mid-game and Hops took their seat: say so
  const bots = view ? view.seats.map((p) => !!p?.bot) : [];
  const botsSeen = useRef<string>("");
  useEffect(() => {
    if (!online || !view) return;
    const key = `${view.round}:${bots.join()}`;
    const before = botsSeen.current;
    botsSeen.current = key;
    if (view.status !== "playing" || !before.startsWith(`${view.round}:`)) return;
    const was = before.slice(before.indexOf(":") + 1).split(",");
    const i = bots.findIndex((b, k) => b && was[k] === "false");
    if (i >= 0) say("happy", t.online.hopTakes(view.seats[i]?.name ?? ""));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, view?.round, bots.join()]);

  const oMyTurn = !!og && round.myTurn && og.cur === me;
  function onlineTap(i: number) {
    if (!og || !oMyTurn) return;
    if (og.owner[i] >= 0 || og.open.includes(i)) return;
    // a beat after a miss before the next card can go, so a double tap doesn't turn one by accident
    if (oMiss && Date.now() - oMissAt.current < 450) return;
    unlock();
    table.send({ t: "move", m: { flip: i } });
  }

  /* ---------------- mount: restore, Daily link, invite link ---------------- */
  useEffect(() => {
    setProfile(loadProfile());
    setBest(store<Best>(BEST) ?? {});
    setDailyDone(!!store(dailyKey(todayKey())));
    const st = store<Setup>(SETUP);
    if (st && isSize(st.size) && isTheme(st.theme)) setSetup({ ...DEFAULT_SETUP, ...st, players: Math.min(4, Math.max(2, st.players || 2)) });
    setReady(true);
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      setPhase("setup");
      setTally(readTally("memory-online"));
      say("idle", o.pickTitle);
      void table.join(code.toUpperCase());
      return clearTimers;
    }
    if (takeDailyLink()) {
      setMode("daily");
      begin("daily");
      return clearTimers;
    }
    const sv = store<Save>(SAVE);
    if (sv && sv.g?.layout?.length && !isOver(sv.g) && (sv.mode !== "daily" || sv.day === todayKey())) {
      setMode(sv.mode);
      if (sv.setup && isSize(sv.setup.size)) setupRef.current = sv.setup;
      setSetupState(setupRef.current);
      if (isLevel(sv.mode)) setTally(readTally(`memory-${sv.mode}`));
      mindRef.current = sv.mind?.length === sv.g.layout.length ? sv.mind : newMind(sv.g.layout.length);
      dayRef.current = sv.day ?? null;
      coached.current = !!sv.coached;
      clock.current = { base: sv.secs || 0, since: null };
      setSecs(sv.secs || 0);
      // a card left half-turned is put back: the turn starts over
      setGame({ ...sv.g, open: [] });
      setPhase("play");
      say("happy", t.hop.resume);
      if (hopsTurn({ ...sv.g, open: [] })) later(T.hopStart + 500, hopStep);
    } else begin("solo");
    return clearTimers;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---------------- keyboard: arrows move between cards ---------------- */
  const onGridKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const k = e.key;
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(k)) return;
    const el = document.activeElement as HTMLElement | null;
    const i = Number(el?.dataset?.card);
    if (!Number.isInteger(i)) return;
    const pos = posOf.get(i);
    if (!pos) return;
    let { col, row } = pos;
    if (k === "ArrowLeft") col--;
    if (k === "ArrowRight") col++;
    if (k === "ArrowUp") row--;
    if (k === "ArrowDown") row++;
    const j = atPos.get(`${col},${row}`);
    if (j !== undefined) {
      e.preventDefault();
      cards.current[j]?.focus();
    }
  };

  /* ---------------- what's on screen ---------------- */
  const oDims = og ? { a: og.a, b: og.b } : null;
  const dims = oDims ?? (() => {
    if (mode === "daily") return SIZES[DAILY_SIZE];
    const n = game.layout.length / 2;
    const id = SIZE_IDS.find((k) => SIZES[k].pairs === n) ?? setup.size;
    return SIZES[phase === "setup" ? setup.size : id];
  })();
  const count = dims.a * dims.b;
  const nPlayers = online ? (og?.scores.length ?? 2) : game.scores.length;
  const strip = online ? !!og : mode !== "solo" && mode !== "daily" && phase !== "setup";
  const size = useTableSize(wrap, ready);
  const phone = size.w > 0 && size.w < 560;
  const gap = phone ? 6 : 10;
  const availH = Math.max(phone ? 300 : 360, size.avail - (phone ? 330 : 280) - (strip ? 44 : 0) - 50);
  const fit = fitBoard(dims.a, dims.b, Math.max(240, size.w || 340), availH, gap, 1.15, phone ? 112 : 132);
  const tall = fit.cols !== dims.a;
  /** Grid position of each card: the board is turned (not re-flowed) when it stands up, so neighbours stay neighbours. */
  const { posOf, atPos } = useMemo(() => {
    const posOf = new Map<number, { col: number; row: number }>();
    const atPos = new Map<string, number>();
    for (let i = 0; i < count; i++) {
      const lr = Math.floor(i / dims.a);
      const lc = i % dims.a;
      const p = tall ? { col: lr, row: lc } : { col: lc, row: lr };
      posOf.set(i, p);
      atPos.set(`${p.col},${p.row}`, i);
    }
    return { posOf, atPos };
  }, [count, dims.a, tall]);

  const setRef = useCallback((i: number, el: HTMLButtonElement | null) => {
    cards.current[i] = el;
  }, []);
  // the cards keep one tap handler; it calls this render's tapCard
  const tapRef = useRef(tapCard);
  tapRef.current = tapCard;
  const stableTap = useCallback((i: number) => tapRef.current(i), []);

  const colorOf = (p: number) => SEAT_COLORS[p % SEAT_COLORS.length];
  const soloLike = mode === "solo" || mode === "daily";
  const humanCanAct = online
    ? oMyTurn
    : phase === "play" && !hopBusy && !hopsTurn(game);
  const cardList = Array.from({ length: count }, (_, i) => {
    const pos = posOf.get(i) ?? { col: 0, row: 0 };
    if (online) {
      const ownerI = og ? og.owner[i] : -1;
      const showMiss = oMiss && (oMiss.a === i || oMiss.b === i);
      const pic = og ? (og.pics[i] >= 0 ? og.pics[i] : showMiss ? (oMiss!.a === i ? oMiss!.pa : oMiss!.pb) : -1) : -1;
      const up = !!og && (ownerI >= 0 || og.open.includes(i) || !!showMiss);
      return {
        i,
        up,
        pic,
        ring: ownerI >= 0 ? colorOf(ownerI) : null,
        got: got.includes(i),
        wrong: !!showMiss,
        live: humanCanAct && !up,
        pos,
        owner: ownerI,
      };
    }
    const g = phase === "setup" ? null : game;
    const ownerI = g ? g.owner[i] : -1;
    const up = !!g && (ownerI >= 0 || g.open.includes(i) || (!!miss && miss.includes(i)));
    return {
      i,
      up,
      pic: g ? g.layout[i] : -1,
      ring: ownerI >= 0 ? (soloLike ? "#C8F53B" : colorOf(ownerI)) : null,
      got: got.includes(i),
      wrong: !!miss && miss.includes(i),
      live: humanCanAct && !up,
      pos,
      owner: ownerI,
    };
  });
  const labelOf = (cd: (typeof cardList)[number]) => {
    const n = cd.i + 1;
    if (!cd.up || cd.pic < 0) return t.cardDown(n);
    if (cd.owner >= 0 && !soloLike) return t.cardTaken(n, picName(cd.pic), online ? oName(cd.owner) : nameOf(cd.owner));
    return t.cardUp(n, picName(cd.pic));
  };

  const scores = online ? (og?.scores ?? []) : game.scores;
  const cur = online ? (og?.cur ?? 0) : game.cur;
  const curColor = colorOf(cur);
  const pairsTotal = count / 2;
  const found = soloLike ? game.scores[0] ?? 0 : 0;
  const theme: Theme = online || mode === "daily" ? "mixed" : setup.theme;

  const turnLabel = online
    ? og && view?.status === "playing"
      ? og.cur === me
        ? v.yourTurn
        : o.theirTurn(round.nameOf(og.cur))
      : "—"
    : phase !== "play"
      ? "—"
      : isLevel(mode)
        ? game.cur === 0
          ? v.yourTurn
          : v.hopTurn
        : t.turnOf(nameOf(game.cur));

  const modes: { id: Mode; label: string; daily?: boolean; done?: boolean }[] = [
    { id: "solo", label: t.solo },
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "daily", label: c.daily, daily: true, done: dailyDone },
    { id: "2p", label: t.friends },
    ...(onlineMode(table, embedded, "online", o.online) as { id: Mode; label: string }[]),
  ];

  const bestHere = mode === "solo" ? best[setup.size] : undefined;
  const hintAt = hint && !online ? hint.at : -1;
  const twinAt = hint && hint.kind === "pair" ? hint.twin : -1;

  return (
    <GameShell
      locale={locale}
      scene="mahjong"
      modes={modes}
      mode={mode}
      onMode={(m) => {
        if (online && m !== "online") table.leave();
        if (m === "online") table.setProblem(null);
        toMode(m as Mode);
      }}
      stats={
        soloLike ? (
          <>
            <Stat label={t.turns}>
              <span className={s.statIcon} aria-hidden="true">
                ↻
              </span>
              <b>{game.turns[0] ?? 0}</b>
            </Stat>
            <Stat label={t.time}>
              <ClockIcon />
              <b>{fmtTime(secs)}</b>
            </Stat>
            {mode === "solo" && (
              <Stat label={t.best}>
                <span className={s.statIcon} aria-hidden="true">
                  🏆
                </span>
                <b>{bestHere ? bestHere.turns : "—"}</b>
              </Stat>
            )}
          </>
        ) : (
          <>
            <span className={sh.turn}>
              <span
                className={sh.turnDot}
                style={{ background: (online ? og && view?.status === "playing" : phase === "play") ? curColor : "var(--surface-raised)" }}
              />
              {turnLabel}
            </span>
            {mode !== "2p" && (
              <Stat label={`${v.wins} / ${v.losses}`}>
                <span className={sh.score3}>
                  <b>{tally.w}</b>–<b>{tally.l}</b>
                </span>
              </Stat>
            )}
          </>
        )
      }
      progress={soloLike && phase !== "setup" ? Math.round((found / Math.max(1, pairsTotal)) * 100) : undefined}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={end}
      help={t.help}
      lesson={online ? null : (hint?.text ?? null)}
      teach={online ? null : { onClick: showHint, disabled: phase !== "play" || hopBusy || hopsTurn(game) || isOver(game) }}
      below={online ? <OnlineBar table={table} locale={locale} /> : undefined}
      overlay={
        online ? (
          end ? null : (
            <OnlineOverlay table={table} locale={locale} game="memory" />
          )
        ) : phase === "setup" ? (
          <div className={s.setupLayer}>
            <div className={s.setup} role="dialog" aria-label={t.setupTitle}>
              <h2>{t.setupTitle}</h2>
              <p>{mode === "2p" ? t.setupFriends : isLevel(mode) ? t.setupVs(c[mode]) : t.setupSolo}</p>
              {mode === "2p" && (
                <>
                  <h3 className={s.setLabel}>{t.playersLabel}</h3>
                  <div className={s.opts3} role="group" aria-label={t.playersLabel}>
                    {[2, 3, 4].map((n) => (
                      <button
                        key={n}
                        type="button"
                        className={s.opt}
                        aria-pressed={setup.players === n}
                        onClick={() => {
                          sfx.tap();
                          setSetup({ ...setupRef.current, players: n });
                        }}
                      >
                        <span className={s.dots}>
                          {Array.from({ length: n }, (_, k) => (
                            <i key={k} style={{ background: colorOf(k) }} />
                          ))}
                        </span>
                        <b>{o.players(n)}</b>
                      </button>
                    ))}
                  </div>
                </>
              )}
              <h3 className={s.setLabel}>{t.size}</h3>
              <div className={s.sizes} role="group" aria-label={t.size}>
                {SIZE_IDS.map((id) => {
                  const z = SIZES[id];
                  return (
                    <button
                      key={id}
                      type="button"
                      className={s.opt}
                      aria-pressed={setup.size === id}
                      onClick={() => {
                        sfx.tap();
                        setSetup({ ...setupRef.current, size: id });
                      }}
                    >
                      <span className={s.mini} style={{ gridTemplateColumns: `repeat(${z.a}, 1fr)` }} aria-hidden="true">
                        {Array.from({ length: z.a * z.b }, (_, k) => (
                          <i key={k} />
                        ))}
                      </span>
                      <b>
                        {z.a}×{z.b}
                      </b>
                      <small>{t.pairsN(z.pairs)}</small>
                    </button>
                  );
                })}
              </div>
              <h3 className={s.setLabel}>{t.theme}</h3>
              <div className={s.opts3} role="group" aria-label={t.theme}>
                {THEME_IDS.map((th) => (
                  <button
                    key={th}
                    type="button"
                    className={s.opt}
                    aria-pressed={setup.theme === th}
                    onClick={() => {
                      sfx.tap();
                      setSetup({ ...setupRef.current, theme: th });
                    }}
                  >
                    <span className={s.sample} aria-hidden="true">
                      {(th === "critters" ? [0, 1] : th === "garden" ? [19, 29] : [3, 31]).map((id) => (
                        <svg key={id} viewBox="0 0 100 100" dangerouslySetInnerHTML={{ __html: ART[id] }} />
                      ))}
                    </span>
                    <b>{t.themes[th]}</b>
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
      <div ref={wrap} className={`${s.wrap} ${phase === "setup" && !online ? s.wrapSetup : ""}`}>
        {strip && (
          <div className={`${s.players} ${nPlayers > 3 ? s.players4 : ""}`} role="list">
            {Array.from({ length: nPlayers }, (_, i) => {
              const active = online ? !!og && view?.status === "playing" && og.cur === i : phase === "play" && game.cur === i;
              const name = online ? oName(i) : nameOf(i);
              return (
                <span key={i} role="listitem" className={`${s.chip} ${active ? s.chipOn : ""}`} style={{ "--pc": colorOf(i) } as CSSProperties}>
                  <i aria-hidden="true">{mode === "2p" ? i + 1 : ""}</i>
                  <span className={s.chipName}>{name}</span>
                  <b aria-label={`${t.pairs}: ${scores[i] ?? 0}`}>{scores[i] ?? 0}</b>
                </span>
              );
            })}
          </div>
        )}
        <div
          className={s.grid}
          role="group"
          aria-label={t.board}
          onKeyDown={onGridKey}
          style={
            {
              gridTemplateColumns: `repeat(${fit.cols}, ${fit.cw}px)`,
              gridTemplateRows: `repeat(${fit.rows}, ${Math.round(fit.cw * 1.15)}px)`,
              gap: `${gap}px`,
              "--cw": `${fit.cw}px`,
            } as CSSProperties
          }
        >
          {cardList.map((cd) => (
            <Card
              key={cd.i}
              i={cd.i}
              up={cd.up}
              pic={cd.pic}
              ring={cd.ring}
              got={cd.got}
              wrong={cd.wrong}
              hinted={cd.i === hintAt}
              twin={cd.i === twinAt}
              live={cd.live}
              label={labelOf(cd)}
              theme={theme}
              col={cd.pos.col}
              row={cd.pos.row}
              logo={logo}
              logoAlt={SPONSOR_LOGO_ALT[locale]}
              onTap={stableTap}
              setRef={setRef}
            />
          ))}
        </div>
        {!online && (
          <div className={s.dock}>
            {mode !== "daily" ? (
              <button type="button" className={s.side} onClick={openSetup} disabled={phase === "setup"}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                  <rect x="3" y="3" width="7" height="7" rx="1.5" />
                  <rect x="14" y="3" width="7" height="7" rx="1.5" />
                  <rect x="3" y="14" width="7" height="7" rx="1.5" />
                  <rect x="14" y="14" width="7" height="7" rx="1.5" />
                </svg>
                {SIZES[setup.size].a}×{SIZES[setup.size].b} · {t.themes[setup.theme]}
              </button>
            ) : (
              <span className={s.dockNote}>
                {c.dailyTitle(dailyNumber())} · {t.pairsN(SIZES[DAILY_SIZE].pairs)}
              </span>
            )}
            {mode !== "daily" && phase !== "setup" && (
              <button type="button" className={s.side} onClick={() => begin(modeRef.current)}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 12 A8 8 0 1 1 17 5.8" />
                  <path d="M20 3 V8 H15" />
                </svg>
                {t.end.newBoard}
              </button>
            )}
          </div>
        )}
      </div>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}
