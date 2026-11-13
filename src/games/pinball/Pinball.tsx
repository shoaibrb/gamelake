"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as RPointerEvent,
} from "react";
import type { Locale } from "@/lib/i18n";
import { dailyNumber, hashSeed, todayKey } from "../minesweeper/engine";
import { GameShell, Stat, StarIcon, type EndCard } from "../shared/GameShell";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, setMusicIntensity, setMusicTrack, sfx, unlock } from "../shared/sfx";
import { pinSfx, pinballMusic, rolling, stopRolling } from "./audio";
import { takeDailyLink } from "../shared/dailies";
import { useEmbed } from "../shared/EmbedContext";
import {
  EmoteBubble,
  OnlineBar,
  OnlineOverlay,
  RaceCountdown,
  RaceStrip,
  useRaceClock,
} from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import sh from "../shared/shell.module.css";
import {
  CX,
  HZ,
  LANE,
  MISSION_GOAL,
  MISSIONS,
  RULES,
  TH,
  TW,
  bitsCode,
  canLaunch,
  launchCode,
  newGame,
  newTape,
  runTape,
  step,
  tapeToken,
  type Ev,
  type Game,
  type Mode as EngineMode,
} from "./engine";
import {
  drawDynamic,
  drawStatic,
  drawTeach,
  newFx,
  type Fx,
  type Imgs,
} from "./draw";
import { coach, flipNow, type Aim } from "./teach";
import { pinballStrings } from "./strings";
import s from "./pinball.module.css";
import { useSponsorLogoImage } from "../shared/SponsorContext";

type Mode = "easy" | "medium" | "hard" | "daily" | "race";
type Status = "play" | "paused" | "over";
const ENGINE: Record<Mode, EngineMode> = {
  easy: "easy",
  medium: "medium",
  hard: "hard",
  daily: "medium",
  race: "medium",
};
/** Scores for one, two and three stars. */
const STARS: Record<EngineMode, [number, number, number]> = {
  easy: [8000, 40000, 150000],
  medium: [10000, 50000, 150000],
  hard: [12000, 60000, 180000],
};
/** Holding Space (or a long drag) for this long pulls the plunger all the way. */
const PULL_MS = 900;
/** "Teach me" plays the table a little slower, so there's time to read Hops' tip and find the spot. */
const TEACH_SPEED = 0.8;
/** A new coaching line waits at least this long, so each one can be read. */
const TIP_MS = 2600;
/** The race tape goes to the table this often. */
const SEND_MS = 600;

function store<T>(k: string, v?: T | null): T | null {
  try {
    if (v === undefined) {
      const raw = localStorage.getItem(k);
      return raw ? (JSON.parse(raw) as T) : null;
    }
    if (v === null) localStorage.removeItem(k);
    else localStorage.setItem(k, JSON.stringify(v));
  } catch {
    /* storage unavailable */
  }
  return null;
}
const bestKey = (m: Mode) =>
  `gl-pinball-best-${m === "daily" ? `daily-${todayKey()}` : m}`;
const pick = <T,>(l: readonly T[]) => l[Math.floor(Math.random() * l.length)];

/** The score for the slim full-screen bar on phones: 123K, 1.2M once it gets long (the bar keeps its buttons). */
function shortScore(n: number, locale: Locale): string {
  if (n < 100000) return n.toLocaleString(locale);
  if (n < 1e6) return `${Math.floor(n / 1000)}K`;
  return `${(n / 1e6).toFixed(n < 1e7 ? 1 : 0)}M`;
}

export function Pinball({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const t = pinballStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<Mode>("medium");
  const race = mode === "race";
  const [status, setStatus] = useState<Status>("play");
  const [hud, setHud] = useState({
    score: 0,
    ball: 1,
    of: 3,
    mult: 1,
    launch: true,
    multiball: false,
    mission: 0,
    mProg: 0,
  });
  const [best, setBest] = useState(0);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.start[0]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [raceEnd, setRaceEnd] = useState<EndCard | null>(null);
  const [shake, setShake] = useState(false);
  const [dailyDone, setDailyDone] = useState(false);
  const [touch, setTouch] = useState(false);
  const [teachOn, setTeachOn] = useState(false);
  const [lesson, setLesson] = useState<string | null>(null);
  const [emote, setEmote] = useState<{
    text: string;
    mine: boolean;
    key: number;
  } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);

  // the game lives in refs so the animation loop never waits on React
  const g = useRef<Game>(newGame("medium", 1));
  const fx = useRef<Fx>(newFx());
  const run = useRef({
    mode: "medium" as Mode,
    status: "play" as Status,
    keyBits: 0,
    touchBits: 0,
    /** Plunger: when the pull started (Space), and a launch waiting for the next tick. */
    pullFrom: 0,
    /** Ratchet clicks heard so far for this pull. */
    ratchet: 0,
    pulling: false,
    launch: 0,
    acc: 0,
    last: 0,
    recorded: false,
    /** Race: the input tape, the bits it last recorded, the tick of its last token. */
    raceOn: false,
    log: "",
    logBits: 0,
    logAt: 0,
    sentAt: 0,
    sentTick: -1,
    quipAt: 0,
    lastBall: 0,
    reduced: false,
    /** "Teach me" is on; it was on at some point this game (so the score is practice); Hops' current shot. */
    teach: false,
    coached: false,
    aim: null as Aim | null,
    aimKey: "",
    aimAt: 0,
    tipAt: 0,
  });
  const pointers = useRef(
    new Map<number, { side: number; pad?: 0 | 1; x0: number; y0: number }>(),
  );
  const [padsDown, setPadsDown] = useState(0);
  const imgs = useRef<Imgs>({});
  // the sponsor's logo on the bumpers (gamelake.com only)
  const sponsorLogo = useSponsorLogoImage();
  const logoRef = useRef<HTMLImageElement | null>(null);
  logoRef.current = sponsorLogo;
  const staticLayer = useRef<{ key: string; c: HTMLCanvasElement | null }>({
    key: "",
    c: null,
  });

  const say = useCallback((m: Mood, q: string, force = false) => {
    const r = run.current;
    const now = performance.now();
    if (!force && now - r.quipAt < 1100) return;
    r.quipAt = now;
    setMood(m);
    setQuip(q);
  }, []);

  const syncHud = useCallback(() => {
    const st = g.current;
    setHud((h) => {
      const n = {
        score: st.score,
        ball: st.ballNo,
        of: RULES[st.mode].balls,
        mult: st.mult,
        launch: canLaunch(st),
        multiball: st.multiball,
        mission: st.mission,
        mProg: st.mProg,
      };
      return h.score === n.score &&
        h.ball === n.ball &&
        h.of === n.of &&
        h.mult === n.mult &&
        h.launch === n.launch &&
        h.multiball === n.multiball &&
        h.mission === n.mission &&
        h.mProg === n.mProg
        ? h
        : n;
    });
  }, []);

  const begin = useCallback(
    (m: Mode) => {
      const r = run.current;
      r.mode = m;
      r.keyBits = 0;
      r.touchBits = 0;
      r.pulling = false;
      r.launch = 0;
      r.recorded = false;
      r.raceOn = false;
      r.log = "";
      r.logBits = 0;
      r.logAt = 0;
      r.sentTick = -1;
      r.lastBall = 0;
      if (m === "race" && r.teach) {
        r.teach = false;
        setTeachOn(false);
        setLesson(null);
      }
      r.coached = r.teach;
      r.aim = null;
      r.aimKey = "";
      pointers.current.clear();
      fx.current = newFx();
      const seed =
        m === "daily"
          ? hashSeed(`pinball-${todayKey()}`)
          : Math.floor(Math.random() * 2 ** 31);
      g.current = newGame(ENGINE[m], seed);
      r.status = m === "race" ? "paused" : "play";
      setStatus(r.status);
      setMode(m);
      setEnd(null);
      setRaceEnd(null);
      setBest(m === "race" ? 0 : (store<number>(bestKey(m)) ?? 0));
      if (m === "race") say("idle", t.race.intro, true);
      else if (m === "daily")
        say("idle", `${c.dailyTitle(dailyNumber())} · ${t.daily}`, true);
      else say("idle", pick(t.hop.start), true);
      syncHud();
    },
    [say, syncHud, t, c],
  );
  const beginRef = useRef(begin);
  beginRef.current = begin;

  /* ---------------- online race ---------------- */
  const table = useTable({
    game: "pinball",
    locale,
    onNoOpponent: () => {
      beginRef.current("medium");
      setTimeout(() => say("happy", o.hopSits, true), 80);
    },
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (!mine) sfx.pop(4);
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
  });
  const round = useOnlineRound({
    table,
    locale,
    game: "pinball",
    active: race,
    profile,
    setProfile,
    setEnd: setRaceEnd,
    say: (m, q) => say(m, q, true),
    fireworks: () => particles.current?.fireworks(),
  });
  const view = round.view;
  const clock = useRaceClock(table, race);
  const counting = clock.counting;
  const racePub = clock.race?.pub as { seed: number } | undefined;
  const raceRound = useRef(0);
  // a new race round (or back after a reload): the table's seed, and the tape it already has
  useEffect(() => {
    if (!race || !racePub || !view || view.round === raceRound.current) return;
    raceRound.current = view.round;
    const mine = view.race?.mine as { log?: string; t?: number } | undefined;
    const st = newGame("medium", racePub.seed);
    const tape = newTape();
    if (mine?.log || mine?.t) runTape(st, tape, mine.log ?? "", mine.t ?? 0);
    g.current = st;
    fx.current = newFx();
    const r = run.current;
    r.log = mine?.log ?? "";
    r.logBits = tape.bits;
    r.logAt = tape.at;
    r.sentTick = st.tick;
    r.keyBits = 0;
    r.touchBits = 0;
    r.raceOn = false;
    r.status = "paused";
    setStatus("paused");
    syncHud();
    say("think", o.getReady, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, view?.round, racePub]);
  // the race runs while the table says so (after the countdown)
  const raceLive = race && round.live && !counting;
  useEffect(() => {
    const r = run.current;
    if (!race) return;
    if (raceLive && !g.current.over) {
      if (!r.raceOn) {
        r.raceOn = true;
        r.status = "play";
        r.last = performance.now();
        r.acc = 0;
        setStatus("play");
        say("happy", o.go, true);
        sfx.flag();
      }
    } else if (r.raceOn) {
      r.raceOn = false;
      r.status = "over";
      setStatus("over");
    }
  }, [race, raceLive, say, o.go]);
  // left the table: back to an empty table for the next opponent
  useEffect(() => {
    if (race && table.phase !== "live" && raceRound.current !== 0) {
      raceRound.current = 0;
      beginRef.current("race");
    }
  }, [race, table.phase]);
  const sendTape = useCallback(
    (force = false) => {
      const r = run.current;
      if (!r.raceOn && !force) return;
      const st = g.current;
      if (st.tick === r.sentTick) return;
      r.sentTick = st.tick;
      r.sentAt = performance.now();
      table.send({ t: "race", d: { log: r.log, t: st.tick } });
    },
    [table],
  );
  const sendRef = useRef(sendTape);
  sendRef.current = sendTape;

  /* ---------------- setup ---------------- */
  useEffect(() => {
    setProfile(loadProfile());
    setDailyDone(!!store(`gl-pinball-daily-${todayKey()}`));
    setTouch(window.matchMedia("(pointer: coarse)").matches);
    run.current.reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    for (const m of ["idle", "happy", "win", "nervous", "lost"] as const) {
      const im = new Image();
      im.src = `/hop/${m}.webp`;
      imgs.current[m] = im;
    }
    const deep = takeDailyLink();
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      begin("race");
      void table.join(code.toUpperCase());
    } else begin(deep ? "daily" : "medium");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---------------- game events → sound, Hops, effects ---------------- */
  const toStage = (x: number, y: number) => {
    const cv = canvas.current?.getBoundingClientRect();
    const st = stage.current?.getBoundingClientRect();
    if (!cv || !st) return { x: 0, y: 0 };
    const k = cv.width / TW;
    return { x: cv.left - st.left + x * k, y: cv.top - st.top + y * k };
  };
  const bigShake = () => {
    if (run.current.reduced) return;
    setShake(true);
    setTimeout(() => setShake(false), 420);
  };
  const popup = (
    x: number,
    y: number,
    text: string,
    big = false,
    color?: string,
  ) => {
    fx.current.popups.push({ x, y, text, t0: performance.now(), big, color });
    if (fx.current.popups.length > 14) fx.current.popups.shift();
  };
  const cheer = (m: Fx["hopMood"]) => {
    fx.current.hopAt = performance.now();
    fx.current.hopMood = m;
  };

  const onEvents = (evs: Ev[]) => {
    const st = g.current;
    const now = performance.now();
    const F = fx.current;
    const h = t.hop;
    for (const e of evs) {
      switch (e.k) {
        case "flip":
          pinSfx.flipper();
          haptic(5);
          break;
        case "bump":
          F.bump[e.i ?? 0] = now;
          pinSfx.bumper(e.i ?? 0);
          haptic(8);
          popup(e.x, e.y - 26, `+${e.v}`);
          if (Math.random() < 0.15) say("happy", pick(h.bumper));
          break;
        case "sling":
          F.sling[e.i ?? 0] = now;
          pinSfx.sling();
          break;
        case "bay":
          F.bay[e.i ?? 0] = now;
          pinSfx.bayBumper(e.i ?? 0);
          haptic(6);
          break;
        case "moon":
          F.moon[e.i ?? 0] = now;
          pinSfx.target();
          popup(e.x - 30, e.y, `+${e.v}`);
          break;
        case "moonAll":
          popup(e.x - 60, e.y - 20, "M-O-O-N!", true, "#ffb46b");
          pinSfx.stinger(4);
          say("win", h.moonAll, true);
          cheer("win");
          break;
        case "drop":
          F.drop[e.i ?? 0] = now;
          pinSfx.drop();
          haptic(6);
          {
            const p = toStage(e.x, e.y);
            particles.current?.splash(p.x, p.y, 0.5);
          }
          break;
        case "drops":
          popup(e.x, e.y - 40, `+${e.v}`, true, "#c8f03c");
          pinSfx.stinger(3);
          break;
        case "whirlOpen":
          say("happy", h.whirlOpen, true);
          break;
        case "dropsUp":
          pinSfx.dropsUp();
          break;
        case "kickLit":
          break;
        case "lane":
          F.lane[e.i ?? 0] = now;
          pinSfx.rollover(e.i ?? 0);
          popup(e.x, e.y + 40, `+${e.v}`);
          say("happy", h.lane);
          break;
        case "lanesAll":
          pinSfx.stinger(4);
          break;
        case "mult":
          popup(CX, 220, `×${e.i}`, true, "#ffc93c");
          say("win", h.mult(e.i ?? 2), true);
          cheer("happy");
          break;
        case "skill":
          popup(e.x, e.y + 50, `+${e.v}`, true, "#ffc93c");
          pinSfx.fanfare(false);
          say("win", h.skill, true);
          cheer("win");
          break;
        case "spin":
          F.spin = now;
          F.spinN = e.i ?? 1;
          pinSfx.spinner(e.i ?? 1);
          break;
        case "lock":
          F.whirl = now;
          pinSfx.whirlIn();
          popup(e.x, e.y - 34, `+${e.v}`);
          say("happy", h.lock(e.i ?? 1), true);
          break;
        case "whirl":
          F.whirl = now;
          pinSfx.whirlIn();
          popup(e.x, e.y - 34, `+${e.v}`);
          break;
        case "kickOut":
          pinSfx.kickOut();
          break;
        case "scoopIn":
          pinSfx.drop();
          haptic(8);
          break;
        case "scoopOut":
          pinSfx.kickOut();
          break;
        case "shot":
          F.shot[e.i ?? 0] = now;
          pinSfx.shot(e.i ?? 0);
          haptic(10);
          popup(e.i ? 400 : 175, e.i ? 360 : 470, `+${e.v}`, true, e.i ? "#ffb46b" : "#c8f03c");
          say("happy", e.i ? h.rampLight : h.rampBay);
          break;
        case "mission":
          popup(CX, 440, t.missions[e.i ?? 0], true, "#c8f03c");
          particles.current?.fireworks();
          pinSfx.fanfare(true);
          haptic([30, 30, 60]);
          say("win", h.mission(t.missions[e.i ?? 0]), true);
          cheer("win");
          break;
        case "mStart":
          if ((e.i ?? 0) === 5) setTimeout(() => say("happy", h.final, true), 1600);
          else if (st.tick > 10) setTimeout(() => say("think", h.next(t.missions[e.i ?? 0]), true), 1600);
          break;
        case "finalAgain":
          say("think", h.finalAgain, true);
          break;
        case "finalShot":
          popup(e.x, e.y - 40, `+${e.v}`, true, "#ffb46b");
          break;
        case "multiball":
          F.whirl = now;
          popup(CX, 380, t.dmd.multiball, true, "#c8f03c");
          pinSfx.multiball();
          haptic([30, 30, 60]);
          say("win", h.multiball, true);
          cheer("win");
          bigShake();
          break;
        case "jackpot":
          F.whirl = now;
          popup(CX, 360, `${t.dmd.jackpot}!`, true, "#ffc93c");
          particles.current?.fireworks();
          pinSfx.fanfare(true);
          haptic([40, 30, 80]);
          say("win", h.jackpot, true);
          cheer("win");
          bigShake();
          break;
        case "jpLit":
          say("happy", h.jpLit, true);
          break;
        case "orbit":
          F.shot[2] = now;
          pinSfx.shot(2);
          popup(e.x + 40, e.y + 20, `+${e.v}`);
          say("happy", h.orbit);
          break;
        case "combo":
          popup(CX, 380, h.combo(e.i ?? 2), true, "#1fd1c1");
          pinSfx.stinger(Math.min(5, 1 + (e.i ?? 2)));
          say("happy", h.combo(e.i ?? 2), true);
          cheer("happy");
          break;
        case "kickback":
          pinSfx.kickback();
          haptic(20);
          say("happy", h.kickback, true);
          break;
        case "launch":
          pinSfx.launch(e.v ?? 0.5);
          haptic(12);
          if (!run.current.raceOn || Math.random() < 0.5)
            say("happy", pick(h.launch));
          break;
        case "saved":
          pinSfx.saved();
          say("happy", h.saved, true);
          cheer("happy");
          break;
        case "whack":
          haptic(4);
          break;
        case "thud":
          pinSfx.flipperDown();
          break;
        case "drain": {
          const p = toStage(Math.min(e.x, LANE.x0 - 10), TH - 6);
          particles.current?.splash(p.x, p.y, 1.2);
          if ((e.i ?? 0) === 0) {
            pinSfx.drain();
            haptic([50, 30, 90]);
            say("lost", pick(h.drain), true);
            cheer("lost");
            bigShake();
            // a gentle tip once the groan has been read (not in a race, and not after the last ball)
            if (run.current.mode !== "race" && !st.over) {
              const tip = h.tips[(st.ballNo - 1) % h.tips.length];
              setTimeout(() => say("think", tip, true), 1800);
            }
          } else pinSfx.flipperDown();
          break;
        }
        case "bonus":
          if ((e.v ?? 0) > 0)
            popup(
              CX,
              420,
              `+${(e.v ?? 0).toLocaleString(locale)}`,
              true,
              "#ffffff",
            );
          break;
        case "newBall":
          if (st.left === 1) say("nervous", h.lastBall, true);
          else say("idle", h.newBall(e.i ?? 1, RULES[st.mode].balls), true);
          break;
        case "over":
          pinSfx.over();
          gameOver();
          break;
      }
    }
  };
  const eventsRef = useRef(onEvents);
  eventsRef.current = onEvents;

  /* ---------------- the end ---------------- */
  const gameOver = () => {
    const r = run.current;
    const st = g.current;
    r.status = "over";
    setStatus("over");
    syncHud();
    if (r.mode === "race") {
      r.raceOn = false;
      sendRef.current(true);
      say("think", t.race.waiting, true);
      return;
    }
    if (r.recorded) return;
    r.recorded = true;
    const m = r.mode;
    const thresholds = STARS[ENGINE[m]];
    const stars = thresholds.filter((x) => st.score >= x).length;
    const prev = store<number>(bestKey(m)) ?? 0;
    // a game coached by "Teach me" is practice: no best score, no leaderboard, no daily
    const practice = r.coached;
    const newBest = !practice && st.score > prev;
    if (newBest) {
      store(bestKey(m), st.score);
      setBest(st.score);
    }
    const firstDaily =
      m === "daily" && !practice && !store(`gl-pinball-daily-${todayKey()}`);
    if (m === "daily" && !practice) {
      store(`gl-pinball-daily-${todayKey()}`, 1);
      setDailyDone(true);
    }
    const p = profile ?? loadProfile();
    const res = recordGame(p, {
      won: stars > 0,
      score: st.score,
      difficulty: `pinball-${ENGINE[m]}`,
      daily: firstDaily ? todayKey() : null,
      practice,
    });
    setProfile({ ...p });
    say(
      stars > 0 ? "win" : "lost",
      practice ? t.teach.practice : t.overBody,
      true,
    );
    if (stars >= 2) particles.current?.fireworks();
    setTimeout(
      () =>
        setEnd({
          result: stars > 0 ? "won" : "lost",
          title: t.over,
          body: practice ? `${t.overBody} ${t.teach.practice}` : t.overBody,
          stars,
          cells: [
            { label: c.score, value: st.score.toLocaleString(locale) },
            { label: t.jackpots, value: String(st.jackpots) },
            {
              label: t.bestCombo,
              value: st.bestCombo > 1 ? `×${st.bestCombo}` : "–",
            },
            {
              label: c.best,
              value: (practice
                ? prev
                : Math.max(prev, st.score)
              ).toLocaleString(locale),
            },
          ],
          xp: res.xpGained,
          hats: res.newHats,
          leveled: res.leveledUp,
          newBest,
          primary: {
            label: c.playAgain,
            onClick: () => begin(m === "daily" ? "medium" : m),
          },
        }),
      1100,
    );
  };

  /* ---------------- the loop ---------------- */
  useEffect(() => {
    let raf = 0;
    const r = run.current;
    r.last = performance.now();
    let hudAt = 0;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const cv = canvas.current;
      if (!cv) return;
      const st = g.current;
      // plunger pull grows while Space is held
      if (r.pulling && r.pullFrom)
        fx.current.pull = Math.min(1, (now - r.pullFrom) / PULL_MS);
      // the plunger ratchets as it's pulled
      {
        const step = Math.floor(fx.current.pull * 12);
        if (step > r.ratchet) pinSfx.ratchet(fx.current.pull);
        r.ratchet = step;
      }
      const live = r.status === "play" && (r.mode !== "race" || r.raceOn);
      // the ball rolling (the fastest ball on the playfield), and busier music in multiball
      {
        let sp = 0;
        if (live)
          for (const b of st.balls)
            if (!b.held && !b.scoop && b.x < LANE.x0) sp = Math.max(sp, Math.sqrt(b.vx * b.vx + b.vy * b.vy));
        rolling(sp);
        setMusicIntensity(st.multiball ? 1 : 0);
      }
      if (live) {
        r.acc +=
          Math.min(0.1, (now - r.last) / 1000) * (r.teach ? TEACH_SPEED : 1);
        let n = 0;
        const evs: Ev[] = [];
        while (r.acc >= 1 / HZ && n < 40 && !st.over) {
          r.acc -= 1 / HZ;
          n++;
          const bits = r.keyBits | r.touchBits;
          const launch = r.launch;
          r.launch = 0;
          if (r.mode === "race") {
            const tick = st.tick + 1;
            if (bits !== r.logBits) {
              r.log += tapeToken(tick - r.logAt, bitsCode(bits));
              r.logAt = tick;
              r.logBits = bits;
            }
            if (launch) {
              r.log += tapeToken(tick - r.logAt, launchCode(launch));
              r.logAt = tick;
            }
          }
          step(st, bits, launch);
          if (st.ev.length) {
            evs.push(...st.ev);
            st.ev.length = 0;
          }
        }
        if (evs.length) eventsRef.current(evs);
        if (r.mode === "race" && r.raceOn && now - r.sentAt > SEND_MS)
          sendRef.current();
      }
      r.last = now;
      if (now - hudAt > 120) {
        hudAt = now;
        syncHud();
      }
      if (r.teach && now - r.aimAt > 150) {
        r.aimAt = now;
        coachRef.current();
      }
      // draw
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const W = cv.clientWidth;
      if (!W) return;
      const H = Math.round((W * TH) / TW);
      const pw = Math.round(W * dpr);
      const ph = Math.round(H * dpr);
      if (cv.width !== pw || cv.height !== ph) {
        cv.width = pw;
        cv.height = ph;
      }
      const ctx = cv.getContext("2d");
      if (!ctx) return;
      const k = (W / TW) * dpr;
      const key = `${pw}`;
      const layer = staticLayer.current;
      if (layer.key !== key || !layer.c) {
        const off = document.createElement("canvas");
        off.width = pw;
        off.height = ph;
        const oc = off.getContext("2d");
        if (oc) {
          oc.setTransform(k, 0, 0, k, 0, 0);
          drawStatic(oc);
        }
        layer.c = off;
        layer.key = key;
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(layer.c, 0, 0);
      ctx.setTransform(k, 0, 0, k, 0, 0);
      drawDynamic(
        ctx,
        st,
        fx.current,
        now,
        imgs.current,
        canLaunch(st) && r.status === "play",
        logoRef.current,
      );
      if (r.teach && r.aim && !st.over && !canLaunch(st))
        drawTeach(
          ctx,
          r.aim,
          now,
          flipNow(st, r.aim),
          t.teach.flip,
        );
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [syncHud, t.teach.flip]);

  /* pinball's own music while this screen is open; the shared lake music comes back after */
  useEffect(() => {
    setMusicTrack(pinballMusic);
    return () => {
      setMusicTrack(null);
      stopRolling();
    };
  }, []);

  /* ---------------- Teach me ---------------- */
  /** Work out Hops' next shot; a new one is said out loud (not too often). */
  const refreshCoach = () => {
    const r = run.current;
    const st = g.current;
    if (!r.teach || st.over) {
      r.aim = null;
      return;
    }
    r.aim = coach(st);
    if (!r.aim) return;
    const key = `${r.aim.goal}-${r.aim.f}`;
    const now = performance.now();
    if (key !== r.aimKey && now - r.tipAt > TIP_MS) {
      r.aimKey = key;
      r.tipAt = now;
      const text = t.teach.goal(r.aim.goal, r.aim.f);
      setLesson(text);
      say("think", text, true);
    }
  };
  const coachRef = useRef(refreshCoach);
  coachRef.current = refreshCoach;
  const toggleTeach = () => {
    unlock();
    const r = run.current;
    const on = !r.teach;
    r.teach = on;
    setTeachOn(on);
    if (on) {
      // once a game has been coached, its score is practice
      r.coached = true;
      r.aimKey = "";
      r.tipAt = performance.now();
      setLesson(t.teach.hello);
      say("think", t.teach.hello, true);
      // tracing the shots takes a moment the first time: do it after this click has painted
      setTimeout(() => coachRef.current(), 30);
    } else {
      r.aim = null;
      setLesson(null);
    }
    haptic(4);
  };

  /* ---------------- controls ---------------- */
  const pause = useCallback(() => {
    const r = run.current;
    if (r.mode === "race" || r.status !== "play") return;
    r.status = "paused";
    r.keyBits = 0;
    r.touchBits = 0;
    setStatus("paused");
  }, []);
  const resume = useCallback(() => {
    const r = run.current;
    if (r.mode === "race" || r.status !== "paused") return;
    unlock();
    r.status = "play";
    r.last = performance.now();
    r.acc = 0;
    setStatus("play");
  }, []);
  /** Bring the whole table into view the first time it's played (it's taller than the screen above it). */
  const fitted = useRef(false);
  const fitView = () => {
    if (fitted.current || embedded) return;
    fitted.current = true;
    const cv = canvas.current?.getBoundingClientRect();
    if (!cv) return;
    // whatever is fixed along the bottom edge (the phone tab bar) covers part of the screen
    let bottom = window.innerHeight;
    for (const el of document.elementsFromPoint(
      window.innerWidth / 2,
      window.innerHeight - 2,
    )) {
      if (getComputedStyle(el).position === "fixed")
        bottom = Math.min(bottom, el.getBoundingClientRect().top);
    }
    const by = cv.bottom - (bottom - 8);
    const top = cv.top - 8;
    const dy = by > 0 ? Math.min(by, top) : top < 0 ? top : 0;
    if (Math.abs(dy) > 4)
      window.scrollBy({
        top: dy,
        behavior: run.current.reduced ? "auto" : "smooth",
      });
  };
  const doLaunch = (pull: number) => {
    const r = run.current;
    fx.current.pull = 0;
    r.pulling = false;
    if (!canLaunch(g.current) || r.status !== "play") return;
    r.launch = Math.max(1, Math.round(pull * 20));
  };

  // keyboard
  useEffect(() => {
    const LEFT = new Set(["ArrowLeft", "z", "Z", "ShiftLeft", "a", "A"]);
    const RIGHT = new Set([
      "ArrowRight",
      "m",
      "M",
      "ShiftRight",
      "/",
      "l",
      "L",
    ]);
    const PLUNGE = new Set([" ", "ArrowDown", "Enter"]);
    const keyOf = (e: KeyboardEvent) => (e.key === "Shift" ? e.code : e.key);
    const skip = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      return (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        (tag === "BUTTON" && (e.key === " " || e.key === "Enter"))
      );
    };
    const down = (e: KeyboardEvent) => {
      if (skip(e) || e.metaKey || e.ctrlKey || e.altKey) return;
      const r = run.current;
      const k = keyOf(e);
      if (k === "p" || k === "P" || k === "Escape") {
        if (r.status === "play") pause();
        else resume();
        return;
      }
      if (LEFT.has(k) || RIGHT.has(k) || PLUNGE.has(k)) e.preventDefault();
      else return;
      if (r.status === "paused" && r.mode !== "race") resume();
      unlock();
      if (!e.repeat) fitView();
      if (LEFT.has(k)) r.keyBits |= 1;
      else if (RIGHT.has(k)) r.keyBits |= 2;
      else if (!e.repeat && canLaunch(g.current)) {
        r.pulling = true;
        r.pullFrom = performance.now();
      }
    };
    const up = (e: KeyboardEvent) => {
      const r = run.current;
      const k = keyOf(e);
      if (LEFT.has(k)) r.keyBits &= ~1;
      else if (RIGHT.has(k)) r.keyBits &= ~2;
      else if (PLUNGE.has(k) && r.pulling) {
        e.preventDefault();
        doLaunch(Math.min(1, (performance.now() - r.pullFrom) / PULL_MS));
      }
    };
    const blur = () => {
      run.current.keyBits = 0;
      run.current.touchBits = 0;
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", blur);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", blur);
    };
    // fitView and doLaunch only read refs
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pause, resume]);

  // pause when the tab is hidden (a race keeps its clock, so it doesn't pause)
  useEffect(() => {
    const onVis = () => {
      if (document.hidden) pause();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, [pause]);

  // touch and mouse: left or right half flips; dragging down (or pressing the shooter lane) pulls the plunger
  const tableXY = (e: RPointerEvent) => {
    const rect = canvas.current!.getBoundingClientRect();
    const k = TW / rect.width;
    return {
      x: (e.clientX - rect.left) * k,
      y: (e.clientY - rect.top) * k,
      h: rect.height,
    };
  };
  // which thumb pads are held (for lighting them up): the left pad, and the right pad as flipper or plunger
  const padBitsNow = () => {
    let b = 0;
    pointers.current.forEach((p) => {
      if (p.pad === 0) b |= 1;
      if (p.pad === 1) b |= 2;
    });
    return b;
  };
  const touchBitsNow = () => {
    let b = 0;
    pointers.current.forEach((p) => {
      if (p.side >= 0) b |= 1 << p.side;
    });
    return b;
  };
  const onDown = (e: RPointerEvent, pad?: 0 | 1) => {
    const r = run.current;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    unlock();
    if (r.status === "paused" && r.mode !== "race") {
      resume();
      return;
    }
    if (r.status !== "play") return;
    e.currentTarget.setPointerCapture(e.pointerId);
    fitView();
    const p = tableXY(e);
    const lane = canLaunch(g.current) && p.x > LANE.x0 - 14 && p.y > 500;
    // a thumb pad (phones in full screen) is its own side; the right pad is the plunger while a ball waits
    const side =
      pad !== undefined ? (pad === 1 && canLaunch(g.current) ? -1 : pad) : lane ? -1 : p.x < TW / 2 ? 0 : 1;
    pointers.current.set(e.pointerId, { side, pad, x0: e.clientX, y0: e.clientY });
    if (side < 0) {
      r.pulling = true;
      r.pullFrom = 0;
      fx.current.pull = 0;
    }
    r.touchBits = touchBitsNow();
    setPadsDown(padBitsNow());
  };
  const onMove = (e: RPointerEvent) => {
    const r = run.current;
    const p = pointers.current.get(e.pointerId);
    if (!p) return;
    const dy = e.clientY - p.y0;
    const dx = e.clientX - p.x0;
    const rect = canvas.current!.getBoundingClientRect();
    if (p.side >= 0 && canLaunch(g.current) && dy > 14 && dy > Math.abs(dx)) {
      // a drag down turns this finger into the plunger
      p.side = -1;
      r.pulling = true;
      r.pullFrom = 0;
      r.touchBits = touchBitsNow();
    }
    if (p.side < 0)
      fx.current.pull = Math.max(0, Math.min(1, dy / (rect.height * 0.22)));
  };
  const onUp = (e: RPointerEvent) => {
    const r = run.current;
    const p = pointers.current.get(e.pointerId);
    if (!p) return;
    pointers.current.delete(e.pointerId);
    r.touchBits = touchBitsNow();
    setPadsDown(padBitsNow());
    if (p.side < 0) {
      const pull = fx.current.pull;
      // a tap on the shooter lane launches with a good medium pull
      doLaunch(pull < 0.06 ? 0.8 : pull);
    }
  };
  const onCancel = (e: RPointerEvent) => {
    pointers.current.delete(e.pointerId);
    run.current.touchBits = touchBitsNow();
    setPadsDown(padBitsNow());
    if (run.current.pulling && !run.current.pullFrom) {
      run.current.pulling = false;
      fx.current.pull = 0;
    }
  };

  // test hook: only when a test sets window.__GL_TEST__ before the page loads
  useEffect(() => {
    const w = window as unknown as {
      __GL_TEST__?: boolean;
      __pinball?: () => unknown;
    };
    if (!w.__GL_TEST__) return;
    w.__pinball = () => {
      const st = g.current;
      return {
        teach: run.current.teach,
        coached: run.current.coached,
        aim: run.current.aim && {
          goal: run.current.aim.goal,
          f: run.current.aim.f,
          spot: run.current.aim.spot,
        },
        tick: st.tick,
        score: st.score,
        over: st.over,
        left: st.left,
        balls: st.balls.map((b) => ({ x: b.x, y: b.y, vx: b.vx, vy: b.vy })),
        canLaunch: canLaunch(st),
        status: run.current.status,
        log: run.current.log.length,
        fb: st.fb,
      };
    };
  }, []);

  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "daily", label: c.daily, daily: true, done: dailyDone },
    ...onlineMode(table, embedded, "race", o.race),
  ];
  const hideTable = race && (counting || table.phase !== "live");
  const topScore = Math.max(
    1,
    ...(view?.race?.scores ?? []).map((x) => x ?? 0),
  );

  return (
    <GameShell
      locale={locale}
      scene="tictactoe"
      modes={modes}
      mode={mode}
      onMode={(m) => {
        if (race && m !== "race") table.leave();
        if (m === "race") table.setProblem(null);
        if (m === "daily" && dailyDone)
          setTimeout(() => say("think", t.dailyDone, true), 60);
        begin(m as Mode);
      }}
      stats={
        <>
          <Stat label={c.score} hot={hud.mult > 1}>
            <StarIcon />
            <b>
              <span className={s.scoreFull}>{hud.score.toLocaleString(locale)}</span>
              <span className={s.scoreShort} aria-hidden="true">
                {shortScore(hud.score, locale)}
              </span>
            </b>
          </Stat>
          <Stat label={t.ball}>
            <span className={s.ballIcon} aria-hidden="true" />
            <b>
              {hud.multiball ? "MB" : `${Math.min(hud.ball, hud.of)}/${hud.of}`}
            </b>
          </Stat>
          {hud.mult > 1 && (
            <span className={s.multStat}>
              <Stat label="×" hot>
                <b>×{hud.mult}</b>
              </Stat>
            </span>
          )}
          {!race && (
            <span className={s.fsBtns}>
              <button
                type="button"
                className={s.fsBtn}
                onClick={() => (status === "play" ? pause() : resume())}
                disabled={status === "over"}
                aria-label={status === "paused" ? t.resume : t.pause}
              >
                {status === "paused" ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4 L20 12 L7 20Z" fill="currentColor" /></svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="4" width="5" height="16" rx="1.5" fill="currentColor" /><rect x="14" y="4" width="5" height="16" rx="1.5" fill="currentColor" /></svg>
                )}
              </button>
              <button type="button" className={s.fsBtn} onClick={() => begin(mode)} aria-label={c.newGame}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 12 a8 8 0 1 1 -2.4 -5.7" /><path d="M20 4 V9 H15" /></svg>
              </button>
            </span>
          )}
          {!race && (
            <Stat label={c.best}>
              <span aria-hidden="true">🏆</span>
              <b>
                {(teachOn ? best : Math.max(best, hud.score)).toLocaleString(
                  locale,
                )}
              </b>
            </Stat>
          )}
        </>
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      shake={shake}
      progress={race ? Math.round((hud.score / topScore) * 100) : undefined}
      end={race ? raceEnd : end}
      help={race ? t.race.help : touch ? t.helpTouch : t.help}
      lesson={race || !teachOn ? null : lesson}
      teach={!race ? { onClick: toggleTeach, on: teachOn, disabled: status === "over" } : null}
      overlay={
        race && !raceEnd ? (
          table.phase !== "live" ? (
            <OnlineOverlay table={table} locale={locale} game="pinball" />
          ) : (
            <RaceCountdown table={table} locale={locale} game="pinball" />
          )
        ) : undefined
      }
      below={
        race ? (
          <div className={s.raceBox}>
            <RaceStrip table={table} locale={locale} />
            <OnlineBar table={table} locale={locale} showTurn={false} />
          </div>
        ) : (
          <div className={`${sh.controls} ${s.fsHide}`}>
                        <button
              type="button"
              className={`${sh.btn} ${s.ctl}`}
              onClick={() => (status === "play" ? pause() : resume())}
              disabled={status === "over"}
            >
              {status === "paused" ? `▶ ${t.resume}` : `❚❚ ${t.pause}`}
            </button>
            <button data-newgame
              type="button"
              className={`${sh.btn} ${s.ctl}`}
              onClick={() => begin(mode)}
            >
              {c.newGame}
            </button>
          </div>
        )
      }
    >
      <div className={s.tableWrap}>
      <div className={s.mission} aria-live="polite">
        <b>
          {t.missionLabel} {hud.mission + 1}/6
        </b>
        <span>{t.missions[hud.mission]}</span>
        <span className={s.missionProg}>
          {hud.mProg}/{MISSION_GOAL[MISSIONS[hud.mission]]}
        </span>
      </div>
      <div
        className={s.field}
        style={hideTable ? { filter: "blur(8px)" } : undefined}
        aria-hidden={hideTable || undefined}
      >
        <canvas
          ref={canvas}
          className={s.canvas}
          tabIndex={0}
          aria-label={t.coachTitle}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onCancel}
          onContextMenu={(e) => e.preventDefault()}
        />
        {status === "paused" && !race && (
          <button type="button" className={s.startHint} onClick={resume}>
            ▶ {t.resume}
          </button>
        )}
        {status === "play" && hud.launch && (
          <span className={s.launchHint} aria-hidden="true">
            {touch ? t.launchTouch : t.launchKeys}
          </span>
        )}
      </div>
      {/* thumb pads under the table (phones in full screen): your thumbs stay off the flippers */}
      <div className={s.pads} aria-hidden="true">
        {([0, 1] as const).map((side) => (
          <div
            key={side}
            className={`${s.pad} ${padsDown & (1 << side) ? s.padOn : ""}`}
            onPointerDown={(e) => onDown(e, side)}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onCancel}
            onContextMenu={(e) => e.preventDefault()}
          >
            <svg viewBox="0 0 120 60" className={side ? s.padFlipR : undefined}>
              <circle cx="60" cy="30" r="27" className={s.padRing} />
              <path d="M30 22 L94 36 a5 5 0 0 1 -1 9 L30 40 a9 9 0 0 1 0 -18Z" className={s.padBat} />
              <circle cx="30" cy="31" r="4" fill="#F2F8EC" />
            </svg>
            {side === 1 && hud.launch && <span className={s.padHint}>↓ {t.padPull}</span>}
          </div>
        ))}
      </div>
      </div>
      {race && (
        <EmoteBubble
          key={emote?.key}
          text={emote?.text ?? null}
          mine={!!emote?.mine}
        />
      )}
      <Particles ref={particles} />
    </GameShell>
  );
}
