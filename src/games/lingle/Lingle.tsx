"use client";

import { a11yStrings } from "@/games/shared/a11yStrings";
import { keyEventJamo } from "../shared/hangul";
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import { dailyNumber, todayKey } from "../minesweeper/engine";
import { GameShell, type EndCard } from "../shared/GameShell";
import { CozyBar, CozyStart, CozyStat, cozyEnd, cz, COZY, Icon, ICONS, useBoxSize, useCozy, useMenuPeek, CozyPeek, type PeekProps } from "../shared/cozy/Cozy";
import { peekPlayLink } from "../shared/playLink";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, unlock } from "../shared/sfx";
import { keyStates, keyboards, knowledge as knowledgeOf, letters, normalizeKey, suggest, wordText, type Mark, type Row } from "../wordguess/engine";
import { wgStrings } from "../wordguess/strings";
import KanaPad, { type KanaMod } from "../shared/KanaPad";
import { flushRomaji, romaji } from "../shared/kana";
import { takeDailyLink } from "../shared/dailies";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay, RaceCountdown, RaceStrip, useRaceClock, useOnlineClose } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { addFontCss } from "../shared/fontLink";
import { LEN, ROWS, current, dailySeed, newRun, play, pointsOf, poolOf, replay, shareLines, solvedCount, type Run } from "./engine";
import { lingleStrings } from "./strings";
import { lgSfx } from "./audio";
import s from "./lingle.module.css";

/** Geist, self-hosted (the contributor's own face). */
const FONTS = "/fonts/lingle.css";

/** endless = bonus guesses on, hard = off, daily = today's run for everyone, race = Challenge online. */
type Mode = "endless" | "hard" | "daily" | "race";
const PICK = "gl-lingle-pick";
/** A run in progress (one per language and mode): its seed and every guess so far. */
type Save = { seed: number; g: string[]; practice?: boolean };
/** Today's Daily run, per language. */
type DailySave = { g: string[]; done?: boolean; xp?: number; practice?: boolean };
/** What the board draws: the words so far (answers are only in the local run, never in a race). */
type BWord = { rows: Row[]; allowed: number; bonus: number; solved: boolean };
type Board = { words: BWord[]; over: boolean };

const FLIP = 230; // ms between tiles turning over
const saveKey = (l: Locale, m: Mode) => `gl-lingle-run-${l}-${m}`;
const dailyKey = (l: Locale) => `gl-lingle-daily-${l}-${todayKey()}`;
const bestKey = (m: Mode) => `gl-lingle-best-${m}`;

/** Word lists: Word Guess's, split per language and loaded only when the game opens. */
const loadAnswers: Record<Locale, () => Promise<{ default: string[] }>> = {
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
  ko: () => import("../wordguess/words/ko.answers.json"),
};
const loadValid: Record<Locale, () => Promise<{ default: string[] }>> = {
  en: () => import("../wordguess/words/en.valid.json"),
  es: () => import("../wordguess/words/es.valid.json"),
  pt: () => import("../wordguess/words/pt.valid.json"),
  tr: () => import("../wordguess/words/tr.valid.json"),
  fr: () => import("../wordguess/words/fr.valid.json"),
  de: () => import("../wordguess/words/de.valid.json"),
  it: () => import("../wordguess/words/it.valid.json"),
  pl: () => import("../wordguess/words/pl.valid.json"),
  nl: () => import("../wordguess/words/nl.valid.json"),
  sv: () => import("../wordguess/words/sv.valid.json"),
  ja: () => import("../wordguess/words/ja.valid.json"),
  ko: () => import("../wordguess/words/ko.valid.json"),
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

const boardOf = (run: Run): Board => ({
  words: run.words.map((w) => ({ rows: [...w.rows], allowed: w.allowed, bonus: w.bonus, solved: w.solved })),
  over: run.over,
});
const EMPTY: Board = { words: [{ rows: [], allowed: ROWS, bonus: 0, solved: false }], over: false };
const pick = <T,>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)];
const randomSeed = () => (crypto.getRandomValues(new Uint32Array(1))[0] >>> 0);

/** The start card's picture: a solved word and the next one with a dashed bonus row. */
const HERO: [string, string][] = [
  ["CRANE", "apaap"],
  ["LIVER", "ccccc"],
];
const HERO_BY: Partial<Record<Locale, [string, string][]>> = {
  ja: [["しゅうかん", "aacaa"], ["じょうほう", "ccccc"]],
  ko: [["ㅎㅏㄱㄱㅛ", "acaaa"], ["ㅅㅏㄹㅏㅁ", "ccccc"]],
};
const HERO_MARK: Record<string, Mark> = { a: "absent", p: "present", c: "correct" };

export function Lingle({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const t = lingleStrings[locale];
  const wg = wgStrings[locale];
  const o = onlineStrings[locale];

  const [answers, setAnswers] = useState<string[] | null>(null);
  const pool = useMemo(() => (answers ? poolOf(answers) : []), [answers]);
  const valid = useRef<Set<string> | null>(null);
  const [mode, setMode] = useState<Mode>("endless");
  const run = useRef<Run | null>(null);
  const [board, setBoard] = useState<Board>(EMPTY);
  /** Words drawn so far: a solved word's next one appears after its tiles have turned and bounced. */
  const [shownWords, setShownWords] = useState(1);
  const [cur, setCur] = useState<string[]>([]);
  /** The row turning over right now. */
  const [revealing, setRevealing] = useState<{ w: number; r: number } | null>(null);
  const [bounceW, setBounceW] = useState(-1);
  const [shakeN, setShakeN] = useState(0);
  const [toast, setToast] = useState<{ text: string; n: number } | null>(null);
  const [lesson, setLesson] = useState<{ text: string; word: string; fresh: string[] } | null>(null);
  const [practice, setPractice] = useState(false);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hopStart);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [dailyDone, setDailyDone] = useState(false);
  const [phase, setPhase] = useState<"menu" | "play">("menu");
  const [bonusPick, setBonusPick] = useState<"endless" | "hard">("endless");
  const ctl = useCozy();
  const wrap = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const curRowEl = useRef<HTMLDivElement | null>(null);
  const particles = useRef<ParticlesHandle>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const size = useBoxSize(wrap, phase === "play" && !!answers);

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
  const flash = useCallback((text: string, ms = 1500) => {
    setToast({ text, n: Date.now() });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), ms);
  }, []);

  // ---- Challenge: the table holds the words, colours every guess and counts the runs ----------------------------
  const embedded = !!useEmbed();
  const race = mode === "race";
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [sending, setSending] = useState(false);
  const raceRound = useRef(0);
  const onReply = useRef<(r: { row: Row; solved: boolean; failed: boolean; bonus: number }) => void>(() => {});
  const onBad = useRef<(msg: string) => void>(() => {});
  const table = useTable({
    game: "lingle",
    locale,
    onNoOpponent: () => {
      beginRef.current("endless", true);
      say("happy", o.hopSits);
    },
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (!mine) lgSfx.bell();
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
    onReply: (d) => {
      const r = d as { row?: Row; solved?: boolean; failed?: boolean; bonus?: number; bad?: "short" | "list" };
      setSending(false);
      if (r.row) onReply.current({ row: r.row, solved: !!r.solved, failed: !!r.failed, bonus: r.bonus ?? 0 });
      else if (r.bad) onBad.current(r.bad === "short" ? wg.tooShort : wg.notInList);
    },
  });
  const raceSolved = useRef(0);
  const setRaceEnd = useCallback(
    (e: EndCard | null) => {
      if (!e) return setEnd(null);
      later(
        () =>
          setEnd({
            ...e,
            body: t.endBody(raceSolved.current),
            cells: [...e.cells, { label: t.words, value: String(raceSolved.current) }],
          }),
        900,
      );
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t],
  );
  const round = useOnlineRound({
    table,
    locale,
    game: "lingle",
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
  const outNow = !!view?.race?.out?.[view.you] || (race && board.over);
  const raceLive = round.live && !counting && !outNow;

  const busy = !!revealing || shownWords < board.words.length;
  const playing = !board.over && !end && !(race && !raceLive);

  const untilTomorrow = () => {
    const now = new Date();
    const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    const mins = Math.max(1, Math.ceil((next.getTime() - now.getTime()) / 60000));
    return wg.dailyDone(Math.floor(mins / 60), mins % 60);
  };

  /** The end of a solo run or the Daily: record it and show the end card. */
  const endCard = useCallback(
    (m: Mode, r: Run, xp: number, hats: Profile["hats"], leveled: boolean, record: boolean): EndCard => {
      const n = solvedCount(r);
      const pts = pointsOf(r);
      const best = Math.max(n, store<number>(bestKey(m)) ?? 0);
      const head = m === "daily" ? `${t.title} · ${t.dailyRun} #${dailyNumber()}` : t.title;
      return {
        result: n > 0 ? "won" : "lost",
        title: record ? t.endRecord : n > 0 ? t.endRun : t.endNone,
        body: `${t.endBody(n)} ${wg.lostBody(wordText(current(r).answer, locale))}`,
        stars: n >= 15 ? 3 : n >= 7 ? 2 : n >= 2 ? 1 : 0,
        cells: [
          { label: t.words, value: String(n) },
          { label: t.points, value: pts.toLocaleString(locale) },
          { label: t.best, value: String(best) },
        ],
        share: `${head} · ${n}\n${shareLines(r).join("\n")}`,
        xp,
        hats,
        leveled,
        primary:
          m === "daily"
            ? { label: t.title, onClick: () => beginRef.current("endless", true) }
            : { label: c.playAgain, onClick: () => beginRef.current(m, true) },
      };
    },
    [t, wg, c, locale],
  );

  const show = (r: Run) => {
    const b = boardOf(r);
    setBoard(b);
    setShownWords(b.words.length);
  };

  const begin = useCallback(
    (m: Mode, fresh = false) => {
      if (!answers) return;
      clearTimers();
      setMode(m);
      setCur([]);
      setLesson(null);
      setEnd(null);
      setRevealing(null);
      setBounceW(-1);
      setToast(null);
      setPractice(false);
      if (m === "race") {
        // an empty board until the table hands out the first word; races are never saved
        run.current = null;
        setBoard(EMPTY);
        setShownWords(1);
        setSending(false);
        raceRound.current = 0;
        raceSolved.current = 0;
        say("idle", t.raceIntro);
        return;
      }
      if (m === "daily") {
        const d = store<DailySave>(dailyKey(locale));
        const r = replay(pool, dailySeed(locale, dailyNumber()), true, d?.g ?? []) ?? newRun(pool, dailySeed(locale, dailyNumber()), true);
        run.current = r;
        show(r);
        setPractice(!!d?.practice);
        if (d?.done || r.over) {
          say(solvedCount(r) ? "win" : "idle", untilTomorrow());
          setEnd(endCard("daily", r, d?.xp ?? 0, [], false, false));
        } else say("idle", `${c.dailyTitle(dailyNumber())}: ${t.hopStart}`);
        return;
      }
      const sv = store<Save>(saveKey(locale, m));
      const r = !fresh && sv ? replay(pool, sv.seed, m === "endless", sv.g) : null;
      if (r && !r.over) {
        run.current = r;
        setPractice(!!sv?.practice);
      } else {
        run.current = newRun(pool, randomSeed(), m === "endless");
        store<Save>(saveKey(locale, m), { seed: run.current.seed, g: [] });
      }
      show(run.current);
      say("idle", t.hopStart);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [answers, pool, locale, t, c, say, endCard],
  );
  const beginRef = useRef(begin);
  beginRef.current = begin;

  const startMode = (m: Mode) => {
    unlock();
    setPhase("play");
    if (m !== mode || m === "race" || board.over || !run.current) begin(m);
  };
  const toMenu = () => {
    if (mode === "race") table.leave();
    setLesson(null);
    setPhase("menu");
  };
  useOnlineClose(toMenu);
  const modeLabel = mode === "daily" ? c.dailyTitle(dailyNumber()) : mode === "race" ? o.race : mode === "hard" ? `${t.bonusLabel}: ${t.off}` : t.title;
  const endSkin = useMemo(() => cozyEnd({ kicker: modeLabel }), [modeLabel]);
  const deepLink = useRef<boolean | null>(null);

  // this language's words, then the start card (a Daily hub link or an invite skips it)
  useEffect(() => {
    let live = true;
    deepLink.current ??= takeDailyLink();
    addFontCss(FONTS);
    setProfile(loadProfile());
    loadAnswers[locale]().then((m) => live && setAnswers(m.default));
    loadValid[locale]().then((m) => {
      if (live) valid.current = new Set(m.default);
    });
    return () => {
      live = false;
    };
  }, [locale]);

  useEffect(() => {
    if (!answers) return;
    setDailyDone(!!store<DailySave>(dailyKey(locale))?.done);
    const p = store<"endless" | "hard">(PICK);
    if (p === "endless" || p === "hard") setBonusPick(p);
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setPhase("play");
      begin("race");
      void table.join(code.toUpperCase());
      return;
    }
    if (deepLink.current) {
      setPhase("play");
      begin("daily");
      return;
    }
    begin(p === "hard" ? "hard" : "endless");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [answers]);
  // a Together link (`?play=…`) skips the start card and opens the Challenge step
  useEffect(() => {
    if (phase !== "menu" || !table.available || embedded || !answers) return;
    if (peekPlayLink()) startMode("race");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table.available, answers]);

  const persist = (r: Run, m: Mode, prac: boolean) => {
    const g = r.words.flatMap((w) => w.rows.map((x) => x.word));
    if (m === "daily") store<DailySave>(dailyKey(locale), { g, ...(prac ? { practice: true } : {}) });
    else if (m !== "race") store<Save>(saveKey(locale, m), { seed: r.seed, g, ...(prac ? { practice: true } : {}) });
  };

  const finish = useCallback(
    (r: Run) => {
      const n = solvedCount(r);
      const pts = pointsOf(r);
      const prevBest = store<number>(bestKey(mode)) ?? 0;
      const record = !practice && n > prevBest && n > 0;
      if (record) store(bestKey(mode), n);
      const p = profile ?? loadProfile();
      const res = recordGame(p, {
        won: n > 0,
        score: pts,
        difficulty: `lingle-${mode === "hard" ? "hard" : "medium"}`,
        daily: mode === "daily" ? todayKey() : null,
        practice,
      });
      setProfile({ ...p });
      if (mode === "daily") {
        store<DailySave>(dailyKey(locale), { g: r.words.flatMap((w) => w.rows.map((x) => x.word)), done: true, xp: res.xpGained, ...(practice ? { practice: true } : {}) });
        setDailyDone(true);
      } else store(saveKey(locale, mode), null);
      lgSfx.over();
      haptic(30);
      if (n >= 3) particles.current?.fireworks();
      say(n ? "win" : "lost", mode === "daily" ? untilTomorrow() : t.endBody(n));
      flash(wordText(current(r).answer, locale), 2200);
      later(() => setEnd(endCard(mode, r, res.xpGained, res.newHats, res.leveledUp, record)), 1500);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [mode, practice, profile, endCard, say, flash, t, locale],
  );

  /** Turn the newest row over, then react: a solved word bounces and the next appears; a missed last row ends the run. */
  function animate(wi: number, ri: number, row: Row, solved: boolean, failed: boolean, bonus: number, after: () => void) {
    setCur([]);
    setLesson(null);
    setRevealing({ w: wi, r: ri });
    row.marks.forEach((m, i) => later(() => lgSfx.flip(m, i), i * FLIP + FLIP));
    later(() => {
      setRevealing(null);
      if (solved) {
        setBounceW(wi);
        lgSfx.solved();
        if (bonus) lgSfx.bonus();
        haptic([10, 30, 10]);
        flash(bonus ? t.solvedBonus(bonus) : t.solved, 1300);
        say("happy", bonus ? t.solvedBonus(bonus) : t.solved);
        // splashes on the solved row
        const st = stage.current?.getBoundingClientRect();
        const el = curRowEl.current?.getBoundingClientRect();
        if (st && el) particles.current?.splash(el.left - st.left + el.width / 2, el.top - st.top + el.height / 2, 1);
        later(() => {
          setBounceW(-1);
          after();
        }, 600);
        return;
      }
      if (failed) return after();
      const hits = row.marks.filter((m) => m !== "absent").length;
      const greens = row.marks.filter((m) => m === "correct").length;
      if (greens >= 2 || hits >= 3) say("happy", pick(wg.hop.warm));
      else if (hits === 0) say("think", pick(wg.hop.cold));
      else say("idle", pick(wg.hop.warm));
      after();
    }, LEN * FLIP + FLIP * 1.4);
  }

  const bad = useCallback(
    (msg: string) => {
      setShakeN((n) => n + 1);
      flash(msg);
      say("think", msg);
      lgSfx.nope();
      haptic([12, 40, 12]);
    },
    [flash, say],
  );
  onBad.current = bad;

  const submit = useCallback(() => {
    if (!playing || busy || (race && sending)) return;
    unlock();
    const word = cur.join("");
    if (cur.length < LEN) return bad(wg.tooShort);
    const v = valid.current;
    if (v && !v.has(word) && !answers?.includes(word)) return bad(wg.notInList);
    if (race) {
      setSending(true);
      table.send({ t: "race", d: { guess: word } });
      return;
    }
    const r = run.current;
    if (!r) return;
    const wi = r.words.length - 1;
    const ri = current(r).rows.length;
    const res = play(pool, r, word);
    if (!res) return;
    persist(r, mode, practice);
    setBoard(boardOf(r));
    animate(wi, ri, res.row, res.solved, res.failed, res.bonusEarned, () => {
      setShownWords(r.words.length);
      if (res.failed) finish(r);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, busy, race, sending, cur, answers, pool, mode, practice, bad, finish, table, wg]);

  // a race reply: the table's colours for my guess
  onReply.current = ({ row, solved, failed, bonus }) => {
    const words = board.words.map((w) => ({ ...w, rows: [...w.rows] }));
    const wi = words.length - 1;
    const ri = words[wi].rows.length;
    words[wi].rows.push(row);
    if (solved) {
      words[wi].solved = true;
      raceSolved.current += 1;
      words.push({ rows: [], allowed: ROWS + bonus, bonus, solved: false });
    }
    setBoard({ words, over: failed });
    animate(wi, ri, row, solved, failed, bonus, () => {
      setShownWords(words.length);
      if (failed) {
        lgSfx.over();
        say("nervous", t.raceOut);
      }
    });
  };

  // a new race round: a clean board for the table's words
  useEffect(() => {
    if (!race || !view?.race || view.round === raceRound.current) return;
    raceRound.current = view.round;
    clearTimers();
    const mine = view.race.mine as Board | undefined;
    const b = mine?.words?.length ? mine : EMPTY;
    raceSolved.current = b.words.filter((w) => w.solved).length;
    setBoard(b);
    setShownWords(b.words.length);
    setCur([]);
    setRevealing(null);
    setSending(false);
    setToast(null);
    say("think", o.getReady);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, view?.round, view?.race]);
  // back after a dropped connection: the table's board is the truth
  const mineBoard = view?.race?.mine as Board | undefined;
  useEffect(() => {
    if (!race || !mineBoard?.words || revealing) return;
    const guesses = (b: Board) => b.words.reduce((n, w) => n + w.rows.length, 0);
    if (guesses(mineBoard) <= guesses(board)) return;
    raceSolved.current = mineBoard.words.filter((w) => w.solved).length;
    setBoard(mineBoard);
    setShownWords(mineBoard.words.length);
    setSending(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, mineBoard, revealing]);
  useEffect(() => setSending(false), [table.connected]);
  // left the table: a blank board for the next opponent
  useEffect(() => {
    if (race && table.phase !== "live" && raceRound.current !== 0) beginRef.current("race");
  }, [race, table.phase]);
  const wasCounting = useRef(false);
  useEffect(() => {
    if (wasCounting.current && !counting && race && view?.status === "playing") say("happy", o.go);
    wasCounting.current = counting;
  }, [counting, race, view?.status, say, o.go]);
  const theyOut = !!view?.race?.out?.some((x, i) => x && i !== view.you);
  useEffect(() => {
    if (!race || !theyOut || !view || view.status !== "playing" || outNow) return;
    say("happy", t.raceTheyOut(round.nameOf(view.seats.findIndex((_, i) => i !== view.you))));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, theyOut]);

  // ---- typing -----------------------------------------------------------------------------------------------
  const canType = playing && !busy;
  const type = useCallback(
    (ch: string) => {
      if (!canType) return;
      unlock();
      setCur((x) => (x.length < LEN ? [...x, ch] : x));
      lgSfx.tap();
      haptic(4);
    },
    [canType],
  );
  const del = useCallback(() => {
    if (!canType) return;
    setCur((x) => x.slice(0, -1));
  }, [canType]);
  const mod = useCallback(
    (fn: KanaMod) => {
      if (!canType) return;
      setCur((x) => (x.length ? [...x.slice(0, -1), fn(x[x.length - 1])] : x));
    },
    [canType],
  );
  const roma = useRef("");
  const phaseRef = useRef(phase);
  phaseRef.current = phase;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || end || phaseRef.current !== "play") return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (locale === "ko") {
        const j = keyEventJamo(e);
        if (j) {
          e.preventDefault();
          Array.from(j).forEach(type);
          return;
        }
      }
      if (locale === "ja" && /^[a-zA-Z-]$/.test(e.key)) {
        e.preventDefault();
        const r = romaji(roma.current, e.key);
        roma.current = r.buf;
        r.out.forEach(type);
        return;
      }
      const pending = roma.current;
      roma.current = "";
      if (e.key === "Enter") {
        e.preventDefault();
        if (locale === "ja" && pending) flushRomaji(pending).forEach(type);
        else submit();
      } else if (e.key === "Backspace") {
        e.preventDefault();
        del();
      } else if (e.key.length >= 1) {
        const ch = normalizeKey(e.key, locale);
        if (ch) {
          e.preventDefault();
          type(ch);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [submit, del, type, locale, end]);

  // "Teach me": a word that fits every clue on the current word; the run becomes practice
  const teach = () => {
    const r = run.current;
    if (!r || !playing || busy || !answers) return;
    const w = current(r);
    const sg = suggest(w.rows, pool);
    if (!sg) return;
    const text = wg.lesson(knowledgeOf(w.rows), sg, w.rows.length === 0);
    setLesson({ text, word: sg.word, fresh: sg.fresh });
    setCur([]);
    if (!practice) {
      setPractice(true);
      persist(r, mode, true);
      flash(t.practice, 2200);
    }
    lgSfx.bell();
    say("think", text);
  };

  // keep the row being typed in view (the board scrolls as the words stack up)
  useEffect(() => {
    const el = curRowEl.current;
    const box = wrap.current;
    if (!el || !box) return;
    const r = el.getBoundingClientRect();
    const b = box.getBoundingClientRect();
    const target = box.scrollTop + (r.top - b.top) - (b.height - r.height) * 0.62;
    box.scrollTo({ top: Math.max(0, target), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [shownWords, board, revealing, size.h, phase]);

  const peek = useMenuPeek(phase === "play", toMenu);

  if (!answers) return <div data-gl-wait="" style={{ minHeight: 640 }} />;

  const words = board.words.slice(0, shownWords);
  const cw = words[words.length - 1];
  const curRevealRows = revealing && revealing.w === words.length - 1 ? cw.rows.slice(0, revealing.r) : cw.rows;
  const keys = keyStates(curRevealRows);
  const left = board.over ? { base: 0, bonus: 0 } : (() => {
    const l = cw.allowed - cw.rows.length;
    const b = Math.min(cw.bonus, l);
    return { base: Math.max(0, l - b), bonus: b };
  })();
  const W = Math.max(280, size.w);
  const phone = W < 520;
  const gap = phone ? 5 : 6;
  const tile = Math.floor(Math.max(34, Math.min((W - 24 - gap * (LEN - 1)) / LEN, (size.h - 48) / 6.6, phone ? 58 : 62)));
  const lessonWord = lesson && !cur.length ? letters(lesson.word) : null;
  const freshKeys = new Set(lesson?.fresh ?? []);
  const kb = keyboards[locale];
  const hideBoard = race && (counting || table.phase !== "live");
  const z = COZY[locale];
  const raceOk = onlineMode(table, embedded, "race", o.race).length > 0;
  const best = store<number>(bestKey(bonusPick)) ?? 0;

  const startCard = (pk: PeekProps = {}) => (
    <CozyStart
      {...pk}
      locale={locale}
      kicker={`${t.best} ${best}`}
      title={t.title}
      blurb={t.help}
      hero={
        <div className={s.hero} aria-hidden="true" style={{ "--tile": "30px", "--gap": "4px" } as CSSProperties}>
          {(HERO_BY[locale] ?? HERO).map(([w, m], r) => (
            <div key={r} className={s.row}>
              {Array.from(w).map((ch, i) => (
                <span key={i} className={s.tile} data-mark={HERO_MARK[m[i]]}>
                  {ch}
                </span>
              ))}
            </div>
          ))}
          <div className={s.row}>
            {Array.from({ length: LEN }, (_, i) => (
              <span key={i} className={`${s.tile} ${s.bonusRow}`} />
            ))}
          </div>
        </div>
      }
      diffLabel={t.bonusLabel}
      diffs={[
        { id: "endless", label: t.on },
        { id: "hard", label: t.off },
      ]}
      diff={bonusPick}
      onDiff={(id) => {
        setBonusPick(id as "endless" | "hard");
        store(PICK, id);
        lgSfx.tap();
      }}
      cards={[
        {
          id: "daily",
          icon: <Icon d={ICONS.cal} />,
          title: t.dailyRun,
          sub: t.dailyRunSub,
          badge: dailyDone ? z.dailyDone : `#${dailyNumber()}`,
          onClick: () => startMode("daily"),
        },
        ...(raceOk
          ? [{ id: "race", icon: <Icon d={ICONS.users} />, title: z.challenge, sub: t.raceIntro, badge: z.online, onClick: () => startMode("race") }]
          : []),
      ]}
      onPlay={() => startMode(bonusPick)}
    />
  );

  return (
    <GameShell
      noMusic
      locale={locale}
      scene="lingle"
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
      end={end}
      endSkin={endSkin}
      help={t.help}
      lesson={lesson?.text ?? null}
      teach={!race && phase === "play" ? { onClick: teach, disabled: !playing || busy } : null}
      overlay={
        phase === "play" && race && !end ? (
          table.phase !== "live" ? (
            <OnlineOverlay table={table} locale={locale} game="lingle" look={cz.online} />
          ) : (
            <RaceCountdown table={table} locale={locale} game="lingle" />
          )
        ) : undefined
      }
    >
      <div {...ctl.rootProps} className={cz.root}>
        <CozyBar
          noMusic
          locale={locale}
          title={t.title}
          mode={phase === "play" ? modeLabel : undefined}
          onMenu={phase === "play" ? peek.open : undefined}
          ctl={ctl}
          stats={
            phase === "play" ? (
              <>
                <CozyStat label={t.word} value={words.length} />
                <CozyStat label={t.streak} value={words.filter((w) => w.solved).length} />
                <CozyStat
                  label={t.left}
                  value={<i className={`${s.left} ${board.over ? s.out : ""}`}>{left.base}</i>}
                  sub={left.bonus ? <sup className={s.plus}>+{left.bonus}</sup> : undefined}
                />
              </>
            ) : undefined
          }
        />
        {peek.on && <CozyPeek>{startCard(peek.props)}</CozyPeek>}
        {phase === "menu" ? (
          <div className={cz.body}>{startCard()}</div>
        ) : (
          <>
            <div ref={wrap} className={`${cz.body} ${s.wrap}`} aria-hidden={hideBoard || undefined}>
              {size.w > 0 && (
                <div className={s.stack} style={{ "--tile": `${tile}px`, "--gap": `${gap}px` } as CSSProperties} role="grid" aria-label={t.word}>
                  {words.map((w, wi) => {
                    const last = wi === words.length - 1;
                    return (
                      <section key={wi} className={`${s.word} ${last && wi > 0 ? s.enter : ""}`} aria-label={t.wordN(wi + 1)}>
                        <span className={s.label}>{t.wordN(wi + 1)}</span>
                        {Array.from({ length: w.allowed }, (_, r) => {
                          const row = w.rows[r];
                          const isCur = last && r === w.rows.length && playing && !busy;
                          const isRev = revealing?.w === wi && revealing.r === r;
                          const isLast = last && (isCur || (!playing && r === Math.max(0, w.rows.length - 1)) || isRev);
                          const bonusRow = r >= ROWS;
                          return (
                            <div
                              key={isCur ? `cur-${shakeN}` : `r${r}`}
                              ref={isLast || (last && r === w.rows.length) ? curRowEl : undefined}
                              className={`${s.row} ${isCur && shakeN ? s.shake : ""}`}
                              role="row"
                            >
                              {Array.from({ length: LEN }, (_, i) => {
                                let ch = "";
                                let ghost = false;
                                if (row) ch = letters(row.word)[i];
                                else if (isCur) {
                                  if (cur[i]) ch = cur[i];
                                  else if (lessonWord) {
                                    ch = lessonWord[i];
                                    ghost = true;
                                  }
                                }
                                const mark = row?.marks[i];
                                const cls = [
                                  s.tile,
                                  bonusRow && !row && !ch ? s.bonusRow : "",
                                  ch && !ghost && !row ? s.typed : "",
                                  ghost ? s.ghost : "",
                                  isRev ? s.flip : "",
                                  bounceW === wi && w.solved && r === w.rows.length - 1 ? s.bounce : "",
                                  isCur && i === cur.length - 1 ? s.pop : "",
                                ].join(" ");
                                return (
                                  <span
                                    key={i}
                                    className={cls}
                                    data-mark={mark}
                                    style={{ animationDelay: isRev ? `${i * FLIP}ms` : bounceW === wi ? `${i * 80}ms` : undefined }}
                                    role="gridcell"
                                    aria-label={ch ? `${ch}${mark ? `, ${wg.marks[mark]}` : ""}` : wg.marks.empty}
                                  >
                                    {ch}
                                  </span>
                                );
                              })}
                            </div>
                          );
                        })}
                      </section>
                    );
                  })}
                </div>
              )}
              {toast && (
                <div key={toast.n} className={s.toast} role="alert">
                  {toast.text}
                </div>
              )}
            </div>
            <div className={`${cz.dock} ${s.dock}`}>
              {race && <RaceStrip table={table} locale={locale} />}
              {locale === "ja" ? (
                <KanaPad
                  keyClass={s.key}
                  wideClass={s.wide}
                  freshClass={s.keyTeach}
                  fresh={freshKeys}
                  marks={keys}
                  onKey={type}
                  onMod={mod}
                  onEnter={submit}
                  onDel={del}
                  enterLabel={wg.enter}
                  delLabel={wg.back}
                />
              ) : (
                <div className={s.kb} role="group" aria-label={a11yStrings[locale].keyboard}>
                  {kb.map((row, r) => {
                    const lastRow = r === kb.length - 1;
                    return (
                      <div key={r} className={s.kbRow} style={{ "--n": Array.from(row).length + (lastRow ? 3 : 0) } as CSSProperties}>
                        {lastRow && (
                          <button type="button" className={`${s.key} ${s.wide}`} onPointerDown={(e) => e.preventDefault()} onClick={submit}>
                            {wg.enter}
                          </button>
                        )}
                        {Array.from(row).map((ch) => (
                          <button
                            key={ch}
                            type="button"
                            className={`${s.key} ${freshKeys.has(ch) ? s.keyTeach : ""}`}
                            data-mark={keys[ch]}
                            onPointerDown={(e) => e.preventDefault()}
                            onClick={() => type(ch)}
                            aria-label={keys[ch] ? `${ch}, ${wg.marks[keys[ch]]}` : ch}
                          >
                            {ch}
                          </button>
                        ))}
                        {lastRow && (
                          <button type="button" className={`${s.key} ${s.wide}`} onPointerDown={(e) => e.preventDefault()} onClick={del} aria-label={wg.back}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M9 5 H20 A1 1 0 0 1 21 6 V18 A1 1 0 0 1 20 19 H9 L3 12 Z M12 9 L17 15 M17 9 L12 15" />
                            </svg>
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
              {race && <OnlineBar table={table} locale={locale} showTurn={false} />}
            </div>
          </>
        )}
      </div>
      {race && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}

