"use client";

import { a11yStrings } from "@/games/shared/a11yStrings";
import { keyEventJamo } from "../shared/hangul";
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import { gameName } from "@/lib/gameNames";
import { useTableSize } from "../cards/useTableSize";
import { dailyNumber, todayKey } from "../minesweeper/engine";
import { GameShell, Stat, type EndCard } from "../shared/GameShell";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, unlock } from "../shared/sfx";
import { wqSfx } from "./audio";
import { takeDailyLink } from "../shared/dailies";
import sh from "../shared/shell.module.css";
import { LEN, fits, isWin, keyStates, keyboards, knowledge, letters, normalizeKey, score, suggest, type Mark, type Row, wordText } from "../wordguess/engine";
import KanaPad, { kanaMark, type KanaMod } from "../shared/KanaPad";
import { flushRomaji, romaji } from "../shared/kana";
import { wgStrings } from "../wordguess/strings";
import wg from "../wordguess/wordguess.module.css";
import { wqStrings } from "./strings";
import { useFullScreen } from "../briscola/useFullScreen";
import s from "./wordquad.module.css";

/**
 * Word Guess Quad: 4 (or 8) hidden words at once with one keyboard. Every guess is scored on every board that is still open;
 * a board stops at the row that solves it. 4 boards get 9 tries, 8 boards get 13. The Daily is 4 boards, the same for everyone
 * (a fixed shuffle per language walked 4 words a day, so words don't come back for a long time).
 */
type Mode = "four" | "eight" | "daily";
type Status = "playing" | "won" | "lost";
type Save = { mode: Mode; words: string[]; guesses: string[]; teaches: number };
type DailySave = { guesses: string[]; done?: boolean; won?: boolean; xp?: number };

const boardsOf = (m: Mode) => (m === "eight" ? 8 : 4);
const triesOf = (n: number) => (n === 8 ? 13 : 9);
const FLIP = 200;
const KEYCAP = ["0️⃣", "1️⃣", "2️⃣", "3️⃣", "4️⃣", "5️⃣", "6️⃣", "7️⃣", "8️⃣", "9️⃣", "🔟"];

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
const saveKey = (l: Locale, m: Mode) => `gl-wq-save-${l}-${m}`;
const dailyKey = (l: Locale) => `gl-wq-daily-${l}-${todayKey()}`;
const pick = <T,>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)];

function hash(str: string) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  return h >>> 0;
}
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
/** The Daily's 4 words: a fixed shuffle per language, walked 4 words a day. */
export function dailyWords(answers: string[], locale: Locale, day: number, n = 4): string[] {
  const order = answers.map((_, i) => i);
  const r = rng(hash(`wordquad-${locale}`));
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const L = order.length;
  return Array.from({ length: n }, (_, k) => answers[order[(((day * n + k) % L) + L) % L]]);
}
function randomWords(answers: string[], n: number): string[] {
  const out = new Set<string>();
  while (out.size < n) out.add(pick(answers));
  return [...out];
}

export function WordQuad({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const w = wgStrings[locale];
  const t = wqStrings[locale];

  const [answers, setAnswers] = useState<string[] | null>(null);
  const valid = useRef<Set<string> | null>(null);
  const [mode, setMode] = useState<Mode>("daily");
  const [words, setWords] = useState<string[]>([]);
  const [guesses, setGuesses] = useState<string[]>([]);
  const [cur, setCur] = useState<string[]>([]);
  const [shown, setShown] = useState(0);
  const [flipping, setFlipping] = useState(false);
  const [status, setStatus] = useState<Status>("playing");
  const [shakeN, setShakeN] = useState(0);
  const [toast, setToast] = useState<{ text: string; n: number } | null>(null);
  const [teaches, setTeaches] = useState(0);
  const [lesson, setLesson] = useState<{ text: string; word: string; fresh: string[]; board: number } | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.start(4));
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [dailyDone, setDailyDone] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const size = useTableSize(wrap, !!answers && words.length > 0);
  const full = useFullScreen(wrap);
  const stage = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const later = (fn: () => void, ms: number) => timers.current.push(setTimeout(fn, ms));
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

  const N = words.length || boardsOf(mode);
  const TRIES = triesOf(N);

  /** The rows each board shows: every guess up to (and including) the one that solved it. */
  const boardRows = useCallback(
    (gs: string[], ws: string[]): Row[][] =>
      ws.map((ans) => {
        const rows: Row[] = [];
        for (const g of gs) {
          rows.push({ word: g, marks: score(g, ans) });
          if (g === ans) break;
        }
        return rows;
      }),
    [],
  );
  const boards = useMemo(() => boardRows(guesses, words), [guesses, words, boardRows]);
  const solvedAt = useMemo(() => words.map((ans) => guesses.indexOf(ans)), [guesses, words]);
  const solvedShown = solvedAt.filter((i) => i >= 0 && i < shown).length;

  const untilTomorrow = () => {
    const now = new Date();
    const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    const mins = Math.max(1, Math.ceil((next.getTime() - now.getTime()) / 60000));
    return w.dailyDone(Math.floor(mins / 60), mins % 60);
  };

  const shareGrid = (gs: string[], ws: string[], won: boolean) => {
    const at = ws.map((a) => gs.indexOf(a));
    const cell = (i: number) => (i < 0 ? "🟥" : i + 1 <= 10 ? KEYCAP[i + 1] : `${i + 1}`);
    const lines: string[] = [];
    for (let i = 0; i < at.length; i += 2) lines.push(at.slice(i, i + 2).map(cell).join(""));
    return `${won ? gs.length : "X"}/${triesOf(ws.length)}\n${lines.join("\n")}`;
  };

  const endCard = useCallback(
    (m: Mode, ws: string[], gs: string[], won: boolean, xp: number, hats: Profile["hats"], leveled: boolean, p: Profile | null): EndCard => {
      const n = gs.length;
      const missed = ws.filter((a) => !gs.includes(a)).length;
      return {
        result: won ? "won" : "lost",
        title: won ? t.wonTitle(ws.length) : t.lostTitle,
        body: won ? t.wonBody(n) : t.lostBody(missed),
        stars: won ? (n <= ws.length + 2 ? 3 : n <= triesOf(ws.length) - 1 ? 2 : 1) : undefined,
        cells: [
          { label: w.guesses, value: won ? `${n}/${triesOf(ws.length)}` : `X/${triesOf(ws.length)}` },
          { label: t.words, value: ws.map((x) => wordText(x, locale)).join(" · ") },
          m === "daily" ? { label: w.streak, value: String(p?.dailyStreak ?? 0) } : { label: c.streak, value: String(p?.streak ?? 0) },
        ],
        share: shareGrid(gs, ws, won),
        xp,
        hats,
        leveled,
        primary: m === "daily" ? { label: w.practice, onClick: () => beginRef.current("four", true) } : { label: c.playAgain, onClick: () => beginRef.current(m, true) },
      };
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, w, c],
  );

  const begin = useCallback(
    (m: Mode, fresh = false) => {
      if (!answers) return;
      clearTimers();
      setMode(m);
      setCur([]);
      setLesson(null);
      setEnd(null);
      setFlipping(false);
      setToast(null);
      if (m === "daily") {
        const ws = dailyWords(answers, locale, dailyNumber());
        const d = store<DailySave>(dailyKey(locale));
        const gs = d?.guesses ?? [];
        setWords(ws);
        setGuesses(gs);
        setShown(gs.length);
        setTeaches(0);
        if (d?.done) {
          const won = !!d.won;
          setStatus(won ? "won" : "lost");
          say(won ? "win" : "idle", untilTomorrow());
          setEnd(endCard("daily", ws, gs, won, d.xp ?? 0, [], false, loadProfile()));
        } else {
          setStatus("playing");
          say("idle", `${c.dailyTitle(dailyNumber())}: ${t.hop.start(4)}`);
        }
        return;
      }
      const n = boardsOf(m);
      const sv = store<Save>(saveKey(locale, m));
      if (!fresh && sv && sv.words.length === n && sv.words.every((x) => answers.includes(x)) && sv.guesses.length < triesOf(n) && !sv.words.every((x) => sv.guesses.includes(x))) {
        setWords(sv.words);
        setGuesses(sv.guesses);
        setShown(sv.guesses.length);
        setTeaches(sv.teaches ?? 0);
        setStatus("playing");
        say("idle", t.hop.start(n));
        return;
      }
      const ws = randomWords(answers, n);
      setWords(ws);
      setGuesses([]);
      setShown(0);
      setTeaches(0);
      setStatus("playing");
      store<Save>(saveKey(locale, m), { mode: m, words: ws, guesses: [], teaches: 0 });
      say("idle", t.hop.start(n));
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [answers, locale, t, c, say, endCard],
  );
  const beginRef = useRef(begin);
  beginRef.current = begin;
  const deepLink = useRef<boolean | null>(null);

  useEffect(() => {
    let live = true;
    deepLink.current ??= takeDailyLink();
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
    begin(deepLink.current || !done ? "daily" : "four");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [answers]);

  const finish = (gs: string[], won: boolean) => {
    setStatus(won ? "won" : "lost");
    const n = gs.length;
    const sc = won ? Math.max(50, (TRIES + 1 - n) * 80 + N * 40 + (mode === "daily" ? 100 : mode === "eight" ? 150 : 0) - teaches * 40) : 0;
    const p = profile ?? loadProfile();
    const r = recordGame(p, { won, score: sc, difficulty: `wordquad-${mode === "eight" ? "hard" : "medium"}`, daily: mode === "daily" ? todayKey() : null });
    setProfile({ ...p });
    if (mode === "daily") {
      store<DailySave>(dailyKey(locale), { guesses: gs, done: true, won, xp: r.xpGained });
      setDailyDone(true);
    } else store(saveKey(locale, mode), null);
    if (won) {
      particles.current?.fireworks();
      wqSfx.win();
      haptic([10, 30, 10, 30, 20]);
      say("win", t.wonTitle(N));
    } else {
      wqSfx.lose();
      haptic(30);
      say("lost", mode === "daily" ? untilTomorrow() : t.hop.lost);
    }
    later(() => setEnd(endCard(mode, words, gs, won, r.xpGained, r.newHats, r.leveledUp, p)), won ? 1300 : 1600);
  };

  const submit = () => {
    if (status !== "playing" || flipping || end) return;
    unlock();
    const word = cur.join("");
    const bad = (msg: string) => {
      setShakeN((x) => x + 1);
      flash(msg);
      say("think", msg);
      wqSfx.unflag();
      haptic([12, 40, 12]);
    };
    if (cur.length < LEN) return bad(w.tooShort);
    const v = valid.current;
    if (v && !v.has(word) && !answers?.includes(word)) return bad(w.notInList);
    const gs = [...guesses, word];
    if (mode === "daily") store<DailySave>(dailyKey(locale), { guesses: gs });
    else store<Save>(saveKey(locale, mode), { mode, words, guesses: gs, teaches });
    setGuesses(gs);
    setCur([]);
    setLesson(null);
    setFlipping(true);
    for (let i = 0; i < LEN; i++) later(() => wqSfx.tap(), i * FLIP + FLIP);
    later(() => {
      setFlipping(false);
      setShown(gs.length);
      const newly = words.map((a, b) => (a === word ? b : -1)).filter((b) => b >= 0);
      const allDone = words.every((a) => gs.includes(a));
      if (newly.length) {
        wqSfx.pop(4);
        if (!allDone) flash(t.boardDone(newly[0] + 1), 1200);
      }
      if (allDone) return finish(gs, true);
      if (gs.length >= TRIES) return finish(gs, false);
      // how much did this row light up on the open boards?
      const open = words.filter((a) => !gs.slice(0, -1).includes(a));
      const hits = open.reduce((n, a) => n + score(word, a).filter((m) => m !== "absent").length, 0) / Math.max(1, open.length);
      if (gs.length === TRIES - 1) say("nervous", t.hop.last);
      else if (newly.length || hits >= 2) say("happy", pick(t.hop.warm));
      else if (hits < 0.6) say("think", pick(t.hop.cold));
      else say("idle", pick(t.hop.warm));
    }, LEN * FLIP + FLIP * 1.4);
  };

  const type = (ch: string) => {
    if (status !== "playing" || flipping || end) return;
    unlock();
    setCur((x) => (x.length < LEN ? [...x, ch] : x));
    wqSfx.tap();
    haptic(4);
  };
  const del = () => {
    if (status !== "playing" || flipping || end) return;
    setCur((x) => x.slice(0, -1));
  };
  /** Japanese ゛ ゜ 小: change the last kana typed (か → が). */
  const mod = (fn: KanaMod) => {
    if (status !== "playing" || flipping || end) return;
    setCur((x) => (x.length ? [...x.slice(0, -1), fn(x[x.length - 1])] : x));
  };
  const roma = useRef("");
  const keyRef = useRef({ submit, del, type });
  keyRef.current = { submit, del, type };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (locale === "ko") {
        // 두벌식 keys type jamo (with or without the Korean input method)
        const j = keyEventJamo(e);
        if (j) {
          e.preventDefault();
          Array.from(j).forEach((ch) => keyRef.current.type(ch));
          return;
        }
      }
      if (locale === "ja" && /^[a-zA-Z-]$/.test(e.key)) {
        // romaji on a physical keyboard: ka → か
        e.preventDefault();
        const r = romaji(roma.current, e.key);
        roma.current = r.buf;
        r.out.forEach((ch) => keyRef.current.type(ch));
        return;
      }
      const pending = roma.current;
      roma.current = "";
      if (e.key === "Enter" && locale === "ja" && pending) {
        e.preventDefault();
        flushRomaji(pending).forEach((ch) => keyRef.current.type(ch));
      } else if (e.key === "Enter") {
        e.preventDefault();
        keyRef.current.submit();
      } else if (e.key === "Backspace") {
        e.preventDefault();
        keyRef.current.del();
      } else if (e.key.length >= 1) {
        const ch = normalizeKey(e.key, locale);
        if (ch) {
          e.preventDefault();
          keyRef.current.type(ch);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [locale]);

  // keep the row being typed in view when the boards scroll
  useEffect(() => {
    const el = scroller.current?.querySelector<HTMLElement>("[data-cur]");
    el?.scrollIntoView({ block: "nearest" });
  }, [guesses.length, size.w]);

  /** Teach me: work on the open board with the fewest words left, and explain it with Word Guess's lesson. */
  const teach = () => {
    if (status !== "playing" || flipping || !answers) return;
    let best = -1;
    let left = Infinity;
    words.forEach((a, b) => {
      if (guesses.includes(a)) return;
      const n = answers.filter((x) => fits(x, boards[b])).length;
      if (n < left) {
        left = n;
        best = b;
      }
    });
    if (best < 0) return;
    const rows = boards[best];
    const sg = suggest(rows, answers);
    if (!sg) return;
    const first = guesses.length === 0;
    const text = first ? w.lesson(knowledge(rows), sg, true) : `${t.boardTip(best + 1)} ${w.lesson(knowledge(rows), sg, false)}`;
    setLesson({ text, word: sg.word, fresh: sg.fresh, board: best });
    setCur([]);
    if (!first) setTeaches((n) => n + 1);
    wqSfx.flag();
    say("think", text);
  };

  if (!answers || !words.length) return <div data-gl-wait="" style={{ minHeight: 640 }} />;

  // ---- layout ----------------------------------------------------------------------------------------
  const W = Math.max(280, size.w);
  const phone = W < 560;
  const cols = W >= 700 ? 4 : 2;
  const gap = 4;
  const boardGap = phone ? 14 : 16;
  // Phones: all four boards and the keyboard fit on one screen once the page is scrolled to the game (no scrolling inside the
  // boards); the tiles shrink to the height instead. Eight boards can't fit, so they scroll inside their own area.
  // keyboard + the site's bottom bar on phones (no bottom bar in full screen)
  const kbH = (phone ? (full.on ? 170 : 248) : 260) + (locale === "ja" ? 110 : 0);
  const boardsH = full.on ? Math.max(260, size.avail - full.top - kbH - 30) : Math.max(phone ? 300 : 380, size.avail - kbH - (phone ? 8 : 100));
  const boardRowsN = Math.ceil(N / cols);
  const fitRows = N === 8 && phone ? 2 : boardRowsN;
  const byWidth = (W - 16 - boardGap * (cols - 1)) / cols / LEN - gap - 3;
  const byHeight = (boardsH - boardGap * (fitRows - 1)) / fitRows / TRIES - gap - 16 / TRIES;
  const tile = Math.floor(Math.max(phone ? 16 : 18, Math.min(phone ? 34 : 44, byWidth, byHeight)));
  const scrolls = N === 8 && (phone || boardRowsN * (TRIES * (tile + gap) + 16) > boardsH);
  const playing = status === "playing";
  const lessonWord = lesson && !cur.length ? letters(lesson.word) : null;
  const freshKeys = new Set(lesson?.fresh ?? []);
  const keysPer = words.map((a, b) => (shown > solvedAt[b] && solvedAt[b] >= 0 ? null : keyStates(boards[b].slice(0, Math.min(shown, boards[b].length)))));
  const kb = keyboards[locale];
  const modes = [
    { id: "four", label: t.four },
    { id: "eight", label: t.eight },
    { id: "daily", label: c.daily, daily: true, done: dailyDone },
  ];

  return (
    <GameShell
      locale={locale}
      room={{ id: "wordquad", title: gameName("wordquad", locale), board: true }}
      scene="wordquad"
      modes={modes}
      mode={mode}
      onMode={(m) => begin(m as Mode)}
      stats={
        <>
          <Stat label={w.guesses}>
            <span aria-hidden="true">✏️</span>
            <b>
              {Math.min(guesses.length + (playing ? 1 : 0), TRIES)}/{TRIES}
            </b>
          </Stat>
          <Stat label={t.solved}>
            <span aria-hidden="true">✅</span>
            <b>
              {solvedShown}/{N}
            </b>
          </Stat>
          {mode === "daily" && (
            <Stat label={w.streak} hot={(profile?.dailyStreak ?? 0) >= 3}>
              <span aria-hidden="true">🔥</span>
              <b>{profile?.dailyStreak ?? 0}</b>
            </Stat>
          )}
        </>
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      progress={Math.round((solvedShown / N) * 100)}
      end={end}
      help={t.help(N, TRIES)}
      lesson={lesson?.text ?? null}
      teach={{ onClick: teach, disabled: !playing || flipping }}
      below={
        <div className={`${wg.below} ${s.type}`}>
          {locale === "ja" ? (
            <KanaPad
              keyClass={`${wg.key} ${s.key}`}
              wideClass={`${wg.wide} ${wg.enter}`}
              freshClass={wg.keyTeach}
              fresh={freshKeys}
              onKey={type}
              onMod={mod}
              onEnter={submit}
              onDel={del}
              enterLabel={w.enter}
              delLabel={w.back}
              renderKey={(ch) => (
                <>
                  <span className={s.quads} data-n={N} aria-hidden="true">
                    {keysPer.map((ks, b) => (
                      <i key={b} data-mark={ks ? kanaMark(ks, ch) : "solved"} />
                    ))}
                  </span>
                  <span className={s.ch}>{ch}</span>
                </>
              )}
            />
          ) : (
          <div className={wg.kb} role="group" aria-label={a11yStrings[locale].keyboard}>
            {kb.map((row, r) => {
              const last = r === kb.length - 1;
              return (
                <div key={r} className={wg.kbRow} style={{ "--n": Array.from(row).length + (last ? 3 : 0) } as CSSProperties}>
                  {last && (
                    <button type="button" className={`${wg.key} ${s.key} ${wg.wide} ${wg.enter}`} onPointerDown={(e) => e.preventDefault()} onClick={submit}>
                      {w.enter}
                    </button>
                  )}
                  {Array.from(row).map((ch) => (
                    <button
                      key={ch}
                      type="button"
                      className={`${wg.key} ${s.key} ${freshKeys.has(ch) ? wg.keyTeach : ""}`}
                      onPointerDown={(e) => e.preventDefault()}
                      onClick={() => type(ch)}
                      aria-label={ch}
                    >
                      <span className={s.quads} data-n={N} aria-hidden="true">
                        {keysPer.map((ks, b) => (
                          <i key={b} data-mark={ks ? ks[ch] : "solved"} />
                        ))}
                      </span>
                      <span className={s.ch}>{ch}</span>
                    </button>
                  ))}
                  {last && (
                    <button type="button" className={`${wg.key} ${s.key} ${wg.wide}`} onPointerDown={(e) => e.preventDefault()} onClick={del} aria-label={w.back}>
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
          <div className={sh.controls}>
            <button data-newgame type="button" className={`${sh.btn} ${s.tool}`} onClick={() => begin(mode === "daily" ? "four" : mode, true)}>
              {mode === "daily" ? w.practice : c.newGame}
            </button>
          </div>
        </div>
      }
    >
      <div ref={wrap} className={`${s.wrap} ${s.type}`}>
        {size.w > 0 && (
          <div ref={scroller} className={s.scroll} style={scrolls ? { maxHeight: `${Math.round(boardsH - 20)}px` } : undefined}>
            <div className={s.boards} style={{ "--cols": cols, "--bgap": `${boardGap}px` } as CSSProperties}>
              {words.map((ans, b) => {
                const rows = boards[b];
                const done = solvedAt[b] >= 0 && solvedAt[b] < shown;
                return (
                  <div
                    key={b}
                    className={`${wg.board} ${s.board}`}
                    data-done={done || undefined}
                    data-teach={lesson?.board === b || undefined}
                    style={{ "--tile": `${tile}px`, "--gap": `${gap}px` } as CSSProperties}
                    role="grid"
                    aria-label={t.boardName(b + 1)}
                  >
                    {Array.from({ length: TRIES }, (_, r) => {
                      const row = rows[r];
                      const isCur = !row && r === guesses.length && playing && !done;
                      const after = !row && (done || r > guesses.length);
                      const revealing = row && r >= shown;
                      const lastRow = !!row && r === rows.length - 1;
                      const showLost = status === "lost" && !done && r === guesses.length;
                      return (
                        <div key={isCur ? `c${shakeN}` : r} className={`${wg.row} ${isCur && shakeN ? wg.shake : ""}`} role="row" data-cur={isCur || undefined} data-after={after || undefined}>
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
                            } else if (showLost) ch = letters(ans)[i];
                            const mark: Mark | undefined = row && !revealing ? row.marks[i] : revealing ? row.marks[i] : undefined;
                            return (
                              <span
                                key={i}
                                className={[wg.tile, ch && !ghost && !showLost ? wg.filled : "", ghost ? wg.ghost : "", revealing ? wg.flip : "", showLost ? s.missed : "", lastRow && done && isWin(row.marks) ? s.win : ""].join(" ")}
                                data-mark={mark}
                                style={{ animationDelay: revealing ? `${i * FLIP}ms` : undefined }}
                                role="gridcell"
                                aria-label={ch ? `${ch}${mark ? `, ${w.marks[mark]}` : ""}` : w.marks.empty}
                              >
                                {ch}
                              </span>
                            );
                          })}
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        )}
        {toast && (
          <div key={toast.n} className={wg.toast} role="alert">
            {toast.text}
          </div>
        )}
      </div>
      <Particles ref={particles} />
    </GameShell>
  );
}
