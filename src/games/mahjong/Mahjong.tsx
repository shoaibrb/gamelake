"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import type { Locale } from "@/lib/i18n";
import { useTableSize } from "../cards/useTableSize";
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
  aliveMask,
  canMatch,
  deal,
  freeMask,
  LAYOUTS,
  moves,
  remaining,
  remove,
  shuffle,
  teach,
  type Difficulty,
  type State,
} from "./engine";
import { mjStrings } from "./strings";
import { TileFace, tileName } from "./Tile";
import s from "./mahjong.module.css";
import { takeDailyLink } from "../shared/dailies";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay, RaceCountdown, RaceStrip, useRaceClock } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";

type Mode = Difficulty | "daily" | "race";
/** This seat's board as the table holds it (null once a tile is gone), and its shuffles. */
type RaceMine = { kinds: (number | null)[]; shuffles: number };
const raceState = (kinds: (number | null)[]): State => ({ slots: LAYOUTS.medium, kinds });
/** Nothing to look at while waiting for someone to race: the Medium layout, every tile gone. */
const blankBoard = (): State => raceState(LAYOUTS.medium.map(() => null));
const MULT: Record<Mode, number> = { easy: 1, medium: 2, hard: 3, daily: 2, race: 2 };
const PAR: Record<Mode, number> = {
  easy: 150,
  medium: 260,
  hard: 380,
  daily: 260,
  race: 260,
};
const SAVE = "gl-mj-save";

type Save = {
  mode: Mode;
  day: string | null;
  state: State;
  history: State[];
  score: number;
  elapsed: number;
  shuffles: number;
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

export function Mahjong({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const t = mjStrings[locale];
  const o = onlineStrings[locale];
  const [mode, setMode] = useState<Mode>("easy");
  const race = mode === "race";
  const embedded = !!useEmbed();
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const raceRound = useRef(0);
  const [state, setState] = useState<State | null>(null);
  const [history, setHistory] = useState<State[]>([]);
  const [sel, setSel] = useState<number | null>(null);
  const [hintPair, setHintPair] = useState<[number, number] | null>(null);
  const [lesson, setLesson] = useState<string | null>(null);
  const [shake, setShake] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [shuffles, setShuffles] = useState(0);
  const [status, setStatus] = useState<"ready" | "playing" | "won">("ready");
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.start);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [dailyDone, setDailyDone] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const size = useTableSize(wrap, !!state);
  const stage = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const tileEls = useRef(new Map<number, HTMLButtonElement>());
  const day = useRef<string | null>(null);
  const lastMatch = useRef(0);

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  const begin = useCallback(
    (m: Mode) => {
      if (m === "race") {
        // an empty board until the table deals; races are never saved
        setMode("race");
        setState(blankBoard());
        setHistory([]);
        setSel(null);
        setHintPair(null);
        setLesson(null);
        setScore(0);
        setCombo(0);
        setElapsed(0);
        setShuffles(0);
        setStatus("won");
        setEnd(null);
        raceRound.current = 0;
        say("idle", t.race.intro);
        return;
      }
      const d: Difficulty = m === "daily" ? "medium" : m;
      const seed =
        m === "daily"
          ? hashSeed(`mj-${todayKey()}`)
          : Math.floor(Math.random() * 2 ** 31);
      day.current = m === "daily" ? todayKey() : null;
      setMode(m);
      setState(deal(d, seed));
      setHistory([]);
      setSel(null);
      setHintPair(null);
      setLesson(null);
      setScore(0);
      setCombo(0);
      setElapsed(0);
      setShuffles(0);
      setStatus("ready");
      setEnd(null);
      say("idle", m === "daily" ? c.dailyTitle(dailyNumber()) : t.hop.start);
    },
    [c, t.hop.start, t.race.intro, say],
  );
  const beginRef = useRef(begin);
  beginRef.current = begin;

  // ---- race: the table deals and checks every pair against this seat's board ----------------------
  const onReply = useRef<(d: unknown) => void>(() => {});
  const table = useTable({
    game: "mahjong",
    locale,
    onNoOpponent: () => {
      beginRef.current("medium");
      say("happy", o.hopSits);
    },
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (!mine) sfx.pop(4);
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
    onReply: (d) => onReply.current(d),
  });
  const round = useOnlineRound({
    table,
    locale,
    game: "mahjong",
    active: race,
    profile,
    setProfile,
    setEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
  });
  const view = round.view;
  const clock = useRaceClock(table, race);
  const counting = clock.counting;
  const raceMine = view?.race?.mine as RaceMine | undefined;
  /** Race: this seat may pick tiles right now. */
  const raceLive = round.live && !counting;
  const adopt = (m: RaceMine) => {
    setState(raceState(m.kinds));
    setShuffles(m.shuffles);
    setSel(null);
    setHintPair(null);
  };
  onReply.current = (d) => {
    const r = d as { sync?: RaceMine; shuffled?: RaceMine; noShuffle?: boolean };
    if (!race) return;
    if (r.sync) adopt(r.sync);
    else if (r.shuffled) {
      adopt(r.shuffled);
      sfx.cascade(8);
      say("think", t.race.shuffled);
    } else if (r.noShuffle) say("nervous", t.hop.noShuffle);
  };
  // a new race round: the table's deal (and this seat's board, after a reload)
  useEffect(() => {
    if (!race || !raceMine || !view || view.round === raceRound.current) return;
    raceRound.current = view.round;
    adopt(raceMine);
    setHistory([]);
    setLesson(null);
    setScore(0);
    setCombo(0);
    setElapsed(0);
    setStatus(view.status === "playing" ? "playing" : "won");
    say("think", o.getReady);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, view?.round, raceMine]);
  // back after a dropped connection: the table's board is the truth
  const resync = useRef(false);
  useEffect(() => {
    if (!table.connected) resync.current = true;
  }, [table.connected]);
  useEffect(() => {
    if (!race || !resync.current || !table.connected || !raceMine || view?.status !== "playing") return;
    resync.current = false;
    adopt(raceMine);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, view]);
  useEffect(() => {
    if (race && clock.running) setElapsed(clock.elapsed);
  }, [race, clock.running, clock.elapsed]);
  useEffect(() => {
    if (race && view?.status === "over") {
      setStatus("won");
      setSel(null);
      setHintPair(null);
    }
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
    setDailyDone(!!store(`gl-mj-daily-${todayKey()}`));
    const sv = store<Save>(SAVE);
    const deep = takeDailyLink();
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      begin("race");
      void table.join(code.toUpperCase());
    } else if (sv && sv.mode !== "race" && (!deep || sv.mode === "daily") && (sv.mode !== "daily" || sv.day === todayKey())) {
      setMode(sv.mode);
      day.current = sv.day;
      setState(sv.state);
      setHistory(sv.history.slice(-40));
      setScore(sv.score);
      setElapsed(sv.elapsed);
      setShuffles(sv.shuffles);
      setStatus(
        remaining(sv.state) < sv.state.slots.length ? "playing" : "ready",
      );
    } else begin(deep ? "daily" : "easy");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (status !== "playing" || race) return;
    const id = setInterval(
      () => !document.hidden && setElapsed((e) => e + 1),
      1000,
    );
    return () => clearInterval(id);
  }, [status, race]);

  useEffect(() => {
    if (!state || status === "won" || race) return;
    store<Save>(SAVE, {
      mode,
      day: day.current,
      state,
      history: history.slice(-40),
      score,
      elapsed,
      shuffles,
    });
  }, [state, history, score, elapsed, shuffles, mode, status, race]);

  const free = useMemo(
    () => (state ? freeMask(state.slots, aliveMask(state)) : []),
    [state],
  );
  const available = useMemo(() => (state ? moves(state) : []), [state]);

  // tell the player when they're stuck
  useEffect(() => {
    if (
      state &&
      status !== "won" &&
      remaining(state) > 0 &&
      available.length === 0 &&
      !(race && counting)
    )
      say("nervous", t.hop.stuck);
  }, [available, state, status, say, t.hop.stuck, race, counting]);

  const finish = useCallback(
    (fScore: number) => {
      setStatus("won");
      store(SAVE, null);
      const time = Math.max(1, elapsed);
      const bonus = Math.max(0, Math.round((PAR[mode] * 2 - time) * 3));
      const total = Math.max(0, (fScore + bonus - shuffles * 50) * MULT[mode]);
      const stars =
        time <= PAR[mode] && shuffles === 0 ? 3 : time <= PAR[mode] * 2 ? 2 : 1;
      const key = `gl-mj-best-${mode}`;
      const prev = store<number>(key);
      const newBest = prev === null || time < prev;
      if (newBest) store(key, time);
      if (mode === "daily") {
        store(`gl-mj-daily-${todayKey()}`, 1);
        setDailyDone(true);
      }
      const p = profile ?? loadProfile();
      const r = recordGame(p, {
        won: true,
        score: total,
        difficulty: `mahjong-${mode === "daily" ? "medium" : mode}`,
        daily: mode === "daily" ? todayKey() : null,
      });
      setProfile({ ...p });
      say("win", "Ribbit! 🀄🎉");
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
              { label: t.shuffle, value: String(shuffles) },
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
        1300,
      );
    },
    [elapsed, mode, shuffles, profile, say, t, c, locale, begin],
  );

  const centerOf = (i: number) => {
    const el = tileEls.current.get(i);
    const st = stage.current;
    if (!el || !st) return { x: 0, y: 0 };
    const a = el.getBoundingClientRect();
    const b = st.getBoundingClientRect();
    return {
      x: a.left - b.left + a.width / 2,
      y: a.top - b.top + a.height / 2,
    };
  };

  const tap = (i: number) => {
    if (!state || status === "won" || state.kinds[i] === null || (race && !raceLive)) return;
    unlock();
    if (!free[i]) {
      setShake(i);
      setTimeout(() => setShake(null), 400);
      sfx.unflag();
      haptic(12);
      if (Math.random() < 0.4) say("think", t.hop.blocked);
      return;
    }
    if (sel === null || sel === i) {
      setSel(sel === i ? null : i);
      sfx.tap();
      return;
    }
    if (canMatch(state, sel, i)) {
      const now = performance.now();
      const nCombo =
        now - lastMatch.current < 4000 ? Math.min(5, combo + 1) : 1;
      lastMatch.current = now;
      const gain = 10 * nCombo;
      const a = centerOf(sel);
      const b = centerOf(i);
      particles.current?.splash(a.x, a.y, 10);
      particles.current?.splash(b.x, b.y, 10);
      const next = remove(state, sel, i);
      // a race pair goes to the table, which checks it against this seat's board (and decides the win)
      if (race) table.send({ t: "race", d: { pair: [sel, i] } });
      else setHistory((h) => [...h.slice(-39), state]);
      setState(next);
      setSel(null);
      setHintPair(null);
      setLesson(null);
      setCombo(nCombo);
      setScore(score + gain);
      if (status === "ready") setStatus("playing");
      sfx.pop();
      haptic(8);
      if (nCombo >= 3 || Math.random() < 0.2)
        say(
          "happy",
          t.hop.nice[
            Math.min(
              t.hop.nice.length - 1,
              nCombo >= 3 ? 2 : Math.floor(Math.random() * 2),
            )
          ],
        );
      if (!remaining(next) && !race) finish(score + gain);
    } else {
      setSel(i);
      sfx.tap();
    }
  };

  const undo = () => {
    if (!history.length || status === "won" || race) return;
    setState(history[history.length - 1]);
    setHistory((h) => h.slice(0, -1));
    setSel(null);
    setHintPair(null);
    setLesson(null);
    setScore((x) => Math.max(0, x - 10));
    sfx.unflag();
  };

  const doShuffle = () => {
    if (!state || status === "won" || (race && !raceLive)) return;
    if (race) {
      // the table shuffles with the game's engine, only when this board has no pairs left
      if (moves(state).length) say("think", t.hop.start);
      else table.send({ t: "race", d: { shuffle: true } });
      return;
    }
    const next = shuffle(state, Math.floor(Math.random() * 2 ** 31));
    if (next === state || !moves(next).length) {
      say("nervous", t.hop.noShuffle);
      return;
    }
    setHistory((h) => [...h.slice(-39), state]);
    setState(next);
    setSel(null);
    setHintPair(null);
    setLesson(null);
    setShuffles((n) => n + 1);
    sfx.cascade(8);
    say("think", t.hop.start);
  };

  // "Teach me": Hop lights up the pair a careful player would take and says why.
  const useTeach = () => {
    if (!state || status === "won" || race) return;
    const l = teach(state);
    const text = l.kind === "frees" ? t.teach.frees(l.n ?? 1) : t.teach[l.kind];
    setLesson(text);
    setHintPair(l.pair);
    say(l.pair ? "think" : "nervous", text);
    if (!l.pair) return;
    sfx.flag();
    setScore((x) => Math.max(0, x - 5));
    tileEls.current
      .get(l.pair[0])
      ?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  };

  // ---- geometry ----
  const geo = useMemo(() => {
    if (!state) return null;
    const cols = Math.max(...state.slots.map((p) => p.x)) + 1;
    const rows = Math.max(...state.slots.map((p) => p.y)) + 1;
    const layers = Math.max(...state.slots.map((p) => p.z)) + 1;
    const W = Math.max(280, size.w);
    const phone = W < 520;
    const availH = Math.max(360, size.avail - (phone ? 440 : 280));
    // tile width from the space we have, both ways; a tile is 1.3 times as tall as wide
    const depthK = 0.14;
    let tw = Math.min(
      (W - 8) / (cols + layers * depthK + 0.12),
      availH / ((rows + layers * depthK) * 1.3 + 0.12),
      70,
    );
    tw = Math.floor(tw);
    const th = Math.round(tw * 1.3);
    const dz = Math.round(tw * depthK);
    const width = cols * tw + layers * dz + 8;
    const height = rows * th + layers * dz + 8;
    return { tw, th, dz, cols, rows, layers, width, height };
  }, [state, size]);

  if (!state || !geo) return <div style={{ minHeight: 520 }} />;

  const showBlocked = mode === "easy";
  const left = remaining(state);
  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "daily", label: c.daily, daily: true, done: dailyDone },
    ...onlineMode(table, embedded, "race", o.race),
  ];
  const hideBoard = race && (counting || table.phase !== "live");

  return (
    <GameShell
      locale={locale}
      scene="mahjong"
      modes={modes}
      mode={mode}
      onMode={(m) => {
        if (race && m !== "race") table.leave();
        if (m === "race") table.setProblem(null);
        begin(m as Mode);
      }}
      stats={
        <>
          <Stat label={c.time}>
            <ClockIcon />
            <b>{fmt(elapsed)}</b>
          </Stat>
          {race ? (
            <Stat label={t.pairs}>
              <span aria-hidden="true">🀄</span>
              <b>{left / 2}</b>
            </Stat>
          ) : (
            <Stat label={c.score}>
              <StarIcon />
              <b>{score}</b>
            </Stat>
          )}
        </>
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      progress={Math.round(
        ((state.slots.length - left) / state.slots.length) * 100,
      )}
      end={end}
      help={race ? t.race.help : t.help}
      lesson={lesson}
      overlay={
        race && !end ? (
          table.phase !== "live" ? (
            <OnlineOverlay table={table} locale={locale} game="mahjong" />
          ) : (
            <RaceCountdown table={table} locale={locale} game="mahjong" />
          )
        ) : undefined
      }
      below={
        <>
        {race && <RaceStrip table={table} locale={locale} />}
        <div className={sh.controls}>
          {!race && (
            <button
              type="button"
              className={sh.btn}
              onClick={undo}
              disabled={!history.length || status === "won"}
            >
              ↶ {t.undo}
            </button>
          )}
          {!race && (
            <button
              type="button"
              className={sh.btn}
              onClick={useTeach}
              disabled={status === "won"}
            >
              🐸 {c.teachBtn}
            </button>
          )}
          <button
            type="button"
            className={`${sh.btn} ${(available.length === 0 || lesson === t.teach.lost) && left ? s.glow : ""}`}
            onClick={doShuffle}
            disabled={status === "won" || !left || (race && (!raceLive || available.length > 0))}
          >
            🔀 {t.shuffle}
          </button>
        </div>
        {race && <OnlineBar table={table} locale={locale} showTurn={false} />}
        </>
      }
    >
      <div
        ref={wrap}
        className={s.wrap}
        style={hideBoard ? { filter: "blur(10px)" } : undefined}
        aria-hidden={hideBoard || undefined}
      >
        {size.w > 0 && (
          <div
            className={s.board}
            style={
              {
                width: geo.width,
                height: geo.height,
                "--tw": `${geo.tw}px`,
                "--th": `${geo.th}px`,
              } as CSSProperties
            }
            role="group"
            aria-label="Mahjong"
          >
            {state.slots.map((p, i) => {
              const k = state.kinds[i];
              const gone = k === null;
              // higher layers sit up and to the left, so their sides show
              const x =
                4 + (geo.layers - 1) * geo.dz + p.x * geo.tw - p.z * geo.dz;
              const y =
                4 + (geo.layers - 1) * geo.dz + p.y * geo.th - p.z * geo.dz;
              const z = p.z * 1000 + (geo.rows - p.y) * 30 + (geo.cols - p.x);
              const cls = [
                s.tile,
                gone ? s.gone : "",
                sel === i ? s.sel : "",
                hintPair && (hintPair[0] === i || hintPair[1] === i)
                  ? s.hint
                  : "",
                shake === i ? s.shake : "",
                showBlocked && !gone && !free[i] ? s.blocked : "",
              ].join(" ");
              return (
                <button
                  key={i}
                  ref={(el) => {
                    if (el) tileEls.current.set(i, el);
                    else tileEls.current.delete(i);
                  }}
                  type="button"
                  className={cls}
                  style={{
                    transform: `translate3d(${x}px, ${y}px, 0)`,
                    zIndex: z,
                  }}
                  onClick={() => tap(i)}
                  aria-label={gone ? undefined : tileName(k!)}
                  tabIndex={gone ? -1 : 0}
                  disabled={gone}
                >
                  {!gone && <TileFace k={k!} />}
                </button>
              );
            })}
          </div>
        )}
        <span className={s.left}>
          {t.pairs}: {left / 2}
        </span>
      </div>
      {race && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}
