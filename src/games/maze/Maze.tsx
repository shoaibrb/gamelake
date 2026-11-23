"use client";

/**
 * Maze (미로찾기, "Lantern Garden" from Shoaib's approved Korean set-2 mockup, 21 Nov 2026): carry the lantern from the stone
 * lantern in the top-left corner to the moon gate in the bottom-right one. Drag along the paths (the lantern follows the
 * corridor under your finger, never through a hedge) or use the arrow keys (it glides to the next turning). Fireflies in
 * dead ends are optional stars. Easy / Normal / Hard (Hard is dark: only the lantern's circle is lit), a Daily maze (the
 * same for everyone, one try) and an online Challenge (the same maze, first out wins). Own frame (Cozy kit).
 */

import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { dailyNumber, hashSeed, todayKey } from "../minesweeper/engine";
import { GameShell, type EndCard } from "../shared/GameShell";
import { CozyBar, CozyStart, CozyStat, cozyEnd, cz, COZY, Icon, ICONS, useBoxSize, useCozy, useMenuPeek, CozyPeek, type PeekProps } from "../shared/cozy/Cozy";
import { peekPlayLink } from "../shared/playLink";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { takeDailyLink } from "../shared/dailies";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay, RaceCountdown, RaceStrip, useRaceClock, useOnlineClose } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { SHARED_SIZE, SIZES, degree, letterOf, makeMaze, pointsOf, route, starsOf, step, wayFrom, type Maze as MazeT, type Size } from "./engine";
import { cellAt, layout, paintFrame, paintStatic, screenDir, type Layout } from "./draw";
import { mazeStrings } from "./strings";
import s from "./maze.module.css";

type Mode = Size | "daily" | "race";
type RacePub = { seed: number };
const PICK = "gl-maze-pick";
/** Cells a second the lantern moves at (it hurries when far behind the steps already taken). */
const SPEED = 13;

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
const sizeOf = (m: Mode): Size => (m === "daily" || m === "race" ? SHARED_SIZE : m);
const bestKey = (m: Mode) => `gl-maze-best-${m === "daily" ? `daily-${todayKey()}` : m}`;
const dailyKey = () => `gl-maze-daily-${todayKey()}`;
const clockOf = (secs: number) => `${Math.floor(secs / 60)}:${String(Math.floor(secs % 60)).padStart(2, "0")}`;

/** A small maze for the start card: the way out lit halfway. */
const HERO = makeMaze(31, "easy", { cols: 9, rows: 5, flies: 1 });
function Hero() {
  const c = 12;
  const wall = c * 0.34;
  const way = [0, ...wayFrom(HERO, 0, 99)];
  const pts = way.slice(0, Math.ceil(way.length * 0.55)).map((i) => `${(i % HERO.cols) * c + c / 2},${Math.floor(i / HERO.cols) * c + c / 2}`);
  return (
    <svg className={s.hero} viewBox={`${-wall} ${-wall} ${HERO.cols * c + wall * 2} ${HERO.rows * c + wall * 2}`} aria-hidden="true">
      <rect x={-wall} y={-wall} width={HERO.cols * c + wall * 2} height={HERO.rows * c + wall * 2} rx={4} fill="#1f4a32" />
      <g fill="#d9c9a3">
        {HERO.open.map((o, i) => {
          const x = (i % HERO.cols) * c;
          const y = Math.floor(i / HERO.cols) * c;
          return (
            <g key={i}>
              <rect x={x + wall / 2} y={y + wall / 2} width={c - wall} height={c - wall} />
              {o & 2 ? <rect x={x + c - wall / 2 - 0.3} y={y + wall / 2} width={wall + 0.6} height={c - wall} /> : null}
              {o & 4 ? <rect x={x + wall / 2} y={y + c - wall / 2 - 0.3} width={c - wall} height={wall + 0.6} /> : null}
            </g>
          );
        })}
      </g>
      <polyline points={pts.join(" ")} fill="none" stroke="#ffd36b" strokeWidth={c * 0.34} strokeLinecap="round" strokeLinejoin="round" opacity={0.75} />
      <polyline points={pts.join(" ")} fill="none" stroke="#fff3c4" strokeWidth={c * 0.1} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={(HERO.cols - 0.5) * c} cy={(HERO.rows - 0.5) * c} r={c * 0.36} fill="none" stroke="#ffe3a1" strokeWidth={1.4} />
      <circle cx={pts.length ? Number(pts[pts.length - 1].split(",")[0]) : 6} cy={pts.length ? Number(pts[pts.length - 1].split(",")[1]) : 6} r={c * 0.28} fill="#fff7d6" stroke="#e0a93d" strokeWidth={1} />
    </svg>
  );
}

export function Maze({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const t = mazeStrings[locale];
  const o = onlineStrings[locale];
  const z = COZY[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<Mode>("medium");
  const race = mode === "race";
  const [maze, setMaze] = useState<MazeT | null>(null);
  const [phase, setPhase] = useState<"menu" | "play">("menu");
  const [pick, setPick] = useState<Size>("medium");
  const [over, setOver] = useState(false);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.start);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [raceEnd, setRaceEnd] = useState<EndCard | null>(null);
  const [dailyDone, setDailyDone] = useState(false);
  const [best, setBest] = useState(0);
  const [secs, setSecs] = useState(0);
  const [got, setGot] = useState(0);
  const [lesson, setLesson] = useState<string | null>(null);
  /** A mouse (computers) gets the keys hint; touch screens the drag hint. */
  const [fine, setFine] = useState(false);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const ctl = useCozy();
  const wrap = useRef<HTMLDivElement>(null);
  const size = useBoxSize(wrap, phase === "play" && !!maze);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const seedRef = useRef(0);
  /** Where the lantern is (logically), the way from the start to it, the cells it still has to walk past (drawing). */
  const pos = useRef(0);
  const trail = useRef<number[]>([0]);
  const walkQ = useRef<number[]>([]);
  const vis = useRef({ x: 0, y: 0 });
  const flies = useRef<number[]>([]);
  const hint = useRef<{ cells: number[]; at: number }>({ cells: [], at: 0 });
  const startAt = useRef(0);
  const doneAt = useRef(0);
  const recorded = useRef(false);
  const taught = useRef(false);
  const said = useRef({ dead: 0, near: false });
  const L = useRef<Layout | null>(null);
  const base = useRef<HTMLCanvasElement | null>(null);
  const drag = useRef<number | null>(null);
  const raceRound = useRef(0);
  const sentTrail = useRef("");
  const dark = SIZES[sizeOf(mode)].dark;

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  const reset = (m: MazeT) => {
    setMaze(m);
    pos.current = 0;
    trail.current = [0];
    walkQ.current = [];
    vis.current = { x: 0, y: 0 };
    flies.current = [...m.flies];
    hint.current = { cells: [], at: 0 };
    startAt.current = 0;
    doneAt.current = 0;
    taught.current = false;
    said.current = { dead: 0, near: false };
    sentTrail.current = "";
    base.current = null;
    setGot(0);
    setSecs(0);
    setLesson(null);
  };

  const begin = useCallback(
    (m: Mode) => {
      setMode(m);
      setEnd(null);
      setRaceEnd(null);
      if (m === "race") {
        // a blank maze until the table hands out the seed; races are never saved here
        reset(makeMaze(1, SHARED_SIZE));
        setOver(true);
        recorded.current = true;
        raceRound.current = 0;
        say("idle", t.race.intro);
        return;
      }
      const seed = m === "daily" ? hashSeed(`maze-${todayKey()}`) : Math.floor(Math.random() * 2 ** 31);
      seedRef.current = seed;
      reset(makeMaze(seed, sizeOf(m)));
      setOver(false);
      recorded.current = false;
      setBest(store<number>(bestKey(m)) ?? 0);
      if (m === "daily") {
        // one try a day: starting it counts (like Apple Game's Daily)
        store(dailyKey(), 1);
        setDailyDone(true);
      }
      say("idle", m === "daily" ? c.dailyTitle(dailyNumber()) : SIZES[sizeOf(m)].dark ? t.hop.dark : t.hop.start);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [c, t, say],
  );
  const beginRef = useRef(begin);
  beginRef.current = begin;

  const modeLabel = mode === "daily" ? c.dailyTitle(dailyNumber()) : mode === "race" ? o.race : t[mode];
  const endSkin = useMemo(() => cozyEnd({ kicker: modeLabel }), [modeLabel]);

  const play = (m: Mode) => {
    unlock();
    setPhase("play");
    if (m === "daily" && store(dailyKey()) && !(mode === "daily" && maze && !over)) {
      begin(SHARED_SIZE);
      say("think", z.dailyDone);
      return;
    }
    if (m !== mode || !maze || over || m === "race") begin(m);
  };
  const toMenu = () => {
    if (mode === "race") table.leave();
    drag.current = null;
    setPhase("menu");
  };
  // the online card's × goes back to this game's own start card
  useOnlineClose(toMenu);


  // ---- Challenge: the same maze for both, the table walks every trail ---------------------------
  const table = useTable({
    game: "maze",
    locale,
    onNoOpponent: () => {
      beginRef.current(SHARED_SIZE);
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
    game: "maze",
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
  const raceLive = race && round.live && !counting;
  useEffect(() => {
    if (!race || !racePub || !view || view.round === raceRound.current) return;
    raceRound.current = view.round;
    const m = makeMaze(racePub.seed, SHARED_SIZE);
    reset(m);
    // back after a reload: stand where the table last saw us (the way from the start is unique)
    const at = (view.race?.mine as { at?: number } | undefined)?.at ?? 0;
    if (at > 0) {
      const way = route(m, 0, at) ?? [];
      trail.current = [0, ...way];
      pos.current = at;
      const x = at % m.cols;
      vis.current = { x, y: (at - x) / m.cols };
      sentTrail.current = trailLetters(m, trail.current);
    }
    setOver(view.status !== "playing");
    say("think", o.getReady);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, view?.round, racePub]);
  useEffect(() => {
    if (race && view?.status === "over") setOver(true);
  }, [race, view?.status]);
  useEffect(() => {
    if (race && table.phase !== "live" && raceRound.current !== 0) beginRef.current("race");
  }, [race, table.phase]);
  const wasCounting = useRef(false);
  useEffect(() => {
    if (wasCounting.current && !counting && race && view?.status === "playing") {
      say("happy", o.go);
      sfx.flag();
      startAt.current = performance.now();
    }
    wasCounting.current = counting;
  }, [counting, race, view?.status, say, o.go]);
  // the trail goes to the table at most four times a second when it changed, and again every second while the table
  // hasn't taken it (it refuses a trail faster than MAX_STEPS_PER_S allows so far: quick keys can get there first)
  const tableAt = (view?.race?.mine as { at?: number } | undefined)?.at ?? 0;
  const tableAtRef = useRef(0);
  tableAtRef.current = tableAt;
  // the table object is new on every render (the clock re-renders often), so the timer reads it through a ref
  const tableRef = useRef(table);
  tableRef.current = table;
  useEffect(() => {
    if (!raceLive || !maze) return;
    let lastSent = 0;
    const id = setInterval(() => {
      const now = trailLetters(maze, trail.current);
      const stale = tableAtRef.current !== pos.current && performance.now() - lastSent >= 1000;
      if (now === sentTrail.current && !stale) return;
      sentTrail.current = now;
      lastSent = performance.now();
      tableRef.current.send({ t: "race", d: { m: now } });
    }, 250);
    return () => clearInterval(id);
  }, [raceLive, maze]);

  useEffect(() => {
    setProfile(loadProfile());
    setFine(window.matchMedia?.("(pointer: fine)").matches ?? false);
    setDailyDone(!!store(dailyKey()));
    const saved = store<Size>(PICK);
    if (saved && saved in SIZES) setPick(saved);
    const deep = takeDailyLink();
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setPhase("play");
      begin("race");
      void table.join(code.toUpperCase());
    } else if (deep) {
      setPhase("play");
      begin(store(dailyKey()) ? SHARED_SIZE : "daily");
    } else begin(saved && saved in SIZES ? saved : "medium");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** The lantern went through the moon gate (solo): record it once and show the card. */
  const finish = useCallback(() => {
    if (!maze || recorded.current) return;
    recorded.current = true;
    setOver(true);
    const time = Math.max(1, Math.round((doneAt.current - startAt.current) / 1000));
    const caught = maze.flies.length - flies.current.length;
    const sz = sizeOf(mode);
    const p = profile ?? loadProfile();
    const r = recordGame(p, {
      won: true,
      score: pointsOf(sz, caught, time),
      difficulty: `maze-${mode === "daily" ? "daily" : sz}`,
      daily: mode === "daily" ? todayKey() : null,
      // the boards rank the fastest escape; Teach me lit the way, so that run stays off them
      ...(taught.current ? { practice: true } : { board: time }),
    });
    setProfile({ ...p });
    const prev = best;
    const isBest = !taught.current && (!prev || time < prev);
    if (isBest) {
      setBest(time);
      store(bestKey(mode), time);
    }
    const stars = starsOf(maze, caught);
    if (stars >= 2) particles.current?.fireworks();
    sfx.win();
    say(stars === 3 ? "win" : "happy", t.escaped);
    setTimeout(
      () =>
        setEnd({
          result: "won",
          title: t.escaped,
          body: t.endBody,
          stars,
          cells: [
            { label: t.time, value: clockOf(time) },
            { label: t.flies, value: `${caught}/${maze.flies.length}` },
            { label: t.best, value: clockOf(isBest ? time : prev || time) },
          ],
          xp: r?.xpGained ?? 0,
          hats: r?.newHats ?? [],
          leveled: r?.leveledUp ?? false,
          newBest: isBest && prev > 0,
          primary: { label: t.next, onClick: () => begin(mode === "daily" ? SHARED_SIZE : mode) },
        }),
      700,
    );
  }, [maze, mode, profile, best, say, t, begin]);
  const finishRef = useRef(finish);
  finishRef.current = finish;

  const playing = phase === "play" && !!maze && !over && !end && (!race || raceLive);

  /** Walk the lantern along these cells (each next to the one before): trail, fireflies, the gate. */
  const walk = useCallback(
    (cells: number[]) => {
      const m = maze;
      if (!m || !cells.length) return;
      if (!startAt.current) startAt.current = performance.now();
      for (const k of cells) {
        const tr = trail.current;
        if (tr.length >= 2 && tr[tr.length - 2] === k) tr.pop();
        else tr.push(k);
        pos.current = k;
        walkQ.current.push(k);
        const f = flies.current.indexOf(k);
        if (f >= 0) {
          flies.current.splice(f, 1);
          const caught = m.flies.length - flies.current.length;
          setGot(caught);
          sfx.pop(6);
          haptic([6, 20, 6]);
          say("happy", flies.current.length ? t.hop.fly : t.hop.allFlies);
        }
        if (k === m.exit) {
          doneAt.current = performance.now();
          if (!race) setTimeout(() => finishRef.current(), 350);
          break;
        }
      }
      const at = pos.current;
      if (at !== m.exit && at !== 0 && degree(m.open[at]) === 1 && !m.flies.includes(at) && said.current.dead < 2) {
        said.current.dead++;
        say("think", t.hop.dead);
      } else if (!said.current.near && m.dist[at] <= 4 && at !== m.exit) {
        said.current.near = true;
        say("happy", t.hop.near);
      }
      sfx.tap();
    },
    [maze, race, say, t],
  );

  /** Keys: step that way, then glide along the corridor to the next turning, dead end, firefly or the gate. */
  const glide = useCallback(
    (d: number) => {
      const m = maze;
      if (!m || !playing) return;
      let at = pos.current;
      if (!(m.open[at] & d)) {
        haptic(4);
        return;
      }
      const cells: number[] = [];
      let from = at;
      at = step(m.cols, m.rows, at, d as 1);
      cells.push(at);
      for (let n = 0; n < 400 && degree(m.open[at]) === 2 && at !== m.exit && !flies.current.includes(at); n++) {
        let next = -1;
        for (const dd of [1, 2, 4, 8] as const) {
          if (!(m.open[at] & dd)) continue;
          const k = step(m.cols, m.rows, at, dd);
          if (k !== from) next = k;
        }
        if (next < 0) break;
        from = at;
        at = next;
        cells.push(at);
      }
      walk(cells);
    },
    [maze, playing, walk],
  );

  useEffect(() => {
    if (phase !== "play") return;
    const onKey = (e: KeyboardEvent) => {
      if (!L.current || e.altKey || e.ctrlKey || e.metaKey) return;
      const k = e.code;
      const d =
        k === "ArrowUp" || k === "KeyW" ? "up" : k === "ArrowDown" || k === "KeyS" ? "down" : k === "ArrowLeft" || k === "KeyA" ? "left" : k === "ArrowRight" || k === "KeyD" ? "right" : null;
      if (!d) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) return;
      e.preventDefault();
      unlock();
      glide(screenDir(L.current, d));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, glide]);

  // ---- dragging: the lantern follows the corridor to the cell under the finger (never more than a few cells at once) ----
  const pointCell = (e: RPointerEvent) => {
    const r = canvas.current!.getBoundingClientRect();
    return L.current && maze ? cellAt(L.current, maze, e.clientX - r.left, e.clientY - r.top) : -1;
  };
  const down = (e: RPointerEvent) => {
    if (!playing) return;
    unlock();
    drag.current = e.pointerId;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    moveTo(pointCell(e));
  };
  const moveP = (e: RPointerEvent) => {
    if (drag.current !== e.pointerId) return;
    moveTo(pointCell(e));
  };
  const moveTo = (k: number) => {
    if (!maze || k < 0 || k === pos.current || !playing) return;
    const way = route(maze, pos.current, k, 5);
    if (way && way.length) walk(way);
  };
  const up = (e: RPointerEvent) => {
    if (drag.current === e.pointerId) drag.current = null;
  };

  // Teach me: Hops lights the next steps of the way out from wherever the lantern is
  const teach = () => {
    if (!maze || race || !playing) return;
    unlock();
    taught.current = true;
    hint.current = { cells: wayFrom(maze, pos.current, 10), at: performance.now() };
    setLesson(t.teach);
    say("think", t.teach);
    sfx.flag();
  };

  // the clock on the bar (the real time is taken from performance.now at the start and the gate)
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setSecs(startAt.current ? (performance.now() - startAt.current) / 1000 : 0), 250);
    return () => clearInterval(id);
  }, [playing]);

  // ---- drawing --------------------------------------------------------------------------------------
  useEffect(() => {
    const cv = canvas.current;
    if (!cv || !maze || size.w <= 0 || size.h <= 0) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const lay = layout(maze, size.w, size.h);
    L.current = lay;
    cv.width = Math.round(size.w * dpr);
    cv.height = Math.round(size.h * dpr);
    cv.style.width = `${size.w}px`;
    cv.style.height = `${size.h}px`;
    base.current = paintStatic(maze, lay, dpr, seedRef.current);
    const g = cv.getContext("2d")!;
    let raf = 0;
    let last = performance.now();
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      // the lantern walks past every queued cell in turn, faster when many are waiting
      let budget = dt * SPEED * (1 + walkQ.current.length / 6);
      while (budget > 0 && walkQ.current.length) {
        const k = walkQ.current[0];
        const tx = k % maze.cols;
        const ty = (k - tx) / maze.cols;
        const dx = tx - vis.current.x;
        const dy = ty - vis.current.y;
        const dist = Math.hypot(dx, dy);
        if (dist <= budget) {
          vis.current = { x: tx, y: ty };
          walkQ.current.shift();
          budget -= dist;
        } else {
          vis.current = { x: vis.current.x + (dx / dist) * budget, y: vis.current.y + (dy / dist) * budget };
          budget = 0;
        }
      }
      // the trail is drawn up to the cell the lantern last passed
      const tr = trail.current;
      const drawn = walkQ.current.length ? tr.slice(0, Math.max(1, tr.length - walkQ.current.length)) : tr;
      if (base.current)
        paintFrame(g, base.current, maze, lay, dpr, {
          trail: drawn,
          lx: vis.current.x,
          ly: vis.current.y,
          flies: flies.current,
          hint: hint.current.cells,
          hintAt: hint.current.at,
          dark,
          t: now,
        });
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [maze, size.w, size.h, dark]);

  // a link from Together (`?play=…`) skips the start card and opens the Challenge step
  useEffect(() => {
    if (phase !== "menu" || !table.available || embedded) return;
    if (peekPlayLink()) play("race");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table.available]);

  // Menu lays the start card over the game; ✕ / Escape go back to it (Shoaib, 22 Nov 2026)
  const peek = useMenuPeek(phase === "play", toMenu);

  if (!maze) return <div data-gl-wait="" style={{ minHeight: 520 }} />;

  const raceOk = onlineMode(table, embedded, "race", o.race).length > 0;
  const hideBoard = race && (counting || table.phase !== "live");
  const choose = (id: Size) => {
    setPick(id);
    store(PICK, id);
    sfx.tap();
  };
  const bestShown = Math.max(0, store<number>(bestKey(pick)) ?? 0);

  const startCard = (pk: PeekProps = {}) => (
    <CozyStart
      {...pk}
      locale={locale}
      kicker={bestShown ? `${t.best} ${clockOf(bestShown)}` : t[pick]}
      title={t.title}
      blurb={t.help}
      hero={<Hero />}
      diffs={[
        { id: "easy", label: t.easy, sub: t.easySub },
        { id: "medium", label: t.medium, sub: t.mediumSub },
        { id: "hard", label: t.hard, sub: t.hardSub },
      ]}
      diff={pick}
      onDiff={(id) => choose(id as Size)}
      cards={[
        {
          id: "daily",
          icon: <Icon d={ICONS.cal} />,
          title: z.daily,
          sub: t.dailySub,
          badge: dailyDone ? z.dailyDone : `#${dailyNumber()}`,
          onClick: () => play("daily"),
        },
        ...(raceOk
          ? [{ id: "race", icon: <Icon d={ICONS.users} />, title: z.challenge, sub: z.challengeSub, badge: z.online, onClick: () => play("race") }]
          : []),
      ]}
      onPlay={() => play(pick)}
    />
  );

  return (
    <GameShell
      locale={locale}
      scene="maze"
      modes={[{ id: mode, label: modeLabel }]}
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
      stageRef={stage}
      end={race ? raceEnd : end}
      endSkin={endSkin}
      help={race ? t.race.help : t.help}
      overlay={
        phase === "play" && race && !raceEnd ? (
          table.phase !== "live" ? (
            <OnlineOverlay table={table} locale={locale} game="maze" look={cz.online} />
          ) : (
            <RaceCountdown table={table} locale={locale} game="maze" />
          )
        ) : undefined
      }
      lesson={race ? null : lesson}
      teach={!race && phase === "play" ? { onClick: teach, disabled: !playing } : null}
    >
      <div {...ctl.rootProps} className={cz.root}>
        <CozyBar
          locale={locale}
          title={t.title}
          mode={phase === "play" ? modeLabel : undefined}
          onMenu={phase === "play" ? peek.open : undefined}
          ctl={ctl}
          stats={
            phase === "play" ? (
              <>
                <CozyStat label={t.time} value={clockOf(secs)} />
                <CozyStat label={t.flies} value={`${got}/${maze.flies.length}`} />
              </>
            ) : undefined
          }
        />
        {peek.on && <CozyPeek>{startCard(peek.props)}</CozyPeek>}
        {phase === "menu" ? (
          <div className={cz.body}>
            {startCard()}
          </div>
        ) : (
          <>
            <div ref={wrap} className={`${cz.body} ${s.field}`} style={hideBoard ? { filter: "blur(8px)" } : undefined} aria-hidden={hideBoard || undefined}>
              <canvas
                ref={canvas}
                className={s.canvas}
                onPointerDown={down}
                onPointerMove={moveP}
                onPointerUp={up}
                onPointerCancel={up}
                role="img"
                aria-label={t.title}
              />
            </div>
            <div className={cz.dock}>
              {race ? (
                <div className={s.raceBox}>
                  <RaceStrip table={table} locale={locale} />
                  <OnlineBar table={table} locale={locale} showTurn={false} />
                </div>
              ) : (
                <p className={s.hint}>{fine ? t.keyHint : t.dragHint}</p>
              )}
            </div>
          </>
        )}
      </div>
      {race && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}

/** The trail as N E S W letters from the start (what the table walks). */
function trailLetters(m: MazeT, tr: number[]): string {
  let out = "";
  for (let i = 1; i < tr.length; i++) out += letterOf(m, tr[i - 1], tr[i]);
  return out;
}
