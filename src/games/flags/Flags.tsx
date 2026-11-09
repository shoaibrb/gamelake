"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import { useTableSize } from "../cards/useTableSize";
import { dailyNumber, todayKey } from "../minesweeper/engine";
import { GameShell, Stat, type EndCard } from "../shared/GameShell";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { takeDailyLink } from "../shared/dailies";
import data from "./data/countries.json";
import {
  arrowOf,
  bearing,
  buildIndex,
  dailyCountry,
  deck,
  distance,
  lookup,
  options,
  proximity,
  quizPool,
  rng,
  suggest,
  type Country,
  type Level,
} from "./engine";
import { flagStrings } from "./strings";
import s from "./flags.module.css";

/**
 * Flag Quiz. Easy / Medium / Hard: name the country of each flag (4 choices, or typed on Hard); three misses end the run.
 * Daily: guess today's country from its outline in 6 tries, with distance, direction and closeness after each guess
 * (the same country for everyone, a fixed shuffle walked one a day).
 */
type Mode = Level | "daily";
type Guess = { c: string; km: number; deg: number; pct: number };
type DailySave = { guesses: string[]; hints: number; done?: boolean; won?: boolean; xp?: number };

const ALL = data as Country[];
const MAX = 6;
const LIVES = 3;
const pick = <T,>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)];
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
const dailyKey = () => `gl-flags-daily-${todayKey()}`;
const bestKey = (l: Level) => `gl-flags-best-${l}`;

export function Flags({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const t = flagStrings[locale];
  const ix = useMemo(() => buildIndex(ALL, locale), [locale]);
  const byCode = useMemo(() => new Map(ALL.map((x) => [x.c, x])), []);
  const name = (x: Country) => x.n[locale];

  const [mode, setMode] = useState<Mode>("daily");
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.start);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [lesson, setLesson] = useState<string | null>(null);
  const [dailyDone, setDailyDone] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const size = useTableSize(wrap, true);
  const stage = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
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

  // ---- flag quiz state ----
  const [order, setOrder] = useState<Country[]>([]);
  const [at, setAt] = useState(0);
  const [opts, setOpts] = useState<Country[]>([]);
  const [gone, setGone] = useState<Set<string>>(new Set());
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(LIVES);
  const [best, setBest] = useState(0);
  const [focus, setFocus] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const [coached, setCoached] = useState(false);
  // ---- typing (Hard and Daily) ----
  const [text, setText] = useState("");
  const [sel, setSel] = useState(0);
  const [toast, setToast] = useState<{ text: string; n: number } | null>(null);
  // ---- daily state ----
  const [guesses, setGuesses] = useState<Guess[]>([]);
  const [hints, setHints] = useState(0);
  const [dStatus, setDStatus] = useState<"playing" | "won" | "lost">("playing");
  const [shapes, setShapes] = useState<Record<string, string> | null>(null);

  const daily = mode === "daily";
  const level: Level = daily ? "medium" : mode;
  const answer = daily ? dailyCountry(ALL, dailyNumber()) : order[at];

  const flash = (txt: string) => {
    setToast({ text: txt, n: Date.now() });
    later(() => setToast(null), 1500);
  };

  const newRound = useCallback(
    (ord: Country[], i: number, lv: Level) => {
      const a = ord[i];
      setOpts(lv === "hard" ? [] : options(ALL, quizPool(ALL, lv), a, lv, rng((Math.random() * 2 ** 31) >>> 0)));
      setGone(new Set());
      setPicked(null);
      setText("");
      setSel(0);
      setLesson(null);
    },
    [],
  );

  const toGuess = useCallback(
    (codes: string[]): Guess[] => {
      const ans = dailyCountry(ALL, dailyNumber());
      return codes.map((code) => {
        const g = byCode.get(code)!;
        const km = Math.round(distance(g, ans));
        return { c: code, km: code === ans.c ? 0 : km, deg: bearing(g, ans), pct: code === ans.c ? 100 : proximity(km) };
      });
    },
    [byCode],
  );

  const dailyEnd = useCallback(
    (gs: Guess[], won: boolean, xp: number, hats: Profile["hats"], leveled: boolean, p: Profile | null): EndCard => {
      const ans = dailyCountry(ALL, dailyNumber());
      return {
        result: won ? "won" : "lost",
        title: won ? t.dailyWon(gs.length) : t.dailyLost,
        body: t.dailyAnswer(ans.n[locale]),
        stars: won ? (gs.length <= 2 ? 3 : gs.length <= 4 ? 2 : 1) : undefined,
        cells: [
          { label: t.tries, value: won ? `${gs.length}/${MAX}` : `X/${MAX}` },
          { label: t.country, value: ans.n[locale] },
          { label: c.streak, value: String(p?.dailyStreak ?? 0) },
        ],
        share: `${won ? gs.length : "X"}/${MAX}\n${gs.map((g) => `${"🟩".repeat(Math.floor(g.pct / 20))}${"⬜".repeat(5 - Math.floor(g.pct / 20))} ${g.pct === 100 ? "🎉" : arrowOf(g.deg)}`).join("\n")}`,
        xp,
        hats,
        leveled,
        primary: { label: c.playAgain, onClick: () => beginRef.current("easy") },
      };
    },
    [t, c, locale],
  );

  const begin = useCallback(
    (m: Mode) => {
      clearTimers();
      setMode(m);
      setEnd(null);
      setLesson(null);
      setText("");
      setSel(0);
      setToast(null);
      if (m === "daily") {
        const d = store<DailySave>(dailyKey());
        const gs = toGuess(d?.guesses ?? []);
        setGuesses(gs);
        setHints(d?.hints ?? 0);
        if (d?.done) {
          setDStatus(d.won ? "won" : "lost");
          say(d.won ? "win" : "idle", t.dailyAnswer(dailyCountry(ALL, dailyNumber()).n[locale]));
          setEnd(dailyEnd(gs, !!d.won, d.xp ?? 0, [], false, loadProfile()));
        } else {
          setDStatus("playing");
          say("idle", `${c.dailyTitle(dailyNumber())}: ${t.dailyStart}`);
        }
        return;
      }
      const ord = deck(quizPool(ALL, m), (Math.random() * 2 ** 31) >>> 0);
      setOrder(ord);
      setAt(0);
      setScore(0);
      setLives(LIVES);
      setCoached(false);
      setBest(store<number>(bestKey(m)) ?? 0);
      newRound(ord, 0, m);
      say("idle", t.hop.start);
    },
    [toGuess, say, t, c, locale, dailyEnd, newRound],
  );
  const beginRef = useRef(begin);
  beginRef.current = begin;

  useEffect(() => {
    setProfile(loadProfile());
    const link = takeDailyLink();
    const done = !!store<DailySave>(dailyKey())?.done;
    setDailyDone(done);
    begin(link || !done ? "daily" : "easy");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // outlines load only when the Daily is open
  useEffect(() => {
    if (!daily || shapes) return;
    let live = true;
    import("./data/shapes.json").then((m) => live && setShapes(m.default as Record<string, string>));
    return () => {
      live = false;
    };
  }, [daily, shapes]);

  // ---- flag quiz ----
  const finishRun = (sc: number) => {
    const lv = mode as Level;
    const b = Math.max(best, sc);
    store(bestKey(lv), b);
    setBest(b);
    const p = profile ?? loadProfile();
    const won = sc >= 10;
    const r = recordGame(p, { won, score: sc * 10, difficulty: `flags-${lv}`, daily: null });
    setProfile({ ...p });
    if (won) {
      particles.current?.fireworks();
      sfx.win();
    } else sfx.boom();
    later(
      () =>
        setEnd({
          result: won ? "won" : "lost",
          title: t.endTitle(sc),
          body: t.endBody(b),
          stars: sc >= 25 ? 3 : sc >= 15 ? 2 : sc >= 10 ? 1 : undefined,
          cells: [
            { label: t.score, value: String(sc) },
            { label: t.best, value: String(b) },
            { label: c.streak, value: String(p.streak ?? 0) },
          ],
          xp: r.xpGained,
          hats: r.newHats,
          leveled: r.leveledUp,
          primary: { label: c.playAgain, onClick: () => beginRef.current(lv) },
        }),
      900,
    );
    void coached;
  };

  const answerQuiz = (g: Country) => {
    if (daily || picked || end || !answer) return;
    unlock();
    setPicked(g.c);
    const ok = g.c === answer.c;
    if (ok) {
      sfx.pop(3);
      haptic(8);
      const sc = score + 1;
      setScore(sc);
      say("happy", sc % 5 === 0 ? pick(t.hop.streak) : t.right(name(answer)));
      if (sc % 10 === 0) particles.current?.fireworks();
    } else {
      sfx.unflag();
      haptic([12, 40, 12]);
      setLives((x) => x - 1);
      say("think", `${t.wrong(name(answer))} ${pick(t.hop.miss)}`);
    }
    const left = ok ? lives : lives - 1;
    later(
      () => {
        if (left <= 0) return finishRun(score + (ok ? 1 : 0));
        let ord = order;
        let i = at + 1;
        if (i >= ord.length) {
          ord = deck(quizPool(ALL, level), (Math.random() * 2 ** 31) >>> 0);
          setOrder(ord);
          i = 0;
        }
        setAt(i);
        newRound(ord, i, level);
      },
      ok ? 800 : 1700,
    );
  };

  // ---- typing ----
  const skip = useMemo(() => new Set(guesses.map((g) => g.c)), [guesses]);
  const sugg = useMemo(() => (text.trim() ? suggest(ix, text, 4, daily ? skip : new Set()) : []), [ix, text, daily, skip]);
  // phones: keep the box (and its suggestions) above the on-screen keyboard
  useEffect(() => {
    if (!focus) return;
    const vv = typeof window !== "undefined" ? window.visualViewport : null;
    const fit = () => formRef.current?.scrollIntoView({ block: "end", behavior: "smooth" });
    const id = window.setTimeout(fit, 320);
    vv?.addEventListener("resize", fit);
    return () => {
      window.clearTimeout(id);
      vv?.removeEventListener("resize", fit);
    };
  }, [focus, sugg.length]);

  const submitTyped = (forced?: Country) => {
    const g = forced ?? sugg[sel] ?? lookup(ix, text);
    if (!daily && picked) return; // the answer is still showing; the box stays open so the keyboard does too
    if (!g) return flash(t.unknown);
    setText("");
    setSel(0);
    if (!daily) return answerQuiz(g);
    if (dStatus !== "playing" || end) return;
    if (skip.has(g.c)) return flash(t.already);
    unlock();
    const gs = [...guesses, ...toGuess([g.c])];
    setGuesses(gs);
    setLesson(null);
    const last = gs[gs.length - 1];
    const won = last.pct === 100;
    const over = won || gs.length >= MAX;
    store<DailySave>(dailyKey(), { guesses: gs.map((x) => x.c), hints });
    if (!over) {
      sfx.tap();
      say(last.pct >= 85 ? "happy" : "think", last.pct >= 85 ? t.hop.close : t.hop.far);
      return;
    }
    setDStatus(won ? "won" : "lost");
    const p = profile ?? loadProfile();
    const r = recordGame(p, { won, score: won ? (MAX + 1 - gs.length) * 100 - hints * 40 : 0, difficulty: "flags-medium", daily: todayKey() });
    setProfile({ ...p });
    store<DailySave>(dailyKey(), { guesses: gs.map((x) => x.c), hints, done: true, won, xp: r.xpGained });
    setDailyDone(true);
    if (won) {
      particles.current?.fireworks();
      sfx.win();
      say("win", t.dailyWon(gs.length));
    } else {
      sfx.boom();
      say("lost", t.dailyAnswer(name(answer!)));
    }
    later(() => setEnd(dailyEnd(gs, won, r.xpGained, r.newHats, r.leveledUp, p)), 1200);
  };

  // ---- Teach me ----
  const teach = () => {
    if (!answer || end) return;
    const cont = t.continents[answer.ct];
    if (daily) {
      if (dStatus !== "playing") return;
      const h = Math.min(3, hints + 1);
      setHints(h);
      store<DailySave>(dailyKey(), { guesses: guesses.map((x) => x.c), hints: h });
      const txt = h === 1 ? t.hintContinent(cont) : h === 2 ? t.hintLetter(name(answer).charAt(0).toLocaleUpperCase(locale)) : t.hintFlag;
      setLesson(txt);
      say("think", hints >= 3 ? t.hintsDone : txt);
      return;
    }
    if (picked) return;
    setCoached(true);
    if (level === "hard") {
      const txt = t.teachType(cont, name(answer).charAt(0).toLocaleUpperCase(locale));
      setLesson(txt);
      say("think", txt);
      return;
    }
    const wrong = opts.filter((o) => o.c !== answer.c);
    setGone(new Set(wrong.slice(0, 2).map((o) => o.c)));
    const txt = t.teachPick(cont);
    setLesson(txt);
    say("think", txt);
  };

  // ---- layout ----
  const W = Math.max(280, size.w);
  const phone = W < 560;
  const compact = phone && focus;
  const flagW = compact ? Math.min(W - 24, 200) : Math.min(W - 24, phone ? 340 : 420);
  const typing = daily || level === "hard";
  const playingNow = daily ? dStatus === "playing" && !end : !picked && !end;
  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "daily", label: c.daily, daily: true, done: dailyDone },
  ];
  const shape = daily && shapes && answer ? shapes[answer.c] : null;

  return (
    <GameShell
      locale={locale}
      scene="flags"
      modes={modes}
      mode={mode}
      onMode={(m) => begin(m as Mode)}
      stats={
        daily ? (
          <>
            <Stat label={t.tries}>
              <span aria-hidden="true">🌍</span>
              <b>
                {Math.min(guesses.length + (dStatus === "playing" ? 1 : 0), MAX)}/{MAX}
              </b>
            </Stat>
            <Stat label={c.streak} hot={(profile?.dailyStreak ?? 0) >= 3}>
              <span aria-hidden="true">🔥</span>
              <b>{profile?.dailyStreak ?? 0}</b>
            </Stat>
          </>
        ) : (
          <>
            <Stat label={t.score}>
              <span aria-hidden="true">🏁</span>
              <b>{score}</b>
            </Stat>
            <Stat label={t.lives}>
              <span aria-hidden="true">{"❤️".repeat(Math.max(0, lives))}{"🤍".repeat(Math.max(0, LIVES - lives))}</span>
            </Stat>
            <Stat label={t.best}>
              <span aria-hidden="true">⭐</span>
              <b>{best}</b>
            </Stat>
          </>
        )
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={end}
      help={daily ? t.helpDaily : t.help}
      lesson={lesson}
      teach={{ onClick: teach, disabled: !playingNow || (daily && hints >= 3) }}
    >
      <div ref={wrap} className={s.wrap}>
        {answer && (
          <div className={s.card} data-compact={compact || undefined} style={{ "--fw": `${flagW}px` } as CSSProperties}>
            {daily ? (
              <>
                <div className={s.shape} role="img" aria-label={t.shapeAlt}>
                  {shape ? (
                    <svg viewBox="0 0 100 100" aria-hidden="true">
                      <path d={shape} />
                    </svg>
                  ) : (
                    <span className={s.loading} />
                  )}
                  {hints >= 3 && <img className={s.miniFlag} src={`/flags/${answer.c}.svg`} alt={t.flagAlt} />}
                  {hints >= 1 && (
                    <span className={s.chips}>
                      <span>{t.continents[answer.ct]}</span>
                      {hints >= 2 && <span>{name(answer).charAt(0).toLocaleUpperCase(locale)}…</span>}
                    </span>
                  )}
                </div>
                <ol className={s.guesses} aria-live="polite">
                  {Array.from({ length: MAX }, (_, i) => {
                    const g = guesses[i];
                    const gc = g ? byCode.get(g.c)! : null;
                    return (
                      <li key={i} className={s.grow} data-empty={!g || undefined} data-hit={g?.pct === 100 || undefined}>
                        {g && gc ? (
                          <>
                            <span className={s.gname}>{name(gc)}</span>
                            <span className={s.gkm}>{t.km(g.km)}</span>
                            <span className={s.garrow} aria-hidden="true">
                              {g.pct === 100 ? "🎉" : arrowOf(g.deg)}
                            </span>
                            <span className={s.gpct} style={{ "--p": `${g.pct}%` } as CSSProperties}>
                              {g.pct}%
                            </span>
                          </>
                        ) : (
                          <span className={s.gname} />
                        )}
                      </li>
                    );
                  })}
                </ol>
              </>
            ) : (
              <>
                <p className={s.ask}>{level === "hard" ? t.askType : t.ask}</p>
                <div className={s.flagBox} data-res={picked ? (picked === answer.c ? "ok" : "no") : undefined}>
                  <img key={answer.c} className={s.flag} src={`/flags/${answer.c}.svg`} alt={t.flagAlt} draggable={false} />
                </div>
                {level !== "hard" && (
                  <div className={s.opts}>
                    {opts.map((o) => {
                      const st = picked ? (o.c === answer.c ? "ok" : o.c === picked ? "no" : undefined) : undefined;
                      return (
                        <button
                          key={o.c}
                          type="button"
                          className={s.opt}
                          data-st={st}
                          disabled={!!picked || gone.has(o.c)}
                          data-gone={gone.has(o.c) || undefined}
                          onClick={() => answerQuiz(o)}
                        >
                          {name(o)}
                        </button>
                      );
                    })}
                  </div>
                )}
                {level === "hard" && picked && (
                  <p className={s.reveal} data-st={picked === answer.c ? "ok" : "no"}>
                    {name(answer)}
                  </p>
                )}
              </>
            )}
            {typing && (daily ? playingNow : !end) && (
              <form
                ref={formRef}
                className={s.type}
                onSubmit={(e) => {
                  e.preventDefault();
                  submitTyped();
                }}
              >
                <div className={s.field}>
                  <input
                    value={text}
                    onChange={(e) => {
                      setText(e.target.value);
                      setSel(0);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowDown") {
                        e.preventDefault();
                        setSel((x) => Math.min(x + 1, Math.max(0, sugg.length - 1)));
                      } else if (e.key === "ArrowUp") {
                        e.preventDefault();
                        setSel((x) => Math.max(0, x - 1));
                      }
                    }}
                    placeholder={t.placeholder}
                    aria-label={t.placeholder}
                    autoComplete="off"
                    autoCorrect="off"
                    spellCheck={false}
                    enterKeyHint="go"
                    onFocus={() => setFocus(true)}
                    onBlur={() => setFocus(false)}
                  />
                  <button type="submit" className={s.go} disabled={!text.trim()}>
                    {t.guess}
                  </button>
                </div>
                {sugg.length > 0 && (
                  <ul className={s.sugg} role="listbox">
                    {sugg.map((x, i) => (
                      <li key={x.c} role="option" aria-selected={i === sel}>
                        <button
                          type="button"
                          onPointerDown={(e) => {
                            // answer on touch: the tap never reaches the text under it, and the keyboard stays open
                            e.preventDefault();
                            submitTyped(x);
                          }}
                          onClick={(e) => {
                            if (e.detail === 0) submitTyped(x); // keyboard (Enter / Space on the button)
                          }}
                        >
                          {name(x)}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </form>
            )}
          </div>
        )}
        {toast && (
          <div key={toast.n} className={s.toast} role="alert">
            {toast.text}
          </div>
        )}
      </div>
      <Particles ref={particles} />
    </GameShell>
  );
}
