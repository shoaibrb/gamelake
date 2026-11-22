"use client";

import { myBall } from "./myBall";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as RPointerEvent,
} from "react";
import type { Locale } from "@/lib/i18n";
import { dailyNumber, todayKey } from "../../minesweeper/engine";
import { GameShell, type EndCard } from "../../shared/GameShell";
import { chrome } from "../../shared/gameStrings";
import type { Mood } from "../../shared/Mascot";
import { Particles, type ParticlesHandle } from "../../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../../shared/profile";
import { haptic, setMusicIntensity, setMusicTrack, unlock } from "../../shared/sfx";
import { courseMusic, golfSfx } from "./audio";
import { takeDailyLink } from "../../shared/dailies";
import { onlineStrings } from "../../shared/onlineStrings";
import { useEmbed } from "../../shared/EmbedContext";
import { golfStrings, vsParText } from "../strings";
import { LILY_LAKE } from "./course";
import { COURSES, courseNames, type CourseId } from "./courses";
import { useBoxSize, useCozy } from "../../shared/cozy/Cozy";
import { GolfBar, GolfStart, HoleSign, ScoreTicket, Tees, golfCss as gs, golfEnd, golfLook, golfRoot, kindOf, useGolfFont, type StartPick, type TeeKind } from "../frame/GolfFrame";
import {
  ANG,
  HZ,
  POW,
  angOf,
  heightAt,
  holePoints,
  nearest,
  topAt,
  mulberry,
  mulligan,
  newCard,
  playShot,
  rampLift,
  rollLift,
  roll,
  scoreName,
  starsFor,
  total,
  type Card,
  type Hole,
  type Item,
  type Roll,
  type Shot,
} from "./engine";
import {
  bestShot,
  distField,
  walkAt,
  type Candidate,
  type Field,
} from "./brain";
import type { LakeScene } from "./scene";
import { lakeStrings } from "./strings";
import s from "./lake.module.css";

export type LakeMode = "easy" | "medium" | "hard" | "daily";
/** The Lake Course Daily's first day (its number counts from here). */
export const LAKE_DAILY_FROM = "2026-11-11";
/**
 * From this day the Daily is on Hedgerow Park (6 of its 9 holes); before it, Lily Lake's old 18 holes as they were, so
 * a day's Daily never changes mid-day when the course is swapped.
 */
export const GARDEN_DAILY_FROM = "2026-11-16";
const oldDaily = (day = todayKey()) => day < GARDEN_DAILY_FROM;
const MAX_STROKES: Record<LakeMode, number> = {
  easy: 8,
  medium: 8,
  hard: 6,
  daily: 8,
};
const ITEM_ICON: Record<Item, string> = {
  ghost: "👻",
  magnet: "🧲",
  sticky: "🍯",
  mulligan: "↩️",
};
/** Hops plans his putt this many ticks ahead (thinking time + a tap). */
const TEACH_AHEAD = 180;
/**
 * The course the current mode plays. Same holes and pars everywhere; Easy's cups pull the ball in from further
 * away, Hard's windmills and sliding logs turn and slide faster.
 */
const easyOf = (c: Hole[]): Hole[] => c.map((h) => ({ ...h, cupK: 1.35 }));
const hardOf = (c: Hole[]): Hole[] =>
  c.map((h) => ({
    ...h,
    millsC: h.millsC.map((m) => ({ ...m, period: Math.round(m.period * 0.72) })),
    movers: h.movers?.map((m) => ({ ...m, period: Math.round(m.period * 0.72) })),
    spinners: h.spinners?.map((m) => ({ ...m, period: Math.round(m.period * 0.72) })),
  }));
const variants = new Map<string, Hole[]>();
/** The course being played (the Daily is always on Lily Lake). */
let CID: CourseId = "lily";
function courseFor(md: LakeMode): Hole[] {
  if (md === "daily" && oldDaily()) return LILY_LAKE;
  const cid: CourseId = md === "daily" ? "lily" : CID;
  const kind = md === "easy" ? "easy" : md === "hard" ? "hard" : "plain";
  const key = `${cid}:${kind}`;
  let v = variants.get(key);
  if (!v) {
    const base = COURSES[cid].holes;
    v = kind === "easy" ? easyOf(base) : kind === "hard" ? hardOf(base) : base;
    variants.set(key, v);
  }
  return v;
}
let COURSE: Hole[] = LILY_LAKE;
/** Each course keeps its own round in progress and its own bests. */
/** Storage name of a course: Canyon Mesas was rebuilt as 9 puzzle holes (Nov 2026), so its saves and bests start fresh. */
const ckey = () => (CID === "canyon" ? "canyon9" : CID === "neon" ? "neon9" : CID === "lily" ? "garden9" : CID === "frost" ? "frost9" : CID);
/** (Lily Lake's old save stays under its old key: Hedgerow Park starts fresh, like the other reworked courses.) */
const saveKey = () => `gl-golf-${ckey()}-save`;
/** The glow round the ball while an item is on for the putt. */
const ITEM_AURA: Record<string, string> = { ghost: "#b9a8ff", magnet: "#ff6b6b", sticky: "#c8f53b" };
/** Easy's dotted preview: how far along the real roll it reaches. */
const PREVIEW = 3.6;

type Save = {
  mode: LakeMode;
  card: Card;
  day: string | null;
  coached?: boolean;
};
type Rolling = {
  r: Roll;
  k: number;
  shot: Shot;
  after: ReturnType<typeof playShot>;
  ev: number;
  boxShown?: boolean;
};
type Lesson = { c: Candidate; text: string };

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
const pick = <T,>(l: readonly T[]) => l[Math.floor(Math.random() * l.length)];
/** A course's storage name (see ckey), for the start card's stars and best. */
const ckeyOf = (c: CourseId) => (c === "canyon" ? "canyon9" : c === "neon" ? "neon9" : c === "lily" ? "garden9" : c === "frost" ? "frost9" : c);
/** A course's best full round over every difficulty, or null. */
export function courseBest(c: CourseId): number | null {
  let b: number | null = null;
  for (const m of ["easy", "medium", "hard"]) {
    const v = store<number>(`gl-golf-${ckeyOf(c)}-best-${m}`);
    if (typeof v === "number" && (b === null || v < b)) b = v;
  }
  return b;
}
const bestKey = (m: LakeMode) =>
  `gl-golf-${m !== "daily" ? ckey() : "lake"}-best-${m === "daily" ? `daily-${todayKey()}` : m}`;

/** The day's six holes: a stretch of the course, walking a shuffled order so starts don't repeat soon. */
export function dailyHoles(day = todayKey()): number[] {
  if (!oldDaily(day)) {
    // Hedgerow Park: 6 of its 9 holes in course order, walking a shuffled list of all 84 picks
    const all: number[][] = [];
    for (let a = 0; a < 9; a++) for (let b = a + 1; b < 9; b++) for (let c = b + 1; c < 9; c++) all.push([0, 1, 2, 3, 4, 5, 6, 7, 8].filter((i) => i !== a && i !== b && i !== c));
    const n = Math.max(0, dailyNumber(day) - dailyNumber(GARDEN_DAILY_FROM));
    const round = Math.floor(n / all.length);
    const r = mulberry(7171 + round * 131);
    for (let i = all.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [all[i], all[j]] = [all[j], all[i]];
    }
    return all[n % all.length];
  }
  const n = Math.max(0, dailyNumber(day) - dailyNumber(LAKE_DAILY_FROM));
  const starts = LILY_LAKE.length - 5;
  const round = Math.floor(n / starts);
  const order = Array.from({ length: starts }, (_, i) => i);
  const r = mulberry(4242 + round * 101);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const s0 = order[n % starts];
  return Array.from({ length: 6 }, (_, i) => s0 + i);
}
function holesFor(m: LakeMode): number[] {
  if (m === "daily") return dailyHoles();
  return Array.from({ length: m === "easy" ? 9 : COURSE.length }, (_, i) => i);
}
const parOfHoles = (holes: number[]) =>
  holes.reduce((a, i) => a + COURSE[i].par, 0);

/** Where the camera should look from a resting ball: along the walk to the cup, a few units ahead. */
export function lookPoint(
  h: Hole,
  f: Field,
  x: number,
  y: number,
  ahead = 6,
): { x: number; y: number } {
  let px = x,
    py = y;
  for (let i = 0; i < 40; i++) {
    let best = walkAt(f, px, py);
    let bx = px,
      by = py;
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      const nx = px + Math.cos(a) * 0.4;
      const ny = py + Math.sin(a) * 0.4;
      const w = walkAt(f, nx, ny);
      if (w < best) {
        best = w;
        bx = nx;
        by = ny;
      }
    }
    if (bx === px && by === py) break;
    px = bx;
    py = by;
    if (Math.hypot(px - x, py - y) >= ahead) break;
  }
  if (Math.hypot(px - x, py - y) < 1.5) return { x: h.cup.x, y: h.cup.y };
  return { x: px, y: py };
}

export function Lake({
  locale,
  start,
  onSwitch,
  course = "lily",
  want = course,
  onCourse,
  club = false,
  onClub,
}: {
  locale: Locale;
  start: LakeMode;
  onSwitch: (mode: string) => void;
  /** The course on screen (the Daily is always Lily Lake) and the one the player picked. */
  course?: CourseId;
  want?: CourseId;
  onCourse?: (c: CourseId, inRound: boolean) => void;
  /** The clubhouse (course picker) is open over the field; `onClub(false)` closes it (Play), `onClub(true)` opens it. */
  club?: boolean;
  onClub?: (open: boolean) => void;
}) {
  CID = course;
  const c = chrome(locale);
  const t = golfStrings[locale];
  const lt0 = lakeStrings[locale];
  // the course's own name and hole names stand in for Lily Lake's
  const [mode, setMode] = useState<LakeMode>(start);
  const lt = useMemo(() => {
    // (until the switch day the Daily is still Lily Lake's old holes, with their old names)
    const nm = mode === "daily" && oldDaily() ? { course: lt0.course, holes: lt0.holes } : courseNames(lt0, mode === "daily" ? "lily" : course);
    return { ...lt0, course: nm.course, holes: nm.holes };
  }, [lt0, course, mode]);
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.start[0]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [hud, setHud] = useState<{
    card: Card | null;
    rolling: boolean;
    armed: Item | null;
  }>({ card: null, rolling: false, armed: null });
  const [banner, setBanner] = useState<{
    big: string;
    small?: string;
    key: number;
  } | null>(null);
  const [ready, setReady] = useState(false);
  const [no3d, setNo3d] = useState(false);
  const [desk, setDesk] = useState(false);
  const [teachOn, setTeachOn] = useState(false);
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [thinking, setThinking] = useState(false);
  const [ahead, setAhead] = useState(false);
  // the map was opened from Menu (not the first map of the visit): only then does it get a ✕ back to the round
  const [fromMenu, setFromMenu] = useState(false);
  useEffect(() => {
    if (!club) setFromMenu(false);
  }, [club]);
  const [dailyDone, setDailyDone] = useState(false);
  const [hint, setHint] = useState(false);

  const ctl = useCozy();
  const full = ctl.full;
  useGolfFont();
  /** The scorecard of the round just finished, for the end card. */
  const lastCard = useRef<{ pars: number[]; strokes: number[]; aces: number } | null>(null);
  const body = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const size = useBoxSize(body);
  const scn = useRef<LakeScene | null>(null);

  const g = useRef({
    mode: start as LakeMode,
    card: null as Card | null,
    hole: null as Hole | null,
    field: null as Field | null,
    tick: 0,
    rolling: null as Rolling | null,
    aim: null as { a: number; p: number } | null,
    guide: null as Float32Array | null,
    guideKey: "",
    tipped: false,
    armed: null as Item | null,
    busy: false,
    finished: false,
    coached: false,
    teach: false,
    lesson: null as Lesson | null,
    lessonFor: "",
    pending: null as Shot | null,
    manual: false,
    ahead: false,
    glide: 0,
    intro: 0,
    viewing: false,
    sunk: 0,
    reduced: false,
    quipAt: 0,
    last: 0,
    w: 0,
    h: 0,
  });
  const ptrs = useRef(new Map<number, { x: number; y: number }>());
  const drag = useRef<{
    kind: "aim" | "cam" | "pan";
    id: number;
    x: number;
    y: number;
    moved: number;
    bx: number;
    by: number;
  } | null>(null);
  const pinch = useRef<{ d: number; dist: number; mx: number; my: number } | null>(null);

  const say = useCallback((md: Mood, text: string) => {
    setMood(md);
    setQuip(text);
    g.current.quipAt = performance.now();
  }, []);
  const syncHud = useCallback(() => {
    const gg = g.current;
    setHud({
      card: gg.card ? { ...gg.card } : null,
      rolling: !!gg.rolling,
      armed: gg.armed,
    });
  }, []);
  const showBanner = useCallback(
    (big: string, small?: string) => setBanner({ big, small, key: Date.now() }),
    [],
  );

  /** Point the camera at the ball and along the hole (unless the player turned it or is looking ahead). */
  const followCam = useCallback((snap = false) => {
    const gg = g.current;
    const sc = scn.current;
    const h = gg.hole;
    const cd = gg.card;
    if (!sc || !h || !cd || !gg.field) return;
    const look = lookPoint(h, gg.field, cd.x, cd.y, 10);
    const tx = cd.x + (look.x - cd.x) * 0.32;
    const ty = cd.y + (look.y - cd.y) * 0.32;
    sc.cam.tx = tx;
    sc.cam.ty = ty;
    sc.cam.th = heightAt(h, cd.x, cd.y);
    if (!gg.manual) {
      sc.cam.yaw = Math.atan2(look.y - cd.y, look.x - cd.x);
      sc.cam.pitch = 0.86;
      sc.cam.dist = CID === "canyon" ? 19 : 15;
    }
    if (snap) sc.snap();
  }, []);

  const loadHole = useCallback(
    (snap: boolean) => {
      const gg = g.current;
      const cd = gg.card;
      if (!cd || cd.i >= cd.holes.length) return;
      const h = COURSE[cd.holes[cd.i]];
      gg.hole = h;
      gg.field = distField(h);
      gg.manual = false;
      gg.ahead = false;
      gg.sunk = 0;
      gg.lesson = null;
      gg.lessonFor = "";
      gg.guideKey = "";
      setAhead(false);
      setLesson(null);
      scn.current?.setLesson(h, null);
      scn.current?.setBoxes(cd.holes[cd.i], cd.took);
      gg.glide = snap ? 0 : performance.now() + 1800;
      // first a look at the whole hole, then down to the ball
      const sc = scn.current;
      if (sc) {
        sc.cam.tx = (h.minX + h.maxX) / 2;
        sc.cam.ty = (h.minY + h.maxY) / 2 + 1;
        sc.cam.th = 0;
        sc.cam.yaw = Math.PI / 2;
        sc.cam.pitch = 1.08;
        sc.cam.dist = Math.max(
          16,
          Math.max(h.maxY - h.minY, (h.maxX - h.minX) * 1.4) * 1.05,
        );
        if (snap) sc.snap();
        gg.intro = performance.now() + (snap ? 1500 : 3000);
      }
      showBanner(
        `${t.hole} ${cd.holes[cd.i] + 1} · ${lt.holes[cd.holes[cd.i]]}`,
        `${t.par} ${h.par} · ${lt.holeOf(cd.i + 1, cd.holes.length)}`,
      );
    },
    [showBanner, t, lt],
  );

  const save = useCallback(() => {
    const gg = g.current;
    if (!gg.card || gg.finished) return;
    store<Save>(saveKey(), {
      mode: gg.mode,
      card: gg.card,
      day: gg.mode === "daily" ? todayKey() : null,
      coached: gg.coached,
    });
  }, []);

  const begin = useCallback(
    (md: LakeMode, sv?: Save, hs?: number[], glide = false) => {
      const gg = g.current;
      gg.mode = md;
      gg.finished = false;
      gg.busy = false;
      gg.rolling = null;
      gg.aim = null;
      gg.armed = null;
      gg.pending = null;
      gg.coached = sv?.coached ?? gg.teach;
      COURSE = courseFor(md);
      scn.current?.setCourse(COURSE);
      gg.guideKey = "";
      const holes = hs ?? holesFor(md);
      if (sv) {
        // a saved ball that isn't on its hole any more (the course was redrawn since): back to that hole's tee
        const c = sv.card;
        const h = COURSE[c.holes[c.i]];
        if (h && !(h.lz ? topAt(h, c.x, c.y) > -Infinity : nearest(h, c.x, c.y).d < 0)) {
          c.x = h.tee.x;
          c.y = h.tee.y;
          c.prev = null;
        }
      }
      gg.card = sv
        ? sv.card
        : newCard(
            COURSE,
            holes,
            md === "daily" ? dailyNumber() : (Date.now() >>> 7) & 0xffff,
          );
      setMode(md);
      setEnd(null);
      scn.current?.trailTo(null);
      if (scn.current) loadHole(!glide);
      say("idle", md === "daily" || sv ? pick(t.hop.start) : CID !== "lily" && !g.current.tipped ? ((g.current.tipped = true), CID === "neon" ? lt.neonTip : CID === "frost" ? lt.frostTip : lt.canyonTip) : lt.modeTip[md]);
      syncHud();
      if (!sv) store(saveKey(), null);
    },
    [loadHole, say, syncHud, t, lt],
  );

  // its own island music while the course is open
  useEffect(() => {
    setMusicTrack(courseMusic(CID));
    return () => setMusicTrack(null);
  }, []);

  /* ---------------- start up: the 3D scene ---------------- */
  useEffect(() => {
    const gg = g.current;
    gg.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setDesk(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
    setProfile(loadProfile());
    setDailyDone(!!store(`gl-minigolf-daily-${todayKey()}`));
    const deep = takeDailyLink();
    const sv = store<Save>(saveKey());
    const first: { md: LakeMode; sv?: Save } =
      deep || start === "daily"
        ? sv && sv.mode === "daily" && sv.day === todayKey()
          ? { md: "daily", sv }
          : { md: "daily" }
        : sv &&
            sv.card &&
            sv.card.i < sv.card.holes.length &&
            sv.card.holes.every((i) => i < courseFor(sv.mode).length) &&
            (sv.mode !== "daily" || sv.day === todayKey())
          ? { md: sv.mode, sv }
          : { md: start };
    begin(first.md, first.sv);
    let cancelled = false;
    // build the course after the first paint, so the page shows "Building the course…" first
    // the 3D scene (three.js) comes in after the start card, in its own file (speed budget: never in the page's first scripts)
    const sceneMod = import("./scene");
    const id = window.setTimeout(async () => {
      let LakeSceneC: typeof LakeScene;
      try {
        LakeSceneC = (await sceneMod).LakeScene;
      } catch {
        if (!cancelled) setNo3d(true);
        return;
      }
      if (cancelled || !canvas.current) return;
      try {
        // only weak devices lose smoothing (phones keep it: without it the rails look stair-stepped)
        const low = (navigator.hardwareConcurrency ?? 8) <= 3;
        const t0 = performance.now();
        scn.current = new LakeSceneC(canvas.current, COURSE, { low, theme: COURSES[CID].theme });
        scn.current.setCourse(COURSE);
        scn.current.skinBalls(0, myBall());
        (window as unknown as { __lakeBuildMs?: number }).__lakeBuildMs =
          Math.round(performance.now() - t0);
        loadHole(true);
        setReady(true);
        setHint(!store("gl-golf-lake-turned"));
      } catch {
        setNo3d(true);
      }
    }, 30);
    return () => {
      cancelled = true;
      window.clearTimeout(id);
      scn.current?.dispose();
      scn.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---------------- the end of the round ---------------- */
  const finishRound = useCallback(() => {
    const gg = g.current;
    const cd = gg.card;
    if (!cd || gg.finished) return;
    gg.finished = true;
    store(saveKey(), null);
    const par = parOfHoles(cd.holes);
    const strokes = total(cd.strokes);
    const points = cd.strokes.reduce(
      (a, st, i) => a + holePoints(st, COURSE[cd.holes[i]].par),
      0,
    );
    const p = profile ?? loadProfile();
    const daily = gg.mode === "daily" ? todayKey() : null;
    const res = recordGame(p, {
      won: true,
      score: points,
      difficulty: `minigolf-${gg.mode === "daily" ? "medium" : gg.mode}`,
      daily,
      practice: gg.coached,
    });
    setProfile({ ...p });
    if (daily) {
      store(`gl-minigolf-daily-${daily}`, 1);
      setDailyDone(true);
    }
    const backNine = gg.mode === "easy" && COURSE.length > 9 && cd.holes[cd.holes.length - 1] === 8;
    // a best counts for rounds from hole 1 (the back 9 on its own isn't the same round)
    const fromStart = cd.holes[0] === 0 || gg.mode === "daily";
    const prev = store<number>(bestKey(gg.mode));
    const newBest = fromStart && !gg.coached && (prev === null || strokes < prev);
    if (newBest) {
      store(bestKey(gg.mode), strokes);
    }
    const stars = starsFor(strokes, par, cd.holes.length);
    lastCard.current = {
      pars: cd.holes.map((i) => COURSE[i].par),
      strokes: cd.strokes.slice(),
      aces: cd.strokes.filter((x) => x === 1).length,
    };
    golfSfx.win();
    haptic([20, 40, 20, 40, 60]);
    particles.current?.fireworks();
    if (gg.coached) say("happy", t.practice);
    else say(stars >= 2 ? "win" : "happy", stars >= 2 ? t.hop.win : t.hop.lost);
    const m = gg.mode;
    setTimeout(
      () =>
        setEnd({
          result: "won",
          title: t.doneTitle,
          body: gg.coached
            ? `${t.doneBody(strokes, par)} ${t.practice}`
            : t.doneBody(strokes, par),
          stars,
          cells: [
            { label: t.strokes, value: String(strokes) },
            { label: t.vsPar, value: vsParText(t, strokes - par) },
            {
              label: c.best,
              value: newBest
                ? String(strokes)
                : prev !== null
                  ? String(prev)
                  : "–",
            },
          ],
          xp: res.xpGained,
          hats: res.newHats,
          leveled: res.leveledUp,
          newBest: newBest && prev !== null,
          share: `⛳ ${lt.course}\n${cd.strokes.map((st, i) => (st === 1 ? "🎯" : st < COURSE[cd.holes[i]].par ? "🟢" : st === COURSE[cd.holes[i]].par ? "⚪" : "🟠")).join("")}\n${t.strokes} ${strokes} (${vsParText(t, strokes - par)})`,
          // Easy ends after the front 9, but the course goes on: offer the back 9 straight away
          primary: backNine
            ? { label: lt.backNine, onClick: () => begin("easy", undefined, Array.from({ length: 9 }, (_, i) => i + 9), true) }
            : { label: c.playAgain, onClick: () => begin(m === "daily" ? "medium" : m) },
          secondary: backNine ? { label: c.playAgain, onClick: () => begin("easy") } : undefined,
        }),
      1100,
    );
  }, [profile, t, c, lt, say, begin]);

  /* ---------------- putting ---------------- */
  const shoot = useCallback(
    (a: number, p: number, at?: number) => {
      const gg = g.current;
      const cd = gg.card;
      const h = gg.hole;
      if (!cd || !h || gg.rolling || gg.busy || gg.finished) return;
      unlock();
      const shot: Shot = {
        a: ((a % ANG) + ANG) % ANG,
        p: Math.max(1, Math.min(POW, Math.round(p))),
        t: Math.floor(at ?? gg.tick),
        item: gg.armed,
      };
      const after = playShot(COURSE, cd, shot, MAX_STROKES[gg.mode], true);
      gg.rolling = { r: after.roll, k: 0, shot, after, ev: 0 };
      gg.aim = null;
      gg.armed = null;
      gg.pending = null;
      gg.lesson = null;
      gg.lessonFor = "";
      setLesson(null);
      scn.current?.setLesson(h, null);
      scn.current?.setAim(h, null);
      scn.current?.trailTo(null);
      golfSfx.putt(shot.p / POW);
      haptic(8);
      setHint(false);
      syncHud();
    },
    [syncHud],
  );

  /** The ball rolled through a ? box: the item is yours right away (it shows in the bag while the ball rolls). */
  const giveBox = useCallback(
    (rl: Rolling) => {
      if (rl.boxShown) return;
      rl.boxShown = true;
      const { after } = rl;
      // the box is gone as soon as the ball rolls through it
      const gc = g.current.card;
      if (gc) scn.current?.setBoxes(gc.holes[gc.i], true);
      if (after.got) {
        golfSfx.box();
        showBanner(`${ITEM_ICON[after.got]} ${lt.got(lt.items[after.got].name)}`, lt.items[after.got].info);
        const gg = g.current;
        if (gg.card) gg.card = { ...gg.card, items: after.card.items, took: true };
        syncHud();
      } else showBanner(lt.bagFull);
    },
    [showBanner, syncHud, lt],
  );

  const settle = useCallback(() => {
    const gg = g.current;
    const rl = gg.rolling;
    if (!rl) return;
    gg.rolling = null;
    const { after } = rl;
    const before = gg.card!;
    const h = gg.hole!;
    gg.card = after.card;
    if (rl.r.box >= 0 && !before.took) giveBox(rl);
    if (rl.r.result === "water") {
      const fell = rl.r.events.some((e) => e.e === "fall");
      if (fell) golfSfx.fall();
      else golfSfx.splash();
      haptic([30, 30, 30]);
      say("lost", fell ? lt.fell : t.hop.water);
    }
    if (after.holed || after.pickedUp) {
      const st = after.card.strokes[after.card.strokes.length - 1];
      gg.busy = true;
      // holed: the ball drops into the cup (sunk runs 0 → 1, then it's gone)
      gg.sunk = after.holed ? 0.001 : 0;
      if (after.holed) {
        const nm = scoreName(st, h.par);
        golfSfx.cup(Math.max(0, h.par - st), st === 1);
        scn.current?.celebrate(h.cup.x, h.cup.y, heightAt(h, h.cup.x, h.cup.y), st <= h.par);
        haptic(st <= h.par ? [10, 30, 10] : 12);
        if (st <= h.par)
          particles.current?.burst(
            window.innerWidth / 2,
            window.innerHeight / 2,
          );
        showBanner(t.names[nm], `${t.strokes}: ${st}`);
        say(
          st === 1
            ? "win"
            : st < h.par
              ? "win"
              : st === h.par
                ? "happy"
                : "idle",
          st === 1
            ? t.hop.ace
            : st < h.par
              ? t.hop.under
              : st === h.par
                ? t.hop.par
                : t.hop.over,
        );
      } else {
        golfSfx.picked();
        say("idle", lt.picked(MAX_STROKES[gg.mode]));
        showBanner(
          `${MAX_STROKES[gg.mode]} ${t.strokes.toLowerCase()}`,
          lt.picked(MAX_STROKES[gg.mode]),
        );
      }
      save();
      setTimeout(() => {
        const g2 = g.current;
        g2.busy = false;
        if (g2.card !== after.card) return;
        scn.current?.trailTo(null);
        if (after.card.i >= after.card.holes.length) finishRound();
        else loadHole(false);
        syncHud();
      }, 1500);
    } else {
      const ev = rl.r.events;
      if (rl.r.result !== "water" && performance.now() - gg.quipAt > 2500) {
        const d = Math.hypot(after.card.x - h.cup.x, after.card.y - h.cup.y);
        if (ev.some((e) => e.e === "lip")) say("idle", t.hop.lip);
        else if (ev.some((e) => e.e === "sand") && rl.r.x === after.card.x)
          say("idle", t.hop.sand);
        else if (d < 1.2) say("happy", pick(t.hop.close));
        else if (d < 3) say("happy", pick(t.hop.good));
      }
      save();
      followCam();
    }
    scn.current?.setBoxes(
      after.card.holes[Math.min(after.card.i, after.card.holes.length - 1)],
      after.card.took,
    );
    syncHud();
  }, [finishRound, followCam, giveBox, loadHole, save, say, showBanner, syncHud, t, lt]);

  /* ---------------- Teach me ---------------- */
  const lessonText = useCallback(
    (cnd: Candidate, h: Hole, x: number, y: number): string => {
      const pw =
        cnd.p < POW * 0.3
          ? "soft"
          : cnd.p < POW * 0.55
            ? "medium"
            : cnd.p < POW * 0.8
              ? "firm"
              : "full";
      const pwT = t.teach.power[pw];
      const ev = cnd.roll.events;
      const parts: string[] = [];
      if (ev.some((e) => e.e === "jump")) parts.push(lt.teach.jump);
      else if (ev.some((e) => e.e === "tube")) parts.push(lt.teach.tube);
      else if (ev.some((e) => e.e === "pad")) parts.push(lt.teach.pad);
      const firstRail = ev.find((e) => e.e === "rail");
      const firstPost = ev.find((e) => e.e === "post");
      if (cnd.roll.result !== "cup" && cnd.cupRate === 0 && !parts.length)
        parts.unshift(t.teach.layup(pwT));
      else if (firstPost && (!firstRail || firstPost.k < firstRail.k))
        parts.unshift(t.teach.post(pwT));
      else if (firstRail) {
        const a = (cnd.a / ANG) * Math.PI * 2;
        const cross =
          Math.cos(a) * (firstRail.y - y) - Math.sin(a) * (firstRail.x - x);
        parts.unshift(
          t.teach.bank(cross > 0 ? t.teach.side.left : t.teach.side.right, pwT),
        );
      } else parts.unshift(t.teach.direct(pwT));
      if (h.millsC.length) parts.push(lt.teach.mill);
      else if (h.movers?.length) parts.push(h.movers.some((m) => m.skin) ? lt.teach.moving : lt.teach.log);
      else if (h.chasms?.length && !ev.some((e) => e.e === "jump")) parts.push(lt.teach.bridge);
      else if (h.segs.some((sg) => sg.kind === "ice")) parts.push(lt.teach.ice);
      else if (
        h.segs.some((sg) => sg.ha !== sg.hb) &&
        !ev.some((e) => e.e === "pad")
      )
        parts.push(lt.teach.hill);
      return parts.join(" ");
    },
    [t, lt],
  );

  const plan = useCallback(() => {
    const gg = g.current;
    const cd = gg.card;
    const h = gg.hole;
    if (
      !gg.teach ||
      !cd ||
      !h ||
      !gg.field ||
      gg.rolling ||
      gg.busy ||
      gg.finished
    )
      return;
    const key = `${cd.i}:${cd.x.toFixed(3)}:${cd.y.toFixed(3)}`;
    if (gg.lessonFor === key) return;
    gg.lessonFor = key;
    setThinking(true);
    window.setTimeout(() => {
      const g2 = g.current;
      if (
        !g2.teach ||
        g2.lessonFor !== key ||
        !g2.hole ||
        !g2.field ||
        !g2.card
      ) {
        setThinking(false);
        return;
      }
      const moving = !!(h.millsC.length || h.movers?.length);
      const at = Math.floor(g2.tick) + (moving ? TEACH_AHEAD : 0);
      const cnd = bestShot(h, g2.field, cd.x, cd.y, at, {
        angles: 96,
        powers: 12,
        jitter: 7,
        tries: 3,
      });
      const ls = { c: cnd, text: lessonText(cnd, h, cd.x, cd.y) };
      g2.lesson = ls;
      g2.coached = true;
      setLesson(ls);
      setThinking(false);
      scn.current?.setLesson(h, cnd.roll.path);
      g2.aim = { a: cnd.a, p: cnd.p / POW };
      g2.guideKey = "";
      say("happy", ls.text);
    }, 40);
  }, [lessonText, say]);
  const toggleTeach = useCallback(() => {
    const gg = g.current;
    gg.teach = !gg.teach;
    setTeachOn(gg.teach);
    if (gg.teach) plan();
    else {
      gg.lesson = null;
      gg.lessonFor = "";
      setLesson(null);
      if (gg.hole) scn.current?.setLesson(gg.hole, null);
    }
  }, [plan]);
  const takeLesson = useCallback(() => {
    const gg = g.current;
    const ls = gg.lesson;
    if (!ls) return;
    const moving = !!(gg.hole?.millsC.length || gg.hole?.movers?.length);
    if (moving && gg.tick > ls.c.t) {
      // missed the moment: plan again
      gg.lessonFor = "";
      plan();
      return;
    }
    if (moving) gg.pending = { a: ls.c.a, p: ls.c.p, t: ls.c.t };
    else shoot(ls.c.a, ls.c.p);
  }, [plan, shoot]);

  /* ---------------- items ---------------- */
  const applyItem = useCallback(
    (it: Item) => {
      const gg = g.current;
      const cd = gg.card;
      if (!cd || gg.rolling || gg.busy) return;
      if (it === "mulligan") {
        const back = mulligan(cd);
        if (!back) return;
        gg.card = back;
        golfSfx.mulligan();
        showBanner(`${ITEM_ICON.mulligan} ${lt.items.mulligan.name}`, lt.undo);
        gg.lessonFor = "";
        followCam();
        save();
        syncHud();
        return;
      }
      gg.armed = gg.armed === it ? null : it;
      gg.guideKey = "";
      if (gg.armed)
        showBanner(
          `${ITEM_ICON[it]} ${lt.armed(lt.items[it].name)}`,
          lt.items[it].info,
        );
      golfSfx.arm();
      syncHud();
    },
    [followCam, save, showBanner, syncHud, lt],
  );

  /* ---------------- the frame loop ---------------- */
  useEffect(() => {
    if (!ready) return;
    let raf = 0;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const gg = g.current;
      const sc = scn.current;
      if (!sc || !gg.card || !gg.hole) return;
      const dt = Math.min(50, gg.last ? now - gg.last : 16);
      gg.last = now;
      const h = gg.hole;
      const rl = gg.rolling;
      let bx = gg.card.x,
        by = gg.card.y;
      if (rl) {
        rl.k += (dt / 1000) * HZ;
        const k = Math.min(rl.k, rl.r.ticks);
        const kk = Math.floor(k);
        const path = rl.r.path!;
        // the path's point k is where the ball is after the tick shot.t + k - 1 (the things it met were where they
        // were then): draw the ball between points and the course one tick behind, so nothing seems to pass through it
        const fr = kk < rl.r.ticks ? k - kk : 0;
        const k2 = Math.min(kk + 1, rl.r.ticks);
        bx = path[kk * 2] + (path[k2 * 2] - path[kk * 2]) * fr;
        by = path[kk * 2 + 1] + (path[k2 * 2 + 1] - path[kk * 2 + 1]) * fr;
        gg.tick = rl.shot.t + Math.max(0, k - 1);
        while (rl.ev < rl.r.events.length && rl.r.events[rl.ev].k <= k) {
          const e = rl.r.events[rl.ev++];
          if (e.e === "rail") golfSfx.rail(e.s);
          else if (e.e === "block") golfSfx.block();
          else if (e.e === "post") {
            golfSfx.post();
            haptic(6);
          } else if (e.e === "tube") golfSfx.tube();
          else if (e.e === "pad") golfSfx.pad();
          else if (e.e === "sand") {
            golfSfx.sand();
            // a spray of sand (snow on Frost Peak) as the ball ploughs in
            const frosty = COURSES[CID].theme === "frost";
            sc.burst(e.x, e.y, heightAt(h, e.x, e.y) + 0.05, frosty ? ["#ffffff", "#dbeefb"] : ["#f3d899", "#e2bd7a", "#fff1d0"], 14, Math.min(2.6, 0.8 + e.s * 0.4));
          } else if (e.e === "drop") golfSfx.jump();
          else if (e.e === "bounce") golfSfx.land(e.s * 0.6);
          else if (e.e === "lip") golfSfx.lip();
          else if (e.e === "jump") {
            golfSfx.jump();
            sc.burst(e.x, e.y, heightAt(h, e.x, e.y) + 0.3, ["#c8f53b", "#ffffff"], 10, 1.6);
          } else if (e.e === "land") {
            golfSfx.land(e.s);
            sc.burst(e.x, e.y, heightAt(h, e.x, e.y), ["#e8c39e", "#f6e2c0"], 14, 2);
            sc.ringAt(e.x, e.y, heightAt(h, e.x, e.y), "#f6e2c0", 0.2, 1.4, 0.4);
          }
          else if (e.e === "box") giveBox(rl);
        }
        sc.trailTo(h, bx, by);
        sc.cam.tx += (bx - sc.cam.tx) * 0.08;
        sc.cam.ty += (by - sc.cam.ty) * 0.08;
        sc.cam.th = heightAt(h, bx, by);
        if (rl.k >= rl.r.ticks + 6) settle();
      } else {
        if (!document.hidden) gg.tick += (dt / 1000) * HZ;
        // a planned Teach me putt waiting for its moment
        if (gg.pending && gg.tick >= gg.pending.t) {
          const pd = gg.pending;
          gg.pending = null;
          shoot(pd.a, pd.p, pd.t);
        }
      }
      if (gg.intro && now > gg.intro) {
        gg.intro = 0;
        gg.glide = now + 1500;
        followCam();
      }
      if (gg.ahead && !gg.viewing && gg.card.i + 1 < gg.card.holes.length) {
        const nx = COURSE[gg.card.holes[gg.card.i + 1]];
        sc.cam.tx = (nx.minX + nx.maxX) / 2;
        sc.cam.ty = nx.minY + 6;
        sc.cam.th = 0;
      }
      // the guide for the current aim
      const aim = gg.aim;
      if (aim && !rl && !gg.busy) {
        const a = Math.round(aim.a) % ANG;
        const r = (a / ANG) * Math.PI * 2;
        // Easy: the first stretch of the real roll as dots (redone when the aim, power or obstacles move)
        let guide: Float32Array | null = null;
        if (gg.mode === "easy") {
          const p = Math.max(1, Math.round(aim.p * POW));
          const key = `${a}:${p}:${gg.armed}:${Math.floor(gg.tick / 6)}`;
          if (key !== gg.guideKey) {
            gg.guideKey = key;
            gg.guide = roll(h, gg.card.x, gg.card.y, { a, p, t: Math.floor(gg.tick), item: gg.armed }, true, gg.card.took).path;
          }
          guide = gg.guide;
        }
        sc.setAim(h, { x: gg.card.x, y: gg.card.y, a: r, p: aim.p, guide, guideLen: PREVIEW, plain: gg.mode === "hard" });
      } else sc.setAim(h, null);
      setMusicIntensity(rl ? 0.6 : gg.busy ? 0.8 : 0.15);
      gg.sunk = gg.sunk > 0 ? Math.min(1, gg.sunk + dt / 420) : 0;
      sc.setBalls(h, [
        {
          x: bx,
          y: by,
          h: heightAt(h, bx, by) + (rl ? rollLift(h, rl.r, Math.min(rl.k, rl.r.ticks)) : rampLift(h, bx, by)),
          color: "#ff4f7b",
          visible: !(gg.busy && gg.sunk >= 1 && !rl),
          ring: true,
          sunk: gg.sunk,
          ghost: !!rl && rl.shot.item === "ghost",
          aura: ITEM_AURA[(rl ? rl.shot.item : gg.armed) ?? ""] ?? null,
        },
      ]);
      sc.render(gg.tick, now, now < gg.glide ? dt * 0.3 : dt);
      if (gg.teach && !rl && !gg.busy && !gg.lessonFor) plan();
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [ready, settle, shoot, plan, followCam, giveBox]);

  /* ---------------- size ---------------- */
  // the course fills the frame's body under the bar, edge to edge (no box of its own)
  const fieldW = Math.max(200, size.w);
  const fieldH = Math.max(200, size.h);
  useEffect(() => {
    const sc = scn.current;
    if (!sc || !ready) return;
    g.current.w = fieldW;
    g.current.h = fieldH;
    sc.setSize(fieldW, fieldH, window.devicePixelRatio || 1);
  }, [fieldW, fieldH, ready]);

  /* ---------------- input ---------------- */
  const local = (e: { clientX: number; clientY: number }) => {
    const r = canvas.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  const ballScreen = () => {
    const gg = g.current;
    const sc = scn.current;
    if (!sc || !gg.card || !gg.hole) return null;
    return sc.project(
      gg.card.x,
      gg.card.y,
      heightAt(gg.hole, gg.card.x, gg.card.y) + 0.17,
      gg.w,
      gg.h,
    );
  };
  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    if (!scn.current || end) return;
    const p = local(e);
    // a new first finger starts a new gesture: forget any pointer the browser never told us was lifted
    // (otherwise every later touch counts as a second finger and pinches instead of aiming)
    if (e.isPrimary) {
      ptrs.current.clear();
      pinch.current = null;
      drag.current = null;
    }
    ptrs.current.set(e.pointerId, p);
    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {
      /* not every pointer can be captured */
    }
    if (ptrs.current.size === 2) {
      const [a, b] = [...ptrs.current.values()];
      pinch.current = {
        d: Math.hypot(a.x - b.x, a.y - b.y),
        dist: scn.current.cam.dist,
        mx: (a.x + b.x) / 2,
        my: (a.y + b.y) / 2,
      };
      if (drag.current?.kind === "aim") g.current.aim = null;
      drag.current = null;
      return;
    }
    const gg = g.current;
    if (hint) {
      setHint(false);
      store("gl-golf-lake-turned", 1);
    }
    // a touch during the hole's opening view: go straight to the ball, so the touch is tested where the ball is
    if (gg.intro) {
      gg.intro = 0;
      followCam(true);
    }
    const bs = ballScreen();
    const near = e.pointerType === "mouse" ? 50 : 90;
    const canAim = !gg.rolling && !gg.busy && !gg.finished && !gg.ahead;
    if (bs && canAim && Math.hypot(p.x - bs.x, p.y - bs.y) < near) {
      drag.current = {
        kind: "aim",
        id: e.pointerId,
        x: p.x,
        y: p.y,
        moved: 0,
        bx: bs.x,
        by: bs.y,
      };
      unlock();
    } else
      drag.current = {
        kind: e.pointerType === "mouse" && (e.button === 2 || e.shiftKey) ? "pan" : "cam",
        id: e.pointerId,
        x: p.x,
        y: p.y,
        moved: 0,
        bx: 0,
        by: 0,
      };
  };
  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    const sc = scn.current;
    if (!sc || !ptrs.current.has(e.pointerId)) return;
    const p = local(e);
    ptrs.current.set(e.pointerId, p);
    const gg = g.current;
    if (pinch.current && ptrs.current.size >= 2) {
      const [a, b] = [...ptrs.current.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      sc.turn(0, 0, (pinch.current.dist * pinch.current.d) / Math.max(20, d));
      // two fingers moving together slide the view round the course
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2;
      sc.pan(mx - pinch.current.mx, my - pinch.current.my, gg.h);
      pinch.current.mx = mx;
      pinch.current.my = my;
      gg.manual = true;
      return;
    }
    const dr = drag.current;
    if (!dr || dr.id !== e.pointerId) return;
    const dx = p.x - dr.x;
    const dy = p.y - dr.y;
    dr.moved += Math.abs(dx) + Math.abs(dy);
    if (dr.kind === "pan") {
      sc.pan(dx, dy, gg.h);
      gg.manual = true;
      dr.x = p.x;
      dr.y = p.y;
      return;
    }
    if (dr.kind === "cam") {
      sc.turn(-dx * 0.008, dy * 0.005);
      gg.manual = true;
      if (hint) {
        setHint(false);
        store("gl-golf-lake-turned", 1);
      }
      dr.x = p.x;
      dr.y = p.y;
      return;
    }
    // aiming: the shot goes away from the finger, power from how far it's pulled
    const h = gg.hole;
    const cd = gg.card;
    if (!h || !cd) return;
    const bh = heightAt(h, cd.x, cd.y);
    const fp = sc.pick(p.x, p.y, gg.w, gg.h, bh);
    const pull = Math.hypot(p.x - dr.bx, p.y - dr.by);
    if (!fp || pull < 10) {
      gg.aim = null;
      return;
    }
    const pw = Math.min(1, pull / (0.3 * Math.min(gg.w, gg.h) + 40));
    gg.aim = { a: angOf(cd.x - fp.x, cd.y - fp.y), p: pw };
  };
  const onUp = (e: RPointerEvent<HTMLDivElement>) => {
    ptrs.current.delete(e.pointerId);
    if (ptrs.current.size < 2) pinch.current = null;
    const dr = drag.current;
    if (!dr || dr.id !== e.pointerId) return;
    drag.current = null;
    const gg = g.current;
    if (dr.kind === "aim") {
      const aim = gg.aim;
      // a putt needs a real pull back (a tap or a wobble on the ball is not a stroke)
      if (aim && dr.moved > 24 && aim.p >= 0.06) shoot(aim.a, aim.p * POW);
      else if (!gg.lesson) gg.aim = null;
    }
  };
  /** The browser took the touch away (a system gesture, a menu): forget it, never putt. */
  const onCancel = (e: RPointerEvent<HTMLDivElement>) => {
    ptrs.current.delete(e.pointerId);
    if (ptrs.current.size < 2) pinch.current = null;
    if (drag.current?.id === e.pointerId) {
      if (drag.current.kind === "aim" && !g.current.lesson)
        g.current.aim = null;
      drag.current = null;
    }
  };
  const onWheel = (e: React.WheelEvent) => {
    const sc = scn.current;
    if (!sc) return;
    sc.turn(0, 0, sc.cam.dist * Math.exp(e.deltaY * 0.001));
    g.current.manual = true;
  };
  // keyboard: arrows aim, up/down power, space putts
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      const tg = e.target as HTMLElement | null;
      if (
        tg &&
        (tg.tagName === "INPUT" ||
          tg.tagName === "TEXTAREA" ||
          tg.isContentEditable)
      )
        return;
      const gg = g.current;
      if (!gg.card || !gg.hole || gg.rolling || gg.busy || gg.finished) return;
      const k = e.key;
      if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", " "].includes(k))
        return;
      e.preventDefault();
      if (!gg.aim) {
        const look = gg.field
          ? lookPoint(gg.hole, gg.field, gg.card.x, gg.card.y)
          : gg.hole.cup;
        gg.aim = { a: angOf(look.x - gg.card.x, look.y - gg.card.y), p: 0.45 };
      }
      const step = e.shiftKey ? 2 : 8;
      if (k === "ArrowLeft") gg.aim.a = (gg.aim.a + step) % ANG;
      else if (k === "ArrowRight") gg.aim.a = (gg.aim.a - step + ANG) % ANG;
      else if (k === "ArrowUp") gg.aim.p = Math.min(1, gg.aim.p + 0.03);
      else if (k === "ArrowDown") gg.aim.p = Math.max(0.05, gg.aim.p - 0.03);
      else if (k === " ") shoot(gg.aim.a, gg.aim.p * POW);
    };
    window.addEventListener("keydown", down);
    return () => window.removeEventListener("keydown", down);
  }, [shoot]);
  // the course itself takes every touch (no long-press menu, no page scroll); its buttons still click
  useEffect(() => {
    const el = field.current;
    if (!el) return;
    const t0 = (e: TouchEvent) => {
      if (!(e.target instanceof HTMLElement && e.target.closest("button")))
        e.preventDefault();
    };
    el.addEventListener("touchstart", t0, { passive: false });
    return () => el.removeEventListener("touchstart", t0);
  }, []);
  // a hidden tab doesn't move the mills on
  useEffect(() => {
    const onVis = () => {
      g.current.last = 0;
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const lookAhead = () => {
    const gg = g.current;
    gg.ahead = !gg.ahead;
    setAhead(gg.ahead);
    if (!gg.ahead) {
      gg.manual = false;
      followCam();
    } else if (scn.current) {
      scn.current.cam.pitch = 0.85;
      scn.current.cam.dist = 22;
      scn.current.cam.yaw = Math.PI / 2;
    }
  };
  const backToBall = () => {
    const gg = g.current;
    gg.ahead = false;
    gg.manual = false;
    setAhead(false);
    followCam();
  };

  // test hook
  useEffect(() => {
    const w = window as unknown as { __GL_TEST__?: boolean; __lake?: unknown };
    if (!w.__GL_TEST__) return;
    w.__lake = {
      state: () => {
        const gg = g.current;
        return {
          mode: gg.mode,
          card: gg.card,
          rolling: !!gg.rolling,
          busy: gg.busy,
          finished: gg.finished,
          tick: gg.tick,
          hole: gg.hole?.id,
        };
      },
      shoot: (a: number, p: number) => shoot(a, p),
      best: () => {
        const gg = g.current;
        if (!gg.hole || !gg.field || !gg.card) return null;
        const cnd = bestShot(
          gg.hole,
          gg.field,
          gg.card.x,
          gg.card.y,
          Math.floor(gg.tick) + 30,
          { angles: 72, powers: 10, jitter: 7, tries: 1 },
        );
        return { a: cnd.a, p: cnd.p, t: cnd.t };
      },
      view: (i: number) => {
        const sc = scn.current;
        const h = COURSE[i];
        if (!sc) return;
        g.current.intro = 0;
        g.current.viewing = true;
        sc.cam.tx = (h.minX + h.maxX) / 2;
        sc.cam.ty = (h.minY + h.maxY) / 2;
        sc.cam.th = 0;
        sc.cam.yaw = Math.PI / 2 - 0.5;
        sc.cam.pitch = 0.8;
        sc.cam.dist = 17;
        sc.snap();
      },
      at: (x: number, y: number, z: number) => {
        const sc = scn.current;
        if (!sc) return;
        sc.cam.tx = x;
        sc.cam.ty = y;
        sc.cam.th = z;
        sc.snap();
      },
      ball: () => ballScreen(),
      info: () => ({
        build: (window as unknown as { __lakeBuildMs?: number }).__lakeBuildMs,
        render: scn.current?.renderer.info.render,
        mem: scn.current?.renderer.info.memory,
      }),
      cam: (yaw: number, pitch: number, dist: number, dy: number) => {
        const sc = scn.current;
        if (!sc) return;
        sc.cam.yaw = yaw;
        sc.cam.pitch = pitch;
        sc.cam.dist = dist;
        sc.cam.ty += dy;
        sc.snap();
      },
      shootAt: (a: number, p: number, t: number) => {
        g.current.pending = { a, p, t };
      },
      // ends the round as if every hole was played (birdie, par, bogey in turn): for the end card's tests
      finish: () => {
        const cd = g.current.card;
        if (!cd) return;
        cd.strokes = cd.holes.map((h, k) => Math.max(1, COURSE[h].par + ((k % 3) - 1)));
        cd.i = cd.holes.length;
        finishRound();
      },
    };
  }, [shoot, finishRound]);

  /* ---------------- render ---------------- */
  const cd = hud.card;
  const holeIdx = cd && cd.i < cd.holes.length ? cd.holes[cd.i] : null;
  const par = holeIdx !== null ? COURSE[holeIdx].par : 0;
  const parDone = cd ? parOfHoles(cd.holes.slice(0, cd.strokes.length)) : 0;
  const done = cd ? total(cd.strokes) : 0;
  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "daily", label: c.daily, daily: true, done: dailyDone },
    { id: "hops", label: lt.party.vsHops },
    ...(embedded ? [] : [{ id: "online", label: o.online }]),
  ];
  /** Switch to a mode (start card, end card): the Daily is played on Hedgerow Park, the rest on the course picked. */
  const pickMode = (m: string) => {
    onClub?.(false);
    // a different course rebuilds the page
    if ((m === "easy" || m === "medium" || m === "hard" || m === "daily") && (m === "daily" ? "lily" : want) !== course) {
      onSwitch(m);
      return;
    }
    if (m === "easy" || m === "medium" || m === "hard") {
      // the same difficulty carries on with the round in progress
      if (m === mode && cd && !g.current.finished && !end) return;
      begin(m);
    } else if (m === "daily") {
      const sv = store<Save>(saveKey());
      begin("daily", sv && sv.mode === "daily" && sv.day === todayKey() ? sv : undefined);
    } else onSwitch(m);
  };
  const openMap = () => {
    setEnd(null);
    onClub?.(true);
  };
  const atStart = club && !!onCourse && !!onClub;
  // the map opened from Menu over a round in progress: a ✕ (and Escape) back to it (Shoaib, 22 Nov 2026)
  const inRound = !!cd && !g.current.finished && !end && fromMenu;
  const modeName = mode === "daily" ? c.daily : c[mode];
  const courseName = courseNames(lt0, mode === "daily" ? "lily" : course).course;
  const sub = atStart ? lt.club.head : `${courseName} · ${modeName}`;
  const tees: { k: TeeKind; t: string }[] = cd
    ? cd.holes.map((h, i) =>
        i < cd.strokes.length
          ? { k: kindOf(cd.strokes[i], COURSE[h].par), t: String(cd.strokes[i]) }
          : i === cd.i
            ? { k: "now", t: String(i + 1) }
            : { k: "todo", t: String(i + 1) },
      )
    : [];
  const onIcon = (d: string) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
  const endSkin = golfEnd(locale, {
    kicker: `${t.card} · ${courseName}`,
    card: lastCard.current ?? undefined,
    onMap: onCourse && onClub ? openMap : undefined,
  });

  return (
    <GameShell
      locale={locale}
      scene="minigolf"
      modes={modes}
      mode={mode}
      onMode={pickMode}
      hideModes
      stats={null}
      edge
      noCoach
      noAudio
      hopInside
      look={golfLook}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={end}
      endSkin={endSkin}
      help={desk ? `${lt.helpDesk} ${lt.panDesk}` : `${lt.help} ${lt.pan}`}
      lesson={teachOn ? (lesson?.text ?? null) : null}
      teach={{ onClick: toggleTeach, on: teachOn, disabled: !ready || !!end || atStart }}
    >
      <div {...ctl.rootProps} className={golfRoot}>
        <GolfBar
          locale={locale}
          title="MINI GOLF"
          sub={sub}
          onMenu={
            onClub && !atStart
              ? () => {
                  setFromMenu(true);
                  onClub(true);
                }
              : undefined
          }
          track={courseName}
          full={full}
          onFull={ctl.toggleFull}
        />
        <div ref={body} className={gs.body}>
          <div
            ref={field}
            className={s.field}
            style={{ height: fieldH }}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onCancel}
            onLostPointerCapture={onCancel}
            onWheel={onWheel}
            onContextMenu={(e) => e.preventDefault()}
          >
            <canvas
              ref={canvas}
              className={s.canvas}
              style={{ width: fieldW, height: fieldH }}
              role="img"
              aria-label={holeIdx !== null ? `${lt.course}: ${t.hole} ${holeIdx + 1}, ${lt.holes[holeIdx]}, ${t.par} ${par}` : lt.course}
            />
            {!ready && !no3d && !atStart && <div className={s.loading}>{lt.loading}</div>}
            {no3d && (
              <div className={s.loading}>
                <p>{lt.no3d}</p>
              </div>
            )}
            {ready && holeIdx !== null && !atStart && (
              <>
                <HoleSign n={cd ? cd.i + 1 : 1} label={t.hole} line={fieldW >= 560 ? `${lt.holes[holeIdx]} · ${t.par} ${par}` : `${t.par} ${par}`} />
                <ScoreTicket
                  a={{ label: t.strokes, value: cd?.cur ?? 0 }}
                  b={{ label: t.total, value: cd?.strokes.length ? vsParText(t, done - parDone) : "–", hot: done > 0 && done < parDone }}
                />
                {tees.length > 1 && <Tees tees={tees} label={`${t.card}: ${t.hole} ${(cd?.i ?? 0) + 1}/${tees.length}`} />}
              </>
            )}
            {ready && !atStart && (
              <div className={s.camBtns} onPointerDown={(e) => e.stopPropagation()}>
                <button type="button" className={`${s.camBtn} ${ahead ? s.on : ""}`} onClick={lookAhead} aria-label={lt.lookAhead} title={lt.lookAhead} aria-pressed={ahead}>
                  {onIcon("M11 5a6 6 0 1 0 0 12a6 6 0 1 0 0-12M20 20l-4.5-4.5")}
                </button>
                <button type="button" className={s.camBtn} onClick={backToBall} aria-label={lt.back} title={lt.back}>
                  {onIcon("M4 12a8 8 0 1 0 3-6.3M4 4v5h5")}
                </button>
              </div>
            )}
            {ready && cd && !atStart && (
              <div className={s.items} onPointerDown={(e) => e.stopPropagation()}>
                {/* one slot per kind of item, with a count when there's more than one; empty slots show the room left */}
                {[...new Set(cd.items)].map((it) => {
                  const n = cd.items.filter((x) => x === it).length;
                  return (
                    <button
                      key={it}
                      type="button"
                      className={`${s.slot} ${hud.armed === it ? s.armed : ""}`}
                      onClick={() => applyItem(it)}
                      disabled={hud.rolling || (it === "mulligan" && !cd.prev)}
                      aria-label={`${lt.items[it].name}${n > 1 ? ` ×${n}` : ""}: ${lt.items[it].info}`}
                      title={`${lt.items[it].name}: ${lt.items[it].info}`}
                    >
                      {ITEM_ICON[it]}
                      {n > 1 && <span className={s.count}>×{n}</span>}
                    </button>
                  );
                })}
                {Array.from({ length: Math.max(0, 3 - cd.items.length) }, (_, i) => (
                  <span key={`e${i}`} className={`${s.slot} ${s.empty}`} aria-hidden="true" />
                ))}
              </div>
            )}
            {teachOn && lesson && !hud.rolling && !atStart && (
              <button type="button" className={s.take} onPointerDown={(e) => e.stopPropagation()} onClick={takeLesson}>
                {t.teach.take}
              </button>
            )}
            {thinking && <div className={s.thinking}>…</div>}
            {hint && ready && !hud.rolling && !atStart && <div className={s.hint}>{lt.turnHint}</div>}
            {banner && (
              <div key={banner.key} className={s.banner} aria-live="polite">
                <b>{banner.big}</b>
                {banner.small && <small>{banner.small}</small>}
              </div>
            )}
          </div>
          {atStart && onCourse && (
            <GolfStart
              key={want}
              locale={locale}
              course={want}
              diff={mode === "daily" ? "easy" : mode}
              onCourse={(cid) => onCourse(cid, inRound)}
              onClose={inRound ? () => onClub?.(false) : undefined}
              onPick={(m: StartPick) => pickMode(m)}
              dailyDone={dailyDone}
              online={!embedded}
              best={courseBest(want)}
              stars={(id) => {
                const b = courseBest(id);
                const hs = COURSES[id].holes;
                return b === null ? 0 : starsFor(b, hs.reduce((a, h) => a + h.par, 0), hs.length);
              }}
            />
          )}
        </div>
      </div>
      <Particles ref={particles} />
    </GameShell>
  );
}
