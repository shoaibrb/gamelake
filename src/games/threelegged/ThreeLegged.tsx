"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard } from "../shared/GameShell";
import { CozyBar, CozyStart, CozyStat, cozyEnd, cz, Icon, ICONS, useCozy, useMenuPeek, CozyPeek, type PeekProps } from "../shared/cozy/Cozy";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, type Profile } from "../shared/profile";
import { haptic, unlock } from "../shared/sfx";
import { finishVs } from "../shared/vs";
import { addFontCss } from "../shared/fontLink";
import { peekPlayLink } from "../shared/playLink";
import { useEmbed } from "../shared/EmbedContext";
import { lockLandscape, TurnSideways } from "../shared/TurnSideways";
import { OnlineBar, OnlineOverlay } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { COURSES, LANES, PERFECT_MS, beatAt, beatNear, inStep, jump, newRace, places, tap, type Diff, type Pair, type Race } from "./engine";
import { cupStep, newCup, standings, type Cup } from "./cup";
import { laneOf, seatOf, type DashSnap } from "./live";
import {
  TEAM,
  TILE_W,
  countdown,
  drawBackTile,
  drawBanner,
  drawMarks,
  drawPair,
  drawTrack,
  dust,
  hurdle,
  jumpBubble,
  laneS,
  laneY,
  makeCam,
  nearHurdle,
  panelHeight,
  placeTags,
  popWord,
  raceStrip,
  stepTrack,
  sx,
  teamInk,
  type Cam,
  type Tag,
  type TrackRow,
} from "./draw";
import { beat, dashSfx } from "./audio";
import { dashStrings } from "./strings";
import s from "./threelegged.module.css";

/**
 * Three-Legged Dash: pairs race with their inner legs tied, stepping to a beat (Ahrefs 21 Nov 2026: US "three legged race"
 * 1.0K KD 0 + "3 legged race" 700, JP "二人三脚" 1.6K KD 0; every other market under 900). Both partners tap Step on every
 * beat (TIE, OUT, TIE, OUT…) and press Jump together for the hurdles. A cup is three races against Hops' pairs. One pair on
 * a phone (held sideways), one or two pairs on a keyboard, or 2–8 people online, two to a pair (live.ts + the tables
 * plugin). Own frame (Cozy kit) in the "Sports Day" paper-cut look Shoaib picked.
 */
type Mode = "local" | "online";
type Phase = "menu" | "play";
type Net = { gen: number; snap: DashSnap | null; at: number; skew: number; race: Race | null; ri: number; ended: boolean };

const PICK = "gl-threelegged-pick";
const FONTS = "/fonts/boardroom.css";
/** Keys per runner on one keyboard: [step, jump]. Pair 1 = runners 0, 1 (lane 3); pair 2 = runners 2, 3 (lane 2). */
const KEYS: [string, string][] = [
  ["KeyA", "KeyW"],
  ["KeyL", "KeyI"],
  ["KeyV", "KeyF"],
  ["KeyN", "KeyJ"],
];
/** Online, one runner each: any of these step / jump. */
const ONLINE_STEP = new Set(["Space", "KeyA", "KeyL", "ArrowRight", "ArrowDown", "Enter"]);
const ONLINE_JUMP = new Set(["KeyW", "KeyI", "ArrowUp"]);
const HUMAN_LANES = [3, 2];

type Pick = { diff: Diff; n: 2 | 4 };
function loadPick(): Pick {
  try {
    const p = JSON.parse(localStorage.getItem(PICK) || "{}") as Partial<Pick>;
    return { diff: p.diff === "easy" || p.diff === "hard" ? p.diff : "medium", n: p.n === 4 ? 4 : 2 };
  } catch {
    return { diff: "medium", n: 2 };
  }
}
const fmt = (ms: number) => {
  const sec = Math.max(0, ms) / 1000;
  return `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;
};

/** Two runners on the start card, drawn by the game's own art (they jog on the spot). */
function Hero() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    c.width = 280 * dpr;
    c.height = 120 * dpr;
    const g = c.getContext("2d");
    if (!g) return;
    let raf = 0;
    const t0 = performance.now();
    const draw = (now: number) => {
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, 280, 120);
      g.fillStyle = "#62bb52";
      g.beginPath();
      g.roundRect(6, 100, 268, 16, 8);
      g.fill();
      g.fillStyle = "#fff";
      g.fillRect(6, 106, 268, 3);
      const cam: Cam = { x: 0, u: 0.62, w: 280, h: 140, anchor: 0.5 };
      const x = ((now - t0) / 1000) * 2.2;
      cam.x = x;
      // lane 3 sits low on a 140-high field: lift it onto the strip
      g.save();
      g.translate(-8, 104 - laneY(cam, 3));
      drawPair(g, cam, { lane: 3, x, air: 0, down: 0, fx: "", fxAge: 9999 }, "1", null, false, now);
      g.restore();
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);
  return <canvas ref={ref} className={s.hero} aria-hidden="true" />;
}

export function ThreeLegged({ locale }: { locale: Locale }) {
  const x = dashStrings(locale);
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const ctl = useCozy();
  const [mode, setMode] = useState<Mode>("local");
  const [phase, setPhase] = useState<Phase>("menu");
  const [pick, setPick] = useState<Pick>({ diff: "medium", n: 2 });
  const [hud, setHud] = useState({ place: 0, time: 0, step: 0, ri: 0 });
  const [brk, setBrk] = useState<{ ri: number; order: number[]; pts: number[]; gain: number[]; left: number } | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [coarse, setCoarse] = useState(false);
  const [land, setLand] = useState(false);
  const [mood, setMood] = useState<Mood>("happy");
  const [quip, setQuip] = useState(x.hopsStart);
  const [lesson, setLesson] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const particles = useRef<ParticlesHandle>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cup = useRef<Cup | null>(null);
  /** Same device: wall time (performance.now) when the cup's clock was 0, and the cup clock when this race began. */
  const wall = useRef({ start: 0, raceAt: 0 });
  const modeRef = useRef<Mode>("local");
  const humans = useRef(2);
  /** A phone held upright: the race is played sideways only, so a race on this device waits (online it can't). */
  const upright = useRef(false);
  const net = useRef<Net>({ gen: 0, snap: null, at: 0, skew: Infinity, race: null, ri: -1, ended: false });
  const cam = useRef<Cam | null>(null);
  const taps = useRef<{ at: number; e: number }[][]>([[], [], [], [], [], [], [], []]);
  const names = useRef<(string | null)[]>([]);
  const padDown = useRef(new Set<string>());
  const finishRef = useRef<(won: boolean, place: number) => void>(() => undefined);
  const backCache = useRef<{ c: HTMLCanvasElement; u: number; h: number; dpr: number } | null>(null);
  const trackCache = useRef<{ c: HTMLCanvasElement; w: number; h: number } | null>(null);

  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);

  useEffect(() => {
    addFontCss(FONTS);
    setProfile(loadProfile());
    setPick(loadPick());
    const mq = window.matchMedia("(pointer: coarse)");
    const mo = window.matchMedia("(orientation: landscape)");
    const on = () => {
      setCoarse(mq.matches);
      setLand(mo.matches);
    };
    on();
    mq.addEventListener("change", on);
    mo.addEventListener("change", on);
    return () => {
      mq.removeEventListener("change", on);
      mo.removeEventListener("change", on);
    };
  }, []);
  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);
  const savePick = (p: Pick) => {
    setPick(p);
    try {
      localStorage.setItem(PICK, JSON.stringify(p));
    } catch {
      /* storage unavailable */
    }
  };

  const online = mode === "online";
  upright.current = coarse && !land;
  // phones hold one pair (a pad each, sideways); keyboards one or two pairs
  const localN = coarse ? 2 : pick.n;

  const startLocal = useCallback(() => {
    unlock();
    const n = coarse ? 2 : pick.n;
    humans.current = n;
    const bots = [3, 3, n === 4 ? 0 : 3, 0];
    cup.current = newCup(pick.diff, bots, (Math.random() * 2 ** 31) >>> 0);
    wall.current = { start: performance.now(), raceAt: 0 };
    cam.current = null;
    taps.current = taps.current.map(() => []);
    names.current = Array.from({ length: 8 }, () => null);
    setEnd(null);
    setBrk(null);
    setHud({ place: 0, time: 0, step: 0, ri: 0 });
    setLesson(null);
    setPhase("play");
    say("happy", x.hopsStart);
  }, [coarse, pick, say, x]);

  /* ---------------- online: one runner each, two to a pair ---------------- */
  const onSnap = useRef<(d: DashSnap) => void>(() => undefined);
  const table = useTable({ game: "threelegged", locale, onLive: (d) => onSnap.current(d as DashSnap) });
  const sendRef = useRef(table.send);
  sendRef.current = table.send;
  const round = useOnlineRound({
    table,
    locale,
    game: "threelegged",
    active: online,
    profile,
    setProfile: (p) => setProfile(p),
    setEnd: () => undefined,
    say,
    fireworks: () => particles.current?.fireworks(),
    narrate: false,
    together: true,
  });
  const me = round.view?.you ?? 0;
  const meRef = useRef(me);
  meRef.current = me;
  const seats = table.view?.seats;
  useEffect(() => {
    if (!online || !seats) return;
    names.current = seats.map((p) => (p ? p.name.slice(0, 12) : null));
  }, [online, seats]);

  onSnap.current = (d) => {
    if (!d || d.k !== "s" || modeRef.current !== "online") return;
    const n = net.current;
    // the table's clock: the smallest gap seen is the one with the least delay on the way
    n.skew = Math.min(n.skew, Date.now() - d.now);
    if (d.gen !== n.gen) {
      n.gen = d.gen;
      n.ri = -1;
      n.ended = false;
      setEnd(null);
      setBrk(null);
      cam.current = null;
      setPhase("play");
    }
    if (d.ri !== n.ri) {
      n.ri = d.ri;
      n.race = newRace(d.ri, "medium", d.bots, 0, 0);
      taps.current = taps.current.map(() => []);
    }
    n.snap = d;
    n.at = performance.now();
    const r = n.race;
    if (!r) return;
    d.pairs.forEach((ps, lane) => {
      const p = r.pairs[lane];
      const wasFin = p.fin;
      [p.x, p.v, p.air, p.down, p.combo, p.best, p.good, p.total, p.hurdle, p.knocked, p.fin] = ps.slice(0, 11) as number[];
      const fx = ps[11];
      const fxAt = d.t - ps[12];
      if (fx && (fx !== p.fx || Math.abs(fxAt - p.fxAt) > 40)) {
        if (Math.floor(lane) === laneOf(meRef.current) && fxAt > p.fxAt) feedback(lane, fx, p.combo);
        p.fx = fx;
        p.fxAt = fxAt;
      }
      p.hist = ps[13].map(([k, a, b, res]) => ({ k, e: [a, b], res: res as Pair["hist"][number]["res"] }));
      p.bots = d.bots[lane];
      if (wasFin < 0 && p.fin >= 0 && lane === laneOf(meRef.current)) dashSfx.finish();
    });
    r.done = d.done;
    if (d.rest > 0 && d.done) {
      const order = standings({ pts: d.pts, results: d.results } as Cup);
      const last = d.results[d.results.length - 1] ?? [];
      setBrk((b) => (b && b.ri === d.ri && Math.abs(b.left - d.rest) < 600 ? b : { ri: d.ri, order, pts: d.pts, gain: last.map((pl) => [4, 3, 2, 1][pl] ?? 0), left: d.rest }));
    } else setBrk(null);
    if (d.cup && !n.ended) {
      n.ended = true;
      const order = standings({ pts: d.pts, results: d.results } as Cup);
      const myLane = laneOf(meRef.current);
      finishRef.current(order[0] === myLane, order.indexOf(myLane));
    }
  };

  /** Effects for a pair's moment (step, wobble, trip, jump, crash, tumble). */
  const feedback = (lane: number, fx: string, combo: number) => {
    void lane;
    if (fx === "step") dashSfx.stride(combo);
    else if (fx === "wobble") dashSfx.wobble();
    else if (fx === "trip") dashSfx.trip();
    else if (fx === "jump") dashSfx.jump();
    else if (fx === "crash") {
      dashSfx.crash();
      haptic(40);
    } else if (fx === "tumble") {
      dashSfx.tumble();
      haptic(60);
    }
  };

  // a friend's invite link (?table=CODE) or a Together link (?play=…) opens online straight away
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      setPhase("play");
      void table.join(code.toUpperCase());
    } else if (table.available && !embedded && peekPlayLink()) {
      setMode("online");
      setPhase("play");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table.available]);

  /** Phones play in full screen, held sideways (asked from the tap itself; the lock works where the browser allows it). */
  const wantFull = () => {
    if (!coarse) return;
    if (!ctl.full) ctl.toggleFull();
    lockLandscape();
  };
  const toMenu = () => {
    if (online) {
      table.leave();
      setMode("local");
    }
    cup.current = null;
    net.current = { gen: 0, snap: null, at: 0, skew: Infinity, race: null, ri: -1, ended: false };
    setEnd(null);
    setBrk(null);
    setPhase("menu");
  };
  const playOnline = () => {
    wantFull();
    unlock();
    table.setProblem(null);
    cup.current = null;
    net.current = { gen: 0, snap: null, at: 0, skew: Infinity, race: null, ri: -1, ended: false };
    setEnd(null);
    setMode("online");
    setPhase("play");
  };
  const again = useCallback(() => {
    if (modeRef.current === "online") {
      setEnd(null);
      sendRef.current({ t: "live", d: { k: "go", gen: net.current.gen } });
    } else startLocal();
  }, [startLocal]);

  finishRef.current = (won: boolean, place: number) => {
    const isOnline = modeRef.current === "online";
    const c = cup.current;
    const r = isOnline ? net.current.race : c?.race;
    const myLanes = isOnline ? [laneOf(meRef.current)] : HUMAN_LANES.slice(0, humans.current / 2);
    const lane = myLanes[0];
    const pts = isOnline ? (net.current.snap?.pts ?? []) : (c?.pts ?? []);
    const res = finishVs("threelegged", isOnline ? "online" : (c?.diff ?? "medium"), won ? "won" : "lost", profile, false);
    setProfile(res.profile);
    if (won) {
      dashSfx.win();
      particles.current?.fireworks();
      say("win", x.hopsWin);
    } else say("happy", x.hopsLose);
    const p = r?.pairs[lane];
    setTimeout(
      () =>
        setEnd({
          result: won ? "won" : "lost",
          title: won ? x.winTitle : x.placeTitle(x.ordinal(place + 1)),
          body: x.endBody(pts[lane] ?? 0),
          stars: won ? 3 : place === 1 ? 2 : 1,
          cells: [
            { label: x.points, value: String(pts[lane] ?? 0) },
            { label: x.inStep, value: `${p ? inStep(p) : 0}%` },
            { label: x.bestStreak, value: String(p?.best ?? 0) },
          ],
          xp: res.xp,
          hats: res.hats,
          leveled: res.leveled,
          newBest: false,
          primary: { label: x.again, onClick: again },
          secondary: isOnline ? { label: o.leave, onClick: toMenu } : { label: x.changeDiff, onClick: () => (setEnd(null), setPhase("menu")) },
        }),
      900,
    );
  };

  /** Race time (ms on the race clock) of an input at performance-time `ts`. */
  const raceTimeAt = (ts: number) => {
    if (modeRef.current === "online") {
      const n = net.current;
      if (!n.snap) return null;
      const skew = Number.isFinite(n.skew) ? n.skew : 0;
      return Date.now() - (performance.now() - ts) - skew - n.snap.t0;
    }
    const c = cup.current;
    if (!c || c.rest > 0 || c.done) return null;
    return ts - wall.current.start - wall.current.raceAt;
  };
  const currentRace = () => (modeRef.current === "online" ? net.current.race : (cup.current?.race ?? null));

  /** A Step or Jump from runner `who` (online: always this person's own runner). */
  const press = useCallback((who: number, kind: "step" | "jump", ts: number) => {
    const t = raceTimeAt(ts);
    const r = currentRace();
    if (t === null || !r || r.done) return;
    const isOnline = modeRef.current === "online";
    const runner = isOnline ? meRef.current : [6, 7, 4, 5][who];
    if (kind === "step") {
      const k = beatNear(r, t);
      const e = t - beatAt(r, k);
      taps.current[isOnline ? 0 : who].push({ at: performance.now(), e });
      if (taps.current[isOnline ? 0 : who].length > 6) taps.current[isOnline ? 0 : who].shift();
      dashSfx.tap(Math.abs(e) <= PERFECT_MS);
      if (isOnline) sendRef.current({ t: "live", d: { k: "tap", gen: net.current.gen, t: Math.round(t) } });
      else tap(r, runner, t);
    } else {
      if (isOnline) sendRef.current({ t: "live", d: { k: "jump", gen: net.current.gen, t: Math.round(t) } });
      else jump(r, runner, t);
    }
    haptic(kind === "step" ? 6 : 14);
  }, []);

  // keyboard
  useEffect(() => {
    if (phase !== "play") return;
    const down = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
      if (e.repeat) {
        if (ONLINE_STEP.has(e.code) || ONLINE_JUMP.has(e.code) || KEYS.some((k) => k.includes(e.code))) e.preventDefault();
        return;
      }
      if (modeRef.current === "online") {
        if (ONLINE_STEP.has(e.code)) press(0, "step", e.timeStamp);
        else if (ONLINE_JUMP.has(e.code)) press(0, "jump", e.timeStamp);
        else return;
        e.preventDefault();
        return;
      }
      const n = humans.current;
      for (let i = 0; i < n; i++) {
        if (e.code === KEYS[i][0]) press(i, "step", e.timeStamp);
        else if (e.code === KEYS[i][1]) press(i, "jump", e.timeStamp);
        else continue;
        e.preventDefault();
        return;
      }
    };
    window.addEventListener("keydown", down);
    return () => window.removeEventListener("keydown", down);
  }, [phase, press]);

  // the loop: the cup steps at 60 Hz (same device), the picture every frame
  useEffect(() => {
    if (phase !== "play") return;
    const cv = canvasRef.current;
    const stage = stageRef.current;
    if (!cv || !stage) return;
    let raf = 0;
    let dpr = 1;
    let hudAt = 0;
    let sched = { race: -1, k: -999 };
    let lastCount = -99;
    let countAt = 0;
    const size = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      const r = stage.getBoundingClientRect();
      cv.width = Math.max(1, Math.round(r.width * dpr));
      cv.height = Math.max(1, Math.round(r.height * dpr));
      cv.style.width = `${r.width}px`;
      cv.style.height = `${r.height}px`;
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(stage);
    let lastNow = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dtWall = now - lastNow;
      lastNow = now;
      const isOnline = modeRef.current === "online";
      let r: Race | null = null;
      let rt = 0;
      let ri = 0;
      let myLanes: number[] = [];
      if (isOnline) {
        const n = net.current;
        r = n.race;
        if (!r || !n.snap) return;
        // the race clock now, from the table's clock
        const skew = Number.isFinite(n.skew) ? n.skew : 0;
        rt = r.done ? n.snap.t : Date.now() - skew - n.snap.t0;
        const age = Math.min(0.3, (now - n.at) / 1000);
        // move each pair on by its speed since the snapshot
        n.snap.pairs.forEach((ps, lane) => {
          const p = r!.pairs[lane];
          if (p.down <= 0) p.x = ps[0] + ps[1] * age;
        });
        r.t = Math.max(0, rt);
        ri = n.snap.ri;
        myLanes = [laneOf(meRef.current)];
      } else {
        const c = cup.current;
        if (!c) return;
        // held upright: the cup's clock stands still until the phone is turned
        if (upright.current) wall.current.start += dtWall;
        const target = now - wall.current.start;
        let guard = 0;
        while (c.clock + 1000 / 60 <= target && guard++ < 30 && !c.done) {
          const res = cupStep(c);
          for (const ev of c.race.events) {
            const lane = Number(ev.replace(/\D+/g, ""));
            const word = ev.replace(/\d+$/, "");
            if (!HUMAN_LANES.slice(0, humans.current / 2).includes(lane)) continue;
            if (["step", "wobble", "trip", "jump", "crash", "tumble"].includes(word)) feedback(lane, word, c.race.pairs[lane].combo);
            if (word === "fin") dashSfx.finish();
          }
          if (res === "race") {
            const order = standings(c);
            const last = c.results[c.results.length - 1];
            setBrk({ ri: c.idx, order, pts: [...c.pts], gain: last.map((pl) => [4, 3, 2, 1][pl] ?? 0), left: c.rest });
          } else if (res === "next") {
            wall.current.raceAt = c.clock;
            setBrk(null);
            cam.current = null;
          } else if (res === "cup") {
            const order = standings(c);
            const mine = HUMAN_LANES.slice(0, humans.current / 2);
            const best = Math.min(...mine.map((l) => order.indexOf(l)));
            finishRef.current(best === 0, best);
          }
        }
        if (guard >= 30) wall.current.start = now - c.clock;
        r = c.race;
        rt = r.t;
        ri = c.idx;
        myLanes = HUMAN_LANES.slice(0, humans.current / 2);
        if (c.rest > 0 && now - hudAt > 250) setBrk((b) => (b ? { ...b, left: c.rest } : b));
      }
      // the band and the count-in (k < 0), locked to the beat
      if (sched.race !== ri) sched = { race: ri, k: -5 };
      // the band stops once every pair played here is home (it used to play on while Hops' pairs finished)
      const home = myLanes.every((l) => r.pairs[l]?.fin >= 0);
      while (!r.done && !home) {
        const k = sched.k + 1;
        const when = beatAt(r, k) - rt;
        if (when > 180) break;
        sched.k = k;
        if (when > -60) beat(k, when / 1000, r.beatMs / 1000);
      }
      const kNow = beatNear(r, rt);
      if (kNow !== lastCount && kNow >= -3 && kNow <= 0 && Math.abs(rt - beatAt(r, kNow)) < 120) {
        lastCount = kNow;
        countAt = now;
        dashSfx.count(kNow === 0);
      }
      // HUD numbers
      if (now - hudAt > 200) {
        hudAt = now;
        const pl = places(r);
        const p = r.pairs[myLanes[0]];
        const time = p.fin >= 0 ? p.fin - beatAt(r, 0) : rt - beatAt(r, 0);
        setHud((h) => {
          const next = { place: pl[myLanes[0]] + 1, time: Math.max(0, time), step: inStep(p), ri };
          return h.place === next.place && Math.floor(h.time / 1000) === Math.floor(next.time / 1000) && h.step === next.step && h.ri === next.ri ? h : next;
        });
      }
      const c2 = cv.getContext("2d");
      if (!c2) return;
      const w = cv.width / dpr;
      const fullH = cv.height / dpr;
      // a tall screen (a phone held upright): the field keeps a wide shape at the bottom, sky above it
      const h = Math.min(fullH, w * 0.85);
      const top = fullH - h;
      // camera: on the pair(s) at this screen
      const xs = myLanes.map((l) => r!.pairs[l].x);
      const focus = Math.min(...xs);
      const spread = Math.min(14, Math.max(...xs) - focus);
      const cm = makeCam(w, h, focus, cam.current, spread);
      cam.current = cm;
      c2.setTransform(1, 0, 0, 1, 0, 0);
      if (top > 0) {
        c2.fillStyle = "#8fd0f5";
        c2.fillRect(0, 0, cv.width, Math.ceil(top * dpr) + 1);
      }
      // far side of the field: a wide tile, moving slowly
      const u = cm.u;
      if (!backCache.current || backCache.current.u !== u || backCache.current.h !== h || backCache.current.dpr !== dpr) {
        const bc = document.createElement("canvas");
        bc.width = Math.ceil(TILE_W * u * dpr);
        bc.height = Math.ceil(h * dpr);
        const bg = bc.getContext("2d");
        if (bg) {
          bg.scale(dpr, dpr);
          drawBackTile(bg, u, h);
        }
        backCache.current = { c: bc, u, h, dpr };
      }
      const tw = TILE_W * u;
      const off = -(((cm.x * 56 * u * 0.22) % tw) + tw) % tw;
      for (let ox = off; ox < w; ox += tw) {
        c2.drawImage(backCache.current.c, Math.round(ox * dpr), Math.round(top * dpr));
      }
      c2.setTransform(dpr, 0, 0, dpr, 0, top * dpr);
      for (let ox = off; ox < w; ox += tw) drawBanner(c2, ox, u, h, x.banner);
      if (!trackCache.current || trackCache.current.w !== cv.width || trackCache.current.h !== Math.round(h * dpr)) {
        const tc = document.createElement("canvas");
        tc.width = cv.width;
        tc.height = Math.round(h * dpr);
        const tg = tc.getContext("2d");
        if (tg) {
          tg.scale(dpr, dpr);
          drawTrack(tg, w, h, u);
        }
        trackCache.current = { c: tc, w: cv.width, h: Math.round(h * dpr) };
      }
      c2.setTransform(1, 0, 0, 1, 0, 0);
      c2.drawImage(trackCache.current.c, 0, Math.round(top * dpr));
      c2.setTransform(dpr, 0, 0, dpr, 0, top * dpr);
      drawMarks(c2, cm, r, { start: x.start, finish: x.finish });
      // back lanes first; each lane: its hurdles, then its pair (name tags are placed after, all together)
      const tags: Tag[] = [];
      for (let lane = 0; lane < LANES; lane++) {
        const p = r.pairs[lane];
        r.course.hurdles.forEach((hx, i) => {
          const px = sx(cm, lane, hx);
          if (px > -100 && px < w + 100) hurdle(c2, px - 20 * laneS(cm, lane), laneY(cm, lane), laneS(cm, lane), !!(p.knocked & (1 << i)));
        });
        const look = { lane, x: p.x, air: p.air, down: p.down, fx: p.fx, fxAge: r.t - p.fxAt };
        dust(c2, cm, look, p.v);
        const mine = myLanes.includes(lane);
        const label = pairLabel(lane, mine, isOnline);
        drawPair(c2, cm, look, String(lane + 1), label, mine, now, tags);
      }
      placeTags(c2, tags, cm.u);
      // words over the pairs at this screen
      for (const lane of myLanes) {
        const p = r.pairs[lane];
        const age = r.t - p.fxAt;
        if (p.fx === "step" && p.combo >= 3) popWord(c2, cm, lane, p.x, x.inStepPop, `x${p.combo}`, age, "#ffd23f");
        else if (p.fx === "wobble") popWord(c2, cm, lane, p.x, x.wobble, null, age, "#fff");
        else if (p.fx === "trip") popWord(c2, cm, lane, p.x, x.trip, null, age, "#ff8a7a");
        else if (p.fx === "crash" || p.fx === "tumble") popWord(c2, cm, lane, p.x, x.oops, null, age, "#ff8a7a");
        if (nearHurdle(r, p) && rt > beatAt(r, 0)) jumpBubble(c2, cm, lane, p.x, x.jumpTogether, now);
      }
      // count-in
      if (kNow >= -3 && kNow <= 0 && now - countAt < 700 && lastCount === kNow) countdown(c2, cm, kNow === 0 ? x.go : String(-kNow), now - countAt);
      // the race strip
      raceStrip(c2, cm, { len: r.course.len, xs: r.pairs.map((p) => p.x), mine: myLanes }, w * 0.3, w * 0.7, 22 * Math.max(0.8, u) - top * 0.6);
      // step tracks: bottom right (first pair), top right under the strip (second pair)
      const compact = h < 470;
      const pw = Math.min(w * (compact ? 0.46 : 0.46), (compact ? 330 : 560) * u * (compact ? 1.6 : 1));
      myLanes.forEach((lane, i) => {
        const p = r!.pairs[lane];
        const rows: TrackRow[] = [0, 1].map((who) => {
          const tapIdx = isOnline ? (seatOf(lane, who) === meRef.current ? 0 : -1) : i * 2 + who;
          return {
            name: runnerName(lane, who, isOnline),
            key: isOnline || compact ? "" : x.keysOf[i * 2 + who].split(" ")[0],
            color: TEAM[lane],
            ink: teamInk(lane),
            taps: tapIdx >= 0 ? taps.current[tapIdx] : [],
          };
        });
        const ph = panelHeight(u, compact);
        const box = compact
          ? { x: (w - pw) / 2, y: h - ph - 8 * u, w: pw }
          : i === 0
            ? { x: w - pw - 16 * u, y: h - ph - 14 * u, w: pw }
            : { x: w - pw - 16 * u, y: 50 * u, w: pw };
        stepTrack(c2, u, box, r!, p, rows, { tie: x.tie, out: x.out, jump: x.jumpWord }, compact);
      });
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, x]);

  const runnerName = (lane: number, who: number, isOnline: boolean) => {
    if (isOnline) {
      const nm = names.current[seatOf(lane, who)];
      return nm ?? x.hops;
    }
    const i = HUMAN_LANES.indexOf(lane);
    return x.pN(i * 2 + who + 1);
  };
  const pairLabel = (lane: number, mine: boolean, isOnline: boolean) => {
    if (isOnline) {
      const a = names.current[seatOf(lane, 0)];
      const b = names.current[seatOf(lane, 1)];
      if (!a && !b) return x.teams[lane];
      return x.pair(a ?? x.hops, b ?? x.hops);
    }
    if (mine) {
      const i = HUMAN_LANES.indexOf(lane);
      return x.pair(x.pN(i * 2 + 1), x.pN(i * 2 + 2));
    }
    return x.teams[lane];
  };

  // pads
  const padPress = (who: number, kind: "step" | "jump", e: React.PointerEvent) => {
    e.preventDefault();
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    press(who, kind, e.timeStamp);
    const id = `${who}${kind}`;
    padDown.current.add(id);
    (e.currentTarget as HTMLElement).dataset.down = "1";
  };
  const padUp = (e: React.PointerEvent) => {
    delete (e.currentTarget as HTMLElement).dataset.down;
  };
  const padBtn = (who: number, kind: "step" | "jump") => (
    <button
      type="button"
      className={`${s.pad} ${kind === "step" ? s.step : s.jump}`}
      aria-label={kind === "step" ? x.step : x.jumpWord}
      onPointerDown={(e) => padPress(who, kind, e)}
      onPointerUp={padUp}
      onPointerCancel={padUp}
      onLostPointerCapture={padUp}
      onContextMenu={(e) => e.preventDefault()}
    >
      {kind === "step" ? x.step : x.jumpWord}
    </button>
  );
  const colorOf = (lane: number) => ({ ["--pc" as string]: TEAM[lane], ["--pi" as string]: teamInk(lane) });
  const padSet = (who: number, side: "l" | "r", name: string, lane: number) => (
    <div className={s.padSet} data-side={side} style={colorOf(lane)} role="group" aria-label={name}>
      <span className={s.padName}>{name}</span>
      <div className={s.padRow}>
        {padBtn(who, "step")}
        {padBtn(who, "jump")}
      </div>
    </div>
  );
  const myLane = laneOf(me);
  const pads2 = online ? (
    <>
      <div className={s.padSet} data-side="l" style={colorOf(myLane)} role="group" aria-label={x.step}>
        <div className={s.padRow}>{padBtn(0, "step")}</div>
      </div>
      <div className={s.padSet} data-side="r" style={colorOf(myLane)} role="group" aria-label={x.jumpWord}>
        <div className={s.padRow}>{padBtn(0, "jump")}</div>
      </div>
    </>
  ) : (
    <>
      {padSet(0, "l", x.pN(1), 3)}
      {padSet(1, "r", x.pN(2), 3)}
    </>
  );

  const endSkin = useMemo(() => cozyEnd({ kicker: x.cupName }), [x.cupName]);
  const onlineOk = onlineMode(table, embedded, "online", o.online).length > 0;
  const live = online && table.phase === "live";
  const showGame = phase === "play" && (!online || (live && !!net.current.race));
  const breakCard = brk && (
    <div className={s.break}>
      <div className={s.breakCard} role="status">
        <span className={s.breakKicker}>{x.cupName}</span>
        <h3 className={s.breakTitle}>{x.raceDone(brk.ri + 1)}</h3>
        <ol className={s.table}>
          {brk.order.map((lane, i) => {
            const mine = online ? lane === myLane : HUMAN_LANES.slice(0, humans.current / 2).includes(lane);
            return (
              <li key={lane} className={s.row} data-me={mine || undefined}>
                <span className={s.pos}>{i + 1}</span>
                <i className={s.team} style={{ background: TEAM[lane] }} />
                <span className={s.who}>{pairLabel(lane, mine, online)}</span>
                <span className={s.gain}>+{brk.gain[lane]}</span>
                <span className={s.pts}>{brk.pts[lane]}</span>
              </li>
            );
          })}
        </ol>
        <div className={s.breakFoot}>
          <span>{x.nextIn(Math.max(1, Math.ceil(brk.left / 1000)), x.courses[Math.min(COURSES.length - 1, brk.ri + 1)])}</span>
          {!online && (
            <button
              type="button"
              className={s.nextBtn}
              onClick={() => {
                if (cup.current && cup.current.rest > 0) cup.current.rest = 20;
              }}
            >
              {x.nextRace}
            </button>
          )}
        </div>
      </div>
    </div>
  );

  const keyTips = !coarse && (
    <p className={s.keys}>
      {Array.from({ length: localN }, (_, i) => (
        <span key={i} style={colorOf(HUMAN_LANES[Math.floor(i / 2)])}>
          <i className={s.dot} />
          {x.pN(i + 1)}: {x.keysOf[i]}
        </span>
      ))}
    </p>
  );

  const playScreen = (
    <>
      <div className={`${cz.body} ${s.field} ${cz.edgeField}`} data-land={coarse && land ? "1" : undefined}>
        <div className={s.stage} ref={stageRef}>
          <canvas ref={canvasRef} className={s.canvas} role="img" aria-label={x.title} />
          {showGame && coarse && land && pads2}
          {showGame && breakCard}
        </div>
        {showGame && coarse && !land && (
          <TurnSideways locale={locale} name={x.title} waits={!online} look={{ bg: "linear-gradient(180deg, #8fd0f5, #aee0f8 55%, #62bb52 55.2%, #4aa64a)", ink: "#1f2a44", card: "#fff", line: "#1f2a44", font: '"Baloo 2", system-ui, sans-serif' }} />
        )}
      </div>
      {online && (
        <div className={cz.dock}>
          <div className={s.olDock}>
            <OnlineBar table={table} locale={locale} colors={[0, 1, 2, 3, 4, 5, 6, 7].map((seat) => TEAM[laneOf(seat)])} showTurn={false} coop />
          </div>
        </div>
      )}
    </>
  );

  const diffs = [
    { id: "easy", label: x.easy, sub: x.bpm(COURSES[0].bpm.easy) },
    { id: "medium", label: x.normal, sub: x.bpm(COURSES[0].bpm.medium) },
    { id: "hard", label: x.hard, sub: x.bpm(COURSES[0].bpm.hard) },
  ];
  const playersPick = !coarse && (
    <div className={cz.diffs} role="radiogroup" aria-label={x.players} style={{ gridTemplateColumns: "1fr 1fr" }}>
      {([2, 4] as const).map((n) => (
        <button key={n} type="button" role="radio" aria-checked={pick.n === n} className={cz.diff} data-on={pick.n === n || undefined} onClick={() => savePick({ ...pick, n })}>
          <b>{x.playersN(n)}</b>
          <small>{n === 2 ? x.onePair : x.twoPairs}</small>
        </button>
      ))}
    </div>
  );

  // Menu lays the start card over the game; ✕ / Escape go back to it (Shoaib, 22 Nov 2026)
  const peek = useMenuPeek(phase === "play", toMenu);

  const startCard = (pk: PeekProps = {}) => (
    <CozyStart
      {...pk}
      locale={locale}
      kicker={x.cupName}
      title={x.title}
      blurb={x.tagline}
      hero={<Hero />}
      diffs={diffs}
      diff={pick.diff}
      onDiff={(id) => savePick({ ...pick, diff: id as Diff })}
      extra={
        <>
          {playersPick}
          {keyTips}
        </>
      }
      cards={onlineOk ? [{ id: "race", icon: <Icon d={ICONS.users} />, title: o.online, sub: x.onlineSub, badge: "2–8", onClick: playOnline }] : []}
      playLabel={coarse ? x.playPhone : x.playKeyboard(localN)}
      onPlay={() => {
        wantFull();
        startLocal();
      }}
    />
  );

  return (
    <GameShell
      locale={locale}
      scene="threelegged"
      modes={[{ id: mode, label: online ? o.online : x.sameDevice }]}
      mode={mode}
      onMode={() => {}}
      hideModes
      stats={null}
      edge
      noCoach
      noAudio
      noMusic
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
      overlay={online && phase === "play" && table.phase !== "live" ? <OnlineOverlay table={table} locale={locale} game="threelegged" intro={x.onlineIntro} look={cz.online} /> : undefined}
      teach={
        phase === "play" && !end
          ? {
              onClick: () => {
                const hint = x.hints[(hud.ri + Math.floor(Date.now() / 7000)) % x.hints.length];
                say("think", hint);
                setLesson(hint);
              },
            }
          : null
      }
      together
    >
      <div {...ctl.rootProps} className={cz.root}>
        <CozyBar
          locale={locale}
          title={x.title}
          mode={phase === "play" ? (showGame ? `${x.raceN(hud.ri + 1, COURSES.length)} · ${x.courses[hud.ri]}` : o.online) : undefined}
          onMenu={phase === "play" ? peek.open : undefined}
          ctl={ctl}
          stats={
            phase === "play" && showGame ? (
              <>
                <CozyStat label={x.place} value={x.ordinal(hud.place || 1)} />
                <CozyStat label={x.time} value={fmt(hud.time)} />
                <CozyStat label={x.inStep} value={`${hud.step}%`} />
              </>
            ) : undefined
          }
        />
        {peek.on && <CozyPeek>{startCard(peek.props)}</CozyPeek>}
        {phase === "menu" && (
          <div className={cz.body}>
            {startCard()}
          </div>
        )}
        {phase === "play" && playScreen}
      </div>
      <Particles ref={particles} />
    </GameShell>
  );
}
