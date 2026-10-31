"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { useTableSize } from "../cards/useTableSize";
import { dailyNumber, hashSeed, todayKey } from "../minesweeper/engine";
import { GameShell, Stat, StarIcon, type EndCard } from "../shared/GameShell";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { useClassic } from "../shared/Classic";
import sh from "../shared/shell.module.css";
import { canMove, maxTile, move, settle, start, type Dir, type State } from "./engine";
import { g2048Strings } from "./strings";
import s from "./g2048.module.css";
import { takeDailyLink } from "../shared/dailies";

type Mode = "easy" | "medium" | "hard" | "daily";
const SIZE: Record<Mode, number> = { easy: 5, medium: 4, hard: 4, daily: 4 };
const CAN_UNDO: Record<Mode, boolean> = { easy: true, medium: true, hard: false, daily: false };
const SAVE = "gl-2048-save";

type Save = { mode: Mode; day: string | null; state: State; prev: State | null; reached: boolean };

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

export function G2048({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const t = g2048Strings[locale];
  const [mode, setMode] = useState<Mode>("medium");
  const [state, setState] = useState<State | null>(null);
  const [prev, setPrev] = useState<State | null>(null);
  const [reached, setReached] = useState(false);
  const [over, setOver] = useState(false);
  const [best, setBest] = useState(0);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.start);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [dailyDone, setDailyDone] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const size = useTableSize(wrap, !!state);
  const stage = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const busy = useRef(false);
  const swipe = useRef<{ x: number; y: number; id: number } | null>(null);
  const day = useRef<string | null>(null);
  const recorded = useRef(false);
  const [classic, toggleClassic] = useClassic("2048");

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  const begin = useCallback(
    (m: Mode) => {
      const seed = m === "daily" ? hashSeed(`2048-${todayKey()}`) : Math.floor(Math.random() * 2 ** 31);
      day.current = m === "daily" ? todayKey() : null;
      setMode(m);
      setState(start(SIZE[m], seed));
      setPrev(null);
      setReached(false);
      setOver(false);
      setEnd(null);
      recorded.current = false;
      setBest(store<number>(`gl-2048-best-${m === "daily" ? `daily-${todayKey()}` : m}`) ?? 0);
      say("idle", m === "daily" ? c.dailyTitle(dailyNumber()) : t.hop.start);
    },
    [c, t.hop.start, say],
  );

  useEffect(() => {
    const p = loadProfile();
    setProfile(p);
    setDailyDone(!!store(`gl-2048-daily-${todayKey()}`));
    const sv = store<Save>(SAVE);
    const deep = takeDailyLink();
    if (sv && (!deep || sv.mode === "daily") && (sv.mode !== "daily" || sv.day === todayKey()) && canMove(sv.state)) {
      setMode(sv.mode);
      day.current = sv.day;
      setState(sv.state);
      setPrev(sv.prev);
      setReached(sv.reached);
      setBest(store<number>(`gl-2048-best-${sv.mode === "daily" ? `daily-${todayKey()}` : sv.mode}`) ?? 0);
    } else begin(deep ? "daily" : "medium");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!state || over) return;
    store<Save>(SAVE, { mode, day: day.current, state, prev, reached });
  }, [state, prev, reached, mode, over]);

  /** Record the game once: when it ends, or when 2048 is first reached. */
  const record = useCallback(
    (final: State, won: boolean) => {
      if (recorded.current) return null;
      recorded.current = true;
      const p = profile ?? loadProfile();
      const diff = mode === "daily" ? "medium" : mode;
      const r = recordGame(p, { won, score: final.score, difficulty: `2048-${diff}`, daily: mode === "daily" ? todayKey() : null });
      setProfile({ ...p });
      if (mode === "daily") {
        store(`gl-2048-daily-${todayKey()}`, 1);
        setDailyDone(true);
      }
      return r;
    },
    [profile, mode],
  );

  const gameOver = useCallback(
    (final: State) => {
      setOver(true);
      store(SAVE, null);
      const r = record(final, maxTile(final) >= 2048);
      say("lost", t.over);
      sfx.boom();
      setTimeout(
        () =>
          setEnd({
            result: maxTile(final) >= 2048 ? "won" : "lost",
            title: t.over,
            body: t.overBody,
            stars: maxTile(final) >= 2048 ? 3 : maxTile(final) >= 1024 ? 2 : 1,
            cells: [
              { label: c.score, value: final.score.toLocaleString(locale) },
              { label: "Max", value: String(maxTile(final)) },
              { label: t.best, value: Math.max(best, final.score).toLocaleString(locale) },
            ],
            xp: r?.xpGained ?? 0,
            hats: r?.newHats ?? [],
            leveled: r?.leveledUp ?? false,
            newBest: final.score > best,
            primary: { label: c.playAgain, onClick: () => begin(mode === "daily" ? "medium" : mode) },
          }),
        700,
      );
    },
    [record, say, t, c, locale, best, begin, mode],
  );

  const go = useCallback(
    (dir: Dir) => {
      if (!state || busy.current || over || end) return;
      unlock();
      const r = move(state, dir);
      if (!r.moved) {
        haptic(6);
        return;
      }
      busy.current = true;
      setPrev(state);
      setState(r.s);
      if (r.gained) {
        sfx.pop();
        haptic(r.best >= 128 ? [8, 20, 8] : 6);
        if (r.best >= 256) say("happy", t.hop.big(r.best));
        else if (Math.random() < 0.12) say("happy", t.hop.merge[Math.floor(Math.random() * t.hop.merge.length)]);
      } else sfx.tap();
      setTimeout(() => {
        const next = settle(r.s);
        setState(next);
        busy.current = false;
        const score = next.score;
        if (score > best) {
          setBest(score);
          store(`gl-2048-best-${mode === "daily" ? `daily-${todayKey()}` : mode}`, score);
        }
        if (!reached && maxTile(next) >= 2048) {
          setReached(true);
          const rr = record(next, true);
          particles.current?.fireworks();
          sfx.win();
          say("win", t.reached(2048));
          setEnd({
            result: "won",
            title: t.reached(2048),
            body: t.reachedBody,
            stars: 3,
            cells: [{ label: c.score, value: score.toLocaleString(locale) }],
            xp: rr?.xpGained ?? 0,
            hats: rr?.newHats ?? [],
            leveled: rr?.leveledUp ?? false,
            primary: { label: t.keepGoing, onClick: () => setEnd(null) },
            secondary: { label: c.newGame, onClick: () => begin(mode) },
          });
        } else if (!canMove(next)) gameOver(next);
        else if (next.tiles.length >= next.n * next.n - 1) say("nervous", t.hop.tight);
      }, 130);
    },
    [state, over, end, best, mode, reached, record, gameOver, say, t, c, locale, begin],
  );

  // keyboard
  useEffect(() => {
    const keys: Record<string, Dir> = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right", w: "up", s: "down", a: "left", d: "right", z: "up", q: "left" };
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === "INPUT") return;
      const d = keys[e.key] ?? keys[e.key.toLowerCase()];
      if (d) {
        e.preventDefault();
        go(d);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  const down = (e: RPointerEvent) => {
    swipe.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const up = (e: RPointerEvent) => {
    const sw = swipe.current;
    swipe.current = null;
    if (!sw || sw.id !== e.pointerId) return;
    const dx = e.clientX - sw.x;
    const dy = e.clientY - sw.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
    go(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : dy > 0 ? "down" : "up");
  };

  const undo = () => {
    if (!prev || !CAN_UNDO[mode] || over || busy.current) return;
    setState(prev);
    setPrev(null);
    sfx.unflag();
  };

  if (!state) return <div style={{ minHeight: 520 }} />;

  const W = Math.max(260, size.w);
  const phone = W < 520;
  const boardPx = Math.floor(Math.min(W - 8, Math.max(260, size.avail - (phone ? 400 : 300)), 520));
  const gap = Math.round(boardPx * (state.n === 5 ? 0.022 : 0.028));
  const cell = (boardPx - gap * (state.n + 1)) / state.n;
  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "daily", label: c.daily, daily: true, done: dailyDone },
  ];

  return (
    <GameShell
      locale={locale}
      scene="2048"
      modes={modes}
      mode={mode}
      onMode={(m) => begin(m as Mode)}
      stats={
        <>
          <Stat label={c.score}>
            <StarIcon />
            <b>{state.score.toLocaleString(locale)}</b>
          </Stat>
          <Stat label={t.best}>
            <span aria-hidden="true">🏆</span>
            <b>{Math.max(best, state.score).toLocaleString(locale)}</b>
          </Stat>
        </>
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      progress={Math.min(100, Math.round((Math.log2(Math.max(2, maxTile(state))) / 11) * 100))}
      end={end}
      help={t.help}
      coach={{ id: "2048", title: t.coachTitle, steps: t.coach, ok: t.ok }}
      classic={{ on: classic, onToggle: toggleClassic, bg: "#faf8ef" }}
      below={
        <div className={sh.controls}>
          {CAN_UNDO[mode] && (
            <button type="button" className={sh.btn} onClick={undo} disabled={!prev || over}>
              ↶ {t.undo}
            </button>
          )}
          <button type="button" className={sh.btn} onClick={() => begin(mode)}>
            {c.newGame}
          </button>
        </div>
      }
    >
      <div ref={wrap} className={s.wrap}>
        {size.w > 0 && (
          <div
            className={`${s.board} ${classic ? s.classic : ""}`}
            style={{ width: boardPx, height: boardPx, "--cell": `${cell}px`, "--gap": `${gap}px`, "--n": state.n } as CSSProperties}
            onPointerDown={down}
            onPointerUp={up}
            onPointerCancel={() => (swipe.current = null)}
            role="grid"
            aria-label="2048"
          >
            {Array.from({ length: state.n * state.n }, (_, i) => (
              <span key={`bg${i}`} className={s.slot} style={{ transform: `translate(${gap + (i % state.n) * (cell + gap)}px, ${gap + Math.floor(i / state.n) * (cell + gap)}px)` }} />
            ))}
            {state.tiles.map((tile) => (
              <span
                key={tile.id}
                className={`${s.tile} ${tile.merged ? s.merged : ""} ${tile.fresh ? s.fresh : ""}`}
                data-v={tile.v > 2048 ? "big" : tile.v}
                style={{ transform: `translate(${gap + tile.c * (cell + gap)}px, ${gap + tile.r * (cell + gap)}px)`, zIndex: tile.merged ? 3 : 2 }}
                role="gridcell"
                aria-label={String(tile.v)}
              >
                <b style={{ fontSize: `${cell * (tile.v >= 1000 ? 0.3 : tile.v >= 100 ? 0.38 : 0.46)}px` }}>{tile.v}</b>
              </span>
            ))}
          </div>
        )}
      </div>
      <Particles ref={particles} />
    </GameShell>
  );
}
