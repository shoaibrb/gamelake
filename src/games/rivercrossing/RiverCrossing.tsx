"use client";

import { UndoIcon } from "../shared/UndoIcon";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { dailyNumber, todayKey } from "../minesweeper/engine";
import { GameShell, Stat, type EndCard } from "../shared/GameShell";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { SponsorBoardMark } from "../shared/SponsorMark";
import { isDailyDone, takeDailyLink } from "../shared/dailies";
import sh from "../shared/shell.module.css";
import { Backdrop, FEET, H, Hull, RcDefs, SIZE, Sprite, W } from "./Art";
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

/** Sprite size for this many animals. */
const spriteScale = (total: number) => (total <= 3 ? 1.2 : total <= 5 ? 1 : total <= 8 ? 0.82 : total <= 10 ? 0.7 : 0.62);
const PASSENGER_SCALE: Record<number, number> = { 1: 0.8, 2: 0.72, 3: 0.62, 4: 0.55 };
const boatWidth = (cap: number) => 82 + (cap - 1) * 14;
const DOCK_L = 152;
const DOCK_R = 326;

/** Where an animal stands on a bank: the left of its box and its feet line, in picture units. */
function slotOf(total: number, bank: Bank, index: number) {
  const sc = spriteScale(total);
  const cell = 66 * sc;
  const x0 = bank === 0 ? 8 : 338;
  const cols = Math.max(2, Math.floor(134 / cell));
  const row = Math.floor(index / cols);
  const col = index % cols;
  const stagger = row % 2 ? cell / 2 : 0;
  const x = x0 + col * cell + stagger * 0.8;
  const y = 214 + row * 40 * sc;
  return { x, y, sc };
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
              {open ? lv.n : "🔒"}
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
  const bw = boatWidth(cap);
  const boatX = side === 0 ? DOCK_L : DOCK_R - bw;
  const ps = PASSENGER_SCALE[cap] ?? 0.55;
  const facing = side === 0 ? false : true; // going right = as drawn; going left = flipped
  const pct = (v: number, of: number) => `${(v / of) * 100}%`;
  const teachGlow = glow && playing;

  const board = (
    <div className={`${s.board} ${shake ? s.shake : ""}`} role="group" aria-label={t.scene}>
      <RcDefs />
      <Backdrop warn={warn ? warn.bank : null} key={warn ? warn.n : "calm"} />
      <div className={s.mark}>
        <SponsorBoardMark locale={locale} size={0.7} opacity={0.3} />
      </div>
      <span className={s.holds}>⛵ {t.boatHolds(cap)}</span>
      <span className={`${s.bankName} ${s.bankL}`} aria-hidden="true">
        {t.startBank}
      </span>
      <span className={`${s.bankName} ${s.bankR}`} aria-hidden="true">
        {t.safeBank}
      </span>
      {animals
        .filter((a) => a.at !== "b")
        .map((a) => {
          const bank = a.at as Bank;
          const slot = slotOf(total, bank, a.id);
          const [w, h] = SIZE[a.kind];
          const wUnits = w * slot.sc;
          const hUnits = h * slot.sc;
          const clickable = playing && a.at === side;
          return (
            <button
              key={a.id}
              type="button"
              className={`${s.animal} ${clickable ? s.canTap : ""} ${teachGlow ? s.dim : ""} ${eaten?.ids.includes(a.id) ? s.eaten : ""}`}
              style={{ left: pct(slot.x, W), top: pct(slot.y - hUnits * FEET, H), width: pct(wUnits, W) }}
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
        style={{ left: pct(boatX, W), width: pct(bw, W), top: pct(190, H) }}
      >
        <Hull bw={bw} />
        {onBoat.map((a, i) => {
          const [w] = SIZE[a.kind];
          const seatC = ((i + 0.5) / cap) * 100;
          return (
            <button
              key={a.id}
              type="button"
              className={`${s.passenger} ${teachGlow ? s.lit : ""}`}
              style={{ left: `${seatC}%`, width: `${((w * ps) / bw) * 100}%` }}
              onClick={() => tapAnimal(a)}
              aria-label={`${t.animal(a.kind, t.inBoat)}`}
              disabled={!playing}
            >
              <Sprite kind={a.kind} flip={facing} />
            </button>
          );
        })}
      </div>
      <div className="sr-only" role="status">
        {quip}
      </div>
    </div>
  );

  return (
    <GameShell
      locale={locale}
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
            <span aria-hidden="true">⛵</span>
            <b>{steps}</b>
          </Stat>
          <Stat label={t.par}>
            <span className={s.parTag} aria-hidden="true">
              {t.par}
            </span>
            <b>{best}</b>
          </Stat>
          <Stat label={mode === "daily" ? c.daily : t.levelN(levelN)}>
            <span aria-hidden="true">{mode === "daily" ? "📅" : "🏞️"}</span>
            <b>{mode === "daily" ? `#${dailyNumber()}` : levelN}</b>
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
        <div className={s.below}>
          <div className={sh.controls}>
            <button aria-label={t.undo} data-tip={t.undo} type="button" className={`${sh.btn} ${s.ctl}`} onClick={undo} disabled={!(playing || !!eaten) || !history.length} data-act="undo">
              <UndoIcon />
            </button>
            <button type="button" className={`${sh.btn} ${s.ctl}`} onClick={restart} disabled={sailing || (status === "won" && mode === "daily")} data-act="restart">
              ↺ {t.restart}
            </button>
            {mode === "levels" && (
              <button type="button" className={`${sh.btn} ${s.ctl}`} onClick={() => setPicking((p) => !p)} data-act="levels">
                ☰ {t.levelsBtn}
              </button>
            )}
          </div>
        </div>
      }
    >
      <div className={s.wrap}>
        {picking ? (
          picker
        ) : (
          <>
            <div className={s.rules}>
              <span className={s.rule}>{spec.farmer ? t.ruleCorn : t.ruleFox}</span>
            </div>
            {board}
            <button
              type="button"
              className={`${s.cross} ${teachGlow ? s.crossGlow : ""}`}
              onClick={cross}
              disabled={!playing}
              data-act="cross"
            >
              {t.cross} {side === 0 ? "➜" : "⬅"}
            </button>
          </>
        )}
      </div>
      <Particles ref={particles} />
    </GameShell>
  );
}
