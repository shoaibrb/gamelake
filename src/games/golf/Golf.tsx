"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import { useTableSize } from "../cards/useTableSize";
import { Cascade, ClassicFelt, celebrate, useClassicCards } from "../cards/Cascade";
import { CardBoard, type BoardPile, type CardMark } from "../cards/CardBoard";
import { label, mulberry32, rankOf, type Card } from "../cards/cards";
import { dailyNumber, hashSeed, todayKey } from "../minesweeper/engine";
import { ClockIcon, GameShell, Stat, type EndCard } from "../shared/GameShell";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import sh from "../shared/shell.module.css";
import { SponsorBoardMark } from "../shared/SponsorMark";
import { takeDailyLink } from "../shared/dailies";
import s from "./golf.module.css";
import { COLS, DEPTH, TABLE, apply, bottomOf, canPlay, deal, holeScore, lessonFor, over, plays, tableLeft, top, won, type Level, type Move, type State } from "./engine";
import deals from "./deals.json";
import { golfStrings, type GolfStrings } from "./strings";

type Mode = "easy" | "medium" | "hard" | "daily";
const LEVEL: Record<Mode, Level> = { easy: "easy", medium: "medium", hard: "hard", daily: "medium" };
const MULT: Record<Mode, number> = { easy: 1, medium: 2, hard: 3, daily: 2 };
const HOLES = 9;
const SAVE = "gl-golf-save";
/** First day of the Daily hole: the rotation through the daily deals counts from here. */
const DAILY_FROM = "2026-11-06";

const dailyFlag = (day: string) => `gl-golf-daily-${day}`;
type Deal = [seed: number, par: number];
const DEALS = deals as unknown as Record<string, Deal[]>;

/** Today's hole: every deal in the daily list once per round, in a new shuffled order each round. */
export function dailyDeal(day: string): Deal {
  const list = DEALS.daily;
  const n = list.length;
  const [y, m, d] = day.split("-").map(Number);
  const [fy, fm, fd] = DAILY_FROM.split("-").map(Number);
  const idx = Math.max(0, Math.round((Date.UTC(y, m - 1, d) - Date.UTC(fy, fm - 1, fd)) / 86_400_000));
  const order = (r: number) => {
    const a = list.map((_, i) => i);
    const rand = mulberry32(hashSeed(`golf-round-${r}`));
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

/** A course: nine different checked deals of the level (one hole for the Daily). */
type Round = { seeds: number[]; pars: number[]; scores: (number | null)[]; hole: number };
function newRound(m: Mode, day: string): Round {
  if (m === "daily") {
    const [seed, par] = dailyDeal(day);
    return { seeds: [seed], pars: [par], scores: [null], hole: 0 };
  }
  const list = DEALS[m].slice();
  const pick: Deal[] = [];
  while (pick.length < HOLES && list.length) pick.push(list.splice(Math.floor(Math.random() * list.length), 1)[0]);
  return { seeds: pick.map((d) => d[0]), pars: pick.map((d) => d[1]), scores: pick.map(() => null), hole: 0 };
}

/** Points for the profile and the leaderboards (higher is better): beating par is worth the most. */
const holePoints = (score: number, par: number) => Math.max(10, 100 + (par - score) * 25);
const fmtScore = (n: number) => (n < 0 ? `−${-n}` : String(n));

/** Hops' "Teach me" explanation for a move, in the player's language. */
function explain(t: GolfStrings["teach"], st: State, m: Move, clears: boolean): string {
  const l = lessonFor(st, m);
  const pre = clears ? "" : t.fewest;
  if (l.kind === "draw") return pre + (l.why === "king" ? t.drawKing : l.why === "save" ? t.drawSave : t.draw(label(l.on)));
  const c = label(l.card);
  const on = label(l.on);
  if (l.last) return pre + t.last(c);
  if (l.king) return pre + t.king(c, on);
  if (l.other !== null && l.run >= 2) return pre + t.choose(c, label(l.other), on, l.run);
  if (l.run >= 3) return pre + t.run(c, on, l.run);
  if (l.wrap) return pre + t.wrap(c, on);
  if (l.next !== null) return pre + t.frees(c, on, label(l.next));
  return pre + t.plain(c, on);
}

/** The cards a move uses, for the hint flash. */
function moveCards(st: State, m: Move): Card[] {
  if (m.k === "draw") return st.stock.length ? [st.stock[st.stock.length - 1]] : [];
  return [bottomOf(st, m.col), top(st)].filter((c): c is Card => c !== null);
}

/** "cheer": the hole was just cleared and the celebration runs before its card. */
type Status = "ready" | "playing" | "cheer" | "hole" | "over";
type Save = {
  mode: Mode;
  round: Round;
  day: string | null;
  state: State;
  history: State[];
  moves: number;
  elapsed: number;
  status: Status;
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

/** Board pile key → the column whose bottom card it is (null for any other card). */
function colOf(st: State, key: string, index: number): number | null {
  if (key[0] !== "c") return null;
  const col = Number(key.slice(1));
  return index === st.cols[col].length - 1 ? col : null;
}

export function Golf({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const t = golfStrings[locale];
  const [mode, setMode] = useState<Mode>("easy");
  const [round, setRound] = useState<Round | null>(null);
  const [state, setState] = useState<State | null>(null);
  const [history, setHistory] = useState<State[]>([]);
  const [moves, setMoves] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [status, setStatus] = useState<Status>("ready");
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
  const { classic, toggle: toggleClassic, cascade, live: classicLive } = useClassicCards("golf");
  const table = useRef<{ piles: BoardPile[]; cw: number; ch: number }>({ piles: [], cw: 0, ch: 0 });
  const day = useRef<string | null>(null);

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  /** Tee off on a hole of the round. */
  const startHole = useCallback(
    (m: Mode, r: Round) => {
      setRound(r);
      setState(deal(r.seeds[r.hole], LEVEL[m]));
      setHistory([]);
      setMoves(0);
      setStatus("ready");
      setEnd(null);
      setHintCards([]);
      setLesson(null);
      cascade.current?.clear();
    },
    [cascade],
  );

  const begin = useCallback(
    (m: Mode, again?: Round) => {
      const today = todayKey();
      const r = again ?? newRound(m, today);
      day.current = m === "daily" ? today : null;
      setMode(m);
      setElapsed(0);
      startHole(m, r);
      say("idle", m === "daily" ? `${c.dailyTitle(dailyNumber())} · ${t.par} ${r.pars[0]}` : t.hop.newHole(1, r.pars[0]));
    },
    [c, t, say, startHole],
  );

  useEffect(() => {
    setProfile(loadProfile());
    setDailyDone(!!store(dailyFlag(todayKey())));
    const sv = store<Save>(SAVE);
    const deep = takeDailyLink();
    // a finished last hole isn't picked up again: its round is over
    const finished = !!sv?.state && !!sv.round && over(sv.state) && sv.round.hole >= sv.round.seeds.length - 1;
    if (sv?.state && sv.round && !finished && (!deep || sv.mode === "daily") && (sv.mode !== "daily" || sv.day === todayKey())) {
      setMode(sv.mode);
      setRound(sv.round);
      day.current = sv.day;
      setState(sv.state);
      setHistory(sv.history.slice(-60));
      setMoves(sv.moves);
      setElapsed(sv.elapsed);
      setStatus(over(sv.state) ? "hole" : sv.moves ? "playing" : "ready");
    } else begin(deep ? "daily" : "easy");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (status !== "playing") return;
    const id = setInterval(() => !document.hidden && setElapsed((e) => e + 1), 1000);
    return () => clearInterval(id);
  }, [status]);

  useEffect(() => {
    if (!state || !round || status === "over" || status === "cheer") return;
    store<Save>(SAVE, { mode, round, day: day.current, state, history: history.slice(-60), moves, elapsed, status });
  }, [state, round, history, moves, elapsed, mode, status]);

  // Undo is also offered on end cards made before the last move re-rendered: it reads the latest values from here
  const live = useRef<{ history: State[]; status: Status; round: Round | null }>({ history: [], status: "ready", round: null });
  useEffect(() => {
    live.current = { history, status, round };
  }, [history, status, round]);
  const undo = useCallback(() => {
    const st = stateRef.current;
    const { history: hist, status: now, round: rd } = live.current;
    if (!hist.length || !st || !rd || now === "cheer") return;
    // a cleared hole is in the book; a hole that ran out of moves can be replayed from any move
    if ((now === "hole" || now === "over") && won(st)) return;
    setState(hist[hist.length - 1]);
    setHistory(hist.slice(0, -1));
    setMoves((m) => m + 1);
    setLesson(null);
    setHintCards([]);
    setEnd(null);
    if (now === "hole" || now === "over") {
      setRound({ ...rd, scores: rd.scores.map((v, i) => (i === rd.hole ? null : v)) });
      setStatus("playing");
      say("idle", t.hop.start);
    }
    sfx.unflag();
  }, [say, t.hop.start]);

  /** The round (or the Daily hole) is over: the end card. */
  const finishRound = useCallback(
    (r: Round, fin: State, wasCleared: boolean) => {
      setStatus("over");
      const time = Math.max(1, elapsed);
      const scores = r.scores.map((v) => v ?? 0);
      const total = scores.reduce((a, b) => a + b, 0);
      const par = r.pars.reduce((a, b) => a + b, 0);
      const d = total - par;
      const points = scores.reduce((a, sc, i) => a + holePoints(sc, r.pars[i]), 0) * MULT[mode];
      const p = profile ?? loadProfile();
      if (mode === "daily") {
        if (!wasCleared) {
          const res = recordGame(p, { won: false, score: 0, difficulty: "golf-medium", daily: null });
          setProfile({ ...p });
          sfx.boom();
          haptic([30, 60, 30]);
          say("lost", t.hop.out);
          setTimeout(
            () =>
              setEnd({
                result: "lost",
                title: t.dailyOut,
                body: `${t.leftBody(tableLeft(fin))} ${t.holePar(par, total)}.`,
                cells: [
                  { label: t.par, value: String(par) },
                  { label: c.score, value: fmtScore(total) },
                  { label: c.time, value: fmt(time) },
                ],
                xp: res.xpGained,
                hats: res.newHats,
                leveled: res.leveledUp,
                primary: { label: t.retry, onClick: () => begin("daily", { ...r, scores: [null] }) },
                secondary: { label: `↶ ${t.undo}`, onClick: undo },
              }),
            700,
          );
          return;
        }
        store(SAVE, null);
        store(dailyFlag(todayKey()), 1);
        setDailyDone(true);
        const key = "gl-golf-best-daily";
        const prev = store<number>(key);
        const newBest = prev === null || d < prev;
        if (newBest) store(key, d);
        const res = recordGame(p, { won: true, score: points, difficulty: "golf-medium", daily: todayKey() });
        setProfile({ ...p });
        setEnd({
          result: "won",
          title: d === 0 ? t.dailyCleared : `${t.dailyCleared} ${t.result(d)}`,
          stars: d <= -3 ? 3 : d <= 0 ? 2 : 1,
          cells: [
            { label: t.par, value: String(par) },
            { label: c.score, value: fmtScore(total) },
            { label: c.time, value: fmt(time) },
          ],
          xp: res.xpGained,
          hats: res.newHats,
          leveled: res.leveledUp,
          newBest,
          primary: { label: c.playAgain, onClick: () => begin("easy") },
        });
        return;
      }
      if (wasCleared) store(SAVE, null);
      const underOrLevel = d <= 0;
      const key = `gl-golf-best-${mode}`;
      const prev = store<number>(key);
      const newBest = prev === null || d < prev;
      if (newBest) store(key, d);
      const res = recordGame(p, { won: underOrLevel, score: underOrLevel ? points : 0, difficulty: `golf-${mode}`, daily: null });
      setProfile({ ...p });
      if (underOrLevel) say("win", t.roundTitle(d));
      else say("think", t.roundTitle(d));
      setEnd({
        result: underOrLevel ? "won" : "draw",
        title: t.roundTitle(d),
        body: t.roundBody(total, par),
        stars: underOrLevel ? (d <= -9 ? 3 : d <= -3 ? 2 : 1) : undefined,
        cells: [
          { label: t.total, value: fmtScore(total) },
          { label: t.par, value: String(par) },
          { label: c.time, value: fmt(time) },
        ],
        xp: res.xpGained,
        hats: res.newHats,
        leveled: res.leveledUp,
        newBest,
        primary: { label: t.newRound, onClick: () => begin(mode) },
        secondary: wasCleared ? undefined : { label: `↶ ${t.undo}`, onClick: undo },
      });
    },
    [elapsed, mode, profile, say, t, c, begin, undo],
  );

  /** The hole is over (cleared, or the stock is empty and nothing fits): score it. */
  const holeOver = useCallback(
    (fin: State) => {
      if (!round) return;
      const sc = holeScore(fin);
      const r: Round = { ...round, scores: round.scores.map((v, i) => (i === round.hole ? sc : v)) };
      setRound(r);
      const cleared = won(fin);
      const last = r.hole === r.seeds.length - 1;
      const show = () => {
        if (last) finishRound(r, fin, cleared);
        else setStatus("hole");
      };
      setStatus(last ? "over" : cleared ? "cheer" : "hole");
      if (cleared) {
        say("win", t.hop.cleared);
        celebrate({
          classic: classicLive.current,
          cascade: cascade.current,
          table: () => ({ board: wrap.current?.querySelector<HTMLElement>('[role="group"]') ?? null, ...table.current }),
          cheer: () => {
            sfx.win();
            haptic([20, 40, 20, 40, 60]);
          },
          lake: () => particles.current?.fireworks(),
          show,
        });
      } else {
        const d = sc - r.pars[r.hole];
        if (!last) {
          say(d <= 0 ? "happy" : "think", `${t.result(d)} ${t.leftBody(sc)}`);
          sfx.flag();
        }
        setTimeout(show, last ? 0 : 400);
      }
    },
    [round, finishRound, say, t, cascade, classicLive],
  );

  const nextHole = useCallback(() => {
    if (!round || round.hole >= round.seeds.length - 1) return;
    const r = { ...round, hole: round.hole + 1 };
    startHole(mode, r);
    say("idle", t.hop.newHole(r.hole + 1, r.pars[r.hole]));
    sfx.tap();
  }, [round, mode, startHole, say, t.hop]);

  /** Make a move, keep the history, and see whether the hole is over. */
  const play = useCallback(
    (m: Move) => {
      const st = stateRef.current;
      if (!st || (status !== "ready" && status !== "playing") || over(st)) return false;
      unlock();
      const next = apply(st, m);
      setHistory((h) => [...h.slice(-59), st]);
      setState(next);
      // a quick second tap must see this move already
      stateRef.current = next;
      setMoves((n) => n + 1);
      setHintCards([]);
      if (lesson) setLesson(null);
      if (status === "ready") setStatus("playing");
      if (m.k === "play") {
        sfx.pop();
        haptic(8);
        const leftNow = tableLeft(next);
        if (leftNow === 1) say("nervous", t.hop.last);
        else if (next.kingStop && rankOf(top(next)!) === 13) say("think", t.hop.king);
        else if (Math.random() < 0.25) say("happy", t.hop.nice[Math.floor(Math.random() * t.hop.nice.length)]);
        else if (lesson) say("idle", t.hop.start);
      } else {
        sfx.tap();
        haptic(4);
        if (lesson) say("idle", t.hop.start);
      }
      if (over(next)) holeOver(next);
      return true;
    },
    [status, lesson, say, t.hop, holeOver],
  );

  const onTap = useCallback(
    (key: string, index: number) => {
      const st = stateRef.current;
      if (!st || (status !== "ready" && status !== "playing")) return;
      if (key === "stock") {
        if (st.stock.length) play({ k: "draw" });
        else {
          sfx.unflag();
          haptic(12);
        }
        return;
      }
      if (key[0] !== "c" || index < 0) return;
      const col = colOf(st, key, index);
      if (col === null) {
        say("think", t.hop.covered);
        sfx.unflag();
        haptic(12);
        return;
      }
      if (canPlay(st, col)) {
        play({ k: "play", col });
        return;
      }
      const w = top(st);
      if (w !== null) say("think", t.hop.noFit(label(bottomOf(st, col)!), label(w)));
      sfx.unflag();
      haptic(10);
    },
    [status, play, say, t.hop],
  );

  const canPick = useCallback(
    (key: string, index: number) => !!state && (status === "ready" || status === "playing") && colOf(state, key, index) !== null,
    [state, status],
  );

  const canDrop = useCallback(
    (from: string, index: number, to: string) => {
      if (!state || to !== "done") return false;
      const col = colOf(state, from, index);
      return col !== null && canPlay(state, col);
    },
    [state],
  );

  const onDrop = useCallback(
    (from: string, index: number, to: string) => {
      if (!state || !canDrop(from, index, to)) return false;
      return play({ k: "play", col: colOf(state, from, index)! });
    },
    [state, canDrop, play],
  );

  // "Teach me": a background worker asks the solver for the move that scores best, then Hops shows it and says why
  const teachWorker = useRef<Worker | null>(null);
  const teachId = useRef(0);
  useEffect(() => () => teachWorker.current?.terminate(), []);
  const playing = status === "ready" || status === "playing";
  const teach = () => {
    if (!state || !playing) return;
    if (!teachWorker.current) teachWorker.current = new Worker(new URL("./teach.worker.ts", import.meta.url));
    const id = ++teachId.current;
    const asked = state;
    say("think", t.hop.thinking);
    teachWorker.current.onmessage = (e: MessageEvent<{ id: number; res: { move: Move; clears: boolean } | null }>) => {
      if (e.data.id !== teachId.current || stateRef.current !== asked) return;
      const r = e.data.res;
      if (!r) return;
      const text = explain(t.teach, asked, r.move, r.clears);
      setHintCards(moveCards(asked, r.move));
      setLesson(text);
      say("think", text);
    };
    teachWorker.current.postMessage({ id, state });
  };

  // ---- geometry: seven columns of five, the stock and the pile below ----
  const geo = useMemo(() => {
    const W = Math.max(280, size.w);
    const phone = W < 520;
    const gap = phone ? 4 : Math.max(6, Math.round(W * 0.012));
    const pad = phone ? 2 : 8;
    let cw = (W - pad * 2 - gap * (COLS - 1)) / COLS;
    const availH = Math.max(360, size.avail - (phone ? 350 : 380));
    const stepK = 0.4;
    const gapK = 0.3;
    cw = Math.min(cw, availH / (1.4 * (2 + (DEPTH - 1) * stepK + gapK)), 96);
    const ch = Math.round(cw * 1.4);
    cw = Math.round(cw);
    const step = Math.round(ch * stepK);
    const colsH = ch + (DEPTH - 1) * step;
    const rowY = pad + colsH + Math.max(gap * 3, Math.round(ch * gapK));
    const width = cw * COLS + gap * (COLS - 1) + pad * 2;
    const height = rowY + ch + pad;
    return { cw, ch, gap, pad, step, colsH, rowY, width, height };
  }, [size]);

  const stockX = geo.pad;
  const wasteX = geo.pad + Math.round((geo.cw + geo.gap) * 1.25);

  const piles: BoardPile[] = useMemo(() => {
    if (!state) return [];
    const { cw, gap, pad, step, rowY } = geo;
    const out: BoardPile[] = state.cols.map((col, i) => ({
      key: `c${i}`,
      x: pad + i * (cw + gap),
      y: pad,
      cards: col.map((id) => ({ id, up: true })),
      upStep: step,
      slot: "empty",
      slotLabel: "",
    }));
    out.push(
      {
        key: "stock",
        x: stockX,
        y: rowY,
        cards: state.stock.map((id) => ({ id, up: false })),
        slot: "stock",
        slotLabel: "",
      },
      {
        // the pile: every played card ends here, and the Classic look's win cascade launches from it
        key: "done",
        x: wasteX,
        y: rowY,
        cards: state.waste.map((id) => ({ id, up: true })),
        slot: "empty",
        slotLabel: "",
      },
    );
    return out;
  }, [state, geo, stockX, wasteX]);

  useEffect(() => {
    table.current = { piles, cw: geo.cw, ch: geo.ch };
  }, [piles, geo]);

  // on Easy the cards that fit glow
  const marks = useMemo(() => {
    const m = new Map<Card, CardMark>();
    if (!state || mode !== "easy" || !playing) return m;
    for (const col of plays(state)) m.set(bottomOf(state, col)!, "glow");
    return m;
  }, [state, mode, playing]);

  if (!state || !round) return <div style={{ minHeight: 520 }} />;

  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "daily", label: c.daily, daily: true, done: dailyDone },
  ];
  const par = round.pars[round.hole];
  const done = round.scores.map((v, i) => (v === null ? null : v - round.pars[i]));
  const soFar = done.reduce<number>((a, v) => a + (v ?? 0), 0);
  const holeSc = round.scores[round.hole];
  const isRound = mode !== "daily";

  return (
    <GameShell
      locale={locale}
      scene="solitaire"
      modes={modes}
      mode={mode}
      onMode={(m) => begin(m as Mode)}
      stats={
        isRound ? (
          <>
            <Stat label={t.hole}>
              <span className={sh.score3}>
                {t.hole} <b>{`${round.hole + 1}/${round.seeds.length}`}</b>
              </span>
            </Stat>
            <Stat label={t.par}>
              <span className={sh.score3}>
                {t.par} <b>{par}</b>
              </span>
            </Stat>
            <Stat label={c.score} hot={soFar < 0}>
              <span className={sh.score3}>
                <b>{t.vsPar(soFar)}</b>
              </span>
            </Stat>
          </>
        ) : (
          <>
            <Stat label={c.time}>
              <ClockIcon />
              <b>{fmt(elapsed)}</b>
            </Stat>
            <Stat label={t.par}>
              <span className={sh.score3}>
                {t.par} <b>{par}</b>
              </span>
            </Stat>
            <Stat label={t.cardsLeft}>
              <span className={sh.score3}>
                <b>{tableLeft(state)}</b>
              </span>
            </Stat>
          </>
        )
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      classic={{ on: classic, onToggle: toggleClassic }}
      progress={Math.round(((TABLE - tableLeft(state)) / TABLE) * 100)}
      end={end}
      lesson={lesson}
      teach={{ onClick: teach, disabled: !playing }}
      help={`${t.help} ${t.rule(state.wrap, state.kingStop)}.`}
      below={
        <div className={sh.controls}>
          <button type="button" className={sh.btn} onClick={undo} disabled={!history.length || status === "over" || status === "cheer" || (status === "hole" && won(state))}>
            ↶ {t.undo}
          </button>
          <button type="button" className={sh.btn} onClick={() => begin(mode)}>
            {isRound ? t.newRound : c.newGame}
          </button>
        </div>
      }
    >
      {classic && <ClassicFelt />}
      <div ref={wrap} className={s.wrap}>
        {size.w > 0 && (
          <div className={s.table} style={{ width: geo.width, height: geo.height } as CSSProperties}>
            {/* a sponsor's logo, faint behind the columns: it shows more as they clear */}
            <div className={s.mark} style={{ height: geo.pad + geo.colsH }}>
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
            <span className={s.holeTag} style={{ left: wasteX + geo.cw + geo.gap * 3, top: geo.rowY, height: geo.ch }}>
              <small>{isRound ? t.holeOf(round.hole + 1, round.seeds.length) : t.dailyTitle}</small>
              <b>
                {t.par} {par}
              </b>
              <small>{t.ruleShort(state.wrap, state.kingStop)}</small>
            </span>
            {status === "hole" && holeSc !== null && (
              <div className={s.holeCard} role="dialog" aria-label={t.result(holeSc - par)}>
                <strong className={holeSc - par < 0 ? s.under : holeSc - par > 0 ? s.over : ""}>{t.result(holeSc - par)}</strong>
                <span>{won(state) ? t.clearedBody(state.stock.length) : t.leftBody(holeSc)}</span>
                <span className={s.holePar}>{t.holePar(par, holeSc)}</span>
                <div className={s.holeActions}>
                  {!won(state) && history.length > 0 && (
                    <button type="button" className={sh.btn} onClick={undo}>
                      ↶ {t.undo}
                    </button>
                  )}
                  <button type="button" className={s.next} onClick={nextHole} autoFocus>
                    {t.nextHole} →
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
        {isRound && (
          <ol className={s.scorecard} aria-label={t.scorecard}>
            {round.seeds.map((_, i) => {
              const v = round.scores[i];
              const d = done[i];
              return (
                <li
                  key={i}
                  className={`${i === round.hole ? s.now : ""} ${d !== null && d < 0 ? s.under : ""} ${d !== null && d > 0 ? s.over : ""}`}
                  aria-label={`${t.holeOf(i + 1, round.seeds.length)}, ${t.par} ${round.pars[i]}${v === null ? "" : `: ${fmtScore(v)}`}`}
                >
                  <small>{i + 1}</small>
                  <b>{v === null ? "·" : fmtScore(v)}</b>
                </li>
              );
            })}
            <li className={s.total}>
              <small>{t.total}</small>
              <b>{t.vsPar(soFar)}</b>
            </li>
          </ol>
        )}
      </div>
      <Particles ref={particles} />
      <Cascade ref={cascade} />
    </GameShell>
  );
}
