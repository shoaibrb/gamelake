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
import { EmoteBubble, OnlineBar, OnlineOverlay } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { Chalkboard, type BoardState } from "./Chalkboard";
import {
  DAILY_LEVEL,
  MISSES,
  PARTY,
  TYPED,
  cleanClue,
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
  typedWord,
  type Level,
  guessKey,
} from "./engine";
import { hmStrings } from "./strings";
import KanaPad from "../shared/KanaPad";
import { GOJUON, romaji } from "../shared/kana";

/** Japanese keys: the plain kana of the gojūon table (voiced and small kana are guessed with them). */
const HIRAGANA_KEYS = GOJUON.flat().filter(Boolean);
import { allWords, categoryWords, dailyList, playCategories } from "./words";
import s from "./hangman.module.css";

type Mode = Level | "daily" | "2p" | "online";
type Status = "playing" | "won" | "lost";
/** Practice game in progress (one slot per language). */
type Save = { mode: Level; catId: string; cat: string; word: string; g: string[]; teaches: number };
/** Today's daily, per language: letters tried and, once finished, the result. */
type DailySave = { g: string[]; done?: boolean; won?: boolean; xp?: number };
/** Two players on one device: who sets the word this round, and the score. */
type Two = { setter: 1 | 2; score: [number, number]; phase: "setup" | "play" };
/** Online: the table's round as this seat sees it (tables/src/plugins/hangman.ts). The word itself comes
 *  only once the round is over, or to the person who set it. */
type PartyView = {
  phase: "set" | "guess" | "end";
  words: "host" | "table";
  setter: number | null;
  turn: number | null;
  len: number;
  p: (string | null)[];
  g: string[];
  by: number[];
  m: number;
  max: number;
  cat: string | null;
  pts: number[];
  last: { seat: number; l: string; hit: number; auto?: boolean } | null;
  solver: number | null;
  word?: string;
};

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
  it: () => import("../wordguess/words/it.answers.json"),
  pl: () => import("../wordguess/words/pl.answers.json"),
  nl: () => import("../wordguess/words/nl.answers.json"),
  sv: () => import("../wordguess/words/sv.answers.json"),
  ja: () => import("../wordguess/words/ja.answers.json"),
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
const levelOf = (m: Mode): Level => (m === "easy" || m === "medium" || m === "hard" ? m : DAILY_LEVEL);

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

  // ---- online: the table keeps the word; one person sets it, the others take turns guessing --------
  const embedded = !!useEmbed();
  const online = mode === "online";
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  /** The letter sent to the table that hasn't come back yet. */
  const [pending, setPending] = useState<string | null>(null);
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
  });
  const viewRef = useRef(table.view);
  viewRef.current = table.view;
  /** The online end card says who found the word (or whose word won) and shows the word. */
  const setPartyEnd = useCallback(
    (e: EndCard | null) => {
      if (!e) return setEnd(null);
      const v = viewRef.current;
      const g = v?.g as PartyView | undefined;
      if (!v || !g) return setEnd(e);
      const me = v.you;
      const nm = (i: number) => (v.seats[i]?.bot ? o.hop : (v.seats[i]?.name ?? ""));
      const title =
        g.solver !== null
          ? g.solver === me
            ? t.party.foundYou
            : t.party.found(nm(g.solver))
          : g.setter !== null
            ? g.setter === me
              ? t.party.survivedYou
              : t.party.survived(nm(g.setter))
            : t.party.nobody;
      const early = v.reason === "left" || v.reason === "timeout";
      setEnd({
        ...e,
        title: early ? e.title : title,
        body: g.word ? t.party.wordWas(g.word) : e.body,
        cells: [
          ...(g.word ? [{ label: t.word, value: g.word }] : []),
          { label: t.party.roundPoints, value: String(g.pts[me] ?? 0) },
          ...e.cells,
        ],
        primary: e.primary.label === o.rematch ? { ...e.primary, label: t.two.nextRound } : e.primary,
      });
    },
    [t, o],
  );
  const round = useOnlineRound({
    table,
    locale,
    game: "hangman",
    active: online,
    profile,
    setProfile,
    setEnd: setPartyEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
    narrate: false,
  });
  const view = round.view;
  const pv = online && table.phase === "live" ? (view?.g as PartyView | undefined) : undefined;
  const me = view?.you ?? -1;
  const nameOf = round.nameOf;
  const myTurn = !!pv && round.live && pv.phase === "guess" && pv.turn === me;
  /** Choosing the word right now. */
  const iSet = !!pv && pv.phase === "set" && pv.setter === me && view?.status === "playing";
  const isHost = !!view && view.host === me;
  /** People (not Hops) who could set the word instead of the current setter. */
  const setters = view && pv ? view.seats.map((p, i) => (p && !p.bot && i !== pv.setter ? i : -1)).filter((i) => i >= 0) : [];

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
      if (m === "online") {
        setWord("");
        setCat(null);
        setCatId(null);
        setGuessed([]);
        setPending(null);
        setSecret("");
        setHint("");
        setShowSecret(false);
        setSetupErr(false);
        say("idle", t.party.intro);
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
      begin("online");
      void table.join(code.toUpperCase());
      return;
    }
    const sv = store<Save>(saveKey(locale));
    if (!deepLink.current && done && sv && sv.g?.length) begin(sv.mode);
    else begin(deepLink.current || !done ? "daily" : "medium");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [everyday]);

  // ---- playing -------------------------------------------------------------------------------
  const max = online ? (pv?.max ?? PARTY.misses) : mode === "2p" ? TWO_MISSES : MISSES[levelOf(mode)];
  const pat: (string | null)[] = online ? (pv?.p ?? []) : pattern(word, guessed);
  const tried = online ? (pv?.g ?? []) : guessed;
  const misses = online ? (pv?.m ?? 0) : missesOf(word, guessed);
  const missed = tried.filter((ch) => !pat.includes(ch));

  /** Splashes under the slots that just turned over, and Hops' word on it (unless `talk` is false). */
  const react = (ch: string, positions: number[], missesNow: number, maxNow: number, talk = true) => {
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
      if (talk) say("happy", positions.length > 1 ? t.hop.hitMany(ch, positions.length) : pick(t.hop.hit)(ch));
    } else {
      sfx.unflag();
      haptic([14, 40, 14]);
      if (!talk) return;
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
    // Japanese: a kana is guessed by its plain form (が is guessed with か, っ with つ)
    const ch = guessKey(normalizeKey(raw, locale));
    if (!ch || end || status !== "playing") return;
    if (mode === "2p" && two.phase !== "play") return;
    unlock();
    if (online) {
      if (!myTurn || pending || !pv || pv.g.includes(ch)) return;
      setPending(ch);
      sfx.tap();
      table.send({ t: "move", m: { letter: ch } });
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

  // online: every new letter at the table gets its splash, and Hops says what it was and who's next
  const seen = useRef<{ key: string; p: (string | null)[] }>({ key: "", p: [] });
  useEffect(() => {
    if (!online || !pv || !view) return;
    const key = `${view.round}:${pv.g.length}`;
    const before = seen.current;
    seen.current = { key, p: pv.p };
    setPending(null);
    if (before.key === key || !pv.last || !pv.g.length || !before.key.startsWith(`${view.round}:`)) return;
    const positions = pv.p.map((x, i) => (x && !before.p[i] ? i : -1)).filter((i) => i >= 0);
    const talk = pv.phase === "guess";
    react(pv.last.l, positions, pv.m, pv.max, false);
    if (pv.phase === "end" && pv.solver === null) splashSound();
    if (!talk) return;
    const what = pv.last.auto ? t.party.auto(nameOf(pv.last.seat)) : positions.length ? t.party.hit(pv.last.l, positions.length) : t.party.miss(pv.last.l);
    const next = pv.turn === me ? t.party.yourGuess : t.party.theirGuess(nameOf(pv.turn));
    say(pv.m === pv.max - 1 ? "nervous" : positions.length ? "happy" : "think", `${what} ${next}`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, view?.round, pv?.g.length, pv?.turn]);
  // online: a new round, someone choosing the word, the guessing starting
  useEffect(() => {
    if (!online || !pv || !view || view.status !== "playing") return;
    if (pv.phase === "set") {
      clearTimers();
      setFresh([]);
      if (pv.setter === me) {
        setSecret("");
        setHint("");
        setShowSecret(false);
        setSetupErr(false);
        say("idle", t.party.youChoose);
      } else say("think", t.party.choosing(nameOf(pv.setter)));
    } else if (pv.phase === "guess" && pv.g.length === 0) {
      clearTimers();
      setFresh([]);
      sfx.flag();
      say(pv.turn === me ? "idle" : "think", pv.turn === me ? t.party.yourGuess : t.party.theirGuess(nameOf(pv.turn)));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, view?.round, pv?.phase, pv?.setter]);
  useEffect(() => setPending(null), [table.connected]);
  // left the table (or it closed): back to the online card
  const wasLive = useRef(false);
  useEffect(() => {
    if (online && wasLive.current && table.phase !== "live") beginRef.current("online");
    wasLive.current = table.phase === "live";
  }, [online, table.phase]);

  // physical keyboard (Japanese: romaji, ka → か)
  const roma = useRef("");
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.key.length < 1) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (locale === "ja" && /^[a-zA-Z-]$/.test(e.key)) {
        e.preventDefault();
        const r = romaji(roma.current, e.key);
        roma.current = r.buf;
        r.out.forEach((k) => onLetterRef.current(k));
        return;
      }
      roma.current = "";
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
    if (status !== "playing" || !word || online) return;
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
    const w = typedWord(secret, locale);
    const n = w ? letters(w).length : 0;
    if (!w) {
      setSetupErr(true);
      sfx.unflag();
      return;
    }
    const hintText = cleanClue(hint);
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
  // online: the setter's word goes to the table (checked there too), never to the other players
  const sendWord = (e: FormEvent) => {
    e.preventDefault();
    const w = typedWord(secret, locale);
    if (!w) {
      setSetupErr(true);
      sfx.unflag();
      return;
    }
    table.send({ t: "move", m: { word: w, clue: cleanClue(hint) } });
    setSecret("");
    setShowSecret(false);
    setSetupErr(false);
    sfx.flag();
  };

  const size = useTableSize(wrap, !!everyday);
  if (!everyday) return <div style={{ minHeight: 640 }} />;

  const W = Math.max(280, size.w);
  const phone = W < 520;
  const boardW = Math.round(Math.min(W - 8, phone ? 380 : 470, Math.max(220, (size.avail - (phone ? 690 : 560) - (online ? 90 : 0) - (locale === "ja" ? 110 : 0)) * 1.6)));
  const n = pat.length;
  const gap = n > 10 ? 3 : phone ? 5 : 7;
  const tile = Math.max(18, Math.min(phone ? 38 : 48, Math.floor((W - 8 - gap * Math.max(0, n - 1)) / Math.max(1, n))));
  const twoSetup = mode === "2p" && two.phase === "setup";
  /** Online, while the word is being chosen: the form for the setter, a note for everyone else. */
  const partySet = !!pv && pv.phase === "set";
  const setup = twoSetup || partySet;
  const playing = online ? myTurn && !pending : status === "playing" && !twoSetup;
  const partyOver = !!pv && pv.phase === "end";
  // the figure goes for a swim only when the misses run out
  const boardState: BoardState = online
    ? partyOver
      ? pv.solver !== null
        ? "won"
        : "lost"
      : "play"
    : status === "won"
      ? "won"
      : misses >= max
        ? "lost"
        : "play";
  const won = online ? partyOver && pv.solver !== null : status === "won";
  const showWord = online ? (partyOver && pv.solver === null ? (pv.word ?? null) : null) : status === "lost" ? word : null;
  const showLetters = showWord ? letters(showWord) : null;
  const keyMark = (ch: string) => (tried.includes(ch) ? (pat.includes(ch) ? "hit" : "miss") : undefined);
  const canTeach = !online && !twoSetup && (mode !== "2p" || two.phase === "play");
  const hideBoard = online && table.phase !== "live";
  const shownCat = online ? (pv?.cat ?? null) : cat;
  const kb = keyboards[locale];

  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "daily", label: c.daily, daily: true, done: dailyDone },
    { id: "2p", label: vsStrings[locale].twoPlayer },
    ...onlineMode(table, embedded, "online", o.online),
  ];

  /** The secret word form: 2 players on this device, or the setter at an online table. */
  const wordForm = (
    <form className={s.setup} onSubmit={online ? sendWord : startTwo}>
      <div className={s.setupCard}>
        <h2>{online ? t.party.setTitle : t.two.setupTitle(two.setter, two.setter === 1 ? 2 : 1)}</h2>
        {online && <p className={s.setupBody}>{t.party.setBody}</p>}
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
          <input
            className={s.input}
            type="text"
            value={hint}
            onChange={(e) => setHint(e.target.value.slice(0, TYPED.clue))}
            maxLength={TYPED.clue}
            autoComplete="off"
          />
        </label>
        {setupErr && (
          <p className={s.err} role="alert">
            {t.two.bad}
          </p>
        )}
        <button type="submit" className={s.go}>
          {online ? t.party.useWord : t.two.start}
        </button>
        {online && (
          <div className={s.setupMore}>
            <button type="button" className={s.alt} onClick={() => table.send({ t: "move", m: { random: true } })}>
              {t.party.pickForMe}
            </button>
            {setters.length > 0 && (
              <button type="button" className={s.alt} onClick={() => table.send({ t: "move", m: { pass: true } })}>
                {t.party.passOn}
              </button>
            )}
          </div>
        )}
        {online && <p className={s.setupRules}>{t.party.rules}</p>}
      </div>
    </form>
  );

  /** Online, someone else is choosing the word; the host may hand the job to another person. */
  const waitCard = pv && (
    <div className={s.setup}>
      <div className={s.setupCard} role="status">
        <h2>{t.party.choosing(nameOf(pv.setter))}</h2>
        <p className={s.setupBody}>{t.party.waitBody}</p>
        {isHost && setters.length > 0 && (
          <div className={s.handTo}>
            <span>{t.party.handTo}</span>
            <div className={s.handPills}>
              {setters.map((i) => (
                <button key={i} type="button" className={s.alt} onClick={() => table.send({ t: "act", d: { setter: i } })}>
                  {i === me ? o.you : nameOf(i)}
                </button>
              ))}
            </div>
          </div>
        )}
        <p className={s.setupRules}>{t.party.rules}</p>
      </div>
    </div>
  );

  return (
    <GameShell
      locale={locale}
      scene="wordsearch"
      modes={modes}
      mode={mode}
      onMode={(m) => {
        if (online && m !== "online") table.leave();
        if (m === "online") table.setProblem(null);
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
          ) : online ? (
            <Stat label={t.party.points}>
              <span aria-hidden="true">🏅</span>
              <b>{view && me >= 0 ? (view.score[me] ?? 0) : 0}</b>
            </Stat>
          ) : (
            <Stat label={mode === "daily" ? t.dailyStreak : t.streak} hot={(mode === "daily" ? dailyStreakNow() : (profile?.streak ?? 0)) >= 3}>
              <span aria-hidden="true">🔥</span>
              <b>{mode === "daily" ? dailyStreakNow() : (profile?.streak ?? 0)}</b>
            </Stat>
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
      lesson={lesson?.text ?? null}
      teach={canTeach ? { onClick: teach, disabled: !playing } : null}
      overlay={online && !end && table.phase !== "live" ? <OnlineOverlay table={table} locale={locale} game="hangman" intro={t.party.intro} /> : undefined}
      below={
        <div className={s.below}>
          {!setup && locale === "ja" && (
            <div role="group" aria-label={t.keyboard} data-wait={(online && !playing) || undefined}>
              <KanaPad
                keyClass={s.key}
                freshClass={s.keyTeach}
                fresh={lesson ? new Set([lesson.letter]) : undefined}
                marks={Object.fromEntries(HIRAGANA_KEYS.map((ch) => [ch, keyMark(ch)]))}
                used={(ch) => !!keyMark(ch) || !playing}
                onKey={onLetter}
              />
            </div>
          )}
          {!setup && locale !== "ja" && (
            <div className={s.kb} role="group" aria-label={t.keyboard} data-wait={(online && !playing) || undefined}>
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
                        data-pending={pending === ch || undefined}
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
            </div>
          )}
          {online && <OnlineBar table={table} locale={locale} />}
          {!online && (
            <div className={sh.controls}>
              <button data-newgame type="button" className={sh.btn} onClick={() => begin(mode === "daily" ? "medium" : mode, mode !== "2p")}>
                {mode === "daily" ? t.practice : c.newGame}
              </button>
            </div>
          )}
        </div>
      }
    >
      <div ref={wrap} className={s.wrap} aria-hidden={hideBoard || undefined}>
        {size.w > 0 && !setup && (
          <>
            <Chalkboard
              strokes={strokesShown(Math.min(misses, max), max)}
              missed={missed}
              state={boardState}
              worried={(online ? !!pv && pv.phase === "guess" : playing) && misses === max - 1}
              label={t.board(Math.max(0, max - misses))}
              width={boardW}
            />
            {(shownCat || mode === "2p" || (online && n > 0)) && (
              <div className={s.cat}>
                {shownCat ? (
                  <>
                    {t.category}: <b>{shownCat}</b>
                  </>
                ) : (
                  t.freeWord
                )}
              </div>
            )}
            {n > 0 && (
              <div
                className={`${s.word} ${won ? s.won : ""}`}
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
                        animationDelay: won && ch ? `${i * 70}ms` : miss ? `${1200 + i * 60}ms` : fresh.includes(i) ? `${fresh.indexOf(i) * 70}ms` : undefined,
                      }}
                      aria-label={ch ?? miss ?? t.hidden}
                    >
                      {ch ?? miss ?? ""}
                    </span>
                  );
                })}
              </div>
            )}
            {online && pv?.phase === "guess" && pv.word && (
              <div className={s.yourWord}>
                {t.party.yourWord}: <b>{pv.word}</b>
              </div>
            )}
          </>
        )}
        {(twoSetup || iSet) && wordForm}
        {partySet && !iSet && waitCard}
      </div>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}
