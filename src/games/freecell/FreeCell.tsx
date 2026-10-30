"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { CardBoard, SuitIcon, type BoardPile } from "../cards/CardBoard";
import { dailyNumber, hashSeed, todayKey } from "../minesweeper/engine";
import { ClockIcon, GameShell, Stat, StarIcon, type EndCard } from "../shared/GameShell";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import sh from "../shared/shell.module.css";
import s from "../solitaire/solitaire.module.css";
import { suitOf } from "../cards/cards";
import { apply, bestTarget, canMove, deal, freeCells, pickable, won, type Pile, type State } from "./engine";
import deals from "./deals.json";
import { fcStrings } from "./strings";
import { solStrings } from "../solitaire/strings";

type Mode = "easy" | "medium" | "hard" | "daily";
const MULT: Record<Mode, number> = { easy: 1, medium: 2, hard: 3, daily: 2 };
const SAVE = "gl-fc-save";

const parseKey = (k: string): Pile => ({ k: k.replace(/\d+$/, "") as Pile["k"], i: Number(k.replace(/^\D+/, "")) });

function pickDeal(m: Mode): number {
  const d = deals as Record<string, number[]>;
  if (m === "daily") return d.medium[hashSeed(`fc-${todayKey()}`) % d.medium.length];
  const list = d[m];
  return list[Math.floor(Math.random() * list.length)];
}

/** A sensible next move for the Hint button. */
function findHint(s: State): [Pile, number, Pile] | null {
  let best: [Pile, number, Pile] | null = null;
  let bestScore = 0;
  const sources: Pile[] = [...[0, 1, 2, 3].map((i): Pile => ({ k: "cell", i })), ...[...Array(8).keys()].map((i): Pile => ({ k: "tab", i }))];
  for (const from of sources) {
    const len = from.k === "cell" ? (s.cells[from.i] === null ? 0 : 1) : s.tab[from.i].length;
    for (let idx = len - 1; idx >= 0; idx--) {
      if (!pickable(s, from, idx)) break;
      const targets: Pile[] = [...Array(8).keys()].map((i) => ({ k: "tab" as const, i }));
      if (from.k === "cell" || idx === len - 1) targets.push({ k: "found", i: suitOf(from.k === "cell" ? s.cells[from.i]! : s.tab[from.i][idx]) });
      for (const to of targets) {
        if (!canMove(s, from, idx, to)) continue;
        let sc = 1;
        if (to.k === "found") sc = 10;
        else if (!s.tab[to.i].length) sc = from.k === "cell" ? 3 : idx > 0 ? 2 : 0;
        else sc = from.k === "cell" ? 6 : idx === 0 ? 5 : 4;
        if (sc > bestScore) {
          bestScore = sc;
          best = [from, idx, to];
        }
      }
    }
  }
  return best;
}

type Save = { mode: Mode; seed: number; day: string | null; state: State; history: State[]; moves: number; score: number; elapsed: number };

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
  const [size, setSize] = useState({ w: 0, avail: 600 });
  const wrap = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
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
      say("idle", m === "daily" ? c.dailyTitle(dailyNumber()) : `${t.dealNo(sd)} · ${t.hop.start}`);
    },
    [c, t, say],
  );

  useEffect(() => {
    const p = loadProfile();
    setProfile(p);
    setDailyDone(!!store(`gl-fc-daily-${todayKey()}`));
    const sv = store<Save>(SAVE);
    if (sv && (sv.mode !== "daily" || sv.day === todayKey())) {
      setMode(sv.mode);
      setSeed(sv.seed);
      day.current = sv.day;
      setState(sv.state);
      setHistory(sv.history.slice(-40));
      setMoves(sv.moves);
      setScore(sv.score);
      setElapsed(sv.elapsed);
      setStatus(sv.moves ? "playing" : "ready");
    } else begin("easy");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const measure = () => setSize({ w: el.clientWidth, avail: window.innerHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [!!state]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (status !== "playing") return;
    const id = setInterval(() => !document.hidden && setElapsed((e) => e + 1), 1000);
    return () => clearInterval(id);
  }, [status]);

  useEffect(() => {
    if (!state || status === "won") return;
    store<Save>(SAVE, { mode, seed, day: day.current, state, history: history.slice(-40), moves, score, elapsed });
  }, [state, history, moves, score, elapsed, mode, seed, status]);

  const finish = useCallback(
    (fMoves: number, fScore: number) => {
      setStatus("won");
      store(SAVE, null);
      const time = Math.max(1, elapsed);
      const par = { easy: 240, medium: 360, hard: 480, daily: 360 }[mode];
      const total = (fScore + 500 + Math.max(0, (par * 2 - time) * 2)) * MULT[mode];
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
      const r = recordGame(p, { won: true, score: total, difficulty: `freecell-${mode === "daily" ? "medium" : mode}`, daily: mode === "daily" ? todayKey() : null });
      setProfile({ ...p });
      say("win", "Ribbit! 🎉");
      setTimeout(() => {
        sfx.win();
        haptic([20, 40, 20, 40, 60]);
        particles.current?.fireworks();
      }, 250);
      setTimeout(
        () =>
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
            primary: { label: c.playAgain, onClick: () => begin(mode === "daily" ? "easy" : mode) },
          }),
        1300,
      );
    },
    [elapsed, mode, profile, say, t, c, locale, begin],
  );

  const play = useCallback(
    (from: Pile, idx: number, to: Pile) => {
      if (!state || status === "won") return false;
      if (!canMove(state, from, idx, to)) return false;
      unlock();
      const before = state.found.reduce((a, p) => a + p.length, 0);
      const { s: next } = apply(state, from, idx, to);
      const homeNow = next.found.reduce((a, p) => a + p.length, 0) - before;
      const nMoves = moves + 1;
      const nScore = score + homeNow * 10;
      setHistory((h) => [...h.slice(-59), state]);
      setState(next);
      setMoves(nMoves);
      setScore(nScore);
      if (status === "ready") setStatus("playing");
      if (homeNow) {
        sfx.pop();
        haptic(8);
        if (Math.random() < 0.3) say("happy", t.hop.home[Math.floor(Math.random() * t.hop.home.length)]);
      } else {
        sfx.tap();
        haptic(4);
        if (to.k === "cell" && freeCells(next) === 0) say("nervous", t.hop.tight);
      }
      if (won(next)) finish(nMoves, nScore);
      return true;
    },
    [state, status, moves, score, finish, say, t.hop],
  );

  const undo = () => {
    if (!history.length || status === "won") return;
    setState(history[history.length - 1]);
    setHistory((h) => h.slice(0, -1));
    setMoves((m) => m + 1);
    sfx.unflag();
  };

  const showHint = () => {
    if (!state) return;
    const h = findHint(state);
    if (!h) return say("nervous", t.hop.stuck);
    const [from, idx, to] = h;
    const src = from.k === "cell" ? [state.cells[from.i]!] : state.tab[from.i].slice(idx);
    const dst = to.k === "tab" ? state.tab[to.i].slice(-1) : to.k === "found" ? state.found[to.i].slice(-1) : [];
    setHintCards([...src, ...dst]);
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
      ...state.cells.map((cc, i) => ({ key: `cell${i}`, x: x(i), y: pad, cards: cc === null ? [] : [{ id: cc, up: true }], slot: "empty" as const, slotLabel: "" })),
      ...state.found.map((p, i) => ({ key: `found${i}`, x: x(4 + i), y: pad, cards: p.map((id) => ({ id, up: true })), slot: "foundation" as const, slotLabel: <SuitIcon suit={i} /> })),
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

  const canPick = useCallback((key: string, index: number) => !!state && status !== "won" && !!pickable(state, parseKey(key), index), [state, status]);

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

  const onDrop = useCallback((from: string, index: number, to: string) => play(parseKey(from), index, parseKey(to)), [play]);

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
      progress={Math.round((state.found.reduce((a, p) => a + p.length, 0) / 52) * 100)}
      end={end}
      help={`${t.help} ${t.dealNo(seed)}.`}
      below={
        <div className={sh.controls}>
          <button type="button" className={sh.btn} onClick={undo} disabled={!history.length || status === "won"}>
            ↶ {solStrings[locale].undo}
          </button>
          <button type="button" className={sh.btn} onClick={showHint} disabled={status === "won"}>
            💡 {c.hintBtn}
          </button>
          <button type="button" className={sh.btn} onClick={() => begin(mode)}>
            {c.newGame}
          </button>
        </div>
      }
    >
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
            ariaLabel="FreeCell"
          />
        )}
        <span className={s.moves}>
          {t.moves}: {moves}
        </span>
      </div>
      <Particles ref={particles} />
    </GameShell>
  );
}
