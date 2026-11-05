"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type FormEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { useTableSize } from "../cards/useTableSize";
import { keyboards } from "../wordguess/engine";
import { dailyNumber, todayKey } from "../minesweeper/engine";
import { GameShell, Stat, type EndCard } from "../shared/GameShell";
import { chrome, vsStrings } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, noise, sfx, tone, unlock } from "../shared/sfx";
import sh from "../shared/shell.module.css";
import { dayBefore, takeDailyLink } from "../shared/dailies";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay, RaceCountdown, RaceStrip, useRaceClock } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { Chalkboard, type BoardState } from "./Chalkboard";
import {
  DAILY_LEVEL,
  MISSES,
  RACE_LEVEL,
  dailyIndex,
  guess,
  isSolved,
  letterOrder,
  letters,
  missesOf,
  normalizeKey,
  pattern,
  randomPick,
  starsFor,
  strokesShown,
  suggest,
  toWord,
  type Level,
} from "./engine";
import { hmStrings } from "./strings";
import { allWords, categoryWords, dailyList, playCategories } from "./words";
import s from "./hangman.module.css";

type Mode = Level | "daily" | "2p" | "race";
type Status = "playing" | "won" | "lost";
/** Practice game in progress (one slot per language). */
type Save = { mode: Level; catId: string; cat: string; word: string; g: string[]; teaches: number };
/** Today's daily, per language: letters tried and, once finished, the result. */
type DailySave = { g: string[]; done?: boolean; won?: boolean; xp?: number };
/** Two players on one device: who sets the word this round, and the score. */
type Two = { setter: 1 | 2; score: [number, number]; phase: "setup" | "play" };
/** Race: what this seat knows of the table's word. */
type RaceMine = { g: string[]; p: (string | null)[]; m: number };

const BONUS: Record<Level | "daily", number> = { easy: 0, medium: 60, hard: 150, daily: 100 };
const TWO_MISSES = MISSES.medium;

/** Word Guess's everyday words, loaded with the game (Medium's "Everyday words" and Teach me). */
const loadEveryday: Record<Locale, () => Promise<{ default: string[] }>> = {
  en: () => import("../wordguess/words/en.answers.json"),
  es: () => import("../wordguess/words/es.answers.json"),
  pt: () => import("../wordguess/words/pt.answers.json"),
  tr: () => import("../wordguess/words/tr.answers.json"),
  fr: () => import("../wordguess/words/fr.answers.json"),
  de: () => import("../wordguess/words/de.answers.json"),
};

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

const saveKey = (l: Locale) => `gl-hm-save-${l}`;
const dailyKey = (l: Locale) => `gl-hm-daily-${l}-${todayKey()}`;
const recentKey = (l: Locale) => `gl-hm-recent-${l}`;
/** Hangman's own daily streak (days in a row with the Daily word found), across languages. */
const STREAK_KEY = "gl-hm-dstreak";
type DailyStreak = { last: string; n: number };
function dailyStreakNow(): number {
  const d = store<DailyStreak>(STREAK_KEY);
  return d && (d.last === todayKey() || d.last === dayBefore(todayKey())) ? d.n : 0;
}
function noteDaily(won: boolean): number {
  const d = store<DailyStreak>(STREAK_KEY);
  const today = todayKey();
  if (d?.last === today) return d.n;
  const n = won ? (d && d.last === dayBefore(today) ? d.n + 1 : 1) : 0;
  store<DailyStreak>(STREAK_KEY, { last: today, n });
  return n;
}

const pick = <T,>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)];
const levelOf = (m: Mode): Level => (m === "easy" || m === "medium" || m === "hard" ? m : m === "race" ? RACE_LEVEL : DAILY_LEVEL);

/** A gentle splash for the last miss. */
function splashSound() {
  noise(0.55, { from: 2600, to: 380, vol: 0.32, delay: 0.95 });
  tone(240, 0.25, { type: "sine", vol: 0.12, slide: 0.45, delay: 0.95 });
  tone(700, 0.08, { type: "sine", vol: 0.08, slide: 1.6, delay: 1.25 });
}

export function Hangman({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const t = hmStrings[locale];
  const o = onlineStrings[locale];

  const [everyday, setEveryday] = useState<string[] | null>(null);
  const [mode, setMode] = useState<Mode>("daily");
  const [word, setWord] = useState("");
  const [cat, setCat] = useState<string | null>(null);
  const [catId, setCatId] = useState<string | null>(null);
  const [guessed, setGuessed] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>("playing");
  const [teaches, setTeaches] = useState(0);
  const [lesson, setLesson] = useState<{ text: string; letter: string } | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState("");
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [dailyDone, setDailyDone] = useState(false);
  const [two, setTwo] = useState<Two>({ setter: 1, score: [0, 0], phase: "setup" });
  const twoRef = useRef(two);
  twoRef.current = two;
  const [secret, setSecret] = useState("");
  const [hint, setHint] = useState("");
  const [showSecret, setShowSecret] = useState(false);
  const [setupErr, setSetupErr] = useState(false);
  /** Slots just turned over (for the splash under each). */
  const [fresh, setFresh] = useState<number[]>([]);
  const wrap = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const slots = useRef<(HTMLSpanElement | null)[]>([]);
  const particles = useRef<ParticlesHandle>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const later = (fn: () => void, ms: number) => {
    timers.current.push(setTimeout(fn, ms));
  };
  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => () => clearTimers(), []);

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  // ---- race: the table picks the word and checks every letter -------------------------------
  const embedded = !!useEmbed();
  const race = mode === "race";
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [rmine, setRmine] = useState<RaceMine>({ g: [], p: [], m: 0 });
  /** Letters sent to the table that haven't come back yet. */
  const [pending, setPending] = useState<string[]>([]);
  const raceRound = useRef(0);
  const revealed = useRef<string | null>(null);
  const onReplyRef = useRef<(r: RaceMine & { l: string; hit?: boolean; dup?: boolean }) => void>(() => {});
  const beginRef = useRef<(m: Mode, fresh?: boolean) => void>(() => {});
  const table = useTable({
    game: "hangman",
    locale,
    onNoOpponent: () => {
      beginRef.current("medium", true);
      say("happy", o.hopSits);
    },
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (!mine) sfx.pop(4);
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
    onReply: (d) => {
      const r = d as RaceMine & { l?: string; hit?: boolean; dup?: boolean };
      if (r && typeof r.l === "string" && Array.isArray(r.g)) onReplyRef.current(r as RaceMine & { l: string });
    },
  });
  const reasonRef = useRef<string | null>(null);
  reasonRef.current = table.view?.reason ?? null;
  const setRaceEnd = useCallback(
    (e: EndCard | null) => {
      if (!e) return setEnd(null);
      const w = revealed.current;
      later(
        () =>
          setEnd({
            ...e,
            title: e.result === "draw" && reasonRef.current === "draw" ? t.race.bothOut : e.title,
            body: w ? t.race.wordWas(w) : e.body,
            cells: w ? [...e.cells, { label: t.word, value: w }] : e.cells,
          }),
        1400,
      );
    },
    [t],
  );
  const round = useOnlineRound({
    table,
    locale,
    game: "hangman",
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
  const outNow = !!view?.race?.out?.[view.you];
  const raceLive = round.live && !counting && !outNow;
  const pub = (view?.race?.pub ?? null) as { len?: number; cat?: string; max?: number } | null;

  // ---- words ---------------------------------------------------------------------------------
  const dict = useMemo(() => allWords(locale, everyday), [locale, everyday]);
  const order = useMemo(() => letterOrder(dict, locale), [dict, locale]);

  const untilTomorrow = () => {
    const now = new Date();
    const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    const mins = Math.max(1, Math.ceil((next.getTime() - now.getTime()) / 60000));
    return t.dailyDone(Math.floor(mins / 60), mins % 60);
  };

  /** Spoiler-free result: one square per letter tried, lime for a hit, dark for a miss. */
  const shareOf = (w: string, g: string[], won: boolean, max: number, m: Mode) => {
    const ws = new Set(letters(w));
    const row = g.map((ch) => (ws.has(ch) ? "🟩" : "⬛")).join("");
    const head = m === "daily" ? `${c.dailyTitle(dailyNumber())} · ` : "";
    return `${head}${letters(w).length} 🔤 · ${missesOf(w, g)}/${max} ✖️\n${row}${won ? " 🎉" : " 💦"}`;
  };

  const endCard = useCallback(
    (m: Mode, w: string, g: string[], won: boolean, xp: number, hats: Profile["hats"], leveled: boolean, p: Profile | null): EndCard => {
      const max = MISSES[levelOf(m)];
      const miss = missesOf(w, g);
      const st = starsFor(miss, max);
      return {
        result: won ? "won" : "lost",
        title: won ? t.wonTitles[3 - st] : t.lostTitle,
        body: won ? t.wonBody(miss, max) : t.lostBody(w),
        stars: won ? st : undefined,
        cells: [
          { label: t.word, value: w },
          { label: t.misses, value: `${miss}/${max}` },
          m === "daily"
            ? { label: t.dailyStreak, value: String(dailyStreakNow()) }
            : { label: t.streak, value: String(p?.streak ?? 0) },
        ],
        share: shareOf(w, g, won, max, m),
        xp,
        hats,
        leveled,
        primary:
          m === "daily"
            ? { label: t.practice, onClick: () => beginRef.current("medium", true) }
            : { label: c.playAgain, onClick: () => beginRef.current(m, true) },
      };
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, c],
  );

  const begin = useCallback(
    (m: Mode, freshGame = false) => {
      if (!everyday) return;
      clearTimers();
      setMode(m);
      setLesson(null);
      setEnd(null);
      setFresh([]);
      setTeaches(0);
      setStatus("playing");
      if (m === "race") {
        setWord("");
        setCat(null);
        setCatId(null);
        setGuessed([]);
        setRmine({ g: [], p: [], m: 0 });
        setPending([]);
        raceRound.current = 0;
        revealed.current = null;
        say("idle", t.race.intro);
        return;
      }
      if (m === "2p") {
        setWord("");
        setCat(null);
        setCatId(null);
        setGuessed([]);
        setSecret("");
        setHint("");
        setShowSecret(false);
        setSetupErr(false);
        // a fresh 2-player game starts with Player 1 choosing and the score at 0–0
        const nx: Two = freshGame ? { setter: 1, score: [0, 0], phase: "setup" } : { ...twoRef.current, phase: "setup" };
        twoRef.current = nx;
        setTwo(nx);
        say("think", t.two.typing(nx.setter, nx.setter === 1 ? 2 : 1));
        return;
      }
      if (m === "daily") {
        const list = dailyList(locale);
        const p = list[dailyIndex(list.length, locale, todayKey())];
        const d = store<DailySave>(dailyKey(locale));
        const g = (d?.g ?? []).filter((ch) => typeof ch === "string");
        setWord(p.word);
        setCat(p.cat);
        setCatId(p.catId);
        setGuessed(g);
        if (d?.done) {
          const won = !!d.won;
          setStatus(won ? "won" : "lost");
          say(won ? "win" : "idle", untilTomorrow());
          setEnd(endCard("daily", p.word, g, won, d.xp ?? 0, [], false, loadProfile()));
        } else say("idle", `${c.dailyTitle(dailyNumber())}: ${t.hop.start(p.cat, letters(p.word).length)}`);
        return;
      }
      const cats = playCategories(locale, m, everyday);
      const sv = store<Save>(saveKey(locale));
      if (
        !freshGame &&
        sv &&
        sv.mode === m &&
        Array.isArray(sv.g) &&
        cats.some((x) => x.id === sv.catId && x.words.includes(sv.word)) &&
        !isSolved(sv.word, sv.g) &&
        missesOf(sv.word, sv.g) < MISSES[m]
      ) {
        setWord(sv.word);
        setCat(sv.cat);
        setCatId(sv.catId);
        setGuessed(sv.g);
        setTeaches(sv.teaches ?? 0);
        say("idle", t.hop.start(sv.cat, letters(sv.word).length));
        return;
      }
      const recent = store<string[]>(recentKey(locale)) ?? [];
      const p = randomPick(cats, Math.random, recent);
      store(recentKey(locale), [p.word, ...recent.filter((w) => w !== p.word)].slice(0, 60));
      setWord(p.word);
      setCat(p.cat);
      setCatId(p.catId);
      setGuessed([]);
      store<Save>(saveKey(locale), { mode: m, catId: p.catId, cat: p.cat, word: p.word, g: [], teaches: 0 });
      say("idle", t.hop.start(p.cat, letters(p.word).length));
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [everyday, locale, t, c, say, endCard],
  );
  beginRef.current = begin;
  const deepLink = useRef<boolean | null>(null);

  // load the everyday words, then open today's daily (or practice once it's done)
  useEffect(() => {
    let live = true;
    deepLink.current ??= takeDailyLink();
    setProfile(loadProfile());
    loadEveryday[locale]()
      .then((m) => live && setEveryday(m.default))
      .catch(() => live && setEveryday([]));
    return () => {
      live = false;
    };
  }, [locale]);

  useEffect(() => {
    if (!everyday) return;
    const done = !!store<DailySave>(dailyKey(locale))?.done;
    setDailyDone(done);
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      begin("race");
      void table.join(code.toUpperCase());
      return;
    }
    const sv = store<Save>(saveKey(locale));
    if (!deepLink.current && done && sv && sv.g?.length) begin(sv.mode);
    else begin(deepLink.current || !done ? "daily" : "medium");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [everyday]);

  // ---- playing -------------------------------------------------------------------------------
  const max = race ? (pub?.max ?? MISSES[RACE_LEVEL]) : mode === "2p" ? TWO_MISSES : MISSES[levelOf(mode)];
  const pat: (string | null)[] = race
    ? rmine.p.length
      ? rmine.p
      : Array.from({ length: pub?.len ?? 0 }, () => null)
    : pattern(word, guessed);
  const tried = race ? rmine.g : guessed;
  const misses = race ? rmine.m : missesOf(word, guessed);
  const missed = tried.filter((ch) => !pat.includes(ch));

  /** Splashes under the slots that just turned over, and Hops' word on it. */
  const react = (ch: string, positions: number[], missesNow: number, maxNow: number) => {
    if (positions.length) {
      positions.forEach((_, k) => later(() => sfx.pop(k + 2), k * 70));
      haptic(8);
      setFresh(positions);
      later(() => {
        const st = stage.current?.getBoundingClientRect();
        if (!st) return;
        for (const i of positions) {
          const r = slots.current[i]?.getBoundingClientRect();
          if (r) particles.current?.splash(r.left - st.left + r.width / 2, r.top - st.top + r.height / 2, 0.55);
        }
      }, 160);
      say("happy", positions.length > 1 ? t.hop.hitMany(ch, positions.length) : pick(t.hop.hit)(ch));
    } else {
      sfx.unflag();
      haptic([14, 40, 14]);
      if (missesNow === maxNow - 1) say("nervous", t.hop.last);
      else if (missesNow < maxNow) say("think", pick(t.hop.miss)(ch));
    }
  };

  const finish = (g: string[], won: boolean) => {
    setStatus(won ? "won" : "lost");
    setLesson(null);
    const m = mode;
    if (won) {
      particles.current?.fireworks();
      sfx.win();
      haptic([10, 30, 10, 30, 20]);
    } else {
      splashSound();
      haptic([30, 60, 30]);
    }
    if (m === "2p") {
      const guesser = two.setter === 1 ? 2 : 1;
      const score: [number, number] = [two.score[0], two.score[1]];
      score[(won ? guesser : two.setter) - 1]++;
      const after: Two = { ...two, score };
      setTwo(after);
      const p = profile ?? loadProfile();
      const r = recordGame(p, { won: true, score: 0, difficulty: "hangman-2p" });
      setProfile({ ...p });
      say(won ? "win" : "happy", won ? t.two.found(guesser) : t.hop.splash(word));
      later(
        () =>
          setEnd({
            result: "won",
            title: won ? t.two.found(guesser) : t.two.survived(two.setter),
            body: t.lostBody(word),
            cells: [
              { label: t.two.player(1), value: String(score[0]) },
              { label: t.two.player(2), value: String(score[1]) },
              { label: t.word, value: word },
            ],
            xp: r.xpGained,
            hats: r.newHats,
            leveled: r.leveledUp,
            primary: {
              label: t.two.nextRound,
              onClick: () => {
                // the guesser now chooses the word
                twoRef.current = { ...after, setter: after.setter === 1 ? 2 : 1 };
                beginRef.current("2p");
              },
            },
          }),
        won ? 1300 : 2300,
      );
      return;
    }
    const lv = levelOf(m);
    const mx = MISSES[lv];
    const miss = missesOf(word, g);
    const sc = won
      ? Math.max(50, (mx - miss) * 80 + letters(word).length * 12 + BONUS[m === "daily" ? "daily" : lv] - teaches * (m === "easy" ? 0 : 40))
      : 0;
    const p = profile ?? loadProfile();
    const r = recordGame(p, { won, score: sc, difficulty: `hangman-${lv}`, daily: m === "daily" ? todayKey() : null });
    setProfile({ ...p });
    if (m === "daily") {
      store<DailySave>(dailyKey(locale), { g, done: true, won, xp: r.xpGained });
      noteDaily(won);
      setDailyDone(true);
    } else store(saveKey(locale), null);
    say(won ? "win" : "lost", won ? t.wonTitles[3 - starsFor(miss, mx)] : m === "daily" ? `${t.hop.splash(word)} ${untilTomorrow()}` : t.hop.splash(word));
    later(() => setEnd({ ...endCard(m, word, g, won, r.xpGained, r.newHats, r.leveledUp, p), newBest: r.newBestScore }), won ? 1400 : 2400);
  };

  const onLetter = (raw: string) => {
    const ch = normalizeKey(raw, locale);
    if (!ch || end || status !== "playing") return;
    if (mode === "2p" && two.phase !== "play") return;
    unlock();
    if (race) {
      if (!raceLive || rmine.g.includes(ch) || pending.includes(ch)) return;
      setPending((x) => [...x, ch]);
      sfx.tap();
      setLesson(null);
      table.send({ t: "race", d: { letter: ch } });
      return;
    }
    if (!word) return;
    const g = guess(guessed, ch, locale);
    if (!g) return;
    setGuessed(g);
    setLesson(null);
    if (mode === "daily") store<DailySave>(dailyKey(locale), { g });
    else if (mode !== "2p" && catId && cat)
      store<Save>(saveKey(locale), { mode: levelOf(mode), catId, cat, word, g, teaches });
    const positions = letters(word)
      .map((x, i) => (x === ch ? i : -1))
      .filter((i) => i >= 0);
    const missNow = missesOf(word, g);
    react(ch, positions, missNow, max);
    if (isSolved(word, g)) finish(g, true);
    else if (missNow >= max) finish(g, false);
  };
  const onLetterRef = useRef(onLetter);
  onLetterRef.current = onLetter;

  // race replies: the table tells us where the letter is (or that it isn't)
  onReplyRef.current = (r) => {
    setPending((x) => x.filter((ch) => ch !== r.l));
    if (r.dup) return;
    const before = rmine.p;
    setRmine({ g: r.g, p: r.p, m: r.m });
    const positions = r.p.map((x, i) => (x === r.l && !before[i] ? i : -1)).filter((i) => i >= 0);
    react(r.l, positions, r.m, max);
    if (r.p.length && r.p.every(Boolean)) {
      setStatus("won");
      sfx.win();
      haptic([10, 30, 10, 30, 20]);
    } else if (r.m >= max) {
      setStatus("lost");
      splashSound();
      say("nervous", t.race.youOut);
    }
  };

  // a new race round: a blank word for the table's pick
  useEffect(() => {
    if (!race || !view?.race || view.round === raceRound.current) return;
    raceRound.current = view.round;
    clearTimers();
    revealed.current = null;
    const mine = view.race.mine as RaceMine | undefined;
    setRmine(mine && Array.isArray(mine.g) ? mine : { g: [], p: [], m: 0 });
    setPending([]);
    setFresh([]);
    setStatus("playing");
    say("think", o.getReady);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, view?.round, view?.race]);
  // back after a dropped connection: the table's letters are the truth
  const mineView = view?.race?.mine as RaceMine | undefined;
  useEffect(() => {
    if (!race || !mineView || !Array.isArray(mineView.g) || mineView.g.length <= rmine.g.length) return;
    setRmine(mineView);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, mineView]);
  useEffect(() => setPending([]), [table.connected]);
  // the round is over: show the word to everyone
  useEffect(() => {
    if (!race || view?.status !== "over") return;
    const w = (view.race?.reveal as { answer?: string } | undefined)?.answer ?? null;
    revealed.current = w;
    const won = view.winner === view.you;
    setStatus(won ? "won" : "lost");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, view?.status, view?.round]);
  // left the table (or it closed): a blank board for the next opponent
  useEffect(() => {
    if (race && table.phase !== "live" && raceRound.current !== 0) beginRef.current("race");
  }, [race, table.phase]);
  const wasCounting = useRef(false);
  useEffect(() => {
    if (wasCounting.current && !counting && race && view?.status === "playing") {
      say("happy", pub?.cat && pub.len ? `${o.go} ${t.hop.start(pub.cat, pub.len)}` : o.go);
      sfx.flag();
    }
    wasCounting.current = counting;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [counting, race, view?.status]);
  const theyOut = !!view?.race?.out?.some((x, i) => x && i !== view.you);
  useEffect(() => {
    if (!race || !theyOut || !view || view.status !== "playing" || outNow) return;
    say("happy", t.race.theyOut(round.nameOf(view.seats.findIndex((_, i) => i !== view.you))));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, theyOut]);

  // physical keyboard
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.key.length < 1) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      const ch = normalizeKey(e.key, locale);
      if (!ch) return;
      e.preventDefault();
      onLetterRef.current(ch);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [locale]);

  // "Teach me": the letter in the most words that still fit, with one line on why
  const teach = () => {
    if (status !== "playing" || !word || race) return;
    const cw = catId ? categoryWords(locale, catId, everyday) : [];
    const sg = suggest(pat, guessed, cw, dict, order);
    if (!sg) return;
    const text = t.lesson(sg, cat);
    setLesson({ text, letter: sg.letter });
    setTeaches((n) => n + 1);
    sfx.flag();
    say("think", text);
  };

  // two players: the secret word is typed, then hidden
  const startTwo = (e: FormEvent) => {
    e.preventDefault();
    const w = toWord(secret.replace(/\s+$/, ""), locale);
    const n = w ? letters(w).length : 0;
    if (!w || n < 2 || n > 14) {
      setSetupErr(true);
      sfx.unflag();
      return;
    }
    const hintText = hint.trim().slice(0, 32);
    setWord(w);
    setCat(hintText || null);
    setCatId(null);
    setGuessed([]);
    setSecret("");
    setShowSecret(false);
    setSetupErr(false);
    setStatus("playing");
    setTwo((x) => ({ ...x, phase: "play" }));
    const guesser = two.setter === 1 ? 2 : 1;
    say("idle", `${t.two.guess(guesser)} ${hintText ? t.hop.start(hintText, n) : t.hop.startFree(n)}`);
    sfx.flag();
  };

  const size = useTableSize(wrap, !!everyday);
  if (!everyday) return <div style={{ minHeight: 640 }} />;

  const W = Math.max(280, size.w);
  const phone = W < 520;
  const boardW = Math.round(Math.min(W - 8, phone ? 380 : 470, Math.max(220, (size.avail - (phone ? 690 : 560) - (race ? 90 : 0)) * 1.6)));
  const n = pat.length;
  const gap = n > 10 ? 3 : phone ? 5 : 7;
  const tile = Math.max(18, Math.min(phone ? 38 : 48, Math.floor((W - 8 - gap * Math.max(0, n - 1)) / Math.max(1, n))));
  const twoSetup = mode === "2p" && two.phase === "setup";
  const playing = status === "playing" && !twoSetup && !(race && outNow);
  // the figure goes for a swim only when the misses run out (in a race the other player may simply win first)
  const boardState: BoardState = status === "won" ? "won" : misses >= max ? "lost" : "play";
  const showWord = status === "lost" ? (race ? revealed.current : word) : null;
  const showLetters = showWord ? letters(showWord) : null;
  const keyMark = (ch: string) => (tried.includes(ch) ? (pat.includes(ch) ? "hit" : "miss") : undefined);
  const canTeach = !race && !twoSetup && (mode !== "2p" || two.phase === "play");
  const hideBoard = race && (counting || table.phase !== "live");
  const raceCat = race ? (pub?.cat ?? null) : cat;
  const kb = keyboards[locale];

  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "daily", label: c.daily, daily: true, done: dailyDone },
    { id: "2p", label: vsStrings[locale].twoPlayer },
    ...onlineMode(table, embedded, "race", o.race),
  ];

  return (
    <GameShell
      locale={locale}
      scene="wordsearch"
      modes={modes}
      mode={mode}
      onMode={(m) => {
        if (race && m !== "race") table.leave();
        if (m === "race") table.setProblem(null);
        begin(m as Mode, m === "2p");
      }}
      stats={
        <>
          <Stat label={t.misses}>
            <span aria-hidden="true">✖️</span>
            <b>
              {misses}/{max}
            </b>
          </Stat>
          {mode === "2p" ? (
            <Stat label={`${t.two.player(1)} · ${t.two.player(2)}`}>
              <span aria-hidden="true">🏅</span>
              <b>
                {two.score[0]}–{two.score[1]}
              </b>
            </Stat>
          ) : (
            !race && (
              <Stat label={mode === "daily" ? t.dailyStreak : t.streak} hot={(mode === "daily" ? dailyStreakNow() : (profile?.streak ?? 0)) >= 3}>
                <span aria-hidden="true">🔥</span>
                <b>{mode === "daily" ? dailyStreakNow() : (profile?.streak ?? 0)}</b>
              </Stat>
            )
          )}
        </>
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      progress={n ? Math.round((pat.filter(Boolean).length / n) * 100) : 0}
      end={end}
      help={t.help}
      coach={{ id: "hangman", title: t.coachTitle, steps: t.coach, ok: t.ok }}
      lesson={lesson?.text ?? null}
      teach={canTeach ? { onClick: teach, disabled: !playing } : null}
      overlay={
        race && !end ? (
          table.phase !== "live" ? (
            <OnlineOverlay table={table} locale={locale} game="hangman" />
          ) : (
            <RaceCountdown table={table} locale={locale} game="hangman" />
          )
        ) : undefined
      }
      below={
        <div className={s.below}>
          {race && <RaceStrip table={table} locale={locale} />}
          {!twoSetup && <div className={s.kb} role="group" aria-label={t.keyboard}>
            {kb.map((row, r) => (
              <div key={r} className={s.kbRow} style={{ "--n": Math.max(10, Array.from(row).length) } as CSSProperties}>
                {Array.from(row).map((ch) => {
                  const mk = keyMark(ch);
                  return (
                    <button
                      key={ch}
                      type="button"
                      className={`${s.key} ${lesson?.letter === ch ? s.keyTeach : ""}`}
                      data-mark={mk}
                      data-pending={pending.includes(ch) || undefined}
                      disabled={!!mk || !playing}
                      onPointerDown={(e) => e.preventDefault()}
                      onClick={() => onLetter(ch)}
                      aria-label={mk ? `${ch}, ${mk === "hit" ? t.keyHit : t.keyMiss}` : ch}
                    >
                      {ch}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>}
          {race && <OnlineBar table={table} locale={locale} showTurn={false} />}
          {!race && (
            <div className={sh.controls}>
              <button type="button" className={sh.btn} onClick={() => begin(mode === "daily" ? "medium" : mode, mode !== "2p")}>
                {mode === "daily" ? t.practice : c.newGame}
              </button>
            </div>
          )}
        </div>
      }
    >
      <div ref={wrap} className={s.wrap} aria-hidden={hideBoard || undefined}>
        {size.w > 0 && (
          <>
            {!twoSetup && <Chalkboard
              strokes={strokesShown(Math.min(misses, max), max)}
              missed={missed}
              state={boardState}
              worried={playing && misses === max - 1}
              label={t.board(Math.max(0, max - misses))}
              width={boardW}
            />}
            {!twoSetup && (raceCat || mode === "2p") && (
              <div className={s.cat}>
                {raceCat ? (
                  <>
                    {t.category}: <b>{raceCat}</b>
                  </>
                ) : (
                  t.freeWord
                )}
              </div>
            )}
            {!twoSetup && n > 0 && (
              <div
                className={`${s.word} ${status === "won" ? s.won : ""}`}
                style={{ "--tile": `${tile}px`, "--gap": `${gap}px` } as CSSProperties}
                role="group"
                aria-label={t.word}
              >
                {pat.map((ch, i) => {
                  const miss = !ch && showLetters ? showLetters[i] : null;
                  return (
                    <span
                      key={`${i}-${ch ?? miss ?? ""}`}
                      ref={(el) => {
                        slots.current[i] = el;
                      }}
                      className={s.slot}
                      data-on={ch ? true : undefined}
                      data-missing={miss ? true : undefined}
                      style={{
                        animationDelay: status === "won" && ch ? `${i * 70}ms` : miss ? `${1200 + i * 60}ms` : fresh.includes(i) ? `${fresh.indexOf(i) * 70}ms` : undefined,
                      }}
                      aria-label={ch ?? miss ?? t.hidden}
                    >
                      {ch ?? miss ?? ""}
                    </span>
                  );
                })}
              </div>
            )}
          </>
        )}
        {twoSetup && (
          <form className={s.setup} onSubmit={startTwo}>
            <div className={s.setupCard}>
              <h2>{t.two.setupTitle(two.setter, two.setter === 1 ? 2 : 1)}</h2>
              <label className={s.field}>
                {t.two.secret}
                <span className={s.inputRow}>
                  <input
                    className={s.input}
                    type={showSecret ? "text" : "password"}
                    value={secret}
                    onChange={(e) => {
                      setSecret(e.target.value.slice(0, 20));
                      setSetupErr(false);
                    }}
                    autoComplete="off"
                    autoCapitalize="characters"
                    autoCorrect="off"
                    spellCheck={false}
                    maxLength={20}
                    lang={locale}
                  />
                  <button
                    type="button"
                    className={s.eye}
                    onClick={() => setShowSecret((x) => !x)}
                    aria-label={showSecret ? t.two.hide : t.two.show}
                    aria-pressed={showSecret}
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                      <path d="M2 12 C5 6.5 8.5 5 12 5 C15.5 5 19 6.5 22 12 C19 17.5 15.5 19 12 19 C8.5 19 5 17.5 2 12 Z" />
                      <circle cx="12" cy="12" r="3" />
                      {showSecret && <path d="M4 4 L20 20" />}
                    </svg>
                  </button>
                </span>
              </label>
              <label className={s.field}>
                {t.two.catHint}
                <input className={s.input} type="text" value={hint} onChange={(e) => setHint(e.target.value.slice(0, 32))} maxLength={32} autoComplete="off" />
              </label>
              {setupErr && (
                <p className={s.err} role="alert">
                  {t.two.bad}
                </p>
              )}
              <button type="submit" className={s.go}>
                {t.two.start}
              </button>
            </div>
          </form>
        )}
      </div>
      {race && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}
