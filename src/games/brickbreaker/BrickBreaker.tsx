"use client";

/**
 * Brick Breaker (Sunset Arcade, Nov 2026): endless levels per difficulty with goals, bosses every 10th
 * level, stars and a level map; a Daily level; the online score race. Engine ./engine, levels ./gen,
 * look ./draw, sound ./audio.
 */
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
import { haptic, setMusicIntensity, setMusicTrack, sfx, unlock } from "../shared/sfx";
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
  BAD,
  BH,
  BW,
  H,
  LIFE_BONUS,
  PADDLE_H,
  PADDLE_Y,
  POWERS,
  POWER_S,
  SHIELD_Y,
  TICK,
  W,
  WATER_Y,
  aimFor,
  dailyLevel,
  goalProgress,
  hasStuck,
  hashStr,
  launch,
  left,
  levelSeed,
  movePaddle,
  multOf,
  newState,
  raceCourse,
  tick,
  type Aim,
  type Brick,
  type Diff,
  type GoalKind,
  type State,
} from "./engine";
import { isBoss, makeDaily, makeLevel, starsFor } from "./gen";
import { type LevelDef } from "./levels";
import { brickStrings, brickTeach } from "./strings";
import {
  boomFx,
  breakFx,
  brickColors,
  drawBall,
  drawBoss,
  drawBrickExtras,
  drawCapsule,
  drawGrid,
  drawPaddle,
  drawShield,
  drawTrail,
  makeBackground,
  paintBrick,
  rr,
  stepAndDrawFx,
  type Fx,
} from "./draw";
import { bbSfx, brickMusic } from "./audio";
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
type Hud = { n: number; goal: GoalKind; have: number; need: number; lives: number; max: number; boss: boolean };
const ASPECT = H / W;
/** The Daily switched to the generated levels from this date (so the day it shipped kept its level). */
const NEW_DAILY_FROM = "2026-11-10";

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
const levelKey = (m: Mode) => `gl-brick-level-${m}`;
const starsKey = (m: Mode) => `gl-brick-stars-${m}`;
const pick = <T,>(l: readonly T[]) => l[Math.floor(Math.random() * l.length)];
const diffOf = (m: Mode): Diff => (m === "easy" || m === "hard" ? m : "medium");
const dailyDef = (): LevelDef => {
  const k = todayKey();
  return k >= NEW_DAILY_FROM ? makeDaily(k) : dailyLevel(hashStr(`brickbreaker-${k}`));
};

export function BrickBreaker({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const t = brickStrings[locale];
  const lv = t.lv;
  const tt = brickTeach[locale];
  const [teachOn, setTeachOn] = useState(false);
  const [lesson, setLesson] = useState<string | null>(null);
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<Mode>("medium");
  const race = mode === "race";
  const [status, setStatus] = useState<Status>("ready");
  const [score, setScore] = useState(0);
  const [hud, setHud] = useState<Hud | null>(null);
  const [best, setBest] = useState(0);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.start[0]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [raceEnd, setRaceEnd] = useState<EndCard | null>(null);
  const [shake, setShake] = useState(false);
  const [dailyDone, setDailyDone] = useState(false);
  const [desk, setDesk] = useState(false);
  const [touch, setTouch] = useState(false);
  const [full, setFull] = useState(false);
  const [fullTop, setFullTop] = useState(0);
  const [map, setMap] = useState<{ furthest: number; stars: Record<string, number> } | null>(null);
  const mapList = useRef<HTMLDivElement>(null);
  const [emote, setEmote] = useState<{
    text: string;
    mine: boolean;
    key: number;
  } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // the sponsor's logo on the coin bricks (gamelake.com only); sprites redraw by key when it arrives
  const sponsorLogo = useSponsorLogoImage();
  const logoRef = useRef<HTMLImageElement | null>(null);
  logoRef.current = sponsorLogo;

  const wrap = useRef<HTMLDivElement>(null);
  const size = useTableSize(wrap, true);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);

  /** Everything the frame loop touches lives here, so it never waits on React. */
  const g = useRef({
    st: null as State | null,
    mode: "medium" as Mode,
    status: "ready" as Status,
    levels: [] as LevelDef[],
    idx: 0,
    /** The level number in the level modes (1, 2, …). */
    levelN: 1,
    /** Lives at the start of the level (for the stars). */
    lives0: 3,
    runSeed: 1,
    acc: 0,
    last: 0,
    keys: { left: false, right: false },
    keyV: 0,
    prevX: W / 2,
    /** A level was cleared; what happens next runs at this time (ms). */
    nextAt: 0,
    banner: "",
    bannerSub: "",
    bannerT: 0,
    shake: 0,
    squash: 0,
    trails: [] as { x: number; y: number }[][],
    fx: [] as Fx[],
    quipAt: 0,
    finished: false,
    music: 0,
    burnAt: 0,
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

  /** Push React's copy of the numbers shown in the bar and the stats. */
  const syncHud = () => {
    const gg = g.current;
    const st = gg.st;
    if (!st) return;
    setScore(st.score);
    const [have, need] = goalProgress(st);
    const next: Hud = {
      n: gg.mode === "race" ? gg.idx + 1 : gg.levelN,
      goal: st.goal.kind,
      have,
      need,
      lives: st.lives,
      max: Math.max(st.lives, st.tune.lives),
      boss: st.goal.kind === "boss",
    };
    setHud((h) =>
      h && h.n === next.n && h.goal === next.goal && h.have === next.have && h.need === next.need && h.lives === next.lives && h.max === next.max
        ? h
        : next,
    );
  };

  const goalLine = (st: State) => {
    const gk = st.goal;
    return gk.kind === "turtles"
      ? lv.goalSay.turtles(gk.need)
      : gk.kind === "coins"
        ? lv.goalSay.coins(gk.need)
        : gk.kind === "boss"
          ? lv.goalSay.boss
          : gk.kind === "score"
            ? lv.goalSay.score(gk.need.toLocaleString(locale))
            : lv.goalSay.clear;
  };

  /** Start level `idx` of the current list (keeping lives and score when carrying on, in the race). */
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
    // each level stands on its own (only the race carries lives over and refills one per level)
    if (gg.mode !== "race") gg.st.tune = { ...gg.st.tune, bonusLife: 0 };
    gg.lives0 = gg.st.lives;
    gg.trails = [];
    gg.fx = [];
    gg.banner =
      gg.mode === "daily"
        ? c.dailyTitle(dailyNumber())
        : gg.mode === "race"
          ? t.levelOf(idx + 1, gg.levels.length)
          : lv.levelN(gg.levelN);
    gg.bannerSub = gg.mode === "race" ? "" : gg.st.goal.kind === "boss" ? lv.boss : "";
    gg.bannerT = 1.8;
    syncHud();
  };

  const setStat = (v: Status) => {
    g.current.status = v;
    setStatus(v);
  };

  const begin = useCallback(
    (m: Mode, n?: number) => {
      const gg = g.current;
      gg.mode = m;
      gg.finished = false;
      gg.coached = gg.teach && m !== "race";
      gg.aim = null;
      gg.aimBrick = -1;
      gg.nextAt = 0;
      gg.fx = [];
      gg.racePending = [];
      setMode(m);
      setEnd(null);
      setRaceEnd(null);
      setMap(null);
      if (m === "race") {
        gg.teach = false;
        setTeachOn(false);
        setLesson(null);
        // an empty field until the table hands out the seed
        gg.levels = [];
        gg.st = null;
        gg.raceRound = 0;
        setHud(null);
        setStat("over");
        say("idle", t.race.intro);
        return;
      }
      if (m === "daily") {
        gg.levels = [dailyDef()];
        gg.levelN = 1;
        gg.runSeed = hashStr(`brickbreaker-drops-${todayKey()}`);
      } else {
        const furthest = store<number>(levelKey(m)) ?? 1;
        const lvN = Math.max(1, Math.min(furthest, n ?? furthest));
        gg.levelN = lvN;
        gg.levels = [makeLevel(m, lvN)];
        // drops are fixed per level, so level n plays the same for everyone
        gg.runSeed = hashStr(`brickbreaker-drops-${m}-${lvN}`);
      }
      loadLevel(0, false);
      setBest(store<number>(bestKey(m)) ?? 0);
      setStat("ready");
      const st = gg.st as State | null;
      say("idle", m === "daily" ? c.dailyTitle(dailyNumber()) : st && (gg.levelN > 1 || st.goal.kind !== "clear") ? goalLine(st) : pick(t.hop.start));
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
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setDesk(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
    setTouch(window.matchMedia("(pointer: coarse)").matches);
    setProfile(loadProfile());
    setDailyDone(!!store(`gl-brick-daily-${todayKey()}`));
    const deep = takeDailyLink();
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      begin("race");
      void table.join(code.toUpperCase());
    } else begin(deep ? "daily" : "easy");
    setMusicTrack(brickMusic);
    return () => setMusicTrack(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // full screen: the board grows to the room under the bar
  useEffect(() => {
    const html = document.documentElement;
    const check = () => {
      const on = html.classList.contains("gl-full");
      setFull(on);
      if (on) requestAnimationFrame(() => setFullTop(Math.round(wrap.current?.getBoundingClientRect().top ?? 0)));
    };
    check();
    const mo = new MutationObserver(check);
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("gl-relayout", check);
    return () => {
      mo.disconnect();
      window.removeEventListener("gl-relayout", check);
    };
  }, []);

  // ---- the end of a level (level modes and the Daily) -------------------------------------------------
  const finish = (won: boolean) => {
    const gg = g.current;
    const st = gg.st;
    if (!st || gg.finished) return;
    gg.finished = true;
    setStat("over");
    const m = gg.mode;
    if (won) st.score += LIFE_BONUS * st.lives;
    syncHud();
    const practice = gg.coached;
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
    const stars = starsFor(won, gg.lives0 - st.lives);
    const n = gg.levelN;
    if (won && m !== "daily") {
      // unlock the next level and keep the best stars
      store(levelKey(m), Math.max(store<number>(levelKey(m)) ?? 1, n + 1));
      const all = store<Record<string, number>>(starsKey(m)) ?? {};
      if (!practice && stars > (all[n] ?? 0)) store(starsKey(m), { ...all, [n]: stars });
      else if (practice && !all[n]) store(starsKey(m), { ...all, [n]: 0 });
    }
    if (won) {
      bbSfx.clear();
      haptic([20, 40, 20, 40, 60]);
      particles.current?.fireworks();
      say("win", pick(t.hop.clear));
    } else {
      bbSfx.lose();
      say("lost", t.hop.lose);
    }
    setTimeout(
      () =>
        setEnd({
          result: won ? "won" : "lost",
          title: m === "daily" ? (won ? t.dailyWin : t.dailyLose) : won ? lv.doneTitle(n) : lv.outTitle,
          body: `${won ? (m === "daily" ? lv.starsHelp : `${lv.doneBody} ${lv.starsHelp}`) : lv.outBody}${gg.coached ? ` ${tt.practice}` : ""}`,
          stars,
          cells: [
            { label: c.score, value: st.score.toLocaleString(locale) },
            { label: t.bestCombo, value: `×${st.bestCombo}` },
            {
              label: c.best,
              value: Math.max(prevBest, practice ? 0 : st.score).toLocaleString(locale),
            },
          ],
          xp: r.xpGained,
          hats: r.newHats,
          leveled: r.leveledUp,
          newBest,
          primary:
            m === "daily"
              ? { label: c.playAgain, onClick: () => begin("easy") }
              : won
                ? { label: lv.nextLevel, onClick: () => begin(m, n + 1) }
                : { label: lv.tryAgain, onClick: () => begin(m, n) },
          secondary: m !== "daily" && won ? { label: lv.replay, onClick: () => begin(m, n) } : undefined,
        }),
      won ? 900 : 700,
    );
  };
  const finishRef = useRef(finish);
  finishRef.current = finish;

  // ---- game events: sound, effects, Hops -------------------------------------------------------------
  const onEvents = (st: State) => {
    const gg = g.current;
    const few = reduced.current;
    const now = performance.now();
    const quiet = now - gg.quipAt < 2200;
    for (const e of st.events) {
      switch (e.t) {
        case "brick": {
          if (e.broke) {
            if (gg.mode === "race") gg.racePending.push([0, e.i, e.combo]);
            if (e.kind === "stone") bbSfx.steel();
            else if (e.kind === "ice") bbSfx.crystal();
            else if (e.kind !== "tnt" && e.kind !== "boss") bbSfx.brick(e.combo);
            haptic(e.combo >= 6 ? 12 : 6);
            breakFx(gg.fx, e.x, e.y, brickColors(e.kind, e.color), few, e.kind === "boss");
            const mult = multOf(e.combo);
            gg.fx.push({ k: "text", x: Math.max(22, Math.min(W - 22, e.x)), y: e.y, life: 0, max: 0.75, text: mult > 1 ? `+${e.points} ×${mult}` : `+${e.points}`, color: mult > 1 ? "#FFE38A" : "#FFFFFF", size: 7.5 });
            if (e.combo >= 4 && e.combo % 3 === 1) {
              gg.fx.push({ k: "text", x: W / 2, y: H * 0.56, life: 0, max: 1.1, text: t.combo(mult), color: "#C8F53B", size: 16 });
              bbSfx.combo(mult);
              if (!few) gg.shake = Math.max(gg.shake, 0.12);
            }
            if (e.combo >= 6 && !quiet) say("happy", pick(t.hop.combo));
          } else if (e.kind !== "boss") {
            if (e.kind === "stone") bbSfx.steel();
            else if (e.kind === "ice") bbSfx.crystal();
            else bbSfx.dent();
            haptic(4);
          }
          break;
        }
        case "boom":
          bbSfx.boom();
          boomFx(gg.fx, e.x, e.y, few);
          haptic([30, 20, 60]);
          if (!few) gg.shake = Math.max(gg.shake, 0.32);
          if (!quiet) say("happy", pick(t.hop.boom));
          break;
        case "freed":
          bbSfx.freed();
          gg.fx.push({ k: "turtle", x: e.x, y: e.y, life: 0, max: 1.6, dir: e.x < W / 2 ? -1 : 1 });
          say("happy", pick(t.hop.freed));
          break;
        case "coin":
          bbSfx.coin();
          gg.fx.push({ k: "coin", x: e.x, y: e.y, life: 0, max: 0.8 });
          break;
        case "shield":
          bbSfx.shield();
          gg.fx.push({ k: "ring", x: e.x, y: SHIELD_Y, life: 0, max: 0.5, r: 22, color: "#7CF2E0", width: 1.6 });
          say("happy", t.hop.shield);
          break;
        case "boss":
          bbSfx.boss();
          if (!few) gg.shake = Math.max(gg.shake, 0.1);
          if (e.hp <= 0) {
            boomFx(gg.fx, e.x, e.y, few);
            bbSfx.boom();
            if (!few) gg.shake = 0.45;
            say("win", t.hop.bossDown);
          } else if (!quiet && e.hp % 5 === 0) say("happy", pick(t.hop.bossHit));
          break;
        case "attack":
          bbSfx.attack();
          break;
        case "burn":
          if (now - gg.burnAt > 60) {
            gg.burnAt = now;
            bbSfx.burn();
          }
          gg.fx.push({ k: "flash", x: e.x, y: e.y, life: 0, max: 0.25, r: 9, color: "#FF7A3D" });
          break;
        case "rock":
          bbSfx.rock();
          break;
        case "wall":
          bbSfx.wall();
          break;
        case "paddle":
          bbSfx.paddle();
          gg.squash = 1;
          break;
        case "launch":
          bbSfx.launch();
          break;
        case "catch": {
          const bad = BAD.includes(e.kind);
          if (bad) bbSfx.bad();
          else if (e.kind === "fire") bbSfx.fire();
          else bbSfx.good();
          haptic(bad ? [40, 30, 40] : [8, 20, 8]);
          gg.fx.push({ k: "text", x: Math.max(30, Math.min(W - 30, e.x)), y: PADDLE_Y - 12, life: 0, max: 0.9, text: t.power[e.kind], color: bad ? "#FF8A9A" : "#FFFFFF", size: 8 });
          gg.fx.push({ k: "ring", x: e.x, y: PADDLE_Y, life: 0, max: 0.35, r: 16, color: bad ? "#FF5A6A" : "#FFE38A", width: 1.4 });
          say(bad ? "nervous" : "happy", bad ? t.hop.bad(t.power[e.kind]) : t.hop.catch(t.power[e.kind]));
          break;
        }
        case "splash":
          gg.fx.push({ k: "ring", x: e.x, y: WATER_Y, life: 0, max: 0.5, r: 16, color: "#FF4FA3", width: 1.6 });
          break;
        case "life":
          if (gg.mode === "race") {
            gg.racePending.push([1]);
            flushRef.current(true);
          }
          bbSfx.lost();
          haptic([60, 40, 120]);
          if (!few) {
            setShake(true);
            setTimeout(() => setShake(false), 450);
          }
          if (e.lives > 0) say("nervous", e.lives === 1 ? t.hop.lastLife : pick(t.hop.lost));
          break;
        default:
          break;
      }
    }
    st.events.length = 0;
  };

  /** After a clear: the end card (levels, Daily), or the next level of the race course. */
  const afterClear = () => {
    const gg = g.current;
    const st = gg.st;
    if (!st) return;
    if (gg.mode !== "race") return finishRef.current(true);
    gg.racePending.push([2]);
    flushRef.current(true);
    if (gg.idx >= gg.levels.length - 1) {
      setStat("over");
      say("happy", t.race.out);
      return;
    }
    loadLevel(gg.idx + 1, true);
  };

  // ---- the frame loop ------------------------------------------------------------------------------
  const sprites = useRef<{
    scale: number;
    map: Map<string, HTMLCanvasElement>;
    bg: HTMLCanvasElement | null;
  }>({
    scale: 0,
    map: new Map(),
    bg: null,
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

      const playing = gg.status === "playing" && !!st && (gg.mode !== "race" || raceLiveRef.current);
      if (playing && st) {
        // keyboard: the paddle glides, speeding up while the key is held
        const dir = (gg.keys.right ? 1 : 0) - (gg.keys.left ? 1 : 0);
        gg.keyV = dir ? Math.min(330, Math.max(170, gg.keyV + 900 * dt)) : 0;
        if (dir) movePaddle(st, st.paddle.x + dir * gg.keyV * dt);
        st.paddle.vx = st.paddle.vx * 0.7 + ((st.paddle.x - gg.prevX) / Math.max(dt, 0.001)) * 0.3;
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
            gg.nextAt = now + (gg.mode === "race" ? 1400 : 900);
            gg.banner = gg.mode === "race" ? t.cleared(gg.idx + 1) : gg.mode === "daily" ? t.dailyWin : lv.doneTitle(gg.levelN);
            gg.bannerSub = "";
            gg.bannerT = 1.4;
            if (gg.mode === "race") {
              bbSfx.clear();
              say("win", pick(t.hop.clear));
              particles.current?.fireworks();
            }
            syncHudRef.current();
          } else if (st.over) {
            syncHudRef.current();
            if (gg.mode === "race") {
              setStat("over");
              flushRef.current(true);
              say("lost", t.race.out);
            } else finishRef.current(false);
          } else if (!gg.nextAt && st.goal.kind === "clear") {
            const l = left(st);
            if (l > 0 && l <= 3 && performance.now() - gg.quipAt > 5000) say("think", t.hop.few(l));
          }
          flushRef.current(false);
          if (gg.teach && !gg.nextAt && now - gg.aimAt > 120) {
            gg.aimAt = now;
            gg.aim = aimFor(st);
            if (gg.aim && gg.aim.brick !== gg.aimBrick && now - gg.lessonAt > 1500) {
              gg.aimBrick = gg.aim.brick;
              gg.lessonAt = now;
              teachSayRef.current(gg.aim, st);
            }
          }
          // the music gets busier with a combo, several balls or a boss
          const boss = st.goal.kind === "boss";
          const want = Math.min(1, st.combo / 9 + (st.balls.length > 1 ? 0.3 : 0) + (boss ? 0.35 : 0) + (st.fx.fire > 0 ? 0.2 : 0));
          if (Math.abs(want - gg.music) > 0.12) {
            gg.music = want;
            setMusicIntensity(want);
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
      const sp = sprites.current;
      if (sp.scale !== k * dpr) {
        sp.scale = k * dpr;
        sp.map.clear();
        sp.bg = null;
      }
      if (!sp.bg) sp.bg = makeBackground(pw, ph, k * dpr);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(sp.bg, 0, 0);

      // screen shake (light, and never with reduced motion)
      gg.shake = Math.max(0, gg.shake - dt);
      const amp = gg.shake > 0 && !reduced.current ? Math.min(4, 1.5 + gg.shake * 8) * k * dpr : 0;
      const sx = amp ? (Math.random() - 0.5) * amp : 0;
      const sy = amp ? (Math.random() - 0.5) * amp : 0;
      ctx.setTransform(k * dpr, 0, 0, k * dpr, sx, sy);

      drawGrid(ctx, now, reduced.current);
      if (st) {
        const ball = st.balls.find((b) => b.stuck === null) ?? st.balls[0] ?? null;
        for (const b of st.bricks) {
          if (!b.alive) continue;
          if (b.kind === "boss") drawBoss(ctx, b, ball, now);
          else {
            drawBrick(ctx, sp.map, b, k * dpr, logoRef.current);
            drawBrickExtras(ctx, b, now);
          }
        }
        if (gg.teach && gg.aim && gg.status !== "over") drawAim(ctx, st, gg.aim, now);
        drawField(ctx, st, gg, now, dt, reduced.current);
      } else {
        gg.fx = stepAndDrawFx(ctx, gg.fx, dt);
      }
      // banner
      if (gg.bannerT > 0) {
        gg.bannerT -= dt;
        const a = Math.min(1, gg.bannerT * 2);
        ctx.save();
        ctx.globalAlpha = a;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = "900 19px var(--font-display, system-ui)";
        ctx.lineWidth = 4.5;
        ctx.strokeStyle = "rgba(20,6,40,0.85)";
        ctx.fillStyle = "#FFF6D6";
        ctx.strokeText(gg.banner, W / 2, H * 0.48);
        ctx.fillText(gg.banner, W / 2, H * 0.48);
        if (gg.bannerSub) {
          ctx.font = "900 11px var(--font-display, system-ui)";
          const tw = ctx.measureText(gg.bannerSub).width + 12;
          ctx.fillStyle = "#FF4FA3";
          rr(ctx, W / 2 - tw / 2, H * 0.48 + 11, tw, 13, 6.5);
          ctx.fill();
          ctx.fillStyle = "#fff";
          ctx.fillText(gg.bannerSub.toUpperCase(), W / 2, H * 0.48 + 17.8);
        }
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
    if (hasStuck(st)) launch(st);
  };
  /** Hops says, in one sentence, where to catch the ball and which brick it will hit. */
  const teachSay = (a: Aim, st: State) => {
    const spot = tt.spots[a.u <= -0.7 ? 0 : a.u <= -0.25 ? 1 : a.u < 0.25 ? 2 : a.u < 0.7 ? 3 : 4];
    const b = st.bricks[a.brick];
    const name = b.kind === "rock" ? tt.bricks.shell : tt.bricks[b.kind];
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
  const openMap = () => {
    if (mode === "race" || mode === "daily") return;
    if (g.current.status === "playing") setStat("paused");
    setMap({ furthest: store<number>(levelKey(mode)) ?? 1, stars: store<Record<string, number>>(starsKey(mode)) ?? {} });
  };
  // the map opens scrolled to the current level
  useEffect(() => {
    if (map) mapList.current?.querySelector("[data-current]")?.scrollIntoView({ block: "center" });
  }, [map]);

  const toWorldX = (clientX: number) => {
    const r = canvas.current?.getBoundingClientRect();
    if (!r) return W / 2;
    return ((clientX - r.left) / r.width) * W;
  };
  const onDown = (e: RPointerEvent) => {
    const gg = g.current;
    if (gg.status === "over" || !gg.st || map) return;
    if ((e.target as HTMLElement).closest("button")) return;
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
      // the mouse steers the paddle directly, pressed or not
      movePaddle(st, toWorldX(e.clientX));
      return;
    }
    if (!d || d.id !== e.pointerId) return;
    const r = canvas.current?.getBoundingClientRect();
    const k = r ? r.width / W : 1;
    const dx = (e.clientX - d.x) / k;
    d.x = e.clientX;
    d.moved += Math.abs(dx);
    // drag anywhere: the paddle follows the finger's movement, a touch faster so short drags cover the board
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
      if (k === "ArrowLeft" || k === "a" || k === "A" || k === "q" || k === "Q") {
        gg.keys.left = true;
        if (gg.status === "ready" || gg.status === "paused") startPlay();
        e.preventDefault();
      } else if (k === "ArrowRight" || k === "d" || k === "D") {
        gg.keys.right = true;
        if (gg.status === "ready" || gg.status === "paused") startPlay();
        e.preventDefault();
      } else if (k === " " || k === "ArrowUp" || k === "Enter") {
        if ((e.target as HTMLElement)?.tagName === "BUTTON" && k !== " ") return;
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
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A" || e.key === "q" || e.key === "Q") gg.keys.left = false;
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") gg.keys.right = false;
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
      if (document.hidden && gg.status === "playing" && gg.mode !== "race") setStat("paused");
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
      __bbGive?: (p: string) => void;
    };
    if (!w.__GL_TEST__) return;
    w.__bb = () => {
      const gg = g.current;
      const st = gg.st;
      return {
        status: gg.status,
        mode: gg.mode,
        idx: gg.idx,
        levelN: gg.levelN,
        levels: gg.levels.length,
        score: st?.score,
        lives: st?.lives,
        goal: st?.goal,
        left: st ? left(st) : null,
        balls: st?.balls.map((b) => ({ x: b.x, y: b.y, dx: b.dx, dy: b.dy, stuck: b.stuck })),
        paddle: st?.paddle,
        fx: st?.fx,
        bricks: st?.bricks.filter((b) => b.alive && b.kind !== "rock").map((b) => ({ x: b.x + b.w / 2, y: b.y + b.h / 2, kind: b.kind })),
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
        if (b.kind === "cage") st.freed++;
        if (b.kind === "gold") st.coins++;
      }
    };
    // put the paddle somewhere (test bot)
    (w as { __bbMove?: (x: number) => void }).__bbMove = (x) => {
      const st = g.current.st;
      if (st) movePaddle(st, x);
    };
    // drop a capsule on the paddle (screenshots of the power-ups)
    w.__bbGive = (p) => {
      const st = g.current.st;
      if (!st) return;
      st.drops.push({ id: st.nextId++, kind: p as never, x: st.paddle.x, y: PADDLE_Y - 30 });
    };
  }, []);

  /* ---------- layout ---------- */
  const phone = size.w > 0 && size.w < 560;
  // the bar over the board, the thumb strip under it (touch screens) and the controls row
  const extra = 54 + (touch ? 58 : 0);
  const avail = full
    ? size.avail - fullTop - extra - 14
    : size.avail - (phone ? (race ? 500 : 400) : race ? 470 : 360) - extra + (phone ? 50 : 0);
  const fieldW = Math.max(phone ? 240 : 300, Math.floor(Math.min(size.w - (phone ? 0 : 8), full ? 560 : 480, avail / ASPECT)));
  // in full screen on a phone the board is as wide as it gets: the room left goes to the thumb strip
  const padH = full && touch ? Math.max(52, Math.min(150, 52 + avail - Math.round(fieldW * ASPECT))) : 52;
  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "daily", label: c.daily, daily: true, done: dailyDone },
    ...onlineMode(table, embedded, "race", o.race),
  ];
  const hideField = race && (counting || table.phase !== "live");
  const topScore = Math.max(1, ...(view?.race?.scores ?? []).map((x) => x ?? 0));
  const goalShort = hud ? lv.goal[hud.goal] : "";
  const pct = hud ? Math.min(1, hud.have / Math.max(1, hud.need)) : 0;
  const modeName = mode === "easy" ? c.easy : mode === "hard" ? c.hard : c.medium;

  return (
    <GameShell
      locale={locale}
      scene="brickbreaker"
      modes={modes}
      mode={mode}
      onMode={(m) => {
        if (race && m !== "race") table.leave();
        if (m === "race") table.setProblem(null);
        begin(m as Mode);
      }}
      stats={
        <>
          <Stat label={c.score} hot={score > 0}>
            <StarIcon />
            <b>{score.toLocaleString(locale)}</b>
          </Stat>
          {!race && (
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
      progress={race ? Math.round((((view?.race?.scores?.[view.you] ?? 0) as number) / topScore) * 100) : undefined}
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
      below={
        race ? (
          <div className={s.raceBox}>
            <RaceStrip table={table} locale={locale} />
            <OnlineBar table={table} locale={locale} showTurn={false} />
          </div>
        ) : phone ? undefined : (
          <div className={sh.controls}>
            <button type="button" className={`${sh.btn} ${s.ctl}`} onClick={togglePause} disabled={status === "over"}>
              {status === "playing" ? `❚❚ ${t.pause}` : `▶ ${t.resume}`}
            </button>
            <button data-newgame type="button" className={`${sh.btn} ${s.ctl}`} onClick={() => begin(mode, g.current.levelN)}>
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
        <div className={s.board} style={{ width: fieldW }}>
          <div className={s.bar}>
            <button
              type="button"
              className={s.lvl}
              onClick={openMap}
              disabled={race || mode === "daily" || !!end}
              aria-label={race || mode === "daily" ? t.level : `${lv.levelN(hud?.n ?? 1)}. ${lv.map}`}
            >
              <small>
                {mode === "daily" ? c.daily : t.level}
                {!race && mode !== "daily" && (
                  <span className={s.mapIcon} aria-hidden="true">
                    ▾
                  </span>
                )}
              </small>
              <b>
                {mode === "daily" ? dailyNumber() : race ? `${hud?.n ?? 1}/${g.current.levels.length || 10}` : (hud?.n ?? 1)}
                {hud?.boss && <span className={s.boss}>{lv.boss}</span>}
              </b>
            </button>
            <div className={s.prog}>
              <div className={s.track} aria-hidden="true">
                <span className={`${s.fill} ${hud?.boss ? s.fillBoss : ""}`} style={{ width: `${pct * 100}%` }} />
              </div>
              <div className={s.goal}>
                <span>{goalShort}</span>
                {hud && <b>{hud.goal === "score" ? `${hud.have.toLocaleString(locale)}/${hud.need.toLocaleString(locale)}` : `${hud.have}/${hud.need}`}</b>}
              </div>
            </div>
            <div className={s.lives} title={t.lives} aria-label={`${t.lives}: ${hud?.lives ?? 0}`}>
              {hud && hud.max <= 5 ? (
                Array.from({ length: hud.max }, (_, i) => (
                  <svg key={i} viewBox="0 0 24 24" className={i < hud.lives ? s.heartOn : s.heart} aria-hidden="true">
                    <path d="M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z" />
                  </svg>
                ))
              ) : (
                <>
                  <svg viewBox="0 0 24 24" className={s.heartOn} aria-hidden="true">
                    <path d="M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z" />
                  </svg>
                  <b>{hud?.lives ?? 0}</b>
                </>
              )}
            </div>
          </div>
          <div className={s.field} style={{ width: fieldW }}>
            <canvas
              ref={canvas}
              className={s.canvas}
              style={{ height: Math.round(fieldW * ASPECT) }}
              aria-label={`${t.level} ${hud?.n ?? 1}. ${t.help}`}
              role="img"
            />
            {(status === "ready" || status === "paused") && !race && !map && (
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
          {touch && (
            <div className={s.pad} style={{ height: padH }} aria-hidden="true">
              <span>⟷ {lv.slide}</span>
            </div>
          )}
          {map && (
            <div className={s.map} role="dialog" aria-label={lv.map} onPointerDown={(e) => e.stopPropagation()}>
              <div className={s.mapHead}>
                <b>{lv.map}</b>
                <span>{modeName}</span>
                <button type="button" className={s.mapClose} onClick={() => setMap(null)} aria-label={lv.close}>
                  ✕
                </button>
              </div>
              <div ref={mapList} className={s.mapGrid}>
                {Array.from({ length: map.furthest + 6 }, (_, i) => i + 1).map((n) => {
                  const open = n <= map.furthest;
                  const stN = map.stars[n] ?? 0;
                  const boss = isBoss(n);
                  return (
                    <button
                      key={n}
                      type="button"
                      className={`${s.node} ${boss ? s.nodeBoss : ""} ${n === hud?.n ? s.nodeNow : ""}`}
                      disabled={!open}
                      data-current={n === hud?.n ? "" : undefined}
                      onClick={() => {
                        setMap(null);
                        begin(mode, n);
                      }}
                      aria-label={`${lv.levelN(n)}${stN ? `, ${stN}★` : ""}`}
                    >
                      <b>{open ? n : "🔒"}</b>
                      <span className={s.nodeStars} aria-hidden="true">
                        {[0, 1, 2].map((k) => (
                          <i key={k} className={k < stN ? s.on : undefined}>
                            ★
                          </i>
                        ))}
                      </span>
                      {boss && <span className={s.nodeTag}>{lv.boss}</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
      {race && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}

/* ================================== drawing ================================== */

/** One brick as a cached sprite (re-drawn only when its look changes). */
function drawBrick(
  ctx: CanvasRenderingContext2D,
  map: Map<string, HTMLCanvasElement>,
  b: Brick,
  scale: number,
  /** Sponsor logo: the coin brick carries it in place of its coin. */
  logo?: HTMLImageElement | null,
) {
  const withLogo = b.kind === "gold" && !!logo;
  const key = `${b.kind}${b.color}${b.hp}${withLogo ? `|${logo!.src}` : ""}`;
  let spr = map.get(key);
  if (!spr) {
    spr = document.createElement("canvas");
    spr.width = Math.ceil(BW * scale);
    spr.height = Math.ceil(BH * scale);
    const c = spr.getContext("2d")!;
    c.setTransform(scale, 0, 0, scale, 0, 0);
    paintBrick(c, b, withLogo ? logo : null, (cc, img, x, y, r) => drawLogoBadge(cc, img, x, y, r, { ring: "#fff3c4" }));
    map.set(key, spr);
  }
  ctx.drawImage(spr, b.x, b.y, BW, BH);
}

type G = {
  squash: number;
  trails: { x: number; y: number }[][];
  fx: Fx[];
};

/** Capsules, laser shots, the shield, the paddle, balls with comet tails, effects and the active powers. */
function drawField(ctx: CanvasRenderingContext2D, st: State, gg: G, now: number, dt: number, reduced: boolean) {
  const p = st.paddle;
  for (const d of st.drops) drawCapsule(ctx, d.kind, d.x, d.y + Math.sin(now / 200 + d.id) * 0.6, now);
  // laser shots
  for (const sh of st.shots) {
    ctx.strokeStyle = "rgba(255,90,106,0.4)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(sh.x, sh.y + 6);
    ctx.lineTo(sh.x, sh.y - 2);
    ctx.stroke();
    ctx.strokeStyle = "#FFE0E4";
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }
  if (st.fx.shield > 0) drawShield(ctx, now, st.fx.shield);
  gg.squash = Math.max(0, gg.squash - dt * 7);
  drawPaddle(ctx, st, now, reduced ? 0 : gg.squash);

  // balls with comet tails
  const fire = st.fx.fire > 0;
  st.balls.forEach((b, i) => {
    const tr = (gg.trails[i] ??= []);
    if (b.stuck === null && !reduced) {
      tr.push({ x: b.x, y: b.y });
      if (tr.length > 9) tr.shift();
    } else tr.length = 0;
    drawTrail(ctx, tr, BALL_R, fire);
  });
  gg.trails.length = Math.min(gg.trails.length, st.balls.length);
  for (const b of st.balls) drawBall(ctx, b.x, b.y, BALL_R, fire, now);
  // a resting ball shows where it will go
  const rest = st.balls.find((b) => b.stuck !== null);
  if (rest) {
    const u = Math.abs(rest.stuck! / (p.w / 2)) < 0.18 ? 0.28 : rest.stuck! / (p.w / 2);
    const a = Math.max(-1, Math.min(1, u)) * 1.08 * 0.85;
    ctx.save();
    ctx.setLineDash([2, 3]);
    ctx.strokeStyle = `rgba(255,246,214,${(0.55 + 0.25 * Math.sin(now / 180)).toFixed(2)})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(rest.x, rest.y - BALL_R - 1);
    ctx.lineTo(rest.x + Math.sin(a) * 26, rest.y - BALL_R - 1 - Math.cos(a) * 26);
    ctx.stroke();
    ctx.restore();
  }

  gg.fx = stepAndDrawFx(ctx, gg.fx, dt);

  // active powers: small capsules with a draining bar, along the bottom edge
  let ix = 10;
  for (const k of POWERS) {
    if (st.fx[k] <= 0 || k === "multi") continue;
    drawCapsule(ctx, k, ix + 4, H - 8.5, now, 0.62);
    ctx.fillStyle = "rgba(255,255,255,0.18)";
    ctx.fillRect(ix, H - 3.6, 8, 1.2);
    ctx.fillStyle = "#FFF6D6";
    ctx.fillRect(ix, H - 3.6, 8 * Math.min(1, st.fx[k] / POWER_S[k]), 1.2);
    ix += 13;
  }
}

/** "Teach me": the ball's way down, a faint paddle where to be, the catch spot, and the line up to the chosen brick. */
function drawAim(ctx: CanvasRenderingContext2D, st: State, a: Aim, now: number) {
  const lime = "#C8F53B";
  const pulse = 0.65 + 0.35 * Math.sin(now / 160);
  ctx.save();
  ctx.lineWidth = 1.1;
  ctx.setLineDash([1.5, 3.5]);
  ctx.lineCap = "round";
  ctx.strokeStyle = "rgba(255,255,255,0.7)";
  ctx.beginPath();
  a.down.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.stroke();
  ctx.strokeStyle = lime;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  a.up.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.stroke();
  ctx.setLineDash([]);
  const b = st.bricks[a.brick];
  if (b) {
    ctx.strokeStyle = lime;
    ctx.lineWidth = 1.6;
    ctx.globalAlpha = pulse;
    ctx.strokeRect(b.x - 0.5, b.y - 0.5, b.w + 1, b.h + 1);
    ctx.globalAlpha = 1;
  }
  const w = st.paddle.w;
  ctx.strokeStyle = lime;
  ctx.lineWidth = 1;
  ctx.globalAlpha = 0.85;
  ctx.setLineDash([2, 2]);
  rr(ctx, a.paddleX - w / 2, PADDLE_Y, w, PADDLE_H, PADDLE_H / 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = lime;
  ctx.beginPath();
  ctx.arc(a.land.x, PADDLE_Y - 0.5, 1.8 + pulse, 0, 7);
  ctx.fill();
  ctx.restore();
}

