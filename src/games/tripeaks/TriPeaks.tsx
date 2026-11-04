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
import s from "./tripeaks.module.css";
import {
  ROW_OF,
  SIZE,
  X_OF,
  apply,
  canPlay,
  deal,
  exposed,
  left as cardsLeft,
  lessonFor,
  peaksLeft,
  plays,
  stuck,
  top,
  won,
  type Level,
  type Move,
  type State,
} from "./engine";
import deals from "./deals.json";
import { tpStrings, type TpStrings } from "./strings";

type Mode = "easy" | "medium" | "hard" | "daily";
const LEVEL: Record<Mode, Level> = { easy: "easy", medium: "medium", hard: "hard", daily: "medium" };
const MULT: Record<Mode, number> = { easy: 1, medium: 2, hard: 3, daily: 2 };
const SAVE = "gl-tp-save";
/** First day of the Daily TriPeaks: the rotation through the daily deals counts from here. */
const DAILY_FROM = "2026-11-06";
/** Points: each card in a run is worth 10 more than the last; peak tops and spare stock cards add a bonus. */
const PEAK = 150;
const LAST_PEAK = 500;
const SPARE = 25;

const dailyFlag = (day: string) => `gl-tp-daily-${day}`;

/** Today's deal: every deal in the daily list once per round, in a new shuffled order each round. */
export function dailyDeal(day: string): number {
  const list = (deals as Record<string, number[]>).daily;
  const n = list.length;
  const [y, m, d] = day.split("-").map(Number);
  const [fy, fm, fd] = DAILY_FROM.split("-").map(Number);
  const idx = Math.max(0, Math.round((Date.UTC(y, m - 1, d) - Date.UTC(fy, fm - 1, fd)) / 86_400_000));
  const order = (r: number) => {
    const a = list.map((_, i) => i);
    const rand = mulberry32(hashSeed(`tripeaks-round-${r}`));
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
function explain(t: TpStrings["teach"], st: State, m: Move): string {
  const l = lessonFor(st, m);
  if (l.kind === "draw") return l.why === "save" && l.save !== null ? t.drawSave(label(l.save)) : t.draw(label(l.on));
  const c = label(l.card);
  const on = label(l.on);
  if (l.last) return t.lastPeak(c);
  if (l.peak) return t.peak(c, on);
  if (l.other !== null && l.flips === 0) return t.choose(c, label(l.other), on);
  if (l.flips) return t.flips(c, on, l.flips);
  if (l.chain) return t.chain(c, on, l.chain);
  if (l.wrap) return t.wrap(c, on);
  return t.plain(c, on);
}

/** The cards a move uses, for the hint flash. */
function moveCards(st: State, m: Move): Card[] {
  if (m.k === "draw") return st.stock.length ? [st.stock[st.stock.length - 1]] : [];
  const w = top(st);
  return [st.t[m.p], w].filter((c): c is Card => c !== null);
}

/** One step of the game, so Undo can put the score and the run back too. */
type Snap = { state: State; score: number; run: number; best: number };
type Save = {
  mode: Mode;
  seed: number;
  day: string | null;
  state: State;
  history: Snap[];
  moves: number;
  score: number;
  run: number;
  best: number;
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

export function TriPeaks({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const t = tpStrings[locale];
  const [mode, setMode] = useState<Mode>("easy");
  const [seed, setSeed] = useState(0);
  const [state, setState] = useState<State | null>(null);
  const [history, setHistory] = useState<Snap[]>([]);
  const [moves, setMoves] = useState(0);
  const [score, setScore] = useState(0);
  const [run, setRun] = useState(0);
  const [best, setBest] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [status, setStatus] = useState<"ready" | "playing" | "won" | "lost">("ready");
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.start);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [dailyDone, setDailyDone] = useState(false);
  const [hintCards, setHintCards] = useState<Card[]>([]);
  const [lesson, setLesson] = useState<string | null>(null);
  // a "+points" label rising from the pile
  const [pop, setPop] = useState<{ id: number; text: string; big: boolean } | null>(null);
  const stateRef = useRef<State | null>(null);
  useEffect(() => {
    stateRef.current = state;
  }, [state]);
  const wrap = useRef<HTMLDivElement>(null);
  const size = useTableSize(wrap, !!state);
  const stage = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const { classic, toggle: toggleClassic, cascade, live: classicLive } = useClassicCards("tripeaks");
  const table = useRef<{ piles: BoardPile[]; cw: number; ch: number }>({ piles: [], cw: 0, ch: 0 });
  const day = useRef<string | null>(null);
  const popId = useRef(0);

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
      setRun(0);
      setBest(0);
      setElapsed(0);
      setStatus("ready");
      setEnd(null);
      setHintCards([]);
      setLesson(null);
      setPop(null);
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
      setHistory(sv.history.slice(-80));
      setMoves(sv.moves);
      setScore(sv.score);
      setRun(sv.run);
      setBest(sv.best);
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
    store<Save>(SAVE, { mode, seed, day: day.current, state, history: history.slice(-80), moves, score, run, best, elapsed });
  }, [state, history, moves, score, run, best, elapsed, mode, seed, status]);

  const finish = useCallback(
    (fin: State, fScore: number, fBest: number) => {
      setStatus("won");
      store(SAVE, null);
      const time = Math.max(1, elapsed);
      const par = { easy: 120, medium: 180, hard: 240, daily: 180 }[mode];
      const spare = fin.stock.length;
      const total = (fScore + spare * SPARE + Math.max(0, (par * 2 - time) * 2)) * MULT[mode];
      const stars = spare >= 8 ? 3 : spare >= 3 ? 2 : 1;
      const key = `gl-tp-best-${mode}`;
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
        difficulty: `tripeaks-${mode === "daily" ? "medium" : mode}`,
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
              { label: t.bestRun, value: String(fBest) },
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

  // Undo is also offered on the end card made before the last move re-rendered: it reads the latest values from here
  const live = useRef<{ history: Snap[]; status: string }>({ history: [], status: "ready" });
  useEffect(() => {
    live.current = { history, status };
  }, [history, status]);
  const undo = useCallback(() => {
    const { history: hist, status: now } = live.current;
    if (!hist.length || now === "won") return;
    const last = hist[hist.length - 1];
    setState(last.state);
    setScore(last.score);
    setRun(last.run);
    setBest(last.best);
    setHistory(hist.slice(0, -1));
    setMoves((m) => m + 1);
    setLesson(null);
    setHintCards([]);
    setEnd(null);
    setPop(null);
    if (now === "lost") setStatus("playing");
    sfx.unflag();
  }, []);

  const outOfMoves = useCallback(
    (fin: State, fMoves: number, fScore: number) => {
      setStatus("lost");
      const p = profile ?? loadProfile();
      const r = recordGame(p, { won: false, score: 0, difficulty: `tripeaks-${mode === "daily" ? "medium" : mode}`, daily: null });
      setProfile({ ...p });
      sfx.boom();
      haptic([30, 60, 30]);
      say("lost", t.hop.out);
      const n = cardsLeft(fin);
      setTimeout(
        () =>
          setEnd({
            result: "lost",
            title: t.outTitle,
            body: t.outBody(n),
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
      if (!st || status === "won" || status === "lost" || won(st) || stuck(st)) return false;
      unlock();
      const next = apply(st, m);
      const nMoves = moves + 1;
      let gain = 0;
      let nRun = 0;
      if (m.k === "play") {
        nRun = run + 1;
        gain = 10 * nRun;
        if (ROW_OF[m.p] === 0) gain += won(next) ? LAST_PEAK : PEAK;
      }
      const nScore = score + gain;
      const nBest = Math.max(best, nRun);
      setHistory((h) => [...h.slice(-79), { state: st, score, run, best }]);
      setState(next);
      // a quick second tap must see this move already
      stateRef.current = next;
      setMoves(nMoves);
      setScore(nScore);
      setRun(nRun);
      setBest(nBest);
      setHintCards([]);
      if (lesson) setLesson(null);
      if (status === "ready") setStatus("playing");
      if (m.k === "play") {
        const peak = ROW_OF[m.p] === 0;
        setPop({ id: ++popId.current, text: peak ? `${t.peakBonus} +${gain}` : `+${gain}`, big: peak || nRun >= 5 });
        sfx.pop();
        haptic(peak ? [10, 30, 10] : 8);
        if (peak && peaksLeft(next) === 1) say("happy", t.hop.lastPeak);
        else if (peak && !won(next)) say("win", t.hop.peak);
        else if (nRun >= 5 && nRun % 5 === 0) say("happy", t.hop.streak(nRun));
        else if (Math.random() < 0.2) say("happy", t.hop.nice[Math.floor(Math.random() * t.hop.nice.length)]);
        else if (lesson) say("idle", t.hop.start);
      } else {
        setPop(null);
        sfx.tap();
        haptic(4);
        if (lesson) say("idle", t.hop.start);
      }
      if (won(next)) finish(next, nScore, nBest);
      else if (stuck(next)) outOfMoves(next, nMoves, nScore);
      return true;
    },
    [status, moves, score, run, best, lesson, say, t, finish, outOfMoves],
  );

  const tapCard = useCallback(
    (p: number) => {
      const st = stateRef.current;
      if (!st || st.t[p] === null) return;
      if (!exposed(st, p)) {
        say("think", t.hop.covered);
        sfx.unflag();
        haptic(12);
        return;
      }
      if (canPlay(st, p)) {
        play({ k: "play", p });
        return;
      }
      const w = top(st);
      if (w !== null) say("think", t.hop.noFit(label(st.t[p]!), label(w)));
      sfx.unflag();
      haptic(10);
    },
    [play, say, t.hop],
  );

  const onTap = useCallback(
    (key: string, index: number) => {
      const st = stateRef.current;
      if (!st || status === "won" || status === "lost") return;
      if (key === "stock") {
        if (st.stock.length) play({ k: "draw" });
        else {
          say("think", t.hop.noStock);
          sfx.unflag();
          haptic(12);
        }
        return;
      }
      if (index < 0) return;
      if (key[0] === "p") tapCard(Number(key.slice(1)));
    },
    [status, play, tapCard, say, t.hop],
  );

  const canPick = useCallback(
    (key: string) => {
      if (!state || status === "won" || status === "lost" || key[0] !== "p") return false;
      return exposed(state, Number(key.slice(1)));
    },
    [state, status],
  );

  const canDrop = useCallback(
    (from: string, index: number, to: string) => !!state && index >= 0 && to === "done" && from[0] === "p" && canPlay(state, Number(from.slice(1))),
    [state],
  );

  const onDrop = useCallback(
    (from: string, index: number, to: string) => {
      if (!canDrop(from, index, to)) return false;
      return play({ k: "play", p: Number(from.slice(1)) });
    },
    [canDrop, play],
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
      setHintCards(moveCards(asked, m));
      setLesson(text);
      say("think", text);
    };
    teachWorker.current.postMessage({ id, state });
  };

  // ---- geometry: three peaks over a bottom row of ten, the stock and the pile below ----
  const geo = useMemo(() => {
    const W = Math.max(280, size.w);
    const phone = W < 520;
    const gap = phone ? 3 : Math.max(5, Math.round(W * 0.008));
    const pad = phone ? 2 : 8;
    let cw = (W - pad * 2 - gap * 9) / 10;
    const availH = Math.max(320, size.avail - (phone ? 300 : 330));
    // peaks: one card + 3 steps; a gap; the stock row
    const stepK = phone ? 0.6 : 0.52;
    const gapK = phone ? 0.5 : 0.36;
    cw = Math.min(cw, availH / (1.4 * (2 + 3 * stepK + gapK)), 92);
    const ch = Math.round(cw * 1.4);
    cw = Math.round(cw);
    const step = Math.round(ch * stepK);
    const peaksH = ch + 3 * step;
    const rowY = pad + peaksH + Math.round(ch * gapK);
    const width = cw * 10 + gap * 9 + pad * 2;
    const height = rowY + ch + pad;
    return { cw, ch, gap, pad, step, peaksH, rowY, width, height };
  }, [size]);

  const piles: BoardPile[] = useMemo(() => {
    if (!state) return [];
    const { cw, gap, pad, step, rowY, width } = geo;
    const out: BoardPile[] = [];
    for (let p = 0; p < SIZE; p++) {
      const card = state.t[p];
      out.push({
        key: `p${p}`,
        x: Math.round(pad + X_OF[p] * (cw + gap)),
        y: pad + ROW_OF[p] * step,
        cards: card === null ? [] : [{ id: card, up: exposed(state, p) }],
        slot: "none",
      });
    }
    const mid = width / 2;
    out.push(
      {
        key: "stock",
        x: Math.round(mid - cw - gap * 4 - cw / 2),
        y: rowY,
        cards: state.stock.map((id) => ({ id, up: false })),
        slot: "stock",
        slotLabel: "",
      },
      {
        // the pile: every played card ends here, and the Classic look's win cascade launches from it
        key: "done",
        x: Math.round(mid - cw / 2),
        y: rowY,
        cards: state.waste.map((id) => ({ id, up: true })),
        slot: "empty",
        slotLabel: "",
      },
    );
    return out;
  }, [state, geo]);

  useEffect(() => {
    table.current = { piles, cw: geo.cw, ch: geo.ch };
  }, [piles, geo]);

  // on Easy the cards that fit glow
  const marks = useMemo(() => {
    const m = new Map<Card, CardMark>();
    if (!state || mode !== "easy" || status === "won" || status === "lost") return m;
    for (const p of plays(state)) m.set(state.t[p]!, "glow");
    return m;
  }, [state, mode, status]);

  if (!state) return <div style={{ minHeight: 520 }} />;

  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "daily", label: c.daily, daily: true, done: dailyDone },
  ];
  const gone = SIZE - cardsLeft(state);
  const stockX = Math.round(geo.width / 2 - geo.cw - geo.gap * 4 - geo.cw / 2);
  const wasteX = Math.round(geo.width / 2 - geo.cw / 2);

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
            <b>{score.toLocaleString(locale)}</b>
          </Stat>
          <Stat label={t.run} hot={run >= 5}>
            <span className={sh.score3}>
              {t.run} <b>{run}</b>
            </span>
          </Stat>
        </>
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      classic={{ on: classic, onToggle: toggleClassic }}
      progress={Math.round((gone / SIZE) * 100)}
      end={end}
      lesson={lesson}
      teach={{ onClick: teach, disabled: status === "won" || status === "lost" }}
      help={`${t.help} ${t.rule(state.wrap)}.`}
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
            {/* a sponsor's logo, faint behind the peaks: it shows more as they clear */}
            <div className={s.mark} style={{ height: geo.pad + geo.peaksH }}>
              <SponsorBoardMark locale={locale} size={0.5} opacity={0.2} />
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
            <span className={s.badge} style={{ left: stockX + geo.cw - 14, top: geo.rowY - 9 }} title={t.deck} aria-label={`${t.deck}: ${state.stock.length}`}>
              {state.stock.length}
            </span>
            {run >= 2 && (
              <span className={`${s.badge} ${s.runBadge}`} style={{ left: wasteX + geo.cw - 14, top: geo.rowY - 9 }} aria-hidden="true">
                ×{run}
              </span>
            )}
            {pop && (
              <span key={pop.id} className={`${s.pop} ${pop.big ? s.popBig : ""}`} style={{ left: wasteX + geo.cw / 2, top: geo.rowY - 6 }} aria-hidden="true">
                {pop.text}
              </span>
            )}
          </div>
        )}
        <span className={s.moves}>
          {t.cardsLeft}: {cardsLeft(state)}
        </span>
      </div>
      <Particles ref={particles} />
      <Cascade ref={cascade} />
    </GameShell>
  );
}
