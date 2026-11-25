"use client";

/**
 * Arrow Words / mots fléchés / Schwedenrätsel / çengel bulmaca ("Riviera Summer", approved mockup 25 Nov 2026):
 * the clues live inside the grid; each points with an arrow at the word
 * it defines. Easy / Medium / Hard grids of 9, 11 and 13 squares, a Daily grid (one try), and a Challenge: the same grid
 * for both players, the first to fill it correctly wins (race plugin tables/src/plugins/arrowwords.ts checks the letters).
 * Own frame (Cozy kit). Grids are built from a seed by engine.ts out of the language's word bank (pool.ts, loaded on demand).
 */

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import { dailyNumber, todayKey } from "../minesweeper/engine";
import { GameShell, type EndCard } from "../shared/GameShell";
import { awSfx } from "./audio";
import { CozyBar, CozyStart, CozyStat, cozyEnd, cz, COZY, Icon, ICONS, useBoxSize, useCozy, useMenuPeek, CozyPeek, type PeekProps } from "../shared/cozy/Cozy";
import { peekPlayLink } from "../shared/playLink";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, unlock } from "../shared/sfx";
import { addFontCss } from "../shared/fontLink";
import { takeDailyLink } from "../shared/dailies";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay, RaceCountdown, RaceStrip, useRaceClock, useOnlineClose } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { useLoadProgress } from "../shared/loadProgress";
import KanaPad, { type KanaMod } from "../shared/KanaPad";
import { romaji, toKatakana } from "../shared/kana";
import { fromJamo, keyEventJamo, toJamo } from "../shared/hangul";
import { DAILY_DIFF, RACE_DIFF, SIZES, build, hashSeed, starsFor, type Diff, type Dir, type Grid } from "./engine";
import { loadPool } from "./pool";
import { KEYS, awStrings, normalizeKey } from "./strings";
import s from "./arrowwords.module.css";

type Mode = Diff | "daily" | "race";
type RacePub = { seed: number };
type Save = { seed: number; in: string[]; secs: number; hints: number; rev: number[] };
const PICK = "gl-arrowwords-pick";
const FONTS = "/fonts/arrowwords.css";
const WORDS_ABOUT: Record<Diff, number> = { easy: 12, medium: 18, hard: 25 };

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
const dailyKey = () => `gl-arrowwords-daily-${todayKey()}`;
const saveKey = (m: Mode, l: Locale) => (m === "daily" ? `${dailyKey()}-${l}` : `gl-arrowwords-${m}-${l}`);
const bestKey = (m: Mode) => `gl-arrowwords-best-${m === "daily" ? `daily-${todayKey()}` : m}`;
const diffOf = (m: Mode): Diff => (m === "daily" ? DAILY_DIFF : m === "race" ? RACE_DIFF : m);
const clock = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;

export function ArrowWords({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const t = awStrings[locale];
  const o = onlineStrings[locale];
  const z = COZY[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<Mode>("medium");
  const race = mode === "race";
  const [grid, setGrid] = useState<Grid | null>(null);
  const [input, setInput] = useState<string[]>([]);
  const [cursor, setCursor] = useState(-1);
  const [dir, setDir] = useState<Dir>("a");
  const [wrong, setWrong] = useState<Set<number>>(new Set());
  const [rev, setRev] = useState<Set<number>>(new Set());
  const [hints, setHints] = useState(0);
  const [over, setOver] = useState(false);
  const [poolReady, setPoolReady] = useState(false);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.start);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [raceEnd, setRaceEnd] = useState<EndCard | null>(null);
  const [dailyDone, setDailyDone] = useState(false);
  const [phase, setPhase] = useState<"menu" | "play">("menu");
  const [pick, setPick] = useState<Diff>("medium");
  const [best, setBest] = useState(0);
  const [, setTick] = useState(0);
  const [touch, setTouch] = useState(true);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  // Test hook (only with __GL_TEST__): the grid's answers in cell order, "" for clue and dark squares.
  useEffect(() => {
    const w = window as unknown as { __GL_TEST__?: boolean; __aw?: () => string[] | null };
    if (w.__GL_TEST__) w.__aw = () => grid?.cells.map((c) => (c.k === "l" ? c.ch : "")) ?? null;
  }, [grid]);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const ctl = useCozy();
  const wrap = useRef<HTMLDivElement>(null);
  const size = useBoxSize(wrap, phase === "play" && !!grid);
  const stage = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const secs = useRef(0);
  const lastInput = useRef(0);
  const recorded = useRef(false);
  const taught = useRef(false);
  const raceRound = useRef(0);
  const roma = useRef("");
  const jamo = useRef<{ cell: number; j: string } | null>(null);
  const lastTyped = useRef<number | null>(null);
  const queued = useRef<Mode | null>(null);
  const sendTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const loading = useLoadProgress({ game: "arrowwords", on: !poolReady });

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  // word index per letter square, in each direction
  const maps = useMemo(() => {
    if (!grid) return { a: [] as number[], d: [] as number[] };
    const a = new Array(grid.cells.length).fill(-1);
    const d = new Array(grid.cells.length).fill(-1);
    grid.words.forEach((w, k) => w.cells.forEach((i) => ((w.dir === "a" ? a : d)[i] = k)));
    return { a, d };
  }, [grid]);
  const wordAt = (i: number, d: Dir) => (d === "a" ? maps.a[i] : maps.d[i]) ?? -1;
  const activeIdx = grid && cursor >= 0 ? (wordAt(cursor, dir) >= 0 ? wordAt(cursor, dir) : wordAt(cursor, dir === "a" ? "d" : "a")) : -1;
  const active = grid && activeIdx >= 0 ? grid.words[activeIdx] : null;

  /** Puts a fresh grid (or a saved one) on the board. */
  const setUp = useCallback(
    (g: Grid, sv: Save | null) => {
      setGrid(g);
      const inp = sv && sv.in.length === g.cells.length ? sv.in : new Array(g.cells.length).fill("");
      setInput(inp);
      setRev(new Set(sv?.rev ?? []));
      setHints(sv?.hints ?? 0);
      secs.current = sv?.secs ?? 0;
      setWrong(new Set());
      setOver(false);
      jamo.current = null;
      roma.current = "";
      const first = g.words.find((w) => w.cells.some((i) => !inp[i])) ?? g.words[0];
      setDir(first?.dir ?? "a");
      setCursor(first ? (first.cells.find((i) => !inp[i]) ?? first.cells[0]) : -1);
    },
    [],
  );

  const begin = useCallback(
    async (m: Mode, fresh = false) => {
      setMode(m);
      setEnd(null);
      setRaceEnd(null);
      taught.current = false;
      recorded.current = m === "race";
      setBest(store<number>(bestKey(m)) ?? 0);
      if (m === "race") {
        raceRound.current = 0;
        setGrid(null);
        say("idle", t.hop.race);
        return;
      }
      const pool = await loadPool(locale);
      setPoolReady(true);
      const key = saveKey(m, locale);
      const sv = fresh ? null : store<Save>(key);
      const seed = m === "daily" ? hashSeed(`arrowwords-${locale}-${todayKey()}`) : (sv?.seed ?? Math.floor(Math.random() * 2 ** 31));
      if (m === "daily") {
        // one try a day: starting it counts
        store(dailyKey(), 1);
        setDailyDone(true);
      }
      // let the frame show "setting the grid" before the build takes its ~100 ms
      await new Promise((r) => setTimeout(r, 16));
      const g = build(pool, diffOf(m), seed);
      if (sv && sv.rev) taught.current = sv.rev.length > 0;
      setUp(g, sv && sv.seed === seed ? sv : null);
      if (!sv || sv.seed !== seed) store<Save>(key, { seed, in: [], secs: 0, hints: 0, rev: [] });
      say("idle", m === "daily" ? t.hop.daily : t.hop.start);
    },
    [locale, setUp, say, t],
  );
  const beginRef = useRef(begin);
  beginRef.current = begin;

  const modeLabel = mode === "daily" ? c.dailyTitle(dailyNumber()) : race ? o.race : t.diff[["easy", "medium", "hard"].indexOf(mode)];
  const endSkin = useMemo(() => cozyEnd({ kicker: modeLabel }), [modeLabel]);

  const play = (m: Mode) => {
    unlock();
    setPhase("play");
    if (m === "daily" && store(dailyKey()) && !(mode === "daily" && grid && !over)) {
      // already played today: carry on with today's grid if it isn't finished, else an Easy one
      const sv = store<Save>(saveKey("daily", locale));
      const done = store(`${dailyKey()}-done`);
      if (sv && !done) void begin("daily");
      else {
        void begin(DAILY_DIFF);
        say("think", z.dailyDone);
      }
      return;
    }
    if (m !== mode || !grid || over || m === "race") void begin(m);
  };
  const toMenu = () => {
    if (race) table.leave();
    setPhase("menu");
  };
  useOnlineClose(toMenu);

  // ---- Challenge: the same grid for both; the table checks the letters ------------------------
  const table = useTable({
    game: "arrowwords",
    locale,
    onNoOpponent: () => {
      void beginRef.current(RACE_DIFF, true);
      setTimeout(() => say("happy", o.hopSits), 80);
    },
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (!mine) awSfx.nudge();
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
  });
  const round = useOnlineRound({
    table,
    locale,
    game: "arrowwords",
    active: race,
    profile,
    setProfile,
    setEnd: setRaceEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
  });
  const view = round.view;
  const raceClock = useRaceClock(table, race);
  const counting = raceClock.counting;
  const racePub = raceClock.race?.pub as RacePub | undefined;
  const raceLive = race && round.live && !counting && view?.status === "playing";
  useEffect(() => {
    if (!race || !racePub || !view || view.round === raceRound.current) return;
    raceRound.current = view.round;
    void loadPool(locale).then((pool) => {
      setPoolReady(true);
      const g = build(pool, RACE_DIFF, racePub.seed);
      const mine = (view.race?.mine as { f?: string[] } | undefined)?.f;
      setUp(g, mine ? { seed: racePub.seed, in: mine, secs: 0, hints: 0, rev: [] } : null);
      say("think", o.getReady);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, view?.round, racePub]);
  const raceSolved = race && raceLive && !!grid && input.length === grid.cells.length && grid.cells.every((cl, i) => cl.k !== "l" || input[i] === cl.ch);
  useEffect(() => {
    if (!raceSolved) return;
    const id = setInterval(() => tableRef.current.send({ t: "race", d: { f: input } }), 1000);
    return () => clearInterval(id);
  }, [raceSolved, input]);
  const wasCounting = useRef(false);
  useEffect(() => {
    if (wasCounting.current && !counting && race && view?.status === "playing") {
      say("happy", o.go);
      awSfx.bell();
    }
    wasCounting.current = counting;
  }, [counting, race, view?.status, say, o.go]);

  useEffect(() => {
    addFontCss(FONTS);
    setProfile(loadProfile());
    setDailyDone(!!store(dailyKey()));
    setTouch(window.matchMedia("(pointer: coarse)").matches);
    const saved = store<Diff>(PICK);
    if (saved === "easy" || saved === "medium" || saved === "hard") setPick(saved);
    // start fetching the words while the start card is up
    void loadPool(locale).then(() => {
      setPoolReady(true);
      const q = queued.current;
      queued.current = null;
      if (q) play(q);
    });
    const deep = takeDailyLink();
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setPhase("play");
      void begin("race");
      void table.join(code.toUpperCase());
    } else if (deep) {
      setPhase("play");
      void begin(store(dailyKey()) ? DAILY_DIFF : "daily");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // the clock runs only while someone is playing (input in the last 30 s) and the tab is visible
  useEffect(() => {
    if (phase !== "play" || !grid || over || race) return;
    let prev = Date.now();
    const id = setInterval(() => {
      const now = Date.now();
      if (!document.hidden && now - lastInput.current < 30000) secs.current += (now - prev) / 1000;
      prev = now;
      setTick((x) => x + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [phase, grid, over, race]);

  const save = (inp: string[], r = rev, h = hints) => {
    if (!grid || race) return;
    store<Save>(saveKey(mode, locale), { seed: grid.seed, in: inp, secs: Math.round(secs.current), hints: h, rev: Array.from(r) });
  };

  /** Solo end: record once and show the card. */
  const finish = useCallback(
    (h: number) => {
      if (!grid || recorded.current) return;
      recorded.current = true;
      setOver(true);
      const daily = mode === "daily";
      if (daily) store(`${dailyKey()}-done`, 1);
      store(saveKey(mode, locale), null);
      const sec = Math.max(1, Math.round(secs.current));
      const p = profile ?? loadProfile();
      const res = recordGame(p, {
        won: true,
        score: grid.words.length,
        difficulty: `arrowwords-${daily ? "daily" : mode}`,
        daily: daily ? todayKey() : null,
        ...(taught.current ? { practice: true } : { board: sec }),
      });
      setProfile({ ...p });
      const prevBest = best;
      const newBest = !taught.current && (prevBest === 0 || sec < prevBest);
      if (newBest) {
        setBest(sec);
        store(bestKey(mode), sec);
      }
      const stars = starsFor(h);
      if (stars >= 2) particles.current?.fireworks();
      awSfx.solved();
      say("win", t.endTitle);
      setTimeout(
        () =>
          setEnd({
            result: "won",
            title: t.endTitle,
            body: t.endBody(grid.words.length),
            stars,
            cells: [
              { label: t.time, value: clock(sec) },
              { label: t.words, value: `${grid.words.length}/${grid.words.length}` },
              { label: t.hints, value: String(h) },
            ],
            xp: res?.xpGained ?? 0,
            hats: res?.newHats ?? [],
            leveled: res?.leveledUp ?? false,
            newBest: newBest && prevBest > 0,
            primary: { label: t.newGrid, onClick: () => void begin(daily ? DAILY_DIFF : mode, true) },
            secondary: { label: z.menu, onClick: () => setPhase("menu") },
          }),
        900,
      );
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [grid, mode, profile, best, locale, t, say, begin],
  );

  // ---- typing ---------------------------------------------------------------------------------
  const canPlay = phase === "play" && !!grid && !over && !end && (!race || raceLive);
  const solved = (inp: string[]) => !!grid && grid.cells.every((cl, i) => cl.k !== "l" || inp[i] === cl.ch);
  /**
   * Letters go to the table at most every 350 ms (a throttle, not a debounce: fast typing still shows the other player
   * your progress), a solved grid at once. The table refuses a finish quicker than its floor, so a solved grid is sent
   * again every second until the round is over (raceAgain below).
   */
  const lastSent = useRef(0);
  const pendingRace = useRef<string[] | null>(null);
  const tableRef = useRef(table);
  tableRef.current = table;
  const sendRace = (inp: string[]) => {
    pendingRace.current = inp;
    const flush = () => {
      sendTimer.current = null;
      const f = pendingRace.current;
      if (!f) return;
      pendingRace.current = null;
      lastSent.current = Date.now();
      tableRef.current.send({ t: "race", d: { f } });
    };
    if (solved(inp)) {
      if (sendTimer.current) clearTimeout(sendTimer.current);
      flush();
      return;
    }
    if (sendTimer.current) return;
    sendTimer.current = setTimeout(flush, Math.max(0, 350 - (Date.now() - lastSent.current)));
  };
  /** After a change: a full grid is checked; a solved one ends the game. */
  const after = (inp: string[], h = hints) => {
    lastInput.current = Date.now();
    if (race) {
      sendRace(inp);
      if (solved(inp)) say("win", t.endTitle);
      return;
    }
    save(inp, rev, h);
    if (!grid) return;
    const letters = grid.cells.map((cl, i) => (cl.k === "l" ? i : -1)).filter((i) => i >= 0);
    if (letters.every((i) => inp[i])) {
      const bad = letters.filter((i) => inp[i] !== (grid.cells[i] as { ch: string }).ch);
      if (!bad.length) finish(h);
      else {
        setWrong(new Set(bad));
        say("nervous", t.wrong(bad.length));
        awSfx.wrong();
      }
    } else if (active && active.cells.every((i) => inp[i])) {
      if (active.cells.every((i) => inp[i] === (grid.cells[i] as { ch: string }).ch)) say("happy", t.hop.ok);
    }
  };
  /** Moves on to the next word that still has an empty square (reading order, then wrap). */
  const nextWord = (step: 1 | -1, inp = input) => {
    if (!grid) return;
    const n = grid.words.length;
    for (let k = 1; k <= n; k++) {
      const w = grid.words[(activeIdx + step * k + n * 2) % n];
      const empty = w.cells.find((i) => !inp[i]);
      if (empty !== undefined || k === n) {
        setDir(w.dir);
        setCursor(empty ?? w.cells[0]);
        return;
      }
    }
  };
  const put = (ch: string) => {
    if (!canPlay || !active || cursor < 0 || rev.has(cursor)) return;
    unlock();
    const nx = input.slice();
    nx[cursor] = ch;
    lastTyped.current = cursor;
    if (wrong.size) {
      const w = new Set(wrong);
      w.delete(cursor);
      setWrong(w);
    }
    setInput(nx);
    awSfx.letter();
    haptic(4);
    const k = active.cells.indexOf(cursor);
    if (k < active.cells.length - 1) setCursor(active.cells[k + 1]);
    else nextWord(1, nx);
    after(nx);
  };
  const typeJamo = (key: string) => {
    if (!canPlay || !active || cursor < 0 || rev.has(cursor)) return;
    const b = jamo.current && jamo.current.cell === cursor && input[cursor] ? jamo.current.j : "";
    const joined = Array.from(fromJamo(b + toJamo(key)));
    const nx = input.slice();
    const k = active.cells.indexOf(cursor);
    if (joined.length > 1 && k < active.cells.length - 1 && !rev.has(active.cells[k + 1])) {
      nx[cursor] = joined[0];
      const at = active.cells[k + 1];
      const rest = joined.slice(1).join("");
      nx[at] = fromJamo(toJamo(rest));
      jamo.current = { cell: at, j: toJamo(rest) };
      setCursor(at);
    } else {
      nx[cursor] = joined[0] ?? "";
      jamo.current = { cell: cursor, j: toJamo(nx[cursor]) };
    }
    setInput(nx);
    awSfx.letter();
    after(nx);
  };
  const mod = (fn: KanaMod) => {
    const i = lastTyped.current !== null && input[lastTyped.current] ? lastTyped.current : cursor;
    if (!canPlay || i < 0 || !input[i] || rev.has(i)) return;
    const v = fn(input[i]);
    if (v === input[i]) return;
    const nx = input.slice();
    nx[i] = v;
    setInput(nx);
    awSfx.letter();
    after(nx);
  };
  const back = () => {
    if (!canPlay || !active || cursor < 0) return;
    const jb = jamo.current;
    if (locale === "ko" && jb && jb.cell === cursor && jb.j.length > 1 && input[cursor] && !rev.has(cursor)) {
      const j = Array.from(jb.j).slice(0, -1).join("");
      jamo.current = { cell: cursor, j };
      const nx = input.slice();
      nx[cursor] = fromJamo(j);
      setInput(nx);
      return;
    }
    jamo.current = null;
    const nx = input.slice();
    let at = cursor;
    if (!nx[at] || rev.has(at)) {
      const k = active.cells.indexOf(at);
      if (k > 0) at = active.cells[k - 1];
    }
    if (!rev.has(at)) nx[at] = "";
    setCursor(at);
    setInput(nx);
    awSfx.erase();
    after(nx);
  };
  const flip = () => {
    if (cursor < 0) return;
    const other: Dir = dir === "a" ? "d" : "a";
    if (wordAt(cursor, other) >= 0) setDir(other);
  };

  const tapCell = (i: number) => {
    if (!grid || !canPlay) return;
    unlock();
    const cl = grid.cells[i];
    jamo.current = null;
    if (cl.k === "l") {
      if (i === cursor) flip();
      else {
        setCursor(i);
        if (wordAt(i, dir) < 0) setDir(dir === "a" ? "d" : "a");
      }
      awSfx.pick();
      return;
    }
    if (cl.k === "c" && cl.clues.length) {
      // a clue square picks its word; a second tap on a square with two clues picks the other one
      const pickIdx = cl.clues.length > 1 && cl.clues[0].word === activeIdx ? 1 : 0;
      const w = grid.words[cl.clues[pickIdx].word];
      setDir(w.dir);
      setCursor(w.cells.find((x) => !input[x]) ?? w.cells[0]);
      awSfx.pick();
    }
  };

  /** Check: rings the wrong letters among those filled in. */
  const check = () => {
    if (!grid || !canPlay) return;
    const bad = grid.cells.map((cl, i) => (cl.k === "l" && input[i] && input[i] !== cl.ch ? i : -1)).filter((i) => i >= 0);
    setWrong(new Set(bad));
    if (bad.length) {
      say("nervous", t.wrong(bad.length));
      awSfx.wrong();
    } else {
      say("happy", t.hop.good);
      awSfx.bell();
    }
  };
  /** Teach me: Hops writes one right letter (the run becomes practice). */
  const teach = () => {
    if (!grid || !canPlay || race) return;
    unlock();
    const pickCell = (cells: number[]) => cells.find((i) => grid.cells[i].k === "l" && input[i] !== (grid.cells[i] as { ch: string }).ch);
    const i = (cursor >= 0 && grid.cells[cursor].k === "l" && input[cursor] !== (grid.cells[cursor] as { ch: string }).ch ? cursor : undefined) ?? pickCell(active?.cells ?? []) ?? pickCell(grid.cells.map((_, k) => k));
    if (i === undefined) return;
    taught.current = true;
    const nx = input.slice();
    nx[i] = (grid.cells[i] as { ch: string }).ch;
    const r = new Set(rev);
    r.add(i);
    const h = hints + 1;
    setRev(r);
    setHints(h);
    setInput(nx);
    if (wrong.has(i)) {
      const w = new Set(wrong);
      w.delete(i);
      setWrong(w);
    }
    say("think", t.hop.teach);
    awSfx.bell();
    save(nx, r, h);
    after(nx, h);
  };

  // physical keys
  useEffect(() => {
    if (phase !== "play") return;
    const onKey = (e: KeyboardEvent) => {
      if (!canPlay || e.ctrlKey || e.metaKey || e.altKey) return;
      const tg = e.target as HTMLElement | null;
      if (tg && (tg.tagName === "INPUT" || tg.tagName === "TEXTAREA" || tg.isContentEditable)) return;
      if (e.key === "Backspace") {
        back();
        e.preventDefault();
      } else if (e.key === "Tab" || e.key === "Enter") {
        nextWord(e.shiftKey ? -1 : 1);
        e.preventDefault();
      } else if (e.key === " ") {
        flip();
        e.preventDefault();
      } else if (e.key.startsWith("Arrow") && active) {
        const k = active.cells.indexOf(cursor);
        const fwd = e.key === "ArrowRight" || e.key === "ArrowDown";
        const want: Dir = e.key === "ArrowRight" || e.key === "ArrowLeft" ? "a" : "d";
        if (want !== active.dir && wordAt(cursor, want) >= 0) setDir(want);
        else if (fwd && k < active.cells.length - 1) setCursor(active.cells[k + 1]);
        else if (!fwd && k > 0) setCursor(active.cells[k - 1]);
        e.preventDefault();
      } else if (locale === "ko" && keyEventJamo(e)) {
        typeJamo(keyEventJamo(e));
        e.preventDefault();
      } else if (locale === "ja" && /^[a-zA-Z-]$/.test(e.key)) {
        if (e.key === "-") put("ー");
        else {
          const r = romaji(roma.current, e.key);
          roma.current = r.buf;
          r.out.forEach((k) => put(toKatakana(k)));
        }
        e.preventDefault();
      } else if (e.key.length === 1) {
        const ch = normalizeKey(e.key, locale);
        if (ch) {
          put(ch);
          e.preventDefault();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  useEffect(() => {
    if (phase !== "menu" || !table.available || embedded) return;
    if (peekPlayLink()) play("race");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table.available]);

  const peek = useMenuPeek(phase === "play", toMenu);
  const raceOk = onlineMode(table, embedded, "race", o.race).length > 0;
  const chooseDiff = (d: Diff) => {
    setPick(d);
    store(PICK, d);
    awSfx.pick();
  };
  const press = (m: Mode) => {
    if (!poolReady && m !== "race") {
      queued.current = m;
      return;
    }
    play(m);
  };

  const startCard = (pk: PeekProps = {}) => (
    <CozyStart
      {...pk}
      locale={locale}
      kicker={best ? `${t.best} ${clock(best)}` : t.diff[["easy", "medium", "hard"].indexOf(pick)]}
      title={t.title}
      blurb={t.help}
      loading={poolReady ? null : (loading ?? 0.06)}
      hero={
        <div className={s.hero} aria-hidden="true">
          <span className={s.hClue}>→</span>
          <span className={s.hOn}>S</span>
          <span className={s.hOn}>E</span>
          <span className={s.hClue}>↓</span>
          <span className={s.hL}>U</span>
          <span className={s.hL} />
          <span className={s.hBlank} />
          <span className={s.hL}>N</span>
          <span className={s.hCoral} />
        </div>
      }
      diffs={(["easy", "medium", "hard"] as Diff[]).map((d, k) => ({ id: d, label: t.diff[k], sub: t.size(SIZES[d], WORDS_ABOUT[d]) }))}
      diff={pick}
      onDiff={(id) => chooseDiff(id as Diff)}
      cards={[
        { id: "daily", icon: <Icon d={ICONS.cal} />, title: z.daily, sub: t.dailySub, badge: dailyDone ? z.dailyDone : `#${dailyNumber()}`, onClick: () => press("daily") },
        ...(raceOk ? [{ id: "race", icon: <Icon d={ICONS.users} />, title: z.challenge, sub: t.raceSub, badge: z.online, onClick: () => press("race") }] : []),
      ]}
      onPlay={() => press(pick)}
    />
  );

  // ---- layout ---------------------------------------------------------------------------------
  const R = grid?.R ?? 9;
  const C = grid?.C ?? 9;
  const narrow = size.w < 760 || size.h > size.w * 1.05;
  const kbH = narrow || touch ? (locale === "ja" ? 230 : 4 * 52 + 16) : 0;
  const barH = narrow ? 70 : 0;
  // A race on a narrow screen also has the seats under the keyboard: the grid is sized from the width there and the frame
  // scrolls, instead of squeezing everything into the height (data-flow on the root).
  const flow = race && size.w > 0 && size.w < 760;
  const cell = Math.max(
    22,
    Math.floor(
      flow
        ? Math.min((size.w - 8) / C, 30)
        : narrow
        ? Math.min((size.w - 8) / C, (size.h - kbH - barH - 48) / R)
        : Math.min(Math.min(size.w * 0.58, 760) / C, (size.h - 16 - (touch ? kbH : 0)) / R, 92),
    ),
  );
  const gridPx = cell * C;
  const showText = cell >= 46;
  const clueFont = Math.max(7, Math.min(13, Math.round(cell * 0.142)));
  const letterFont = Math.round(cell * 0.56);

  const raceLine = useMemo(() => {
    if (!race || !view) return "";
    const me = view.you;
    const other = view.seats.findIndex((_, i) => i !== me);
    const st = other >= 0 ? view.seats[other] : null;
    const name = st?.bot ? o.hop : (st?.name ?? "…");
    const pct = other >= 0 ? Math.round(view.race?.progress?.[other] ?? 0) : 0;
    return `${name} ${pct}%`;
  }, [race, view, o.hop]);

  const filledWords = grid ? grid.words.filter((w) => w.cells.every((i) => input[i])).length : 0;
  const doneWord = (k: number) => !!grid && grid.words[k].cells.every((i) => input[i] && input[i] === (grid.cells[i] as { ch: string }).ch);

  const gridEl = grid && (
    <div className={s.grid} role="grid" aria-label={t.title} style={{ width: gridPx, gridTemplateColumns: `repeat(${C}, ${cell}px)`, "--cell": `${cell}px`, "--clue": `${clueFont}px`, "--lt": `${letterFont}px` } as CSSProperties}>
      {grid.cells.map((cl, i) => {
        if (cl.k === "b") return <span key={i} className={s.blank} />;
        if (cl.k === "c") {
          const on = active && cl.clues.some((q) => q.word === activeIdx);
          return (
            <button key={i} type="button" className={s.clue} data-on={on || undefined} onClick={() => tapCell(i)} aria-label={cl.clues.map((q) => `${q.dir === "a" ? t.across : t.down}: ${q.text}`).join(". ")}>
              {cl.clues.map((q, k) => (
                <span key={k} className={s.q} data-two={cl.clues.length > 1 || undefined}>
                  {showText && <span className={s.qt}>{q.text}</span>}
                  <span className={s.arrow}>{q.dir === "a" ? "→" : "↓"}</span>
                </span>
              ))}
            </button>
          );
        }
        const inWord = active?.cells.includes(i);
        return (
          <button
            key={i}
            type="button"
            className={s.letter}
            data-word={inWord || undefined}
            data-cur={i === cursor || undefined}
            data-bad={wrong.has(i) || undefined}
            data-rev={rev.has(i) || undefined}
            onClick={() => tapCell(i)}
            aria-label={input[i] || "·"}
          >
            {input[i]}
          </button>
        );
      })}
    </div>
  );

  const clueBar = active && (
    <div className={s.clueBar}>
      <button type="button" className={s.nav} aria-label={t.prev} onClick={() => nextWord(-1)}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
          <path d="M15 6l-6 6 6 6" />
        </svg>
      </button>
      <div className={s.cbText}>
        <span className={s.cbHead}>{`${active.dir === "a" ? "→" : "↓"} ${active.dir === "a" ? t.across : t.down} · ${t.letters(active.cells.length).toLocaleUpperCase(locale)}`}</span>
        <span className={s.cbClue}>{active.clue}</span>
      </div>
      <button type="button" className={s.nav} aria-label={t.next} onClick={() => nextWord(1)}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
          <path d="M9 6l6 6-6 6" />
        </svg>
      </button>
    </div>
  );

  const stopKey = (e: { preventDefault: () => void }) => e.preventDefault();
  const keyboard =
    locale === "ja" ? (
      <KanaPad keyClass={s.key} wideClass={s.keyWide} katakana extra={["ー"]} onKey={(ch) => put(ch)} onMod={mod} onDel={back} delLabel={t.del} />
    ) : (
      <div className={s.kb}>
        {KEYS[locale].map((row, r) => (
          <div key={r} className={s.kbRow}>
            {r === KEYS[locale].length - 1 && (
              <button type="button" className={`${s.key} ${s.keyFlip}`} aria-label={t.flip} onPointerDown={stopKey} onClick={flip}>
                ⇅
              </button>
            )}
            {Array.from(row).map((ch) => (
              <button key={ch} type="button" className={s.key} onPointerDown={stopKey} onClick={() => (locale === "ko" ? typeJamo(ch) : put(ch))}>
                {ch}
              </button>
            ))}
            {r === KEYS[locale].length - 1 && (
              <button type="button" className={`${s.key} ${s.keyWide}`} aria-label={t.del} onPointerDown={stopKey} onClick={back}>
                ⌫
              </button>
            )}
          </div>
        ))}
      </div>
    );

  const list = (d: Dir) =>
    grid!.words
      .map((w, k) => ({ w, k }))
      .filter((x) => x.w.dir === d)
      .map(({ w, k }) => (
        <li key={k}>
          <button type="button" className={s.item} data-on={k === activeIdx || undefined} data-done={doneWord(k) || undefined} onClick={() => {
            setDir(w.dir);
            setCursor(w.cells.find((i) => !input[i]) ?? w.cells[0]);
          }}>
            {w.clue}
          </button>
        </li>
      ));

  const sec = Math.round(secs.current);
  const hideGrid = race && (counting || table.phase !== "live");

  return (
    <GameShell
      locale={locale}
      scene="arrowwords"
      noMusic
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
            <OnlineOverlay table={table} locale={locale} game="arrowwords" look={cz.online} />
          ) : (
            <RaceCountdown table={table} locale={locale} game="arrowwords" />
          )
        ) : undefined
      }
      lesson={race ? null : rev.size ? quip : null}
      teach={!race && phase === "play" && grid ? { onClick: teach, disabled: over || !!end } : null}
    >
      <div {...ctl.rootProps} className={`${cz.root} ${s.page}`} data-flow={flow || undefined}>
        <CozyBar
          locale={locale}
          noMusic
          title={t.title}
          mode={phase === "play" ? (race ? `${o.race} · ${raceLine}` : `${modeLabel} · ${grid ? `${grid.R} × ${grid.C}` : ""}`) : undefined}
          onMenu={phase === "play" ? peek.open : undefined}
          ctl={ctl}
          stats={
            phase === "play" && grid && !race ? (
              <>
                <CozyStat label={t.time} value={clock(sec)} />
                <CozyStat label={t.words} value={`${filledWords}/${grid.words.length}`} />
                {!narrow && <CozyStat label={t.hints} value={String(hints)} />}
              </>
            ) : undefined
          }
        />
        {peek.on && <CozyPeek>{startCard(peek.props)}</CozyPeek>}
        {phase === "menu" ? (
          <div className={cz.body}>{startCard()}</div>
        ) : (
          <>
            <div ref={wrap} className={`${cz.body} ${s.body}`} style={hideGrid ? { filter: "blur(8px)" } : undefined} aria-hidden={hideGrid || undefined}>
              {!grid ? (
                <div className={s.setting}>
                  <div className={`${s.ghost} gl-shimmer`} />
                </div>
              ) : size.w > 0 && narrow ? (
                <div className={s.col}>
                  {/* the grid sits in the middle of the room above; the clue bar rests on the keyboard, in thumb reach */}
                  <div className={s.grow} />
                  {gridEl}
                  <div className={s.grow} />
                  <div className={s.cbWrap}>{clueBar}</div>
                  {keyboard}
                </div>
              ) : size.w > 0 ? (
                <div className={s.wide}>
                  {gridEl}
                  <div className={s.side}>
                    {active && (
                      <div className={s.now}>
                        <span className={s.nowHead}>{`${active.dir === "a" ? t.across : t.down} · ${t.letters(active.cells.length).toLocaleUpperCase(locale)}`}</span>
                        <span className={s.nowClue}>{active.clue}</span>
                        {!touch && <span className={s.nowTip}>{t.keysTip}</span>}
                      </div>
                    )}
                    <div className={s.lists}>
                      <div>
                        <span className={s.listHead}>{`→ ${t.acrossList.toLocaleUpperCase(locale)}`}</span>
                        <ul>{list("a")}</ul>
                      </div>
                      <div>
                        <span className={s.listHead}>{`↓ ${t.downList.toLocaleUpperCase(locale)}`}</span>
                        <ul>{list("d")}</ul>
                      </div>
                    </div>
                    <div className={s.btns}>
                      {!race && (
                        <button type="button" className={s.go} onClick={check}>
                          {t.check}
                        </button>
                      )}
                      {!race && (
                        <button type="button" className={s.ghostBtn} onClick={teach}>
                          {t.reveal}
                        </button>
                      )}
                    </div>
                    {touch && keyboard}
                  </div>
                </div>
              ) : null}
            </div>
            {race && (
              <div className={cz.dock}>
                <div className={s.raceBox}>
                  {narrow && <RaceStrip table={table} locale={locale} />}
                  <OnlineBar table={table} locale={locale} showTurn={false} />
                </div>
              </div>
            )}
          </>
        )}
      </div>
      {race && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}
