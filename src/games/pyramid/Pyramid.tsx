"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import { useTableSize } from "../cards/useTableSize";
import { Cascade, ClassicFelt, celebrate, useClassicCards } from "../cards/Cascade";
import { CardBoard, type BoardPile, type CardMark } from "../cards/CardBoard";
import { label, mulberry32, type Card } from "../cards/cards";
import { dailyNumber, hashSeed, todayKey } from "../minesweeper/engine";
import { ClockIcon, GameShell, Stat, StarIcon, type EndCard } from "../shared/GameShell";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import sh from "../shared/shell.module.css";
import { SponsorBoardMark } from "../shared/SponsorMark";
import { takeDailyLink } from "../shared/dailies";
import s from "./pyramid.module.css";
import {
  ROWS,
  SIZE,
  apply,
  canPair,
  canRedeal,
  cardAt,
  deal,
  exposed,
  lessonFor,
  open,
  playable,
  pyramidLeft,
  redealsLeft,
  stuck,
  value,
  won,
  type Level,
  type Loc,
  type Move,
  type State,
} from "./engine";
import deals from "./deals.json";
import { pyrStrings, type PyrStrings } from "./strings";

type Mode = "easy" | "medium" | "hard" | "daily";
const LEVEL: Record<Mode, Level> = { easy: "easy", medium: "medium", hard: "hard", daily: "medium" };
const MULT: Record<Mode, number> = { easy: 1, medium: 2, hard: 3, daily: 2 };
const SAVE = "gl-pyr-save";
/** First day of the Daily Pyramid: the rotation through the daily deals counts from here. */
const DAILY_FROM = "2026-11-05";

const dailyFlag = (day: string) => `gl-pyr-daily-${day}`;

/** Today's deal: every deal in the daily list once per round, in a new shuffled order each round. */
export function dailyDeal(day: string): number {
  const list = (deals as Record<string, number[]>).daily;
  const n = list.length;
  const [y, m, d] = day.split("-").map(Number);
  const [fy, fm, fd] = DAILY_FROM.split("-").map(Number);
  const idx = Math.max(0, Math.round((Date.UTC(y, m - 1, d) - Date.UTC(fy, fm - 1, fd)) / 86_400_000));
  const order = (r: number) => {
    const a = list.map((_, i) => i);
    const rand = mulberry32(hashSeed(`pyramid-round-${r}`));
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const round = Math.floor(idx / n);
  const cur = order(round);
  // never the same deal two days running across a round change
  if (round > 0 && cur[0] === order(round - 1)[n - 1]) [cur[0], cur[1]] = [cur[1], cur[0]];
  return list[cur[idx % n]];
}

function pickDeal(m: Mode, day: string): number {
  if (m === "daily") return dailyDeal(day);
  const list = (deals as Record<string, number[]>)[m];
  return list[Math.floor(Math.random() * list.length)];
}

/** Hops' "Teach me" explanation for a move, in the player's language. */
function explain(t: PyrStrings["teach"], st: State, m: Move): string {
  const l = lessonFor(st, m);
  const list = (cs: Card[]) => cs.map(label).join(t.and);
  switch (l.kind) {
    case "king":
      return (l.from === "w" ? t.kingWaste(label(l.card)) : t.king(label(l.card))) + (l.frees.length ? t.frees(list(l.frees)) : "");
    case "pair": {
      const a = label(l.a);
      const b = label(l.b);
      if (l.peak) return t.peak(a, b);
      if (l.frees.length) return t.pairFrees(a, b, list(l.frees));
      return l.bottom ? t.pairBottom(a, b) : t.pair(a, b);
    }
    case "waste":
      return (l.last ? t.wasteLast(label(l.a), label(l.b)) : t.waste(label(l.a), label(l.b))) + (l.frees.length ? t.frees(list(l.frees)) : "");
    case "draw":
      return l.why === "save" ? t.drawSave : t.draw;
    case "redeal":
      return l.left < 0 ? t.redealFree : l.left === 0 ? t.redealLast : t.redeal(l.left);
  }
}

/** The cards a move uses, for the hint flash. */
function moveCards(st: State, m: Move): Card[] {
  if (m.k === "draw") return st.stock.length ? [st.stock[st.stock.length - 1]] : [];
  if (m.k === "redeal") return st.waste.length ? [st.waste[st.waste.length - 1]] : [];
  return [cardAt(st, m.a), m.b === null ? null : cardAt(st, m.b)].filter((c): c is Card => c !== null);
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

const fmt = (sec: number) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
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

/** Board pile key → the playable spot it stands for (only the top of the waste plays). */
function locOf(st: State, key: string, index: number): Loc | null {
  if (key === "w") return index === st.waste.length - 1 ? "w" : null;
  if (key[0] === "p") return Number(key.slice(1));
  return null;
}

export function Pyramid({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const t = pyrStrings[locale];
  const [mode, setMode] = useState<Mode>("easy");
  const [seed, setSeed] = useState(0);
  const [state, setState] = useState<State | null>(null);
  const [history, setHistory] = useState<State[]>([]);
  const [moves, setMoves] = useState(0);
  const [score, setScore] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [status, setStatus] = useState<"ready" | "playing" | "won" | "lost">("ready");
  const [sel, setSel] = useState<Loc | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.start);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [dailyDone, setDailyDone] = useState(false);
  const [hintCards, setHintCards] = useState<Card[]>([]);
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
  const { classic, toggle: toggleClassic, cascade, live: classicLive } = useClassicCards("pyramid");
  const table = useRef<{ piles: BoardPile[]; cw: number; ch: number }>({ piles: [], cw: 0, ch: 0 });
  const day = useRef<string | null>(null);

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  const begin = useCallback(
    (m: Mode, sd?: number) => {
      const today = todayKey();
      const pick = sd ?? pickDeal(m, today);
      day.current = m === "daily" ? today : null;
      setMode(m);
      setSeed(pick);
      setState(deal(pick, LEVEL[m]));
      setHistory([]);
      setMoves(0);
      setScore(0);
      setElapsed(0);
      setStatus("ready");
      setSel(null);
      setEnd(null);
      setHintCards([]);
      setLesson(null);
      cascade.current?.clear();
      say("idle", m === "daily" ? c.dailyTitle(dailyNumber()) : t.hop.start);
    },
    [c, t, say, cascade],
  );

  useEffect(() => {
    setProfile(loadProfile());
    setDailyDone(!!store(dailyFlag(todayKey())));
    const sv = store<Save>(SAVE);
    const deep = takeDailyLink();
    if (sv?.state && (!deep || sv.mode === "daily") && (sv.mode !== "daily" || sv.day === todayKey())) {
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

  useEffect(() => {
    if (status !== "playing") return;
    const id = setInterval(() => !document.hidden && setElapsed((e) => e + 1), 1000);
    return () => clearInterval(id);
  }, [status]);

  useEffect(() => {
    if (!state || status === "won") return;
    store<Save>(SAVE, { mode, seed, day: day.current, state, history: history.slice(-60), moves, score, elapsed });
  }, [state, history, moves, score, elapsed, mode, seed, status]);

  const finish = useCallback(
    (fin: State, fMoves: number, fScore: number) => {
      setStatus("won");
      store(SAVE, null);
      const time = Math.max(1, elapsed);
      const par = { easy: 150, medium: 240, hard: 300, daily: 240 }[mode];
      // redeals you didn't need are worth points on Medium and Hard
      const spare = fin.max < 0 ? 0 : (fin.max - fin.redeals) * 150;
      const total = (fScore + 500 + spare + Math.max(0, (par * 2 - time) * 2)) * MULT[mode];
      const stars = fin.redeals === 0 ? 3 : fin.redeals === 1 ? 2 : 1;
      const key = `gl-pyr-best-${mode}`;
      const prev = store<number>(key);
      const newBest = prev === null || time < prev;
      if (newBest) store(key, time);
      if (mode === "daily") {
        store(dailyFlag(todayKey()), 1);
        setDailyDone(true);
      }
      const p = profile ?? loadProfile();
      const r = recordGame(p, {
        won: true,
        score: total,
        difficulty: `pyramid-${mode === "daily" ? "medium" : mode}`,
        daily: mode === "daily" ? todayKey() : null,
      });
      setProfile({ ...p });
      say("win", t.hop.nice[0]);
      celebrate({
        classic: classicLive.current,
        cascade: cascade.current,
        table: () => ({ board: wrap.current?.querySelector<HTMLElement>('[role="group"]') ?? null, ...table.current }),
        cheer: () => {
          sfx.win();
          haptic([20, 40, 20, 40, 60]);
        },
        lake: () => particles.current?.fireworks(),
        show: () =>
          setEnd({
            result: "won",
            title: t.cleared,
            body: t.clearedBody,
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
            primary: { label: c.playAgain, onClick: () => begin(mode === "daily" ? "easy" : mode) },
          }),
      });
    },
    [elapsed, mode, profile, say, t, c, locale, begin, cascade, classicLive],
  );

  const undo = useCallback(() => {
    if (!history.length || status === "won") return;
    setState(history[history.length - 1]);
    setHistory((h) => h.slice(0, -1));
    setMoves((m) => m + 1);
    setSel(null);
    setLesson(null);
    setHintCards([]);
    setEnd(null);
    if (status === "lost") setStatus("playing");
    sfx.unflag();
  }, [history, status]);

  const outOfMoves = useCallback(
    (fin: State, fMoves: number, fScore: number) => {
      setStatus("lost");
      const p = profile ?? loadProfile();
      const r = recordGame(p, { won: false, score: 0, difficulty: `pyramid-${mode === "daily" ? "medium" : mode}`, daily: null });
      setProfile({ ...p });
      sfx.boom();
      haptic([30, 60, 30]);
      say("lost", t.hop.out);
      const left = pyramidLeft(fin);
      setTimeout(
        () =>
          setEnd({
            result: "lost",
            title: t.outTitle,
            body: t.outBody(left),
            cells: [
              { label: c.score, value: fScore.toLocaleString(locale) },
              { label: c.time, value: fmt(Math.max(1, elapsed)) },
              { label: t.moves, value: String(fMoves) },
            ],
            xp: r.xpGained,
            hats: r.newHats,
            leveled: r.leveledUp,
            primary: { label: t.retry, onClick: () => begin(mode, seed) },
            secondary: { label: `↶ ${t.undo}`, onClick: undo },
          }),
        700,
      );
    },
    [profile, mode, say, t, c, locale, elapsed, begin, seed, undo],
  );

  /** Make a move, keep the history, score it, and see whether the game is over. */
  const play = useCallback(
    (m: Move) => {
      const st = stateRef.current;
      if (!st || status === "won" || status === "lost") return false;
      unlock();
      const next = apply(st, m);
      const nMoves = moves + 1;
      let gain = 0;
      if (m.k === "pair") {
        for (const l of [m.a, m.b]) {
          if (l === null) continue;
          // the peak is worth the most; the waste card a little
          gain += l === "w" ? 5 : l === 0 ? 50 : 10;
        }
      }
      const nScore = score + gain;
      setHistory((h) => [...h.slice(-59), st]);
      setState(next);
      setMoves(nMoves);
      setScore(nScore);
      setSel(null);
      setHintCards([]);
      if (lesson) setLesson(null);
      if (status === "ready") setStatus("playing");
      if (m.k === "pair") {
        sfx.pop();
        haptic(8);
        const left = pyramidLeft(next);
        if (left === 1 && next.pyr[0] !== null) say("nervous", t.hop.peak);
        else if (m.b === null) say("happy", t.hop.king[Math.floor(Math.random() * t.hop.king.length)]);
        else if (Math.random() < 0.35) say("happy", t.hop.nice[Math.floor(Math.random() * t.hop.nice.length)]);
        else if (lesson) say("idle", t.hop.start);
      } else {
        sfx.tap();
        haptic(4);
        if (m.k === "redeal" && next.max >= 0 && redealsLeft(next) === 0) say("nervous", t.hop.lastPass);
        else if (lesson) say("idle", t.hop.start);
      }
      if (won(next)) finish(next, nMoves, nScore);
      else if (stuck(next)) outOfMoves(next, nMoves, nScore);
      return true;
    },
    [status, moves, score, lesson, say, t.hop, finish, outOfMoves],
  );

  const tapLoc = useCallback(
    (l: Loc) => {
      const st = stateRef.current;
      if (!st) return;
      if (!playable(st, l)) {
        if (typeof l === "number") say("think", t.hop.covered);
        sfx.unflag();
        haptic(12);
        return;
      }
      const card = cardAt(st, l)!;
      if (value(card) === 13) {
        play({ k: "pair", a: l, b: null });
        return;
      }
      if (sel === null || !playable(st, sel)) {
        setSel(l);
        sfx.tap();
        return;
      }
      if (sel === l) {
        setSel(null);
        return;
      }
      if (canPair(st, sel, l)) {
        play({ k: "pair", a: sel, b: l });
        return;
      }
      // not a 13: say what they make and pick the new card instead
      say("think", t.hop.noMatch(value(cardAt(st, sel)!) + value(card)));
      setSel(l);
      sfx.unflag();
      haptic(10);
    },
    [sel, play, say, t.hop],
  );

  const onTap = useCallback(
    (key: string, index: number) => {
      const st = stateRef.current;
      if (!st || status === "won" || status === "lost") return;
      if (key === "stock") {
        if (st.stock.length) play({ k: "draw" });
        else if (canRedeal(st)) play({ k: "redeal" });
        else {
          sfx.unflag();
          haptic(12);
        }
        return;
      }
      if (index < 0) return;
      const l = locOf(st, key, index);
      if (l !== null) tapLoc(l);
    },
    [status, play, tapLoc],
  );

  const canPick = useCallback(
    (key: string, index: number) => {
      if (!state || status === "won" || status === "lost") return false;
      const l = locOf(state, key, index);
      return l !== null && playable(state, l);
    },
    [state, status],
  );

  const canDrop = useCallback(
    (from: string, index: number, to: string) => {
      if (!state) return false;
      const a = locOf(state, from, index);
      const b = to === "w" ? (state.waste.length ? "w" : null) : locOf(state, to, 0);
      return a !== null && b !== null && canPair(state, a, b);
    },
    [state],
  );

  const onDrop = useCallback(
    (from: string, index: number, to: string) => {
      if (!state || !canDrop(from, index, to)) return false;
      const a = locOf(state, from, index)!;
      const b = to === "w" ? "w" : locOf(state, to, 0)!;
      return play({ k: "pair", a, b });
    },
    [state, canDrop, play],
  );

  // "Teach me": a background worker asks the solver which move keeps the deal winnable, then Hops shows it and says why
  const teachWorker = useRef<Worker | null>(null);
  const teachId = useRef(0);
  useEffect(() => () => teachWorker.current?.terminate(), []);
  const teach = () => {
    if (!state || status === "won" || status === "lost") return;
    if (!teachWorker.current) teachWorker.current = new Worker(new URL("./teach.worker.ts", import.meta.url));
    const id = ++teachId.current;
    const asked = state;
    say("think", t.hop.thinking);
    teachWorker.current.onmessage = (e: MessageEvent<{ id: number; res: Move | "lost" | null }>) => {
      if (e.data.id !== teachId.current || stateRef.current !== asked) return;
      const m = e.data.res;
      if (!m) return;
      if (m === "lost") {
        setLesson(t.hop.lost);
        say("nervous", t.hop.lost);
        return;
      }
      const text = explain(t.teach, asked, m);
      setSel(null);
      setHintCards(moveCards(asked, m));
      setLesson(text);
      say("think", text);
    };
    teachWorker.current.postMessage({ id, state });
  };

  // ---- geometry: a seven-row pyramid, the deck, the pile and the cleared cards below ----
  const geo = useMemo(() => {
    const W = Math.max(280, size.w);
    const phone = W < 520;
    const gap = phone ? 4 : Math.max(6, Math.round(W * 0.012));
    const pad = phone ? 2 : 8;
    let cw = (W - pad * 2 - gap * 6) / 7;
    const availH = Math.max(380, size.avail - (phone ? 300 : 330));
    // pyramid: one card + 6 half-card steps; then a gap and the bottom row
    cw = Math.min(cw, availH / (1.4 * 5.4), 100);
    const ch = Math.round(cw * 1.4);
    cw = Math.round(cw);
    const step = Math.round(ch * 0.5);
    const pyrH = ch + (ROWS - 1) * step;
    const rowY = pad + pyrH + Math.max(gap * 3, Math.round(ch * 0.22));
    const width = cw * 7 + gap * 6 + pad * 2;
    const height = rowY + ch + pad;
    return { cw, ch, gap, pad, step, pyrH, rowY, width, height };
  }, [size]);

  const piles: BoardPile[] = useMemo(() => {
    if (!state) return [];
    const { cw, gap, pad, step, rowY } = geo;
    const col = (i: number) => pad + i * (cw + gap);
    const out: BoardPile[] = [];
    for (let r = 0; r < ROWS; r++)
      for (let i = 0; i <= r; i++) {
        const p = (r * (r + 1)) / 2 + i;
        const card = state.pyr[p];
        out.push({
          key: `p${p}`,
          x: Math.round(pad + ((ROWS - 1 - r) * (cw + gap)) / 2 + i * (cw + gap)),
          y: pad + r * step,
          cards: card === null ? [] : [{ id: card, up: true }],
          slot: "none",
        });
      }
    const canTurn = !state.stock.length && canRedeal(state);
    out.push(
      {
        key: "stock",
        x: col(0),
        y: rowY,
        cards: state.stock.map((id) => ({ id, up: false })),
        slot: canTurn ? "recycle" : "stock",
        slotLabel: canTurn ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-label={t.turnOver}>
            <path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5" />
          </svg>
        ) : state.stock.length ? (
          t.deck
        ) : (
          ""
        ),
      },
      {
        key: "w",
        x: col(1),
        y: rowY,
        cards: state.waste.map((id) => ({ id, up: true })),
        slot: "empty",
        slotLabel: "",
      },
      {
        // the cleared cards; Classic look's win cascade launches from here
        key: "done",
        x: col(6),
        y: rowY,
        cards: state.gone.map((id) => ({ id, up: true })),
        slot: "foundation",
        slotLabel: "13",
      },
    );
    return out;
  }, [state, geo, t.turnOver, t.deck]);

  useEffect(() => {
    table.current = { piles, cw: geo.cw, ch: geo.ch };
  }, [piles, geo]);

  // covered cards dim; the picked card lifts; on Easy its partners glow
  const marks = useMemo(() => {
    const m = new Map<Card, CardMark>();
    if (!state) return m;
    for (let p = 0; p < SIZE; p++) if (state.pyr[p] !== null && !exposed(state, p)) m.set(state.pyr[p]!, "dim");
    if (sel !== null && playable(state, sel)) {
      m.set(cardAt(state, sel)!, "selected");
      if (mode === "easy") for (const l of open(state)) if (l !== sel && canPair(state, sel, l)) m.set(cardAt(state, l)!, "glow");
    }
    return m;
  }, [state, sel, mode]);

  if (!state) return <div style={{ minHeight: 520 }} />;

  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "daily", label: c.daily, daily: true, done: dailyDone },
  ];
  const left = redealsLeft(state);
  const total = SIZE - pyramidLeft(state);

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
      progress={Math.round((total / SIZE) * 100)}
      end={end}
      lesson={lesson}
      teach={{ onClick: teach, disabled: status === "won" || status === "lost" }}
      help={`${t.help} ${t.rule(state.max)}.`}
      below={
        <div className={sh.controls}>
          <button type="button" className={sh.btn} onClick={undo} disabled={!history.length || status === "won"}>
            ↶ {t.undo}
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
          <div className={s.table} style={{ width: geo.width, height: geo.height } as CSSProperties}>
            {/* a sponsor's logo, faint behind the pyramid: it shows more as the pyramid clears */}
            <div className={s.mark} style={{ height: geo.pad + geo.pyrH }}>
              <SponsorBoardMark locale={locale} size={0.55} opacity={0.2} />
            </div>
            <CardBoard
              width={geo.width}
              height={geo.height}
              cw={geo.cw}
              ch={geo.ch}
              piles={piles}
              canPick={canPick}
              onTap={onTap}
              onDrop={onDrop}
              canDrop={canDrop}
              marks={marks}
              hint={hintCards}
              classic={classic}
              ariaLabel={t.help}
            />
            <span
              className={`${s.badge} ${state.max >= 0 && left === 0 ? s.badgeLast : ""}`}
              style={{ left: geo.pad + geo.cw - 12, top: geo.rowY - 9 }}
              title={t.rule(state.max)}
              aria-label={t.rule(state.max)}
            >
              ↻ {t.left(state.max < 0 ? -1 : left)}
            </span>
          </div>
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
