"use client";

/**
 * Color Lines ("Midnight Velvet", approved mockup 23 Nov 2026): a 9 × 9 board of glass balls. Tap a ball, then an empty
 * cell it can reach; five or more of a colour in a line clear and score, and a move that clears nothing lets three new
 * balls in. Easy / Normal / Hard = 5 / 6 / 7 colours, a Daily board (one try), and a Challenge: the same seed for both
 * players, 75 moves each, highest score wins (race plugin tables/src/plugins/colorlines.ts replays every move).
 * Own frame (Cozy kit): own bar, start card and end card.
 */

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import { dailyNumber, hashSeed, todayKey } from "../minesweeper/engine";
import { GameShell, type EndCard } from "../shared/GameShell";
import { CozyBar, CozyStart, CozyStat, cozyEnd, cz, COZY, Icon, ICONS, useBoxSize, useCozy, useMenuPeek, CozyPeek, type PeekProps } from "../shared/cozy/Cozy";
import { peekPlayLink } from "../shared/playLink";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { addFontCss } from "../shared/fontLink";
import { takeDailyLink } from "../shared/dailies";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay, RaceCountdown, RaceStrip, useRaceClock, useOnlineClose } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { CELLS, COLOURS, DAILY_DIFF, N, RACE_MOVES, bestMove, clone, encodeMove, move, newGame, pathTo, replay, starsFor, type Diff, type State } from "./engine";
import { linesStrings } from "./strings";
import s from "./colorlines.module.css";

type Mode = Diff | "daily" | "race";
type RacePub = { seed: number };
const PICK = "gl-colorlines-pick";
const FONTS = "/fonts/letterpress.css";
const STEP_MS = 38;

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
const bestKey = (m: Mode) => `gl-colorlines-best-${m === "daily" ? `daily-${todayKey()}` : m}`;
const dailyKey = () => `gl-colorlines-daily-${todayKey()}`;
const diffOf = (m: Mode): Diff => (m === "daily" || m === "race" ? DAILY_DIFF : m);
const fmt = (n: number, l: Locale) => n.toLocaleString(l);

/** A ball travelling along its way, then the balls that pop. */
type Fly = { c: number; path: number[]; at: number };
type Pop = { key: number; cells: { i: number; c: number }[] };

export function ColorLines({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const t = linesStrings[locale];
  const o = onlineStrings[locale];
  const z = COZY[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<Mode>("medium");
  const race = mode === "race";
  const st = useRef<State | null>(null);
  const [, setRev] = useState(0);
  const bump = () => setRev((x) => x + 1);
  const [ready, setReady] = useState(false);
  const [sel, setSel] = useState<number | null>(null);
  const [hint, setHint] = useState<{ from: number; to: number } | null>(null);
  const [fly, setFly] = useState<Fly | null>(null);
  const [trail, setTrail] = useState<number[]>([]);
  const [pops, setPops] = useState<Pop[]>([]);
  const [fresh, setFresh] = useState<Set<number>>(new Set());
  const [best, setBest] = useState(0);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.start);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [raceEnd, setRaceEnd] = useState<EndCard | null>(null);
  const [dailyDone, setDailyDone] = useState(false);
  const [phase, setPhase] = useState<"menu" | "play">("menu");
  const [pick, setPick] = useState<Diff>("medium");
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const ctl = useCozy();
  const wrap = useRef<HTMLDivElement>(null);
  const size = useBoxSize(wrap, phase === "play" && ready);
  const stage = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const recorded = useRef(false);
  const taught = useRef(false);
  const raceRound = useRef(0);
  const raceMoves = useRef("");
  const popKey = useRef(0);
  const busy = useRef(false);

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  const begin = useCallback(
    (m: Mode) => {
      setMode(m);
      setEnd(null);
      setRaceEnd(null);
      setHint(null);
      setSel(null);
      setFly(null);
      setTrail([]);
      setPops([]);
      setFresh(new Set());
      busy.current = false;
      taught.current = false;
      if (m === "race") {
        // an empty board until the table hands out the seed; races are never saved
        st.current = { ...newGame(1, DAILY_DIFF), b: new Array(CELLS).fill(0), next: [], over: true };
        recorded.current = true;
        raceRound.current = 0;
        raceMoves.current = "";
        say("idle", t.hop.race);
      } else {
        const seed = m === "daily" ? hashSeed(`colorlines-${todayKey()}`) : Math.floor(Math.random() * 2 ** 31);
        st.current = newGame(seed, diffOf(m));
        recorded.current = false;
        setBest(store<number>(bestKey(m)) ?? 0);
        if (m === "daily") {
          // one try a day: starting it counts
          store(dailyKey(), 1);
          setDailyDone(true);
        }
        say("idle", m === "daily" ? t.hop.daily : t.hop.start);
      }
      setReady(true);
      bump();
    },
    [t, say],
  );
  const beginRef = useRef(begin);
  beginRef.current = begin;

  const modeLabel = mode === "daily" ? c.dailyTitle(dailyNumber()) : race ? o.race : t[mode];
  const endSkin = useMemo(() => cozyEnd({ kicker: modeLabel }), [modeLabel]);

  const play = (m: Mode) => {
    unlock();
    setPhase("play");
    const g = st.current;
    if (m === "daily" && store(dailyKey()) && !(mode === "daily" && g && !g.over)) {
      begin(DAILY_DIFF);
      say("think", z.dailyDone);
      return;
    }
    if (m !== mode || !g || g.over || m === "race") begin(m);
  };
  const toMenu = () => {
    if (race) table.leave();
    setHint(null);
    setSel(null);
    setPhase("menu");
  };
  useOnlineClose(toMenu);

  // ---- Challenge: the same seed for both, the table replays every move ----------------------
  const table = useTable({
    game: "colorlines",
    locale,
    onNoOpponent: () => {
      beginRef.current(DAILY_DIFF);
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
    game: "colorlines",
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
  const raceLive = race && round.live && !counting && view?.status === "playing";
  useEffect(() => {
    if (!race || !racePub || !view || view.round === raceRound.current) return;
    raceRound.current = view.round;
    const moves = (view.race?.mine as { moves?: string } | undefined)?.moves ?? "";
    raceMoves.current = moves;
    st.current = replay(racePub.seed, DAILY_DIFF, moves) ?? newGame(racePub.seed, DAILY_DIFF);
    setSel(null);
    bump();
    say("think", o.getReady);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, view?.round, racePub]);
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
    addFontCss(FONTS);
    setProfile(loadProfile());
    setDailyDone(!!store(dailyKey()));
    const saved = store<Diff>(PICK);
    if (saved === "easy" || saved === "medium" || saved === "hard") setPick(saved);
    const deep = takeDailyLink();
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setPhase("play");
      begin("race");
      void table.join(code.toUpperCase());
    } else if (deep) {
      setPhase("play");
      begin(store(dailyKey()) ? DAILY_DIFF : "daily");
    } else begin(saved === "easy" || saved === "hard" ? saved : "medium");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** The end of a solo game: record it once and show the card. */
  const finish = useCallback(() => {
    const g = st.current;
    if (!g || recorded.current) return;
    recorded.current = true;
    setSel(null);
    setHint(null);
    const p = profile ?? loadProfile();
    const board = mode === "daily" ? "daily" : mode;
    const r = recordGame(p, {
      won: true,
      score: g.score,
      difficulty: `colorlines-${board}`,
      daily: mode === "daily" ? todayKey() : null,
      ...(taught.current ? { practice: true } : {}),
    });
    setProfile({ ...p });
    const prevBest = best;
    if (!taught.current && g.score > prevBest) {
      setBest(g.score);
      store(bestKey(mode), g.score);
    }
    const stars = starsFor(g.score, diffOf(mode));
    if (stars >= 2) particles.current?.fireworks();
    sfx[stars >= 2 ? "win" : "boom"]();
    say(stars === 3 ? "win" : "happy", t.endFull);
    setTimeout(
      () =>
        setEnd({
          result: "won",
          title: t.endFull,
          body: t.endBody(g.cleared, g.longest),
          stars,
          cells: [
            { label: t.score, value: fmt(g.score, locale) },
            { label: t.best, value: fmt(taught.current ? prevBest : Math.max(prevBest, g.score), locale) },
            { label: t.moves, value: String(g.moves) },
          ],
          xp: r?.xpGained ?? 0,
          hats: r?.newHats ?? [],
          leveled: r?.leveledUp ?? false,
          newBest: !taught.current && g.score > prevBest && prevBest > 0,
          primary: { label: c.playAgain, onClick: () => begin(mode === "daily" ? DAILY_DIFF : mode) },
        }),
      700,
    );
  }, [profile, mode, best, say, t, c, begin, locale]);
  const finishRef = useRef(finish);
  finishRef.current = finish;

  // ---- playing a move ---------------------------------------------------------------------
  const canPlay = phase === "play" && ready && !!st.current && !st.current.over && !end && (!race || raceLive);
  const go = (from: number, to: number) => {
    const g = st.current!;
    const path = pathTo(g.b, from, to);
    if (!path) {
      sfx.tap();
      say("think", t.noWay);
      return;
    }
    busy.current = true;
    setSel(null);
    setHint(null);
    const colour = g.b[from];
    setFly({ c: colour, path, at: 0 });
    sfx.flag();
    let k = 0;
    const tick = () => {
      k++;
      if (k < path.length) {
        setFly({ c: colour, path, at: k });
        setTrail((tr) => [...tr, path[k - 1]]);
        setTimeout(tick, STEP_MS);
        return;
      }
      // arrived: the engine decides what clears and what comes in
      const res = move(g, from, to)!;
      setFly(null);
      setTimeout(() => setTrail([]), 380);
      const gone = res.lost;
      if (gone.length) {
        const key = ++popKey.current;
        setPops((p) => [...p, { key, cells: gone }]);
        setTimeout(() => setPops((p) => p.filter((x) => x.key !== key)), 460);
        sfx.pop(gone.length);
        haptic(gone.length >= 7 ? [8, 18, 8] : 10);
        say("happy", gone.length > 6 ? t.hop.big(gone.length, res.points) : t.hop.line(gone.length, res.points));
      } else {
        sfx.tap();
        const left = g.b.filter((x) => !x).length;
        if (left <= 12 && left > 0) say("nervous", t.hop.full(left));
      }
      setFresh(new Set(res.spawned.filter((i) => g.b[i])));
      bump();
      busy.current = false;
      if (race) {
        raceMoves.current += encodeMove(from, to);
        table.send({ t: "race", d: { moves: raceMoves.current } });
        return;
      }
      if (!taught.current && g.score > best) {
        setBest(g.score);
        store(bestKey(mode), g.score);
      }
      if (g.over) finishRef.current();
    };
    setTimeout(tick, STEP_MS);
  };
  const tap = (i: number) => {
    if (!canPlay || busy.current) return;
    unlock();
    const g = st.current!;
    if (g.b[i]) {
      setSel(sel === i ? null : i);
      sfx.tap();
      return;
    }
    if (sel === null) return;
    go(sel, i);
  };

  // Teach me: Hops lifts a ball and rings the cell to send it to (the run becomes practice)
  const useTeach = () => {
    const g = st.current;
    if (!g || race || g.over || end || busy.current) return;
    unlock();
    const m = bestMove(clone(g));
    if (!m) {
      say("think", t.hop.none);
      return;
    }
    taught.current = true;
    setSel(m.from);
    setHint({ from: m.from, to: m.to });
    say("think", m.clears ? t.hop.teach(m.clears) : t.hop.teachBuild);
    sfx.flag();
  };

  useEffect(() => {
    if (phase !== "menu" || !table.available || embedded) return;
    if (peekPlayLink()) play("race");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table.available]);

  const peek = useMenuPeek(phase === "play", toMenu);

  // keys: arrows move a cursor, Enter/Space picks (the board is also a set of real buttons)
  const cellRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -N, ArrowDown: N }[e.key];
    if (d === undefined) return;
    e.preventDefault();
    const j = i + d;
    if (j < 0 || j >= CELLS || (Math.abs(d) === 1 && Math.floor(j / N) !== Math.floor(i / N))) return;
    cellRefs.current[j]?.focus();
  };

  if (!ready || !st.current) return <div data-gl-wait="" style={{ minHeight: 560 }} />;
  const g = st.current;

  const raceOk = onlineMode(table, embedded, "race", o.race).length > 0;
  const hideBoard = race && (counting || table.phase !== "live");
  const chooseDiff = (d: Diff) => {
    setPick(d);
    store(PICK, d);
    sfx.tap();
  };

  // sizes: wide frames put the panels beside the board, narrow ones stack them
  const narrow = size.w < 760 || size.h > size.w * 1.05;
  const pad = narrow ? 4 : 6;
  // wide: two side panels of 170–240 px with 28–60 px gaps, the board takes the rest (600 at most, as in the mockup)
  const sideW = Math.max(170, Math.min(240, Math.floor((size.w - 600) / 2) - 40));
  const gapW = Math.max(28, Math.min(60, Math.floor((size.w - 600 - 2 * sideW) / 2)));
  const room = narrow ? Math.min(size.w - 24, size.h - 190) : Math.min(size.w - 2 * (sideW + gapW), size.h - 40, 600);
  const cell = Math.max(26, Math.floor((room - pad * 2 - 12) / N));
  const boardPx = cell * N + pad * 2;

  // the Challenge's other player
  const me = view?.you ?? 0;
  const other = view ? view.seats.findIndex((_, i) => i !== me) : -1;
  const otherSeat = other >= 0 ? view?.seats[other] : null;
  const otherName = otherSeat?.bot ? o.hop : (otherSeat?.name ?? "…");
  const scores = view?.race?.scores ?? [];
  const prog = view?.race?.progress ?? [];
  const myScore = g.score;
  const theirScore = other >= 0 ? (scores[other] ?? 0) : 0;
  const theirMoves = other >= 0 ? Math.round(((prog[other] ?? 0) / 100) * RACE_MOVES) : 0;
  const gap = theirScore - myScore;
  const raceLine = gap > 0 ? t.ahead(otherName, gap) : gap < 0 ? t.behind(-gap) : t.even(otherName);

  const ball = (col: number, extra?: Record<string, unknown>) => <span className={`${s.ball} ${s[`c${col}`]}`} {...extra} />;
  const nexts = (
    <div className={s.nexts} aria-label={t.next}>
      {g.next.map((col, k) => (
        <span key={k}>{ball(col)}</span>
      ))}
    </div>
  );
  const flying = fly ? fly.path[0] : -1;
  const target = sel !== null && hint ? hint.to : -1;
  const cellXY = (i: number) => ({ x: (i % N) * cell, y: Math.floor(i / N) * cell });

  const boardEl = (
    <div className={s.board} data-narrow={narrow || undefined} style={{ "--cell": `${cell}px`, "--pad": `${pad}px`, width: boardPx, height: boardPx } as CSSProperties}>
      <div className={s.grid} role="grid" aria-label={t.title}>
        {g.b.map((col, i) => (
          <button
            key={i}
            ref={(el) => {
              cellRefs.current[i] = el;
            }}
            type="button"
            className={s.cell}
            data-target={i === target || undefined}
            data-hint={hint && i === hint.to ? true : undefined}
            onClick={() => tap(i)}
            onKeyDown={(e) => onKey(e, i)}
            role="gridcell"
            aria-label={col ? `${i + 1}` : undefined}
            aria-pressed={sel === i || undefined}
          >
            {col && i !== flying ? ball(col, { "data-on": sel === i || undefined, "data-new": fresh.has(i) || undefined, "data-hint": hint?.from === i || undefined }) : null}
            {trail.includes(i) && !col && <span className={s.dot} />}
          </button>
        ))}
        {fly && (
          <span
            aria-hidden="true"
            style={{ position: "absolute", left: 0, top: 0, width: cell, height: cell, transform: `translate(${cellXY(fly.path[fly.at]).x}px, ${cellXY(fly.path[fly.at]).y}px)`, transition: `transform ${STEP_MS}ms linear`, pointerEvents: "none", zIndex: 3 }}
          >
            {ball(fly.c, { "data-on": true })}
          </span>
        )}
        {pops.map((p) =>
          p.cells.map((q) =>
            q.c ? (
              <span key={`${p.key}-${q.i}`} aria-hidden="true" style={{ position: "absolute", left: cellXY(q.i).x, top: cellXY(q.i).y, width: cell, height: cell, pointerEvents: "none" }}>
                {ball(q.c, { "data-gone": true })}
              </span>
            ) : null,
          ),
        )}
      </div>
    </div>
  );

  const startCard = (pk: PeekProps = {}) => (
    <CozyStart
      {...pk}
      locale={locale}
      kicker={`${t.best} ${fmt(Math.max(best, store<number>(bestKey(pick)) ?? 0), locale)}`}
      title={t.title}
      blurb={t.help}
      hero={
        <div className={s.hero} aria-hidden="true">
          {[1, 2, 4, 3, 5].map((col, k) => (
            <span key={k} style={{ "--cell": `${k === 2 ? 64 : 48}px` } as CSSProperties}>
              {ball(col)}
            </span>
          ))}
        </div>
      }
      diffs={(["easy", "medium", "hard"] as Diff[]).map((d) => ({ id: d, label: t[d], sub: t.colours(COLOURS[d]) }))}
      diff={pick}
      onDiff={(id) => chooseDiff(id as Diff)}
      cards={[
        { id: "daily", icon: <Icon d={ICONS.cal} />, title: z.daily, sub: t.dailySub, badge: dailyDone ? z.dailyDone : `#${dailyNumber()}`, onClick: () => play("daily") },
        ...(raceOk ? [{ id: "race", icon: <Icon d={ICONS.users} />, title: z.challenge, sub: t.raceSub, badge: z.online, onClick: () => play("race") }] : []),
      ]}
      onPlay={() => play(pick)}
    />
  );

  const left = narrow ? null : (
    <div className={s.side}>
      <div className={s.stack}>
        <span className={s.label}>{race ? t.you : t.score}</span>
        <span className={s.big}>{fmt(g.score, locale)}</span>
        {!race && <span className={s.note}>{`${t.best} ${fmt(taught.current ? best : Math.max(best, g.score), locale)}`}</span>}
      </div>
      <div className={s.stack} style={{ gap: 12 }}>
        <span className={s.label}>{t.next}</span>
        {nexts}
      </div>
      <span className={s.note}>{quip}</span>
    </div>
  );
  const right = narrow ? null : race ? (
    <div className={s.side}>
      <span className={s.label}>{t.live}</span>
      <div className={s.them}>
        <span className={s.face} aria-hidden="true">
          {otherName.slice(0, 2).toUpperCase()}
        </span>
        <div>
          <b>{otherName}</b>
          <span className={s.mid}>{fmt(theirScore, locale)}</span>
        </div>
      </div>
      <div className={s.stack}>
        <div className={s.barLine}>
          <span>{t.you}</span>
          <span>{t.movesOf(g.moves, RACE_MOVES)}</span>
        </div>
        <div className={s.bar}>
          <i style={{ width: `${(g.moves / RACE_MOVES) * 100}%` }} />
        </div>
        <div className={s.barLine}>
          <span>{otherName}</span>
          <span>{t.movesOf(theirMoves, RACE_MOVES)}</span>
        </div>
        <div className={s.bar} data-them="">
          <i style={{ width: `${(theirMoves / RACE_MOVES) * 100}%` }} />
        </div>
      </div>
      <span className={s.note}>{`${t.hop.race} ${raceLine}`}</span>
    </div>
  ) : (
    <div className={s.side}>
      <div className={s.stack}>
        <span className={s.label}>{t.moves}</span>
        <span className={s.mid}>{g.moves}</span>
      </div>
      <div className={s.stack}>
        <span className={s.label}>{t.cleared}</span>
        <span className={s.mid}>{g.cleared}</span>
      </div>
      <span className={s.note}>{t.help}</span>
    </div>
  );

  return (
    <GameShell
      locale={locale}
      scene="colorlines"
      modes={[{ id: mode, label: modeLabel }]}
      mode={mode}
      onMode={() => {}}
      hideModes
      stats={null}
      edge
      noCoach
      noAudio
      hopInside
      look={`${cz.look} ${s.look}`}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={race ? raceEnd : end}
      endSkin={endSkin}
      help={race ? t.hop.race : t.help}
      overlay={
        phase === "play" && race && !raceEnd ? (
          table.phase !== "live" ? (
            <OnlineOverlay table={table} locale={locale} game="colorlines" look={cz.online} />
          ) : (
            <RaceCountdown table={table} locale={locale} game="colorlines" />
          )
        ) : undefined
      }
      lesson={race ? null : hint ? quip : null}
      teach={!race && phase === "play" ? { onClick: useTeach, disabled: g.over || !!end } : null}
    >
      <div {...ctl.rootProps} className={cz.root}>
        <CozyBar
          locale={locale}
          title={t.title}
          mode={phase === "play" ? (race ? `${o.race} · ${t.movesOf(g.moves, RACE_MOVES)}` : modeLabel) : undefined}
          onMenu={phase === "play" ? peek.open : undefined}
          ctl={ctl}
          stats={phase === "play" && narrow && !race ? <CozyStat label={t.best} value={fmt(taught.current ? best : Math.max(best, g.score), locale)} /> : undefined}
        />
        {peek.on && <CozyPeek>{startCard(peek.props)}</CozyPeek>}
        {phase === "menu" ? (
          <div className={cz.body}>{startCard()}</div>
        ) : (
          <>
            <div ref={wrap} className={cz.body} style={hideBoard ? { filter: "blur(8px)" } : undefined} aria-hidden={hideBoard || undefined}>
              {size.w > 0 && (
                <div className={s.field} data-narrow={narrow || undefined} style={{ "--side": `${sideW}px`, "--gap": `${gapW}px` } as CSSProperties}>
                  {narrow ? (
                    <>
                      <div className={s.row} style={{ width: boardPx }}>
                        <div className={s.stack} style={{ gap: 2 }}>
                          <span className={s.label}>{race ? t.you : t.score}</span>
                          <span className={s.big}>{fmt(g.score, locale)}</span>
                        </div>
                        <div className={s.rowMid}>
                          <span className={s.label}>{t.next}</span>
                          {nexts}
                        </div>
                        <div className={`${s.stack} ${s.right}`} style={{ gap: 2 }}>
                          <span className={`${s.label} ${race ? s.pink : ""}`}>{race ? otherName : t.moves}</span>
                          <span className={s.big}>{race ? fmt(theirScore, locale) : g.moves}</span>
                        </div>
                      </div>
                      {boardEl}
                      <div className={s.foot} style={{ width: boardPx }}>
                        {race && (
                          <div className={s.bar}>
                            <i style={{ width: `${(g.moves / RACE_MOVES) * 100}%` }} />
                          </div>
                        )}
                        <span className={s.note}>{race ? raceLine : quip}</span>
                      </div>
                    </>
                  ) : (
                    <>
                      {left}
                      {boardEl}
                      {right}
                    </>
                  )}
                </div>
              )}
            </div>
            <div className={cz.dock}>
              {race ? (
                <div className={s.raceBox}>
                  {narrow && <RaceStrip table={table} locale={locale} />}
                  <OnlineBar table={table} locale={locale} showTurn={false} />
                </div>
              ) : (
                <div className={cz.btnRow}>
                  <button data-newgame type="button" className={cz.btn} onClick={() => begin(mode === "daily" ? DAILY_DIFF : mode)}>
                    {t.newGame}
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </div>
      {race && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}
