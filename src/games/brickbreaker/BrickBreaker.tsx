"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as RPointerEvent,
} from "react";
import type { Locale } from "@/lib/i18n";
import { useTableSize } from "../cards/useTableSize";
import { dailyNumber, todayKey } from "../minesweeper/engine";
import { GameShell, Stat, StarIcon, type EndCard } from "../shared/GameShell";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { PixelText, useClassic } from "../shared/Classic";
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
  BALL_R,
  BH,
  BW,
  H,
  LIFE_BONUS,
  PADDLE_H,
  PADDLE_Y,
  POWERS,
  TICK,
  TUNE,
  W,
  WATER_Y,
  aimFor,
  dailyLevel,
  hasStuck,
  hashStr,
  launch,
  left,
  levelSeed,
  movePaddle,
  newState,
  raceCourse,
  tick,
  type Aim,
  type Brick,
  type Diff,
  type Kind,
  type Power,
  type State,
} from "./engine";
import { LEVELS, type LevelDef } from "./levels";
import { brickStrings, brickTeach } from "./strings";
import s from "./brickbreaker.module.css";
import { useSponsorLogoImage } from "../shared/SponsorContext";
import { drawLogoBadge } from "../shared/sponsorDraw";

type Mode = "easy" | "medium" | "hard" | "daily" | "race";
type Status = "ready" | "playing" | "paused" | "over";
/** A batch entry the race table replays: brick broken, life lost, next level. */
type RaceEv = [0, number, number] | [1] | [2];
type RaceMine = {
  lv: number;
  broken: number[];
  lives: number;
  score: number;
  combo: number;
  n: number;
};
const ASPECT = H / W;
const FX_MAX = { wide: 14, multi: 1, slow: 10, sticky: 12, laser: 8 } as const;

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
  `gl-brick-best-${m === "daily" ? `daily-${todayKey()}` : m}`;
const pick = <T,>(l: readonly T[]) => l[Math.floor(Math.random() * l.length)];
const diffOf = (m: Mode): Diff => (m === "easy" || m === "hard" ? m : "medium");

/* ---------- colours ---------- */
const SHELL = [
  ["#FF9DBE", "#E0457B", "#A82A5A"],
  ["#FFE08A", "#F5B523", "#B67A0C"],
  ["#C8F07A", "#7CC63C", "#3F7F1C"],
  ["#9BEBFA", "#33B9DD", "#17708F"],
  ["#D6C6FF", "#9A7BF0", "#5E43B3"],
  ["#FFB48A", "#FF7A3D", "#B8481A"],
];
const CLASSIC_ROWS = [
  "#d0463b",
  "#d07a2e",
  "#c4a52a",
  "#3faa4c",
  "#3a7fd0",
  "#9b4fd0",
];
const POWER_COL: Record<Power, string> = {
  wide: "#FFC93C",
  multi: "#FF7AA8",
  slow: "#5FD8F0",
  sticky: "#C8F53B",
  laser: "#7CFF6B",
};

type Shard = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  size: number;
  color: string;
  rot: number;
  vr: number;
};
type Pop = {
  x: number;
  y: number;
  text: string;
  life: number;
  big: boolean;
  color: string;
};

export function BrickBreaker({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const t = brickStrings[locale];
  const tt = brickTeach[locale];
  const [teachOn, setTeachOn] = useState(false);
  const [lesson, setLesson] = useState<string | null>(null);
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<Mode>("medium");
  const race = mode === "race";
  const [status, setStatus] = useState<Status>("ready");
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [levelNo, setLevelNo] = useState(1);
  const [levelCount, setLevelCount] = useState(5);
  const [best, setBest] = useState(0);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.start[0]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [raceEnd, setRaceEnd] = useState<EndCard | null>(null);
  const [shake, setShake] = useState(false);
  const [dailyDone, setDailyDone] = useState(false);
  const [desk, setDesk] = useState(false);
  const [emote, setEmote] = useState<{
    text: string;
    mine: boolean;
    key: number;
  } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [classic, toggleClassic] = useClassic("brickbreaker");
  const classicRef = useRef(false);
  // the sponsor's logo on the golden shells (gamelake.com only); sprites redraw by key when it arrives
  const sponsorLogo = useSponsorLogoImage();
  const logoRef = useRef<HTMLImageElement | null>(null);
  logoRef.current = sponsorLogo;
  useEffect(() => {
    classicRef.current = classic;
  }, [classic]);

  const wrap = useRef<HTMLDivElement>(null);
  const size = useTableSize(wrap, true);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const water = useRef<HTMLImageElement | null>(null);

  /** Everything the frame loop touches lives here, so it never waits on React. */
  const g = useRef({
    st: null as State | null,
    mode: "medium" as Mode,
    status: "ready" as Status,
    levels: LEVELS.medium as LevelDef[],
    idx: 0,
    runSeed: 1,
    acc: 0,
    last: 0,
    keys: { left: false, right: false },
    keyV: 0,
    prevX: W / 2,
    /** A level was cleared; the next one loads at this time (ms). */
    nextAt: 0,
    banner: "",
    bannerT: 0,
    shake: 0,
    squash: 0,
    trail: [] as { x: number; y: number }[],
    shards: [] as Shard[],
    pops: [] as Pop[],
    quipAt: 0,
    finished: false,
    continued: false,
    /** "Teach me" is on; `coached`: it was on at some point this run, so the run is practice. */
    teach: false,
    coached: false,
    aim: null as Aim | null,
    aimAt: 0,
    aimBrick: -1,
    lessonAt: 0,
    // race
    raceN: 0,
    racePending: [] as RaceEv[],
    raceSentAt: 0,
    raceRound: 0,
    raceSeed: 0,
  });
  const reduced = useRef(false);
  const drag = useRef<{
    id: number;
    x: number;
    moved: number;
    mouse: boolean;
  } | null>(null);

  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
    g.current.quipAt = performance.now();
  }, []);

  /** Push React's copy of the numbers shown in the stats bar. */
  const syncHud = () => {
    const st = g.current.st;
    if (!st) return;
    setScore(st.score);
    setLives(st.lives);
  };

  /** Start level `idx` of the current run (keeping lives and score when carrying on). */
  const loadLevel = (idx: number, keep: boolean) => {
    const gg = g.current;
    const prev = gg.st;
    const diff = diffOf(gg.mode);
    gg.idx = idx;
    gg.st = newState(
      diff,
      gg.levels[idx],
      levelSeed(gg.runSeed, idx),
      keep && prev ? prev.lives : undefined,
      keep && prev ? prev.score : 0,
    );
    if (prev && keep) gg.st.paddle.x = prev.paddle.x;
    gg.st.pace = gg.teach ? 0.8 : 1;
    gg.trail = [];
    gg.banner =
      gg.mode === "daily"
        ? c.dailyTitle(dailyNumber())
        : t.levelOf(idx + 1, gg.levels.length);
    gg.bannerT = 1.6;
    setLevelNo(idx + 1);
    setLevelCount(gg.levels.length);
    syncHud();
  };

  const setStat = (v: Status) => {
    g.current.status = v;
    setStatus(v);
  };

  const begin = useCallback(
    (m: Mode, fromLevel = 0) => {
      const gg = g.current;
      gg.mode = m;
      gg.finished = false;
      gg.continued = fromLevel > 0;
      gg.coached = gg.teach && m !== "race";
      gg.aim = null;
      gg.aimBrick = -1;
      gg.nextAt = 0;
      gg.shards = [];
      gg.pops = [];
      gg.racePending = [];
      setMode(m);
      setEnd(null);
      setRaceEnd(null);
      if (m === "race") {
        gg.teach = false;
        setTeachOn(false);
        setLesson(null);
        // an empty lake until the table hands out the seed
        gg.levels = [];
        gg.st = null;
        gg.raceRound = 0;
        setStat("over");
        say("idle", t.race.intro);
        return;
      }
      if (m === "daily") {
        gg.levels = [dailyLevel(hashStr(`brickbreaker-${todayKey()}`))];
        gg.runSeed = hashStr(`brickbreaker-drops-${todayKey()}`);
      } else {
        gg.levels = LEVELS[m];
        gg.runSeed = Math.floor(Math.random() * 2 ** 31);
      }
      loadLevel(fromLevel, false);
      setBest(store<number>(bestKey(m)) ?? 0);
      setStat("ready");
      say(
        "idle",
        m === "daily" ? c.dailyTitle(dailyNumber()) : pick(t.hop.start),
      );
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [say, t, c],
  );
  const beginRef = useRef(begin);
  beginRef.current = begin;

  // ---- race: one seed, the same course of levels for everyone; the table keeps the score ----------
  const onReply = useRef<(d: unknown) => void>(() => {});
  const table = useTable({
    game: "brickbreaker",
    locale,
    onNoOpponent: () => {
      beginRef.current("medium");
      setTimeout(() => say("happy", o.hopSits), 80);
    },
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (!mine) sfx.pop(4);
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
    onReply: (d) => onReply.current(d),
  });
  onReply.current = (d) => {
    // the table and this browser disagree (lost connection mid-batch): line up with the table's count
    const sync = (d as { sync?: RaceMine } | null)?.sync;
    if (sync) {
      g.current.raceN = sync.n;
      g.current.racePending = [];
    }
  };
  const round = useOnlineRound({
    table,
    locale,
    game: "brickbreaker",
    active: race,
    profile,
    setProfile,
    setEnd: setRaceEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
  });
  const view = round.view;
  const clock = useRaceClock(table, race);
  const counting = clock.counting;
  const racePub = clock.race?.pub as { seed: number } | undefined;
  const raceLive = round.live && !counting;
  const raceLiveRef = useRef(false);
  raceLiveRef.current = race && raceLive;

  const flushRace = (force = false) => {
    const gg = g.current;
    if (gg.mode !== "race" || !gg.racePending.length) return;
    const now = performance.now();
    if (!force && now - gg.raceSentAt < 1000) return;
    const e = gg.racePending;
    gg.racePending = [];
    gg.raceSentAt = now;
    table.send({ t: "race", d: { n: gg.raceN, e } });
    gg.raceN += e.length;
  };
  const flushRef = useRef(flushRace);
  flushRef.current = flushRace;

  // a new race round (or back after a reload): the course from the seed, and where the table has us
  useEffect(() => {
    if (!race || !racePub || !view || view.round === g.current.raceRound)
      return;
    const gg = g.current;
    gg.raceRound = view.round;
    gg.raceSeed = racePub.seed;
    gg.runSeed = racePub.seed;
    gg.levels = raceCourse(racePub.seed);
    const mine = view.race?.mine as RaceMine | undefined;
    gg.raceN = mine?.n ?? 0;
    gg.racePending = [];
    gg.finished = false;
    const lv = Math.min(gg.levels.length - 1, mine?.lv ?? 0);
    gg.st = null;
    loadLevel(lv, false);
    const st = gg.st as State | null;
    if (st && mine) {
      st.lives = mine.lives;
      st.score = mine.score;
      for (const i of mine.broken) {
        const b = st.bricks[i];
        if (b && b.alive) {
          b.alive = false;
          st.broken++;
        }
      }
    }
    syncHud();
    const out = !!mine && mine.lives <= 0;
    setStat(view.status === "playing" && !out ? "playing" : "over");
    say("think", o.getReady);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, view?.round, racePub]);
  useEffect(() => {
    if (race && view?.status === "over") {
      flushRef.current(true);
      setStat("over");
    }
  }, [race, view?.status]);
  useEffect(() => {
    if (race && table.phase !== "live" && g.current.raceRound !== 0)
      beginRef.current("race");
  }, [race, table.phase]);
  const wasCounting = useRef(false);
  useEffect(() => {
    if (
      wasCounting.current &&
      !counting &&
      race &&
      view?.status === "playing"
    ) {
      say("happy", o.go);
      sfx.flag();
    }
    wasCounting.current = counting;
  }, [counting, race, view?.status, say, o.go]);

  // ---- setup ----------------------------------------------------------------------------------------
  useEffect(() => {
    reduced.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    setDesk(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
    setProfile(loadProfile());
    setDailyDone(!!store(`gl-brick-daily-${todayKey()}`));
    const img = new Image();
    img.src = "/scenes/snake-water.webp";
    water.current = img;
    const deep = takeDailyLink();
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      begin("race");
      void table.join(code.toUpperCase());
    } else begin(deep ? "daily" : "medium");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---- the end of a run ------------------------------------------------------------------------------
  const finish = (won: boolean) => {
    const gg = g.current;
    const st = gg.st;
    if (!st || gg.finished) return;
    gg.finished = true;
    setStat("over");
    const m = gg.mode;
    if (won) st.score += LIFE_BONUS * st.lives;
    syncHud();
    const practice = gg.continued || gg.coached;
    const prevBest = store<number>(bestKey(m)) ?? 0;
    const newBest = !practice && st.score > prevBest;
    if (newBest) {
      store(bestKey(m), st.score);
      setBest(st.score);
    }
    const p = profile ?? loadProfile();
    const daily = m === "daily" ? todayKey() : null;
    const r = recordGame(p, {
      won,
      score: st.score,
      difficulty: `brickbreaker-${diffOf(m)}`,
      daily,
      practice,
      secs: Math.round(st.t),
    });
    setProfile({ ...p });
    if (daily) {
      store(`gl-brick-daily-${daily}`, 1);
      setDailyDone(true);
    }
    const full = TUNE[st.diff].lives;
    const stars = won ? (st.lives >= full ? 3 : st.lives >= 2 ? 2 : 1) : 0;
    if (won) {
      sfx.win();
      haptic([20, 40, 20, 40, 60]);
      if (!classicRef.current) particles.current?.fireworks();
      say("win", t.hop.win);
    } else {
      sfx.boom();
      say("lost", t.hop.lose);
    }
    const reached = gg.idx + 1;
    setTimeout(
      () =>
        setEnd({
          result: won ? "won" : "lost",
          title: won
            ? m === "daily"
              ? t.dailyWin
              : t.winTitle
            : m === "daily"
              ? t.dailyLose
              : t.loseTitle,
          body: gg.coached
            ? `${won ? t.winBody : t.loseBody} ${tt.practice}`
            : won
              ? t.winBody
              : t.loseBody,
          stars,
          cells: [
            { label: c.score, value: st.score.toLocaleString(locale) },
            m === "daily"
              ? { label: t.bestCombo, value: `×${st.bestCombo}` }
              : { label: t.level, value: `${reached}/${gg.levels.length}` },
            {
              label: c.best,
              value: Math.max(prevBest, practice ? 0 : st.score).toLocaleString(
                locale,
              ),
            },
          ],
          xp: r.xpGained,
          hats: r.newHats,
          leveled: r.leveledUp,
          newBest,
          primary: {
            label: c.playAgain,
            onClick: () => begin(m === "daily" ? "medium" : m),
          },
          secondary:
            !won && m !== "daily" && gg.idx > 0
              ? {
                  label: t.continueFrom(reached),
                  onClick: () => begin(m, gg.idx),
                }
              : undefined,
        }),
      won ? 1100 : 800,
    );
  };
  const finishRef = useRef(finish);
  finishRef.current = finish;

  // ---- game events: sound, juice, Hops ---------------------------------------------------------------
  const onEvents = (st: State) => {
    const gg = g.current;
    const fxOn = !classicRef.current;
    const few = reduced.current;
    const now = performance.now();
    const quiet = now - gg.quipAt < 2200;
    for (const e of st.events) {
      switch (e.t) {
        case "brick": {
          if (e.broke) {
            if (gg.mode === "race") gg.racePending.push([0, e.i, e.combo]);
            if (e.kind === "ice") sfx.cascade(6);
            else sfx.pop(Math.min(12, e.combo + (e.kind === "stone" ? -2 : 0)));
            haptic(e.combo >= 6 ? 12 : 6);
            if (fxOn) {
              const cols = colorsOf(e.kind, e.color);
              const n = few ? 4 : e.kind === "ice" ? 12 : 9;
              for (let k = 0; k < n; k++) {
                const a = Math.random() * Math.PI * 2;
                const v = 30 + Math.random() * 70;
                gg.shards.push({
                  x: e.x,
                  y: e.y,
                  vx: Math.cos(a) * v,
                  vy: Math.sin(a) * v - 30,
                  life: 0,
                  max: 0.5 + Math.random() * 0.4,
                  size: 1.6 + Math.random() * 2.2,
                  color: cols[k % cols.length],
                  rot: Math.random() * 6,
                  vr: (Math.random() - 0.5) * 12,
                });
              }
              gg.pops.push({
                x: e.x,
                y: e.y,
                text: `+${e.points}`,
                life: 0,
                big: false,
                color: "#FFFFFF",
              });
              if (e.combo >= 4 && e.combo % 3 === 1) {
                gg.pops.push({
                  x: W / 2,
                  y: H * 0.55,
                  text: t.combo(Math.min(5, 1 + Math.floor((e.combo - 1) / 3))),
                  life: 0,
                  big: true,
                  color: "#C8F53B",
                });
                if (!few) gg.shake = Math.max(gg.shake, 0.12);
              }
            }
            if (e.combo >= 6 && !quiet) say("happy", pick(t.hop.combo));
          } else {
            sfx.snap();
            haptic(4);
          }
          break;
        }
        case "rock":
          sfx.tap();
          break;
        case "paddle":
          sfx.pop(-5);
          gg.squash = 1;
          break;
        case "catch":
          sfx.flag();
          haptic([8, 20, 8]);
          if (fxOn)
            gg.pops.push({
              x: e.x,
              y: PADDLE_Y - 10,
              text: t.power[e.kind],
              life: 0,
              big: false,
              color: POWER_COL[e.kind],
            });
          say("happy", t.hop.catch(t.power[e.kind]));
          break;
        case "miss":
          sfx.unflag();
          if (fxOn) splashAt(e.x, 0.5);
          if (!quiet) say("nervous", pick(t.hop.splash));
          break;
        case "splash":
          if (fxOn) splashAt(e.x, 1.1);
          break;
        case "life":
          if (gg.mode === "race") {
            gg.racePending.push([1]);
            flushRef.current(true);
          }
          sfx.boom();
          haptic([60, 40, 120]);
          if (!few) {
            setShake(true);
            setTimeout(() => setShake(false), 450);
          }
          if (e.lives > 0)
            say("nervous", e.lives === 1 ? t.hop.lastLife : pick(t.hop.lost));
          break;
        case "nudge":
          break;
        case "clear":
          break;
        default:
          break;
      }
    }
    st.events.length = 0;
  };

  const splashAt = (x: number, strength: number) => {
    const cv = canvas.current?.getBoundingClientRect();
    const sg = stage.current?.getBoundingClientRect();
    if (!cv || !sg) return;
    const k = cv.width / W;
    particles.current?.splash(
      cv.left - sg.left + x * k,
      cv.top - sg.top + WATER_Y * k,
      strength,
    );
  };

  /** After a clear: next level, end of the run, or (race) next level of the course. */
  const afterClear = () => {
    const gg = g.current;
    const st = gg.st;
    if (!st) return;
    if (gg.mode === "race") {
      gg.racePending.push([2]);
      flushRef.current(true);
    }
    const last = gg.idx >= gg.levels.length - 1;
    if (last && gg.mode !== "race") return finishRef.current(true);
    if (last) {
      setStat("over");
      say("happy", t.race.out);
      return;
    }
    loadLevel(gg.idx + 1, true);
  };

  // ---- the frame loop ------------------------------------------------------------------------------
  const sprites = useRef<{
    scale: number;
    classic: boolean;
    map: Map<string, HTMLCanvasElement>;
    bg: HTMLCanvasElement | null;
    withImg: boolean;
  }>({
    scale: 0,
    classic: false,
    map: new Map(),
    bg: null,
    withImg: false,
  });

  useEffect(() => {
    let raf = 0;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const gg = g.current;
      const cv = canvas.current;
      const st = gg.st;
      const dt = Math.min(0.05, Math.max(0, (now - (gg.last || now)) / 1000));
      gg.last = now;
      if (!cv) return;

      const playing =
        gg.status === "playing" &&
        !!st &&
        (gg.mode !== "race" || raceLiveRef.current);
      if (playing && st) {
        // keyboard: the log glides, speeding up while the key is held
        const dir = (gg.keys.right ? 1 : 0) - (gg.keys.left ? 1 : 0);
        gg.keyV = dir ? Math.min(330, Math.max(170, gg.keyV + 900 * dt)) : 0;
        if (dir) movePaddle(st, st.paddle.x + dir * gg.keyV * dt);
        st.paddle.vx =
          st.paddle.vx * 0.7 +
          ((st.paddle.x - gg.prevX) / Math.max(dt, 0.001)) * 0.3;
        gg.prevX = st.paddle.x;
        if (gg.nextAt) {
          if (now >= gg.nextAt) {
            gg.nextAt = 0;
            afterClearRef.current();
          }
        } else {
          gg.acc += dt;
          let n = 0;
          while (gg.acc >= TICK && n < 12) {
            gg.acc -= TICK;
            n++;
            tick(st);
            if (st.cleared || st.over) break;
          }
          if (st.events.length) {
            onEventsRef.current(st);
            syncHudRef.current();
          }
          syncScoreThrottled(st);
          if (st.cleared && !gg.nextAt) {
            gg.acc = 0;
            gg.nextAt = now + 1400;
            gg.banner = t.cleared(gg.idx + 1);
            gg.bannerT = 1.4;
            sfx.win();
            say("win", pick(t.hop.clear));
            if (!classicRef.current) particles.current?.fireworks();
            syncHudRef.current();
          } else if (st.over) {
            syncHudRef.current();
            if (gg.mode === "race") {
              setStat("over");
              flushRef.current(true);
              say("lost", t.race.out);
            } else finishRef.current(false);
          } else if (!gg.nextAt) {
            const l = left(st);
            if (l > 0 && l <= 3 && performance.now() - gg.quipAt > 5000)
              say("think", t.hop.few(l));
          }
          flushRef.current(false);
          if (gg.teach && !gg.nextAt && now - gg.aimAt > 120) {
            gg.aimAt = now;
            gg.aim = aimFor(st);
            if (
              gg.aim &&
              gg.aim.brick !== gg.aimBrick &&
              now - gg.lessonAt > 1500
            ) {
              gg.aimBrick = gg.aim.brick;
              gg.lessonAt = now;
              teachSayRef.current(gg.aim, st);
            }
          }
        }
      }

      // ---- draw ----
      const dpr = Math.min(2.5, window.devicePixelRatio || 1);
      const cw = cv.clientWidth;
      if (!cw) return;
      const k = cw / W;
      const pw = Math.round(cw * dpr);
      const ph = Math.round(cw * ASPECT * dpr);
      if (cv.width !== pw || cv.height !== ph) {
        cv.width = pw;
        cv.height = ph;
      }
      const ctx = cv.getContext("2d")!;
      const cls = classicRef.current;
      const sp = sprites.current;
      if (sp.scale !== k * dpr || sp.classic !== cls) {
        sp.scale = k * dpr;
        sp.classic = cls;
        sp.map.clear();
        sp.bg = null;
      }
      // (drawn again once the water texture has loaded)
      const imgReady =
        !!water.current?.complete && !!water.current.naturalWidth;
      if (!sp.bg || (imgReady && !sp.withImg && !cls)) {
        sp.bg = makeBg(pw, ph, k * dpr, cls, water.current);
        sp.withImg = imgReady;
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(sp.bg, 0, 0);

      // screen shake (light, and never with reduced motion)
      gg.shake = Math.max(0, gg.shake - dt);
      const sx =
        gg.shake > 0 && !reduced.current
          ? (Math.random() - 0.5) * 3 * k * dpr
          : 0;
      const sy =
        gg.shake > 0 && !reduced.current
          ? (Math.random() - 0.5) * 3 * k * dpr
          : 0;
      ctx.setTransform(k * dpr, 0, 0, k * dpr, sx, sy);

      if (!cls) drawWaves(ctx, now);
      if (st) {
        for (const b of st.bricks)
          if (b.alive) drawBrick(ctx, sp.map, b, k * dpr, cls, logoRef.current);
        if (gg.teach && gg.aim && gg.status !== "over")
          drawAim(ctx, st, gg.aim, now, cls);
        if (cls) drawClassicField(ctx, st, now);
        else drawLakeField(ctx, st, gg, now, dt, reduced.current);
      }
      // banner
      if (gg.bannerT > 0) {
        gg.bannerT -= dt;
        const a = Math.min(1, gg.bannerT * 2);
        ctx.save();
        ctx.globalAlpha = a;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = cls
          ? "bold 15px ui-monospace, monospace"
          : "800 17px var(--font-display, system-ui)";
        ctx.lineWidth = 4;
        ctx.strokeStyle = cls ? "#000" : "rgba(6,30,40,0.75)";
        ctx.fillStyle = cls ? "#fff" : "#FFF8EA";
        ctx.strokeText(gg.banner, W / 2, H * 0.44);
        ctx.fillText(gg.banner, W / 2, H * 0.44);
        ctx.restore();
      }
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onEventsRef = useRef(onEvents);
  onEventsRef.current = onEvents;
  const afterClearRef = useRef(afterClear);
  afterClearRef.current = afterClear;
  const syncHudRef = useRef(syncHud);
  syncHudRef.current = syncHud;
  const lastHud = useRef(0);
  const syncScoreThrottled = (st: State) => {
    const now = performance.now();
    if (now - lastHud.current < 120) return;
    lastHud.current = now;
    setScore((v) => (v === st.score ? v : st.score));
  };

  // ---- input -------------------------------------------------------------------------------------
  const startPlay = () => {
    unlock();
    const gg = g.current;
    if (gg.mode === "race") return;
    if (gg.status === "ready" || gg.status === "paused") {
      setStat("playing");
      gg.last = performance.now();
      gg.acc = 0;
    }
  };
  const doLaunch = () => {
    const st = g.current.st;
    if (!st || g.current.status !== "playing") return;
    if (hasStuck(st) && launch(st)) sfx.tap();
  };
  /** Hops says, in one sentence, where to catch the pearl and which brick it will hit. */
  const teachSay = (a: Aim, st: State) => {
    const spot =
      tt.spots[
        a.u <= -0.7 ? 0 : a.u <= -0.25 ? 1 : a.u < 0.25 ? 2 : a.u < 0.7 ? 3 : 4
      ];
    const b = st.bricks[a.brick];
    const name =
      b.kind === "gold"
        ? tt.bricks.gold
        : b.kind === "stone"
          ? tt.bricks.stone
          : b.kind === "ice"
            ? tt.bricks.ice
            : tt.bricks.shell;
    const text = tt.aim(spot, name);
    setLesson(text);
    say("think", text);
  };
  const teachSayRef = useRef(teachSay);
  teachSayRef.current = teachSay;
  const toggleTeach = () => {
    unlock();
    const gg = g.current;
    if (gg.mode === "race") return;
    const on = !gg.teach;
    gg.teach = on;
    setTeachOn(on);
    if (gg.st) gg.st.pace = on ? 0.8 : 1;
    gg.aim = null;
    gg.aimBrick = -1;
    if (on) {
      // once a run has been coached, it's practice
      gg.coached = true;
      setLesson(tt.hello);
      say("think", tt.hello);
    } else setLesson(null);
    haptic(4);
  };
  const togglePause = () => {
    const gg = g.current;
    if (gg.mode === "race") return;
    if (gg.status === "playing") setStat("paused");
    else if (gg.status === "paused" || gg.status === "ready") startPlay();
  };

  const toWorldX = (clientX: number) => {
    const r = canvas.current?.getBoundingClientRect();
    if (!r) return W / 2;
    return ((clientX - r.left) / r.width) * W;
  };
  const onDown = (e: RPointerEvent) => {
    const gg = g.current;
    if (gg.status === "over" || !gg.st) return;
    const mouse = e.pointerType === "mouse";
    drag.current = { id: e.pointerId, x: e.clientX, moved: 0, mouse };
    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {
      /* not capturable */
    }
    if (gg.status !== "playing") startPlay();
    if (mouse) movePaddle(gg.st, toWorldX(e.clientX));
  };
  const onMove = (e: RPointerEvent) => {
    const gg = g.current;
    const st = gg.st;
    if (!st || gg.status !== "playing") return;
    const d = drag.current;
    if (e.pointerType === "mouse") {
      // the mouse steers the log directly, pressed or not
      movePaddle(st, toWorldX(e.clientX));
      return;
    }
    if (!d || d.id !== e.pointerId) return;
    const r = canvas.current?.getBoundingClientRect();
    const k = r ? r.width / W : 1;
    const dx = (e.clientX - d.x) / k;
    d.x = e.clientX;
    d.moved += Math.abs(dx);
    // drag anywhere: the log follows the finger's movement, a touch faster so short drags cover the lake
    movePaddle(st, st.paddle.x + dx * 1.25);
  };
  const onUp = (e: RPointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    doLaunch();
  };

  useEffect(() => {
    const isInput = (el: EventTarget | null) => {
      const tag = (el as HTMLElement | null)?.tagName;
      return tag === "INPUT" || tag === "TEXTAREA";
    };
    const down = (e: KeyboardEvent) => {
      if (isInput(e.target)) return;
      const gg = g.current;
      const k = e.key;
      if (
        k === "ArrowLeft" ||
        k === "a" ||
        k === "A" ||
        k === "q" ||
        k === "Q"
      ) {
        gg.keys.left = true;
        if (gg.status === "ready" || gg.status === "paused") startPlay();
        e.preventDefault();
      } else if (k === "ArrowRight" || k === "d" || k === "D") {
        gg.keys.right = true;
        if (gg.status === "ready" || gg.status === "paused") startPlay();
        e.preventDefault();
      } else if (k === " " || k === "ArrowUp" || k === "Enter") {
        if ((e.target as HTMLElement)?.tagName === "BUTTON" && k !== " ")
          return;
        if (gg.status === "over") return;
        e.preventDefault();
        if (gg.status !== "playing") startPlay();
        doLaunch();
      } else if (k === "p" || k === "P" || k === "Escape") {
        togglePause();
      }
    };
    const up = (e: KeyboardEvent) => {
      const gg = g.current;
      if (
        e.key === "ArrowLeft" ||
        e.key === "a" ||
        e.key === "A" ||
        e.key === "q" ||
        e.key === "Q"
      )
        gg.keys.left = false;
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D")
        gg.keys.right = false;
    };
    const blur = () => {
      g.current.keys.left = false;
      g.current.keys.right = false;
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", blur);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", blur);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // pause when the tab is hidden
  useEffect(() => {
    const onVis = () => {
      const gg = g.current;
      if (document.hidden && gg.status === "playing" && gg.mode !== "race")
        setStat("paused");
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
     
  }, []);

  // test hook: only when a test sets window.__GL_TEST__ before the page loads
  useEffect(() => {
    const w = window as unknown as {
      __GL_TEST__?: boolean;
      __bb?: () => unknown;
      __bbLeave?: (n: number) => void;
    };
    if (!w.__GL_TEST__) return;
    w.__bb = () => {
      const gg = g.current;
      const st = gg.st;
      return {
        status: gg.status,
        mode: gg.mode,
        idx: gg.idx,
        levels: gg.levels.length,
        score: st?.score,
        lives: st?.lives,
        left: st ? left(st) : null,
        balls: st?.balls.map((b) => ({
          x: b.x,
          y: b.y,
          dx: b.dx,
          dy: b.dy,
          stuck: b.stuck,
        })),
        paddle: st?.paddle,
        bricks: st?.bricks
          .filter((b) => b.alive && b.kind !== "rock")
          .map((b) => ({ x: b.x + BW / 2, y: b.y + BH / 2 })),
      };
    };
    // "Teach me": Hops' current suggestion
    (w as { __bbAim?: () => unknown }).__bbAim = () => {
      const gg = g.current;
      const b = gg.st?.balls.find((x) => x.stuck === null && x.dy > 0);
      return gg.aim ? { paddleX: gg.aim.paddleX, brick: gg.aim.brick, ballY: b?.y ?? 0 } : null;
    };
    // leave only `n` breakable bricks in the current level (to reach the end screen quickly in tests)
    w.__bbLeave = (n) => {
      const st = g.current.st;
      if (!st) return;
      const alive = st.bricks.filter((b) => b.alive && b.kind !== "rock");
      for (const b of alive.slice(0, Math.max(0, alive.length - n))) {
        b.alive = false;
        st.broken++;
      }
    };
  }, []);

  /* ---------- layout ---------- */
  const phone = size.w > 0 && size.w < 560;
  // phones: the field fills what's left above the tab bar (Pause sits in the stats row there)
  const avail = size.avail - (phone ? (race ? 560 : 456) : race ? 520 : 450);
  const fieldW = Math.max(
    240,
    Math.floor(Math.min(size.w - (phone ? 0 : 8), 480, avail / ASPECT)),
  );
  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "daily", label: c.daily, daily: true, done: dailyDone },
    ...onlineMode(table, embedded, "race", o.race),
  ];
  const hideField = race && (counting || table.phase !== "live");
  const topScore = Math.max(
    1,
    ...(view?.race?.scores ?? []).map((x) => x ?? 0),
  );

  return (
    <GameShell
      locale={locale}
      scene="minesweeper"
      modes={modes}
      mode={mode}
      onMode={(m) => {
        if (race && m !== "race") table.leave();
        if (m === "race") table.setProblem(null);
        begin(m as Mode);
      }}
      stats={
        <>
          {!phone && (
            <Stat label={t.level}>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                aria-hidden="true"
              >
                <rect x="3" y="4" width="8" height="5" rx="1.5" />
                <rect x="13" y="4" width="8" height="5" rx="1.5" />
                <rect x="8" y="11" width="8" height="5" rx="1.5" />
                <path d="M6 21 H18" strokeLinecap="round" />
              </svg>
              <b>{mode === "daily" ? "1/1" : `${levelNo}/${levelCount}`}</b>
            </Stat>
          )}
          <Stat label={t.lives}>
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="8" fill="currentColor" opacity="0.9" />
              <circle cx="9.5" cy="9.5" r="2.4" fill="#fff" opacity="0.8" />
            </svg>
            <b>{lives}</b>
          </Stat>
          <Stat label={c.score} hot={score > 0}>
            <StarIcon />
            <b>{score.toLocaleString(locale)}</b>
          </Stat>
          {!race && !phone && (
            <Stat label={c.best}>
              <span aria-hidden="true">🏆</span>
              <b>{Math.max(best, 0).toLocaleString(locale)}</b>
            </Stat>
          )}
          
          {!race && phone && (
            <button
              type="button"
              className={`${sh.btn} ${s.pauseBtn}`}
              onClick={togglePause}
              disabled={status === "over"}
              aria-label={status === "playing" ? t.pause : t.resume}
              title={status === "playing" ? t.pause : t.resume}
            >
              {status === "playing" ? "❚❚" : "▶"}
            </button>
          )}
        </>
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      shake={shake}
      progress={
        race
          ? Math.round(
              (((view?.race?.scores?.[view.you] ?? 0) as number) / topScore) *
                100,
            )
          : undefined
      }
      end={race ? raceEnd : end}
      help={race ? t.race.help : t.help}
      lesson={!race && teachOn ? lesson : null}
      teach={!race ? { onClick: toggleTeach, on: teachOn } : null}
      overlay={
        race && !raceEnd ? (
          table.phase !== "live" ? (
            <OnlineOverlay table={table} locale={locale} game="brickbreaker" />
          ) : (
            <RaceCountdown table={table} locale={locale} game="brickbreaker" />
          )
        ) : undefined
      }
      classic={{ on: classic, onToggle: toggleClassic, bg: "#1b1b1b" }}
      below={
        race ? (
          <div className={s.raceBox}>
            <RaceStrip table={table} locale={locale} />
            <OnlineBar table={table} locale={locale} showTurn={false} />
          </div>
        ) : phone ? undefined : (
          <div className={sh.controls}>
                        <button
              type="button"
              className={`${sh.btn} ${s.ctl}`}
              onClick={togglePause}
              disabled={status === "over"}
            >
              {status === "playing" ? `❚❚ ${t.pause}` : `▶ ${t.resume}`}
            </button>
            <button
              type="button"
              className={`${sh.btn} ${s.ctl}`}
              onClick={() => begin(mode === "daily" ? "daily" : mode)}
            >
              {c.newGame}
            </button>
          </div>
        )
      }
    >
      <div
        ref={wrap}
        className={s.wrap}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={() => (drag.current = null)}
        style={hideField ? { filter: "blur(8px)" } : undefined}
        aria-hidden={hideField || undefined}
      >
        <div
          className={`${s.field} ${classic ? s.classic : ""}`}
          style={{ width: fieldW }}
        >
          {classic && (
            <div className={s.head} aria-hidden="true">
              <PixelText
                text={String(score).padStart(5, "0")}
                className={s.headNum}
              />
              <span className={s.headLives}>
                {Array.from(
                  { length: Math.max(0, Math.min(7, lives)) },
                  (_, i) => (
                    <i key={i} />
                  ),
                )}
              </span>
              <PixelText
                text={String(mode === "daily" ? 1 : levelNo)}
                className={s.headNum}
              />
            </div>
          )}
          <canvas
            ref={canvas}
            className={s.canvas}
            style={{ height: Math.round(fieldW * ASPECT) }}
            aria-label={`${t.level} ${levelNo}`}
            role="img"
          />
          {(status === "ready" || status === "paused") && !race && (
            <button
              type="button"
              className={s.startHint}
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => {
                startPlay();
                if (status === "ready") doLaunch();
              }}
            >
              {status === "paused" ? t.paused : desk ? t.startDesk : t.start}
            </button>
          )}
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

/* ================================== drawing ================================== */

function colorsOf(kind: Kind, color: number): string[] {
  if (kind === "stone") return ["#C9D3D6", "#8E9DA3", "#6E7F86"];
  if (kind === "ice") return ["#FFFFFF", "#CFF6FF", "#8FE3F5"];
  if (kind === "gold") return ["#FFF2B8", "#FFD75E", "#F5A623"];
  return SHELL[color % SHELL.length];
}

/** The playfield behind the bricks, drawn once per size: shallow water, a caustic texture, the deep lake. */
function makeBg(
  pw: number,
  ph: number,
  scale: number,
  classic: boolean,
  img: HTMLImageElement | null,
): HTMLCanvasElement {
  const cv = document.createElement("canvas");
  cv.width = pw;
  cv.height = ph;
  const ctx = cv.getContext("2d")!;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  if (classic) {
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, W, H);
    // grey walls along the top and sides
    ctx.fillStyle = "#8a8a8a";
    ctx.fillRect(0, 0, W, 3);
    ctx.fillRect(0, 0, 2, H);
    ctx.fillRect(W - 2, 0, 2, H);
    return cv;
  }
  const grd = ctx.createLinearGradient(0, 0, 0, H);
  grd.addColorStop(0, "#9AEAEC");
  grd.addColorStop(0.55, "#46C6D2");
  grd.addColorStop(0.9, "#1F9DB4");
  ctx.fillStyle = grd;
  ctx.fillRect(0, 0, W, H);
  if (img && img.complete && img.naturalWidth) {
    // the middle of the pool texture (its corners have lily pads), once over the whole field
    ctx.globalAlpha = 0.38;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const cw = iw * 0.56;
    ctx.drawImage(
      img,
      (iw - cw) / 2,
      ih * 0.13,
      cw,
      Math.min(ih * 0.74, cw * (H / W)),
      0,
      0,
      W,
      H,
    );
    ctx.globalAlpha = 1;
  }
  // soft shade along the side walls
  const side = ctx.createLinearGradient(0, 0, 10, 0);
  side.addColorStop(0, "rgba(6,40,52,0.28)");
  side.addColorStop(1, "rgba(6,40,52,0)");
  ctx.fillStyle = side;
  ctx.fillRect(0, 0, 10, H);
  ctx.save();
  ctx.translate(W, 0);
  ctx.scale(-1, 1);
  ctx.fillRect(0, 0, 10, H);
  ctx.restore();
  // the deep lake under the log
  const deep = ctx.createLinearGradient(0, WATER_Y - 4, 0, H);
  deep.addColorStop(0, "#1786A3");
  deep.addColorStop(1, "#0B4E66");
  ctx.fillStyle = deep;
  ctx.fillRect(0, WATER_Y, W, H - WATER_Y);
  return cv;
}

function drawWaves(ctx: CanvasRenderingContext2D, now: number) {
  ctx.save();
  ctx.strokeStyle = "rgba(255,255,255,0.55)";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  for (let x = 0; x <= W; x += 4) {
    const y = WATER_Y + Math.sin(x / 14 + now / 420) * 1.4;
    if (x === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,0.18)";
  ctx.beginPath();
  for (let x = 0; x <= W; x += 4) {
    const y = WATER_Y + 7 + Math.sin(x / 11 - now / 520) * 1.2;
    if (x === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.restore();
}

function rr(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** One brick as a cached sprite (re-drawn only when its look changes). */
function drawBrick(
  ctx: CanvasRenderingContext2D,
  map: Map<string, HTMLCanvasElement>,
  b: Brick,
  scale: number,
  classic: boolean,
  /** Sponsor logo: the golden shell carries it in place of its pearl (lake look only). */
  logo?: HTMLImageElement | null,
) {
  const withLogo = !classic && b.kind === "gold" && !!logo;
  const key = classic
    ? `c${b.kind}${b.row % 6}${b.hp}`
    : `${b.kind}${b.color}${b.hp}${withLogo ? `|${logo!.src}` : ""}`;
  let spr = map.get(key);
  if (!spr) {
    spr = document.createElement("canvas");
    spr.width = Math.ceil(BW * scale);
    spr.height = Math.ceil(BH * scale);
    const c = spr.getContext("2d")!;
    c.setTransform(scale, 0, 0, scale, 0, 0);
    if (classic) paintClassicBrick(c, b);
    else paintBrick(c, b, withLogo ? logo : null);
    map.set(key, spr);
  }
  ctx.drawImage(spr, b.x, b.y, BW, BH);
  if (b.hit < 0.12) {
    ctx.save();
    ctx.globalAlpha = 0.6 * (1 - b.hit / 0.12);
    ctx.fillStyle = "#fff";
    if (classic) ctx.fillRect(b.x + 1, b.y + 1, BW - 2, BH - 2);
    else {
      rr(ctx, b.x + 1, b.y + 1, BW - 2, BH - 2, 3);
      ctx.fill();
    }
    ctx.restore();
  }
}

function paintClassicBrick(c: CanvasRenderingContext2D, b: Brick) {
  if (b.kind === "rock") {
    c.fillStyle = "#9a9a9a";
    c.fillRect(0.5, 0.5, BW - 1, BH - 1);
    c.fillStyle = "#6a6a6a";
    c.fillRect(0.5, BH - 2.5, BW - 1, 2);
    return;
  }
  c.fillStyle = b.kind === "gold" ? "#e8e8e8" : CLASSIC_ROWS[b.row % 6];
  c.fillRect(0.5, 0.5, BW - 1, BH - 1);
  // tougher bricks show a dark band per hit still needed
  for (let k = 1; k < b.hp; k++) {
    c.fillStyle = "rgba(0,0,0,0.38)";
    c.fillRect(2.5, 1.5 + (k - 1) * 3, BW - 5, 1.5);
  }
}

function paintBrick(c: CanvasRenderingContext2D, b: Brick, logo?: HTMLImageElement | null) {
  const x = 0.6;
  const y = 0.6;
  const w = BW - 1.2;
  const h = BH - 1.2;
  if (b.kind === "rock") {
    c.fillStyle = "#33413D";
    rr(c, x, y + 0.6, w, h, 3.2);
    c.fill();
    c.fillStyle = "#56645F";
    rr(c, x, y, w, h - 0.8, 3.2);
    c.fill();
    c.fillStyle = "#7DB24F";
    rr(c, x + 1, y, w - 2, 2.6, 1.3);
    c.fill();
    c.fillStyle = "rgba(0,0,0,0.2)";
    c.beginPath();
    c.arc(x + 6, y + 6, 1, 0, 7);
    c.arc(x + 13, y + 5, 0.8, 0, 7);
    c.fill();
    return;
  }
  if (b.kind === "stone") {
    c.fillStyle = "#5F6F75";
    rr(c, x, y + 0.7, w, h, 4);
    c.fill();
    const grd = c.createLinearGradient(0, 0, 0, BH);
    grd.addColorStop(0, "#D3DCDF");
    grd.addColorStop(1, "#8E9DA3");
    c.fillStyle = grd;
    rr(c, x, y, w, h - 0.8, 4);
    c.fill();
    c.fillStyle = "rgba(60,75,80,0.35)";
    for (const [px, py] of [
      [5, 4],
      [11, 6],
      [15, 3.5],
      [8, 6.5],
    ]) {
      c.beginPath();
      c.arc(px, py, 0.6, 0, 7);
      c.fill();
    }
    if (b.hp < b.max) {
      c.strokeStyle = "#3D4A4F";
      c.lineWidth = 0.7;
      c.beginPath();
      c.moveTo(7, 0.8);
      c.lineTo(9, 4);
      c.lineTo(8, 6);
      c.lineTo(11, 8.8);
      c.moveTo(9, 4);
      c.lineTo(12, 3);
      c.stroke();
    }
    return;
  }
  if (b.kind === "ice") {
    c.fillStyle = "rgba(120,200,225,0.85)";
    rr(c, x, y + 0.7, w, h, 2);
    c.fill();
    const grd = c.createLinearGradient(0, 0, BW, BH);
    grd.addColorStop(0, "rgba(255,255,255,0.97)");
    grd.addColorStop(1, "rgba(175,235,250,0.92)");
    c.fillStyle = grd;
    rr(c, x, y, w, h - 0.8, 2);
    c.fill();
    c.strokeStyle = "rgba(255,255,255,0.95)";
    c.lineWidth = 1;
    c.beginPath();
    c.moveTo(3, 6.5);
    c.lineTo(6.5, 2.2);
    c.moveTo(6, 7);
    c.lineTo(8.5, 4);
    c.stroke();
    const cracks = b.max - b.hp;
    c.strokeStyle = "rgba(40,120,150,0.75)";
    c.lineWidth = 0.6;
    if (cracks >= 1) {
      c.beginPath();
      c.moveTo(12, 1);
      c.lineTo(13.5, 4.5);
      c.lineTo(12.5, 8.5);
      c.moveTo(13.5, 4.5);
      c.lineTo(17, 5.5);
      c.stroke();
    }
    if (cracks >= 2) {
      c.beginPath();
      c.moveTo(2, 2);
      c.lineTo(5, 5);
      c.lineTo(9, 5.5);
      c.lineTo(10.5, 8.8);
      c.moveTo(5, 5);
      c.lineTo(4, 8.5);
      c.stroke();
    }
    return;
  }
  // shells (and the golden one): a scallop shell lying on its side, with ridges fanning out
  const [light, mid, dark] =
    b.kind === "gold"
      ? ["#FFF3B0", "#FFCC3A", "#C98A10"]
      : SHELL[b.color % SHELL.length];
  c.fillStyle = dark;
  rr(c, x, y + 0.8, w, h, 3.5);
  c.fill();
  const grd = c.createLinearGradient(0, 0, 0, BH);
  grd.addColorStop(0, light);
  grd.addColorStop(0.7, mid);
  c.fillStyle = grd;
  rr(c, x, y, w, h - 0.9, 3.5);
  c.fill();
  c.strokeStyle = dark;
  c.globalAlpha = 0.45;
  c.lineWidth = 0.6;
  c.beginPath();
  for (let k = -2; k <= 2; k++) {
    c.moveTo(BW / 2 + k * 1.2, BH - 1.8);
    c.lineTo(BW / 2 + k * 3.6, 1.6);
  }
  c.stroke();
  c.globalAlpha = 1;
  c.fillStyle = "rgba(255,255,255,0.6)";
  rr(c, 2.4, 1.6, 5, 1.4, 0.7);
  c.fill();
  if (b.kind === "gold" && logo) {
    // the sponsor's logo badge in the golden shell
    drawLogoBadge(c, logo, BW / 2, BH / 2, 3.6, { ring: "#fff3c4" });
  } else if (b.kind === "gold") {
    // a pearl in the golden shell
    const p = c.createRadialGradient(
      BW / 2 - 0.8,
      BH / 2 - 1,
      0.3,
      BW / 2,
      BH / 2,
      2.6,
    );
    p.addColorStop(0, "#FFFFFF");
    p.addColorStop(1, "#E6D6F5");
    c.fillStyle = p;
    c.beginPath();
    c.arc(BW / 2, BH / 2, 2.4, 0, 7);
    c.fill();
  }
}

type G = {
  squash: number;
  trail: { x: number; y: number }[];
  shards: Shard[];
  pops: Pop[];
};

/** Classic look: a flat paddle, square balls, plain capsules. No particles or effects. */
function drawClassicField(
  ctx: CanvasRenderingContext2D,
  st: State,
  now: number,
) {
  const p = st.paddle;
  ctx.fillStyle = st.fx.sticky > 0 ? "#7fd36b" : "#4fb3e8";
  ctx.fillRect(p.x - p.w / 2, PADDLE_Y, p.w, PADDLE_H - 2);
  if (st.fx.laser > 0) {
    ctx.fillStyle = "#e8e8e8";
    ctx.fillRect(p.x - p.w * 0.32 - 1, PADDLE_Y - 3, 2, 3);
    ctx.fillRect(p.x + p.w * 0.32 - 1, PADDLE_Y - 3, 2, 3);
  }
  ctx.fillStyle = "#ffffff";
  for (const s of st.shots) ctx.fillRect(s.x - 0.75, s.y - 4, 1.5, 6);
  for (const b of st.balls)
    ctx.fillRect(
      Math.round(b.x - BALL_R),
      Math.round(b.y - BALL_R),
      BALL_R * 2,
      BALL_R * 2,
    );
  for (const d of st.drops) {
    ctx.fillStyle = CLASSIC_POW[d.kind];
    ctx.fillRect(d.x - 8, d.y - 3.5, 16, 7);
    ctx.fillStyle = "#000";
    drawPixelGlyph(ctx, d.kind, d.x, d.y);
  }
  // power-up timers as small bars along the bottom
  let bx = 4;
  for (const k of POWERS) {
    if (st.fx[k] <= 0) continue;
    ctx.fillStyle = CLASSIC_POW[k];
    ctx.fillRect(bx, H - 6, 22 * (st.fx[k] / FX_MAX[k]), 3);
    bx += 26;
  }
  void now;
}
const CLASSIC_POW: Record<Power, string> = {
  wide: "#d0463b",
  multi: "#3a7fd0",
  slow: "#3faa4c",
  sticky: "#c4a52a",
  laser: "#9b4fd0",
};
const GLYPH: Record<Power, string[]> = {
  wide: ["#...#", "##.##", "#...#"],
  multi: ["#.#.#", ".....", "#.#.#"],
  slow: ["###..", "..#..", "..###"],
  sticky: ["#...#", "#...#", "#####"],
  laser: ["#.#.#", "#.#.#", "#.#.#"],
};
function drawPixelGlyph(
  ctx: CanvasRenderingContext2D,
  k: Power,
  cx: number,
  cy: number,
) {
  const g = GLYPH[k];
  const u = 1.2;
  const x0 = cx - (g[0].length * u) / 2;
  const y0 = cy - (g.length * u) / 2;
  g.forEach((row, r) =>
    [...row].forEach(
      (ch, c) => ch === "#" && ctx.fillRect(x0 + c * u, y0 + r * u, u, u),
    ),
  );
}

/** The lake look: a log, pearls with trails, power-up bubbles, shards and score pops. */
function drawLakeField(
  ctx: CanvasRenderingContext2D,
  st: State,
  gg: G,
  now: number,
  dt: number,
  reduced: boolean,
) {
  const p = st.paddle;
  // power-up bubbles
  for (const d of st.drops)
    drawBubble(ctx, d.kind, d.x + Math.sin(now / 200 + d.id) * 1.2, d.y, now);
  // laser zaps
  for (const s of st.shots) {
    ctx.strokeStyle = "rgba(200,245,59,0.35)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(s.x, s.y + 6);
    ctx.lineTo(s.x, s.y - 2);
    ctx.stroke();
    ctx.strokeStyle = "#F4FFD0";
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }
  // the log (squashes a little when the pearl lands)
  gg.squash = Math.max(0, gg.squash - dt * 7);
  const sq = reduced ? 0 : gg.squash;
  drawLog(
    ctx,
    p.x,
    PADDLE_Y + PADDLE_H / 2,
    p.w * (1 + sq * 0.06),
    PADDLE_H * (1 - sq * 0.22),
    st,
    now,
  );

  // pearls with a soft trail
  const main = st.balls[0];
  if (main && main.stuck === null && !reduced) {
    gg.trail.push({ x: main.x, y: main.y });
    if (gg.trail.length > 7) gg.trail.shift();
  } else gg.trail = [];
  gg.trail.forEach((q, i) => {
    ctx.fillStyle = `rgba(255,255,255,${(0.05 + (i / gg.trail.length) * 0.22).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(q.x, q.y, BALL_R * (0.5 + (i / gg.trail.length) * 0.4), 0, 7);
    ctx.fill();
  });
  for (const b of st.balls) {
    ctx.fillStyle = "rgba(4,40,50,0.25)";
    ctx.beginPath();
    ctx.ellipse(b.x + 1.2, b.y + 2, BALL_R, BALL_R * 0.8, 0, 0, 7);
    ctx.fill();
    const grd = ctx.createRadialGradient(
      b.x - 1.2,
      b.y - 1.4,
      0.3,
      b.x,
      b.y,
      BALL_R * 1.2,
    );
    grd.addColorStop(0, "#FFFFFF");
    grd.addColorStop(0.55, "#F6EDFF");
    grd.addColorStop(1, "#C3B2E2");
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.arc(b.x, b.y, BALL_R, 0, 7);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.95)";
    ctx.beginPath();
    ctx.arc(b.x - 1.1, b.y - 1.3, 0.9, 0, 7);
    ctx.fill();
  }
  // a resting pearl shows where it will go
  const rest = st.balls.find((b) => b.stuck !== null);
  if (rest) {
    const u =
      Math.abs(rest.stuck! / (p.w / 2)) < 0.18 ? 0.28 : rest.stuck! / (p.w / 2);
    const a = Math.max(-1, Math.min(1, u)) * 1.08 * 0.85;
    ctx.save();
    ctx.setLineDash([2, 3]);
    ctx.strokeStyle = `rgba(255,255,255,${(0.55 + 0.25 * Math.sin(now / 180)).toFixed(2)})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(rest.x, rest.y - BALL_R - 1);
    ctx.lineTo(
      rest.x + Math.sin(a) * 26,
      rest.y - BALL_R - 1 - Math.cos(a) * 26,
    );
    ctx.stroke();
    ctx.restore();
  }

  // shards and score pops
  gg.shards = gg.shards.filter((s) => (s.life += dt) < s.max);
  for (const s of gg.shards) {
    s.vy += 260 * dt;
    s.x += s.vx * dt;
    s.y += s.vy * dt;
    s.rot += s.vr * dt;
    ctx.save();
    ctx.globalAlpha = 1 - s.life / s.max;
    ctx.translate(s.x, s.y);
    ctx.rotate(s.rot);
    ctx.fillStyle = s.color;
    ctx.fillRect(-s.size / 2, -s.size / 3, s.size, (s.size * 2) / 3);
    ctx.restore();
  }
  gg.pops = gg.pops.filter((q) => (q.life += dt) < (q.big ? 1.1 : 0.7));
  for (const q of gg.pops) {
    const maxL = q.big ? 1.1 : 0.7;
    ctx.save();
    ctx.globalAlpha = Math.min(1, (1 - q.life / maxL) * 1.6);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const scale = q.big ? 1 + Math.max(0, 0.3 - q.life) * 1.5 : 1;
    ctx.translate(q.x, q.y - q.life * (q.big ? 10 : 22));
    ctx.scale(scale, scale);
    ctx.font = q.big
      ? "800 16px var(--font-display, system-ui)"
      : "800 8px var(--font-display, system-ui)";
    ctx.lineWidth = q.big ? 3.5 : 2.2;
    ctx.strokeStyle = "rgba(6,30,40,0.7)";
    ctx.strokeText(q.text, 0, 0);
    ctx.fillStyle = q.color;
    ctx.fillText(q.text, 0, 0);
    ctx.restore();
  }

  // active power-ups: little bubbles with a draining ring, top right
  let ix = W - 10;
  for (const k of POWERS) {
    if (st.fx[k] <= 0) continue;
    drawBubble(ctx, k, ix, 12, now, 0.8);
    ctx.strokeStyle = "#FFF8EA";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(
      ix,
      12,
      7.5,
      -Math.PI / 2,
      -Math.PI / 2 + Math.PI * 2 * (st.fx[k] / FX_MAX[k]),
    );
    ctx.stroke();
    ix -= 18;
  }
}

function drawLog(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  w: number,
  h: number,
  st: State,
  now: number,
) {
  const x = cx - w / 2;
  const y = cy - h / 2;
  ctx.fillStyle = "rgba(4,40,50,0.28)";
  ctx.beginPath();
  ctx.ellipse(cx + 1.5, cy + h * 0.75, w / 2, h * 0.45, 0, 0, 7);
  ctx.fill();
  const grd = ctx.createLinearGradient(0, y, 0, y + h);
  grd.addColorStop(0, "#C68A4C");
  grd.addColorStop(0.5, "#9A6230");
  grd.addColorStop(1, "#6B3F18");
  ctx.fillStyle = grd;
  rr(ctx, x, y, w, h, h / 2);
  ctx.fill();
  // bark lines
  ctx.strokeStyle = "rgba(70,38,12,0.55)";
  ctx.lineWidth = 0.6;
  ctx.beginPath();
  for (let k = 0; k < 3; k++) {
    const yy = y + h * (0.32 + k * 0.2);
    ctx.moveTo(x + h * 0.8 + k * 3, yy);
    ctx.lineTo(x + w * (0.45 + k * 0.08), yy + 0.3);
  }
  ctx.stroke();
  // cut ends with rings
  for (const ex of [x + h / 2, x + w - h / 2]) {
    ctx.fillStyle = "#E8B97E";
    ctx.beginPath();
    ctx.ellipse(ex, cy, h * 0.32, h * 0.46, 0, 0, 7);
    ctx.fill();
    ctx.strokeStyle = "#B07A40";
    ctx.lineWidth = 0.5;
    ctx.beginPath();
    ctx.ellipse(ex, cy, h * 0.17, h * 0.25, 0, 0, 7);
    ctx.stroke();
  }
  // a little lily pad on top
  ctx.fillStyle = "#6FC653";
  ctx.beginPath();
  ctx.moveTo(cx + w * 0.18, y + 0.5);
  ctx.arc(cx + w * 0.18, y + 0.5, 2.6, 0.5, Math.PI * 2 - 0.2);
  ctx.closePath();
  ctx.fill();
  if (st.fx.sticky > 0) {
    // sticky: lime goo along the top, dripping
    ctx.fillStyle = "rgba(200,245,59,0.9)";
    rr(ctx, x + 2, y - 1, w - 4, 2.4, 1.2);
    ctx.fill();
    for (let k = 0; k < 4; k++) {
      const dx = x + 6 + ((w - 12) * k) / 3;
      const dl = 1.5 + Math.abs(Math.sin(now / 300 + k)) * 2;
      ctx.beginPath();
      ctx.ellipse(dx, y + 1 + dl / 2, 0.9, dl / 2, 0, 0, 7);
      ctx.fill();
    }
  }
  if (st.fx.laser > 0) {
    // laser frog: Hops' little cousin sits on the log
    const fy = y - 3.2;
    ctx.fillStyle = "#3E9A3A";
    ctx.beginPath();
    ctx.ellipse(cx, fy + 1.2, 5.4, 3.6, 0, 0, 7);
    ctx.fill();
    ctx.fillStyle = "#7CD64F";
    ctx.beginPath();
    ctx.ellipse(cx, fy, 5, 3.4, 0, 0, 7);
    ctx.fill();
    for (const s of [-1, 1]) {
      ctx.fillStyle = "#7CD64F";
      ctx.beginPath();
      ctx.arc(cx + s * 2.8, fy - 2.6, 1.8, 0, 7);
      ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.arc(cx + s * 2.8, fy - 2.7, 1.2, 0, 7);
      ctx.fill();
      ctx.fillStyle = "#0A1F2B";
      ctx.beginPath();
      ctx.arc(cx + s * 2.9, fy - 2.6, 0.6, 0, 7);
      ctx.fill();
    }
    // blasters at the zap points
    ctx.fillStyle = "#C8F53B";
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.arc(cx + s * w * 0.32, y - 0.5, 1.4 + 0.4 * Math.sin(now / 90), 0, 7);
      ctx.fill();
    }
  }
}

function drawBubble(
  ctx: CanvasRenderingContext2D,
  k: Power,
  x: number,
  y: number,
  now: number,
  s = 1,
) {
  const r = 6.5 * s;
  ctx.save();
  ctx.translate(x, y);
  const grd = ctx.createRadialGradient(-r * 0.3, -r * 0.35, 0.5, 0, 0, r);
  grd.addColorStop(0, "rgba(255,255,255,0.9)");
  grd.addColorStop(0.6, "rgba(255,255,255,0.35)");
  grd.addColorStop(1, POWER_COL[k]);
  ctx.fillStyle = grd;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, 7);
  ctx.fill();
  ctx.strokeStyle = POWER_COL[k];
  ctx.lineWidth = 1.1;
  ctx.stroke();
  ctx.fillStyle = "#0A3442";
  ctx.strokeStyle = "#0A3442";
  ctx.lineWidth = 1.1 * s;
  ctx.lineCap = "round";
  const u = s;
  if (k === "wide") {
    ctx.beginPath();
    ctx.moveTo(-3.6 * u, 0);
    ctx.lineTo(3.6 * u, 0);
    ctx.moveTo(-2 * u, -1.6 * u);
    ctx.lineTo(-3.6 * u, 0);
    ctx.lineTo(-2 * u, 1.6 * u);
    ctx.moveTo(2 * u, -1.6 * u);
    ctx.lineTo(3.6 * u, 0);
    ctx.lineTo(2 * u, 1.6 * u);
    ctx.stroke();
  } else if (k === "multi") {
    for (const [px, py] of [
      [-2.2, 1.2],
      [2.2, 1.2],
      [0, -2],
    ]) {
      ctx.beginPath();
      ctx.arc(px * u, py * u, 1.4 * u, 0, 7);
      ctx.fill();
    }
  } else if (k === "slow") {
    // a snail shell spiral
    ctx.beginPath();
    for (let a = 0; a < 9; a += 0.3) {
      const rr2 = 0.35 * a * u;
      const px = Math.cos(a) * rr2;
      const py = Math.sin(a) * rr2;
      if (a === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  } else if (k === "sticky") {
    ctx.beginPath();
    ctx.moveTo(-3 * u, -2.6 * u);
    ctx.lineTo(-3 * u, 1 * u);
    ctx.quadraticCurveTo(-3 * u, 3 * u, 0, 3 * u);
    ctx.quadraticCurveTo(3 * u, 3 * u, 3 * u, 1 * u);
    ctx.lineTo(3 * u, -2.6 * u);
    ctx.stroke();
  } else {
    // laser frog face
    ctx.fillStyle = "#3E9A3A";
    ctx.beginPath();
    ctx.ellipse(0, 1 * u, 3.6 * u, 2.4 * u, 0, 0, 7);
    ctx.fill();
    ctx.fillStyle = "#fff";
    for (const sx of [-1.7, 1.7]) {
      ctx.beginPath();
      ctx.arc(sx * u, -1.3 * u, 1.2 * u, 0, 7);
      ctx.fill();
    }
    ctx.fillStyle = "#0A1F2B";
    for (const sx of [-1.7, 1.7]) {
      ctx.beginPath();
      ctx.arc(sx * u, -1.2 * u, 0.55 * u, 0, 7);
      ctx.fill();
    }
  }
  void now;
  ctx.restore();
}

/** "Teach me": the pearl's way down, a faint log where to be, the catch spot, and the line up to the chosen brick. */
function drawAim(
  ctx: CanvasRenderingContext2D,
  st: State,
  a: Aim,
  now: number,
  classic: boolean,
) {
  const lime = classic ? "#e8e8e8" : "#C8F53B";
  const pulse = 0.65 + 0.35 * Math.sin(now / 160);
  ctx.save();
  ctx.lineWidth = 1.1;
  ctx.setLineDash([1.5, 3.5]);
  ctx.lineCap = "round";
  ctx.strokeStyle = classic ? "rgba(232,232,232,0.5)" : "rgba(255,255,255,0.7)";
  ctx.beginPath();
  a.down.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.stroke();
  ctx.strokeStyle = lime;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  a.up.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.stroke();
  ctx.setLineDash([]);
  // the brick it will hit
  const b = st.bricks[a.brick];
  if (b) {
    ctx.strokeStyle = lime;
    ctx.lineWidth = 1.6;
    ctx.globalAlpha = pulse;
    ctx.strokeRect(b.x - 0.5, b.y - 0.5, BW + 1, BH + 1);
    ctx.globalAlpha = 1;
  }
  // where the log should be: a faint outline, and the catch spot on it
  const w = st.paddle.w;
  ctx.strokeStyle = lime;
  ctx.lineWidth = 1;
  ctx.globalAlpha = 0.85;
  ctx.setLineDash([2, 2]);
  rr(ctx, a.paddleX - w / 2, PADDLE_Y, w, PADDLE_H, classic ? 0 : PADDLE_H / 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = lime;
  ctx.beginPath();
  ctx.arc(a.land.x, PADDLE_Y - 0.5, 1.8 + pulse, 0, 7);
  ctx.fill();
  ctx.restore();
}
