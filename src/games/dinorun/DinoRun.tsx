"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as RPointerEvent,
} from "react";
import type { Locale } from "@/lib/i18n";
import { dailyNumber } from "../minesweeper/engine";
import { GameShell, Stat, StarIcon, type EndCard } from "../shared/GameShell";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { useClassic } from "../shared/Classic";
import { takeDailyLink, todayKey } from "../shared/dailies";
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
  decodeInputs,
  DINO_X,
  encodeInputs,
  GROUND_Y,
  hashText,
  IN_DUCK,
  IN_JUMP,
  metres,
  newGame,
  run,
  score as scoreOf,
  stars as starsFor,
  step,
  TPS,
  UNITS_PER_M,
  VIEW_H,
  VIEW_W,
  type Rules,
  type State,
} from "./engine";
import {
  burstBits,
  drawFrame,
  dustBits,
  stepBits,
  textBit,
  type Bit,
  type Ghost,
} from "./draw";
import { runSfx } from "./sounds";
import { dinoRunStrings } from "./strings";
import { coach, type Tip } from "./teach";
import s from "./dinorun.module.css";

type Mode = "easy" | "medium" | "hard" | "daily" | "race";
type Status = "ready" | "playing" | "paused" | "over";
/** Race mode: the table hands out one seed for everyone. */
type RacePub = { seed: number };

const STEP_MS = 1000 / TPS;
/** "Teach me" slows the run down a little so there's time to read Hop's tip. */
const TEACH_SPEED = 0.75;
/** A touch that hasn't moved after this long is a jump (a quick swipe down is a duck instead). */
const TAP_MS = 45;
/** How far (CSS px) a finger has to move down to count as a swipe down. */
const SWIPE_PX = 16;

const rulesOf = (m: Mode): Rules =>
  m === "easy"
    ? "easy"
    : m === "hard"
      ? "hard"
      : m === "race"
        ? "race"
        : "medium";
const bestKey = (m: Mode) =>
  `gl-dinorun-best-${m === "daily" ? `daily-${todayKey()}` : m}`;
const pick = <T,>(l: readonly T[]) => l[Math.floor(Math.random() * l.length)];

/** Keep a finger's moves coming to this element even when it slides off (fine if it can't). */
function capture(e: RPointerEvent<Element>) {
  try {
    e.currentTarget.setPointerCapture(e.pointerId);
  } catch {
    /* the pointer is already gone */
  }
}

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

export function DinoRun({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const t = dinoRunStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<Mode>("easy");
  const race = mode === "race";
  const [status, setStatus] = useState<Status>("ready");
  const [hud, setHud] = useState({ score: 0, berries: 0, lives: 3 });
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
  const [touch, setTouch] = useState(false);
  const [emote, setEmote] = useState<{
    text: string;
    mine: boolean;
    key: number;
  } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [classic, toggleClassic] = useClassic("dinorun");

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
    /** The finger on the shore: still deciding (tap or swipe), jumping, or ducking. */
    finger: null as {
      id: number;
      y: number;
      at: number;
      mode: "wait" | "jump" | "duck";
    } | null,
    /** The duck button (phones). */
    duckBtn: false,
    /** Ticks a quick tap / flick keeps its input, so even the shortest one is seen. */
    jumpLatch: 0,
    duckLatch: 0,
    bits: [] as Bit[],
    shake: 0,
    squash: 0,
    classic: false,
    reduced: false,
    best: 0,
    teach: false,
    coached: false,
    tip: null as Tip | null,
    tipKey: "",
    /** Teach me: the jump Hop chose for each obstacle (tap or hold). */
    plans: new Map<number, "tap" | "hold">(),
    finished: false,
    lastHud: "",
    nightSaid: 0,
    /** Race: inputs since the last message, the ticks the table already has, and when we last sent. */
    raceBuf: [] as number[],
    raceSent: 0,
    raceAt: 0,
    raceLive: false,
    raceRound: 0,
    /** The opponent's ghost (race). */
    ghost: null as Ghost | null,
  });

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  const syncHud = useCallback(() => {
    const st = g.current.st;
    if (!st) return;
    const sc = scoreOf(st);
    const key = `${sc}|${st.berries}|${st.lives}`;
    if (key === g.current.lastHud) return;
    g.current.lastHud = key;
    setHud({ score: sc, berries: st.berries, lives: st.lives });
  }, []);

  /** A fresh run for a mode (race: an empty shore until the table hands out the seed). */
  const begin = useCallback(
    (m: Mode) => {
      const gg = g.current;
      const seed =
        m === "daily"
          ? hashText(`dinorun-${todayKey()}`)
          : Math.floor(Math.random() * 2 ** 31);
      gg.st = newGame(rulesOf(m), seed);
      gg.mode = m;
      gg.status = "ready";
      gg.acc = 0;
      gg.bits = [];
      gg.finger = null;
      gg.duckBtn = false;
      gg.jumpLatch = 0;
      gg.duckLatch = 0;
      gg.finished = m === "race";
      gg.coached = false;
      gg.tip = null;
      gg.tipKey = "";
      gg.plans.clear();
      gg.lastHud = "";
      gg.nightSaid = 0;
      gg.squash = 0;
      gg.raceBuf = [];
      gg.raceSent = 0;
      gg.raceRound = 0;
      gg.ghost = null;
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

  // ---- race: same seed for both, the table replays every input and keeps the distance ----
  const table = useTable({
    game: "dinorun",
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
    game: "dinorun",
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
    const st = newGame("race", racePub.seed);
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
    gg.lastHud = "";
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
  // left the table (or it closed): back to an empty shore for the next opponent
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
  // the opponent's ghost: running beside you while their run lasts, left behind where they fell
  useEffect(() => {
    const gg = g.current;
    const r = view?.race;
    if (!race || !view || !r || view.status === "waiting") {
      gg.ghost = null;
      return;
    }
    const opp = view.seats.findIndex((p, i) => i !== view.you && p && !p.bot);
    if (opp < 0) {
      gg.ghost = null;
      return;
    }
    const m = r.scores[opp] ?? 0;
    const out = r.times[opp] != null || view.status === "over";
    gg.ghost = {
      run: m * UNITS_PER_M,
      out,
      name: view.seats[opp]?.name ?? "…",
      label: out ? t.race.ghostOut(m) : null,
    };
  }, [race, view, t]);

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
    setDailyDone(!!store(`gl-dinorun-daily-${todayKey()}`));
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
      gg.finger = null;
      gg.duckBtn = false;
      setStatus("paused");
    } else if (gg.status === "paused" || gg.status === "ready") start();
  }, [start]);

  const toStage = (x: number, y: number) => {
    const cv = canvas.current?.getBoundingClientRect();
    const sr = stage.current?.getBoundingClientRect();
    if (!cv || !sr) return { x: 0, y: 0 };
    return {
      x: cv.left - sr.left + (x / VIEW_W) * cv.width,
      y: cv.top - sr.top + (y / VIEW_H) * cv.height,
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
    const sc = scoreOf(st);
    const stars = starsFor(st);
    const won = stars >= 1;
    const p = profile ?? loadProfile();
    const daily = m === "daily" ? todayKey() : null;
    const r = recordGame(p, {
      won,
      score: sc,
      difficulty: `dinorun-${rulesOf(m)}`,
      daily,
      practice,
    });
    setProfile({ ...p });
    if (daily) {
      store(`gl-dinorun-daily-${daily}`, 1);
      setDailyDone(true);
    }
    const prevBest = store<number>(bestKey(m)) ?? 0;
    const newBest = !practice && sc > prevBest;
    if (newBest) {
      store(bestKey(m), sc);
      setBest(sc);
      gg.best = sc;
    }
    say(
      won ? "win" : "lost",
      practice
        ? t.teach.practice
        : newBest && prevBest > 0
          ? t.hop.newBest
          : t.overBody,
    );
    if (newBest && prevBest > 0) {
      sfx.win();
      if (!gg.classic && !gg.reduced) particles.current?.fireworks();
    }
    gg.tip = null;
    setTimeout(
      () =>
        setEnd({
          result: won ? "won" : "lost",
          title: t.overTitle,
          body: practice ? `${t.overBody} ${t.teach.practice}` : t.overBody,
          stars,
          cells: [
            { label: t.distance, value: t.m(metres(st)) },
            { label: t.berries, value: String(st.berries) },
            { label: c.score, value: sc.toLocaleString(locale) },
            {
              label: c.best,
              value: Math.max(prevBest, practice ? 0 : sc).toLocaleString(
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
      650,
    );
  }, [profile, say, t, c, locale]);
  const finishRef = useRef(finish);
  finishRef.current = finish;

  /** What happened in the last tick: sounds, dust, sparkles and Hop. */
  const react = (st: State) => {
    const gg = g.current;
    const cl = gg.classic;
    const lake = !cl;
    for (const ev of st.ev) {
      switch (ev.k) {
        case "jump":
          if (ev.high) runSfx.high(cl);
          else {
            runSfx.jump(cl);
            gg.squash = -1;
            if (lake) gg.bits.push(...dustBits(DINO_X + 4, 4, gg.reduced));
          }
          break;
        case "land":
          runSfx.land(cl, ev.drop);
          gg.squash = Math.min(1, ev.drop / 9);
          if (lake) gg.bits.push(...dustBits(DINO_X + 4, 6, gg.reduced));
          break;
        case "duck":
          runSfx.duck(cl);
          break;
        case "berry":
          runSfx.berry(cl, ev.n);
          if (lake) {
            gg.bits.push(
              ...burstBits(
                ev.x,
                GROUND_Y - ev.y,
                ["#5B6CFF", "#FF4F8B", "#FFE36B"],
                gg.reduced,
                8,
              ),
            );
            gg.bits.push(
              textBit(ev.x, GROUND_Y - ev.y - 14, "+10", "#FFE36B", 14),
            );
          }
          if (ev.n === 5 && !gg.teach) say("happy", pick(t.hop.berry));
          break;
        case "close":
          if (!gg.teach && Math.random() < 0.5) say("happy", pick(t.hop.close));
          break;
        case "milestone":
          runSfx.milestone(cl);
          haptic(6);
          if (!gg.teach) say("happy", t.hop.milestone(ev.m));
          if (lake && !gg.reduced) {
            const p = toStage(DINO_X + 60, 230);
            particles.current?.ripple(p.x, p.y, 60, "#C8F53B");
          }
          break;
        case "hit": {
          const over = ev.lives <= 0;
          if (over) runSfx.crash(cl);
          else runSfx.bump(cl);
          haptic(over ? [50, 40, 90] : 30);
          gg.shake = over ? 14 : 8;
          if (lake)
            gg.bits.push(
              ...burstBits(
                ev.x,
                GROUND_Y - ev.y,
                ["#FFF8EA", "#FFC94D", "#FF8A57"],
                gg.reduced,
                over ? 16 : 10,
              ),
            );
          if (!gg.reduced) {
            setShake(true);
            setTimeout(() => setShake(false), 380);
          }
          if (!over && !gg.teach)
            say(
              ev.lives === 1 ? "nervous" : "lost",
              ev.lives === 1 ? t.hop.last : pick(t.hop.oops),
            );
          break;
        }
        case "over":
          gg.finger = null;
          if (gg.mode === "race") {
            flushRef.current();
            say("lost", o.gameOverWait);
          } else finishRef.current();
          break;
      }
    }
  };
  const reactRef = useRef(react);
  reactRef.current = react;

  /** Hop's coaching for the shore as it is now; a new tip is said out loud. */
  const refreshTip = () => {
    const gg = g.current;
    if (!gg.teach || !gg.st || gg.mode === "race") {
      gg.tip = null;
      return;
    }
    if (gg.plans.size > 40) gg.plans.clear();
    gg.tip = coach(gg.st, 0, gg.plans);
    const tip = gg.tip;
    const key = tip ? `${tip.kind}|${tip.now}` : "";
    if (!tip || key === gg.tipKey) return;
    gg.tipKey = key;
    const text = t.teach.on[tip.kind];
    setLesson(text);
    if (tip.act === "none") say("think", text);
    else if (tip.now)
      say(
        "nervous",
        `${tip.act === "duck" ? t.tags.duck : tip.act === "hold" ? t.tags.hold : t.tags.jump} ${text}`,
      );
    else say("think", t.teach.ready);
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
      gg.tipKey = "";
      setLesson(t.teach.hello);
      say("think", t.teach.hello);
    } else {
      gg.tip = null;
      setLesson(null);
    }
    haptic(4);
  };

  /** The input bits for this tick: keys, the finger on the shore and the duck button. */
  const inputNow = () => {
    const gg = g.current;
    const k = gg.keys;
    let b = 0;
    const f = gg.finger;
    if (k.has("jump") || f?.mode === "jump" || gg.jumpLatch > 0) b |= IN_JUMP;
    if (k.has("duck") || f?.mode === "duck" || gg.duckBtn || gg.duckLatch > 0)
      b |= IN_DUCK;
    if (gg.jumpLatch > 0) gg.jumpLatch--;
    if (gg.duckLatch > 0) gg.duckLatch--;
    return b;
  };
  const inputRef = useRef(inputNow);
  inputRef.current = inputNow;

  /* ---------- the loop ---------- */
  useEffect(() => {
    let raf = 0;
    let lastFrame = performance.now();
    let tickN = 0;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const cv = canvas.current;
      const gg = g.current;
      const st = gg.st;
      if (!cv || !st) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const W = cv.clientWidth;
      if (!W) return;
      const wPx = Math.round(W * dpr);
      const hPx = Math.round((W * dpr * VIEW_H) / VIEW_W);
      if (cv.width !== wPx || cv.height !== hPx) {
        cv.width = wPx;
        cv.height = hPx;
      }
      const fdt = Math.min(100, now - lastFrame);
      lastFrame = now;
      // a touch that hasn't swiped down by now is a jump
      const f = gg.finger;
      if (f && f.mode === "wait" && now - f.at >= TAP_MS) f.mode = "jump";

      const racing = gg.mode === "race";
      const running =
        gg.status === "playing" && (!racing || gg.raceLive) && !st.over;
      if (running) {
        gg.acc +=
          Math.min(100, now - gg.last) *
          (gg.teach && !racing ? TEACH_SPEED : 1);
        gg.last = now;
        let n = 0;
        while (gg.acc >= STEP_MS && n < 6) {
          gg.acc -= STEP_MS;
          n++;
          const b = inputRef.current();
          step(st, b);
          if (racing) gg.raceBuf.push(b);
          if (st.ev.length) reactRef.current(st);
          if (gg.teach && ++tickN % 3 === 0) tipRef.current();
          if (st.over) break;
        }
        if (n >= 6) gg.acc = 0;
        syncHud();
        if (racing && (st.over || now - gg.raceAt > 1000)) flushRef.current();
        // running dust
        if (
          !gg.classic &&
          st.ground &&
          !st.over &&
          Math.random() < 0.08 * (fdt / STEP_MS)
        )
          gg.bits.push(...dustBits(DINO_X, 1, gg.reduced));
      } else gg.last = now;

      const k = fdt / STEP_MS;
      gg.bits = stepBits(gg.bits, k);
      gg.shake = Math.max(0, gg.shake - 1 * k);
      gg.squash *= Math.pow(0.8, k);
      const ctx = cv.getContext("2d")!;
      drawFrame(ctx, {
        st,
        look: gg.classic ? "classic" : "lake",
        now,
        px: wPx / VIEW_W,
        bits: gg.bits,
        shake: gg.shake,
        squash: gg.squash,
        reduced: gg.reduced,
        tip: gg.teach && gg.status !== "over" ? gg.tip : null,
        tags: t.tags,
        ghost: gg.ghost,
        score: scoreOf(st),
        best: Math.max(gg.best, gg.mode === "race" ? 0 : scoreOf(st)),
        crashed: st.over,
      });
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // keyboard
  useEffect(() => {
    const map: Record<string, string> = {
      " ": "jump",
      ArrowUp: "jump",
      w: "jump",
      ArrowDown: "duck",
      s: "duck",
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
      if (e.repeat) return;
      gg.keys.add(k);
      // a press is always seen for at least one tick
      if (k === "jump") gg.jumpLatch = 1;
      if (gg.status === "ready" || gg.status === "paused") start();
    };
    const up = (e: KeyboardEvent) => {
      const k = keyOf(e);
      if (k) g.current.keys.delete(k);
    };
    const blur = () => {
      g.current.keys.clear();
      g.current.finger = null;
      g.current.duckBtn = false;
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
      __dino?: () => unknown;
      __dinoSet?: (f: (st: State) => void) => void;
    };
    if (!w.__GL_TEST__) return;
    w.__dino = () => {
      const gg = g.current;
      const st = gg.st;
      return (
        st && {
          status: gg.status,
          mode: gg.mode,
          m: metres(st),
          score: scoreOf(st),
          berries: st.berries,
          lives: st.lives,
          tick: st.tick,
          over: st.over,
          h: st.h,
          ducking: st.ducking,
          ground: st.ground,
          v: st.v,
          obs: st.obs.map((x) => ({
            kind: x.kind,
            x: x.x,
            w: x.w,
            y: x.y,
            h: x.h,
          })),
          tip: gg.tip,
          coached: gg.coached,
          sent: gg.raceSent,
          ghost: gg.ghost,
        }
      );
    };
    w.__dinoSet = (f) => {
      if (g.current.st) f(g.current.st);
    };
  }, []);

  /* ---------- touch / mouse on the shore: tap to jump (hold = higher), swipe down to duck ---------- */
  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    const gg = g.current;
    if (gg.status === "over") return;
    if (e.button !== undefined && e.button > 0) return;
    if (gg.status === "ready" || gg.status === "paused") start();
    if (gg.mode === "race" && !gg.raceLive) return;
    capture(e);
    // a mouse can't swipe: it jumps straight away
    gg.finger = {
      id: e.pointerId,
      y: e.clientY,
      at: performance.now(),
      mode: e.pointerType === "mouse" ? "jump" : "wait",
    };
    if (e.pointerType === "mouse") gg.jumpLatch = 1;
  };
  const onMove = (e: RPointerEvent) => {
    const f = g.current.finger;
    if (!f || f.id !== e.pointerId) return;
    if (e.clientY - f.y > SWIPE_PX && f.mode !== "duck") {
      f.mode = "duck";
      haptic(4);
    }
  };
  const onUp = (e: RPointerEvent) => {
    const gg = g.current;
    const f = gg.finger;
    if (!f || f.id !== e.pointerId) return;
    if (f.mode === "wait") gg.jumpLatch = 2;
    else if (f.mode === "duck") gg.duckLatch = 16;
    gg.finger = null;
  };

  const duckProps = {
    onPointerDown: (e: RPointerEvent<HTMLButtonElement>) => {
      e.preventDefault();
      e.stopPropagation();
      capture(e);
      const gg = g.current;
      if (gg.status === "ready" || gg.status === "paused") start();
      gg.duckBtn = true;
      haptic(4);
    },
    onPointerUp: () => (g.current.duckBtn = false),
    onPointerCancel: () => (g.current.duckBtn = false),
    onLostPointerCapture: () => (g.current.duckBtn = false),
    onContextMenu: (e: React.MouseEvent) => e.preventDefault(),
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
  const hideShore = race && (counting || table.phase !== "live");
  const showStart =
    !race && (status === "ready" || status === "paused") && !end;

  const controls = (
    <div className={`${s.bar} ${classic ? s.barClassic : ""}`}>
      <span className={s.keys}>{touch ? t.hint : "Space / ↑ · ↓ · P"}</span>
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
          {mode === "easy" && (
            <Stat label={t.lives}>
              <span aria-hidden="true">❤️</span>
              <b>{Math.max(0, hud.lives)}</b>
            </Stat>
          )}
          <Stat label={c.score} hot={hud.score > 0}>
            <StarIcon />
            <b>{hud.score.toLocaleString(locale)}</b>
          </Stat>
          {!race && (
            <Stat label={t.berries}>
              <span aria-hidden="true">🫐</span>
              <b>{hud.berries}</b>
            </Stat>
          )}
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
      classic={{ on: classic, onToggle: toggleClassic, bg: "#f7f7f7" }}
      overlay={
        race && !raceEnd ? (
          table.phase !== "live" ? (
            <OnlineOverlay table={table} locale={locale} game="dinorun" />
          ) : (
            <RaceCountdown table={table} locale={locale} game="dinorun" />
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
        style={hideShore ? { filter: "blur(8px)" } : undefined}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onContextMenu={(e) => e.preventDefault()}
      >
        <canvas ref={canvas} className={s.canvas} aria-label="Dino Run" />
        {touch && status !== "over" && (
          <button
            type="button"
            className={s.duckBtn}
            aria-label={t.duck}
            {...duckProps}
          >
            <span aria-hidden="true">↓</span>
          </button>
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
