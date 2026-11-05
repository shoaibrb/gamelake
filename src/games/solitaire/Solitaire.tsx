"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { useTableSize } from "../cards/useTableSize";
import { Cascade, ClassicFelt, celebrate, useClassicCards } from "../cards/Cascade";
import { CardBoard, type BoardPile } from "../cards/CardBoard";
import { label, rankOf } from "../cards/cards";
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
import {
  apply,
  bestTarget,
  canAutoFinish,
  canMove,
  deal,
  foundationFor,
  lessonFor,
  pickable,
  safeAuto,
  won,
  type Move,
  type Pile,
  type State,
} from "./engine";
import seeds from "./seeds.json";
import { solStrings, type SolStrings } from "./strings";
import s from "./solitaire.module.css";
import { takeDailyLink } from "../shared/dailies";

type Mode = "easy" | "medium" | "hard" | "daily";
const SAVE_MAIN = "gl-sol-save";
const MULT: Record<Mode, number> = { easy: 1, medium: 2, hard: 3, daily: 2 };
const PAR: Record<Mode, number> = {
  easy: 240,
  medium: 330,
  hard: 420,
  daily: 270,
};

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

const pileKey = (p: Pile) =>
  p.k === "tab" || p.k === "found" ? `${p.k}${p.i}` : p.k;
const parseKey = (k: string): Pile => {
  const m = /^(tab|found)(\d)$/.exec(k);
  return m
    ? { k: m[1] as "tab" | "found", i: Number(m[2]) }
    : { k: k as "stock" | "waste", i: 0 };
};

/** Hops' "Teach me" explanation for a move, in the player's language. */
function explain(t: SolStrings["teach"], s: State, m: Move): string {
  const l = lessonFor(s, m);
  switch (l.kind) {
    case "draw":
      return t.draw;
    case "recycle":
      return t.recycle;
    case "homeLow":
      return t.homeLow(label(l.card));
    case "home":
      return l.flips ? t.homeFlip(label(l.card)) : t.home(label(l.card));
    case "kingEmpty":
      return l.flips
        ? t.kingEmptyFlip(label(l.card))
        : t.kingEmpty(label(l.card));
    case "flip":
      return t.flip(label(l.card), label(l.onto));
    case "empty":
      return t.empty(label(l.card), label(l.onto));
    case "free":
      return t.free(label(l.card), label(l.onto), label(l.freed));
    case "waste":
      return t.waste(label(l.card), label(l.onto));
    case "build":
      return t.build(label(l.card), label(l.onto));
  }
}

function pickSeed(mode: Mode): number {
  const list = (seeds as Record<string, number[]>)[mode];
  if (mode === "daily")
    return list[hashSeed(`sol-${todayKey()}`) % list.length];
  const last = store<number>(`gl-sol-last-${mode}`);
  let seed = list[Math.floor(Math.random() * list.length)];
  if (seed === last && list.length > 1)
    seed = list[(list.indexOf(seed) + 1) % list.length];
  store(`gl-sol-last-${mode}`, seed);
  return seed;
}

/**
 * `turn3`: the "Klondike Solitaire Turn 3" page. Only the draw-3 deals (Medium and Hard), with its
 * own saved game so a draw-1 game from the main page never opens here (and the other way round).
 */
export function Solitaire({ locale, turn3 = false }: { locale: Locale; turn3?: boolean }) {
  const c = chrome(locale);
  const SAVE = turn3 ? "gl-sol-save-t3" : SAVE_MAIN;
  const t = solStrings[locale];
  const [mode, setMode] = useState<Mode>("easy");
  const [seed, setSeed] = useState(0);
  const [state, setState] = useState<State | null>(null);
  const [history, setHistory] = useState<State[]>([]);
  const [moves, setMoves] = useState(0);
  const [score, setScore] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [status, setStatus] = useState<"ready" | "playing" | "won">("ready");
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.start);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [dailyDone, setDailyDone] = useState(false);
  const [hintCards, setHintCards] = useState<number[]>([]);
  const [finishing, setFinishing] = useState(false);
  // "Teach me": Hops' explanation, shown until the next move
  const [lesson, setLesson] = useState<string | null>(null);
  const stateRef = useRef<State | null>(null);
  useEffect(() => {
    stateRef.current = state;
  }, [state]);
  const wrap = useRef<HTMLDivElement>(null);
  const size = useTableSize(wrap, !!state);
  const stage = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const { classic, toggle: toggleClassic, cascade, live: classicLive } = useClassicCards("solitaire");
  // where the foundations are, for the classic win cascade
  const table = useRef<{ piles: BoardPile[]; cw: number; ch: number }>({ piles: [], cw: 0, ch: 0 });
  const day = useRef<string | null>(null);

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);
  const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];

  const begin = useCallback(
    (m: Mode) => {
      const sd = pickSeed(m);
      const draw = m === "easy" || m === "daily" ? 1 : 3;
      day.current = m === "daily" ? todayKey() : null;
      setMode(m);
      setSeed(sd);
      setState(deal(sd, draw));
      setHistory([]);
      setMoves(0);
      setScore(0);
      setElapsed(0);
      setStatus("ready");
      setEnd(null);
      cascade.current?.clear();
      setFinishing(false);
      setLesson(null);
      say("idle", m === "daily" ? c.dailyTitle(dailyNumber()) : t.hop.start);
    },
    [c, t.hop.start, say, cascade],
  );

  // restore a saved game, or deal a fresh one
  useEffect(() => {
    const p = loadProfile();
    setProfile(p);
    setDailyDone(
      p.dailyLast === todayKey() && !!store(`gl-sol-daily-${todayKey()}`),
    );
    const sv = store<Save>(SAVE);
    const deep = turn3 ? false : takeDailyLink();
    if (turn3) {
      if (sv && (sv.mode === "medium" || sv.mode === "hard")) {
        setMode(sv.mode);
        setSeed(sv.seed);
        day.current = null;
        setState(sv.state);
        setHistory(sv.history.slice(-60));
        setMoves(sv.moves);
        setScore(sv.score);
        setElapsed(sv.elapsed);
        setStatus(sv.moves ? "playing" : "ready");
      } else begin("medium");
    } else if (sv && (!deep || sv.mode === "daily") && (sv.mode !== "daily" || sv.day === todayKey())) {
      setMode(sv.mode);
      setSeed(sv.seed);
      day.current = sv.day;
      setState(sv.state);
      setHistory(sv.history.slice(-60));
      setMoves(sv.moves);
      setScore(sv.score);
      setElapsed(sv.elapsed);
      setStatus(sv.moves ? "playing" : "ready");
    } else begin(deep ? "daily" : "easy");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // size the table to the space we have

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
      history: history.slice(-60),
      moves,
      score,
      elapsed,
    });
  }, [state, history, moves, score, elapsed, mode, seed, status, SAVE]);

  const finish = useCallback(
    (final: State, fMoves: number, fScore: number) => {
      setStatus("won");
      store(SAVE, null);
      const time = Math.max(1, elapsed);
      const bonus = Math.max(0, Math.round((PAR[mode] * 2 - time) * 2));
      const total = (fScore + 300 + bonus) * MULT[mode];
      const stars =
        time <= PAR[mode] && fMoves <= 140 ? 3 : time <= PAR[mode] * 2 ? 2 : 1;
      const key = `gl-sol-best-${mode}`;
      const prev = store<number>(key);
      const newBest = prev === null || time < prev;
      if (newBest) store(key, time);
      if (mode === "daily") store(`gl-sol-daily-${todayKey()}`, 1);
      const p = profile ?? loadProfile();
      const r = recordGame(p, {
        won: true,
        score: total,
        difficulty: `solitaire-${mode === "daily" ? "medium" : mode}`,
        daily: mode === "daily" ? todayKey() : null,
        secs: time,
      });
      setProfile({ ...p });
      if (mode === "daily") setDailyDone(true);
      say("win", "Ribbit! 🎉");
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
              onClick: () => begin(mode === "daily" ? "easy" : mode),
            },
          }),
      });
      void final;
    },
    [elapsed, mode, profile, say, t, c, locale, begin, cascade, classicLive, SAVE],
  );

  /** Make a move: updates history, score, sounds and Hops. */
  const play = useCallback(
    (m: Move) => {
      if (!state || status === "won") return false;
      unlock();
      // the lesson was about this position; once you move, Hops stops talking about it
      if (lesson) say("idle", t.hop.start);
      const applied = apply(state, m);
      const next = applied.s;
      const flipped = applied.flipped;
      let gain = 0;
      // Easy and the Daily send cards home by themselves once they can't be needed any more
      if (
        (mode === "easy" || mode === "daily") &&
        !("draw" in m && !state.stock.length)
      ) {
        const before = next.found.reduce((a, p) => a + p.length, 0);
        safeAuto(next);
        gain += (next.found.reduce((a, p) => a + p.length, 0) - before) * 10;
      }
      if ("draw" in m) {
        if (!state.stock.length) gain = state.draw === 1 ? -20 : 0;
        sfx.tap();
      } else {
        if (m.to.k === "found") {
          gain += 10;
          sfx.pop();
          haptic(8);
          if (Math.random() < 0.35) say("happy", pick(t.hop.nice));
        } else {
          if (m.from.k === "waste") gain += 5;
          if (m.from.k === "found") gain -= 15;
          sfx.tap();
          haptic(4);
        }
        if (flipped !== null) {
          gain += 5;
          if (Math.random() < 0.3) say("think", pick(t.hop.flip));
        }
      }
      const nMoves = moves + 1;
      const nScore = Math.max(0, score + gain);
      setHistory((h) => [...h.slice(-59), state]);
      setState(next);
      setMoves(nMoves);
      setScore(nScore);
      setLesson(null);
      if (status === "ready") setStatus("playing");
      if (won(next)) finish(next, nMoves, nScore);
      else if (canAutoFinish(next) && !canAutoFinish(state))
        say("happy", t.hop.finish);
      return true;
    },
    [state, status, moves, score, finish, say, t.hop, mode, lesson],
  );

  // auto-finish: send every card home, one at a time
  useEffect(() => {
    if (!finishing || !state || status === "won") return;
    const id = setTimeout(() => {
      let best: Move | null = null;
      let low = 99;
      state.tab.forEach((p, i) => {
        if (!p.length) return;
        const top = p[p.length - 1];
        const f = foundationFor(state, top);
        if (f >= 0 && rankOf(top) < low) {
          low = rankOf(top);
          best = { from: { k: "tab", i }, to: { k: "found", i: f }, n: 1 };
        }
      });
      if (best) play(best);
      else setFinishing(false);
    }, 90);
    return () => clearTimeout(id);
  }, [finishing, state, status, play]);

  const undo = () => {
    if (!history.length || status === "won") return;
    setState(history[history.length - 1]);
    setHistory((h) => h.slice(0, -1));
    setMoves((m) => m + 1);
    setScore((x) => Math.max(0, x - 5));
    setLesson(null);
    sfx.unflag();
  };

  // "Teach me" asks the solver (in a background worker) for a move that keeps the deal
  // winnable, then Hops highlights it and explains why it's a good move.
  const hintWorker = useRef<Worker | null>(null);
  const hintId = useRef(0);
  useEffect(() => () => hintWorker.current?.terminate(), []);
  const teach = () => {
    if (!state || status === "won") return;
    if (!hintWorker.current)
      hintWorker.current = new Worker(
        new URL("./hint.worker.ts", import.meta.url),
      );
    const id = ++hintId.current;
    const asked = state;
    say("think", t.hop.thinking);
    hintWorker.current.onmessage = (
      e: MessageEvent<{ id: number; res: Move | "lost" | null }>,
    ) => {
      if (e.data.id !== hintId.current || stateRef.current !== asked) return;
      const m = e.data.res;
      if (m === "lost") {
        setLesson(t.hop.lost);
        return say("nervous", t.hop.lost);
      }
      if (!m) return;
      const text = explain(t.teach, asked, m);
      setLesson(text);
      say("think", text);
      if ("draw" in m)
        return setHintCards(
          asked.stock.length
            ? [asked.stock[asked.stock.length - 1]]
            : asked.waste.slice(-1),
        );
      const src =
        m.from.k === "tab"
          ? asked.tab[m.from.i].slice(-m.n)
          : m.from.k === "waste"
            ? asked.waste.slice(-1)
            : asked.found[m.from.i].slice(-1);
      const dst =
        m.to.k === "tab"
          ? asked.tab[m.to.i].slice(-1)
          : asked.found[m.to.i].slice(-1);
      setHintCards([...src, ...dst]);
    };
    hintWorker.current.postMessage({ id, state });
  };

  // ---- table geometry ----
  const geo = useMemo(() => {
    const W = Math.max(280, size.w);
    const phone = W < 520;
    const gap = Math.max(4, Math.round(W * 0.014));
    const pad = phone ? 2 : 8;
    let cw = (W - pad * 2 - gap * 6) / 7;
    // keep the whole table on screen
    const availH = Math.max(380, size.avail - (phone ? 300 : 280));
    cw = Math.min(cw, availH / (1.4 * 4.4), 104);
    const ch = Math.round(cw * 1.4);
    cw = Math.round(cw);
    const width = cw * 7 + gap * 6 + pad * 2;
    const height = Math.round(Math.max(ch * 4.4, Math.min(availH, ch * 5.1)));
    return { cw, ch, gap, pad, width, height };
  }, [size]);

  const piles: BoardPile[] = useMemo(() => {
    if (!state) return [];
    const { cw, ch, gap, pad, height } = geo;
    const x = (i: number) => pad + i * (cw + gap);
    const tabY = pad + ch + Math.round(gap * 2.5);
    const out: BoardPile[] = [
      {
        key: "stock",
        x: x(0),
        y: pad,
        cards: state.stock.map((id) => ({ id, up: false })),
        slot: state.waste.length ? "recycle" : "stock",
        slotLabel: state.waste.length ? (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-label={t.recycle}
          >
            <path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5" />
          </svg>
        ) : (
          ""
        ),
      },
      {
        key: "waste",
        x: x(1),
        y: pad,
        cards: state.waste.map((id) => ({ id, up: true })),
        fanX: state.draw === 3 ? Math.round(cw * 0.3) : 0,
        fanLast: 3,
        slot: "none",
      },
      ...state.found.map((p, i) => ({
        key: `found${i}`,
        x: x(3 + i),
        y: pad,
        cards: p.map((id) => ({ id, up: true })),
        slot: "foundation" as const,
        slotLabel: "A",
      })),
      ...state.tab.map((p, i) => ({
        key: `tab${i}`,
        x: x(i),
        y: tabY,
        cards: p.map((id) => ({ id, up: state.up[id] })),
        downStep: Math.round(ch * 0.11),
        upStep: Math.round(ch * 0.27),
        maxBottom: height - 2,
        slot: "empty" as const,
        slotLabel: "K",
      })),
    ];
    return out;
  }, [state, geo, t.recycle]);

  useEffect(() => {
    table.current = { piles, cw: geo.cw, ch: geo.ch };
  }, [piles, geo]);

  const canPick = useCallback(
    (key: string, index: number) => {
      if (!state || status === "won") return false;
      const p = parseKey(key);
      if (p.k === "stock") return false;
      return !!pickable(state, p, index);
    },
    [state, status],
  );

  const onTap = useCallback(
    (key: string, index: number) => {
      if (!state || status === "won") return;
      const p = parseKey(key);
      if (p.k === "stock") {
        if (state.stock.length || state.waste.length) play({ draw: true });
        return;
      }
      if (index < 0) return;
      const to = bestTarget(state, p, index);
      const cards = pickable(state, p, index);
      if (to && cards) play({ from: p, to, n: cards.length });
      else if (cards) {
        sfx.unflag();
        haptic(12);
      }
    },
    [state, status, play],
  );

  const onDrop = useCallback(
    (from: string, index: number, to: string) => {
      if (!state) return false;
      const f = parseKey(from);
      const tt = parseKey(to);
      if (!canMove(state, f, index, tt)) return false;
      const cards = pickable(state, f, index)!;
      return play({ from: f, to: tt, n: cards.length });
    },
    [state, play],
  );

  if (!state) return <div style={{ minHeight: 520 }} />;

  const homeCount = state.found.reduce((a, p) => a + p.length, 0);
  const modes = turn3
    ? [
        { id: "medium", label: c.medium },
        { id: "hard", label: c.hard },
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
      progress={Math.round((homeCount / 52) * 100)}
      end={end}
      lesson={lesson}
      teach={{ onClick: teach, disabled: status === "won" }}
      help={`${t.help} ${mode === "easy" || mode === "daily" ? t.draw1 : t.draw3}.`}
      coach={{ id: "solitaire", title: t.coachTitle, steps: t.coach, ok: t.ok }}
      below={
        <div className={sh.controls}>
          <button
            type="button"
            className={sh.btn}
            onClick={undo}
            disabled={!history.length || status === "won"}
          >
            ↶ {t.undo}
          </button>
                    {canAutoFinish(state) && status !== "won" ? (
            <button
              type="button"
              className={`${sh.btn} ${s.finish}`}
              onClick={() => setFinishing(true)}
              disabled={finishing}
            >
              ✨ {t.autoFinish}
            </button>
          ) : (
            <button
              type="button"
              className={sh.btn}
              onClick={() => begin(mode)}
            >
              {c.newGame}
            </button>
          )}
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
            ariaLabel="Solitaire"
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

export { pileKey };
