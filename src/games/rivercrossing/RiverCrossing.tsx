"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { dailyNumber, todayKey } from "../minesweeper/engine";
import { GameShell, Stat, type EndCard } from "../shared/GameShell";
import { addFontCss } from "../shared/fontLink";
import { useFull } from "../shared/edgeFrame";
import { gameName } from "@/lib/gameNames";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { isDailyDone, takeDailyLink } from "../shared/dailies";
import { FEET, Hull, PORT, Scene, Sprite } from "./Art";
import { boatOf, boxOf, slotOf } from "./geo";
import {
  LEVELS,
  apply,
  bankSafe,
  crossingOk,
  dailyPuzzle,
  isDone,
  par as parOf,
  solve,
  starsFor,
  sum,
  tierOf,
  type Counts,
  type Kind,
  type Pos,
  type Spec,
} from "./engine";
import { rcStrings } from "./strings";
import s from "./rivercrossing.module.css";

type Mode = "levels" | "daily";
type Bank = 0 | 1;
/** Where an animal is: on a bank (0 start, 1 safe) or in the boat. */
type Animal = { id: number; kind: Kind; at: Bank | "b" };
type Snap = { animals: Animal[]; side: Bank; steps: number };
type Progress = Record<number, { stars: number; best: number }>;
type DailySave = { done: boolean; steps: number; stars: number; score: number; xp: number };

/** The first unlocked level that is not yet at three stars. */
function firstOpen(prog: Progress): number {
  let top = 1;
  while (top < LEVELS.length && (prog[top]?.stars ?? 0) >= 1) top++;
  let n = 1;
  while (n < top && (prog[n]?.stars ?? 0) >= 3) n++;
  return n;
}

const WARNED_KEY = "gl-rc-warned";

/** Animals that get eaten on a bank that is not safe: the prey of every broken rule. */
function eatenOn(spec: Spec, animals: Animal[], bank: Bank): number[] {
  const here = animals.filter((a) => a.at === bank);
  const ids: number[] = [];
  for (const d of spec.danger) {
    const pred = here.filter((a) => a.kind === d.pred).length;
    const prey = here.filter((a) => a.kind === d.prey);
    if (prey.length && (d.mode === "any" ? pred > 0 : pred > prey.length)) ids.push(...prey.map((a) => a.id));
  }
  return ids;
}

const PROGRESS_KEY = "gl-rc-progress";
const dailyKey = () => `gl-rc-daily-${todayKey()}`;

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
const pick = <T,>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)];

/** One animal for each count, in a fixed order (it keeps its place on both banks). */
function makeAnimals(spec: Spec): Animal[] {
  const out: Animal[] = [];
  spec.kinds.forEach((kind, i) => {
    for (let n = 0; n < spec.counts[i]; n++) out.push({ id: out.length, kind, at: 0 });
  });
  return out;
}

/** Counts per bank for the solver; anyone in the boat counts as standing on the boat's bank. */
function posOf(spec: Spec, animals: Animal[], side: Bank): Pos {
  const l = spec.kinds.map(() => 0);
  const r = spec.kinds.map(() => 0);
  for (const a of animals) {
    const where = a.at === "b" ? side : a.at;
    (where === 0 ? l : r)[spec.kinds.indexOf(a.kind)]++;
  }
  return { l, r, side };
}

export function RiverCrossing({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const t = rcStrings[locale];

  const [mode, setMode] = useState<Mode>("levels");
  const [levelN, setLevelN] = useState(1);
  const [picking, setPicking] = useState(false);
  const [progressMap, setProgressMap] = useState<Progress>({});
  const [spec, setSpec] = useState<Spec>(LEVELS[0].spec);
  const [best, setBest] = useState(7);
  const [animals, setAnimals] = useState<Animal[]>(() => makeAnimals(LEVELS[0].spec));
  const [side, setSide] = useState<Bank>(0);
  const [steps, setSteps] = useState(0);
  const [history, setHistory] = useState<Snap[]>([]);
  const [hints, setHints] = useState(0);
  const [sailing, setSailing] = useState(false);
  const [status, setStatus] = useState<"playing" | "won">("playing");
  const [warn, setWarn] = useState<{ bank: Bank; n: number } | null>(null);
  const [shake, setShake] = useState(false);
  /** A crossing that left a bank unsafe: who was eaten, and where. Undo or Restart to go on. */
  const [eaten, setEaten] = useState<{ bank: Bank; ids: number[] } | null>(null);
  const [lesson, setLesson] = useState<string | null>(null);
  const [glow, setGlow] = useState(false);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState("");
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [dailyDone, setDailyDone] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const boatRef = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const rootRef = useRef<HTMLDivElement>(null);
  const full = useFull();
  const [dims, setDims] = useState({ w: 360, h: 520, vh: 800 });
  // the picture fills the table: measure it (the page sizes the table from its width, full screen gives it a fixed height)
  useEffect(() => {
    addFontCss("/fonts/letterpress.css");
    addFontCss("/fonts/velvet.css");
    const el = rootRef.current?.parentElement;
    if (!el) return;
    const read = () => setDims({ w: el.clientWidth || 360, h: el.clientHeight, vh: window.innerHeight });
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    window.addEventListener("resize", read);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", read);
    };
  }, []);
  const land = dims.w >= 720 && (!full || dims.w > dims.h * 0.9);
  const rootH = full ? Math.max(300, dims.h) : land ? Math.round(Math.min(dims.w * (664 / 1280), Math.max(420, dims.vh - 200))) : Math.round(Math.min(dims.w * (PORT.h / PORT.w), Math.max(480, dims.vh - 190)));

  const later = (fn: () => void, ms: number) => {
    timers.current.push(setTimeout(fn, ms));
  };
  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => () => clearTimers(), []);

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  const unlockedUpTo = useMemo(() => {
    let n = 1;
    while (n < LEVELS.length && (progressMap[n]?.stars ?? 0) >= 1) n++;
    return n;
  }, [progressMap]);

  /** Set up a puzzle from scratch. */
  const load = useCallback(
    (m: Mode, n: number, sp: Spec, parN: number, intro: string) => {
      clearTimers();
      setMode(m);
      setLevelN(n);
      setSpec(sp);
      setBest(parN);
      setAnimals(makeAnimals(sp));
      setSide(0);
      setSteps(0);
      setHistory([]);
      setHints(0);
      setSailing(false);
      setStatus("playing");
      setWarn(null);
      setEaten(null);
      setLesson(null);
      setGlow(false);
      setEnd(null);
      setPicking(false);
      say("idle", intro);
    },
    [say],
  );

  const startLevel = useCallback(
    (n: number) => {
      const lv = LEVELS[Math.min(LEVELS.length, Math.max(1, n)) - 1];
      load("levels", lv.n, lv.spec, parOf(lv.spec) ?? 5, t.intro);
    },
    [load, t],
  );

  const showDaily = useCallback(() => {
    const d = dailyPuzzle(todayKey());
    load("daily", 0, d.spec, d.par, t.dailyIntro(d.par));
    const sv = store<DailySave>(dailyKey());
    if (sv?.done) {
      setStatus("won");
      setSteps(sv.steps);
      setAnimals(makeAnimals(d.spec).map((a) => ({ ...a, at: 1 })));
      setSide(1);
      say("win", t.dailyDone);
    }
  }, [load, t, say]);

  // first visit: the Daily hub link, today's river if it's still open, or the first level not yet mastered
  useEffect(() => {
    const p = loadProfile();
    setProfile(p);
    const prog = store<Progress>(PROGRESS_KEY) ?? {};
    setProgressMap(prog);
    const done = isDailyDone(p, "rivercrossing") || !!store<DailySave>(dailyKey())?.done;
    setDailyDone(done);
    const deep = takeDailyLink();
    if (deep || (!done && Object.keys(prog).length > 0)) showDaily();
    else startLevel(firstOpen(prog));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale]);

  const onBoat = animals.filter((a) => a.at === "b");
  const cap = spec.cap;
  const playing = status === "playing" && !end && !sailing && !eaten;
  const total = animals.length;
  const home = animals.filter((a) => a.at === 1).length;
  const progress = Math.round((home / Math.max(1, total)) * 100);

  const flashWarn = (bank: Bank) => {
    setWarn({ bank, n: Date.now() });
    setShake(true);
    later(() => setShake(false), 450);
    later(() => setWarn(null), 1100);
  };

  const tapAnimal = (a: Animal) => {
    if (!playing) return;
    unlock();
    setLesson(null);
    setGlow(false);
    if (a.at === "b") {
      // out of the boat, back onto the bank it is at
      setAnimals((xs) => xs.map((x) => (x.id === a.id ? { ...x, at: side } : x)));
      sfx.unflag();
      haptic(6);
      return;
    }
    if (a.at !== side) {
      say("think", t.otherBank);
      sfx.unflag();
      return;
    }
    if (onBoat.length >= cap) {
      say("think", t.boatFull(cap));
      sfx.unflag();
      haptic([10, 30, 10]);
      return;
    }
    setAnimals((xs) => xs.map((x) => (x.id === a.id ? { ...x, at: "b" } : x)));
    sfx.pop(a.kind === "fox" ? 1 : a.kind === "chicken" ? 3 : 5);
    haptic(6);
  };

  const finish = (stepsNow: number) => {
    setStatus("won");
    const tier = tierOf(levelN || 4);
    const mult = mode === "daily" ? "daily" : tier;
    const base = { easy: 200, medium: 350, hard: 500, daily: 400 }[mult as "easy" | "medium" | "hard" | "daily"];
    const rawStars = starsFor(stepsNow, best, hints);
    const score = Math.max(50, Math.round(base + 40 * Math.max(0, best * 2 - stepsNow) - 60 * Math.min(hints, 3)));
    const p = profile ?? loadProfile();
    const r = recordGame(p, {
      won: true,
      score,
      difficulty: mode === "daily" ? "rivercrossing-daily" : `rivercrossing-${tier}`,
      daily: mode === "daily" ? todayKey() : null,
      secs: Math.max(1, stepsNow * 6),
    });
    setProfile({ ...p });
    let newBest = false;
    let unlockedNext = false;
    if (mode === "daily") {
      store<DailySave>(dailyKey(), { done: true, steps: stepsNow, stars: rawStars, score, xp: r.xpGained });
      setDailyDone(true);
    } else {
      const prev = progressMap[levelN];
      const next: Progress = { ...progressMap, [levelN]: { stars: Math.max(prev?.stars ?? 0, rawStars), best: Math.min(prev?.best ?? 999, stepsNow) } };
      newBest = !prev || stepsNow < prev.best;
      unlockedNext = (prev?.stars ?? 0) === 0 && levelN < LEVELS.length;
      store(PROGRESS_KEY, next);
      setProgressMap(next);
    }
    say("win", stepsNow <= best ? t.wonPar : t.wonNear);
    later(() => {
      sfx.win();
      haptic([20, 40, 20, 40, 60]);
      particles.current?.fireworks();
    }, 300);
    const lastLevel = mode === "levels" && levelN >= LEVELS.length;
    later(() => {
      const card: EndCard = {
        result: "won",
        title: stepsNow <= best && hints === 0 ? t.wonPar : stepsNow <= best + 3 ? t.wonNear : t.wonOver,
        body: unlockedNext ? `${t.body(stepsNow, best)} ${t.unlocked(levelN + 1)}.` : lastLevel && rawStars >= 1 ? `${t.body(stepsNow, best)} ${t.allDone}` : t.body(stepsNow, best),
        stars: rawStars,
        cells: [
          { label: t.moves, value: `${stepsNow}` },
          { label: t.par, value: `${best}` },
          { label: c.score, value: score.toLocaleString(locale) },
        ],
        xp: r.xpGained,
        hats: r.newHats,
        leveled: r.leveledUp,
        newBest: newBest && mode === "levels",
        primary:
          mode === "daily"
            ? { label: t.levelList, onClick: () => { setEnd(null); setMode("levels"); setPicking(true); } }
            : levelN < LEVELS.length
              ? { label: t.nextLevel, onClick: () => startLevel(levelN + 1) }
              : { label: t.levelList, onClick: () => { setEnd(null); setPicking(true); } },
        secondary: mode === "levels" ? { label: rawStars < 3 ? t.again : t.levelList, onClick: () => (rawStars < 3 ? startLevel(levelN) : (setEnd(null), setPicking(true))) } : undefined,
      };
      setEnd(card);
    }, 1400);
  };

  /** Row across with whoever is in the boat. */
  const cross = () => {
    if (!playing) return;
    unlock();
    setLesson(null);
    setGlow(false);
    if (!spec.farmer && onBoat.length === 0) {
      say("think", t.boatEmpty);
      sfx.unflag();
      haptic([10, 30, 10]);
      return;
    }
    const pos = posOf(spec, animals, side);
    const load: Counts = spec.kinds.map((k) => onBoat.filter((a) => a.kind === k).length);
    const safe = crossingOk(spec, pos, load);
    // which bank the crossing would leave unsafe
    const next = apply(pos, load);
    const badBank: Bank = spec.farmer ? side : !bankSafe(spec, next.l) ? 0 : 1;
    if (!safe && !store<boolean>(WARNED_KEY)) {
      // the first time only: say what would happen instead of letting it happen
      store(WARNED_KEY, true);
      flashWarn(badBank);
      say("nervous", spec.farmer ? t.eatenCorn(badBank === 1) : t.eaten(badBank === 1));
      sfx.unflag();
      haptic([30, 40, 30]);
      return;
    }
    const snap: Snap = { animals: animals.map((a) => ({ ...a })), side, steps };
    const target: Bank = side === 0 ? 1 : 0;
    setHistory((h) => [...h, snap]);
    setSailing(true);
    setSide(target);
    sfx.flag();
    haptic(8);
    later(() => {
      const landed = animals.map((a) => (a.at === "b" ? { ...a, at: target } : a));
      const stepsNow = steps + 1;
      setAnimals(landed);
      setSteps(stepsNow);
      setSailing(false);
      const r = boatRef.current?.getBoundingClientRect();
      const b = stage.current?.getBoundingClientRect();
      if (r && b) particles.current?.ripple(r.left - b.left + r.width / 2, r.top - b.top + r.height * 0.8, 70, "#EAF4F5");
      sfx.pop(2);
      if (!safe) {
        // the crossing counts, and so does the loss: Undo takes the boat back but keeps the crossing in the count
        setEaten({ bank: badBank, ids: eatenOn(spec, landed, badBank) });
        flashWarn(badBank);
        say("nervous", spec.farmer ? t.eatenCorn(badBank === 1) : t.eaten(badBank === 1));
        sfx.unflag();
        haptic([30, 40, 30, 40, 30]);
        return;
      }
      if (isDone(posOf(spec, landed, target))) {
        finish(stepsNow);
        return;
      }
      const left = landed.filter((a) => a.at !== 1).length;
      if (left <= 2 && total > 3) say("happy", t.nearly);
      else say("happy", pick(t.crossed));
      if (!solve(spec, posOf(spec, landed, target))) say("nervous", t.stuck);
    }, 950);
  };

  const undo = () => {
    if (!(playing || eaten) || !history.length) return;
    const snap = history[history.length - 1];
    setHistory(history.slice(0, -1));
    setAnimals(snap.animals);
    setSide(snap.side);
    // after a loss the wasted crossing stays in the count; an ordinary undo takes its crossing back
    setSteps(eaten ? steps : snap.steps);
    setEaten(null);
    setLesson(null);
    setGlow(false);
    sfx.unflag();
    say("idle", t.undone);
  };

  const restart = () => {
    if (status === "won" && mode === "daily") return;
    load(mode, levelN, spec, best, t.intro);
    if (mode === "daily") say("idle", t.dailyIntro(best));
  };

  // "Teach me": the boat is emptied, then loaded with the animals of the first move of a shortest plan
  const teach = () => {
    if (!playing) return;
    unlock();
    const cleared = animals.map((a) => (a.at === "b" ? { ...a, at: side } : a));
    const plan = solve(spec, posOf(spec, cleared, side));
    if (!plan || !plan.length) {
      setAnimals(cleared);
      setLesson(t.teachStuck);
      say("nervous", t.teachStuck);
      return;
    }
    const want = plan[0].load;
    const used = new Set<number>();
    const picked: { k: Kind; n: number }[] = [];
    spec.kinds.forEach((k, i) => {
      let n = want[i];
      if (n > 0) picked.push({ k, n });
      for (const a of cleared) {
        if (n > 0 && a.kind === k && a.at === side && !used.has(a.id)) {
          used.add(a.id);
          n--;
        }
      }
    });
    setAnimals(cleared.map((a) => (used.has(a.id) ? { ...a, at: "b" } : a)));
    const text = sum(want) === 0 ? t.teachAlone(side === 0) : t.teachMove(picked, side === 0);
    setHints((h) => h + 1);
    setLesson(text);
    setGlow(true);
    say("think", text);
    sfx.flag();
  };

  const modes = [
    { id: "levels", label: t.levelsMode },
    { id: "daily", label: c.daily, daily: true, done: dailyDone },
  ];

  // ---- the level list ----
  const picker = (
    <div className={s.picker} role="group" aria-label={t.levelList}>
      {LEVELS.map((lv) => {
        const open = lv.n <= unlockedUpTo;
        const st = progressMap[lv.n]?.stars ?? 0;
        const sp = lv.spec;
        const cCount = sp.counts[sp.kinds.indexOf("chicken")] ?? 0;
        const fCount = sp.counts[sp.kinds.indexOf("fox")] ?? 0;
        return (
          <button
            key={lv.n}
            type="button"
            className={`${s.lvl} ${open ? "" : s.lvlLocked} ${lv.n === levelN && mode === "levels" ? s.lvlHere : ""}`}
            disabled={!open}
            onClick={() => startLevel(lv.n)}
            aria-label={`${t.levelN(lv.n)}: ${t.name[lv.id]}. ${open ? t.starsOf(st, 3) : t.locked}`}
          >
            <span className={s.lvlNum} aria-hidden="true">
              {open ? lv.n : <LockIcon />}
            </span>
            <span className={s.lvlText}>
              <b>{t.name[lv.id]}</b>
              <small>{t.note[lv.id] ?? t.sub(cCount, fCount, sp.cap)}</small>
            </span>
            <span className={s.lvlStars} aria-hidden="true">
              {[1, 2, 3].map((i) => (
                <span key={i} className={i <= st ? s.starOn : s.starOff}>
                  ★
                </span>
              ))}
            </span>
          </button>
        );
      })}
    </div>
  );

  // ---- the board ----
  const bx = boxOf(land);
  const scale = Math.min(dims.w / bx.w, rootH / bx.h);
  const boxW = Math.floor(bx.w * scale);
  const boxH = Math.floor(bx.h * scale);
  const boat = boatOf(land, cap, spec.farmer);
  const pctX = (v: number) => `${(v / bx.w) * 100}%`;
  const pctY = (v: number) => `${(v / bx.h) * 100}%`;
  const teachGlow = glow && playing;
  const facing = side === 1; // rowing right (or arrived on the right) = as drawn; the animals on the far bank face back across
  const boatLeft = boat.x(side);
  const boatTop = boat.y(side);
  /** The picture's seats: who sits where along the hull (the farmer, when there is one, takes the first). */
  const seatX = (i: number) => ((i + 0.5) / boat.seats) * boat.bw;
  const boatH = 90 * boat.k;

  const field = (
    <div className={`${s.box} ${shake ? s.shake : ""}`} style={{ width: boxW, height: boxH, ["--u" as string]: `${scale}px` }} role="group" aria-label={t.scene}>
      <Scene land={land} />
      {warn && (
        <i
          key={warn.n}
          className={s.warn}
          style={
            land
              ? { left: warn.bank === 0 ? "-300%" : pctX(850), width: warn.bank === 0 ? `calc(300% + ${pctX(440)})` : "300%", top: "-100%", height: "300%" }
              : { top: warn.bank === 1 ? "-300%" : pctY(446), height: warn.bank === 1 ? `calc(300% + ${pctY(244)})` : "300%", left: "-300%", width: "700%" }
          }
        />
      )}
      <span className={s.tag} style={land ? { left: pctX(30), top: pctY(290) } : { left: "3%", top: pctY(406), maxWidth: pctX(118), whiteSpace: "normal", textAlign: "center" }} aria-hidden="true">
        {t.startBank}
      </span>
      <span className={s.tag} style={land ? { left: pctX(884), top: pctY(290) } : { left: "3%", top: pctY(254), maxWidth: pctX(118), whiteSpace: "normal", textAlign: "center" }} aria-hidden="true">
        {t.safeBank}
      </span>
      {animals
        .filter((a) => a.at !== "b")
        .map((a) => {
          const bank = a.at as Bank;
          const slot = slotOf(land, total, bank, a.id);
          const clickable = playing && a.at === side;
          return (
            <button
              key={a.id}
              type="button"
              className={`${s.animal} ${clickable ? s.canTap : ""} ${teachGlow ? s.dim : ""} ${eaten?.ids.includes(a.id) ? s.eaten : ""}`}
              style={{ left: pctX(slot.x), top: pctY(slot.feet - slot.size * FEET), width: pctX(slot.size) }}
              onClick={() => tapAnimal(a)}
              aria-label={t.animal(a.kind, bank === 0 ? t.startBank : t.safeBank)}
              disabled={!playing}
            >
              <Sprite kind={a.kind} flip={bank === 1} />
            </button>
          );
        })}
      <div
        ref={boatRef}
        className={`${s.boat} ${sailing ? s.sailing : ""}`}
        style={{ left: pctX(boatLeft), top: pctY(boatTop), width: pctX(boat.bw), aspectRatio: `${boat.bw} / ${boatH}` }}
      >
        <Hull />
        {spec.farmer && (
          <span className={s.passenger} style={{ left: `${(seatX(0) / boat.bw) * 100}%`, top: `${((boat.deck - boat.people * FEET) / boatH) * 100}%`, width: `${(boat.people / boat.bw) * 100}%`, pointerEvents: "none" }} aria-hidden="true">
            <Sprite kind="farmer" flip={facing} shadow={false} />
          </span>
        )}
        {onBoat.map((a, i) => (
          <button
            key={a.id}
            type="button"
            className={`${s.passenger} ${teachGlow ? s.lit : ""}`}
            style={{ left: `${(seatX(i + (spec.farmer ? 1 : 0)) / boat.bw) * 100}%`, top: `${((boat.deck - boat.people * FEET) / boatH) * 100}%`, width: `${(boat.people / boat.bw) * 100}%` }}
            onClick={() => tapAnimal(a)}
            aria-label={t.animal(a.kind, t.inBoat)}
            disabled={!playing}
          >
            <Sprite kind={a.kind} flip={facing} shadow={false} />
          </button>
        ))}
      </div>
      <aside className={s.note} style={land ? { left: pctX(34), top: pctY(24), width: pctX(262), ["--nt" as string]: 22 } : { left: pctX(8), top: pctY(6), width: pctX(136), ["--nt" as string]: 14 }}>
        <i className={s.pin} aria-hidden="true" />
        <b className={s.noteTitle}>{t.rules}</b>
        <p>{spec.farmer ? t.ruleCorn : t.ruleFox}</p>
        <small>{t.boatHolds(cap)}</small>
      </aside>
      <div className={s.row} style={land ? { left: pctX(392), top: pctY(588), width: pctX(496), height: pctY(64), ["--rw" as string]: 112, ["--cf" as string]: 22 } : { left: pctX(14), top: pctY(602), width: pctX(362), height: pctY(52), ["--rw" as string]: 56, ["--cf" as string]: 19 }}>
        <button aria-label={t.undo} title={t.undo} type="button" className={s.round} onClick={undo} disabled={!(playing || !!eaten) || !history.length} data-act="undo">
          <UndoSvg />
        </button>
        <button type="button" className={`${s.cross} ${teachGlow ? s.crossGlow : ""}`} onClick={cross} disabled={!playing} data-act="cross">
          {t.cross}
          <ArrowSvg back={side === 1} />
        </button>
        <button aria-label={t.restart} title={t.restart} type="button" className={s.round} onClick={restart} disabled={sailing || (status === "won" && mode === "daily")} data-act="restart">
          <ResetSvg />
        </button>
      </div>
      <div className="sr-only" role="status">
        {quip}
      </div>
    </div>
  );

  return (
    <GameShell
      locale={locale}
      room={{ id: "rivercrossing", title: gameName("rivercrossing", locale), board: true }}
      scene="rivercrossing"
      modes={modes}
      mode={mode}
      onMode={(m) => {
        if (m === "daily") showDaily();
        else startLevel(mode === "levels" ? levelN : firstOpen(progressMap));
      }}
      stats={
        <>
          <Stat label={t.moves}>
            <b>{steps}</b>
          </Stat>
          <Stat label={t.par}>
            <b>{best}</b>
          </Stat>
          <Stat label={mode === "daily" ? c.daily : t.levelN(levelN)}>
            <b>{mode === "daily" ? `#${dailyNumber()}` : `${levelN}/${LEVELS.length}`}</b>
          </Stat>
        </>
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      progress={progress}
      end={end}
      help={t.help}
      lesson={lesson}
      teach={{ onClick: teach, disabled: !playing || picking }}
      below={
        <div className={s.below} role="group" aria-label={t.levelList}>
          {LEVELS.map((lv) => {
            const open = lv.n <= unlockedUpTo;
            const st = progressMap[lv.n]?.stars ?? 0;
            return (
              <button
                key={lv.n}
                type="button"
                className={`${s.token} ${lv.n === levelN && mode === "levels" ? s.tokenHere : ""}`}
                disabled={!open || sailing}
                onClick={() => startLevel(lv.n)}
                aria-label={`${t.levelN(lv.n)}. ${open ? t.starsOf(st, 3) : t.locked}`}
                aria-current={lv.n === levelN && mode === "levels" ? "true" : undefined}
              >
                {open ? lv.n : <LockIcon />}
                {open && st > 0 && <small aria-hidden="true">{"★".repeat(st)}</small>}
              </button>
            );
          })}
          <button type="button" className={`${s.token} ${s.tokenList}`} onClick={() => setPicking((p) => !p)} aria-label={t.levelsBtn} aria-pressed={picking} data-act="levels">
            <ListSvg />
          </button>
        </div>
      }
    >
      <div ref={rootRef} className={s.root} style={{ height: rootH }}>
        <div className={s.field}>
          {picking ? (
            <>
              <div className={s.sceneOnly}>
                <div className={s.box} style={{ width: boxW, height: boxH }}>
                  <Scene land={land} />
                </div>
              </div>
              <div className={s.pickWrap}>{picker}</div>
            </>
          ) : (
            <div className={s.centre}>{field}</div>
          )}
        </div>
      </div>
      <Particles ref={particles} />
    </GameShell>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  );
}
function UndoSvg() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M9 14 4 9l5-5" />
      <path d="M4 9h10a6 6 0 0 1 0 12h-3" />
    </svg>
  );
}
function ResetSvg() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M20 12a8 8 0 1 1-2.6-5.9" />
      <path d="M20 4v5h-5" />
    </svg>
  );
}
function ListSvg() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true" focusable="false">
      <path d="M5 7h14M5 12h14M5 17h14" />
    </svg>
  );
}
function ArrowSvg({ back }: { back: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" style={{ transform: back ? "scaleX(-1)" : undefined }}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}
