"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { useTableSize } from "../cards/useTableSize";
import { Cascade, ClassicFelt, celebrate, useClassicCards } from "../cards/Cascade";
import { CardBoard, type BoardPile } from "../cards/CardBoard";
import { dailyNumber, hashSeed, todayKey } from "../minesweeper/engine";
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
import sh from "../shared/shell.module.css";
import s from "../solitaire/solitaire.module.css";
import {
  bestTarget,
  canDeal,
  canMove,
  deal,
  dealRow,
  move,
  pickable,
  teach,
  won,
  type Result,
  type State,
  type Suits,
} from "./engine";
import { spiderStrings } from "./strings";
import { solStrings } from "../solitaire/strings";
import { takeDailyLink } from "../shared/dailies";

type Mode = "easy" | "medium" | "hard" | "daily";
const SUITS: Record<Mode, Suits> = { easy: 1, medium: 2, hard: 4, daily: 2 };
const MULT: Record<Mode, number> = { easy: 1, medium: 2, hard: 4, daily: 2 };
const SAVE_MAIN = "gl-spider-save";

type Save = {
  mode: Mode;
  seed: number;
  day: string | null;
  state: State;
  history: State[];
  moves: number;
  score: number;
  elapsed: number;
};

const fmt = (sec: number) =>
  `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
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

/**
 * `suits`: the "Spider Solitaire 4 suits" / "1 suit" pages. They open on that many suits, name the
 * levels by their suits, skip the Daily (it lives on the main page) and keep their own saved game.
 */
export function Spider({ locale, suits }: { locale: Locale; suits?: 1 | 4 }) {
  const c = chrome(locale);
  const SAVE = suits ? `gl-spider-save-${suits}` : SAVE_MAIN;
  const start: Mode = suits === 4 ? "hard" : "easy";
  const t = spiderStrings[locale];
  const [mode, setMode] = useState<Mode>("easy");
  const [seed, setSeed] = useState(0);
  const [state, setState] = useState<State | null>(null);
  const [history, setHistory] = useState<State[]>([]);
  const [moves, setMoves] = useState(0);
  const [score, setScore] = useState(500);
  const [elapsed, setElapsed] = useState(0);
  const [status, setStatus] = useState<"ready" | "playing" | "won">("ready");
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.start);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [dailyDone, setDailyDone] = useState(false);
  const [hintCards, setHintCards] = useState<number[]>([]);
  const [lesson, setLesson] = useState<string | null>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const size = useTableSize(wrap, !!state);
  const stage = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const { classic, toggle: toggleClassic, cascade, live: classicLive } = useClassicCards("spider");
  // where the foundations are, for the classic win cascade
  const table = useRef<{ piles: BoardPile[]; cw: number; ch: number }>({ piles: [], cw: 0, ch: 0 });
  const day = useRef<string | null>(null);

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  const begin = useCallback(
    (m: Mode) => {
      const sd =
        m === "daily"
          ? hashSeed(`spider-${todayKey()}`)
          : Math.floor(Math.random() * 2 ** 31);
      day.current = m === "daily" ? todayKey() : null;
      setMode(m);
      setSeed(sd);
      setState(deal(sd, SUITS[m]));
      setHistory([]);
      setMoves(0);
      setScore(500);
      setElapsed(0);
      setStatus("ready");
      setEnd(null);
      cascade.current?.clear();
      setLesson(null);
      setHintCards([]);
      say("idle", m === "daily" ? c.dailyTitle(dailyNumber()) : t.hop.start);
    },
    [c, t.hop.start, say, cascade],
  );

  useEffect(() => {
    const p = loadProfile();
    setProfile(p);
    setDailyDone(!!store(`gl-spider-daily-${todayKey()}`));
    const sv = store<Save>(SAVE);
    const deep = suits ? false : takeDailyLink();
    if (sv && (!deep || sv.mode === "daily") && (sv.mode !== "daily" || sv.day === todayKey()) && !(suits && sv.mode === "daily")) {
      setMode(sv.mode);
      setSeed(sv.seed);
      day.current = sv.day;
      setState(sv.state);
      setHistory(sv.history.slice(-40));
      setMoves(sv.moves);
      setScore(sv.score);
      setElapsed(sv.elapsed);
      setStatus(sv.moves ? "playing" : "ready");
    } else begin(deep ? "daily" : start);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (status !== "playing") return;
    const id = setInterval(
      () => !document.hidden && setElapsed((e) => e + 1),
      1000,
    );
    return () => clearInterval(id);
  }, [status]);

  useEffect(() => {
    if (!state || status === "won") return;
    store<Save>(SAVE, {
      mode,
      seed,
      day: day.current,
      state,
      history: history.slice(-40),
      moves,
      score,
      elapsed,
    });
  }, [state, history, moves, score, elapsed, mode, seed, status, SAVE]);

  const finish = useCallback(
    (fMoves: number, fScore: number) => {
      setStatus("won");
      store(SAVE, null);
      const time = Math.max(1, elapsed);
      const total = Math.max(100, fScore) * MULT[mode];
      const par = { easy: 420, medium: 720, hard: 1200, daily: 720 }[mode];
      const stars = time <= par && fMoves <= 220 ? 3 : time <= par * 2 ? 2 : 1;
      const key = `gl-spider-best-${mode}`;
      const prev = store<number>(key);
      const newBest = prev === null || time < prev;
      if (newBest) store(key, time);
      if (mode === "daily") {
        store(`gl-spider-daily-${todayKey()}`, 1);
        setDailyDone(true);
      }
      const p = profile ?? loadProfile();
      const r = recordGame(p, {
        won: true,
        score: total,
        difficulty: `spider-${mode === "daily" ? "medium" : mode}`,
        daily: mode === "daily" ? todayKey() : null,
      });
      setProfile({ ...p });
      say("win", "Ribbit! 🕸️🎉");
      celebrate({
        classic: classicLive.current,
        cascade: cascade.current,
        table: () => ({
          board: wrap.current?.querySelector<HTMLElement>('[role="group"]') ?? null,
          ...table.current,
        }),
        cheer: () => {
          sfx.win();
          haptic([20, 40, 20, 40, 60]);
        },
        lake: () => particles.current?.fireworks(),
        show: () =>
          setEnd({
            result: "won",
            title: t.solved,
            body: t.solvedBody,
            stars,
            cells: [
              { label: c.score, value: total.toLocaleString(locale) },
              { label: c.time, value: fmt(time) },
              { label: t.moves, value: String(fMoves) },
            ],
            xp: r.xpGained,
            hats: r.newHats,
            leveled: r.leveledUp,
            newBest,
            primary: {
              label: c.playAgain,
              onClick: () => begin(mode === "daily" ? start : mode),
            },
          }),
      });
    },
    [elapsed, mode, profile, say, t, c, locale, begin, cascade, classicLive, SAVE, start],
  );

  const commit = useCallback(
    (r: Result, wasDeal: boolean) => {
      if (!state) return;
      unlock();
      const nMoves = moves + 1;
      const nScore = Math.max(0, score - 1 + r.completed * 100);
      setHistory((h) => [...h.slice(-39), state]);
      setState(r.s);
      setMoves(nMoves);
      setScore(nScore);
      setLesson(null);
      setHintCards([]);
      if (status === "ready") setStatus("playing");
      if (r.completed) {
        sfx.cascade(13);
        haptic([10, 30, 10]);
        say("happy", t.hop.run[Math.floor(Math.random() * t.hop.run.length)]);
      } else if (wasDeal) sfx.flag();
      else {
        sfx.tap();
        haptic(4);
      }
      if (won(r.s)) finish(nMoves, nScore);
    },
    [state, moves, score, status, finish, say, t.hop.run],
  );

  const doDeal = () => {
    if (!state || status === "won") return;
    if (!state.stock.length) return;
    if (!canDeal(state)) {
      say("nervous", t.dealBlocked);
      sfx.unflag();
      return;
    }
    commit(dealRow(state), true);
  };

  const undo = () => {
    if (!history.length || status === "won") return;
    setState(history[history.length - 1]);
    setHistory((h) => h.slice(0, -1));
    setMoves((m) => m + 1);
    setScore((x) => Math.max(0, x - 1));
    setLesson(null);
    setHintCards([]);
    sfx.unflag();
  };

  // "Teach me": Hops lights up the move and says why it's a good one.
  const useTeach = () => {
    if (!state || status === "won") return;
    const l = teach(state, history);
    if (!l) {
      setLesson(t.teach.stuck);
      return say("nervous", t.teach.stuck);
    }
    const text = t.teach[l.kind];
    setLesson(text);
    say(l.kind === "complete" ? "happy" : "think", text);
    sfx.flag();
    if (l.move === "deal") return setHintCards(state.stock.slice(-1));
    const [f, i, to] = l.move;
    setHintCards([...state.tab[f].slice(i), ...state.tab[to].slice(-1)]);
  };

  // ---- geometry: ten columns ----
  const geo = useMemo(() => {
    const W = Math.max(280, size.w);
    const phone = W < 520;
    const gap = phone ? 3 : Math.max(5, Math.round(W * 0.01));
    const pad = phone ? 1 : 6;
    let cw = (W - pad * 2 - gap * 9) / 10;
    const availH = Math.max(400, size.avail - (phone ? 290 : 270));
    cw = Math.min(cw, availH / (1.4 * 5), 88);
    const ch = Math.round(cw * 1.4);
    cw = Math.round(cw);
    const width = cw * 10 + gap * 9 + pad * 2;
    const height = Math.round(Math.max(ch * 5, Math.min(availH, ch * 6.5)));
    return { cw, ch, gap, pad, width, height };
  }, [size]);

  const piles: BoardPile[] = useMemo(() => {
    if (!state) return [];
    const { cw, ch, gap, pad, height } = geo;
    const x = (i: number) => pad + i * (cw + gap);
    const tabY = pad + ch + Math.round(gap * 3);
    return [
      ...state.done.map((run, i) => ({
        key: `done${i}`,
        x: x(0) + i * Math.round(cw * 0.32),
        y: pad,
        cards: run
          .slice()
          .reverse()
          .map((id) => ({ id, up: true })),
        slot: "none" as const,
      })),
      {
        key: "stock",
        x:
          x(9) -
          Math.max(0, Math.ceil(state.stock.length / 10) - 1) *
            Math.round(cw * 0.22),
        y: pad,
        cards: state.stock.map((id) => ({ id, up: false })),
        groupFan: { size: 10, dx: Math.round(cw * 0.22) },
        slot: "none" as const,
      },
      ...state.tab.map((p, i) => ({
        key: `tab${i}`,
        x: x(i),
        y: tabY,
        cards: p.map((id) => ({ id, up: state.up[id] })),
        downStep: Math.round(ch * 0.09),
        upStep: Math.round(ch * 0.27),
        maxBottom: height - 2,
        slot: "empty" as const,
      })),
    ];
  }, [state, geo]);

  const tabIndex = (key: string) =>
    key.startsWith("tab") ? Number(key.slice(3)) : -1;

  useEffect(() => {
    table.current = { piles, cw: geo.cw, ch: geo.ch };
  }, [piles, geo]);

  const canPick = useCallback(
    (key: string, index: number) =>
      !!state &&
      status !== "won" &&
      tabIndex(key) >= 0 &&
      !!pickable(state, tabIndex(key), index),
    [state, status],
  );

  const onTap = useCallback(
    (key: string, index: number) => {
      if (!state || status === "won") return;
      if (key === "stock") return doDeal();
      const f = tabIndex(key);
      if (f < 0 || index < 0) return;
      const to = bestTarget(state, f, index);
      if (to !== null) commit(move(state, f, index, to), false);
      else if (pickable(state, f, index)) {
        sfx.unflag();
        haptic(12);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state, status, commit],
  );

  const onDrop = useCallback(
    (from: string, index: number, to: string) => {
      if (!state) return false;
      const f = tabIndex(from);
      const tt = tabIndex(to);
      if (f < 0 || tt < 0 || !canMove(state, f, index, tt)) return false;
      commit(move(state, f, index, tt), false);
      return true;
    },
    [state, commit],
  );

  if (!state) return <div style={{ minHeight: 520 }} />;

  const modes = suits
    ? [
        { id: "easy", label: t.suits(1) },
        { id: "medium", label: t.suits(2) },
        { id: "hard", label: t.suits(4) },
      ]
    : [
        { id: "easy", label: c.easy },
        { id: "medium", label: c.medium },
        { id: "hard", label: c.hard },
        { id: "daily", label: c.daily, daily: true, done: dailyDone },
      ];

  return (
    <GameShell
      locale={locale}
      scene="solitaire"
      modes={modes}
      mode={mode}
      onMode={(m) => begin(m as Mode)}
      stats={
        <>
          <Stat label={c.time}>
            <ClockIcon />
            <b>{fmt(elapsed)}</b>
          </Stat>
          <Stat label={c.score}>
            <StarIcon />
            <b>{score}</b>
          </Stat>
        </>
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      classic={{ on: classic, onToggle: toggleClassic }}
      progress={Math.round((state.done.length / 8) * 100)}
      end={end}
      help={`${t.help} (${t.suits(SUITS[mode])})`}
      lesson={lesson}
      teach={{ onClick: useTeach, disabled: status === "won" }}
      below={
        <div className={sh.controls}>
          <button
            type="button"
            className={sh.btn}
            onClick={undo}
            disabled={!history.length || status === "won"}
          >
            ↶ {solStrings[locale].undo}
          </button>
                    <button
            type="button"
            className={sh.btn}
            onClick={doDeal}
            disabled={!state.stock.length || status === "won"}
          >
            🂠 {t.deal} · {Math.ceil(state.stock.length / 10)}
          </button>
        </div>
      }
    >
      {classic && <ClassicFelt />}
      <div ref={wrap} className={s.wrap}>
        {size.w > 0 && (
          <CardBoard
            width={geo.width}
            height={geo.height}
            cw={geo.cw}
            ch={geo.ch}
            piles={piles}
            canPick={canPick}
            onTap={onTap}
            onDrop={onDrop}
            hint={hintCards}
            classic={classic}
            ariaLabel="Spider Solitaire"
          />
        )}
        <span className={s.moves}>
          {t.moves}: {moves}
        </span>
      </div>
      <Particles ref={particles} />
      <Cascade ref={cascade} />
    </GameShell>
  );
}
