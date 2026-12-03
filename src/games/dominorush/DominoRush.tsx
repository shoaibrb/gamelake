"use client";

import { chase, EXTRA_MS, reconcile, remember } from "../shared/predict";
import { IoControls, ioControlsCard, KEYS_ICON } from "../shared/IoControls";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useFirstFrame } from "../shared/firstFrame";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard } from "../shared/GameShell";
import { CozyBar, CozyStart, CozyStat, cozyEnd, cz, Icon, ICONS, useCozy, useMenuPeek, CozyPeek, type PeekProps } from "../shared/cozy/Cozy";
import type { Mood } from "../shared/Mascot";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, setMusicIntensity, unlock } from "../shared/sfx";
import { addFontCss } from "../shared/fontLink";
import { peekPlayLink } from "../shared/playLink";
import { useEmbed } from "../shared/EmbedContext";
import { OnlineOverlay, useOnlineClose } from "../shared/Online";
import { IoTalk } from "../shared/IoTalk";
import { ioQuick } from "../shared/ioQuick";
import { useIoSay } from "../shared/ioSay";
import { RoomSlotsContext, useSlotEls } from "../shared/roomSlots";
import io from "../shared/ioTalk.module.css";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import {
  A, D_MAX, edgeAim, FADE_S, FALL_T, newGame, OUT_S, P_BASE, PICK, respawn, SEATS, SPACING, SPEED, START_HAND, step, STEP, takeDominoes, takeEvents, takePacks,
  TURN, type Ev, type Game,
} from "./engine";
import { LIVE_HZ, type RunRow, type RushSnap } from "./live";
import { botNames } from "./names";
import { easyRoom, hopsSeatName } from "../shared/hopsRoom";
import { LOOKS, newFloor, Renderer, type Floor, type VRun } from "./render";
import { rushSfx } from "./audio";
import { rushStrings } from "./strings";
import s from "./dominorush.module.css";

/**
 * Domino Rush: an io game of falling dominoes for 16, every one for themselves (built under Shoaib's rule of 23 Nov 2026: a game
 * that exists nowhere else is made whatever its search volume). Look B "Bauhaus Blocks" (Shoaib: "B is alright if you refine it
 * for live and keep it single player"). Play drops you into a floor that is already going, Hops' runners in every other seat under
 * ordinary names; a party room seats friends and marks Hops' seats " · bot". Endless: you run until a wave someone else started
 * runs up your line while you stand at its end, then the end card.
 *
 * Your own runner is moved on this page the moment you steer (predict.ts) and packs you run over vanish here at once; the table's
 * word on what you picked up, which dominoes stood and which fell follows in its snapshots.
 */
type Mode = "solo" | "public" | "online";
type Phase = "menu" | "finding" | "play";
type Snap = { at: number; rows: RunRow[] };
type Me = { x: number; y: number; ang: number; on: boolean; hist: { x: number; y: number; t: number }[]; cx: number; cy: number };
/** Online Play again: until the table shows you back (or this long), rows still saying "knocked over" are old news. */
const BACK_MS = 4000;
/** A pack picked up on this screen first waits this long for the table to agree. */
const GUESS_MS = 900;
/** How far ahead (s of turning) the heading sent to the table leads the one on screen. */
const LEAD_S = 0.15;
/** a − b as the shortest turn, −π..π, for any a and b (never the `(a − b + 3π) % 2π` form: `%` keeps the sign). */
const angDiff = (a: number, b: number) => ((((a - b + Math.PI) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)) - Math.PI;
const freshMe = (): Me => ({ x: 0, y: 0, ang: 0, on: false, hist: [], cx: 0, cy: 0 });

/** The coach line shows for the first 8 s of a run. */
const COACH_MS = 8000;
const FONTS = "/fonts/dominorush.css";
const BEST = "gl-dominorush-best";
const LOOK = "gl-dominorush-colour";
const fmt = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;
const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
const lerpAng = (a: number, b: number, k: number) => a + angDiff(b, a) * k;

function loadNum(key: string) {
  try {
    return Number(localStorage.getItem(key)) || 0;
  } catch {
    return 0;
  }
}
function loadLook() {
  try {
    const v = Number(localStorage.getItem(LOOK));
    if (Number.isInteger(v) && v >= 0 && v < LOOKS.length) return v;
  } catch {
    /* storage unavailable */
  }
  return 0;
}

export function DominoRush({ locale }: { locale: Locale }) {
  const x = rushStrings(locale);
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const ctl = useCozy();
  const [mode, setMode] = useState<Mode>("solo");
  const [phase, setPhase] = useState<Phase>("menu");
  const firstFrame = useFirstFrame("dominorush");
  const [steps, setSteps] = useState(0);
  const [mood, setMood] = useState<Mood>("happy");
  const [quip, setQuip] = useState(x.hopsStart);
  const [lesson, setLesson] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [best, setBest] = useState(0);
  const [look, setLook] = useState(0);
  const [coarse, setCoarse] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [coach, setCoach] = useState(false);
  const [hud, setHud] = useState({
    pts: 0, rank: 1, of: 1, hand: 0, line: 0, danger: false,
    board: [] as { id: number; name: string; n: number; r: number; look: number; me: boolean }[],
  });
  const [feed, setFeed] = useState<{ id: number; s: string }[]>([]);
  const stageRef = useRef<HTMLDivElement>(null);
  const canRef = useRef<HTMLCanvasElement>(null);
  const miniRef = useRef<HTMLCanvasElement>(null);
  const ren = useRef<Renderer | null>(null);
  /** Half the side of the arena at this table (a party room without bots plays on a smaller one). */
  const arenaRef = useRef(A);
  const game = useRef<Game>(newGame((Math.random() * 2 ** 31) | 0, Array(SEATS).fill(true)));
  const names = useRef<string[]>(botNames(Math.random, SEATS));
  const ME = useRef(-1);
  const modeRef = useRef<Mode>("solo");
  /** This "solo" room is a game with no internet (Hops' room at Easy, practice), not the room behind the start card. */
  const hopsRoom = useRef(false);
  const phaseRef = useRef<Phase>("menu");
  const lookRef = useRef(look);
  lookRef.current = look;
  const follow = useRef(Math.floor(Math.random() * SEATS));
  const aim = useRef<number | null>(null);
  const keys = useRef(new Set<string>());
  const mouse = useRef<{ x: number; y: number } | null>(null);
  const touch = useRef<{ ox: number; oy: number; x: number; y: number; id: number } | null>(null);
  const run = useRef({ born: 0, pts: 0, biggest: 0, waveFrom: -1, bestRank: 99, by: "", reported: false, warnedAt: 0 });
  const feedId = useRef(0);
  /** Topple pressed since the last step (offline). */
  const topplePending = useRef(false);
  // online
  const snaps = useRef<Snap[]>([]);
  const me = useRef<Me>(freshMe());
  const lag = useRef(140);
  const clk = useRef({ off: NaN, late: 0, last: 0, lates: [] as number[], dly: 80, offS: NaN });
  const backAt = useRef(0);
  const backSent = useRef(0);
  const runTok = useRef(0);
  /** Packs picked up on this screen before the table said so: slot → where it was and when. */
  const pendP = useRef(new Map<number, { x: number; y: number; t: number }>());
  /** Others' events, shown when the drawing clock reaches them (they're drawn that far behind). */
  const later = useRef<{ at: number; fn: () => void }[]>([]);
  const sent = useRef({ a: 9, at: 0 });
  const haveFloor = useRef(false);
  const [floorReady, setFloorReady] = useState(false);
  const netPx = useRef(new Float64Array(P_BASE).fill(NaN));
  const netPy = useRef(new Float64Array(P_BASE).fill(NaN));
  /** The dominoes as the table's changes built them (online), and the one drawn offline from the engine. */
  const netFloor = useRef<Floor>(newFloor(D_MAX));
  const offFloor = useRef<Floor>(newFloor(D_MAX));
  /** Online: the newest domino seen of each runner (to turn the next one along the line). */
  const lastOf = useRef<number[]>(Array(SEATS).fill(-1));
  const netDown = useRef<number[]>(Array(SEATS).fill(0));
  const askedFull = useRef(0);
  const roomTries = useRef(0);
  const outRef = useRef<() => void>(() => undefined);
  const toppleRef = useRef<() => void>(() => undefined);
  const visRef = useRef<VRun[]>([]);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);
  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);
  const toast = useCallback((t: string) => {
    const id = ++feedId.current;
    setFeed((f) => [...f.slice(-2), { id, s: t }]);
    setTimeout(() => setFeed((f) => f.filter((q) => q.id !== id)), 2800);
  }, []);

  useEffect(() => {
    addFontCss(FONTS);
    setProfile(loadProfile());
    setBest(loadNum(BEST));
    setLook(loadLook());
    const mq = window.matchMedia("(pointer: coarse)");
    const on = () => setCoarse(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const pickLook = (n: number) => {
    setLook(n);
    try {
      localStorage.setItem(LOOK, String(n));
    } catch {
      /* storage unavailable */
    }
  };

  /* ---------------- online ---------------- */
  const online = mode === "online";
  const isNet = mode !== "solo";
  const onSnap = useRef<(d: RushSnap) => void>(() => undefined);
  const onEmote = useRef<(seat: number, id: number) => void>(() => undefined);
  const { slots, setTools, setChat } = useSlotEls();
  const quick = ioQuick.dominorush[locale];
  const table = useTable({ game: "dominorush", locale, onLive: (d) => onSnap.current(d as RushSnap), onEmote: (seat, id) => onEmote.current(seat, id) });
  const said = useIoSay(table, quick);
  const sendRef = useRef(table.send);
  sendRef.current = table.send;
  const round = useOnlineRound({
    table,
    locale,
    game: "dominorush",
    active: isNet,
    profile,
    setProfile: (p) => setProfile(p),
    setEnd: () => undefined,
    say,
    narrate: false,
    together: true,
  });
  const seat = round.view?.you ?? table.view?.you ?? 0;
  const seatRef = useRef(seat);
  seatRef.current = seat;
  const tview = table.view;
  const you = tview?.you ?? -1;
  const others = tview ? tview.seats.filter((p, i) => i !== you && p && !p.bot).length : null;
  const tviewRef = useRef(tview);
  tviewRef.current = tview;

  /** What a runner is called on screen: you; in a party room people by name and Hops' seats "name · bot"; elsewhere just names. */
  const labelOf = useCallback(
    (i: number) => {
      if (i === ME.current) return x.you;
      if (modeRef.current === "solo") return hopsRoom.current ? hopsSeatName(locale, i) : names.current[i];
      const v = tviewRef.current;
      const p = v?.seats[i];
      const gv = v?.g as { names?: string[] } | undefined;
      if (p && !p.bot) return p.name.slice(0, 14);
      const bot = (gv?.names?.[i] ?? names.current[i]).slice(0, 14);
      return modeRef.current === "online" ? `${bot} · ${x.bot}` : bot;
    },
    [x, locale],
  );

  onEmote.current = (seatNo, id) => {
    const text = onlineStrings[locale].emotes[id];
    if (!text) return;
    const b = visRef.current[seatNo];
    if (b && b.alive) ren.current?.pop(b.x, b.y - 70, text, LOOKS[b.look]);
    toast(seatNo === ME.current ? text : `${labelOf(seatNo)}: ${text}`);
  };

  const people = useRef<string[] | null>(null);
  useEffect(() => {
    if (!tview || mode === "solo" || table.phase !== "live") {
      people.current = null;
      return;
    }
    const now = tview.seats.map((p, i) => (p && !p.bot && i !== tview.you ? `${p.name}` : ""));
    const was = people.current;
    people.current = now;
    if (!was || phase !== "play") return;
    now.forEach((n, i) => {
      if (n && n !== was[i]) toast(x.joined(n.slice(0, 14)));
    });
  }, [tview, mode, table.phase, phase, toast, x]);

  /** Crossings counted per wave owner (for the feed line "you toppled n of X's"), cleared a moment after the last one. */
  const crossing = useRef(new Map<string, { n: number; at: number }>());

  /** Bursts, feed lines and sounds for what happened (both modes). */
  const onEvents = useCallback(
    (evs: Ev[]) => {
      const r = ren.current;
      const meId = ME.current;
      const play = phaseRef.current === "play";
      for (const e of evs) {
        const v = visRef.current;
        if (e.k === "out") {
          r?.burst(e.x, e.y, LOOKS[v[e.v]?.look ?? 0]);
          if (!play) continue;
          if (e.v === meId) {
            rushSfx.out();
            haptic([40, 40, 60]);
            r?.bump(0.8);
            run.current.by = labelOf(e.by);
            say("nervous", x.hopsOut);
            const tok = runTok.current;
            setTimeout(() => {
              if (tok === runTok.current) outRef.current();
            }, Math.round(OUT_S * 700));
          } else if (e.by === meId) {
            rushSfx.knocked();
            haptic(30);
            toast(x.fOut(x.you, labelOf(e.v)));
            say("win", x.hopsBig);
          } else toast(x.fOut(labelOf(e.by), labelOf(e.v)));
        } else if (e.k === "topple") {
          if (e.v === meId && play) {
            rushSfx.topple();
            // the biggest topple counts every point this wave scores (your line and every line it jumps into)
            const k = v[meId];
            if (k) run.current.waveFrom = k.pts;
            if (k && e.n > 0) r?.pop(k.x, k.y - 60, `+${e.n}`, LOOKS[k.look]);
          }
        } else if (e.k === "cross") {
          if (!play) continue;
          if (e.by === meId && e.v !== meId) {
            const key = `${e.v}`;
            const c = crossing.current.get(key);
            if (!c || performance.now() - c.at > 3000) {
              rushSfx.cross();
              r?.burst(e.x, e.y, LOOKS[v[meId]?.look ?? 0], 10);
              crossing.current.set(key, { n: 1, at: performance.now() });
              toast(x.fYouToppled(labelOf(e.v), v[e.v]?.line ?? 0));
            }
          } else if (e.v === meId && e.by !== meId) {
            rushSfx.warn();
            haptic([20, 30, 20]);
          }
        } else if (e.k === "spawn" && e.v === meId && play) rushSfx.launch();
      }
    },
    [labelOf, say, toast, x],
  );

  onSnap.current = (d) => {
    if (!d || d.k !== "s" || modeRef.current === "solo") return;
    arenaRef.current = A * (d.z ?? 1);
    if (ren.current) ren.current.A = arenaRef.current;
    if (!d.full && !haveFloor.current) {
      const t = performance.now();
      if (t - askedFull.current > 1000) {
        askedFull.current = t;
        sendRef.current({ t: "live", d: { k: "full" } });
      }
      return;
    }
    const now = performance.now();
    const f = netFloor.current;
    if (d.full) {
      f.own.fill(-1);
      lastOf.current.fill(-1);
      haveFloor.current = true;
      setFloorReady(true);
      snaps.current = [];
    }
    if (d.d) {
      for (let i = 0; i < d.d.length; i += 4) {
        const sl: number = d.d[i];
        const code: number = d.d[i + 1];
        const kind = code & 3;
        if (kind === 0) {
          const own = code >> 2;
          const nx = d.d[i + 2];
          const ny = d.d[i + 3];
          // turned along the line: from this runner's previous domino if it's the one just before, else the runner's heading
          const pv = lastOf.current[own];
          let a = (d.p[own]?.[2] ?? 0) / 100;
          if (pv >= 0 && f.own[pv] === own && Math.hypot(nx - f.x[pv], ny - f.y[pv]) < SPACING * 2.5) a = Math.atan2(ny - f.y[pv], nx - f.x[pv]);
          f.x[sl] = nx;
          f.y[sl] = ny;
          f.a[sl] = a;
          f.own[sl] = own;
          f.st[sl] = 0;
          f.k[sl] = 0;
          f.by[sl] = -1;
          lastOf.current[own] = sl;
        } else if (kind === 1) {
          if (f.own[sl] >= 0 && f.st[sl] === 0) {
            f.st[sl] = 1;
            f.k[sl] = 0;
            f.by[sl] = code >> 2;
          }
        } else f.own[sl] = -1;
      }
    }
    const px = netPx.current;
    const py = netPy.current;
    if (d.pk) {
      pendP.current.clear();
      px.fill(NaN);
      py.fill(NaN);
      for (let i = 0; i < d.pk.length; i += 3) {
        px[d.pk[i]] = d.pk[i + 1];
        py[d.pk[i]] = d.pk[i + 2];
      }
    } else if (d.c) {
      for (let i = 0; i < d.c.length; i += 3) {
        const k = d.c[i];
        pendP.current.delete(k);
        if (d.c[i + 1] > 1e8) {
          px[k] = NaN;
          py[k] = NaN;
        } else {
          px[k] = d.c[i + 1];
          py[k] = d.c[i + 2];
        }
      }
    }
    // the table's clock: the quickest arrival kept (see Kite Fight), later ones measure how far behind to draw others
    const tt = d.t * 1000;
    const ck = clk.current;
    const o2 = now - tt;
    const stale = Number.isFinite(ck.off) && tt <= ck.last && tt > ck.last - 2000;
    if (!stale && (!Number.isFinite(ck.off) || tt < ck.last || o2 < ck.off - 1000 || o2 > ck.off + 2000)) {
      ck.off = o2;
      ck.offS = o2;
      ck.lates = [];
      snaps.current = [];
    } else if (o2 < ck.off) ck.off = o2;
    else ck.off += (o2 - ck.off) * 0.002;
    if (!stale) {
      ck.lates.push(o2 - ck.off);
      if (ck.lates.length > LIVE_HZ * 3) ck.lates.shift();
      ck.late = Math.max(...ck.lates);
      ck.last = tt;
      snaps.current.push({ at: tt, rows: d.p });
      if (snaps.current.length > 12) snaps.current.shift();
    }
    const m = me.current;
    const row = d.p[seatRef.current];
    ME.current = seatRef.current;
    if (row) {
      const alive = !!(row[3] & 1);
      if (!alive || !m.on || !reconcile(m, row[0], row[1], lag, 320)) {
        m.x = row[0];
        m.y = row[1];
        m.ang = row[2] / 100;
        m.on = alive;
        m.hist = [];
        m.cx = m.cy = 0;
      }
    }
    if (d.e?.length) {
      const mine: Ev[] = [];
      for (const e of d.e) {
        const who = "v" in e ? e.v : -1;
        const t = "t" in e ? e.t : NaN;
        if (who === ME.current || ("by" in e && e.by === ME.current) || !Number.isFinite(t)) mine.push(e);
        else later.current.push({ at: t * 1000, fn: () => onEvents([e]) });
      }
      if (mine.length) onEvents(mine);
    }
    if (backAt.current && row) {
      if (row[3] & 1) backAt.current = 0;
      else if (now - backAt.current > BACK_MS) backAt.current = 0;
      else if (now - backSent.current > 1000) {
        backSent.current = now;
        sendRef.current({ t: "live", d: { k: "back" } });
      }
    }
    if (row && row[3] & 4 && phaseRef.current === "play" && !run.current.reported && !backAt.current) outRef.current();
  };

  /* ---------------- toppling ---------------- */
  toppleRef.current = () => {
    if (phaseRef.current !== "play") return;
    const v = visRef.current[ME.current];
    if (!v || !v.alive) return;
    setPressed(true);
    setTimeout(() => setPressed(false), 120);
    if (modeRef.current === "solo") {
      topplePending.current = true;
      return;
    }
    sendRef.current({ t: "live", d: { k: "t" } });
  };

  /* ---------------- the floors ---------------- */
  const freshRun = () => {
    run.current = { born: performance.now(), pts: 0, biggest: 0, waveFrom: -1, bestRank: 99, by: "", reported: false, warnedAt: 0 };
    runTok.current++;
    backAt.current = 0;
    setEnd(null);
  };

  const play = () => {
    unlock();
    if (!table.available || embedded) {
      playSolo();
      return;
    }
    hopsRoom.current = false;
    if (modeRef.current !== "solo") table.leave();
    netReset();
    setMode("public");
    modeRef.current = "public";
    roomTries.current = 0;
    setSteps(0);
    setPhase("finding");
    void table.room().then((ok) => {
      if (!ok) playSolo();
    });
  };
  const netReset = () => {
    table.setProblem(null);
    setEnd(null);
    haveFloor.current = false;
    setFloorReady(false);
    snaps.current = [];
    later.current = [];
    me.current = freshMe();
    arenaRef.current = A;
    if (ren.current) ren.current.A = A;
    ME.current = -1;
    clk.current = { off: NaN, late: 0, last: 0, lates: [], dly: 80, offS: NaN };
    netPx.current.fill(NaN);
    netPy.current.fill(NaN);
    netFloor.current.own.fill(-1);
    lastOf.current.fill(-1);
    pendP.current.clear();
  };

  /** Hops' floor right here (no table server: embeds, or tables unavailable), with you in one seat. */
  const playSolo = () => {
    unlock();
    hopsRoom.current = true;
    easyRoom(game.current);
    if (modeRef.current !== "solo") table.leave();
    setMode("solo");
    arenaRef.current = A;
    if (ren.current) ren.current.A = A;
    modeRef.current = "solo";
    const g = game.current;
    const id = Math.floor(Math.random() * SEATS);
    ME.current = -1;
    setSteps(0);
    setPhase("finding");
    const timers = [1].map((k) => setTimeout(() => setSteps(k), 420 * k));
    timers.push(
      setTimeout(() => {
        const p = g.p[id];
        p.bot = false;
        p.alive = false;
        p.out = true;
        respawn(g, p);
        p.look = lookRef.current;
        ME.current = id;
        follow.current = id;
        aim.current = null;
        freshRun();
        setPhase("play");
        say("happy", x.hopsStart);
      }, 1100),
    );
    findTimers.current = timers;
  };
  const findTimers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => findTimers.current.forEach(clearTimeout), []);

  const playAgain = () => {
    unlock();
    setEnd(null);
    freshRun();
    if (modeRef.current !== "solo") {
      sendRef.current({ t: "live", d: { k: "look", c: lookRef.current } });
      sendRef.current({ t: "live", d: { k: "back" } });
      backAt.current = backSent.current = performance.now();
    } else {
      const p = game.current.p[ME.current];
      if (p) {
        p.look = lookRef.current;
        respawn(game.current, p);
      }
    }
  };

  const toMenu = () => {
    findTimers.current.forEach(clearTimeout);
    if (modeRef.current !== "solo") {
      table.leave();
      setMode("solo");
      modeRef.current = "solo";
    }
    const g = game.current;
    const p = g.p[ME.current];
    if (p) {
      p.bot = true;
      if (p.out) respawn(g, p);
    }
    ME.current = -1;
    setEnd(null);
    setPhase("menu");
  };
  useOnlineClose(toMenu);

  const playOnline = () => {
    unlock();
    if (modeRef.current === "public") table.leave();
    netReset();
    setMode("online");
    modeRef.current = "online";
    freshRun();
    setPhase("play");
  };
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      playOnline();
      void table.join(code.toUpperCase());
    } else if (table.available && !embedded && peekPlayLink()) playOnline();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table.available]);

  useEffect(() => {
    if (mode !== "public" || phase !== "finding" || table.phase !== "live" || !floorReady) return;
    setSteps(2);
    sendRef.current({ t: "live", d: { k: "look", c: lookRef.current } });
    const t = setTimeout(() => {
      follow.current = seatRef.current;
      aim.current = null;
      freshRun();
      setPhase("play");
      say("happy", x.hopsStart);
    }, 700);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, phase, table.phase, floorReady]);
  useEffect(() => {
    if (mode === "online" && table.phase === "live" && floorReady) sendRef.current({ t: "live", d: { k: "look", c: lookRef.current } });
  }, [mode, table.phase, floorReady]);
  useEffect(() => {
    if (phase !== "finding" || mode !== "public") return;
    setSteps(others === null ? 0 : 1);
  }, [phase, mode, others]);
  useEffect(() => {
    if (mode !== "public" || !table.problem) return;
    if (table.problem === "full" && roomTries.current < 3) {
      roomTries.current++;
      void table.room();
    } else if (phase === "finding") playSolo();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table.problem, mode]);

  /** Knocked over: the end card (the run is recorded once). */
  outRef.current = () => {
    const rr = run.current;
    if (rr.reported) return;
    rr.reported = true;
    const secs = Math.round((performance.now() - rr.born) / 1000);
    const pts = rr.pts;
    const prev = loadNum(BEST);
    const bestN = Math.max(prev, pts);
    setBest(bestN);
    try {
      localStorage.setItem(BEST, String(bestN));
    } catch {
      /* storage unavailable */
    }
    const p = profile ?? loadProfile();
    const res = recordGame(p, { won: pts >= 300, score: pts, difficulty: "dominorush-solo", secs, practice: modeRef.current === "solo" });
    setProfile(loadProfile());
    setEnd({
      result: "lost",
      title: x.endTitle,
      body: rr.by ? x.endBody(rr.by) : x.endQuiet,
      cells: [
        { label: x.mostPoints, value: String(pts) },
        { label: x.longest, value: String(rr.biggest) },
        { label: x.topPlace, value: rr.bestRank < 99 ? `#${rr.bestRank}` : "–" },
        { label: x.timeOut, value: fmt(secs) },
      ],
      xp: res?.xpGained ?? 0,
      hats: res?.newHats ?? [],
      leveled: res?.leveledUp ?? false,
      newBest: pts > prev && prev > 0,
      primary: { label: x.again, onClick: playAgain },
      secondary: { label: x.menu, onClick: toMenu },
    });
  };

  /* ---------------- input ---------------- */
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
      if (phaseRef.current !== "play") return;
      if (e.code === "Space" || e.code === "Enter") {
        e.preventDefault();
        if (!e.repeat) toppleRef.current();
        return;
      }
      if (!/^(Arrow(Up|Down|Left|Right)|Key[WASD])$/.test(e.code)) return;
      e.preventDefault();
      keys.current.add(e.code);
      mouse.current = null;
    };
    const up = (e: KeyboardEvent) => keys.current.delete(e.code);
    const blur = () => keys.current.clear();
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", blur);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", blur);
    };
  }, []);

  const pointer = {
    onPointerDown: (e: React.PointerEvent) => {
      const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
      const px = e.clientX - r.left;
      const py = e.clientY - r.top;
      if (e.pointerType === "mouse") {
        if (e.button === 0) toppleRef.current();
        return;
      }
      // a second finger on the field topples too (the first one steers)
      if (touch.current && touch.current.id !== e.pointerId) {
        toppleRef.current();
        return;
      }
      try {
        (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
      } catch {
        /* a pointer that already ended */
      }
      touch.current = { ox: px, oy: py, x: px, y: py, id: e.pointerId };
    },
    onPointerMove: (e: React.PointerEvent) => {
      const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
      const px = e.clientX - r.left;
      const py = e.clientY - r.top;
      if (e.pointerType === "mouse") {
        mouse.current = { x: px, y: py };
        return;
      }
      const t = touch.current;
      if (!t || t.id !== e.pointerId) return;
      t.x = px;
      t.y = py;
      const d = Math.hypot(t.x - t.ox, t.y - t.oy);
      if (d > 44) {
        const a = Math.atan2(t.y - t.oy, t.x - t.ox);
        t.ox = t.x - Math.cos(a) * 44;
        t.oy = t.y - Math.sin(a) * 44;
      }
    },
    onPointerUp: (e: React.PointerEvent) => {
      if (e.pointerType !== "mouse" && touch.current?.id === e.pointerId) touch.current = null;
    },
    onPointerCancel: () => {
      touch.current = null;
    },
  };
  const toppleBtn = {
    onPointerDown: (e: React.PointerEvent) => {
      e.stopPropagation();
      e.preventDefault();
      toppleRef.current();
    },
  };

  /* ---------------- the loop ---------------- */
  useEffect(() => {
    const cv = canRef.current;
    const stage = stageRef.current;
    if (!cv || !stage) return;
    let r: Renderer;
    try {
      r = new Renderer(cv);
    } catch {
      return;
    }
    ren.current = r;
    const size = () => {
      const b = stage.getBoundingClientRect();
      r.resize(b.width, b.height);
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(stage);
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    let hudAt = 0;
    let followAt = 0;
    let fcnt = 0;
    let fsum = 0;
    let fallSound = 0;
    const prevX = new Float64Array(SEATS);
    const prevY = new Float64Array(SEATS);
    const prevA = new Float64Array(SEATS);
    const vis: VRun[] = (visRef.current = Array.from({ length: SEATS }, (_, i) => ({
      id: i, x: 0, y: 0, ang: 0, alive: false, out: true, shield: false, danger: false, pts: 0, hand: START_HAND, line: 0, look: 0, label: "", you: false, down: 0,
    })));
    const wantAim = (meV: VRun | undefined): number | null => {
      const k = keys.current;
      const dx = (k.has("ArrowRight") || k.has("KeyD") ? 1 : 0) - (k.has("ArrowLeft") || k.has("KeyA") ? 1 : 0);
      const dy = (k.has("ArrowDown") || k.has("KeyS") ? 1 : 0) - (k.has("ArrowUp") || k.has("KeyW") ? 1 : 0);
      if (dx || dy) return Math.atan2(dy, dx);
      const t = touch.current;
      if (t && Math.hypot(t.x - t.ox, t.y - t.oy) > 8) return Math.atan2(t.y - t.oy, t.x - t.ox);
      const m = mouse.current;
      if (m && meV) {
        const kx = (meV.x - r.cx) * r.zoom + r.w / 2;
        const ky = (meV.y - r.cy) * r.zoom + r.h / 2;
        if (Math.hypot(m.x - kx, m.y - ky) > 14) return Math.atan2(m.y - ky, m.x - kx);
      }
      return null;
    };
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      firstFrame.mark();
      const raw = (now - last) / 1000;
      const dt = Math.min(0.25, Math.max(0, raw));
      last = now;
      const play = phaseRef.current === "play";
      if (!r.lowQ && play) {
        fcnt++;
        fsum += raw;
        if (fcnt === 90) {
          if (fsum / fcnt > 0.026) {
            r.lowQ = true;
            size();
          }
          fcnt = 0;
          fsum = 0;
        }
      }
      const isOnline = modeRef.current !== "solo";
      const meId = ME.current;
      const a = play ? wantAim(meId >= 0 ? vis[meId] : undefined) : null;
      if (a !== null) aim.current = a;
      let px = game.current.px;
      let py = game.current.py;
      let floor = offFloor.current;
      let falls = 0;
      if (!isOnline) {
        const g = game.current;
        acc = Math.min(0.25, acc + dt);
        const aims: (number | null)[] = Array(SEATS).fill(null);
        const topples: boolean[] = Array(SEATS).fill(false);
        if (meId >= 0) aims[meId] = aim.current;
        let first = true;
        while (acc >= STEP) {
          acc -= STEP;
          for (let i = 0; i < SEATS; i++) {
            const q = g.p[i];
            prevX[i] = q.x;
            prevY[i] = q.y;
            prevA[i] = q.ang;
          }
          if (first && meId >= 0 && topplePending.current) {
            topples[meId] = true;
            topplePending.current = false;
          }
          const hand = meId >= 0 ? g.p[meId].hand : 0;
          step(g, aims, topples, (i) => i === ME.current);
          if (first && meId >= 0) topples[meId] = false;
          first = false;
          if (meId >= 0 && play && g.p[meId].alive && g.p[meId].hand > hand) rushSfx.pack();
          const evs = takeEvents(g);
          if (evs.length) onEvents(evs);
          for (let i = 0; i < g.dLog.length; i += 4) if ((g.dLog[i + 1] & 3) === 1) falls++;
          takeDominoes(g);
        }
        takePacks(g);
        // the floor as the engine has it
        for (let sl = 0; sl < D_MAX; sl++) {
          const own = g.dOwn[sl];
          floor.own[sl] = own;
          if (own < 0) continue;
          floor.x[sl] = g.dx[sl];
          floor.y[sl] = g.dy[sl];
          const pv = g.dPrev[sl];
          floor.a[sl] = pv >= 0 ? Math.atan2(g.dy[sl] - g.dy[pv], g.dx[sl] - g.dx[pv]) : g.da[sl];
          floor.st[sl] = g.dState[sl];
          floor.k[sl] = g.dState[sl] === 1 ? 1 - g.dT[sl] / FALL_T : g.dState[sl] === 2 ? 1 - g.dT[sl] / FADE_S : 0;
          floor.by[sl] = g.dBy[sl];
        }
        const al = acc / STEP;
        g.p.forEach((p, i) => {
          const v = vis[i];
          const near = Math.abs(p.x - prevX[i]) < 60 && Math.abs(p.y - prevY[i]) < 60;
          v.x = near ? prevX[i] + (p.x - prevX[i]) * al : p.x;
          v.y = near ? prevY[i] + (p.y - prevY[i]) * al : p.y;
          v.ang = near ? lerpAng(prevA[i], p.ang, al) : p.ang;
          v.alive = p.alive;
          v.out = p.out;
          v.shield = p.shield > 0;
          v.danger = p.danger;
          v.pts = p.pts;
          v.hand = p.hand;
          v.line = p.line;
          v.look = p.look;
          v.you = i === meId;
          v.down = p.alive ? 0 : p.down;
          v.label = labelOf(i);
        });
      } else if (haveFloor.current && snaps.current.length) {
        px = netPx.current;
        py = netPy.current;
        floor = netFloor.current;
        // falling dominoes tip over and fallen ones fade, on this screen's own clock
        for (let sl = 0; sl < D_MAX; sl++) {
          if (floor.own[sl] < 0 || floor.st[sl] === 0) continue;
          if (floor.st[sl] === 1) {
            floor.k[sl] += dt / FALL_T;
            if (floor.k[sl] >= 1) {
              floor.st[sl] = 2;
              floor.k[sl] = 0;
              falls++;
            }
          } else floor.k[sl] = Math.min(1, floor.k[sl] + dt / FADE_S);
        }
        const sn = snaps.current;
        const ck = clk.current;
        const wantDly = clamp(1000 / LIVE_HZ + ck.late + 10, 40, 250);
        ck.dly += (wantDly - ck.dly) * (wantDly > ck.dly ? 0.15 : 0.01);
        if (!Number.isFinite(ck.offS)) ck.offS = ck.off;
        ck.offS += (ck.off - ck.offS) * 0.05;
        const at = now - ck.offS - ck.dly;
        if (later.current.length) {
          const due = later.current.filter((q) => q.at <= at);
          if (due.length) {
            later.current = later.current.filter((q) => q.at > at && q.at > at - 3000);
            due.forEach((q) => q.fn());
          }
        }
        let i = sn.length - 1;
        while (i > 0 && sn[i - 1].at > at) i--;
        const b = sn[i];
        const pa = sn[Math.max(0, i - 1)];
        const span = b.at - pa.at;
        const k = span <= 0 ? 1 : clamp((at - pa.at) / span, 0, 1 + EXTRA_MS / span);
        const newest = sn[sn.length - 1].rows;
        for (let j = 0; j < SEATS; j++) {
          const q = b.rows[j];
          const p0 = pa.rows[j] ?? q;
          const nw = newest[j] ?? q;
          const v = vis[j];
          const wasAlive = v.alive;
          const alive = !!(q[3] & 1) && !!(nw[3] & 1);
          const jump = Math.hypot(q[0] - p0[0], q[1] - p0[1]) > 80 || !(p0[3] & 1);
          v.alive = alive;
          v.out = !!(q[3] & 4);
          v.shield = !!(q[3] & 8);
          v.danger = !!(nw[3] & 2);
          v.look = (q[3] >> 4) & 7;
          v.pts = nw[4];
          v.hand = nw[5];
          v.line = nw[6];
          chase(v, q, p0, k, span, dt, jump || !wasAlive, SPEED);
          v.ang = jump ? q[2] / 100 : lerpAng(p0[2] / 100, q[2] / 100, Math.min(1, k));
          v.you = j === meId;
          v.label = labelOf(j);
          if (!v.alive && !v.out) {
            if (wasAlive) netDown.current[j] = 0;
            netDown.current[j] += dt;
            v.down = netDown.current[j];
          } else v.down = 0;
          if (j === meId && alive) {
            const m = me.current;
            if (m.on) {
              const want = edgeAim(m.x, m.y, aim.current ?? m.ang, arenaRef.current) ?? m.ang;
              const da = angDiff(want, m.ang);
              m.ang = angDiff(m.ang + clamp(da, -TURN * dt, TURN * dt), 0);
              const ez = 1 - Math.exp(-dt * 10);
              const cap = (SPEED * (0.5 + Math.min(2, Math.hypot(m.cx, m.cy) / 60)) * dt) / Math.max(1e-6, Math.hypot(m.cx, m.cy) * ez);
              const ex = m.cx * ez * Math.min(1, cap);
              const ey = m.cy * ez * Math.min(1, cap);
              m.cx -= ex;
              m.cy -= ey;
              for (const h of m.hist) {
                h.x += ex;
                h.y += ey;
              }
              m.x = clamp(m.x + Math.cos(m.ang) * SPEED * dt + ex, -arenaRef.current, arenaRef.current);
              m.y = clamp(m.y + Math.sin(m.ang) * SPEED * dt + ey, -arenaRef.current, arenaRef.current);
              remember(m, now);
              v.x = m.x;
              v.y = m.y;
              v.ang = m.ang;
              // packs underfoot vanish here at once; the table settles it a moment later
              for (let s2 = 0; s2 < P_BASE; s2++) {
                const qx = px[s2];
                const qy = py[s2];
                if (Number.isNaN(qx) || (qx - m.x) ** 2 + (qy - m.y) ** 2 > PICK * PICK) continue;
                pendP.current.set(s2, { x: qx, y: qy, t: now });
                px[s2] = NaN;
                py[s2] = NaN;
                if (play) rushSfx.pack();
              }
            }
          }
        }
        if (pendP.current.size)
          pendP.current.forEach((q, kk) => {
            if (now - q.t > GUESS_MS) {
              pendP.current.delete(kk);
              if (Number.isNaN(netPx.current[kk])) {
                netPx.current[kk] = q.x;
                netPy.current[kk] = q.y;
              }
            }
          });
        const mh = me.current;
        const want = aim.current === null ? null : mh.on ? angDiff(mh.ang + clamp(angDiff(aim.current, mh.ang), -TURN * LEAD_S, TURN * LEAD_S), 0) : aim.current;
        const sv = sent.current;
        if (play && want !== null && (Math.abs(angDiff(want, sv.a)) > 0.03 || now - sv.at > 400) && now - sv.at > 1000 / LIVE_HZ) {
          sv.a = want;
          sv.at = now;
          sendRef.current({ t: "live", d: { k: "a", a: Math.round(want * 1000) / 1000 } });
        }
      }
      // a soft clack for dominoes landing on screen (a few at most each frame)
      if (play && falls && now - fallSound > 40) {
        fallSound = now;
        rushSfx.clack(Math.min(4, falls));
      }
      let fol = vis[meId >= 0 ? meId : follow.current];
      if (meId < 0 && (now - followAt > 9000 || !fol.alive)) {
        followAt = now;
        const alive = vis.filter((v) => v.alive);
        if (alive.length) follow.current = alive[Math.floor(Math.random() * alive.length)].id;
        fol = vis[follow.current];
      }
      const meV = meId >= 0 ? vis[meId] : undefined;
      r.draw(vis, floor, px, py, { T: now / 1000, say: said, dt, follow: fol, line: meV?.line ?? fol.line });
      if (play && now - hudAt > 200) {
        hudAt = now;
        const up = vis.filter((v) => v.alive);
        const ord = [...up].sort((p, q) => q.pts - p.pts);
        const narrow = stage.clientWidth < 640;
        const top = ord.slice(0, narrow ? 3 : 5);
        if (meV?.alive && !top.includes(meV)) top.push(meV);
        const rank = meV ? ord.indexOf(meV) + 1 : 0;
        if (meV?.alive) {
          run.current.pts = Math.max(run.current.pts, meV.pts);
          if (run.current.waveFrom >= 0) run.current.biggest = Math.max(run.current.biggest, meV.pts - run.current.waveFrom);
          if (rank > 0 && rank < run.current.bestRank) run.current.bestRank = rank;
          setMusicIntensity(Math.min(1, meV.line / 80));
          if (meV.danger && now - run.current.warnedAt > 1200) {
            run.current.warnedAt = now;
            rushSfx.warn();
          }
        }
        setCoach(!!meV?.alive && performance.now() - run.current.born < COACH_MS);
        setHud({
          pts: meV?.pts ?? 0,
          rank: Math.max(1, rank),
          of: ord.length,
          hand: meV?.hand ?? 0,
          line: meV?.line ?? 0,
          danger: !!meV?.alive && meV.danger,
          board: top.map((v) => ({ id: v.id, name: v.label, n: v.pts, r: ord.indexOf(v) + 1, look: v.look, me: v.you })),
        });
        const mc = miniRef.current?.getContext("2d");
        if (mc && miniRef.current) r.mini(mc, miniRef.current.width, vis);
      }
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      r.dispose();
      ren.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // test hook: only when a test sets window.__GL_TEST__ before the page loads
  useEffect(() => {
    const w = window as unknown as { __GL_TEST__?: boolean; __rush?: () => unknown; __rushOut?: () => boolean };
    if (!w.__GL_TEST__) return;
    w.__rush = () => {
      const k = visRef.current[ME.current];
      return { phase: phaseRef.current, mode: modeRef.current, me: ME.current, pts: k?.pts ?? 0, hand: k?.hand ?? 0, line: k?.line ?? 0, alive: !!k?.alive, x: k?.x, y: k?.y };
    };
    // offline only: a rival's wave runs up your line (the engine's own end, as if it had happened)
    w.__rushOut = () => {
      const g = game.current;
      const k = g.p[ME.current];
      if (modeRef.current !== "solo" || !k?.alive) return false;
      const by = g.p.find((p) => p.alive && p !== k);
      if (!by) return false;
      k.alive = false;
      k.down = 0;
      g.ev.push({ k: "out", v: k.id, by: by.id, x: Math.round(k.x), y: Math.round(k.y), t: g.t });
      return true;
    };
  }, []);

  /* ---------------- screens ---------------- */
  const endSkin = useMemo(() => cozyEnd({ kicker: x.title }), [x.title]);
  const onlineOk = onlineMode(table, embedded, "online", o.online).length > 0;
  const live = isNet && table.phase === "live";
  const peek = useMenuPeek(phase === "play", toMenu);
  const [ctlOpen, setCtlOpen] = useState(false);
  const closeCtl = useCallback(() => setCtlOpen(false), []);

  const picker = (
    <div className={s.picker}>
      <div className={s.pickLabel}>{x.yourColour}</div>
      <div className={s.swatches} role="radiogroup" aria-label={x.yourColour}>
        {LOOKS.map((c, i) => (
          <button
            key={i}
            type="button"
            role="radio"
            aria-checked={look === i}
            aria-label={x.colours[i]}
            className={s.swatch}
            data-on={look === i || undefined}
            style={{ ["--g" as string]: c }}
            onClick={() => pickLook(i)}
          />
        ))}
      </div>
    </div>
  );

  const startCard = (pk: PeekProps = {}) => (
    <CozyStart
      {...pk}
      locale={locale}
      kicker={best > 0 ? `${x.kicker} · ${x.best} ${best}` : x.kicker}
      title={x.title}
      blurb={x.tagline}
      hero={
        <div className={s.hero} aria-hidden="true" style={{ ["--g" as string]: LOOKS[look] }}>
          {Array.from({ length: 9 }, (_, i) => (
            <i key={i} style={{ ["--i" as string]: i }} />
          ))}
          <b />
        </div>
      }
      extra={picker}
      cards={[
        ...(onlineOk ? [{ id: "race", icon: <Icon d={ICONS.users} />, title: x.party, sub: x.partySub, badge: "2–16", onClick: playOnline }] : []),
        { id: "controls", icon: <Icon d={KEYS_ICON} />, ...ioControlsCard(locale), onClick: () => setCtlOpen(true), stay: true },
      ]}
      onPlay={() => firstFrame.whenReady(play)}
      loading={firstFrame.loading}
    />
  );

  const findSteps: (string | null)[] =
    mode === "public" ? [x.stepRoom, !others ? null : x.stepPeople(others), x.stepGo] : [x.stepRoom, x.stepGo];
  const findingCard = (
    <div className={s.finding} role="status">
      <div className={s.runner} aria-hidden="true" style={{ ["--g" as string]: LOOKS[look] }}>
        {Array.from({ length: 5 }, (_, i) => (
          <i key={i} style={{ ["--i" as string]: i }} />
        ))}
      </div>
      <h2>{x.finding}</h2>
      <ul>
        {findSteps.map((t, i) => (
          <li key={i} data-on={(t !== null && i < steps + 1) || undefined}>
            {t ?? "…"}
          </li>
        ))}
      </ul>
    </div>
  );

  const playing = phase === "play" && (mode === "solo" || live);
  return (
    <RoomSlotsContext.Provider value={slots}>
    <GameShell
      locale={locale}
      scene="dominorush"
      modes={[{ id: mode, label: online ? x.party : x.title }]}
      mode={mode}
      onMode={() => {}}
      hideModes
      stats={null}
      edge
      noCoach
      noAudio
      hopInside
      look={`${cz.look} ${s.look}`}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      end={end}
      endSkin={endSkin}
      help={x.help}
      lesson={lesson}
      overlay={online && phase === "play" && table.phase !== "live" ? <OnlineOverlay table={table} locale={locale} game="dominorush" intro={x.onlineIntro} look={cz.online} /> : undefined}
      teach={
        playing && !end
          ? {
              onClick: () => {
                const h = x.hints[Math.floor(Math.random() * x.hints.length)];
                say("think", h);
                setLesson(h);
              },
            }
          : null
      }
      together
    >
      <div {...ctl.rootProps} className={`${cz.root} ${s.frame}`}>
        <CozyBar
          locale={locale}
          slot={isNet && table.phase === "live" && tview ? setTools : undefined}
          title={x.title}
          mode={playing && online ? x.party : undefined}
          onMenu={phase === "play" ? peek.open : undefined}
          ctl={ctl}
          track={x.title}
          stats={
            playing ? (
              <>
                <CozyStat label={x.points} value={String(hud.pts)} />
                <CozyStat label={x.rank} value={`#${hud.rank}`} />
                <CozyStat label={x.hand} value={String(hud.hand)} />
              </>
            ) : undefined
          }
        />
        {peek.on && <CozyPeek>{startCard(peek.props)}</CozyPeek>}
        {ctlOpen && <IoControls locale={locale} game="dominorush" onClose={closeCtl} />}
        <div className={`${cz.body} ${s.field}`}>
          <div className={s.stage} ref={stageRef} {...pointer} data-play={playing || undefined}>
            <canvas ref={canRef} className={s.floor} role="img" aria-label={x.title} />
            {playing && (
              <>
                <div className={s.board} aria-label={x.board}>
                  <div className={s.boardHead}>{x.board}</div>
                  <ol>
                    {hud.board.map((b) => (
                      <li key={b.id} data-me={b.me || undefined}>
                        <span className={s.bRank}>{b.r}</span>
                        <i style={{ background: LOOKS[b.look] }} />
                        <span className={s.bName}>{b.name}</span>
                        <span className={s.bN}>{b.n}</span>
                      </li>
                    ))}
                  </ol>
                </div>
                <canvas ref={miniRef} className={s.mini} width={132} height={132} aria-hidden="true" />
                <div className={s.feed} aria-live="polite">
                  {feed.map((f) => (
                    <div key={f.id}>{f.s}</div>
                  ))}
                </div>
                {coach && !hud.danger && (
                  <div className={s.coach} aria-hidden="true">
                    {x.coach}
                  </div>
                )}
                {hud.danger && (
                  <div className={s.danger} role="alert">
                    {x.danger}
                  </div>
                )}
                {coarse && (
                  <button type="button" className={s.topple} data-on={pressed || undefined} data-hot={hud.danger || undefined} {...toppleBtn} aria-label={x.topple}>
                    <span>{x.topple}</span>
                    <b>{hud.line}</b>
                  </button>
                )}
                <p className={s.tip}>{coarse ? x.touchTip : x.keysTip}</p>
              </>
            )}
            {phase === "menu" && (
              <div className={s.over}>
                <div className={s.card}>
                  <div className={s.cardIn}>{startCard()}</div>
                </div>
              </div>
            )}
            {phase === "finding" && <div className={s.over}>{findingCard}</div>}
          </div>
          {isNet && table.phase === "live" && <aside ref={setChat} className={`${io.side} ${s.chatSide}`} />}
        </div>
      </div>
      {isNet && table.phase === "live" && tview && <IoTalk table={table} locale={locale} quick={quick} colors={LOOKS.flatMap((c) => [c, c])} bg="#f4efe3" />}
    </GameShell>
    </RoomSlotsContext.Provider>
  );
}
