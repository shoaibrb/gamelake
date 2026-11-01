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
import {
  ClockIcon,
  GameShell,
  Stat,
  StarIcon,
  type EndCard,
} from "../shared/GameShell";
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
  advance,
  decodeHits,
  encodeHits,
  hashText,
  moleCount,
  multOf,
  newGame,
  ROUND_MS,
  stars as starsFor,
  whack,
  type Hit,
  type Level,
  type State,
} from "./engine";
import {
  dustBits,
  drawFrame,
  hitBits,
  holeAt,
  layout,
  stepBits,
  strikePoint,
  textBit,
  WORLD,
  type Bit,
  type Mallet,
} from "./draw";
import { moleSfx } from "./sounds";
import { whackStrings } from "./strings";
import { coach, type Tip } from "./teach";
import s from "./whackamole.module.css";

type Mode = "easy" | "medium" | "hard" | "daily" | "race";
type Status = "ready" | "playing" | "paused" | "over";

/** "Teach me" slows the round down so there's time to read Hop's tip. */
const TEACH_SPEED = 0.75;
/** A new coaching line waits at least this long, so each one can be read. */
const TIP_MS = 2200;
/** Race: send the hits so far about this often. */
const RACE_FLUSH_MS = 400;
type RacePub = { seed: number };

const levelOf = (m: Mode): Level =>
  m === "easy" ? "easy" : m === "hard" ? "hard" : "medium";
const bestKey = (m: Mode) =>
  `gl-whackamole-best-${m === "daily" ? `daily-${todayKey()}` : m}`;
const pick = <T,>(l: readonly T[]) => l[Math.floor(Math.random() * l.length)];

/** Keyboard: the physical Q W E / A S D / Z X C block (or the number pad), one key per hole. */
const KEY_ROWS = [
  ["KeyQ", "KeyW", "KeyE"],
  ["KeyA", "KeyS", "KeyD"],
  ["KeyZ", "KeyX", "KeyC"],
];
const PAD_ROWS = [
  ["Numpad7", "Numpad8", "Numpad9"],
  ["Numpad4", "Numpad5", "Numpad6"],
  ["Numpad1", "Numpad2", "Numpad3"],
];
/** What those keys are labelled on each language's keyboard. */
const KEY_LABELS: Record<Locale, string[]> = {
  en: ["QWE", "ASD", "ZXC"],
  es: ["QWE", "ASD", "ZXC"],
  pt: ["QWE", "ASD", "ZXC"],
  tr: ["QWE", "ASD", "ZXC"],
  fr: ["AZE", "QSD", "WXC"],
  de: ["QWE", "ASD", "YXC"],
};
function holeForKey(code: string, level: Level): number {
  const rows = level === "easy" ? 2 : 3;
  for (const table of [KEY_ROWS, PAD_ROWS]) {
    for (let r = 0; r < 3; r++) {
      const c = table[r].indexOf(code);
      if (c < 0) continue;
      // Easy has two rows: the number pad's middle and bottom rows, and Z X C as a second bottom row
      const row =
        rows === 3
          ? r
          : table === PAD_ROWS
            ? Math.max(0, r - 1)
            : Math.min(r, 1);
      return row * 3 + c;
    }
  }
  return -1;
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

export function WhackAMole({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const t = whackStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<Mode>("easy");
  const race = mode === "race";
  const [status, setStatus] = useState<Status>("ready");
  const [hud, setHud] = useState({ score: 0, left: 60, mult: 1 });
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
  const [classic, toggleClassic] = useClassic("whackamole");

  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  // the game lives in refs so the animation loop never waits on React
  const g = useRef({
    st: null as State | null,
    mode: "easy" as Mode,
    status: "ready" as Status,
    /** Game time, ms since the round started. */
    gt: 0,
    last: 0,
    bits: [] as Bit[],
    mallet: null as Mallet,
    hover: null as { x: number; y: number } | null,
    shake: 0,
    classic: false,
    reduced: false,
    touch: false,
    best: 0,
    teach: false,
    coached: false,
    tip: null as Tip | null,
    tipKind: "",
    tipAt: 0,
    tipCheck: 0,
    streakTaught: false,
    finished: false,
    lastHud: "",
    /** Pop-ups already announced with a "bloop". */
    popped: 0,
    lastSec: 60,
    /** Race: hits not sent yet, how many the table has, when we last sent, the local start time. */
    raceBuf: [] as Hit[],
    raceSent: 0,
    raceAt: 0,
    raceStart: 0,
    raceLive: false,
    raceRound: 0,
    raceEnded: false,
  });

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  const syncHud = useCallback(() => {
    const gg = g.current;
    const st = gg.st;
    if (!st) return;
    const left = Math.max(0, Math.ceil((ROUND_MS - gg.gt) / 1000));
    const mult = multOf(st.streak);
    const key = `${st.score}|${left}|${mult}`;
    if (key === gg.lastHud) return;
    gg.lastHud = key;
    setHud({ score: st.score, left, mult });
  }, []);

  /** A fresh round for a mode (race: an empty field until the table hands out the seed). */
  const begin = useCallback(
    (m: Mode) => {
      const gg = g.current;
      const seed =
        m === "daily"
          ? hashText(`whackamole-${todayKey()}`)
          : Math.floor(Math.random() * 2 ** 31);
      const st = newGame(levelOf(m), seed);
      if (m === "race") st.pops = [];
      gg.st = st;
      gg.mode = m;
      gg.status = "ready";
      gg.gt = 0;
      gg.bits = [];
      gg.mallet = null;
      gg.finished = m === "race";
      gg.coached = false;
      gg.tip = null;
      gg.tipKind = "";
      gg.streakTaught = false;
      gg.popped = 0;
      gg.lastSec = 60;
      gg.lastHud = "";
      gg.raceBuf = [];
      gg.raceSent = 0;
      gg.raceRound = 0;
      gg.raceEnded = false;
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

  // ---- race: same seed for both, the table replays every hit and keeps the score ----
  const table = useTable({
    game: "whackamole",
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
    game: "whackamole",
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
      setStatus("playing");
    }
  }, [raceLive]);
  // a new race round (or back after a reload): the table's seed, and the hits it already has
  useEffect(() => {
    if (!race || !racePub || !view?.race || view.round === g.current.raceRound)
      return;
    const gg = g.current;
    gg.raceRound = view.round;
    const mine = (view.race.mine as { hits?: string } | undefined) ?? {};
    const st = newGame("medium", racePub.seed);
    const hits = decodeHits(mine.hits ?? "") ?? [];
    for (const [h, tt] of hits) whack(st, h, tt);
    st.ev = [];
    gg.st = st;
    gg.raceStart = table.local(view.race.startsAt);
    gg.gt = Math.max(0, Date.now() - gg.raceStart);
    gg.popped = st.next;
    gg.raceBuf = [];
    gg.raceSent = hits.length;
    gg.raceAt = performance.now();
    gg.raceEnded = false;
    gg.bits = [];
    gg.status =
      view.status !== "playing" ? "over" : gg.raceLive ? "playing" : "ready";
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
  // left the table (or it closed): back to an empty field for the next opponent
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

  /** Send the hits made since the last message (the table replays them against the schedule). */
  const flushRace = useCallback(
    (final = false) => {
      const gg = g.current;
      if (gg.mode !== "race" || gg.raceEnded) return;
      if (!gg.raceBuf.length && !final) return;
      table.send({
        t: "race",
        d: {
          from: gg.raceSent,
          hits: encodeHits(gg.raceBuf),
          ...(final ? { end: true } : {}),
        },
      });
      gg.raceSent += gg.raceBuf.length;
      gg.raceBuf = [];
      gg.raceAt = performance.now();
      if (final) gg.raceEnded = true;
    },
    [table],
  );
  const flushRef = useRef(flushRace);
  flushRef.current = flushRace;

  useEffect(() => {
    setProfile(loadProfile());
    setDailyDone(!!store(`gl-whackamole-daily-${todayKey()}`));
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    setTouch(coarse);
    g.current.touch = coarse;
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
      setStatus("playing");
      if (!gg.teach) say("happy", pick(t.hop.start));
    }
  }, [say, t]);
  const pause = useCallback(() => {
    const gg = g.current;
    if (gg.mode === "race") return;
    if (gg.status === "playing") {
      gg.status = "paused";
      setStatus("paused");
    } else if (gg.status === "paused" || gg.status === "ready") start();
  }, [start]);

  /** Bring the game clock up to now. */
  const tickClock = (now: number) => {
    const gg = g.current;
    if (gg.mode === "race") {
      if (gg.raceLive && gg.status === "playing")
        gg.gt = Math.min(ROUND_MS, Math.max(gg.gt, Date.now() - gg.raceStart));
    } else if (gg.status === "playing") {
      gg.gt = Math.min(
        ROUND_MS,
        gg.gt + Math.min(100, now - gg.last) * (gg.teach ? TEACH_SPEED : 1),
      );
    }
    gg.last = now;
  };
  const clockRef = useRef(tickClock);
  clockRef.current = tickClock;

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
    const level = levelOf(m);
    const practice = gg.coached;
    const nStars = starsFor(level, st.score);
    const won = nStars >= 1;
    const p = profile ?? loadProfile();
    const daily = m === "daily" ? todayKey() : null;
    const r = recordGame(p, {
      won,
      score: st.score,
      difficulty: `whackamole-${level}`,
      daily,
      practice,
    });
    setProfile({ ...p });
    if (daily) {
      store(`gl-whackamole-daily-${daily}`, 1);
      setDailyDone(true);
    }
    const prevBest = store<number>(bestKey(m)) ?? 0;
    const newBest = !practice && st.score > prevBest;
    if (newBest) {
      store(bestKey(m), st.score);
      setBest(st.score);
      gg.best = st.score;
    }
    moleSfx.whistle();
    say(
      won ? "win" : "lost",
      practice
        ? t.teach.practice
        : nStars >= 3
          ? pick(t.hop.great)
          : pick(t.hop.ok),
    );
    if (won) {
      setTimeout(() => sfx.win(), 450);
      if (!gg.classic && !gg.reduced) particles.current?.fireworks();
    }
    gg.tip = null;
    setTimeout(
      () =>
        setEnd({
          result: won ? "won" : "lost",
          title: t.overTitle,
          body: practice ? `${t.overBody} ${t.teach.practice}` : t.overBody,
          stars: nStars,
          cells: [
            { label: c.score, value: st.score.toLocaleString(locale) },
            { label: t.hits, value: `${st.hits}/${moleCount(st)}` },
            { label: t.bestCombo, value: String(st.bestStreak) },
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
      900,
    );
  }, [profile, say, t, c, locale]);
  const finishRef = useRef(finish);
  finishRef.current = finish;

  /** Hop's tip for the field as it is now; a new kind of tip is said out loud (not too often). */
  const showTip = (kind: Tip["kind"], urgent: boolean) => {
    const gg = g.current;
    const now = performance.now();
    if (kind === gg.tipKind || (!urgent && now - gg.tipAt < TIP_MS)) return;
    if (now - gg.tipAt < 700) return;
    gg.tipKind = kind;
    gg.tipAt = now;
    const text = t.teach.on[kind];
    setLesson(text);
    say(urgent ? "nervous" : "think", text);
  };
  const refreshTip = () => {
    const gg = g.current;
    if (!gg.teach || !gg.st || gg.mode === "race") {
      gg.tip = null;
      return;
    }
    gg.tip = coach(gg.st, gg.gt);
    if (gg.tip)
      showTip(gg.tip.kind, gg.tip.kind === "turtle" || gg.tip.kind === "gold");
  };
  const tipRef = useRef(refreshTip);
  tipRef.current = refreshTip;

  /** What just happened: sounds, sparkles and Hop. */
  const react = (st: State) => {
    const gg = g.current;
    const holes = layout(st.level);
    const lake = !gg.classic;
    for (const ev of st.ev) {
      const at = strikePoint(holes[ev.hole]);
      if (ev.k === "escape") {
        if (ev.streak >= 3) {
          moleSfx.escape();
          if (!gg.teach) say("nervous", t.hop.lost);
        }
        continue;
      }
      gg.bits.push(...hitBits(at.x, at.y, ev.kind, gg.reduced));
      if (ev.kind === "turtle") {
        moleSfx.turtle();
        if (ev.pts)
          gg.bits.push(textBit(at.x, at.y - 60, `${ev.pts}`, "#FF8A8A"));
        gg.shake = 14;
        haptic([30, 40, 70]);
        if (!gg.reduced) {
          setShake(true);
          setTimeout(() => setShake(false), 400);
        }
        if (!gg.teach) say("nervous", pick(t.hop.turtle));
        continue;
      }
      if (ev.kind === "gold") {
        moleSfx.gold();
        gg.shake = Math.max(gg.shake, 8);
        haptic(18);
        gg.bits.push(textBit(at.x, at.y - 70, `+${ev.pts}`, "#FFD23F", 74, 60));
        if (lake) {
          const p = toStage(at.x, at.y);
          particles.current?.ripple(p.x, p.y, 80, "#FFD23F");
        }
        if (!gg.teach) say("happy", pick(t.hop.gold));
      } else {
        moleSfx.bonk(ev.mult);
        gg.shake = Math.max(gg.shake, 3);
        haptic(8);
        gg.bits.push(textBit(at.x, at.y - 60, `+${ev.pts}`, "#FFFFFF"));
      }
      if (ev.up) {
        moleSfx.comboUp(ev.mult);
        gg.bits.push(textBit(500, 330, `×${ev.mult}!`, "#C8F53B", 96, 70));
        if (gg.teach && !gg.streakTaught) {
          gg.streakTaught = true;
          showTip("streak", true);
        } else if (!gg.teach) say("happy", t.hop.combo(ev.mult));
      }
    }
    st.ev = [];
  };
  const reactRef = useRef(react);
  reactRef.current = react;

  const toggleTeach = () => {
    unlock();
    const gg = g.current;
    const on = !gg.teach;
    gg.teach = on;
    setTeachOn(on);
    if (on) {
      if (gg.status !== "ready") gg.coached = true;
      gg.tipKind = "";
      gg.tipAt = 0;
      setLesson(t.teach.hello);
      say("think", t.teach.hello);
      gg.tipAt = performance.now();
      tipRef.current();
    } else {
      gg.tip = null;
      setLesson(null);
    }
    haptic(4);
  };

  /** A whack at `hole` (−1: the grass) with the mallet landing at world (x, y). */
  const strike = (hole: number, x: number, y: number) => {
    const gg = g.current;
    const st = gg.st;
    if (!st) return;
    const now = performance.now();
    clockRef.current(now);
    gg.mallet = { x, y, at: now };
    // whole milliseconds, exactly as the table will replay them
    const tt = Math.floor(gg.gt);
    const i = hole >= 0 ? whack(st, hole, tt) : -1;
    if (i >= 0) {
      if (gg.mode === "race") gg.raceBuf.push([hole, tt]);
      reactRef.current(st);
    } else {
      moleSfx.thud();
      const h = hole >= 0 ? layout(st.level)[hole] : null;
      gg.bits.push(...dustBits(x, h ? h.y : y + 40, gg.reduced));
      if (st.ev.length) reactRef.current(st);
    }
  };
  const strikeRef = useRef(strike);
  strikeRef.current = strike;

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
      clockRef.current(now);
      if (gg.status === "playing") {
        advance(st, Math.floor(gg.gt));
        if (st.ev.length) reactRef.current(st);
        // a soft bloop for every mole that pops up
        while (gg.popped < st.next) {
          const p = st.pops[gg.popped++];
          if (gg.gt - p.at < 200) moleSfx.pop(p.hole);
        }
        const left = Math.ceil((ROUND_MS - gg.gt) / 1000);
        if (left !== gg.lastSec) {
          gg.lastSec = left;
          if (left === 10 && !gg.teach && !racing) say("nervous", t.hop.hurry);
          if (left <= 5 && left > 0) moleSfx.tick(left === 1);
        }
        if (gg.teach && now - gg.tipCheck > 90) {
          gg.tipCheck = now;
          tipRef.current();
        }
        syncHud();
        if (racing) {
          if (gg.gt >= ROUND_MS) {
            flushRef.current(true);
            gg.status = "over";
            setStatus("over");
            moleSfx.whistle();
            say("think", o.gameOverWait);
          } else if (now - gg.raceAt > RACE_FLUSH_MS) flushRef.current();
        } else if (gg.gt >= ROUND_MS) finishRef.current();
      }

      const k = fdt / (1000 / 60);
      gg.bits = stepBits(gg.bits, k);
      gg.shake = Math.max(0, gg.shake - 1.2 * k);
      const ctx = cv.getContext("2d")!;
      const level = st.level;
      const labels = KEY_LABELS[locale];
      drawFrame(ctx, {
        st,
        gt: gg.gt,
        look: gg.classic ? "classic" : "lake",
        now,
        px: (W * dpr) / WORLD,
        bits: gg.bits,
        mallet: gg.mallet,
        hover: gg.touch ? null : gg.hover,
        shake: gg.shake,
        tip: gg.teach && gg.status === "playing" ? gg.tip : null,
        keys: gg.touch
          ? null
          : labels
              .slice(0, level === "easy" ? 2 : 3)
              .flatMap((row) => [...row]),
        reduced: gg.reduced,
      });
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // keyboard: one key per hole
  useEffect(() => {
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
      if (typing(e) || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      const gg = g.current;
      if (e.key === "p" || e.key === "P" || e.key === "Escape") {
        if (gg.status === "playing" || gg.status === "paused") {
          e.preventDefault();
          pause();
        }
        return;
      }
      if (
        !gg.st ||
        gg.status === "over" ||
        document.querySelector("[role=dialog]")
      )
        return;
      const hole = holeForKey(e.code, gg.st.level);
      const startKey = e.key === " " || e.key === "Enter";
      if (hole < 0 && !startKey) return;
      if (gg.status === "ready" || gg.status === "paused") {
        e.preventDefault();
        start();
        return;
      }
      if (hole < 0 || gg.status !== "playing") return;
      if (gg.mode === "race" && !gg.raceLive) return;
      e.preventDefault();
      const p = strikePoint(layout(gg.st.level)[hole]);
      strikeRef.current(hole, p.x, p.y);
    };
    window.addEventListener("keydown", down);
    return () => window.removeEventListener("keydown", down);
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
      __mole?: () => unknown;
      __moleSkip?: (ms: number) => void;
    };
    if (!w.__GL_TEST__) return;
    w.__mole = () => {
      const gg = g.current;
      const st = gg.st;
      if (!st) return null;
      const holes = layout(st.level);
      return {
        status: gg.status,
        mode: gg.mode,
        gt: gg.gt,
        score: st.score,
        hits: st.hits,
        streak: st.streak,
        coached: gg.coached,
        tip: gg.tip,
        sent: gg.raceSent,
        level: st.level,
        up: st.open
          .map((i) => ({ i, ...st.pops[i] }))
          .filter((p) => gg.gt >= p.at + 80 && gg.gt <= p.at + p.dur - 60)
          .map((p) => ({
            ...p,
            x: holes[p.hole].x,
            y: holes[p.hole].y - 90 * holes[p.hole].s,
          })),
      };
    };
    w.__moleSkip = (ms) => {
      g.current.gt = Math.min(ROUND_MS, g.current.gt + ms);
    };
  }, []);

  /* ---------- pointer: tap a hole (several fingers at once are fine) ---------- */
  const toWorld = (e: RPointerEvent) => {
    const r = canvas.current!.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * WORLD,
      y: ((e.clientY - r.top) / r.height) * WORLD,
    };
  };
  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    const gg = g.current;
    if (!gg.st || gg.status === "over") return;
    e.preventDefault();
    if (gg.status === "ready" || gg.status === "paused") {
      start();
      return;
    }
    if (gg.mode === "race" && !gg.raceLive) return;
    const p = toWorld(e);
    if (e.pointerType === "mouse") gg.hover = p;
    strikeRef.current(holeAt(gg.st.level, p.x, p.y), p.x, p.y);
  };
  const onMove = (e: RPointerEvent) => {
    if (e.pointerType !== "mouse") return;
    g.current.hover = toWorld(e);
  };
  const onLeave = () => {
    g.current.hover = null;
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
  const hideField = race && (counting || table.phase !== "live");
  const showStart =
    !race && (status === "ready" || status === "paused") && !end;

  const controls = (
    <div className={s.bar}>
      <span className={s.keys}>
        {touch
          ? ""
          : `${KEY_LABELS[locale].map((r) => [...r].join(" ")).join(" / ")} · P`}
      </span>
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
          <Stat label={t.time} hot={hud.left <= 10 && status === "playing"}>
            <ClockIcon />
            <b>{hud.left}</b>
          </Stat>
          <Stat label={c.score} hot={hud.score > 0}>
            <StarIcon />
            <b>{hud.score.toLocaleString(locale)}</b>
          </Stat>
          <Stat label={t.combo} hot={hud.mult > 1}>
            <b>×{hud.mult}</b>
          </Stat>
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
      progress={
        race
          ? Math.round((hud.score / topScore) * 100)
          : Math.round((hud.left / 60) * 100)
      }
      end={race ? raceEnd : end}
      help={race ? t.race.help : touch ? t.helpTouch : t.help}
      lesson={teachOn && !race ? lesson : null}
      classic={{ on: classic, onToggle: toggleClassic, bg: "#2a0a08" }}
      overlay={
        race && !raceEnd ? (
          table.phase !== "live" ? (
            <OnlineOverlay table={table} locale={locale} game="whackamole" />
          ) : (
            <RaceCountdown table={table} locale={locale} game="whackamole" />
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
          controls
        )
      }
    >
      <div
        className={`${s.field} ${classic ? s.classic : ""} ${touch ? "" : s.mallet}`}
        style={hideField ? { filter: "blur(8px)" } : undefined}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        onContextMenu={(e) => e.preventDefault()}
      >
        <canvas ref={canvas} className={s.canvas} aria-label="Whack-a-Mole" />
        {showStart && (
          <button
            type="button"
            className={s.startHint}
            onPointerDown={(e) => e.stopPropagation()}
            onClick={start}
          >
            {status === "paused" ? t.paused : touch ? t.startTouch : t.start}
            {status === "ready" && best > 0 && (
              <small>🏆 {best.toLocaleString(locale)}</small>
            )}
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
