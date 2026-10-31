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
import { teach, type Lesson2048 } from "./teach";
import s from "./g2048.module.css";
import { takeDailyLink } from "../shared/dailies";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay, RaceCountdown, RaceStrip, useRaceClock } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";

type Mode = "easy" | "medium" | "hard" | "daily" | "race";
const SIZE: Record<Mode, number> = { easy: 5, medium: 4, hard: 4, daily: 4, race: 4 };
const CAN_UNDO: Record<Mode, boolean> = { easy: true, medium: true, hard: false, daily: false, race: false };
/** The race as the table hands it out: one seed for everyone. */
type RacePub = { seed: number };
const LETTER: Record<Dir, string> = { up: "u", down: "d", left: "l", right: "r" };
const DIR_OF: Record<string, Dir> = { u: "up", d: "down", l: "left", r: "right" };
/** Replay a race's swipes from its seed, the same way the table does. */
function replay(seed: number, moves: string): State {
  let st = start(4, seed);
  for (const ch of moves) {
    const r = move(st, DIR_OF[ch]);
    if (r.moved) st = settle(r.s);
  }
  return st;
}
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
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<Mode>("medium");
  const race = mode === "race";
  const [raceEnd, setRaceEnd] = useState<EndCard | null>(null);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const raceRound = useRef(0);
  /** Race: every swipe since the start, one letter each, as the table replays them. */
  const raceMoves = useRef("");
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
  /** "Teach me": the swipe Hop suggests, the cells he points at, and why. */
  const [lesson, setLesson] = useState<(Lesson2048 & { text: string }) | null>(null);

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  const begin = useCallback(
    (m: Mode) => {
      if (m === "race") {
        // an empty board until the table hands out the seed; races are never saved
        setMode("race");
        setState({ ...start(4, 1), tiles: [] });
        setPrev(null);
        setReached(false);
        setOver(true);
        setEnd(null);
        setRaceEnd(null);
        setLesson(null);
        recorded.current = true;
        raceRound.current = 0;
        raceMoves.current = "";
        say("idle", t.race.intro);
        return;
      }
      const seed = m === "daily" ? hashSeed(`2048-${todayKey()}`) : Math.floor(Math.random() * 2 ** 31);
      day.current = m === "daily" ? todayKey() : null;
      setMode(m);
      setState(start(SIZE[m], seed));
      setPrev(null);
      setReached(false);
      setOver(false);
      setEnd(null);
      setRaceEnd(null);
      setLesson(null);
      recorded.current = false;
      setBest(store<number>(`gl-2048-best-${m === "daily" ? `daily-${todayKey()}` : m}`) ?? 0);
      say("idle", m === "daily" ? c.dailyTitle(dailyNumber()) : t.hop.start);
    },
    [c, t.hop.start, t.race.intro, say],
  );
  const beginRef = useRef(begin);
  beginRef.current = begin;

  // ---- race: same seed for both, the table replays every swipe and keeps the score -------------
  const table = useTable({
    game: "2048",
    locale,
    onNoOpponent: () => {
      beginRef.current("medium");
      setTimeout(() => say("happy", o.hopSits), 80);
    },
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (!mine) sfx.pop(4);
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
  });
  const round = useOnlineRound({
    table,
    locale,
    game: "2048",
    active: race,
    profile,
    setProfile,
    setEnd: setRaceEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
  });
  const view = round.view;
  const clock = useRaceClock(table, race);
  const counting = clock.counting;
  const racePub = clock.race?.pub as RacePub | undefined;
  const raceLive = round.live && !counting;
  // a new race round (or back after a reload): the table's seed, and the swipes it already has
  useEffect(() => {
    if (!race || !racePub || !view || view.round === raceRound.current) return;
    raceRound.current = view.round;
    const moves = (view.race?.mine as { moves?: string } | undefined)?.moves ?? "";
    raceMoves.current = moves;
    const st = replay(racePub.seed, moves);
    setState(st);
    setPrev(null);
    setReached(false);
    setOver(view.status !== "playing" || !canMove(st));
    say("think", o.getReady);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, view?.round, racePub]);
  useEffect(() => {
    if (race && view?.status === "over") setOver(true);
  }, [race, view?.status]);
  // left the table (or it closed): back to an empty board for the next opponent
  useEffect(() => {
    if (race && table.phase !== "live" && raceRound.current !== 0) beginRef.current("race");
  }, [race, table.phase]);
  const wasCounting = useRef(false);
  useEffect(() => {
    if (wasCounting.current && !counting && race && view?.status === "playing") {
      say("happy", o.go);
      sfx.flag();
    }
    wasCounting.current = counting;
  }, [counting, race, view?.status, say, o.go]);

  useEffect(() => {
    const p = loadProfile();
    setProfile(p);
    setDailyDone(!!store(`gl-2048-daily-${todayKey()}`));
    const sv = store<Save>(SAVE);
    const deep = takeDailyLink();
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      begin("race");
      void table.join(code.toUpperCase());
    } else if (sv && (!deep || sv.mode === "daily") && (sv.mode !== "daily" || sv.day === todayKey()) && canMove(sv.state)) {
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
    if (!state || over || mode === "race") return;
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
      if (!state || busy.current || over || end || (race && !raceLive)) return;
      unlock();
      const r = move(state, dir);
      if (!r.moved) {
        haptic(6);
        return;
      }
      busy.current = true;
      setLesson(null);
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
        if (race) {
          // the table replays the swipes from the seed; its score is the one that counts
          raceMoves.current += LETTER[dir];
          table.send({ t: "race", d: { moves: raceMoves.current } });
          if (!canMove(next)) {
            setOver(true);
            sfx.boom();
            say("lost", o.gameOverWait);
          } else if (next.tiles.length >= next.n * next.n - 1) say("nervous", t.hop.tight);
          return;
        }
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
    [state, over, end, best, mode, reached, record, gameOver, say, t, c, locale, begin, race, raceLive, table, o],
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
    setLesson(null);
    sfx.unflag();
  };

  // "Teach me": Hop points the swipe out on the board and says which corner idea it follows.
  const useTeach = () => {
    if (!state || race || over || end || busy.current) return;
    unlock();
    const l = teach(state);
    if (!l) return;
    const tt = t.teach;
    const go = tt.go[l.dir];
    const text =
      l.kind === "start"
        ? tt.start(go)
        : l.kind === "forced"
          ? tt.forced(go)
          : l.kind === "intoCorner"
            ? tt.intoCorner(go, l.v)
            : l.kind === "avoid"
              ? tt.avoid(go, l.v, tt.dir[l.avoid ?? "up"])
              : l.kind === "chain"
                ? tt.chain(go, (l.chain ?? []).join(" → "))
                : l.kind === "mergeCorner"
                  ? tt.mergeCorner(go, l.made ?? l.v, l.v)
                  : l.kind === "fillRow"
                    ? tt.fillRow(go, l.v)
                    : l.kind === "space"
                      ? tt.space(go, l.free ?? 0)
                      : tt.safe(go, l.v);
    setLesson({ ...l, text });
    say("think", text);
    sfx.flag();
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
    ...onlineMode(table, embedded, "race", o.race),
  ];
  const topScore = Math.max(1, ...(view?.race?.scores ?? []).map((x) => x ?? 0));
  const hideBoard = race && (counting || table.phase !== "live");

  return (
    <GameShell
      locale={locale}
      scene="2048"
      modes={modes}
      mode={mode}
      onMode={(m) => {
        if (race && m !== "race") table.leave();
        if (m === "race") table.setProblem(null);
        begin(m as Mode);
      }}
      stats={
        <>
          <Stat label={c.score}>
            <StarIcon />
            <b>{state.score.toLocaleString(locale)}</b>
          </Stat>
          {!race && (
            <Stat label={t.best}>
              <span aria-hidden="true">🏆</span>
              <b>{Math.max(best, state.score).toLocaleString(locale)}</b>
            </Stat>
          )}
        </>
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      progress={
        race
          ? Math.round((state.score / topScore) * 100)
          : Math.min(100, Math.round((Math.log2(Math.max(2, maxTile(state))) / 11) * 100))
      }
      end={race ? raceEnd : end}
      help={race ? t.race.help : t.help}
      overlay={
        race && !raceEnd ? (
          table.phase !== "live" ? (
            <OnlineOverlay table={table} locale={locale} game="2048" />
          ) : (
            <RaceCountdown table={table} locale={locale} game="2048" />
          )
        ) : undefined
      }
      coach={{ id: "2048", title: t.coachTitle, steps: t.coach, ok: t.ok }}
      lesson={race ? null : (lesson?.text ?? null)}
      classic={{ on: classic, onToggle: toggleClassic, bg: "#faf8ef" }}
      below={
        race ? (
          <div className={s.raceBox}>
            <RaceStrip table={table} locale={locale} />
            <OnlineBar table={table} locale={locale} showTurn={false} />
          </div>
        ) : (
        <div className={sh.controls}>
          <button type="button" className={`${sh.btn} ${s.ctl}`} onClick={useTeach} disabled={over || !!end}>
            🐸 {c.teachBtn}
          </button>
          {CAN_UNDO[mode] && (
            <button type="button" className={`${sh.btn} ${s.ctl}`} onClick={undo} disabled={!prev || over}>
              ↶ {t.undo}
            </button>
          )}
          <button type="button" className={`${sh.btn} ${s.ctl}`} onClick={() => begin(mode)}>
            {c.newGame}
          </button>
        </div>
        )
      }
    >
      <div
        ref={wrap}
        className={s.wrap}
        style={hideBoard ? { filter: "blur(8px)" } : undefined}
        aria-hidden={hideBoard || undefined}
      >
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
            {lesson && !race && (
              <>
                {lesson.focus.map(([r, cc]) => (
                  <span
                    key={`f${r},${cc}`}
                    className={s.teachCell}
                    style={{ transform: `translate(${gap + cc * (cell + gap)}px, ${gap + r * (cell + gap)}px)` }}
                    aria-hidden="true"
                  />
                ))}
                {lesson.avoid && <TeachArrow dir={lesson.avoid} size={boardPx} bad />}
                <TeachArrow dir={lesson.dir} size={boardPx} />
              </>
            )}
          </div>
        )}
      </div>
      {race && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}

const ROT: Record<Dir, number> = { right: 0, down: 90, left: 180, up: 270 };

/** A big arrow over the board for the swipe Hop suggests (or a crossed-out one for the swipe to avoid). */
function TeachArrow({ dir, size, bad }: { dir: Dir; size: number; bad?: boolean }) {
  const a = size * (bad ? 0.26 : 0.42);
  // the swipe to avoid sits off to the side it points to, so the two never overlap
  const off = bad ? size * 0.34 : 0;
  const v = { right: [1, 0], left: [-1, 0], down: [0, 1], up: [0, -1] }[dir];
  return (
    <svg
      className={`${s.teachArrow} ${bad ? s.teachBad : ""}`}
      width={a}
      height={a}
      viewBox="0 0 100 100"
      style={{ left: size / 2 - a / 2 + v[0] * off, top: size / 2 - a / 2 + v[1] * off }}
      aria-hidden="true"
    >
      <g transform={`rotate(${ROT[dir]} 50 50)`}>
        <path d="M14 40 H56 V22 L88 50 L56 78 V60 H14 Z" />
      </g>
      {bad && <path className={s.teachX} d="M22 22 L78 78 M78 22 L22 78" />}
    </svg>
  );
}
