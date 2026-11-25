"use client";

import { a11yStrings } from "@/games/shared/a11yStrings";
import { keyEventJamo } from "../shared/hangul";
import { HintIcon } from "../shared/HintIcon";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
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
import { wgSfx } from "./audio";
import {
  LEN,
  ROWS,
  dailyAnswer,
  hardModeMiss,
  isWin,
  keyStates,
  keyboards,
  knowledge,
  letters,
  normalizeKey,
  randomAnswer,
  score,
  suggest,
  wordText,
  type Mark,
  type Row,
} from "./engine";
import KanaPad, { type KanaMod } from "../shared/KanaPad";
import { flushRomaji, romaji } from "../shared/kana";
import { wgStrings } from "./strings";
import { takeDailyLink } from "../shared/dailies";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay, RaceCountdown, RaceStrip, useRaceClock, useOnlineClose } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import s from "./wordguess.module.css";
import { addFontCss } from "../shared/fontLink";

/** The letterpress tiles' serif (Fraunces, self-hosted). */
const FONTS = "/fonts/letterpress.css";

type Mode = "easy" | "medium" | "hard" | "daily" | "race";
/** The start card's last "How hard" pick. */
const PICK = "gl-wg-pick";
/** The game's name in its own bar and start card (the same names as the game page). */
const TITLE: Record<Locale, string> = {
  en: "Word Guess",
  es: "Adivina la palabra",
  pt: "Adivinhe a Palavra",
  tr: "Kelime Tahmin",
  fr: "Mot mystère",
  de: "Wörter raten",
  it: "Indovina la parola",
  pl: "Zgadnij słowo",
  nl: "Woord raden",
  sv: "Gissa ordet",
  ja: "ことば当て",
  ko: "단어 맞추기",
};
type Status = "playing" | "won" | "lost";
/** Practice game in progress (one slot per language). */
type Save = {
  mode: Mode;
  answer: string;
  rows: string[];
  hints: number[];
  teaches: number;
};
/** Today's daily, per language: guesses so far and, once finished, the result. */
type DailySave = {
  rows: string[];
  done?: boolean;
  won?: boolean;
  xp?: number;
  hats?: number;
};

const FLIP = 280; // ms between tiles turning over
const BONUS: Record<Mode, number> = {
  easy: 0,
  medium: 50,
  hard: 150,
  daily: 100,
  race: 0,
};
const SQUARE: Record<Mark, string> = {
  correct: "🟧",
  present: "🟦",
  absent: "⬛",
};

/** Word lists are split per language and loaded only when the game opens. */
const loadAnswers: Record<Locale, () => Promise<{ default: string[] }>> = {
  en: () => import("./words/en.answers.json"),
  es: () => import("./words/es.answers.json"),
  pt: () => import("./words/pt.answers.json"),
  tr: () => import("./words/tr.answers.json"),
  fr: () => import("./words/fr.answers.json"),
  de: () => import("./words/de.answers.json"),
  it: () => import("./words/it.answers.json"),
  pl: () => import("./words/pl.answers.json"),
  nl: () => import("./words/nl.answers.json"),
  sv: () => import("./words/sv.answers.json"),
  ja: () => import("./words/ja.answers.json"),
  ko: () => import("./words/ko.answers.json"),
};
const loadValid: Record<Locale, () => Promise<{ default: string[] }>> = {
  en: () => import("./words/en.valid.json"),
  es: () => import("./words/es.valid.json"),
  pt: () => import("./words/pt.valid.json"),
  tr: () => import("./words/tr.valid.json"),
  fr: () => import("./words/fr.valid.json"),
  de: () => import("./words/de.valid.json"),
  it: () => import("./words/it.valid.json"),
  pl: () => import("./words/pl.valid.json"),
  nl: () => import("./words/nl.valid.json"),
  sv: () => import("./words/sv.valid.json"),
  ja: () => import("./words/ja.valid.json"),
  ko: () => import("./words/ko.valid.json"),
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

const saveKey = (l: Locale) => `gl-wg-save-${l}`;
const dailyKey = (l: Locale) => `gl-wg-daily-${l}-${todayKey()}`;

const pick = <T,>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)];

/** Start-card picture: three letterpress rows (absent, present, correct). */
const HERO: [string, string][] = [
  ["CRANE", "acaaa"],
  ["BLOOM", "caccc"],
  ["BROOM", "ccccc"],
];
/** Languages whose game isn't played in Latin letters show their own tiles (words from their answer lists, marks as the game scores them). */
const HERO_BY: Partial<Record<Locale, [string, string][]>> = {
  ja: [["しゅうかん", "aacaa"], ["りょうほう", "acccc"], ["じょうほう", "ccccc"]],
  ko: [["ㅎㅏㄱㄱㅛ", "acaaa"], ["ㅅㅏㄹㅏㅇ", "cccca"], ["ㅅㅏㄹㅏㅁ", "ccccc"]],
};
const HERO_MARK: Record<string, string> = { a: "absent", p: "present", c: "correct" };

export function WordGuess({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const t = wgStrings[locale];

  const [answers, setAnswers] = useState<string[] | null>(null);
  const valid = useRef<Set<string> | null>(null);
  const [mode, setMode] = useState<Mode>("daily");
  const [answer, setAnswer] = useState("");
  const [rows, setRows] = useState<Row[]>([]);
  const [cur, setCur] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>("playing");
  /** Rows whose colours are already showing (the newest one flips first). */
  const [shown, setShown] = useState(0);
  const [flipping, setFlipping] = useState(false);
  const [bounce, setBounce] = useState(false);
  const [shakeN, setShakeN] = useState(0);
  const [toast, setToast] = useState<{ text: string; n: number } | null>(null);
  const [hints, setHints] = useState<number[]>([]);
  const [teaches, setTeaches] = useState(0);
  const [lesson, setLesson] = useState<{
    text: string;
    word: string;
    fresh: string[];
  } | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.start);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [dailyDone, setDailyDone] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  // the game's own frame (approved mockups, 18 Nov 2026): start card first, then the board under its own bar
  const [phase, setPhase] = useState<"menu" | "play">("menu");
  const [diffPick, setDiffPick] = useState<"easy" | "medium" | "hard">("medium");
  const ctl = useCozy();
  const size = useBoxSize(wrap, phase === "play" && !!answers && (!!answer || mode === "race"));
  const stage = useRef<HTMLDivElement>(null);
  const tiles = useRef<(HTMLSpanElement | null)[]>([]);
  const particles = useRef<ParticlesHandle>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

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

  const flash = useCallback((text: string, ms = 1600) => {
    setToast({ text, n: Date.now() });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), ms);
  }, []);

  // ---- race: the table picks the word, colours every guess and decides who won ----------------
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const race = mode === "race";
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  /** A guess is on its way to the table. */
  const [sending, setSending] = useState(false);
  const raceRound = useRef(0);
  /** The answer, once the table reveals it at the end of a round. */
  const revealed = useRef<string | null>(null);
  const onRow = useRef<(row: Row) => void>(() => {});
  const playRef = useRef<(rs: Row[], row: Row) => void>(() => {});
  const onBad = useRef<(msg: string) => void>(() => {});
  const table = useTable({
    game: "wordguess",
    locale,
    onNoOpponent: () => {
      beginRef.current("medium", true);
      say("happy", o.hopSits);
    },
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (!mine) wgSfx.pop(4);
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
    onReply: (d) => {
      const r = d as { row?: Row; bad?: "short" | "list" };
      setSending(false);
      if (r.row) onRow.current(r.row);
      else if (r.bad) onBad.current(r.bad === "short" ? t.tooShort : t.notInList);
    },
  });
  const reasonRef = useRef<string | null>(null);
  reasonRef.current = table.view?.reason ?? null;
  // the end card names the word, and a round nobody solved gets its own title
  const setRaceEnd = useCallback(
    (e: EndCard | null) => {
      if (!e) return setEnd(null);
      const w = revealed.current;
      // let the last row finish turning over first
      later(
        () =>
          setEnd({
            ...e,
            title: e.result === "draw" && reasonRef.current === "draw" ? t.race.bothOut : e.title,
            body: w ? t.race.wordWas(w) : e.body,
            cells: w ? [...e.cells, { label: t.word, value: w }] : e.cells,
          }),
        1100,
      );
    },
    [t],
  );
  const round = useOnlineRound({
    table,
    locale,
    game: "wordguess",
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
  /** Race: this seat may type and guess right now. */
  const raceLive = round.live && !counting && !outNow;

  const untilTomorrow = () => {
    const now = new Date();
    const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    const mins = Math.max(
      1,
      Math.ceil((next.getTime() - now.getTime()) / 60000),
    );
    return t.dailyDone(Math.floor(mins / 60), mins % 60);
  };

  const grid = (rs: Row[], won: boolean) =>
    `${won ? rs.length : "X"}/${ROWS}\n${rs.map((r) => r.marks.map((m) => SQUARE[m]).join("")).join("\n")}`;

  const endCard = useCallback(
    (
      m: Mode,
      ans: string,
      rs: Row[],
      won: boolean,
      xp: number,
      hats: Profile["hats"],
      leveled: boolean,
      p: Profile | null,
    ): EndCard => {
      const n = rs.length;
      return {
        result: won ? "won" : "lost",
        title: won ? t.wonTitles[Math.min(n, ROWS) - 1] : t.lostTitle,
        body: won ? t.wonBody(n) : t.lostBody(wordText(ans, locale)),
        stars: won ? (n <= 3 ? 3 : n <= 5 ? 2 : 1) : undefined,
        cells: [
          { label: t.guesses, value: won ? `${n}/${ROWS}` : `X/${ROWS}` },
          { label: t.word, value: wordText(ans, locale) },
          m === "daily"
            ? { label: t.streak, value: String(p?.dailyStreak ?? 0) }
            : { label: c.streak, value: String(p?.streak ?? 0) },
        ],
        share: grid(rs, won),
        xp,
        hats,
        leveled,
        primary:
          m === "daily"
            ? {
                label: t.practice,
                onClick: () => beginRef.current("medium", true),
              }
            : { label: c.playAgain, onClick: () => beginRef.current(m, true) },
      };
    },
    [t, c],
  );

  const toRows = useCallback(
    (ws: string[], ans: string): Row[] =>
      ws.map((w) => ({ word: w, marks: score(w, ans) })),
    [],
  );

  const begin = useCallback(
    (m: Mode, fresh = false) => {
      if (!answers) return;
      clearTimers();
      setMode(m);
      setCur([]);
      setLesson(null);
      setEnd(null);
      setBounce(false);
      setFlipping(false);
      setToast(null);
      if (m === "race") {
        // an empty board until the table hands out a word; races are never saved
        setAnswer("");
        setRows([]);
        setShown(0);
        setHints([]);
        setTeaches(0);
        setStatus("playing");
        setSending(false);
        raceRound.current = 0;
        revealed.current = null;
        say("idle", t.race.intro);
        return;
      }
      if (m === "daily") {
        const ans = dailyAnswer(answers, locale, dailyNumber());
        const d = store<DailySave>(dailyKey(locale));
        const rs = toRows(d?.rows ?? [], ans);
        setAnswer(ans);
        setRows(rs);
        setShown(rs.length);
        setHints([]);
        setTeaches(0);
        if (d?.done) {
          const won = !!d.won;
          setStatus(won ? "won" : "lost");
          say(won ? "win" : "idle", untilTomorrow());
          const p = loadProfile();
          setEnd(endCard("daily", ans, rs, won, d.xp ?? 0, [], false, p));
        } else {
          setStatus("playing");
          say("idle", `${c.dailyTitle(dailyNumber())}: ${t.hop.start}`);
        }
        return;
      }
      const sv = store<Save>(saveKey(locale));
      if (
        !fresh &&
        sv &&
        sv.mode === m &&
        sv.rows.length < ROWS &&
        !sv.rows.includes(sv.answer) &&
        answers.includes(sv.answer)
      ) {
        const rs = toRows(sv.rows, sv.answer);
        setAnswer(sv.answer);
        setRows(rs);
        setShown(rs.length);
        setHints(sv.hints ?? []);
        setTeaches(sv.teaches ?? 0);
        setStatus("playing");
        say("idle", t.hop.start);
        return;
      }
      const ans = randomAnswer(answers, m === "easy", answer);
      setAnswer(ans);
      setRows([]);
      setShown(0);
      setHints([]);
      setTeaches(0);
      setStatus("playing");
      store<Save>(saveKey(locale), {
        mode: m,
        answer: ans,
        rows: [],
        hints: [],
        teaches: 0,
      });
      say("idle", t.hop.start);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [answers, locale, answer, t, c, say, endCard, toRows],
  );
  /** Start (or carry on) from the start card: the round in progress of the same mode is picked up again. */
  const startMode = (m: Mode) => {
    unlock();
    setPhase("play");
    if (m !== mode || m === "race" || status !== "playing") begin(m);
  };
  const toMenu = () => {
    if (mode === "race") table.leave();
    setLesson(null);
    setPhase("menu");
  };
  // the online card's × goes back to the start card
  useOnlineClose(toMenu);
  const modeLabel = mode === "daily" ? c.dailyTitle(dailyNumber()) : mode === "race" ? o.race : c[mode];
  const endSkin = useMemo(() => cozyEnd({ kicker: modeLabel }), [modeLabel]);
  const beginRef = useRef(begin);
  // opened from the Daily hub: go straight to the daily, even once it is done
  const deepLink = useRef<boolean | null>(null);
  beginRef.current = begin;

  // load this language's words, then open today's daily (or practice if it's done)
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
    const done = !!store<DailySave>(dailyKey(locale))?.done;
    setDailyDone(done);
    const code = new URLSearchParams(window.location.search).get("table");
    const savedPick = store<"easy" | "medium" | "hard">(PICK);
    if (savedPick === "easy" || savedPick === "medium" || savedPick === "hard") setDiffPick(savedPick);
    if (code || deepLink.current) setPhase("play");
    if (code) {
      begin("race");
      void table.join(code.toUpperCase());
      return;
    }
    const sv = store<Save>(saveKey(locale));
    if (!deepLink.current && done && sv && sv.rows.length) begin(sv.mode);
    else begin(deepLink.current || !done ? "daily" : "medium");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [answers]);
  // a link from Together (`?play=…`) skips the start card and opens the Challenge (race) step
  // (declared after the load above, which opens the daily behind the start card: run first, that replaced the Challenge)
  useEffect(() => {
    if (phase !== "menu" || !table.available || embedded || !answers) return;
    if (peekPlayLink()) startMode("race");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table.available, answers]);

  const finish = useCallback(
    (rs: Row[], won: boolean) => {
      setStatus(won ? "won" : "lost");
      const n = rs.length;
      const sc = won
        ? Math.max(
            50,
            (ROWS + 1 - n) * 100 +
              BONUS[mode] -
              hints.length * 60 -
              teaches * (mode === "easy" ? 0 : 40),
          )
        : 0;
      const p = profile ?? loadProfile();
      const r = recordGame(p, {
        won,
        score: sc,
        difficulty: `wordguess-${mode === "daily" ? "medium" : mode}`,
        daily: mode === "daily" ? todayKey() : null,
      });
      setProfile({ ...p });
      if (mode === "daily") {
        store<DailySave>(dailyKey(locale), {
          rows: rs.map((x) => x.word),
          done: true,
          won,
          xp: r.xpGained,
        });
        setDailyDone(true);
      } else store(saveKey(locale), null);
      if (won) {
        setBounce(true);
        particles.current?.fireworks();
        wgSfx.win();
        haptic([10, 30, 10, 30, 20]);
        say("win", t.wonTitles[Math.min(n, ROWS) - 1]);
      } else {
        wgSfx.lose();
        haptic(30);
        say("lost", mode === "daily" ? untilTomorrow() : t.hop.lost);
        flash(wordText(answer, locale));
      }
      later(
        () =>
          setEnd(
            endCard(
              mode,
              answer,
              rs,
              won,
              r.xpGained,
              r.newHats,
              r.leveledUp,
              p,
            ),
          ),
        won ? 1300 : 1500,
      );
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [mode, hints, teaches, profile, answer, endCard, say, flash, t],
  );

  const submit = useCallback(() => {
    if (status !== "playing" || flipping || end || (race && (!raceLive || sending))) return;
    unlock();
    const word = cur.join("");
    const bad = (msg: string) => {
      setShakeN((n) => n + 1);
      flash(msg);
      say("think", msg);
      wgSfx.unflag();
      haptic([12, 40, 12]);
    };
    if (cur.length < LEN) return bad(t.tooShort);
    const v = valid.current;
    if (v && !v.has(word) && !answers?.includes(word)) return bad(t.notInList);
    if (race) {
      // only the table knows the word: it checks the guess and sends back the colours
      if (!raceLive || sending) return;
      setSending(true);
      table.send({ t: "race", d: { guess: word } });
      return;
    }
    if (mode === "hard") {
      const miss = hardModeMiss(word, rows);
      if (miss)
        return bad(
          miss.kind === "spot"
            ? t.hardSpot(miss.ch, miss.pos + 1)
            : t.hardUse(miss.ch),
        );
    }
    const row: Row = { word, marks: score(word, answer) };
    const rs = [...rows, row];
    if (mode === "daily")
      store<DailySave>(dailyKey(locale), { rows: rs.map((x) => x.word) });
    else
      store<Save>(saveKey(locale), {
        mode,
        answer,
        rows: rs.map((x) => x.word),
        hints,
        teaches,
      });
    playRef.current(rs, row);
  }, [
    status,
    flipping,
    end,
    cur,
    answers,
    mode,
    rows,
    answer,
    hints,
    teaches,
    flash,
    say,
    t,
    locale,
    race,
    raceLive,
    sending,
    table,
  ]);

  /** Turn the newest row's tiles over, then react to it (local games finish here; races wait for the table). */
  function play(rs: Row[], row: Row) {
    setRows(rs);
    setCur([]);
    setLesson(null);
    setFlipping(true);
    row.marks.forEach((m, i) =>
      later(
        () => {
          if (m === "correct") wgSfx.pop(i);
          else if (m === "present") wgSfx.flag();
          else wgSfx.tap();
        },
        i * FLIP + FLIP,
      ),
    );
    later(
      () => {
        setFlipping(false);
        setShown(rs.length);
        const won = isWin(row.marks);
        // a little splash on every tile in the right spot
        const st = stage.current?.getBoundingClientRect();
        if (st)
          row.marks.forEach((m, i) => {
            if (m !== "correct") return;
            const el = tiles.current[(rs.length - 1) * LEN + i];
            const r = el?.getBoundingClientRect();
            if (r)
              particles.current?.splash(
                r.left - st.left + r.width / 2,
                r.top - st.top + r.height / 2,
                won ? 1 : 0.6,
              );
          });
        if (race) {
          if (won) {
            setBounce(true);
            haptic([10, 30, 10, 30, 20]);
            return;
          }
          if (rs.length >= ROWS) {
            wgSfx.lose();
            say("nervous", t.race.youOut);
            return;
          }
        } else if (won || rs.length >= ROWS) return finish(rs, won);
        const hits = row.marks.filter((m) => m !== "absent").length;
        const greens = row.marks.filter((m) => m === "correct").length;
        if (rs.length === ROWS - 1) say("nervous", t.hop.last);
        else if (greens >= 2 || hits >= 3) say("happy", pick(t.hop.warm));
        else if (hits === 0) say("think", pick(t.hop.cold));
        else say("idle", pick(t.hop.warm));
      },
      LEN * FLIP + FLIP * 1.4,
    );
  }
  playRef.current = play;
  onRow.current = (row) => play([...rows, row], row);
  onBad.current = (msg) => {
    setShakeN((n) => n + 1);
    flash(msg);
    say("think", msg);
    wgSfx.unflag();
    haptic([12, 40, 12]);
  };

  // a new race round: clear the board for the table's word
  useEffect(() => {
    if (!race || !view?.race || view.round === raceRound.current) return;
    raceRound.current = view.round;
    clearTimers();
    revealed.current = null;
    const rs = (view.race.mine as Row[] | undefined) ?? [];
    setRows(rs);
    setShown(rs.length);
    setCur([]);
    setBounce(false);
    setFlipping(false);
    setSending(false);
    setToast(null);
    setStatus("playing");
    say("think", o.getReady);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, view?.round, view?.race]);
  // back after a dropped connection: the table's rows are the truth
  const mineRows = view?.race?.mine as Row[] | undefined;
  useEffect(() => {
    if (!race || !mineRows || flipping || mineRows.length <= rows.length) return;
    setRows(mineRows);
    setShown(mineRows.length);
    setSending(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, mineRows, flipping]);
  useEffect(() => setSending(false), [table.connected]);
  // the round is over: show the word to everyone
  useEffect(() => {
    if (!race || view?.status !== "over") return;
    const w = (view.race?.reveal as { answer?: string } | undefined)?.answer ?? null;
    revealed.current = w;
    setStatus(view.winner === view.you ? "won" : "lost");
    if (w && view.winner !== view.you) flash(wordText(w, locale), 2400);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, view?.status, view?.round]);
  // left the table (or it closed): back to a blank board for the next opponent
  useEffect(() => {
    if (race && table.phase !== "live" && raceRound.current !== 0) beginRef.current("race");
  }, [race, table.phase]);
  const wasCounting = useRef(false);
  useEffect(() => {
    if (wasCounting.current && !counting && race && view?.status === "playing") {
      say("happy", o.go);
      wgSfx.flag();
    }
    wasCounting.current = counting;
  }, [counting, race, view?.status, say, o.go]);
  // the other player ran out of rows
  const theyOut = !!view?.race?.out?.some((x, i) => x && i !== view.you);
  useEffect(() => {
    if (!race || !theyOut || !view || view.status !== "playing" || outNow) return;
    say("happy", t.race.theyOut(round.nameOf(view.seats.findIndex((_, i) => i !== view.you))));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, theyOut]);

  const type = useCallback(
    (ch: string) => {
      if (status !== "playing" || flipping || end || (race && !raceLive)) return;
      unlock();
      setCur((x) => (x.length < LEN ? [...x, ch] : x));
      wgSfx.tap();
      haptic(4);
    },
    [status, flipping, end, race, raceLive],
  );
  const del = useCallback(() => {
    if (status !== "playing" || flipping || end || (race && !raceLive)) return;
    setCur((x) => x.slice(0, -1));
  }, [status, flipping, end, race, raceLive]);
  /** Japanese ゛ ゜ 小: change the last kana typed (か → が). */
  const mod = useCallback(
    (fn: KanaMod) => {
      if (status !== "playing" || flipping || end || (race && !raceLive)) return;
      setCur((x) => (x.length ? [...x.slice(0, -1), fn(x[x.length - 1])] : x));
    },
    [status, flipping, end, race, raceLive],
  );
  const roma = useRef("");

  // physical keyboard (not on the start card)
  const phaseRef = useRef(phase);
  phaseRef.current = phase;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || end || phaseRef.current !== "play") return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (locale === "ko") {
        // 두벌식 keys type jamo (with or without the Korean input method)
        const j = keyEventJamo(e);
        if (j) {
          e.preventDefault();
          Array.from(j).forEach(type);
          return;
        }
      }
      if (locale === "ja" && /^[a-zA-Z-]$/.test(e.key)) {
        // romaji on a physical keyboard: ka → か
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

  // Easy: show one letter of the answer in its spot
  const reveal = () => {
    if (status !== "playing" || flipping || hints.length) return;
    const known = knowledge(rows).spot;
    const a = letters(answer);
    const open = a.map((_, i) => i).filter((i) => !known[i]);
    if (!open.length) return;
    const i = pick(open);
    const hs = [...hints, i];
    setHints(hs);
    store<Save>(saveKey(locale), {
      mode,
      answer,
      rows: rows.map((x) => x.word),
      hints: hs,
      teaches,
    });
    wgSfx.flag();
    say("happy", t.revealed(a[i], i + 1));
  };

  // "Teach me": Hops picks a word that fits every clue, shows it in the next row and says why
  const teach = () => {
    if (status !== "playing" || flipping || !answers) return;
    const a = letters(answer);
    const sg = suggest(rows, answers, new Map(hints.map((i) => [i, a[i]])));
    if (!sg) return;
    // a revealed letter counts as a known spot
    const k = knowledge(rows);
    hints.forEach((i) => (k.spot[i] = a[i]));
    k.inWord = k.inWord.filter((x) => !k.spot.includes(x.ch));
    const text = t.lesson(k, sg, rows.length === 0 && !hints.length);
    setLesson({ text, word: sg.word, fresh: sg.fresh });
    setCur([]);
    if (rows.length) setTeaches((n) => n + 1);
    wgSfx.flag();
    say("think", text);
  };

  // Menu lays the start card over the game; ✕ / Escape go back to it (Shoaib, 22 Nov 2026)
  const peek = useMenuPeek(phase === "play", toMenu);

  if (!answers || (!answer && !race)) return <div data-gl-wait="" style={{ minHeight: 640 }} />;

  const keys = keyStates(rows.slice(0, shown));
  const W = Math.max(280, size.w);
  const phone = W < 520;
  const gap = phone ? 6 : 8;
  const tile = Math.floor(
    Math.max(
      40,
      Math.min(
        (W - 24 - gap * (LEN - 1)) / LEN,
        (size.h - gap * (ROWS + 1)) / ROWS,
        phone ? 62 : 66,
      ),
    ),
  );
  const lessonWord = lesson && !cur.length ? letters(lesson.word) : null;
  const hintMap = new Map(hints.map((i) => [i, letters(answer)[i]]));
  const freshKeys = new Set(lesson?.fresh ?? []);
  const canTeach = mode === "easy" || mode === "medium";
  const playing = status === "playing" && !(race && outNow);

  const kb = keyboards[locale];
  const hideBoard = race && (counting || table.phase !== "live");

  const z = COZY[locale];
  const raceOk = onlineMode(table, embedded, "race", o.race).length > 0;

  const startCard = (pk: PeekProps = {}) => (
    <CozyStart
      {...pk}
      locale={locale}
      kicker={`${t.streak} ${profile?.dailyStreak ?? 0}`}
      title={TITLE[locale]}
      blurb={t.help}
      hero={
        <div className={`${s.cafe} ${s.hero}`} aria-hidden="true">
          <div className={s.board} style={{ "--tile": "40px", "--gap": "6px" } as CSSProperties}>
            {(HERO_BY[locale] ?? HERO).map(([w, m], r) => (
              <div key={r} className={s.row}>
                {Array.from(w).map((ch, i) => (
                  <span key={i} className={s.tile} data-mark={HERO_MARK[m[i]]}>
                    {ch}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      }
      diffs={[
        { id: "easy", label: c.easy },
        { id: "medium", label: c.medium },
        { id: "hard", label: c.hard },
      ]}
      diff={diffPick}
      onDiff={(id) => {
        setDiffPick(id as "easy" | "medium" | "hard");
        store(PICK, id);
        wgSfx.tap();
      }}
      cards={[
        {
          id: "daily",
          icon: <Icon d={ICONS.cal} />,
          title: z.daily,
          sub: z.dailySub,
          badge: dailyDone ? z.dailyDone : `#${dailyNumber()}`,
          onClick: () => startMode("daily"),
        },
        ...(raceOk
          ? [{ id: "race", icon: <Icon d={ICONS.users} />, title: z.challenge, sub: z.challengeSub, badge: z.online, onClick: () => startMode("race") }]
          : []),
      ]}
      onPlay={() => startMode(diffPick)}
    />
  );

  return (
    <GameShell
      noMusic
      locale={locale}
      scene="wordsearch"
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
      help={mode === "hard" ? `${t.help} ${t.helpHard}` : t.help}
      lesson={lesson?.text ?? null}
      teach={!race && canTeach && phase === "play" ? { onClick: teach, disabled: !playing || flipping } : null}
      overlay={
        phase === "play" && race && !end ? (
          table.phase !== "live" ? (
            <OnlineOverlay table={table} locale={locale} game="wordguess" look={cz.online} />
          ) : (
            <RaceCountdown table={table} locale={locale} game="wordguess" />
          )
        ) : undefined
      }
    >
      <div {...ctl.rootProps} className={cz.root}>
        <CozyBar
          noMusic
          locale={locale}
          title={TITLE[locale]}
          mode={phase === "play" ? modeLabel : undefined}
          onMenu={phase === "play" ? peek.open : undefined}
          ctl={ctl}
          stats={
            phase === "play" ? (
              <>
                <CozyStat label={t.guesses} value={`${Math.min(rows.length + (playing ? 1 : 0), ROWS)}/${ROWS}`} />
                {mode === "daily" && <CozyStat label={t.streak} value={profile?.dailyStreak ?? 0} />}
              </>
            ) : undefined
          }
        />
        {peek.on && <CozyPeek>{startCard(peek.props)}</CozyPeek>}
        {phase === "menu" ? (
          <div className={cz.body}>
            {startCard()}
          </div>
        ) : (
          <>
      <div ref={wrap} className={`${cz.body} ${s.wrap} ${s.cafe}`} aria-hidden={hideBoard || undefined}>
        {size.w > 0 && (
          <div
            className={s.board}
            style={
              { "--tile": `${tile}px`, "--gap": `${gap}px` } as CSSProperties
            }
            role="grid"
            aria-label={t.word}
          >
            {Array.from({ length: ROWS }, (_, r) => {
              const row = rows[r];
              const isCur = r === rows.length && playing;
              const revealing = row && r >= shown;
              return (
                <div
                  key={isCur ? `cur-${shakeN}` : `r${r}`}
                  className={`${s.row} ${isCur && shakeN ? s.shake : ""}`}
                  role="row"
                >
                  {Array.from({ length: LEN }, (_, i) => {
                    let ch = "";
                    let ghost = false;
                    let hinted = false;
                    if (row) ch = letters(row.word)[i];
                    else if (isCur) {
                      if (cur[i]) ch = cur[i];
                      else if (hintMap.has(i)) {
                        ch = hintMap.get(i)!;
                        ghost = hinted = true;
                      } else if (lessonWord) {
                        ch = lessonWord[i];
                        ghost = true;
                      }
                    }
                    const mark = row?.marks[i];
                    const cls = [
                      s.tile,
                      ch && !ghost ? s.filled : "",
                      ghost ? s.ghost : "",
                      hinted ? s.hinted : "",
                      revealing ? s.flip : "",
                      row && bounce && r === rows.length - 1 && !revealing
                        ? s.bounce
                        : "",
                      isCur && i === cur.length - 1 ? s.pop : "",
                    ].join(" ");
                    return (
                      <span
                        key={i}
                        ref={(el) => {
                          tiles.current[r * LEN + i] = el;
                        }}
                        className={cls}
                        data-mark={mark}
                        style={{
                          animationDelay: revealing
                            ? `${i * FLIP}ms`
                            : bounce
                              ? `${i * 90}ms`
                              : undefined,
                        }}
                        role="gridcell"
                        aria-label={
                          ch
                            ? `${ch}${mark ? `, ${t.marks[mark]}` : ""}`
                            : t.marks.empty
                        }
                      >
                        {ch}
                      </span>
                    );
                  })}
                </div>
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
            <div className={`${cz.dock} ${s.cafe} ${race ? "" : s.cafePanel}`}>
              {race && <RaceStrip table={table} locale={locale} />}
          {locale === "ja" ? (
            <KanaPad
              keyClass={s.key}
              wideClass={`${s.wide} ${s.enter}`}
              freshClass={s.keyTeach}
              fresh={freshKeys}
              marks={keys}
              onKey={type}
              onMod={mod}
              onEnter={submit}
              onDel={del}
              enterLabel={t.enter}
              delLabel={t.back}
            />
          ) : (
          <div className={s.kb} role="group" aria-label={a11yStrings[locale].keyboard}>
            {kb.map((row, r) => {
              const last = r === kb.length - 1;
              return (
                <div
                  key={r}
                  className={s.kbRow}
                  style={
                    {
                      "--n": Array.from(row).length + (last ? 3 : 0),
                    } as CSSProperties
                  }
                >
                  {last && (
                    <button
                      type="button"
                      className={`${s.key} ${s.wide} ${s.enter}`}
                      onPointerDown={(e) => e.preventDefault()}
                      onClick={submit}
                    >
                      {t.enter}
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
                      aria-label={keys[ch] ? `${ch}, ${t.marks[keys[ch]]}` : ch}
                    >
                      {ch}
                    </button>
                  ))}
                  {last && (
                    <button
                      type="button"
                      className={`${s.key} ${s.wide}`}
                      onPointerDown={(e) => e.preventDefault()}
                      onClick={del}
                      aria-label={t.back}
                    >
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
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
          {!race && <div className={cz.btnRow}>
            
            {mode === "easy" && (
              <button aria-label={t.reveal} data-tip={t.reveal}
                type="button"
                className={cz.btn}
                onClick={reveal}
                disabled={!playing || flipping || hints.length > 0}
              >
                <HintIcon />
              </button>
            )}
            <button data-newgame
              type="button"
              className={cz.btn}
              onClick={() => begin(mode === "daily" ? "medium" : mode, true)}
            >
              {mode === "daily" ? t.practice : c.newGame}
            </button>
          </div>}
            </div>
          </>
        )}
      </div>
      {race && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}
