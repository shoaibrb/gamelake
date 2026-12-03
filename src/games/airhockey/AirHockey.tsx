"use client";

/**
 * Air Hockey, revamped (Shoaib approved the "Air Hockey: revamp" canvas, 3 Dec 2026): the rink IS the frame, edge to edge,
 * with the room's round buttons floating over it, a tag for each player at their end and the score painted into the ice.
 * Play finds an opponent (a person, or a filler who looks like one; Hops at Easy when there's no table server), the start
 * screen sits over a demo match, Menu during a match opens the Pause card, and the end card is the game's own.
 * No difficulty levels, no Party, no Teach me, no chat (reactions only). Two rinks: Neon Arcade and Arena Ice (a reward).
 */

import { gameName } from "@/lib/gameNames";
import { HOLD_EVENT } from "../shared/turnHold";
import { useCallback, useEffect, useRef, useState, type PointerEvent as RPointerEvent, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard, type EndParts } from "../shared/GameShell";
import { vsStrings } from "../shared/gameStrings";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { equip, equippedOf, levelFromXp, loadProfile, type Profile } from "../shared/profile";
import { haptic, setMusicIntensity, setMusicTrack, unlock } from "../shared/sfx";
import { ahSfx, airMusic } from "./audio";
import { finishVs } from "../shared/vs";
import { BOT, botTarget, newBot, type Bot } from "./ai";
import { aim, goalsToWin, H, HAND_SPEED, HZ, KEY_SPEED, KMH, MALLET_R, malletBounds, newGame, PUCK_CAP, PUCK_R, step, stepMallets, W, type State } from "./engine";
import { drawFrame, fitView, goalFx, hitFx, setRink, stepFx, toWorld, type Fx } from "./draw";
import { airHockeyStrings } from "./strings";
import { ahUi } from "./ui";
import s from "./airhockey.module.css";
import { useEmbed } from "../shared/EmbedContext";
import { OnlineOverlay } from "../shared/Online";
import { EMOTE_LEVELS } from "../shared/tableProtocol";
import { toggleFull, useFull } from "../shared/edgeFrame";
import { useSideHeight } from "../shared/useSideHeight";
import { addFontCss } from "../shared/fontLink";
import { isMuted, setMuted } from "../shared/sfx";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { useOnlineRound } from "../shared/useOnlineRound";
import type { AhLiveClient, LiveOut } from "./live";
import { COZY } from "../shared/cozy/Cozy";
import { AudioMenu } from "../shared/AudioMenu";
import type { RoomStartApi } from "../shared/cardroom/RoomFrame";
import { FRIEND_WORDS, useFriendCode } from "../shared/friendCode";
import { hopsRival } from "../shared/hopsRoom";
import { owns, RINKS } from "@/lib/rewards";
import { useRewardsWords } from "@/lib/rewardsWordsLazy";

type Status = "demo" | "ready" | "playing" | "paused" | "over";
/** play = against an opponent on this device (Hops, when there's no table server); 2p = two people on one device. */
type Kind = "play" | "2p" | "online";
type Tag = { name: string; lv?: number; cc?: string };

const STEP_MS = 1000 / HZ;
/** A resting puck (waiting for the serve) is solid: a mallet that would sit on it stops at its edge. */
function keepOff(st: State) {
  const p = st.puck;
  for (const seat of [0, 1] as const) {
    const m = st.m[seat];
    const dx = m.x - p.x;
    const dy = m.y - p.y;
    const d = Math.hypot(dx, dy);
    const R = MALLET_R + PUCK_R;
    if (d >= R) continue;
    const nx = d > 1e-3 ? dx / d : 0;
    const ny = d > 1e-3 ? dy / d : m.y > p.y ? 1 : -1;
    const b = malletBounds(seat);
    m.x = Math.min(b.x1, Math.max(b.x0, p.x + nx * R));
    m.y = Math.min(b.y1, Math.max(b.y0, p.y + ny * R));
  }
}

/** A finger steers the mallet from just behind it, so the mallet sits above the fingertip, never under it. */
const TOUCH_LIFT = 48;
/** Hits in a rally that make the rink as hot as it gets. */
const HEAT_HITS = 14;
const PICK_KEY = "gl-ah-to";
const BEST_KEY = "gl-ah-best";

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

const readNum = (k: string, d: number) => {
  try {
    const n = Number(localStorage.getItem(k));
    return Number.isFinite(n) && n > 0 ? n : d;
  } catch {
    return d;
  }
};
const writeNum = (k: string, n: number) => {
  try {
    localStorage.setItem(k, String(n));
  } catch {
    /* private mode */
  }
};

export function AirHockey({ locale }: { locale: Locale }) {
  const v = vsStrings[locale];
  const t = airHockeyStrings[locale];
  const u = ahUi[locale];
  const cz = COZY[locale];
  const o = onlineStrings[locale];
  const title = gameName("airhockey", locale);
  const embedded = !!useEmbed();

  const [kind, setKind] = useState<Kind>("play");
  const [status, setStatus] = useState<Status>("demo");
  const [score, setScore] = useState<[number, number]>([0, 0]);
  const [to, setTo] = useState(7);
  const [top, setTop] = useState(0);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [extra, setExtra] = useState<{ a: number; b: number; hard: number; saves: number; rally: number; names: [string, string]; newOpp: boolean } | null>(null);
  const [shake, setShake] = useState(false);
  const [touch, setTouch] = useState(false);
  const [rival, setRival] = useState<Tag | null>(null);
  const [finding, setFinding] = useState<number | null>(null);
  const [goalUi, setGoalUi] = useState<{ key: number; seat: 0 | 1; kmh: number; best: boolean } | null>(null);
  const [land, setLand] = useState(false);
  /** Bumped to ask the room for its start screen again (Menu, Leave, Cancel). */
  const [ask, setAsk] = useState(0);

  const rink = profile ? equippedOf(profile).rink : "arcade";
  setRink(rink);

  const rootRef = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);

  const g = useRef({
    st: newGame("medium") as State,
    kind: "play" as Kind,
    status: "demo" as Status,
    bots: [null, null] as [Bot | null, Bot | null],
    flash: null as { seat: 0 | 1; t: number } | null,
    live: null as AhLiveClient | null,
    /** The table and round the live match belongs to ("CODE|round"): a new table starts at round 1 again. */
    liveRound: "",
    liveSc: "0|0",
    acc: 0,
    last: 0,
    ptr: new Map<number, { seat: 0 | 1; x: number; y: number; touch: boolean }>(),
    hover: null as { x: number; y: number } | null,
    keys: new Set<string>(),
    fx: [] as Fx[],
    trail: [] as { x: number; y: number }[],
    trail2: [] as { x: number; y: number }[],
    squash: { puck: { t: 0, nx: 0, ny: 0 }, m: [0, 0] as [number, number] },
    landscape: false,
    rally: 0,
    longest: 0,
    saves: 0,
    preVy: 0,
    lastPower: 0,
    finished: false,
    to: 7,
  });

  useEffect(() => {
    setProfile(loadProfile());
    setTouch(window.matchMedia("(pointer: coarse)").matches);
    const n = readNum(PICK_KEY, 7);
    setTo(goalsToWin(n));
    g.current.to = goalsToWin(n);
    // a demo match plays behind the start screen
    startDemo();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    setMusicTrack(airMusic);
    return () => setMusicTrack(null);
  }, []);

  /* ---------- starting things ---------- */

  const reset = (st: State) => {
    const gg = g.current;
    gg.st = st;
    gg.flash = null;
    gg.fx = [];
    gg.trail = [];
    gg.trail2 = [];
    gg.ptr.clear();
    gg.hover = null;
    gg.acc = 0;
    gg.rally = 0;
    gg.longest = 0;
    gg.saves = 0;
    gg.lastPower = 0;
    gg.finished = false;
    setScore([0, 0]);
    setTop(0);
    setGoalUi(null);
  };

  /** Hops against Hops behind the start screen, without a sound. */
  const startDemo = () => {
    const gg = g.current;
    if (gg.kind === "online" && gg.status !== "over" && gg.status !== "demo") return;
    reset(newGame("medium", 0, { seed: Math.floor(Math.random() * 2e9) + 1, to: 7 }));
    gg.bots = [newBot(0, BOT.medium), newBot(1, BOT.medium)];
    gg.status = "demo";
    gg.last = performance.now();
    setStatus("demo");
  };
  const startDemoRef = useRef(startDemo);
  startDemoRef.current = startDemo;

  /** A match on this device: against Hops at Easy (`play`), or two people (`2p`). */
  const beginLocal = (k: "play" | "2p") => {
    const gg = g.current;
    gg.kind = k;
    reset(newGame(k === "play" ? "easy" : "medium", 0, { seed: Math.floor(Math.random() * 2e9) + 1, to: gg.to }));
    gg.bots = [null, k === "play" ? newBot(1, BOT.easy) : null];
    gg.status = "playing";
    gg.last = performance.now();
    gg.acc = 0;
    setKind(k);
    setStatus("playing");
    ahSfx.serve();
    setEnd(null);
    setExtra(null);
  };

  /* ---------- online ---------- */
  const table = useTable({
    game: "airhockey",
    locale,
    onEmote: (seat, id) => {
      if (seat !== table.view?.you) ahSfx.token();
      window.dispatchEvent(new CustomEvent("gl-ah-emote", { detail: { seat, id } }));
    },
    onLive: (d) => g.current.live?.onMsg(d as LiveOut, performance.now()),
  });
  const sendRef = useRef(table.send);
  sendRef.current = table.send;
  const online = kind === "online";
  const view = online ? table.view : null;
  const youSeat = view?.you === 1 ? 1 : 0;
  const themSeat = youSeat === 0 ? 1 : 0;
  const tagOf = (i: number): Tag | null => {
    const p = view?.seats[i];
    if (!p) return null;
    if (p.bot) return { name: hopsRival(locale).name };
    return { name: p.name, lv: p.level, cc: p.cc };
  };

  const round = useOnlineRound({
    table,
    locale,
    game: "airhockey",
    active: online,
    profile,
    setProfile,
    setEnd: (e) => {
      if (!e) return setEnd(null);
      const gg = g.current;
      const [a, b] = gg.st.score;
      const them = round.nameOf(themSeat) || "—";
      setExtra({ a, b, hard: Math.round(gg.st.fastest[0] * KMH), saves: gg.saves, rally: gg.longest, names: [t.you, them], newOpp: true });
      setEnd({ ...e, title: e.result === "won" ? u.youWin : u.theyWin(them), cells: [{ label: t.score, value: `${a}–${b}` }] });
    },
    say: () => {},
    fireworks: () => particles.current?.fireworks(),
    sounds: { won: () => ahSfx.end(true), lost: () => ahSfx.end(false) },
    narrate: false,
  });

  const liveMod = useRef<Promise<typeof import("./live")> | null>(null);
  const loadLive = () => (liveMod.current ??= import("./live"));
  useEffect(() => {
    if (online) void loadLive();
  }, [online]);

  // opened from an invite link: straight to that table
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      g.current.kind = "online";
      setKind("online");
      void table.join(code.toUpperCase());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** Play: find an opponent (a quick table), or Hops at Easy when the tables can't be reached. */
  const startMatch = () => {
    unlock();
    setEnd(null);
    setExtra(null);
    if (!embedded && table.available !== false) {
      if (table.view || table.phase !== "idle") table.leave();
      g.current.kind = "online";
      g.current.live = null;
      g.current.liveRound = "";
      setKind("online");
      // the rink waits, still, while it looks (the demo stops)
      reset(newGame("medium", 0, { to: g.current.to }));
      g.current.bots = [null, null];
      g.current.status = "ready";
      setStatus("ready");
      setFinding(Date.now());
      table.setProblem(null);
      void table.quickMatch(false, 2, { to: String(g.current.to) });
    } else {
      setRival({ name: hopsRival(locale).name });
      beginLocal("play");
    }
  };
  const startTwo = () => {
    unlock();
    if (table.view || table.phase !== "idle") table.leave();
    setFinding(null);
    beginLocal("2p");
  };
  const cancelFind = () => {
    table.leave();
    setFinding(null);
    g.current.kind = "play";
    setKind("play");
    startDemo();
    setAsk((n) => n + 1);
  };
  const toMenu = () => {
    if (online) table.leave();
    setFinding(null);
    setEnd(null);
    setExtra(null);
    g.current.kind = "play";
    g.current.live = null;
    g.current.liveRound = "";
    setKind("play");
    startDemo();
    setAsk((n) => n + 1);
  };

  // the quick table found someone: the "Finding…" tag becomes theirs and the match starts
  useEffect(() => {
    if (!finding || !view || view.status === "waiting") return;
    setFinding(null);
    ahSfx.token();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finding, view?.status]);

  // the table went away (Leave, it closed): back to the start screen
  const wasAtTable = useRef(false);
  useEffect(() => {
    if (!online) return;
    if (table.phase !== "idle") wasAtTable.current = true;
    else if (wasAtTable.current && !finding && !end) {
      wasAtTable.current = false;
      toMenu();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, table.phase]);

  // a round starts at the table: a fresh live match, seen from my seat (always at the bottom)
  useEffect(() => {
    if (!online || !view || view.status !== "playing") return;
    const key = `${view.code}|${view.round}`;
    if (key === g.current.liveRound) return;
    const gg = g.current;
    gg.liveRound = key;
    const seat = view.you === 1 ? 1 : 0;
    gg.live = null;
    void loadLive().then((m) => {
      if (g.current.liveRound === key) g.current.live = new m.AhLiveClient(seat);
    });
    const n = goalsToWin(Number(view.options?.to ?? gg.to));
    gg.to = n;
    setTo(n);
    reset(newGame("medium", 0, { to: n }));
    gg.st.cap = PUCK_CAP.medium;
    gg.bots = [null, null];
    gg.liveSc = "0|0";
    gg.kind = "online";
    gg.status = "playing";
    gg.last = performance.now();
    setStatus("playing");
    setEnd(null);
    setExtra(null);
    unlock();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, view?.code, view?.round, view?.status]);
  useEffect(() => {
    if (online && view?.status === "over") {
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

  /* ---------- flow ---------- */

  const start = useCallback(() => {
    unlock();
    const gg = g.current;
    if (gg.status !== "ready" && gg.status !== "paused") return;
    gg.status = "playing";
    gg.last = performance.now();
    gg.acc = 0;
    setStatus("playing");
    ahSfx.serve();
  }, []);

  const pause = useCallback(() => {
    const gg = g.current;
    if (gg.kind === "online" || gg.status !== "playing") return;
    gg.status = "paused";
    gg.keys.clear();
    gg.ptr.clear();
    setStatus("paused");
  }, []);

  const finish = () => {
    const gg = g.current;
    const st = gg.st;
    if (gg.finished || st.winner === null || gg.kind === "online") return;
    gg.finished = true;
    gg.status = "over";
    setStatus("over");
    const twoP = gg.kind === "2p";
    const won = st.winner === 0;
    // against Hops (no table server): Easy, and practice (never the Online board)
    const r = finishVs("airhockey", twoP ? "2p" : "easy", twoP || won ? "won" : "lost", profile, !twoP);
    setProfile(r.profile);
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
    const them = twoP ? t.p2 : (rival?.name ?? hopsRival(locale).name);
    const k = gg.kind as "play" | "2p";
    setExtra({
      a: st.score[0],
      b: st.score[1],
      hard: Math.round((twoP ? Math.max(st.fastest[0], st.fastest[1]) : st.fastest[0]) * KMH),
      saves: gg.saves,
      rally: gg.longest,
      names: [twoP ? t.p1 : t.you, them],
      newOpp: !twoP,
    });
    setTimeout(
      () =>
        setEnd({
          result: twoP || won ? "won" : "lost",
          title: twoP ? (won ? v.p1Wins : v.p2Wins) : won ? u.youWin : u.theyWin(them),
          cells: [{ label: t.score, value: `${st.score[0]}–${st.score[1]}` }],
          xp: r.xp,
          hats: r.hats,
          leveled: r.leveled,
          primary: { label: twoP ? cz.play : o.rematch, onClick: () => beginLocal(k) },
          secondary: { label: cz.menu, onClick: toMenu },
        }),
      900,
    );
  };
  const finishRef = useRef(finish);
  finishRef.current = finish;

  /** Sounds, splashes and the score for what happened in the last tick (the demo stays silent). */
  const react = (st: State) => {
    const gg = g.current;
    const demo = gg.status === "demo";
    const twoP = gg.kind === "2p";
    for (const ev of st.ev) {
      switch (ev.k) {
        case "hit": {
          gg.rally++;
          if (gg.rally > gg.longest) gg.longest = gg.rally;
          if (ev.seat === 0 && gg.preVy > 0 && st.puck.y > H * 0.45) gg.saves++;
          gg.lastPower = ev.power;
          const kmh = Math.round(ev.power * KMH);
          if (!demo && (ev.seat === 0 || twoP) && kmh > top) setTop(kmh);
          gg.fx.push(...hitFx(ev.x, ev.y, ev.power, false, ev.big && !demo, ev.seat));
          gg.squash.m[ev.seat] = 1;
          const d = Math.hypot(st.puck.x - ev.x, st.puck.y - ev.y) || 1;
          gg.squash.puck = { t: 1, nx: (st.puck.x - ev.x) / d, ny: (st.puck.y - ev.y) / d };
          if (!demo) {
            ahSfx.hit(ev.power / st.cap, ev.big);
            if (ev.seat === 0 || twoP) haptic(ev.power > 900 ? 14 : 6);
          }
          break;
        }
        case "wall":
          if (!demo) ahSfx.wall(ev.power / st.cap);
          gg.squash.puck = { t: 0.7, nx: ev.x === 0 || ev.x === W ? 1 : 0, ny: ev.y === 0 || ev.y === H ? 1 : 0 };
          if (ev.power > 500) gg.fx.push(...hitFx(ev.x, ev.y, ev.power * 0.4, true));
          break;
        case "post":
          if (!demo) ahSfx.post();
          break;
        case "goal": {
          const scorer = ev.seat;
          gg.rally = 0;
          gg.fx.push(...goalFx(ev.x, scorer === 0, false, scorer));
          gg.flash = { seat: scorer === 0 ? 1 : 0, t: 1 };
          setScore([st.score[0], st.score[1]]);
          if (demo) break;
          const kmh = Math.round(gg.lastPower * KMH);
          let best = false;
          if (scorer === 0 || twoP) {
            if (kmh > readNum(BEST_KEY, 0)) {
              best = kmh > 0;
              writeNum(BEST_KEY, kmh);
            }
          }
          setGoalUi({ key: performance.now(), seat: scorer, kmh, best });
          setShake(true);
          setTimeout(() => setShake(false), 420);
          haptic(scorer === 0 || twoP ? [30, 30, 60] : [80]);
          ahSfx.goal(scorer === 0 || twoP);
          break;
        }
        case "serve":
          if (!demo) ahSfx.serve();
          break;
        case "token":
          if (!demo) ahSfx.token();
          break;
        case "fade":
          if (!demo) ahSfx.fade();
          break;
        case "power":
          if (!demo) ahSfx.power(ev.kind);
          break;
        case "block":
          if (!demo) ahSfx.block();
          break;
        case "over":
          setScore([st.score[0], st.score[1]]);
          if (demo) {
            // the demo just plays another match
            setTimeout(() => {
              if (g.current.status === "demo") startDemoRef.current();
            }, 1600);
            break;
          }
          finishRef.current();
          break;
      }
    }
  };
  const reactRef = useRef(react);
  reactRef.current = react;

  /** Each mallet's wish for this tick: fingers, mouse, keys, or a bot. */
  const steer = (st: State) => {
    const gg = g.current;
    gg.preVy = st.puck.vy;
    const twoP = gg.kind === "2p";
    const used: [boolean, boolean] = [false, false];
    if (gg.status !== "demo") {
      for (const p of gg.ptr.values()) {
        if (used[p.seat]) continue;
        used[p.seat] = true;
        st.m[p.seat].speed = HAND_SPEED;
        aim(st, p.seat, p.x, p.y);
      }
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
          const wx = gg.landscape ? dy : dx;
          const wy = gg.landscape ? -dx : dy;
          const l = Math.hypot(wx, wy) || 1;
          st.m[seat].speed = KEY_SPEED;
          aim(st, seat, st.m[seat].x + (wx / l) * 90, st.m[seat].y + (wy / l) * 90);
          used[seat] = true;
        } else if (seat === 0 && gg.hover) {
          st.m[0].speed = HAND_SPEED;
          aim(st, 0, gg.hover.x, gg.hover.y);
          used[0] = true;
        }
      }
    }
    for (const seat of [0, 1] as const) {
      const b = gg.bots[seat];
      if (b) {
        const p = botTarget(b, st);
        aim(st, seat, p.x, p.y);
      } else if (!used[seat]) aim(st, seat, st.m[seat].x, st.m[seat].y);
    }
    if (gg.kind === "online" && gg.live) {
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
          if (ev.k === "hit" && ev.seat === 0) {
            lc.mallet(now, st.m[0].x, st.m[0].y, true);
            lc.report(now, st.puck, true);
          }
          if (ev.k === "goal") goal = true;
        }
        st.ev = st.ev.filter((e) => e.k !== "goal" && e.k !== "over" && e.k !== "serve");
        if (st.ev.length) reactRef.current(st);
        if (goal) {
          lc.conceded();
          st.score = before;
          st.winner = null;
          st.rest = 0;
        } else if (st.puck.y < H / 2 && (st.puck.vy < 0 || st.puck.y < H / 2 - 60)) lc.handover(now, st.puck);
        else lc.report(now, st.puck, false);
      } else {
        stepMallets(st);
        const f = lc.follow(now, st.m[0]);
        if (f) {
          st.puck = { x: f.x, y: f.y, vx: f.vx, vy: f.vy, spin: f.spin, power: 0 };
          if (f.takeover && snap?.ph === "play") lc.own = true;
        }
        // waiting for the serve, the puck stands still and solid: my mallet stops at its edge
        if (snap?.ph !== "play") keepOff(st);
      }
    }
    if (n >= 12) gg.acc = 0;
    for (const h of lc.oppHits) {
      gg.fx.push(...hitFx(h.x, h.y, h.power, false, h.power > PUCK_CAP.medium * 0.86, 1));
      ahSfx.hit(h.power / PUCK_CAP.medium, h.power > PUCK_CAP.medium * 0.86);
      gg.squash.m[1] = 1;
      gg.rally++;
      if (gg.rally > gg.longest) gg.longest = gg.rally;
    }
    lc.oppHits.length = 0;
    lc.mallet(now, st.m[0].x, st.m[0].y);
    for (const d of lc.out) sendRef.current({ t: "live", d });
    lc.out.length = 0;
    if (snap) {
      const key = `${snap.sc[0]}|${snap.sc[1]}`;
      if (key !== gg.liveSc) {
        gg.liveSc = key;
        const [mine, theirs] = lc.myScore();
        const scorer: 0 | 1 = snap.last === lc.seat ? 0 : 1;
        st.score = [mine, theirs];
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
      if (cv.width !== Math.round(cw * dpr) || cv.height !== Math.round(ch * dpr)) {
        cv.width = Math.round(cw * dpr);
        cv.height = Math.round(ch * dpr);
      }
      // the table lies on its side when the frame is clearly wider than tall (you on the left)
      const landscape = cw > ch * 1.08;
      if (landscape !== gg.landscape) {
        gg.landscape = landscape;
        setLand(landscape);
      }
      const fdt = Math.min(100, now - lastFrame);
      lastFrame = now;

      if (gg.status === "playing" && gg.kind === "online") onlineRef.current(now);
      else if (gg.status === "playing" || gg.status === "demo") {
        gg.acc += Math.min(100, now - gg.last);
        gg.last = now;
        let n = 0;
        while (gg.acc >= STEP_MS && n < 12) {
          gg.acc -= STEP_MS;
          n++;
          steerRef.current(st);
          step(st);
          if (st.rest > 0) keepOff(st);
          if (st.ev.length) reactRef.current(st);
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
      const pt = gg.to - 1;
      setMusicIntensity(gg.status === "demo" ? 0 : st.score[0] === pt || st.score[1] === pt ? 1 : Math.min(0.6, gg.rally / HEAT_HITS));
      if (gg.flash) {
        gg.flash.t -= fdt / 900;
        if (gg.flash.t <= 0) gg.flash = null;
      }
      const k60 = fdt / (1000 / 60);
      gg.fx = stepFx(gg.fx, k60);
      gg.squash.puck.t = Math.max(0, gg.squash.puck.t - 0.12 * k60);
      gg.squash.m = [Math.max(0, gg.squash.m[0] - 0.1 * k60), Math.max(0, gg.squash.m[1] - 0.1 * k60)];
      const ctx = cv.getContext("2d");
      if (!ctx) return;
      drawFrame(ctx, {
        st,
        view: fitView(cv.width, cv.height, landscape, dpr),
        now,
        fx: gg.fx,
        trail: gg.trail,
        trail2: gg.trail2,
        squash: gg.squash,
        flash: gg.flash,
        score: [st.score[0], st.score[1]],
        heat: Math.min(1, gg.rally / HEAT_HITS),
      });
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  // keyboard: arrows/WASD steer, P or Escape opens the Pause card (the room's Menu)
  useEffect(() => {
    const typing = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      return !!el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable);
    };
    const keyOf = (e: KeyboardEvent) => (e.key.length === 1 ? e.key.toLowerCase() : e.key);
    const down = (e: KeyboardEvent) => {
      if (typing(e)) return;
      const gg = g.current;
      if (e.key === "p" || e.key === "P" || e.key === "Escape") {
        if (gg.status === "playing") {
          e.preventDefault();
          openMenu();
        }
        return;
      }
      const k = keyOf(e);
      if (!KEYS[k] && e.key !== " ") return;
      if (gg.status !== "playing" || document.querySelector("[role=dialog]")) return;
      e.preventDefault();
      if (KEYS[k]) gg.keys.add(k);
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
  }, [start]);

  useEffect(() => {
    const onVis = (e?: Event) => {
      if ((document.hidden || e?.type === HOLD_EVENT) && g.current.status === "playing" && g.current.kind !== "online") openMenu();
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
    const w = window as unknown as { __GL_TEST__?: boolean; __ah?: () => unknown; __ahSet?: (f: (st: State) => void) => void };
    if (!w.__GL_TEST__) return;
    w.__ah = () => {
      const gg = g.current;
      return { status: gg.status, kind: gg.kind, score: gg.st.score, puck: gg.st.puck, m: gg.st.m, winner: gg.st.winner, landscape: gg.landscape, rest: gg.st.rest, to: gg.st.to, own: gg.live?.own, ph: gg.live?.snap?.ph, lag: gg.live?.lag, resyncs: gg.live?.resyncs };
    };
    w.__ahSet = (f) => f(g.current.st);
  }, []);

  /* ---------- pointer ---------- */
  const worldOf = (e: RPointerEvent) => {
    const r = canvas.current!.getBoundingClientRect();
    return toWorld(e.clientX - r.left, e.clientY - r.top, fitView(r.width, r.height, g.current.landscape));
  };
  const seatAt = (pt: { x: number; y: number }): 0 | 1 => (g.current.kind === "2p" && pt.y < H / 2 ? 1 : 0);
  const lifted = (pt: { x: number; y: number }, seat: 0 | 1, isTouch: boolean) => (isTouch ? { x: pt.x, y: pt.y + (seat === 0 ? -TOUCH_LIFT : TOUCH_LIFT) } : pt);
  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    const gg = g.current;
    if (gg.status !== "playing") return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    const pt = worldOf(e);
    const seat = seatAt(pt);
    const isTouch = e.pointerType !== "mouse";
    gg.ptr.set(e.pointerId, { seat, touch: isTouch, ...lifted(pt, seat, isTouch) });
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
    if (p && e.pointerType === "mouse") gg.hover = { x: p.x, y: p.y };
  };
  const onLeave = (e: RPointerEvent) => {
    if (e.pointerType === "mouse") g.current.hover = null;
  };

  /* ---------- the HUD ---------- */
  const full = useFull();
  // on a computer's page the rink ends where the covers column beside it ends (the 8:5 rink is drawn centred inside)
  const sideH = useSideHeight(rootRef, full);
  useEffect(() => addFontCss("/fonts/airhockey.css"), []);
  const myName = kind === "2p" ? t.p1 : online ? round.nameOf(youSeat) || t.you : t.you;
  const me: Tag = { name: myName, lv: profile ? levelFromXp(profile.xp).level : undefined, cc: online ? view?.seats[youSeat]?.cc : undefined };
  const them: Tag | null = online ? tagOf(themSeat) : kind === "2p" ? { name: t.p2 } : (rival ?? { name: hopsRival(locale).name });
  const inMatch = status !== "demo" && status !== "over";
  const pick = (n: number) => {
    const m = goalsToWin(n);
    setTo(m);
    g.current.to = m;
    writeNum(PICK_KEY, m);
  };
  const rw = useRewardsWords(locale);
  const earned = profile ? { level: levelFromXp(profile.xp).level, ach: profile.ach, ev: profile.ev } : { level: 1, ach: {} };
  const rinkList = RINKS.map((r) => ({ id: r.id, name: rw?.names[r.id] ?? r.id, locked: owns(r, earned) ? null : "level" in r.unlock ? u.level(r.unlock.level) : "—" }));

  // reactions (online, no chat): one round button opens the row; theirs pop up by their tag
  const [emoteOpen, setEmoteOpen] = useState(false);
  const [theirEmote, setTheirEmote] = useState<{ text: string; key: number } | null>(null);
  useEffect(() => {
    if (!theirEmote) return;
    const id = setTimeout(() => setTheirEmote(null), 2400);
    return () => clearTimeout(id);
  }, [theirEmote]);
  const emoteRef = useRef((seat: number, id: number) => {
    void seat;
    void id;
  });
  emoteRef.current = (seat, id) => {
    if (seat !== table.view?.you) setTheirEmote({ text: o.emotes[id] ?? "", key: Date.now() });
  };
  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<{ seat: number; id: number }>).detail;
      if (d) emoteRef.current(d.seat, d.id);
    };
    window.addEventListener("gl-ah-emote", on);
    return () => window.removeEventListener("gl-ah-emote", on);
  }, []);
  const myLevel = view?.seats[youSeat]?.level ?? 1;
  const emotes = o.emotes.map((e, i) => ({ e, i })).filter(({ i }) => myLevel >= (EMOTE_LEVELS[i] ?? 0)).slice(0, 6);

  const startScreen = (api: RoomStartApi) =>
    api.peek && (inMatch || (online && table.phase !== "idle")) ? (
      <PauseCard
        locale={locale}
        online={online}
        score={score}
        to={to}
        touch={touch}
        full={full}
        onMount={pause}
        onResume={() => {
          api.close();
          if (!online) start();
        }}
        onRestart={() => {
          api.close();
          if (kind === "2p" || kind === "play") beginLocal(kind);
        }}
        onLeave={toMenu}
      />
    ) : (
      <AhStart
        api={api}
        locale={locale}
        title={title}
        table={table}
        canOnline={!embedded && table.available !== false}
        to={to}
        onTo={pick}
        touch={touch}
        full={full}
        rink={rink}
        rinks={rinkList}
        onRink={(id) => setProfile(equip("rink", id))}
        onMount={() => {
          if (!inMatch) startDemoRef.current();
        }}
        onPlay={() => api.play()}
        onTwo={() => api.goTwo?.()}
        onJoined={() => {
          setEnd(null);
          setFinding(null);
          g.current.kind = "online";
          setKind("online");
          api.close();
        }}
      />
    );

  const endSkin = (p: EndParts) => {
    const x = extra;
    const won = p.end.result === "won";
    const lv = profile ? levelFromXp(profile.xp) : null;
    const wants = online && !!view && view.rematch?.[themSeat] && !view.rematch?.[youSeat];
    return (
      <div className={s.endCard} data-won={won || undefined}>
        <div className={s.cap} data-tone="win">
          {u.fullTime(to)}
        </div>
        <h2 className={s.endTitle}>{p.end.title}</h2>
        {x && (
          <div className={s.endScore}>
            <span className={s.endWho}>
              <Av name={x.names[0]} seat={0} size={54} />
              <small>{x.names[0]}</small>
            </span>
            <span className={s.endNums}>
              {x.a}
              <i>–</i>
              <em>{x.b}</em>
            </span>
            <span className={s.endWho}>
              <Av name={x.names[1]} seat={1} size={54} />
              <small>{x.names[1]}</small>
            </span>
          </div>
        )}
        {x && (
          <div className={s.endStats}>
            <div>
              <b data-tone="speed">{x.hard}</b>
              <span className={s.cap}>{u.hardest}</span>
            </div>
            <div>
              <b>{x.saves}</b>
              <span className={s.cap}>{u.saves}</span>
            </div>
            <div>
              <b>{x.rally}</b>
              <span className={s.cap}>{u.rally}</span>
            </div>
          </div>
        )}
        {lv && (
          <div className={s.endLevel}>
            <div>
              <span>{u.level(lv.level)}</span>
              <span data-tone="xp">+{p.end.xp} XP</span>
            </div>
            <i>
              <i style={{ width: `${Math.round((lv.into / Math.max(1, lv.need)) * 100)}%` }} />
            </i>
          </div>
        )}
        {wants && (
          <div className={s.endWants}>
            <Av name={x?.names[1] ?? ""} seat={1} size={22} />
            {o.wantsRematch(x?.names[1] ?? "")}
          </div>
        )}
        <div className={s.endActs}>
          <button type="button" className={s.btnMain} onClick={p.end.primary.onClick}>
            {p.end.primary.label}
          </button>
          {x?.newOpp && (
            <button
              type="button"
              className={s.btnGhost}
              onClick={() => {
                setEnd(null);
                setExtra(null);
                startMatch();
              }}
            >
              {u.newOpponent}
            </button>
          )}
          <button type="button" className={s.btnGhost} onClick={toMenu}>
            {cz.menu}
          </button>
          <span className={s.endShare}>{p.share}</span>
        </div>
      </div>
    );
  };

  const modes = [
    { id: "play", label: cz.play },
    { id: "2p", label: v.twoPlayer },
    ...(!embedded ? [{ id: "online", label: o.online }] : []),
  ];
  const showTags = status !== "demo";
  const dim = !!end;

  return (
    <GameShell
      locale={locale}
      room={{
        id: "airhockey",
        title,
        board: true,
        flat: true,
        floatBar: true,
        hopInGame: true,
        ask: ask || undefined,
        onPlay: (m) => (m === "2p" ? startTwo() : startMatch()),
        startScreen,
      }}
      scene="airhockey"
      modes={modes}
      mode={kind}
      onMode={(m) => {
        if (m === "2p") startTwo();
        else if (m === "play") startMatch();
      }}
      stats={null}
      mood="idle"
      quip=""
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      shake={shake}
      end={end}
      endSkin={endSkin}
      help={touch ? u.controlsTouch : u.controlsKeys}
      teach={null}
      overlay={online && !end && !finding && table.phase !== "live" && !table.isQuick ? <OnlineOverlay table={table} locale={locale} game="airhockey" /> : undefined}
      below={undefined}
    >
      <div ref={rootRef} className={s.rink} style={sideH ? { aspectRatio: "auto", height: sideH, maxHeight: "none" } : undefined} data-rink={rink} data-land={land || undefined} data-dim={dim || undefined}>
        <div className={s.field} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} onPointerLeave={onLeave} onContextMenu={(e) => e.preventDefault()}>
          <canvas ref={canvas} className={s.canvas} aria-label={title} />
        </div>
        {status !== "demo" && !dim && (
          <>
            <button type="button" className={s.rb} data-at="menu" onClick={openMenu} aria-label={cz.menu} title={cz.menu}>
              <MenuIcon />
            </button>
            <span className={s.soundSlot}>
        <AudioMenu locale={locale} className={s.rb} icon={(silent) => <SoundIcon off={silent} />} />
      </span>
            <button type="button" className={s.rb} data-at="full" onClick={() => toggleFull(full, touch)} aria-label={full ? cz.exitFull : cz.full} title={full ? cz.exitFull : cz.full}>
              <FullIcon />
            </button>
          </>
        )}
        {showTags && !dim && (
          <>
            <TagView tag={me} seat={0} side="me" sub={finding ? `Lv ${me.lv ?? 1} · ${u.ready}` : undefined} finding={!!finding} />
            {finding ? (
              <div className={s.tag} data-side="them" data-finding="">
                <span className={s.tagText}>
                  <b className={s.findName}>{u.findingTag}</b>
                  <small>{u.nearLevel}</small>
                </span>
                <span className={s.av} data-q="">
                  ?
                </span>
              </div>
            ) : (
              them && <TagView tag={them} seat={1} side="them" />
            )}
            {theirEmote && (
              <span key={theirEmote.key} className={s.theirEmote}>
                {theirEmote.text}
              </span>
            )}
          </>
        )}
        {inMatch && !finding && !dim && (
          <div className={s.chips}>
            <span className={s.chip} data-first="">
              {u.firstTo} {to}
            </span>
            {top > 0 && (
              <span className={s.chip} data-tone="speed">
                ⚡ {top} km/h
              </span>
            )}
          </div>
        )}
        {online && inMatch && !finding && !dim && emotes.length > 0 && (
          <div className={s.emoteBox}>
            {emoteOpen && (
              <div className={s.emoteRow} role="group" aria-label={o.quickChat}>
                {emotes.map(({ e, i }) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => {
                      table.send({ t: "emote", id: i });
                      setEmoteOpen(false);
                    }}
                  >
                    {e}
                  </button>
                ))}
              </div>
            )}
            <button type="button" className={s.rb} data-at="emote" onClick={() => setEmoteOpen((x) => !x)} aria-expanded={emoteOpen} aria-label={o.quickChat} title={o.quickChat}>
              <SmileIcon />
            </button>
          </div>
        )}
        {goalUi && (
          <div key={goalUi.key} className={s.goal} data-seat={goalUi.seat} onAnimationEnd={() => setGoalUi(null)} aria-live="polite">
            <b>{t.goal}</b>
            {goalUi.kmh > 0 && (
              <span>
                ⚡ {goalUi.kmh} km/h{goalUi.best ? ` · ${u.newBest}` : ""}
              </span>
            )}
          </div>
        )}
        {finding && (
          <div className={s.finding} role="status">
            <span className={s.spin} aria-hidden="true" />
            <b>{u.finding}</b>
            <small>{u.findingSub(to)}</small>
            <button type="button" className={s.btnGhost} data-small="" onClick={cancelFind}>
              {o.cancel}
            </button>
          </div>
        )}
        <span className="sr-only">{`${me.name} ${score[0]} – ${score[1]} ${them?.name ?? ""}`}</span>
      </div>
      <Particles ref={particles} />
    </GameShell>
  );
}

/** Opens the room's Menu (the start card over the match = the Pause card here). */
function openMenu() {
  document.querySelector<HTMLButtonElement>('[data-room="airhockey"] [data-gl-menu-btn]')?.click();
}

/* the icons, as drawn on the approved canvas */
const Svg = ({ children, size = 20 }: { children: ReactNode; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);
const MenuIcon = ({ size }: { size?: number }) => (
  <Svg size={size}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Svg>
);
const SoundIcon = ({ off, size }: { off?: boolean; size?: number }) => (
  <Svg size={size}>
    <path d="M4 9v6h4l5 4V5L8 9z" />
    {off ? <path d="M17 10l4 4M21 10l-4 4" /> : <path d="M17 9a4 4 0 0 1 0 6" />}
  </Svg>
);
const FullIcon = ({ size }: { size?: number }) => (
  <Svg size={size}>
    <path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" />
  </Svg>
);
const SmileIcon = () => (
  <Svg>
    <circle cx="12" cy="12" r="8" />
    <path d="M9 14a4 4 0 0 0 6 0M9.5 10h0M14.5 10h0" />
  </Svg>
);
const KeysIcon = ({ size = 16 }: { size?: number }) => (
  <Svg size={size}>
    <rect x="3" y="6" width="18" height="12" rx="2" />
    <path d="M7 10h0M11 10h0M15 10h0M8 14h8" />
  </Svg>
);
const PeopleIcon = () => (
  <Svg size={16}>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 4 6" />
  </Svg>
);
const CloseIcon = () => (
  <Svg size={16}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Svg>
);
const PlayIcon = () => (
  <Svg size={18}>
    <path d="M8 5l11 7-11 7z" fill="currentColor" />
  </Svg>
);
const RestartIcon = () => (
  <Svg size={18}>
    <path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5" />
  </Svg>
);
const FlagIcon = () => (
  <Svg size={18}>
    <path d="M5 21V4h11l-2 4 2 4H5" />
  </Svg>
);

/** A player's round initial in their seat's colour. */
function Av({ name, seat, size }: { name: string; seat: 0 | 1; size?: number }) {
  return (
    <span className={s.av} data-seat={seat} style={size ? { width: size, height: size, fontSize: Math.round(size * 0.4) } : undefined}>
      {(name.trim()[0] ?? "?").toUpperCase()}
    </span>
  );
}

function TagView({ tag, seat, side, sub, finding }: { tag: Tag; seat: 0 | 1; side: "me" | "them"; sub?: string; finding?: boolean }) {
  const text = (
    <span className={s.tagText}>
      <b>
        {tag.name}
        {tag.cc && (
          // eslint-disable-next-line @next/next/no-img-element
          <img className={s.flag} src={`/flags/${tag.cc.toLowerCase()}.svg`} alt="" width={16} height={12} />
        )}
      </b>
      {(sub || tag.lv) && <small>{sub ?? `Lv ${tag.lv}`}</small>}
    </span>
  );
  return (
    <div className={s.tag} data-side={side} data-finding={finding || undefined} aria-hidden="true">
      {side === "them" ? (
        <>
          {text}
          <Av name={tag.name} seat={seat} />
        </>
      ) : (
        <>
          <Av name={tag.name} seat={seat} />
          {text}
        </>
      )}
    </div>
  );
}

/** The start screen over the demo match (traced from the canvas): the neon name, a puck-shaped Play with "First to N" under
 *  it, First to 5/7/10 and Controls bottom left, the friend-code ticket and Same device bottom right (phones: stacked). */
function AhStart({
  api,
  locale,
  title,
  table,
  canOnline,
  to,
  onTo,
  touch,
  full,
  rink,
  rinks,
  onRink,
  onMount,
  onPlay,
  onTwo,
  onJoined,
}: {
  api: RoomStartApi;
  locale: Locale;
  title: string;
  table: ReturnType<typeof useTable>;
  canOnline: boolean;
  to: number;
  onTo: (n: number) => void;
  touch: boolean;
  full: boolean;
  rink: string;
  rinks: { id: string; name: string; locked: string | null }[];
  onRink: (id: string) => void;
  onMount: () => void;
  onPlay: () => void;
  onTwo: () => void;
  onJoined: () => void;
}) {
  const c = COZY[locale];
  const u = ahUi[locale];
  const w = FRIEND_WORDS[locale];
  const [controls, setControls] = useState(false);
  const fc = useFriendCode({ table, locale, on: canOnline, seats: 2, options: { to: String(to) }, name: title, onJoined });
  const state = useRef(fc.state);
  state.current = fc.state;
  const drop = useRef(fc.drop);
  drop.current = fc.drop;
  useEffect(() => {
    onMount();
    return () => {
      if (state.current !== "joined") drop.current();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // the two words of the name, each in its player's colour ("AIR" / "HOCKEY")
  const words = title.split(/\s+/);
  const cut = Math.max(1, Math.ceil(words.length / 2));
  const cur = rinks.find((r) => r.id === rink);
  const next = rinks.find((r) => r.id !== rink);
  return (
    <section className={s.start} aria-label={title}>
      <button type="button" className={s.rb} data-at="menu" aria-label={c.menu} disabled>
        <MenuIcon />
      </button>
      <span className={s.soundSlot}>
        <AudioMenu locale={locale} className={s.rb} icon={(silent) => <SoundIcon off={silent} />} />
      </span>
      <button type="button" className={s.rb} data-at="full" onClick={() => toggleFull(full, touch)} aria-label={full ? c.exitFull : c.full} title={full ? c.exitFull : c.full}>
        <FullIcon />
      </button>
      {api.peek && (
        <button type="button" className={s.rb} data-at="close" onClick={api.close} aria-label={u.backToMatch} title={u.backToMatch}>
          <CloseIcon />
        </button>
      )}
      <h2 className={s.logo}>
        <span data-seat="0">{words.slice(0, cut).join(" ")}</span>
        {words.length > 1 && <span data-seat="1">{words.slice(cut).join(" ")}</span>}
      </h2>
      <div className={s.playBox}>
        <button
          type="button"
          className={s.puckPlay}
          onClick={() => {
            fc.drop();
            onPlay();
          }}
          data-gl-play=""
        >
          <span>{c.play}</span>
        </button>
        <span className={`${s.cap} ${s.playCap}`} data-tone="win">
          {u.firstTo} {to}
        </span>
      </div>
      <div className={s.startLeft}>
        <div className={s.firstTo}>
          <span className={s.cap}>{u.firstTo}</span>
          <div role="radiogroup" aria-label={u.firstTo}>
            {[5, 7, 10].map((n) => (
              <button key={n} type="button" className={s.chip} role="radio" aria-checked={to === n} data-on={to === n || undefined} onClick={() => onTo(n)}>
                {n}
              </button>
            ))}
          </div>
        </div>
        <div className={s.leftChips}>
          <button type="button" className={s.chip} data-desk="" onClick={() => setControls((x) => !x)} aria-expanded={controls}>
            <KeysIcon /> {u.controls}
          </button>
          {cur && (
            <button
              type="button"
              className={s.chip}
              aria-label={`${u.rink}: ${cur.name}`}
              onClick={() => next && !next.locked && onRink(next.id)}
              title={next?.locked ? `${next.name} · ${next.locked}` : next?.name}
            >
              {u.rink} · {cur.name}
              {next?.locked && <small className={s.chipNote}>{`${next.name} · ${next.locked}`}</small>}
            </button>
          )}
        </div>
        {controls && <p className={s.controls}>{touch ? u.controlsTouch : u.controlsKeys}</p>}
      </div>
      <div className={s.startRight}>
        {canOnline && (
          <div className={s.ticket} aria-live="polite">
            <span className={s.ticketL}>
              <small>
                <span data-desk="">
                  {w.label} · {u.sendCode}
                </span>
                <span data-phone="">{w.label}</span>
              </small>
              {fc.state === "ready" && fc.code ? <b>{fc.code}</b> : fc.state === "joined" ? <em>{w.arrived.replace("{n}", fc.partner ?? "")}</em> : <em>{fc.state === "failed" ? w.fail : w.making}</em>}
            </span>
            {fc.state === "failed" ? (
              <button type="button" className={s.ticketR} onClick={fc.retry}>
                {w.retry}
              </button>
            ) : (
              <>
                <button type="button" className={s.ticketR} data-desk="" onClick={fc.copy} disabled={!fc.code}>
                  {fc.copied ? w.copied : w.copy}
                </button>
                <button type="button" className={s.ticketR} data-phone="" onClick={fc.send} disabled={!fc.code}>
                  {u.share}
                </button>
              </>
            )}
          </div>
        )}
        <button
          type="button"
          className={s.chip}
          onClick={() => {
            fc.drop();
            onTwo();
          }}
        >
          <PeopleIcon /> {u.sameDevice}
        </button>
      </div>
    </section>
  );
}

/** Menu during a match (traced from the canvas): Resume, Restart, How to play, Leave, then Sound and Full screen. Online it
 *  can't pause: the card says so and has Back to the match, How to play and Leave match. */
function PauseCard({
  locale,
  online,
  score,
  to,
  touch,
  full,
  onMount,
  onResume,
  onRestart,
  onLeave,
}: {
  locale: Locale;
  online: boolean;
  score: [number, number];
  to: number;
  touch: boolean;
  full: boolean;
  onMount: () => void;
  onResume: () => void;
  onRestart: () => void;
  onLeave: () => void;
}) {
  const u = ahUi[locale];
  const c = COZY[locale];
  const [howTo, setHowTo] = useState(false);
  const [muted, setMutedState] = useState(true);
  useEffect(() => {
    onMount();
    setMutedState(isMuted());
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onResume();
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <section className={s.pauseWrap} aria-label={online ? c.menu : u.paused}>
      <div className={s.card} data-narrow="">
        <button type="button" className={s.rb} data-at="cardClose" onClick={onResume} aria-label={u.backToMatch} title={u.backToMatch}>
          <CloseIcon />
        </button>
        <div className={s.cap} data-tone={online ? "live" : undefined}>
          {online ? u.online : u.scoreLine(to, score[0], score[1])}
        </div>
        <h2 className={s.cardTitle}>{online ? c.menu : u.paused}</h2>
        <button type="button" className={s.btnMain} data-wide="" onClick={onResume}>
          <PlayIcon /> {online ? u.backToMatch : u.resume}
        </button>
        {!online && (
          <button type="button" className={s.btnGhost} data-row="" onClick={onRestart}>
            <RestartIcon /> {u.restart}
          </button>
        )}
        <button type="button" className={s.btnGhost} data-row="" onClick={() => setHowTo(!howTo)} aria-expanded={howTo}>
          <KeysIcon size={18} /> {u.howTo}
        </button>
        {howTo && <p className={s.controls}>{touch ? u.controlsTouch : u.controlsKeys}</p>}
        <button type="button" className={s.btnGhost} data-row="" onClick={onLeave}>
          {online ? <FlagIcon /> : <MenuIcon size={18} />} {online ? u.leaveMatch : u.leave}
        </button>
        <div className={s.cardChips}>
          <button
            type="button"
            className={s.chip}
            aria-pressed={!muted}
            onClick={() => {
              setMuted(!muted);
              setMutedState(!muted);
            }}
          >
            <SoundIcon off={muted} size={15} /> {muted ? u.soundOff : u.soundOn}
          </button>
          <button type="button" className={s.chip} onClick={() => toggleFull(full, touch)}>
            <FullIcon size={15} /> {full ? c.exitFull : u.fullScreen}
          </button>
        </div>
      </div>
    </section>
  );
}
