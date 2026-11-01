"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as RPointerEvent,
} from "react";
import type { Locale } from "@/lib/i18n";
import { dailyNumber, todayKey } from "../minesweeper/engine";
import { GameShell, Stat, StarIcon, type EndCard } from "../shared/GameShell";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { useClassic } from "../shared/Classic";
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
  angleOf,
  decodeInputs,
  encodeInputs,
  hashText,
  IN_FIRE,
  IN_LEFT,
  IN_RIGHT,
  IN_THRUST,
  newGame,
  run,
  stars as starsFor,
  step,
  TPS,
  TURN,
  WORLD,
  type Level,
  type State,
} from "./engine";
import { burstBits, drawFrame, rockBits, stepBits, type Bit } from "./draw";
import { rockSfx } from "./sounds";
import { spaceRocksStrings } from "./strings";
import { coach, type Tip } from "./teach";
import s from "./spacerocks.module.css";

type Mode = "easy" | "medium" | "hard" | "daily" | "race";
type Status = "ready" | "playing" | "paused" | "over";
type Scheme = "aim" | "pad";

const STEP_MS = 1000 / TPS;
/** "Teach me" slows the game down so there's time to read Hop's tip. */
const TEACH_SPEED = 0.7;
/** A new coaching line waits at least this long, so each one can be read. */
const TIP_MS = 2600;
const SCHEME_KEY = "gl-spacerocks-controls";
/** Race mode: the table hands out one seed for everyone. */
type RacePub = { seed: number };

const levelOf = (m: Mode): Level =>
  m === "easy" ? "easy" : m === "hard" ? "hard" : "medium";
const bestKey = (m: Mode) =>
  `gl-spacerocks-best-${m === "daily" ? `daily-${todayKey()}` : m}`;
const pick = <T,>(l: readonly T[]) => l[Math.floor(Math.random() * l.length)];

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

export function SpaceRocks({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const t = spaceRocksStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<Mode>("easy");
  const race = mode === "race";
  const [status, setStatus] = useState<Status>("ready");
  const [hud, setHud] = useState({ score: 0, lives: 3, wave: 1 });
  const [best, setBest] = useState(0);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.start[0]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [raceEnd, setRaceEnd] = useState<EndCard | null>(null);
  const [shake, setShake] = useState(false);
  const [dailyDone, setDailyDone] = useState(false);
  const [teachOn, setTeachOn] = useState(false);
  const [lesson, setLesson] = useState<string | null>(null);
  const [chosen, setChosen] = useState<Scheme | null>(null);
  const [touch, setTouch] = useState(false);
  const [emote, setEmote] = useState<{
    text: string;
    mine: boolean;
    key: number;
  } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scheme: Scheme = chosen ?? (mode === "easy" ? "aim" : "pad");
  const [classic, toggleClassic] = useClassic("spacerocks");

  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  // the game lives in refs so the animation loop never waits on React
  const g = useRef({
    st: null as State | null,
    mode: "easy" as Mode,
    status: "ready" as Status,
    acc: 0,
    last: 0,
    keys: new Set<string>(),
    /** Bits held on the on-screen buttons. */
    pad: 0,
    /** The finger (or mouse) aiming, in world units. */
    aim: null as { id: number; x: number; y: number } | null,
    bits: [] as Bit[],
    shake: 0,
    recoil: 0,
    banner: null as { text: string; at: number } | null,
    classic: false,
    reduced: false,
    best: 0,
    teach: false,
    coached: false,
    tip: null as Tip | null,
    tipKind: "",
    tipAt: 0,
    finished: false,
    lastHud: "",
    cleared: 0,
    combo: [] as number[],
    lastPuff: 0,
    /** Race: inputs since the last message, the ticks the table already has, and when we last sent. */
    raceBuf: [] as number[],
    raceSent: 0,
    raceAt: 0,
    raceLive: false,
    raceRound: 0,
  });

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  const syncHud = useCallback(() => {
    const st = g.current.st;
    if (!st) return;
    const key = `${st.score}|${st.lives}|${st.wave}`;
    if (key === g.current.lastHud) return;
    g.current.lastHud = key;
    setHud({ score: st.score, lives: st.lives, wave: st.wave });
  }, []);

  /** A fresh game for a mode (race: an empty sky until the table hands out the seed). */
  const begin = useCallback(
    (m: Mode) => {
      const gg = g.current;
      const seed =
        m === "daily"
          ? hashText(`spacerocks-${todayKey()}`)
          : Math.floor(Math.random() * 2 ** 31);
      const st = newGame(levelOf(m), seed);
      if (m === "race") st.rocks = [];
      gg.st = st;
      gg.mode = m;
      gg.status = "ready";
      gg.acc = 0;
      gg.bits = [];
      gg.aim = null;
      gg.pad = 0;
      gg.finished = m === "race";
      gg.coached = false;
      gg.tip = null;
      gg.tipKind = "";
      gg.cleared = 0;
      gg.lastHud = "";
      gg.banner =
        m === "race" ? null : { text: t.waveN(1), at: performance.now() };
      gg.raceBuf = [];
      gg.raceSent = 0;
      gg.raceRound = 0;
      setMode(m);
      setStatus("ready");
      setEnd(null);
      setRaceEnd(null);
      setLesson(gg.teach && m !== "race" ? t.teach.hello : null);
      const b = m === "race" ? 0 : (store<number>(bestKey(m)) ?? 0);
      gg.best = b;
      setBest(b);
      syncHud();
      say(
        "idle",
        m === "daily"
          ? c.dailyTitle(dailyNumber())
          : m === "race"
            ? t.race.intro
            : pick(t.hop.start),
      );
    },
    [c, t, say, syncHud],
  );
  const beginRef = useRef(begin);
  beginRef.current = begin;

  // ---- race: same seed for both, the table replays every input and keeps the score ----
  const table = useTable({
    game: "spacerocks",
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
  });
  const round = useOnlineRound({
    table,
    locale,
    game: "spacerocks",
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
  const racePub = clock.race?.pub as RacePub | undefined;
  const raceLive = race && round.live && !counting && (clock.left ?? 1) > 0;
  useEffect(() => {
    g.current.raceLive = raceLive;
    if (raceLive && g.current.status === "ready") {
      g.current.status = "playing";
      g.current.last = performance.now();
      g.current.acc = 0;
      setStatus("playing");
    }
  }, [raceLive]);
  // a new race round (or back after a reload): the table's seed, and the inputs it already has
  useEffect(() => {
    if (!race || !racePub || !view || view.round === g.current.raceRound)
      return;
    const gg = g.current;
    gg.raceRound = view.round;
    const mine =
      (view.race?.mine as { log?: string; ticks?: number } | undefined) ?? {};
    const st = newGame("medium", racePub.seed);
    run(st, decodeInputs(mine.log ?? "") ?? []);
    gg.st = st;
    gg.raceBuf = [];
    gg.raceSent = mine.ticks ?? 0;
    gg.raceAt = performance.now();
    gg.bits = [];
    gg.status =
      st.over || view.status !== "playing"
        ? "over"
        : gg.raceLive
          ? "playing"
          : "ready";
    gg.last = performance.now();
    gg.acc = 0;
    gg.banner = st.tick ? null : { text: t.waveN(1), at: performance.now() };
    gg.lastHud = "";
    gg.cleared = st.cleared;
    setStatus(gg.status);
    syncHud();
    say("think", o.getReady);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, view?.round, racePub]);
  useEffect(() => {
    if (race && view?.status === "over") {
      g.current.status = "over";
      setStatus("over");
    }
  }, [race, view?.status]);
  // left the table (or it closed): back to an empty sky for the next opponent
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

  /** Send the inputs played since the last message (the table replays them). */
  const flushRace = useCallback(() => {
    const gg = g.current;
    if (gg.mode !== "race" || !gg.raceBuf.length) return;
    table.send({
      t: "race",
      d: { from: gg.raceSent, log: encodeInputs(gg.raceBuf) },
    });
    gg.raceSent += gg.raceBuf.length;
    gg.raceBuf = [];
    gg.raceAt = performance.now();
  }, [table]);
  const flushRef = useRef(flushRace);
  flushRef.current = flushRace;

  useEffect(() => {
    setProfile(loadProfile());
    setChosen(store<Scheme>(SCHEME_KEY));
    setDailyDone(!!store(`gl-spacerocks-daily-${todayKey()}`));
    const coarse = window.matchMedia("(pointer: coarse)");
    setTouch(coarse.matches);
    g.current.reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      begin("race");
      void table.join(code.toUpperCase());
    } else begin(takeDailyLink() ? "daily" : "easy");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    g.current.classic = classic;
  }, [classic]);

  /* ---------- game flow ---------- */

  const start = useCallback(() => {
    unlock();
    const gg = g.current;
    if (gg.mode === "race") return;
    if (gg.status === "ready" || gg.status === "paused") {
      if (gg.teach) gg.coached = true;
      gg.status = "playing";
      gg.last = performance.now();
      gg.acc = 0;
      setStatus("playing");
      if (!gg.teach) say("happy", pick(t.hop.start));
    }
  }, [say, t]);
  const pause = useCallback(() => {
    const gg = g.current;
    if (gg.mode === "race") return;
    if (gg.status === "playing") {
      gg.status = "paused";
      gg.keys.clear();
      gg.pad = 0;
      gg.aim = null;
      setStatus("paused");
    } else if (gg.status === "paused" || gg.status === "ready") start();
  }, [start]);

  const toStage = (x: number, y: number) => {
    const cv = canvas.current?.getBoundingClientRect();
    const sr = stage.current?.getBoundingClientRect();
    if (!cv || !sr) return { x: 0, y: 0 };
    return {
      x: cv.left - sr.left + (x / WORLD) * cv.width,
      y: cv.top - sr.top + (y / WORLD) * cv.height,
    };
  };

  const finish = useCallback(() => {
    const gg = g.current;
    const st = gg.st;
    if (!st || gg.finished) return;
    gg.finished = true;
    gg.status = "over";
    setStatus("over");
    const m = gg.mode;
    const practice = gg.coached;
    const won = st.cleared >= 1;
    const p = profile ?? loadProfile();
    const daily = m === "daily" ? todayKey() : null;
    const r = recordGame(p, {
      won,
      score: st.score,
      difficulty: `spacerocks-${levelOf(m)}`,
      daily,
      practice,
    });
    setProfile({ ...p });
    if (daily) {
      store(`gl-spacerocks-daily-${daily}`, 1);
      setDailyDone(true);
    }
    const prevBest = store<number>(bestKey(m)) ?? 0;
    const newBest = !practice && st.score > prevBest;
    if (newBest) {
      store(bestKey(m), st.score);
      setBest(st.score);
      gg.best = st.score;
    }
    say(
      won ? "win" : "lost",
      practice ? t.teach.practice : won ? pick(t.hop.clear) : t.overBody,
    );
    if (won) {
      sfx.win();
      if (!gg.classic) particles.current?.fireworks();
    }
    gg.tip = null;
    setTimeout(
      () =>
        setEnd({
          result: won ? "won" : "lost",
          title: t.overTitle,
          body: practice ? `${t.overBody} ${t.teach.practice}` : t.overBody,
          stars: starsFor(st),
          cells: [
            { label: c.score, value: st.score.toLocaleString(locale) },
            { label: t.waves, value: String(st.cleared) },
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
            onClick: () => beginRef.current(m === "daily" ? "medium" : m),
          },
        }),
      700,
    );
  }, [profile, say, t, c, locale]);
  const finishRef = useRef(finish);
  finishRef.current = finish;

  /** What happened in the last tick: sounds, sparkles and Hop. */
  const react = (st: State) => {
    const gg = g.current;
    const lake = !gg.classic;
    for (const ev of st.ev) {
      switch (ev.k) {
        case "rock": {
          gg.bits.push(...rockBits(ev.x, ev.y, ev.size, gg.reduced));
          rockSfx.crunch(ev.size);
          if (ev.size === 3) {
            gg.shake = Math.max(gg.shake, 8);
            haptic(8);
          }
          if (ev.pts >= 100 && lake)
            gg.bits.push({
              x: ev.x,
              y: ev.y,
              vx: 0,
              vy: 0,
              life: 0,
              max: 45,
              size: 34,
              color: "#FFF3C4",
              kind: "text",
              text: `+${ev.pts}`,
            });
          if (ev.pts) {
            const now = performance.now();
            gg.combo = [...gg.combo.filter((x) => now - x < 1200), now];
            if (gg.combo.length === 4 && !gg.teach)
              say("happy", pick(t.hop.combo));
          }
          break;
        }
        case "saucer":
          gg.bits.push(
            ...burstBits(
              ev.x,
              ev.y,
              ev.small
                ? ["#FF7AA8", "#FFE36B", "#ffffff"]
                : ["#A673FF", "#FFE36B", "#8FE8FF"],
              gg.reduced,
            ),
          );
          rockSfx.saucerPop();
          if (ev.pts) {
            gg.bits.push({
              x: ev.x,
              y: ev.y,
              vx: 0,
              vy: 0,
              life: 0,
              max: 60,
              size: 44,
              color: "#C8F53B",
              kind: "text",
              text: `+${ev.pts}`,
            });
            if (!gg.teach) say("happy", pick(t.hop.saucerHit));
            haptic(12);
            if (lake) {
              const p = toStage(ev.x, ev.y);
              particles.current?.ripple(p.x, p.y, 70, "#C8F53B");
            }
          }
          break;
        case "die":
          gg.bits.push(
            ...burstBits(
              ev.x,
              ev.y,
              ["#6FC653", "#C8F53B", "#8FE8FF", "#FFF8EA"],
              gg.reduced,
            ),
          );
          sfx.boom();
          haptic([60, 40, 120]);
          gg.shake = 22;
          gg.aim = null;
          if (!gg.reduced) {
            setShake(true);
            setTimeout(() => setShake(false), 450);
          }
          if (gg.mode === "race" && st.lives <= 0) say("lost", o.gameOverWait);
          else if (!gg.teach)
            say(
              st.lives === 1 ? "nervous" : "lost",
              st.lives === 1 ? t.hop.last : pick(t.hop.oops),
            );
          break;
        case "fire":
          rockSfx.pew();
          gg.recoil = 1;
          break;
        case "sfire":
          rockSfx.blip();
          break;
        case "life":
          rockSfx.chime();
          say("happy", t.hop.life);
          break;
        case "saucerIn":
          rockSfx.saucerIn(ev.small);
          if (!gg.teach) say("nervous", t.hop.saucer);
          break;
        case "respawn":
          sfx.flag();
          break;
        case "wave":
          gg.banner = { text: t.waveN(ev.n), at: performance.now() };
          if (ev.n > 1 && !gg.teach) say("happy", t.hop.wave(ev.n));
          break;
        case "over":
          if (gg.mode === "race") flushRef.current();
          else finishRef.current();
          break;
      }
    }
    if (st.cleared > gg.cleared) {
      gg.cleared = st.cleared;
      sfx.cascade(16);
      if (!gg.teach) say("win", pick(t.hop.clear));
      if (lake && !gg.reduced) particles.current?.fireworks();
    }
  };
  const reactRef = useRef(react);
  reactRef.current = react;

  /** Hop's tip for the sky as it is now; a new kind of tip is said out loud (not too often). */
  const refreshTip = () => {
    const gg = g.current;
    if (!gg.teach || !gg.st || gg.mode === "race") {
      gg.tip = null;
      return;
    }
    gg.tip = coach(gg.st);
    if (!gg.tip) return;
    const now = performance.now();
    const urgent = gg.tip.kind === "threat" || gg.tip.kind === "saucer";
    if (
      gg.tip.kind !== gg.tipKind &&
      (urgent || now - gg.tipAt > TIP_MS) &&
      now - gg.tipAt > 900
    ) {
      gg.tipKind = gg.tip.kind;
      gg.tipAt = now;
      const text = t.teach.on[gg.tip.kind];
      setLesson(text);
      say(urgent ? "nervous" : "think", text);
    }
  };
  const tipRef = useRef(refreshTip);
  tipRef.current = refreshTip;

  const toggleTeach = () => {
    unlock();
    const gg = g.current;
    const on = !gg.teach;
    gg.teach = on;
    setTeachOn(on);
    if (on) {
      if (gg.status !== "ready") gg.coached = true;
      gg.tipKind = "";
      gg.tipAt = performance.now();
      setLesson(t.teach.hello);
      say("think", t.teach.hello);
      tipRef.current();
    } else {
      gg.tip = null;
      setLesson(null);
    }
    haptic(4);
  };

  /** The input bits for this tick: keys, buttons, and the aim finger steering the ship. */
  const inputNow = (st: State) => {
    const gg = g.current;
    const k = gg.keys;
    let b = gg.pad;
    if (k.has("left")) b |= IN_LEFT;
    if (k.has("right")) b |= IN_RIGHT;
    if (k.has("thrust")) b |= IN_THRUST;
    if (k.has("fire")) b |= IN_FIRE;
    const a = gg.aim;
    if (a && !st.ship.dead) {
      const dx = a.x - st.ship.x;
      const dy = a.y - st.ship.y;
      if (dx * dx + dy * dy > 36 * 36) {
        const d =
          ((((angleOf(dx, dy) - st.ship.a) % TURN) + TURN + TURN / 2) % TURN) -
          TURN / 2;
        if (!(b & (IN_LEFT | IN_RIGHT))) {
          if (d > 6) b |= IN_RIGHT;
          else if (d < -6) b |= IN_LEFT;
        }
        // auto-fire once the ship faces roughly the right way
        if (Math.abs(d) < 70) b |= IN_FIRE;
      }
    }
    if ((b & (IN_LEFT | IN_RIGHT)) === (IN_LEFT | IN_RIGHT))
      b &= ~(IN_LEFT | IN_RIGHT);
    return b;
  };
  const inputRef = useRef(inputNow);
  inputRef.current = inputNow;

  /* ---------- the loop ---------- */
  useEffect(() => {
    let raf = 0;
    let lastFrame = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const cv = canvas.current;
      const gg = g.current;
      const st = gg.st;
      if (!cv || !st) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const W = cv.clientWidth;
      if (!W) return;
      if (cv.width !== Math.round(W * dpr)) {
        cv.width = Math.round(W * dpr);
        cv.height = Math.round(W * dpr);
      }
      const fdt = Math.min(100, now - lastFrame);
      lastFrame = now;

      const racing = gg.mode === "race";
      const running = gg.status === "playing" && (!racing || gg.raceLive);
      if (running) {
        gg.acc +=
          Math.min(100, now - gg.last) *
          (gg.teach && !racing ? TEACH_SPEED : 1);
        gg.last = now;
        let n = 0;
        while (gg.acc >= STEP_MS && n < 6) {
          gg.acc -= STEP_MS;
          n++;
          const b = inputRef.current(st);
          step(st, b);
          if (racing) gg.raceBuf.push(b);
          if (st.ev.length) reactRef.current(st);
          if (st.ship.thrust && now - gg.lastPuff > 140) {
            gg.lastPuff = now;
            rockSfx.puff();
          }
          if (gg.teach && st.tick % 6 === 0) tipRef.current();
          if (st.over) break;
        }
        if (n >= 6) gg.acc = 0;
        syncHud();
        if (racing && (st.over || now - gg.raceAt > 1000)) flushRef.current();
      } else gg.last = now;

      const k = fdt / STEP_MS;
      gg.bits = stepBits(gg.bits, k);
      gg.shake = Math.max(0, gg.shake - 1.2 * k);
      gg.recoil = Math.max(0, gg.recoil - 0.18 * k);
      const ctx = cv.getContext("2d")!;
      drawFrame(ctx, {
        st,
        look: gg.classic ? "classic" : "lake",
        now,
        px: (W * dpr) / WORLD,
        bits: gg.bits,
        shake: gg.shake,
        recoil: gg.recoil,
        reduced: gg.reduced,
        tip: gg.teach && gg.status !== "over" ? gg.tip : null,
        best: Math.max(gg.best, st.score),
        banner: gg.banner,
        aimAt:
          gg.aim && gg.status === "playing"
            ? { x: gg.aim.x, y: gg.aim.y }
            : null,
      });
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // keyboard
  useEffect(() => {
    const map: Record<string, string> = {
      ArrowLeft: "left",
      ArrowRight: "right",
      ArrowUp: "thrust",
      a: "left",
      d: "right",
      w: "thrust",
      q: "left",
      z: "thrust",
      " ": "fire",
    };
    const keyOf = (e: KeyboardEvent) =>
      map[e.key.length === 1 ? e.key.toLowerCase() : e.key];
    const typing = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      return (
        !!el &&
        (el.tagName === "INPUT" ||
          el.tagName === "TEXTAREA" ||
          el.isContentEditable)
      );
    };
    const down = (e: KeyboardEvent) => {
      if (typing(e)) return;
      const gg = g.current;
      if (e.key === "p" || e.key === "P" || e.key === "Escape") {
        if (gg.status === "playing" || gg.status === "paused") {
          e.preventDefault();
          pause();
        }
        return;
      }
      const k = keyOf(e);
      if (!k) return;
      if (gg.status === "over" || document.querySelector("[role=dialog]"))
        return;
      e.preventDefault();
      gg.keys.add(k);
      if (gg.status === "ready" || gg.status === "paused") start();
    };
    const up = (e: KeyboardEvent) => {
      const k = keyOf(e);
      if (k) g.current.keys.delete(k);
    };
    const blur = () => {
      g.current.keys.clear();
      g.current.pad = 0;
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", blur);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", blur);
    };
  }, [pause, start]);

  // pause when the tab is hidden (a race keeps its clock: the table doesn't wait)
  useEffect(() => {
    const onVis = () => {
      const gg = g.current;
      if (document.hidden && gg.status === "playing" && gg.mode !== "race")
        pause();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, [pause]);

  // test hook: only when a test sets window.__GL_TEST__ before the page loads
  useEffect(() => {
    const w = window as unknown as {
      __GL_TEST__?: boolean;
      __rocks?: () => unknown;
      __rocksSet?: (f: (st: State) => void) => void;
    };
    if (!w.__GL_TEST__) return;
    w.__rocks = () => {
      const gg = g.current;
      const st = gg.st;
      return (
        st && {
          status: gg.status,
          score: st.score,
          lives: st.lives,
          wave: st.wave,
          cleared: st.cleared,
          rocks: st.rocks.length,
          tick: st.tick,
          over: st.over,
          ship: st.ship,
          tip: gg.tip,
          coached: gg.coached,
          sent: gg.raceSent,
        }
      );
    };
    w.__rocksSet = (f) => {
      if (g.current.st) f(g.current.st);
    };
  }, []);

  /* ---------- pointer: aim on the sky ---------- */
  const toWorld = (e: RPointerEvent) => {
    const r = canvas.current!.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * WORLD,
      y: ((e.clientY - r.top) / r.height) * WORLD,
    };
  };
  const onSkyDown = (e: RPointerEvent<HTMLDivElement>) => {
    const gg = g.current;
    if (gg.status === "over") return;
    if (gg.status === "ready" || gg.status === "paused") start();
    if (gg.mode === "race" && !gg.raceLive) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    gg.aim = { id: e.pointerId, ...toWorld(e) };
  };
  const onSkyMove = (e: RPointerEvent) => {
    const a = g.current.aim;
    if (a && a.id === e.pointerId) Object.assign(a, toWorld(e));
  };
  const onSkyUp = (e: RPointerEvent) => {
    if (g.current.aim?.id === e.pointerId) g.current.aim = null;
  };

  /** Props for an on-screen button held down for one input bit. */
  const hold = (bit: number) => ({
    onPointerDown: (e: RPointerEvent<HTMLButtonElement>) => {
      e.preventDefault();
      // a button inside the sky isn't an aim
      e.stopPropagation();
      e.currentTarget.setPointerCapture?.(e.pointerId);
      const gg = g.current;
      if (gg.status === "ready" || gg.status === "paused") start();
      gg.pad |= bit;
      haptic(4);
    },
    onPointerUp: () => (g.current.pad &= ~bit),
    onPointerCancel: () => (g.current.pad &= ~bit),
    onLostPointerCapture: () => (g.current.pad &= ~bit),
    onContextMenu: (e: React.MouseEvent) => e.preventDefault(),
  });

  const setScheme = (sc: Scheme) => {
    setChosen(sc);
    store(SCHEME_KEY, sc);
    haptic(4);
  };

  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "daily", label: c.daily, daily: true, done: dailyDone },
    ...onlineMode(table, embedded, "race", o.race),
  ];
  const topScore = Math.max(
    1,
    ...(view?.race?.scores ?? []).map((x) => x ?? 0),
  );
  const hideSky = race && (counting || table.phase !== "live");
  const showStart =
    !race && (status === "ready" || status === "paused") && !end;

  const controls = (
    <div className={`${s.bar} ${classic ? s.barClassic : ""}`}>
      {touch ? (
        <div className={s.scheme} role="group" aria-label={t.controls}>
          <button
            type="button"
            aria-pressed={scheme === "aim"}
            onClick={() => setScheme("aim")}
          >
            {t.aim}
          </button>
          <button
            type="button"
            aria-pressed={scheme === "pad"}
            onClick={() => setScheme("pad")}
          >
            {t.pad}
          </button>
        </div>
      ) : (
        <span className={s.keys}>← → ↑ · Space · P</span>
      )}
      {touch && scheme === "aim" && <p className={s.aimHint}>{t.aimHint}</p>}
      {!race && (
        <button
          type="button"
          className={s.pause}
          onClick={pause}
          aria-label={status === "playing" ? t.pause : t.resume}
          disabled={status === "over"}
        >
          {status === "playing" ? "❚❚" : "▶"}
        </button>
      )}
    </div>
  );
  // on a phone the buttons sit in the bottom corners of the sky, under the thumbs
  const touchPad =
    touch && status !== "over" ? (
      <div
        className={`${s.overlay} ${classic ? s.barClassic : ""}`}
        role="group"
        aria-label={t.controls}
      >
        {scheme === "pad" ? (
          <>
            <div className={s.steer}>
              <button
                type="button"
                className={`${s.key} ${s.fly}`}
                aria-label={t.thrust}
                {...hold(IN_THRUST)}
              >
                <span aria-hidden="true">▲</span>
              </button>
              <button
                type="button"
                className={s.key}
                aria-label={t.left}
                {...hold(IN_LEFT)}
              >
                <span aria-hidden="true">↺</span>
              </button>
              <button
                type="button"
                className={s.key}
                aria-label={t.right}
                {...hold(IN_RIGHT)}
              >
                <span aria-hidden="true">↻</span>
              </button>
            </div>
            <button
              type="button"
              className={`${s.key} ${s.fire}`}
              aria-label={t.fire}
              {...hold(IN_FIRE)}
            >
              {t.fire}
            </button>
          </>
        ) : (
          <button
            type="button"
            className={`${s.key} ${s.flyWide}`}
            aria-label={t.thrust}
            {...hold(IN_THRUST)}
          >
            <span aria-hidden="true">▲</span>
            <small>{t.thrust}</small>
          </button>
        )}
      </div>
    ) : null;

  return (
    <GameShell
      locale={locale}
      scene="snake-water"
      modes={modes}
      mode={mode}
      onMode={(m) => {
        if (race && m !== "race") table.leave();
        if (m === "race") table.setProblem(null);
        begin(m as Mode);
      }}
      stats={
        <>
          <Stat label={t.lives}>
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2 L20 21 L12 17 L4 21 Z" fill="currentColor" />
            </svg>
            <b>{Math.max(0, hud.lives)}</b>
          </Stat>
          <Stat label={c.score} hot={hud.score > 0}>
            <StarIcon />
            <b>{hud.score.toLocaleString(locale)}</b>
          </Stat>
          {!race && (
            <Stat label={c.best}>
              <span aria-hidden="true">🏆</span>
              <b>{Math.max(best, hud.score).toLocaleString(locale)}</b>
            </Stat>
          )}
          {!race && (
            <button
              type="button"
              className={`${sh.btn} ${s.teachBtn} ${teachOn ? s.teachOn : ""}`}
              aria-pressed={teachOn}
              aria-label={c.teachBtn}
              title={c.teachBtn}
              onClick={toggleTeach}
            >
              <span aria-hidden="true">🐸</span>
              <span className={s.teachLabel} aria-hidden="true">
                {c.teachBtn}
              </span>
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
      progress={race ? Math.round((hud.score / topScore) * 100) : undefined}
      end={race ? raceEnd : end}
      help={race ? t.race.help : touch ? t.helpTouch : t.help}
      lesson={teachOn && !race ? lesson : null}
      classic={{ on: classic, onToggle: toggleClassic, bg: "#05070d" }}
      overlay={
        race && !raceEnd ? (
          table.phase !== "live" ? (
            <OnlineOverlay table={table} locale={locale} game="spacerocks" />
          ) : (
            <RaceCountdown table={table} locale={locale} game="spacerocks" />
          )
        ) : undefined
      }
      below={
        race ? (
          <div className={s.raceBox}>
            <RaceStrip table={table} locale={locale} />
            {controls}
            <OnlineBar table={table} locale={locale} showTurn={false} />
          </div>
        ) : (
          controls
        )
      }
    >
      <div
        className={`${s.field} ${classic ? s.classic : ""}`}
        style={hideSky ? { filter: "blur(8px)" } : undefined}
        onPointerDown={onSkyDown}
        onPointerMove={onSkyMove}
        onPointerUp={onSkyUp}
        onPointerCancel={onSkyUp}
        onContextMenu={(e) => e.preventDefault()}
      >
        <canvas ref={canvas} className={s.canvas} aria-label="Space Rocks" />
        {touchPad}
        {!race && status === "playing" && (
          <span className={s.waveTag}>{t.waveN(hud.wave)}</span>
        )}
        {showStart && (
          <button
            type="button"
            className={s.startHint}
            onPointerDown={(e) => e.stopPropagation()}
            onClick={start}
          >
            {status === "paused" ? t.paused : touch ? t.startTouch : t.start}
          </button>
        )}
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
