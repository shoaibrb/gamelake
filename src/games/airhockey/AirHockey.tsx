"use client";

import { gameName } from "@/lib/gameNames";
import { HOLD_EVENT } from "../shared/turnHold";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as RPointerEvent,
} from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, Stat, type EndCard } from "../shared/GameShell";
import { chrome, vsStrings } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, setMusicIntensity, setMusicTrack, unlock } from "../shared/sfx";
import { ahSfx, airMusic } from "./audio";
import { finishVs, readTally, type VsMode } from "../shared/vs";
import { useTableSize } from "../cards/useTableSize";
import { BOT, botTarget, newBot, type Bot } from "./ai";
import {
  aim,
  H,
  HAND_SPEED,
  HZ,
  KEY_SPEED,
  KMH,
  newGame,
  PUCK_CAP,
  step,
  stepMallets,
  W,
  WIN_SCORE,
  type State,
} from "./engine";
import {
  ASPECT,
  drawFrame,
  goalFx,
  hitFx,
  M,
  powerFx,
  stepFx,
  toWorld,
  type Fx,
} from "./draw";
import { airHockeyStrings } from "./strings";
import { coach, type Tip } from "./teach";
import s from "./airhockey.module.css";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import type { AhLiveClient, LiveOut } from "./live";

type Status = "ready" | "playing" | "paused" | "replay" | "over";
/** The modes: the usual three levels and 2 players, plus Party (power-ups, against Hops on Medium). */
type Mode = VsMode | "party" | "online";
/** One recorded tick for the replay of the winning goal. */
type Frame = { puck: State["puck"]; extra: State["extra"]; m: { x: number; y: number }[] };
/** How much of the match the replay shows (ticks) and how slowly it plays. */
const REPLAY_TICKS = Math.round(HZ * 2.4);
const REPLAY_SPEED = 0.33;

const STEP_MS = 1000 / HZ;
/** "Teach me" slows the table down so there's time to read Hops' tip. */
const TEACH_SPEED = 0.72;
/** A new coaching line waits at least this long, so each one can be read. */
const TIP_MS = 2400;
/** A finger steers the mallet from just behind it, so the mallet sits above the fingertip, never under it. */
const TOUCH_LIFT = 48;

const levelOf = (m: Mode) =>
  m === "easy" ? "easy" : m === "hard" ? "hard" : "medium";
const pick = <T,>(l: readonly T[]) => l[Math.floor(Math.random() * l.length)];

/** Keys → screen direction, per seat. In 2 players, the arrows belong to player 2. */
const KEYS: Record<string, { seat: 0 | 1 | "any"; dx: number; dy: number }> = {
  w: { seat: 0, dx: 0, dy: -1 },
  z: { seat: 0, dx: 0, dy: -1 },
  s: { seat: 0, dx: 0, dy: 1 },
  a: { seat: 0, dx: -1, dy: 0 },
  q: { seat: 0, dx: -1, dy: 0 },
  d: { seat: 0, dx: 1, dy: 0 },
  ArrowUp: { seat: "any", dx: 0, dy: -1 },
  ArrowDown: { seat: "any", dx: 0, dy: 1 },
  ArrowLeft: { seat: "any", dx: -1, dy: 0 },
  ArrowRight: { seat: "any", dx: 1, dy: 0 },
};

export function AirHockey({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const t = airHockeyStrings[locale];
  const [mode, setMode] = useState<Mode>("easy");
  const [status, setStatus] = useState<Status>("ready");
  const [score, setScore] = useState<[number, number]>([0, 0]);
  // your hardest shot this match (km/h), shown in the room's bar
  const [top, setTop] = useState(0);
  const topRef = useRef(0);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.quips.start[0]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [shake, setShake] = useState(false);
  const [teachOn, setTeachOn] = useState(false);
  const [lesson, setLesson] = useState<string | null>(null);
  const [touch, setTouch] = useState(false);
  const [banner, setBanner] = useState<{
    text: string;
    seat: 0 | 1;
    key: number;
  } | null>(null);
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [onlineEnd, setOnlineEnd] = useState<EndCard | null>(null);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const size = useTableSize(wrap, true);
  // full screen (the player's full-screen button): how far down the page the table starts
  const [full, setFull] = useState(false);
  const [fullTop, setFullTop] = useState(0);
  useEffect(() => {
    const check = () => {
      const on = document.documentElement.classList.contains("gl-full");
      setFull(on);
      // full screen: where the table starts on screen; on the page: where it starts on the page (the room's bar and the
      // site's header above it), so the table and both plates fit the window when the page is scrolled to the top
      if (wrap.current) {
        const top = wrap.current.getBoundingClientRect().top;
        setFullTop(Math.max(0, Math.round(on ? top : top + window.scrollY)));
      }
    };
    check();
    const mo = new MutationObserver(check);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("gl-relayout", check);
    window.addEventListener("resize", check);
    return () => {
      mo.disconnect();
      window.removeEventListener("gl-relayout", check);
      window.removeEventListener("resize", check);
    };
  }, []);
  const phone = size.w > 0 && size.w < 560;
  // the table lies on its side only on wide screens that are wider than tall (computers); phones and upright tablets
  // play it standing up, and a phone on its side gets the "turn your phone upright" card (UPRIGHT in GameSwitch)
  const landscape = size.w >= 560 && size.w > size.avail * 0.9;
  // the room's bar grows a row on phones once there's a stat to show (the hardest shot): the table starts lower, measure again
  const hasTop = top > 0;
  useEffect(() => {
    const id = requestAnimationFrame(() => window.dispatchEvent(new Event("gl-relayout")));
    return () => cancelAnimationFrame(id);
  }, [hasTop]);

  // the game lives in refs so the animation loop never waits on React
  const g = useRef({
    st: newGame("easy") as State,
    mode: "easy" as Mode,
    /** The last ticks of play, for the replay; and the replay being shown. */
    rec: [] as Frame[],
    replay: null as { frames: Frame[]; i: number } | null,
    flash: null as { seat: 0 | 1; t: number } | null,
    trail2: [] as { x: number; y: number }[],
    /** Online: the live match as this browser sees it, and the round it belongs to. */
    live: null as AhLiveClient | null,
    liveRound: 0,
    liveSc: "0|0",
    status: "ready" as Status,
    bot: null as Bot | null,
    acc: 0,
    last: 0,
    /** Pointer id → seat it steers, and where it points (world units). */
    ptr: new Map<
      number,
      { seat: 0 | 1; x: number; y: number; touch: boolean }
    >(),
    /** The mouse hovering over the table steers seat 0 without a click. */
    hover: null as { x: number; y: number } | null,
    keys: new Set<string>(),
    fx: [] as Fx[],
    trail: [] as { x: number; y: number }[],
    squash: { puck: { t: 0, nx: 0, ny: 0 }, m: [0, 0] as [number, number] },
    landscape: false,
    reduced: false,
    teach: false,
    coached: false,
    tip: null as Tip | null,
    tipKind: "",
    tipAt: 0,
    finished: false,
    lastScore: "0|0",
    lastQuip: 0,
  });

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  const begin = useCallback(
    (m: Mode) => {
      const gg = g.current;
      setOnlineEnd(null);
      gg.live = null;
      gg.liveRound = 0;
      gg.st = newGame(levelOf(m), 0, { party: m === "party", seed: Math.floor(Math.random() * 2e9) + 1 });
      gg.rec = [];
      gg.replay = null;
      gg.flash = null;
      gg.trail2 = [];
      gg.mode = m;
      gg.status = "ready";
      gg.bot = m === "2p" || m === "online" ? null : newBot(1, BOT[levelOf(m)]);
      if (m === "online") {
        gg.st.cap = PUCK_CAP.medium;
        gg.teach = false;
        setTeachOn(false);
      }
      gg.acc = 0;
      gg.fx = [];
      gg.trail = [];
      gg.ptr.clear();
      gg.hover = null;
      gg.finished = false;
      gg.coached = false;
      gg.tip = null;
      gg.tipKind = "";
      gg.lastScore = "0|0";
      setMode(m);
      setStatus("ready");
      setScore([0, 0]);
      topRef.current = 0;
      setTop(0);
      setEnd(null);
      setBanner(null);
      setLesson(gg.teach && m !== "2p" && m !== "online" ? t.teach.hello : null);
      if (m === "online") {
        gg.status = "over";
        setStatus("over");
        say("idle", o.pickTitle);
        return;
      }
      say("idle", m === "2p" ? t.firstTo(WIN_SCORE) : pick(t.quips.start));
    },
    [t, say],
  );
  const beginRef = useRef(begin);
  beginRef.current = begin;

  /* ---------- online: a live table ---------- */
  const table = useTable({
    game: "airhockey",
    locale,
    onNoOpponent: () => {
      beginRef.current("medium");
      setTimeout(() => say("happy", o.hopSits), 80);
    },
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (!mine) ahSfx.token();
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
    onLive: (d) => g.current.live?.onMsg(d as LiveOut, performance.now()),
  });
  const sendRef = useRef(table.send);
  sendRef.current = table.send;
  const online = mode === "online";
  const round = useOnlineRound({
    table,
    locale,
    game: "airhockey",
    active: online,
    profile,
    setProfile,
    setEnd: setOnlineEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
    narrate: false,
  });
  const view = round.view;
  // the online code comes in only for online play (it isn't in the page's first scripts)
  const liveMod = useRef<Promise<typeof import("./live")> | null>(null);
  const loadLive = () => (liveMod.current ??= import("./live"));
  useEffect(() => {
    if (online) void loadLive();
  }, [online]);
  // a round starts at the table: a fresh live match, seen from my seat (always at the bottom)
  useEffect(() => {
    if (!online || !view || view.status !== "playing" || view.round === g.current.liveRound) return;
    const gg = g.current;
    gg.liveRound = view.round;
    const seat = view.you === 1 ? 1 : 0;
    gg.live = null;
    void loadLive().then((m) => {
      if (g.current.liveRound === view.round) g.current.live = new m.AhLiveClient(seat);
    });
    gg.st = newGame("medium", 0);
    gg.st.cap = PUCK_CAP.medium;
    gg.liveSc = "0|0";
    gg.fx = [];
    gg.trail = [];
    gg.status = "playing";
    gg.last = performance.now();
    gg.acc = 0;
    setStatus("playing");
    setScore([0, 0]);
    topRef.current = 0;
    setTop(0);
    unlock();
    say("happy", o.go);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, view?.round, view?.status]);
  useEffect(() => {
    if (online && view?.status === "over") {
      // the last goal may have ended the match before a frame showed it: take the table's final score
      const lc = g.current.live;
      if (lc?.snap) {
        const fin = lc.myScore();
        g.current.st.score = fin;
        setScore(fin);
      }
      g.current.status = "over";
      setStatus("over");
    }
  }, [online, view?.status]);

  useEffect(() => {
    setProfile(loadProfile());
    setTouch(window.matchMedia("(pointer: coarse)").matches);
    g.current.reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      begin("online");
      void table.join(code.toUpperCase());
    } else begin("easy");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Air Hockey's own music while this screen is open; the shared lake music comes back after
  useEffect(() => {
    setMusicTrack(airMusic);
    return () => setMusicTrack(null);
  }, []);
  useEffect(() => {
    g.current.landscape = landscape;
  }, [landscape]);

  /* ---------- flow ---------- */

  const start = useCallback(() => {
    unlock();
    const gg = g.current;
    if (gg.status !== "ready" && gg.status !== "paused") return;
    if (gg.teach && gg.mode !== "2p") gg.coached = true;
    gg.status = "playing";
    gg.last = performance.now();
    gg.acc = 0;
    setStatus("playing");
    ahSfx.serve();
  }, []);

  const pause = useCallback(() => {
    const gg = g.current;
    if (gg.mode === "online") return;
    if (gg.status === "playing") {
      gg.status = "paused";
      gg.keys.clear();
      gg.ptr.clear();
      setStatus("paused");
    } else if (gg.status === "paused" || gg.status === "ready") start();
  }, [start]);

  const finish = useCallback(() => {
    const gg = g.current;
    const st = gg.st;
    if (gg.finished || st.winner === null) return;
    gg.finished = true;
    gg.status = "over";
    setStatus("over");
    gg.tip = null;
    const m = gg.mode;
    const twoP = m === "2p";
    const won = st.winner === 0;
    const result: "won" | "lost" = won ? "won" : "lost";
    let xp = 0;
    let hats: EndCard["hats"] = [];
    let leveled = false;
    let tl = readTally(`airhockey-${m === "party" ? "medium" : m}`);
    if (gg.coached) {
      // a coached match is practice: XP, but no win, no tally, no leaderboard
      const p = profile ?? loadProfile();
      const r = recordGame(p, {
        won: false,
        score: 0,
        difficulty: `airhockey-${m}`,
        practice: true,
      });
      setProfile({ ...p });
      xp = r.xpGained;
      hats = r.newHats;
      leveled = r.leveledUp;
    } else {
      const r = finishVs("airhockey", m === "party" ? "medium" : m, twoP ? "won" : result, profile);
      setProfile(r.profile);
      xp = r.xp;
      hats = r.hats;
      leveled = r.leveled;
      tl = r.tally;
    }
    if (won || twoP) {
      setTimeout(() => {
        ahSfx.end(true);
        haptic([20, 40, 20, 40, 60]);
        particles.current?.fireworks();
      }, 300);
    } else {
      ahSfx.end(false);
      haptic([60, 40, 120]);
    }
    if (twoP) say("happy", st.winner === 0 ? v.p1Wins : v.p2Wins);
    else if (gg.coached) {
      say(won ? "lost" : "win", t.teach.practice);
      setLesson(t.teach.practice);
    } else say(won ? "lost" : "win", won ? pick(v.hop.lost) : pick(v.hop.win));
    const title = twoP
      ? st.winner === 0
        ? v.p1Wins
        : v.p2Wins
      : won
        ? v.youWin
        : v.hopWins;
    setTimeout(
      () =>
        setEnd({
          result: twoP ? "won" : result,
          title,
          body: gg.coached
            ? t.teach.practice
            : twoP
              ? undefined
              : won
                ? v.winBody
                : v.loseBody,
          cells: [
            { label: t.score, value: `${st.score[0]}–${st.score[1]}` },
            // the hardest shot of the match (yours; either player's in 2 players)
            {
              label: t.bestShot,
              value: `${Math.round((twoP ? Math.max(st.fastest[0], st.fastest[1]) : st.fastest[0]) * KMH)} km/h`,
            },
            ...(twoP || gg.coached
              ? []
              : [
                  { label: v.wins, value: String(tl.w) },
                  { label: v.losses, value: String(tl.l) },
                ]),
          ],
          xp,
          hats,
          leveled,
          primary: { label: c.playAgain, onClick: () => beginRef.current(m) },
        }),
      900,
    );
  }, [profile, say, t, v, c]);
  const finishRef = useRef(finish);
  finishRef.current = finish;

  /** Sounds, splashes and Hops for what happened in the last tick. */
  const react = (st: State) => {
    const gg = g.current;
    const twoP = gg.mode === "2p";
    for (const ev of st.ev) {
      switch (ev.k) {
        case "hit": {
          if (ev.seat === 0) {
            const k = Math.round(ev.power * KMH);
            if (k > topRef.current) {
              topRef.current = k;
              setTop(k);
            }
          }
          const pw = ev.power;
          gg.fx.push(...hitFx(ev.x, ev.y, pw, gg.reduced, ev.big, ev.seat));
          gg.squash.m[ev.seat] = 1;
          const d = Math.hypot(st.puck.x - ev.x, st.puck.y - ev.y) || 1;
          gg.squash.puck = {
            t: 1,
            nx: (st.puck.x - ev.x) / d,
            ny: (st.puck.y - ev.y) / d,
          };
          ahSfx.hit(pw / st.cap, ev.big);
          if (ev.seat === 0 || twoP) haptic(pw > 900 ? 14 : 6);
          if (
            pw > st.cap * 0.98 &&
            ev.seat === 0 &&
            !twoP &&
            gg.mode !== "online" &&
            !gg.teach &&
            performance.now() - gg.lastQuip > 9000 &&
            Math.random() < 0.5
          ) {
            gg.lastQuip = performance.now();
            say("nervous", pick(t.quips.bigShot));
          }
          if (
            ev.seat === 1 &&
            !twoP &&
            gg.mode !== "online" &&
            st.last === 1 &&
            st.puck.vy > 0 &&
            !gg.teach &&
            Math.random() < 0.08
          ) {
            say("happy", pick(t.quips.save));
          }
          break;
        }
        case "wall":
          ahSfx.wall(ev.power / st.cap);
          gg.squash.puck = {
            t: 0.7,
            nx: ev.x === 0 || ev.x === W ? 1 : 0,
            ny: ev.y === 0 || ev.y === H ? 1 : 0,
          };
          if (!gg.reduced && ev.power > 500)
            gg.fx.push(...hitFx(ev.x, ev.y, ev.power * 0.4, true));
          break;
        case "post":
          ahSfx.post();
          break;
        case "goal": {
          const scorer = ev.seat;
          gg.fx.push(...goalFx(ev.x, scorer === 0, gg.reduced, scorer));
          gg.flash = { seat: scorer, t: 1 };
          setBanner({ text: t.goal, seat: scorer, key: performance.now() });
          if (!gg.reduced) {
            setShake(true);
            setTimeout(() => setShake(false), 420);
          }
          haptic(scorer === 0 || twoP ? [30, 30, 60] : [80]);
          ahSfx.goal(scorer === 0 || twoP);
          setScore([st.score[0], st.score[1]]);
          if (st.winner !== null || gg.mode === "online") break;
          const [a, b] = st.score;
          if (twoP)
            say(
              "happy",
              pick(scorer === 0 ? t.quips.p1Scores : t.quips.p2Scores),
            );
          else if (gg.teach) {
            /* the lesson line keeps Hops' bubble */
          } else if (a === WIN_SCORE - 1 && scorer === 0)
            say("nervous", t.quips.matchPoint);
          else if (b === WIN_SCORE - 1 && scorer === 1)
            say("happy", t.quips.hopMatchPoint);
          else if (scorer === 0) say("lost", pick(t.quips.youScore));
          else say("win", pick(t.quips.hopScores));
          // the goal's flash also ripples out round the table
          if (!gg.reduced && stage.current && canvas.current) {
            const r = canvas.current.getBoundingClientRect();
            const sr = stage.current.getBoundingClientRect();
            const top = scorer === 0;
            const x = gg.landscape
              ? r.left - sr.left + (top ? r.width : 0)
              : r.left - sr.left + r.width / 2;
            const y = gg.landscape
              ? r.top - sr.top + r.height / 2
              : r.top - sr.top + (top ? 0 : r.height);
            particles.current?.ripple(x, y, 90, top ? "#C8F53B" : "#FF7AA8");
          }
          break;
        }
        case "serve":
          ahSfx.serve();
          break;
        case "token":
          ahSfx.token();
          break;
        case "fade":
          ahSfx.fade();
          break;
        case "power": {
          ahSfx.power(ev.kind);
          gg.fx.push(...powerFx(ev.x, ev.y, ev.kind, t.powers[ev.kind], gg.reduced));
          haptic(ev.seat === 0 || twoP ? [10, 30, 10] : 6);
          break;
        }
        case "block":
          ahSfx.block();
          gg.fx.push(...powerFx(ev.x, ev.seat === 0 ? H - 40 : 40, "shield", t.blocked, gg.reduced));
          haptic(20);
          break;
        case "over":
          setScore([st.score[0], st.score[1]]);
          // the winning goal again, in slow motion, before the end card
          if (gg.rec.length > 20 && !gg.reduced) {
            gg.replay = { frames: gg.rec.slice(), i: 0 };
            gg.status = "replay";
            setStatus("replay");
          } else finishRef.current();
          break;
      }
    }
  };
  const reactRef = useRef(react);
  reactRef.current = react;

  /** Hops' tip for the table as it is now; a new kind of tip is said out loud (not too often). */
  const refreshTip = () => {
    const gg = g.current;
    if (!gg.teach || gg.mode === "2p" || gg.status === "over") {
      gg.tip = null;
      return;
    }
    gg.tip = coach(gg.st);
    if (!gg.tip) return;
    const now = performance.now();
    const urgent = gg.tip.kind === "block";
    if (gg.tip.kind !== gg.tipKind && (urgent || now - gg.tipAt > TIP_MS)) {
      gg.tipKind = gg.tip.kind;
      gg.tipAt = now;
      const text = t.teach[gg.tip.kind];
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
      gg.tipAt = 0;
      setLesson(t.teach.hello);
      say("think", t.teach.hello);
    } else {
      gg.tip = null;
      setLesson(null);
    }
    haptic(4);
  };

  /** Set each mallet's wish for this tick: fingers, mouse, keys, or Hops. */
  const steer = (st: State) => {
    const gg = g.current;
    const twoP = gg.mode === "2p";
    const used: [boolean, boolean] = [false, false];
    for (const p of gg.ptr.values()) {
      if (used[p.seat]) continue;
      used[p.seat] = true;
      st.m[p.seat].speed = HAND_SPEED;
      aim(st, p.seat, p.x, p.y);
    }
    // keys: screen directions turned into table directions
    for (const seat of [0, 1] as const) {
      if (used[seat] || (seat === 1 && !twoP)) continue;
      let dx = 0;
      let dy = 0;
      for (const k of gg.keys) {
        const d = KEYS[k];
        if (!d) continue;
        const owner = d.seat === "any" ? (twoP ? 1 : 0) : d.seat;
        if (owner !== seat) continue;
        dx += d.dx;
        dy += d.dy;
      }
      if (dx || dy) {
        // landscape: screen right is towards Hops (world up), screen down is world right
        const wx = gg.landscape ? dy : dx;
        const wy = gg.landscape ? -dx : dy;
        const l = Math.hypot(wx, wy) || 1;
        st.m[seat].speed = KEY_SPEED;
        aim(
          st,
          seat,
          st.m[seat].x + (wx / l) * 90,
          st.m[seat].y + (wy / l) * 90,
        );
        used[seat] = true;
      } else if (seat === 0 && gg.hover && !used[0]) {
        st.m[0].speed = HAND_SPEED;
        aim(st, 0, gg.hover.x, gg.hover.y);
        used[0] = true;
      }
    }
    // a seat nobody is steering stops where it is
    for (const seat of [0, 1] as const) {
      if (!used[seat] && !(seat === 1 && gg.bot))
        aim(st, seat, st.m[seat].x, st.m[seat].y);
    }
    if (gg.bot) {
      const b = botTarget(gg.bot, st);
      aim(st, 1, b.x, b.y);
    }
    if (gg.mode === "online" && gg.live) {
      const opp = gg.live.oppMallet();
      if (opp) {
        st.m[1].speed = 6000;
        aim(st, 1, opp.x, opp.y);
      }
    }
  };
  const steerRef = useRef(steer);
  steerRef.current = steer;

  /** One frame of a live online match: my half runs here, the other half glides from the last report. */
  const onlineFrame = (now: number) => {
    const gg = g.current;
    const lc = gg.live;
    const st = gg.st;
    if (!lc) return;
    lc.tick(now);
    const snap = lc.snap;
    const dt = Math.min(100, now - gg.last);
    gg.last = now;
    // the puck's own clock: a touch slower while it comes at me, a touch faster to catch up (see live.ts)
    const coming = !lc.own && (lc.base?.vy ?? 0) > 0;
    const rate = lc.pace(dt, coming);
    gg.acc += dt * (lc.own ? rate : 1);
    let n = 0;
    while (gg.acc >= STEP_MS && n < 12) {
      gg.acc -= STEP_MS;
      n++;
      steerRef.current(st);
      if (lc.load) {
        const b = lc.load;
        st.puck = { x: b.x, y: b.y, vx: b.vx, vy: b.vy, spin: b.spin, power: 0 };
        lc.load = null;
      }
      if (lc.own && snap?.ph === "play") {
        const before: [number, number] = [st.score[0], st.score[1]];
        step(st);
        let goal = false;
        for (const ev of st.ev) {
          if (ev.k === "hit" && ev.seat === 0) lc.report(now, st.puck, true);
          if (ev.k === "goal") goal = true;
        }
        // goals are the table's to count: show nothing here, just tell it
        st.ev = st.ev.filter((e) => e.k !== "goal" && e.k !== "over" && e.k !== "serve");
        if (st.ev.length) reactRef.current(st);
        if (goal) {
          lc.conceded();
          st.score = before;
          st.winner = null;
          st.rest = 0;
        } else if (st.puck.y < H / 2) lc.handover(now, st.puck);
        else lc.report(now, st.puck, false);
      } else {
        stepMallets(st);
        const f = lc.follow(now);
        if (f) {
          st.puck = { x: f.x, y: f.y, vx: f.vx, vy: f.vy, spin: f.spin, power: 0 };
          if (f.takeover && snap?.ph === "play") lc.own = true;
        }
      }
    }
    if (n >= 12) gg.acc = 0;
    // the other player's hits: their sound and sparks here too
    for (const h of lc.oppHits) {
      gg.fx.push(...hitFx(h.x, h.y, h.power, gg.reduced, h.power > PUCK_CAP.medium * 0.86, 1));
      ahSfx.hit(h.power / PUCK_CAP.medium, h.power > PUCK_CAP.medium * 0.86);
      gg.squash.m[1] = 1;
    }
    lc.oppHits.length = 0;
    lc.mallet(now, st.m[0].x, st.m[0].y);
    for (const d of lc.out) sendRef.current({ t: "live", d });
    lc.out.length = 0;
    // a goal at the table: the moment, from my side
    if (snap) {
      const key = `${snap.sc[0]}|${snap.sc[1]}`;
      if (key !== gg.liveSc) {
        gg.liveSc = key;
        const [mine, theirs] = lc.myScore();
        const scorer: 0 | 1 = snap.last === lc.seat ? 0 : 1;
        st.score = [mine, theirs];
        setScore([mine, theirs]);
        st.ev = [{ k: "goal", seat: scorer, x: st.puck.x, extra: false }];
        reactRef.current(st);
        st.ev = [];
      }
    }
    const sp = Math.hypot(st.puck.vx, st.puck.vy);
    if (sp > 450) {
      gg.trail.push({ x: st.puck.x, y: st.puck.y });
      if (gg.trail.length > 9) gg.trail.shift();
    } else gg.trail.shift();
  };
  const onlineRef = useRef(onlineFrame);
  onlineRef.current = onlineFrame;

  /* ---------- the loop ---------- */
  useEffect(() => {
    let raf = 0;
    let lastFrame = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const cv = canvas.current;
      const gg = g.current;
      const st = gg.st;
      if (!cv) return;
      const cw = cv.clientWidth;
      const ch = cv.clientHeight;
      if (!cw || !ch) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      if (
        cv.width !== Math.round(cw * dpr) ||
        cv.height !== Math.round(ch * dpr)
      ) {
        cv.width = Math.round(cw * dpr);
        cv.height = Math.round(ch * dpr);
      }
      const fdt = Math.min(100, now - lastFrame);
      lastFrame = now;

      if (gg.status === "playing" && gg.mode === "online") {
        onlineRef.current(now);
      } else if (gg.status === "playing") {
        gg.acc +=
          Math.min(100, now - gg.last) *
          (gg.teach && gg.mode !== "2p" ? TEACH_SPEED : 1);
        gg.last = now;
        let n = 0;
        while (gg.acc >= STEP_MS && n < 12) {
          gg.acc -= STEP_MS;
          n++;
          steerRef.current(st);
          step(st);
          gg.rec.push({
            puck: { ...st.puck },
            extra: st.extra ? { ...st.extra } : null,
            m: [
              { x: st.m[0].x, y: st.m[0].y },
              { x: st.m[1].x, y: st.m[1].y },
            ],
          });
          if (gg.rec.length > REPLAY_TICKS) gg.rec.shift();
          if (st.ev.length) reactRef.current(st);
          if (gg.teach && st.tick % 6 === 0) tipRef.current();
          if (st.winner !== null) break;
        }
        if (n >= 12) gg.acc = 0;
        const sp = Math.hypot(st.puck.vx, st.puck.vy);
        if (sp > 450) {
          gg.trail.push({ x: st.puck.x, y: st.puck.y });
          if (gg.trail.length > 9) gg.trail.shift();
        } else gg.trail.shift();
        if (st.extra && Math.hypot(st.extra.vx, st.extra.vy) > 450) {
          gg.trail2.push({ x: st.extra.x, y: st.extra.y });
          if (gg.trail2.length > 9) gg.trail2.shift();
        } else gg.trail2.shift();
      } else gg.last = now;
      // the replay: the recorded ticks, played slowly
      let view = st;
      if (gg.status === "replay" && gg.replay) {
        const rp = gg.replay;
        rp.i += (fdt / STEP_MS) * REPLAY_SPEED;
        const f = rp.frames[Math.min(rp.frames.length - 1, Math.floor(rp.i))];
        view = { ...st, puck: f.puck, extra: f.extra, m: [{ ...st.m[0], ...f.m[0] }, { ...st.m[1], ...f.m[1] }] };
        gg.trail.push({ x: f.puck.x, y: f.puck.y });
        if (gg.trail.length > 9) gg.trail.shift();
        if (rp.i >= rp.frames.length + 30) {
          gg.replay = null;
          finishRef.current();
        }
      }
      // busier music in party mode and on match point
      setMusicIntensity(
        st.score[0] === WIN_SCORE - 1 || st.score[1] === WIN_SCORE - 1 ? 1 : st.party ? 0.6 : 0,
      );
      if (gg.flash) {
        gg.flash.t -= fdt / 900;
        if (gg.flash.t <= 0) gg.flash = null;
      }

      const k60 = fdt / (1000 / 60);
      gg.fx = stepFx(gg.fx, k60);
      gg.squash.puck.t = Math.max(0, gg.squash.puck.t - 0.12 * k60);
      gg.squash.m = [
        Math.max(0, gg.squash.m[0] - 0.1 * k60),
        Math.max(0, gg.squash.m[1] - 0.1 * k60),
      ];
      const ctx = cv.getContext("2d");
      if (!ctx) return;
      const k =
        (gg.landscape ? cv.width / (H + 2 * M) : cv.width / (W + 2 * M)) || 1;
      drawFrame(ctx, {
        st: view,
        flash: gg.flash,
        replay: gg.status === "replay" ? t.replay : null,
        trail2: gg.trail2,
        landscape: gg.landscape,
        k,
        now,
        fx: gg.fx,
        trail: gg.trail,
        squash: gg.squash,
        tip: gg.teach && gg.status !== "over" ? gg.tip : null,
        twoP: gg.mode === "2p" || gg.mode === "online",
        reduced: gg.reduced,
      });
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  // keyboard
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
    const keyOf = (e: KeyboardEvent) =>
      e.key.length === 1 ? e.key.toLowerCase() : e.key;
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
      if (!KEYS[k] && e.key !== " ") return;
      if (gg.status === "over" || document.querySelector("[role=dialog]"))
        return;
      e.preventDefault();
      if (KEYS[k]) gg.keys.add(k);
      if (gg.status === "ready" || gg.status === "paused") start();
    };
    const up = (e: KeyboardEvent) => g.current.keys.delete(keyOf(e));
    const blur = () => {
      g.current.keys.clear();
      g.current.ptr.clear();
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

  // pause when the tab is hidden
  useEffect(() => {
    const onVis = (e?: Event) => {
      if ((document.hidden || e?.type === HOLD_EVENT) && g.current.status === "playing") pause();
    };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener(HOLD_EVENT, onVis);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener(HOLD_EVENT, onVis);
    };
  }, [pause]);

  // test hook: only when a test sets window.__GL_TEST__ before the page loads
  useEffect(() => {
    const w = window as unknown as {
      __GL_TEST__?: boolean;
      __ah?: () => unknown;
      __ahSet?: (f: (st: State) => void) => void;
    };
    if (!w.__GL_TEST__) return;
    w.__ah = () => {
      const gg = g.current;
      return {
        status: gg.status,
        mode: gg.mode,
        score: gg.st.score,
        puck: gg.st.puck,
        m: gg.st.m,
        winner: gg.st.winner,
        tip: gg.tip,
        coached: gg.coached,
        landscape: gg.landscape,
        rest: gg.st.rest,
      };
    };
    w.__ahSet = (f) => f(g.current.st);
  }, []);

  /* ---------- pointer ---------- */
  const worldOf = (e: RPointerEvent) => {
    const r = canvas.current!.getBoundingClientRect();
    const k = g.current.landscape
      ? r.width / (H + 2 * M)
      : r.width / (W + 2 * M);
    return toWorld(
      e.clientX - r.left,
      e.clientY - r.top,
      k,
      g.current.landscape,
    );
  };
  const seatAt = (pt: { x: number; y: number }): 0 | 1 =>
    g.current.mode === "2p" && pt.y < H / 2 ? 1 : 0;
  const lifted = (
    pt: { x: number; y: number },
    seat: 0 | 1,
    isTouch: boolean,
  ) =>
    isTouch
      ? { x: pt.x, y: pt.y + (seat === 0 ? -TOUCH_LIFT : TOUCH_LIFT) }
      : pt;

  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    const gg = g.current;
    if (gg.status === "over") return;
    if (gg.status === "replay") {
      gg.replay = null;
      finish();
      return;
    }
    if (gg.status === "ready" || gg.status === "paused") start();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    const pt = worldOf(e);
    const seat = seatAt(pt);
    const isTouch = e.pointerType !== "mouse";
    gg.ptr.set(e.pointerId, {
      seat,
      touch: isTouch,
      ...lifted(pt, seat, isTouch),
    });
  };
  const onMove = (e: RPointerEvent) => {
    const gg = g.current;
    const p = gg.ptr.get(e.pointerId);
    const pt = worldOf(e);
    if (p) Object.assign(p, lifted(pt, p.seat, p.touch));
    else if (e.pointerType === "mouse") gg.hover = pt;
  };
  const onUp = (e: RPointerEvent) => {
    const gg = g.current;
    const p = gg.ptr.get(e.pointerId);
    gg.ptr.delete(e.pointerId);
    // the mouse keeps steering after a click
    if (p && e.pointerType === "mouse") gg.hover = { x: p.x, y: p.y };
  };
  const onLeave = (e: RPointerEvent) => {
    if (e.pointerType === "mouse") g.current.hover = null;
  };

  /* ---------- layout ---------- */
  // The room frame (Shoaib picked B of the "Air Hockey: own frame" canvas, 22 Nov 2026): the table as it is, with a glowing
  // plate for each player: beside it when the table lies on its side (you left, Hops right), above (Hops) and below (you)
  // when it stands upright. The table takes what's left of the window under the room's bar.
  const plateW = size.w >= 900 ? 124 : 92;
  const plateH = 54;
  // on a phone's page the site's tab bar covers the bottom; never shrink below ~55% of the window for a tall page header
  const tabBar = phone && !full ? 76 : 0;
  const availH = full ? size.avail - fullTop - 10 : Math.max(size.avail * 0.55, size.avail - fullTop - tabBar - 20);
  let fieldW: number;
  let fieldH: number;
  if (!landscape) {
    fieldW = Math.max(220, Math.floor(Math.min((size.w || 320) - 4, full ? 900 : 560, (availH - 2 * (plateH + 10)) / ASPECT)));
    fieldH = Math.round(fieldW * ASPECT);
  } else {
    fieldH = Math.max(220, Math.floor(Math.min((size.w - 2 * (plateW + 14) - 32) / ASPECT, full ? 2000 : 700, availH)));
    fieldW = Math.round(fieldH * ASPECT);
  }

  const twoP = mode === "2p";
  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "party", label: t.party },
    { id: "2p", label: v.twoPlayer },
    ...onlineMode(table, embedded, "online", o.online),
  ];
  const you = online ? (view?.you === 1 ? 1 : 0) : 0;
  const hideField = online && table.phase !== "live";
  const showStart = (status === "ready" || status === "paused") && !end;
  const names: [string, string] = online
    ? [t.you, round.nameOf(you === 0 ? 1 : 0) || "—"]
    : twoP
      ? [t.p1, t.p2]
      : [t.you, t.hop];

  const lvl = mode === "party" ? t.party : mode === "hard" ? c.hard : mode === "medium" ? c.medium : c.easy;
  const subs: [string, string] = online
    ? ["", ""]
    : twoP
      ? [touch ? "" : "W A S D", touch ? "" : "↑ ← ↓ →"]
      : [touch ? "" : t.keys, lvl];
  const plate = (seat: 0 | 1) => (
    <div className={`${s.plate} ${seat === 0 ? s.plateYou : s.plateHop} ${plateW > 100 ? s.big : ""}`} aria-hidden="true">
      <i className={s.plateDot} />
      <span className={s.plateName}>{names[seat]}</span>
      <b className={s.plateScore}>{score[seat]}</b>
      {subs[seat] && <span className={s.plateSub}>{subs[seat]}</span>}
    </div>
  );

  return (
    <GameShell
      locale={locale}
      room={{ id: "airhockey", title: gameName("airhockey", locale), board: true, barBelow: !online, sides: [{ id: "party", sub: t.partySub }] }}
      scene="airhockey"
      modes={modes}
      mode={mode}
      onMode={(m) => {
        if (online && m !== "online") table.leave();
        if (m === "online") table.setProblem(null);
        begin(m as Mode);
      }}
      stats={
        top > 0 ? (
          <Stat label={t.bestShot}>
            <b>{top}</b>
            <span>km/h</span>
          </Stat>
        ) : null
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      shake={shake}
      end={online ? onlineEnd : end}
      overlay={
        online && !onlineEnd ? <OnlineOverlay table={table} locale={locale} game="airhockey" /> : undefined
      }
      help={
        mode === "party"
          ? t.helpParty
          : twoP
            ? touch
              ? t.help2pTouch
              : t.help2p
            : touch
              ? t.helpTouch
              : t.help
      }
      lesson={teachOn && !twoP && !online ? lesson : null}
      teach={!twoP && !online ? { onClick: toggleTeach, on: teachOn } : null}
      below={
        online ? (
          <OnlineBar table={table} locale={locale} colors={["#c8f03c", "#ff7aa8"]} showTurn={false} />
        ) : (
          <button
            type="button"
            className={s.pause}
            onClick={pause}
            aria-label={status === "playing" ? t.pause : t.resume}
            title={status === "playing" ? t.pause : t.resume}
            disabled={status === "over"}
          >
            {status === "playing" ? (
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="5" y="4" width="5" height="16" rx="1.5" fill="currentColor" />
                <rect x="14" y="4" width="5" height="16" rx="1.5" fill="currentColor" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 4 L20 12 L7 20Z" fill="currentColor" />
              </svg>
            )}
          </button>
        )
      }
    >
      <div ref={wrap} className={`${s.wrap} ${landscape ? s.wrapSide : s.wrapUp}`}>
        {plate(landscape ? 0 : 1)}
        <div
          className={s.field}
          style={{ width: fieldW, height: fieldH, ...(hideField ? { filter: "blur(8px)" } : {}) }}
          aria-hidden={hideField || undefined}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onPointerLeave={onLeave}
          onContextMenu={(e) => e.preventDefault()}
        >
          <canvas ref={canvas} className={s.canvas} aria-label={gameName("airhockey", locale)} />
          {banner && (
            <span
              key={banner.key}
              className={`${s.banner} ${banner.seat === 0 ? s.bannerYou : s.bannerHop}`}
              onAnimationEnd={() => setBanner(null)}
            >
              {banner.text}
            </span>
          )}
          {status === "replay" && (
            <button
              type="button"
              className={s.skipHint}
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => {
                g.current.replay = null;
                finish();
              }}
            >
              {t.skip}
            </button>
          )}
          {showStart && (
            <button
              type="button"
              className={s.startHint}
              onPointerDown={(e) => e.stopPropagation()}
              onClick={start}
            >
              {status === "paused"
                ? t.paused
                : twoP
                  ? t.start2p
                  : touch
                    ? t.startTouch
                    : t.start}
            </button>
          )}
        </div>
        {plate(landscape ? 1 : 0)}
        <span className="sr-only">{`${names[0]} ${score[0]} – ${score[1]} ${names[1]}`}</span>
      </div>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}
