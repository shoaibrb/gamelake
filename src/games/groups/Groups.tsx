"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import { gameName } from "@/lib/gameNames";
import { dailyNumber } from "../minesweeper/engine";
import { ClockIcon, GameShell, Stat, StarIcon, type EndCard } from "../shared/GameShell";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, unlock } from "../shared/sfx";
import { grSfx } from "./audio";
import { isDailyDone, takeDailyLink } from "../shared/dailies";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay, RaceCountdown, RaceStrip, useRaceClock } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import sh from "../shared/shell.module.css";
import {
  MISTAKES,
  dailyPuzzle,
  generate,
  judge,
  teach,
  todayKey,
  type Difficulty,
  type Group,
  type Puzzle,
} from "./engine";
import { groupsStrings } from "./strings";
import s from "./groups.module.css";

type Mode = Difficulty | "daily" | "race";
const MULT: Record<Difficulty, number> = { easy: 1, medium: 2, hard: 3 };
const SAVE = "gl-grp-save";
/** Share squares per level (lime, teal, orange, violet like the bars). */
const SQUARE = ["", "🟩", "🟦", "🟧", "🟪"];

/** The race board as the table sends it: the words, not the groups. */
type RacePub = { tiles: string[] };

type Save = {
  mode: Mode;
  day: string | null;
  locale: Locale;
  puzzle: Puzzle;
  order: string[];
  solved: string[];
  mistakes: number;
  tried: string[];
  guesses: number[][];
  elapsed: number;
};

function fmt(sec: number) {
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
}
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
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
const keyOf = (ws: string[]) => [...ws].sort().join("|");
function shuffled<T>(a: T[]): T[] {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}
const VOWEL = /[AEIOUYÀÁÂÃÄÅÆÉÈÊËÍÌÎÏIÓÒÔÕÖØŒÚÙÛÜİ]/;
/** Letter pairs that read as one sound, or start a syllable together: never split between them. */
const KEEP = /^(CH|SH|TH|PH|CK|WR|GH|QU|GN|KN|[BCDFGKPTV][RL])$/;
/**
 * Where a long word may break onto a second line on a narrow tile (a hyphen shows there): between two
 * consonants near the middle (DRAGON-FLY, TINTEN-FISCH), else after a vowel (TYPE-WRITER).
 */
function breakAt(w: string): number {
  const n = w.length;
  const mid = n / 2;
  let best = -1;
  let bd = 99;
  for (let p = 2; p <= n - 2; p++) {
    const a = w[p - 1];
    const b = w[p];
    if (VOWEL.test(a) || VOWEL.test(b) || KEEP.test(a + b) || w.slice(p - 1, p + 2) === "SCH" || w.slice(p - 2, p + 1) === "SCH") continue;
    // both halves need a vowel (never SCH-NECKE)
    if (!VOWEL.test(w.slice(0, p)) || !VOWEL.test(w.slice(p))) continue;
    const d = Math.abs(p - mid);
    if (d <= bd) [bd, best] = [d, p];
  }
  if (best < 0 || bd > 2) {
    for (let p = 2; p <= n - 2; p++) {
      if (!VOWEL.test(w[p - 1]) || VOWEL.test(w[p]) || !VOWEL.test(w.slice(p))) continue;
      const d = Math.abs(p - mid);
      if (d <= bd) [bd, best] = [d, p];
    }
  }
  return best < 0 ? Math.ceil(mid) : best;
}
/**
 * A tile's word: the face shrinks to fit the tile on one line, and a long word that would get too small
 * breaks once instead (the sizes are worked out in CSS from the tile's width).
 */
function TileWord({ w }: { w: string }) {
  if (w.length < 8) return <span className={s.word} style={{ "--n": w.length, "--h": w.length } as CSSProperties}>{w}</span>;
  const p = breakAt(w);
  const h = Math.max(p, w.length - p) + 1;
  return (
    <span className={s.word} style={{ "--n": w.length, "--h": h } as CSSProperties}>
      {w.slice(0, p)}
      {"\u00AD"}
      {w.slice(p)}
    </span>
  );
}

export function Groups({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const t = groupsStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<Mode>("easy");
  const diff: Difficulty = mode === "daily" || mode === "race" ? "medium" : mode;
  const race = mode === "race";
  const [puzzle, setPuzzle] = useState<Puzzle | null>(null);
  /** The unsolved words in the order they're laid out. */
  const [order, setOrder] = useState<string[]>([]);
  const [sel, setSel] = useState<string[]>([]);
  /** Solved group ids, in the order found (race: the groups the table confirmed). */
  const [solved, setSolved] = useState<string[]>([]);
  const [raceGroups, setRaceGroups] = useState<Group[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [tried, setTried] = useState<string[]>([]);
  /** Each guess as the levels of its four words, for the share squares. */
  const [guesses, setGuesses] = useState<number[][]>([]);
  const [status, setStatus] = useState<"playing" | "won" | "lost">("playing");
  const [elapsed, setElapsed] = useState(0);
  const [shake, setShake] = useState(false);
  const [hop, setHop] = useState(false);
  const [fresh, setFresh] = useState<string | null>(null);
  const [lesson, setLesson] = useState<{ text: string; word: string } | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.start);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [dailyDone, setDailyDone] = useState(false);
  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const day = useRef<string | null>(null);
  const busy = useRef(false);
  const raceRound = useRef(0);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onReply = useRef<(d: unknown) => void>(() => {});
  const beginRef = useRef<(m: Mode) => void>(() => {});

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  const table = useTable({
    game: "groups",
    locale,
    onNoOpponent: () => {
      beginRef.current("medium");
      say("happy", o.hopSits);
    },
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (!mine) grSfx.pop(4);
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
    onReply: (d) => onReply.current(d),
  });

  const load = useCallback((p: Puzzle) => {
    setPuzzle(p);
    setOrder(p.tiles);
    setSel([]);
    setSolved([]);
    setRaceGroups([]);
    setMistakes(0);
    setTried([]);
    setGuesses([]);
    setLesson(null);
    setFresh(null);
    busy.current = false;
  }, []);

  const begin = useCallback(
    (m: Mode) => {
      setEnd(null);
      if (m === "race") {
        setMode("race");
        setStatus("won");
        setLesson(null);
        raceRound.current = 0;
        say("idle", o.raceIntro);
        return;
      }
      const p = m === "daily" ? dailyPuzzle(locale) : generate(locale, m);
      day.current = m === "daily" ? todayKey() : null;
      setMode(m);
      load(p);
      setStatus("playing");
      setElapsed(0);
      say("idle", m === "daily" ? c.dailyTitle(dailyNumber()) : t.start);
    },
    [locale, load, say, c, t.start, o.raceIntro],
  );
  beginRef.current = begin;

  useEffect(() => {
    const p = loadProfile();
    setProfile(p);
    // the shared record only keeps the hub's dailies, so this game also notes its own
    setDailyDone(isDailyDone(p, "groups") || !!store(`gl-grp-daily-${todayKey()}`));
    const sv = store<Save>(SAVE);
    const deep = takeDailyLink();
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      load(generate(locale, "medium"));
      begin("race");
      void table.join(code.toUpperCase());
      return;
    }
    if (sv && sv.locale === locale && (!deep || sv.mode === "daily") && (sv.mode !== "daily" || sv.day === todayKey())) {
      setMode(sv.mode);
      day.current = sv.day;
      setPuzzle(sv.puzzle);
      setOrder(sv.order);
      setSolved(sv.solved);
      setMistakes(sv.mistakes);
      setTried(sv.tried);
      setGuesses(sv.guesses);
      setElapsed(sv.elapsed);
      setStatus("playing");
    } else begin(deep ? "daily" : "easy");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (status !== "playing" || !puzzle || race) return;
    const id = setInterval(() => !document.hidden && setElapsed((e) => e + 1), 1000);
    return () => clearInterval(id);
  }, [status, puzzle, race]);

  useEffect(() => {
    if (status !== "playing" || !puzzle || race) return;
    store<Save>(SAVE, { mode, day: day.current, locale, puzzle, order, solved, mistakes, tried, guesses, elapsed });
  }, [status, puzzle, race, mode, locale, order, solved, mistakes, tried, guesses, elapsed]);

  // ---- race: the table deals the words and checks every guess ----
  const round = useOnlineRound({
    table,
    locale,
    game: "groups",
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
  const racePub = clock.race?.pub as RacePub | undefined;
  const raceMine = view?.race?.mine as { groups: Group[]; mistakes: number } | undefined;
  useEffect(() => {
    if (!race || !racePub || !view || view.round === raceRound.current) return;
    raceRound.current = view.round;
    const got = raceMine?.groups ?? [];
    load({ groups: [], tiles: racePub.tiles.filter((w) => !got.some((g) => g.words.includes(w))) });
    setRaceGroups(got);
    setSolved(got.map((g) => g.id));
    setMistakes(raceMine?.mistakes ?? 0);
    setElapsed(0);
    setStatus(view.status === "playing" ? "playing" : "won");
    say("think", o.getReady);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, view?.round, racePub]);
  useEffect(() => {
    if (race && clock.running) setElapsed(clock.elapsed);
  }, [race, clock.running, clock.elapsed]);
  useEffect(() => {
    if (race && view?.status === "over") setStatus("won");
  }, [race, view?.status]);
  const wasCounting = useRef(false);
  useEffect(() => {
    if (wasCounting.current && !counting && race && view?.status === "playing") {
      say("happy", o.go);
      grSfx.flag();
    }
    wasCounting.current = counting;
  }, [counting, race, view?.status, say, o.go]);

  if (!puzzle) return <div data-gl-wait="" style={{ minHeight: 520 }} />;

  const groupsById = new Map((race ? raceGroups : puzzle.groups).map((g) => [g.id, g]));
  const foundGroups = solved.map((id) => groupsById.get(id)).filter((g): g is Group => !!g);
  // in a race, four mistakes knock you out while the other player races on
  const playing = status === "playing" && !counting && !(race && mistakes >= MISTAKES);
  const levelOf = (w: string) => puzzle.groups.find((g) => g.words.includes(w))?.level ?? 1;

  const centerOfBoard = () => {
    const a = boardRef.current?.getBoundingClientRect();
    const b = stage.current?.getBoundingClientRect();
    if (!a || !b) return { x: 0, y: 0 };
    return { x: a.left - b.left + a.width / 2, y: a.top - b.top + 30 };
  };

  const endRound = (won: boolean, finalSolved: string[], finalGuesses: number[][], finalMistakes: number) => {
    setStatus(won ? "won" : "lost");
    store(SAVE, null);
    const time = Math.max(1, elapsed);
    const score = won ? Math.max(100, (1000 - finalMistakes * 150 + Math.max(0, 300 - time)) * MULT[diff]) : finalSolved.length * 100 * MULT[diff];
    const stars = !won ? 0 : finalMistakes === 0 ? 3 : finalMistakes <= 1 ? 2 : 1;
    const p = profile ?? loadProfile();
    const r = recordGame(p, {
      won,
      score,
      difficulty: `groups-${diff}`,
      daily: mode === "daily" ? todayKey() : null,
      secs: time,
    });
    setProfile({ ...p });
    if (mode === "daily") {
      store(`gl-grp-daily-${todayKey()}`, 1);
      setDailyDone(true);
    }
    const share =
      mode === "daily"
        ? `${t.shareTitle(dailyNumber())}\n${finalGuesses.map((g) => g.map((lv) => SQUARE[lv]).join("")).join("\n")}\ngamelake.com`
        : undefined;
    if (won) {
      say("win", pick(t.nice));
      setTimeout(() => {
        grSfx.win();
        haptic([20, 40, 20, 40, 60]);
        particles.current?.fireworks();
      }, 300);
    } else {
      say("lost", t.lost);
      // show the groups that were left, one by one
      const left = puzzle.groups.filter((g) => !finalSolved.includes(g.id)).map((g) => g.id);
      left.forEach((id, i) =>
        setTimeout(() => {
          setSolved((cur) => [...cur, id]);
          setOrder((cur) => cur.filter((w) => !groupsById.get(id)!.words.includes(w)));
        }, 400 + i * 450),
      );
    }
    setTimeout(
      () =>
        setEnd({
          result: won ? "won" : "lost",
          title: won ? t.solved : t.lost,
          body: won ? t.solvedBody : t.lostBody,
          stars: won ? stars : undefined,
          cells: [
            { label: c.score, value: score.toLocaleString(locale) },
            { label: c.time, value: fmt(time) },
            { label: t.mistakes, value: String(MISTAKES - finalMistakes) },
          ],
          xp: r.xpGained,
          hats: r.newHats,
          leveled: r.leveledUp,
          share,
          primary: { label: c.playAgain, onClick: () => begin(mode === "daily" ? "medium" : mode) },
        }),
      won ? 1500 : 2600,
    );
  };

  const correct = (g: Group) => {
    const nextSolved = [...solved, g.id];
    setSolved(nextSolved);
    setFresh(g.id);
    setOrder((cur) => cur.filter((w) => !g.words.includes(w)));
    setSel([]);
    setLesson(null);
    const pt = centerOfBoard();
    particles.current?.ripple(pt.x, pt.y, 160, ["", "#C8F53B", "#1FD1C1", "#FF8A57", "#A08CFF"][g.level]);
    grSfx.cascade(8 + g.level * 2);
    haptic([10, 30, 10]);
    say("happy", pick(t.nice));
    return nextSolved;
  };

  const miss = (oneAway: boolean) => {
    setShake(true);
    grSfx.unflag();
    haptic([30, 30, 30]);
    say("nervous", oneAway ? t.oneAway : pick(t.wrong));
    setTimeout(() => setShake(false), 520);
  };

  onReply.current = (d) => {
    if (!race) return;
    const r = d as { ok?: Group; miss?: boolean; oneAway?: boolean; mistakes?: number };
    busy.current = false;
    if (r.ok) {
      setRaceGroups((cur) => [...cur, r.ok!]);
      correct(r.ok);
    } else if (r.miss) {
      setMistakes(r.mistakes ?? mistakes + 1);
      miss(!!r.oneAway);
    }
  };

  const toggle = (w: string) => {
    if (!playing || busy.current) return;
    unlock();
    if (sel.includes(w)) setSel(sel.filter((x) => x !== w));
    else if (sel.length < 4) setSel([...sel, w]);
    else return;
    grSfx.tap();
    haptic(4);
  };

  const submit = () => {
    if (!playing || busy.current) return;
    if (sel.length !== 4) return say("think", t.pickFour);
    const key = keyOf(sel);
    if (tried.includes(key)) return say("think", t.tried);
    unlock();
    setTried([...tried, key]);
    busy.current = true;
    setHop(true);
    setTimeout(() => {
      setHop(false);
      if (race) {
        table.send({ t: "race", d: { words: sel } });
        return;
      }
      busy.current = false;
      const levels = sel.map(levelOf);
      const nextGuesses = [...guesses, levels];
      setGuesses(nextGuesses);
      const { group, oneAway } = judge(puzzle, sel, solved);
      if (group) {
        const nextSolved = correct(group);
        if (nextSolved.length === 4) endRound(true, nextSolved, nextGuesses, mistakes);
      } else {
        const m = mistakes + 1;
        setMistakes(m);
        miss(oneAway);
        if (m >= MISTAKES) {
          setSel([]);
          endRound(false, solved, nextGuesses, m);
        }
      }
    }, 420);
  };

  const useTeach = () => {
    if (!playing || race) return;
    unlock();
    const l = teach(puzzle, solved);
    if (!l) return;
    const text = t.teach(l.group.name, l.word);
    setLesson({ text, word: l.word });
    setSel([l.word]);
    say("think", text);
    grSfx.flag();
  };

  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "daily", label: c.daily, daily: true, done: dailyDone },
    ...onlineMode(table, embedded, "race", o.race),
  ];
  const hideBoard = race && (counting || table.phase !== "live");
  const left = MISTAKES - mistakes;

  return (
    <GameShell
      locale={locale}
      room={{ id: "groups", title: gameName("groups", locale), board: true }}
      scene="crossword"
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
          <Stat label={`${solved.length}/4`}>
            <StarIcon />
            <b>{solved.length}/4</b>
          </Stat>
        </>
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      progress={solved.length * 25}
      end={end}
      help={t.help}
      lesson={race ? null : (lesson?.text ?? null)}
      teach={!race ? { onClick: useTeach, disabled: !playing } : null}
      overlay={
        race && !end ? (
          table.phase !== "live" ? (
            <OnlineOverlay table={table} locale={locale} game="groups" />
          ) : (
            <RaceCountdown table={table} locale={locale} game="groups" />
          )
        ) : undefined
      }
      below={
        <div className={s.below}>
          {race && <RaceStrip table={table} locale={locale} />}
          <div className={sh.controls}>
            <button type="button" className={`${sh.btn} ${s.tool}`} onClick={() => playing && setOrder(shuffled(order))} disabled={!playing}>
              {t.shuffle}
            </button>
            <button type="button" className={`${sh.btn} ${s.tool}`} onClick={() => setSel([])} disabled={!playing || !sel.length}>
              {t.deselect}
            </button>
            <button type="button" className={`${sh.btn} ${s.tool} ${s.submit}`} onClick={submit} disabled={!playing || sel.length !== 4}>
              {t.submit}
            </button>
          </div>
          {race && <OnlineBar table={table} locale={locale} showTurn={false} />}
          {!race && (
            <div className={sh.controls}>
              <button data-newgame type="button" className={`${sh.btn} ${s.tool}`} onClick={() => begin(mode)}>
                {c.newGame}
              </button>
            </div>
          )}
        </div>
      }
    >
      <div className={s.wrap} style={hideBoard ? { filter: "blur(10px)" } : undefined} aria-hidden={hideBoard || undefined}>
        <div className={s.slab} ref={boardRef}>
          {foundGroups.map((g) => (
            <div
              key={g.id}
              className={`${s.bar} ${fresh === g.id ? s.barNew : ""}`}
              style={{ "--lv": `var(--lv${g.level})` } as CSSProperties}
              role="status"
            >
              <b>{g.name}</b>
              <span>{g.words.join(" · ")}</span>
            </div>
          ))}
          <div className={`${s.grid} ${shake ? s.shake : ""}`} role="group" aria-label={t.board}>
            {order.map((w, i) => {
              const on = sel.includes(w);
              return (
                <button
                  key={w}
                  type="button"
                  className={`${s.tile} ${on ? s.on : ""} ${on && hop ? s.hop : ""} ${lesson?.word === w ? s.teach : ""}`}
                  style={{ "--k": sel.indexOf(w), "--i": i } as CSSProperties}
                  aria-pressed={on}
                  aria-label={w}
                  onClick={() => toggle(w)}
                >
                  <TileWord w={w} />
                </button>
              );
            })}
          </div>
          <div className={s.lives} aria-label={`${t.mistakes}: ${left}`} role="img">
            <span className={s.livesLabel}>{t.mistakes}</span>
            {Array.from({ length: MISTAKES }, (_, k) => (
              <span key={k} className={`${s.pad} ${k >= left ? s.padGone : ""}`} aria-hidden="true" />
            ))}
          </div>
        </div>
      </div>
      {race && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}
