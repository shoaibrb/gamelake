"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { useTableSize } from "../cards/useTableSize";
import { Cascade, ClassicFelt, celebrate, useClassicCards } from "../cards/Cascade";
import { CardBoard, SuitIcon, type BoardPile } from "../cards/CardBoard";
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
import { label } from "../cards/cards";
import {
  apply,
  bestTarget,
  canMove,
  deal,
  freeCells,
  key,
  lessonFor,
  pickable,
  won,
  type Move,
  type Pile,
  type State,
} from "./engine";
import deals from "./deals.json";
import { fcStrings, type FcStrings } from "./strings";
import { solStrings } from "../solitaire/strings";
import { takeDailyLink } from "../shared/dailies";

type Mode = "easy" | "medium" | "hard" | "daily";
const MULT: Record<Mode, number> = { easy: 1, medium: 2, hard: 3, daily: 2 };
const SAVE = "gl-fc-save";

const parseKey = (k: string): Pile => ({
  k: k.replace(/\d+$/, "") as Pile["k"],
  i: Number(k.replace(/^\D+/, "")),
});

function pickDeal(m: Mode): number {
  const d = deals as Record<string, number[]>;
  if (m === "daily")
    return d.medium[hashSeed(`fc-${todayKey()}`) % d.medium.length];
  const list = d[m];
  return list[Math.floor(Math.random() * list.length)];
}

/** Hop's "Teach me" explanation for a move, in the player's language. */
function explain(t: FcStrings["teach"], s: State, m: Move): string {
  const l = lessonFor(s, m);
  const c = label(l.card);
  switch (l.kind) {
    case "home":
      return l.low ? t.homeLow(c) : t.home(c);
    case "dig":
      if (l.to === "tab") return t.digTab(c, label(l.onto!), label(l.target));
      if (l.to === "empty") return t.digEmpty(c, label(l.target));
      return (
        t.digCell(c, label(l.target)) + (l.lastCell ? t.lastCell : t.keepCell)
      );
    case "cell":
      return t.cell(c) + (l.lastCell ? t.lastCell : t.keepCell);
    case "fromCell":
      return t.fromCell(c);
    case "emptyCol":
      return t.emptyCol(c, label(l.onto));
    case "king":
      return t.king(c);
    case "intoEmpty":
      return t.intoEmpty(c);
    case "build":
      return t.build(c, label(l.onto));
  }
}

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

export function FreeCell({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const t = fcStrings[locale];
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
  // "Teach me": Hop's explanation, shown until the next move
  const [lesson, setLesson] = useState<string | null>(null);
  const stateRef = useRef<State | null>(null);
  useEffect(() => {
    stateRef.current = state;
  }, [state]);
  const wrap = useRef<HTMLDivElement>(null);
  const size = useTableSize(wrap, !!state);
  const stage = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const { classic, toggle: toggleClassic, cascade, live: classicLive } = useClassicCards("freecell");
  // where the foundations are, for the classic win cascade
  const table = useRef<{ piles: BoardPile[]; cw: number; ch: number }>({ piles: [], cw: 0, ch: 0 });
  const day = useRef<string | null>(null);

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  const begin = useCallback(
    (m: Mode) => {
      const sd = pickDeal(m);
      day.current = m === "daily" ? todayKey() : null;
      setMode(m);
      setSeed(sd);
      setState(deal(sd));
      setHistory([]);
      setMoves(0);
      setScore(0);
      setElapsed(0);
      setStatus("ready");
      setEnd(null);
      cascade.current?.clear();
      setLesson(null);
      say(
        "idle",
        m === "daily"
          ? c.dailyTitle(dailyNumber())
          : `${t.dealNo(sd)} · ${t.hop.start}`,
      );
    },
    [c, t, say, cascade],
  );

  useEffect(() => {
    const p = loadProfile();
    setProfile(p);
    setDailyDone(!!store(`gl-fc-daily-${todayKey()}`));
    const sv = store<Save>(SAVE);
    const deep = takeDailyLink();
    if (sv && (!deep || sv.mode === "daily") && (sv.mode !== "daily" || sv.day === todayKey())) {
      setMode(sv.mode);
      setSeed(sv.seed);
      day.current = sv.day;
      setState(sv.state);
      setHistory(sv.history.slice(-40));
      setMoves(sv.moves);
      setScore(sv.score);
      setElapsed(sv.elapsed);
      setStatus(sv.moves ? "playing" : "ready");
    } else begin(deep ? "daily" : "easy");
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
  }, [state, history, moves, score, elapsed, mode, seed, status]);

  const finish = useCallback(
    (fMoves: number, fScore: number) => {
      setStatus("won");
      store(SAVE, null);
      const time = Math.max(1, elapsed);
      const par = { easy: 240, medium: 360, hard: 480, daily: 360 }[mode];
      const total =
        (fScore + 500 + Math.max(0, (par * 2 - time) * 2)) * MULT[mode];
      const stars = time <= par && fMoves <= 120 ? 3 : time <= par * 2 ? 2 : 1;
      const key = `gl-fc-best-${mode}`;
      const prev = store<number>(key);
      const newBest = prev === null || time < prev;
      if (newBest) store(key, time);
      if (mode === "daily") {
        store(`gl-fc-daily-${todayKey()}`, 1);
        setDailyDone(true);
      }
      const p = profile ?? loadProfile();
      const r = recordGame(p, {
        won: true,
        score: total,
        difficulty: `freecell-${mode === "daily" ? "medium" : mode}`,
        daily: mode === "daily" ? todayKey() : null,
      });
      setProfile({ ...p });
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
    },
    [elapsed, mode, profile, say, t, c, locale, begin, cascade, classicLive],
  );

  const play = useCallback(
    (from: Pile, idx: number, to: Pile) => {
      if (!state || status === "won") return false;
      if (!canMove(state, from, idx, to)) return false;
      unlock();
      // the lesson was about this position; once you move, Hop stops talking about it
      if (lesson) say("idle", t.hop.start);
      const before = state.found.reduce((a, p) => a + p.length, 0);
      const { s: next } = apply(state, from, idx, to);
      const homeNow = next.found.reduce((a, p) => a + p.length, 0) - before;
      const nMoves = moves + 1;
      const nScore = score + homeNow * 10;
      setHistory((h) => [...h.slice(-59), state]);
      setState(next);
      setMoves(nMoves);
      setScore(nScore);
      setLesson(null);
      if (status === "ready") setStatus("playing");
      if (homeNow) {
        sfx.pop();
        haptic(8);
        if (Math.random() < 0.3)
          say(
            "happy",
            t.hop.home[Math.floor(Math.random() * t.hop.home.length)],
          );
      } else {
        sfx.tap();
        haptic(4);
        if (to.k === "cell" && freeCells(next) === 0)
          say("nervous", t.hop.tight);
      }
      if (won(next)) finish(nMoves, nScore);
      return true;
    },
    [state, status, moves, score, finish, say, t.hop, lesson],
  );

  const undo = () => {
    if (!history.length || status === "won") return;
    setState(history[history.length - 1]);
    setHistory((h) => h.slice(0, -1));
    setMoves((m) => m + 1);
    setLesson(null);
    sfx.unflag();
  };

  // "Teach me": a background worker picks the move a careful player would make
  // (checked by the solver so the deal stays winnable), then Hop shows it and says why.
  const teachWorker = useRef<Worker | null>(null);
  const teachId = useRef(0);
  useEffect(() => () => teachWorker.current?.terminate(), []);
  const teach = () => {
    if (!state || status === "won") return;
    if (!teachWorker.current)
      teachWorker.current = new Worker(
        new URL("./teach.worker.ts", import.meta.url),
      );
    const id = ++teachId.current;
    const asked = state;
    say("think", t.hop.thinking);
    teachWorker.current.onmessage = (
      e: MessageEvent<{ id: number; res: Move | null }>,
    ) => {
      if (e.data.id !== teachId.current || stateRef.current !== asked) return;
      const m = e.data.res;
      if (!m) {
        setLesson(t.hop.stuck);
        return say("nervous", t.hop.stuck);
      }
      const text = explain(t.teach, asked, m);
      const src =
        m.from.k === "cell"
          ? [asked.cells[m.from.i]!]
          : asked.tab[m.from.i].slice(m.idx);
      const dst =
        m.to.k === "tab"
          ? asked.tab[m.to.i].slice(-1)
          : m.to.k === "found"
            ? asked.found[m.to.i].slice(-1)
            : [];
      setHintCards([...src, ...dst]);
      setLesson(text);
      say("think", text);
    };
    teachWorker.current.postMessage({
      id,
      state,
      seen: history.slice(-60).map(key),
    });
  };

  // ---- geometry: eight columns ----
  const geo = useMemo(() => {
    const W = Math.max(280, size.w);
    const phone = W < 520;
    const gap = phone ? 4 : Math.max(5, Math.round(W * 0.012));
    const pad = phone ? 1 : 6;
    let cw = (W - pad * 2 - gap * 7) / 8;
    const availH = Math.max(400, size.avail - (phone ? 290 : 270));
    cw = Math.min(cw, availH / (1.4 * 5.2), 96);
    const ch = Math.round(cw * 1.4);
    cw = Math.round(cw);
    const width = cw * 8 + gap * 7 + pad * 2;
    const height = Math.round(Math.max(ch * 5.2, Math.min(availH, ch * 6.4)));
    return { cw, ch, gap, pad, width, height };
  }, [size]);

  const piles: BoardPile[] = useMemo(() => {
    if (!state) return [];
    const { cw, ch, gap, pad, height } = geo;
    const x = (i: number) => pad + i * (cw + gap);
    const tabY = pad + ch + Math.round(gap * 3);
    return [
      ...state.cells.map((cc, i) => ({
        key: `cell${i}`,
        x: x(i),
        y: pad,
        cards: cc === null ? [] : [{ id: cc, up: true }],
        slot: "empty" as const,
        slotLabel: "",
      })),
      ...state.found.map((p, i) => ({
        key: `found${i}`,
        x: x(4 + i),
        y: pad,
        cards: p.map((id) => ({ id, up: true })),
        slot: "foundation" as const,
        slotLabel: <SuitIcon suit={i} />,
      })),
      ...state.tab.map((p, i) => ({
        key: `tab${i}`,
        x: x(i),
        y: tabY,
        cards: p.map((id) => ({ id, up: true })),
        upStep: Math.round(ch * 0.27),
        maxBottom: height - 2,
        slot: "empty" as const,
      })),
    ];
  }, [state, geo]);

  useEffect(() => {
    table.current = { piles, cw: geo.cw, ch: geo.ch };
  }, [piles, geo]);

  const canPick = useCallback(
    (key: string, index: number) =>
      !!state && status !== "won" && !!pickable(state, parseKey(key), index),
    [state, status],
  );

  const onTap = useCallback(
    (key: string, index: number) => {
      if (!state || status === "won" || index < 0) return;
      const from = parseKey(key);
      const to = bestTarget(state, from, index);
      if (to) play(from, index, to);
      else if (pickable(state, from, index)) {
        sfx.unflag();
        haptic(12);
      }
    },
    [state, status, play],
  );

  const onDrop = useCallback(
    (from: string, index: number, to: string) =>
      play(parseKey(from), index, parseKey(to)),
    [play],
  );

  if (!state) return <div style={{ minHeight: 520 }} />;

  const modes = [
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
      progress={Math.round(
        (state.found.reduce((a, p) => a + p.length, 0) / 52) * 100,
      )}
      end={end}
      lesson={lesson}
      help={`${t.help} ${t.dealNo(seed)}.`}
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
            className={`${sh.btn} ${s.teach}`}
            onClick={teach}
            disabled={status === "won"}
          >
            💡 {c.teachBtn}
          </button>
          <button type="button" className={sh.btn} onClick={() => begin(mode)}>
            {c.newGame}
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
            ariaLabel="FreeCell"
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
