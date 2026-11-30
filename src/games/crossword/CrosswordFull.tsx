"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { gameName } from "@/lib/gameNames";
import { a11yStrings } from "../shared/a11yStrings";
import { ROOM_STRINGS } from "../shared/cardroom/strings";
import { GameShell, type EndCard, type EndParts } from "../shared/GameShell";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { HopFace } from "../shared/HopFace";
import { AudioMenu } from "../shared/AudioMenu";
import { MenuClose, useEscapeClose } from "../shared/MenuClose";
import { cz, useCozy } from "../shared/cozy/Cozy";
import { useBoxVars, useSideways } from "../shared/edgeFrame";
import { loadProfile, noteTeach, recordGame, type Profile } from "../shared/profile";
import { haptic, unlock } from "../shared/sfx";
import { isDailyDone, takeDailyLink } from "../shared/dailies";
import { addFontCss } from "../shared/fontLink";
import KanaPad, { type KanaMod } from "../shared/KanaPad";
import { fromJamo, keyEventJamo, toJamo } from "../shared/hangul";
import { romaji, toKatakana } from "../shared/kana";
import { useTable } from "../shared/useTable";
import { onlineStrings } from "../shared/onlineStrings";
import { cwSfx } from "./audio";
import { keyboards, normalizeKey } from "./clues";
import { teach, todayKey, type Difficulty, type Dir, type Entry, type Lesson, type Puzzle } from "./engine";
import { crosswordTeach } from "./strings";
import { fullStrings } from "./fullStrings";
import { gridId, loadLibrary, nextIndex, puzzleOf, todayIndex, type Library } from "./grid";
import f from "./full.module.css";
import { takePlayLink } from "../shared/playLink";
import { useLoadProgress } from "../shared/loadProgress";

/*
 * Crossword, "Highlighter" look (Shoaib approved the canvas on
 * 29 Nov 2026 and asked for it to be built exactly as shown): start screen, Play a friend card, the game, the Paused menu
 * and the end card, on wide screens and phones. Always a full 9 × 9 grid (see grid.ts): the difficulty picks the words.
 */

const DIFFS: Difficulty[] = ["easy", "medium", "hard"];
const MULT: Record<Difficulty, number> = { easy: 1, medium: 2, hard: 4 };
const PAR: Record<Difficulty, number> = { easy: 300, medium: 480, hard: 720 };
const PICK = "gl-cw9-pick";
const SETTINGS = "gl-cw9-set";
const SAVE = (l: Locale) => `gl-cw9-save-${l}`;
const SOLVED = (l: Locale, d: Difficulty) => `gl-cw9-solved-${l}-${d}`;
const DONE_TODAY = (l: Locale, d: Difficulty, day: string) => `gl-cw9-day-${l}-${d}-${day}`;
/** Grids whose progress is kept (the newest first). */
const KEEP = 12;

type Settings = { skip: boolean; jump: boolean; mistakes: boolean; timer: boolean };
const DEFAULT_SET: Settings = { skip: true, jump: true, mistakes: false, timer: true };
/** One grid's progress: letters, pencil marks, revealed squares, checks, seconds. */
type Progress = { id: string; in: string[]; pe: number[]; rv: number[]; ch: number; t: number; tl?: number };
type Mode = "solo" | "challenge" | "together";
/** The table's view of an online crossword (tables/src/plugins/crossword.ts). */
type NetView = {
  mode: "challenge" | "together";
  d: Difficulty;
  idx: number;
  phase: "ready" | "play" | "done";
  ready: boolean[];
  /** Squares each seat has right (Challenge). */
  prog: number[];
  /** Seconds each seat took, once done (Challenge). */
  secs: (number | null)[];
  /** Together: the shared letters ("." = empty). */
  letters?: string;
  startAt: number;
  gen: number;
};

function read<T>(k: string): T | null {
  try {
    const raw = localStorage.getItem(k);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}
function write(k: string, v: unknown) {
  try {
    if (v === null) localStorage.removeItem(k);
    else localStorage.setItem(k, JSON.stringify(v));
  } catch {
    /* storage unavailable */
  }
}
const mmss = (sec: number) => `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
const hms = (sec: number) => `${String(Math.floor(sec / 3600)).padStart(2, "0")}:${String(Math.floor((sec % 3600) / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
const SMALL: Record<string, string> = { ァ: "ア", ィ: "イ", ゥ: "ウ", ェ: "エ", ォ: "オ", ッ: "ツ", ャ: "ヤ", ュ: "ユ", ョ: "ヨ", ヮ: "ワ", ヵ: "カ", ヶ: "ケ" };

const FULL: Record<Locale, [string, string]> = {
  en: ["Full screen", "Exit full screen"],
  es: ["Pantalla completa", "Salir de pantalla completa"],
  pt: ["Tela cheia", "Sair da tela cheia"],
  tr: ["Tam ekran", "Tam ekrandan çık"],
  fr: ["Plein écran", "Quitter le plein écran"],
  de: ["Vollbild", "Vollbild beenden"],
  it: ["Schermo intero", "Esci da schermo intero"],
  pl: ["Pełny ekran", "Zamknij pełny ekran"],
  nl: ["Volledig scherm", "Volledig scherm sluiten"],
  sv: ["Helskärm", "Avsluta helskärm"],
  ja: ["全画面", "全画面を終了"],
  ko: ["전체 화면", "전체 화면 끝내기"],
};

/* ---------- icons ---------- */
const svg = (d: ReactNode, size = 20) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
);
const I = {
  full: svg(<><path d="M4 9V4h5" /><path d="M20 9V4h-5" /><path d="M4 15v5h5" /><path d="M20 15v5h-5" /></>),
  exit: svg(<><path d="M9 4v5H4" /><path d="M15 4v5h5" /><path d="M9 20v-5H4" /><path d="M15 20v-5h5" /></>),
  pen: svg(<><path d="M4 20l4-1 11-11-3-3L5 16l-1 4z" /><path d="M14 7l3 3" /></>, 18),
  chk: svg(<path d="M4 12.5l5 5L20 6.5" />, 18),
  eye: svg(<><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>, 18),
  l: svg(<path d="M15 5l-7 7 7 7" />),
  r: svg(<path d="M9 5l7 7-7 7" />),
  bk: svg(<><path d="M9 5h11v14H9l-6-7 6-7z" /><path d="M12.5 9.5l5 5M17.5 9.5l-5 5" /></>, 22),
  nw: svg(<><path d="M20 12a8 8 0 1 1-2.3-5.6" /><path d="M20 4v5h-5" /></>),
  nw18: svg(<><path d="M20 12a8 8 0 1 1-2.3-5.6" /><path d="M20 4v5h-5" /></>, 18),
  pause: (size: number) => svg(<><rect x="6.5" y="5" width="3.5" height="14" rx="1" /><rect x="14" y="5" width="3.5" height="14" rx="1" /></>, size),
  ppl: svg(<><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.5-4 3-6 6.5-6s6 2 6.5 6" /><circle cx="17" cy="9" r="2.8" /><path d="M16 14.2c3 .2 5 2 5.5 5.3" /></>),
  copy: svg(<><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" /></>, 18),
  x: svg(<path d="M6 6l12 12M18 6L6 18" />),
};

function Switch({ on, label, onClick }: { on: boolean; label: string; onClick: () => void }) {
  return (
    <button type="button" role="switch" aria-checked={on} className={f.switchRow} onClick={onClick}>
      <span className={f.track} aria-hidden="true">
        <span className={f.knob} />
      </span>
      <span>{label}</span>
    </button>
  );
}

/** The 9 × 9 grid, drawn the same for play and for the start screen's picture. */
function Grid({
  puzzle,
  letters,
  size,
  phone,
  cursor,
  word,
  mate,
  pencil,
  wrong,
  revealed,
  onTap,
  label,
  square,
  black,
  hidden,
  mini,
}: {
  puzzle: Puzzle;
  letters: string[];
  size: number;
  phone?: boolean;
  cursor?: number;
  word?: Set<number>;
  mate?: number | null;
  pencil?: Set<number>;
  wrong?: Set<number>;
  revealed?: Set<number>;
  onTap?: (i: number) => void;
  label: string;
  square: (r: number, c: number, l: string) => string;
  black: string;
  hidden?: boolean;
  mini?: boolean;
}) {
  return (
    <div
      className={`${f.frame} ${phone ? f.framePh : ""} ${mini ? f.mini : ""} ${hidden ? f.hidden : ""}`}
      style={{ "--g": `${Math.max(120, Math.floor(size))}px` } as CSSProperties}
      aria-hidden={mini || undefined}
    >
      <div className={f.cells} role={mini ? undefined : "grid"} aria-label={mini ? undefined : label}>
        {puzzle.solution.map((sol, i) => {
          const r = Math.floor(i / 9);
          const c = i % 9;
          if (sol === null)
            return <div key={i} className={f.cell} data-k="b" role={mini ? undefined : "gridcell"} aria-label={mini ? undefined : black} />;
          const k = i === cursor ? "c" : word?.has(i) ? "w" : "o";
          const ch = hidden ? "" : (letters[i] ?? "");
          const n = puzzle.numbers[i];
          if (mini)
            return (
              <div key={i} className={f.cell} data-k={k}>
                {ch && <span className={f.ltr}>{ch}</span>}
              </div>
            );
          return (
            <button
              key={i}
              type="button"
              tabIndex={-1}
              className={f.cell}
              data-k={k}
              data-mate={mate === i || undefined}
              data-pen={(ch && pencil?.has(i)) || undefined}
              data-bad={(ch && wrong?.has(i)) || undefined}
              data-rv={revealed?.has(i) || undefined}
              aria-label={square(r + 1, c + 1, ch)}
              onPointerDown={(e) => {
                e.preventDefault();
                onTap?.(i);
              }}
            >
              {n !== undefined && <span className={f.num}>{n}</span>}
              {ch && <span className={f.ltr}>{ch}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function CrosswordFull({ locale }: { locale: Locale }) {
  const s = fullStrings[locale];
  const c = chrome(locale);
  const o = onlineStrings[locale];
  const ctl = useCozy();
  const { touch, sideways } = useSideways();
  const [lib, setLib] = useState<Library | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [phase, setPhase] = useState<"start" | "play">("start");
  /** The start card was opened from a game in progress (Menu › New puzzle): it gets the ✕ back. */
  const [fromGame, setFromGame] = useState(false);
  const [diff, setDiff] = useState<Difficulty>("medium");
  const [mode, setMode] = useState<Mode>("solo");
  const [cur, setCur] = useState<{ d: Difficulty; idx: number } | null>(null);
  const [input, setInput] = useState<string[]>(() => Array(81).fill(""));
  const [pencilSet, setPencilSet] = useState<Set<number>>(new Set());
  const [revealed, setRevealed] = useState<Set<number>>(new Set());
  const [wrong, setWrong] = useState<Set<number>>(new Set());
  const [checks, setChecks] = useState(0);
  const [cursor, setCursor] = useState(0);
  const [dir, setDir] = useState<Dir>("across");
  const [elapsed, setElapsed] = useState(0);
  const [pencil, setPencil] = useState(false);
  const [menu, setMenu] = useState(false);
  const [invite, setInvite] = useState(false);
  const [netMode, setNetMode] = useState<"challenge" | "together">("challenge");
  const [hopsSeat, setHopsSeat] = useState(true);
  const [copied, setCopied] = useState(false);
  const [set, setSet] = useState<Settings>(DEFAULT_SET);
  const [status, setStatus] = useState<"playing" | "won">("playing");
  const [end, setEnd] = useState<EndCard | null>(null);
  const [endInfo, setEndInfo] = useState<{ kind: "solo" | "won" | "lost" | "together"; secs: number; mine?: number; them?: number; name?: string } | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [bubble, setBubble] = useState<string | null>(null);
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [usedTeach, setUsedTeach] = useState(false);
  const [mateAt, setMateAt] = useState<number | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const [wide, setWide] = useState(true);
  const [rootW, setRootW] = useState(1280);
  const roma = useRef("");
  const lastTyped = useRef<number | null>(null);
  const jamoBuf = useRef<{ cell: number; jamo: string } | null>(null);
  const bubbleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const keyHandler = useRef<(e: KeyboardEvent) => void>(() => {});
  const stage = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const boxVars = useBoxVars();
  const [box, setBox] = useState({ w: 600, h: 600 });
  const boxObs = useRef<ResizeObserver | null>(null);
  const day = useMemo(() => todayKey(new Date(now)), [now]);

  useEffect(() => addFontCss("/fonts/crossword.css"), []);

  // the language's grids and clues (a small chunk of its own)
  useEffect(() => {
    let live = true;
    void loadLibrary(locale).then((l) => live && setLib(l));
    return () => {
      live = false;
    };
  }, [locale]);

  useEffect(() => {
    const p = loadProfile();
    setProfile(p);
    setSet({ ...DEFAULT_SET, ...(read<Partial<Settings>>(SETTINGS) ?? {}) });
    const pick = read<Difficulty>(PICK);
    if (pick && DIFFS.includes(pick)) setDiff(pick);
    // the clock line under "Next daily in" and the date roll over at midnight
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  // wide frames get the desk layout (grid left, clue lists right); narrower ones the phone layout with keys
  const rootRef = ctl.rootRef;
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const on = () => {
      setWide(el.clientWidth >= 900 && el.clientHeight >= 520);
      setRootW(el.clientWidth);
    };
    on();
    const ro = new ResizeObserver(on);
    ro.observe(el);
    return () => ro.disconnect();
  }, [rootRef]);
  const boxRef = useCallback(
    (el: HTMLDivElement | null) => {
      boxVars(el);
      boxObs.current?.disconnect();
      boxObs.current = null;
      if (!el) return;
      const m = () => setBox({ w: el.clientWidth, h: el.clientHeight });
      m();
      boxObs.current = new ResizeObserver(m);
      boxObs.current.observe(el);
    },
    [boxVars],
  );

  const puzzle: Puzzle | null = useMemo(() => {
    if (!lib || !cur) return null;
    const code = lib[cur.d][cur.idx];
    return code ? puzzleOf(code, lib.clues) : null;
  }, [lib, cur]);
  const preview: Puzzle | null = useMemo(() => {
    if (!lib) return null;
    const list = lib[diff];
    return list.length ? puzzleOf(list[todayIndex(locale, diff, list.length, day)], lib.clues) : null;
  }, [lib, diff, locale, day]);

  const say = useCallback((m: Mood, text: string | null, ms = 6000) => {
    setMood(m);
    if (bubbleTimer.current) clearTimeout(bubbleTimer.current);
    setBubble(text);
    if (text) bubbleTimer.current = setTimeout(() => setBubble(null), ms);
  }, []);

  /* ---------- online ---------- */
  const online = mode !== "solo";
  /** The table's own messages: the wrong squares after Check, and the other cursor (Together). */
  const onLive = useRef<(d: unknown) => void>(() => {});
  onLive.current = (d) => {
    const m = d as { wrong?: number[]; c?: number } | null;
    if (!m) return;
    if (Array.isArray(m.wrong)) {
      setWrong(new Set(m.wrong));
      cwSfx[m.wrong.length ? "unflag" : "flag"]();
    }
    if (typeof m.c === "number") setMateAt(m.c);
  };
  const table = useTable({
    game: "crossword",
    locale,
    onLive: (d) => onLive.current(d),
  });
  const view = table.view;
  const net = (view?.g ?? null) as NetView | null;
  const me = view?.you ?? 0;
  const other = view ? view.seats.findIndex((x, i) => i !== me && x) : -1;
  const otherName = other >= 0 ? (view?.seats[other]?.name ?? "") : "";

  // open a table from an invite link (?table=CODE)
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setInvite(true);
      void table.join(code.toUpperCase());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---------- progress per grid ---------- */
  const saveProgress = useCallback(
    (p: Progress) => {
      const all = (read<Progress[]>(SAVE(locale)) ?? []).filter((x) => x.id !== p.id);
      write(SAVE(locale), [p, ...all].slice(0, KEEP));
    },
    [locale],
  );
  const loadProgress = (id: string) => (read<Progress[]>(SAVE(locale)) ?? []).find((x) => x.id === id) ?? null;
  const solvedOf = (d: Difficulty) => new Set(read<number[]>(SOLVED(locale, d)) ?? []);

  const openGrid = useCallback(
    (d: Difficulty, idx: number, m: Mode = "solo") => {
      const id = gridId(d, idx);
      const pr = m === "solo" ? loadProgress(id) : null;
      setCur({ d, idx });
      setMode(m);
      setInput(pr ? pr.in : Array(81).fill(""));
      setPencilSet(new Set(pr?.pe ?? []));
      setRevealed(new Set(pr?.rv ?? []));
      setChecks(pr?.ch ?? 0);
      setElapsed(pr?.t ?? 0);
      setWrong(new Set());
      setStatus("playing");
      setEnd(null);
      setEndInfo(null);
      setLesson(null);
      setUsedTeach(false);
      setMenu(false);
      setPhase("play");
      setFromGame(false);
      setDir("across");
      setCursor(-1);
      say("idle", null);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [locale, say],
  );

  // put the cursor on the first open square once the grid is there
  useEffect(() => {
    if (!puzzle || cursor >= 0) return;
    const e = puzzle.entries.find((x) => x.cells.some((i) => !input[i])) ?? puzzle.entries[0];
    setDir(e.dir);
    setCursor(e.cells.find((i) => !input[i]) ?? e.cells[0]);
  }, [puzzle, cursor, input]);

  // Play pressed before the grids are in: kept, and played the moment they arrive
  const [queued, setQueued] = useState<Difficulty | null>(null);
  const libLoad = useLoadProgress({ game: "crossword", on: !lib });
  const startSolo = (d: Difficulty) => {
    if (!lib) {
      setQueued(d);
      return;
    }
    const n = lib[d].length;
    const t = todayIndex(locale, d, n, day);
    const idx = read<boolean>(DONE_TODAY(locale, d, day)) ? nextIndex(locale, d, n, day, solvedOf(d)) : t;
    write(PICK, d);
    openGrid(d, idx);
  };

  useEffect(() => {
    if (lib && queued) {
      setQueued(null);
      startSolo(queued);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lib, queued]);

  // #daily link: today's Medium grid
  useEffect(() => {
    if (!lib) return;
    if (takeDailyLink()) {
      setDiff("medium");
      startSolo("medium");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lib]);

  // the clock: only while you can see and play the grid
  const clockOn = phase === "play" && status === "playing" && !menu && !invite && !!puzzle && (!online || net?.phase === "play");
  useEffect(() => {
    if (!clockOn) return;
    const id = setInterval(() => !document.hidden && setElapsed((e) => e + 1), 1000);
    return () => clearInterval(id);
  }, [clockOn]);

  // keep solo progress
  useEffect(() => {
    if (mode !== "solo" || !cur || phase !== "play" || status !== "playing") return;
    saveProgress({ id: gridId(cur.d, cur.idx), in: input, pe: [...pencilSet], rv: [...revealed], ch: checks, t: elapsed });
  }, [mode, cur, phase, status, input, pencilSet, revealed, checks, elapsed, saveProgress]);

  /* ---------- the online game follows the table ---------- */
  const netGen = useRef(-1);
  useEffect(() => {
    if (!net || !lib || !view) return;
    if (net.gen !== netGen.current && (view.status === "playing" || view.status === "over")) {
      netGen.current = net.gen;
      openGrid(net.d, net.idx, net.mode);
      setInvite(net.phase === "ready");
    }
    if (net.phase === "play") setInvite(false);
    // Together: the shared letters
    if (net.mode === "together" && net.letters) {
      const shared = Array.from(net.letters).map((x) => (x === "." ? "" : x));
      setInput((prev) => (prev.join("|") === shared.join("|") ? prev : shared));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [net, lib, view?.status]);
  useEffect(() => {
    if (!net || phase !== "play" || status !== "playing") return;
    if (net.phase !== "done" && view?.status !== "over") return;
    finishOnline();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [net?.phase, view?.status]);

  /* ---------- the words ---------- */
  const active: Entry | null = useMemo(() => {
    if (!puzzle || cursor < 0) return null;
    return puzzle.entries.find((e) => e.dir === dir && e.cells.includes(cursor)) ?? puzzle.entries.find((e) => e.cells.includes(cursor)) ?? null;
  }, [puzzle, dir, cursor]);
  const wordSet = useMemo(() => new Set(active?.cells ?? []), [active]);
  const filled = puzzle ? puzzle.entries.filter((e) => e.cells.every((i) => input[i])).length : 0;
  const total = puzzle?.entries.length ?? 0;
  const doneEntry = (e: Entry) => e.cells.every((i) => input[i]);
  const shownWrong = useMemo(() => {
    if (!puzzle || !set.mistakes || online) return wrong;
    const w = new Set(wrong);
    puzzle.solution.forEach((v, i) => v !== null && input[i] && input[i] !== v && w.add(i));
    return w;
  }, [puzzle, set.mistakes, online, wrong, input]);

  // the active clue stays in view in the lists
  useEffect(() => {
    const el = listRef.current?.querySelector("[data-on]") as HTMLElement | null;
    el?.scrollIntoView({ block: "nearest" });
  }, [active]);

  /* ---------- finishing ---------- */
  const finishSolo = (next: string[]) => {
    if (!puzzle || !cur) return;
    setStatus("won");
    const time = Math.max(1, elapsed);
    const d = cur.d;
    const score = Math.max(0, 500 * MULT[d] + Math.max(0, Math.round((PAR[d] * 2 - time) * 3)) * MULT[d] - revealed.size * 40 * MULT[d]);
    const isDaily = d === "medium" && cur.idx === todayIndex(locale, "medium", lib!.medium.length, day);
    const p = profile ?? loadProfile();
    const r = recordGame(p, {
      won: true,
      score,
      difficulty: `crossword-${d}`,
      daily: isDaily && !isDailyDone(p, "crossword") ? day : null,
      secs: time,
      // revealing a quarter of the grid or more is practice, not a solve to rank
      practice: usedTeach || revealed.size * 4 >= puzzle.solution.filter((v) => v !== null).length || undefined,
    });
    setProfile({ ...p });
    const sv = solvedOf(d);
    sv.add(cur.idx);
    write(SOLVED(locale, d), [...sv]);
    if (cur.idx === todayIndex(locale, d, lib![d].length, day)) write(DONE_TODAY(locale, d, day), true);
    write(SAVE(locale), (read<Progress[]>(SAVE(locale)) ?? []).filter((x) => x.id !== gridId(d, cur.idx)));
    void next;
    say("win", null);
    cwSfx.win();
    haptic([20, 40, 20, 40, 60]);
    const key = `gl-cw9-best-${d}`;
    const prev = read<number>(key);
    const newBest = !usedTeach && revealed.size === 0 && (prev === null || time < prev);
    if (newBest) write(key, time);
    setEndInfo({ kind: "solo", secs: time });
    setTimeout(
      () =>
        setEnd({
          result: "won",
          title: s.solved,
          stars: revealed.size === 0 && time <= PAR[d] ? 3 : revealed.size <= 2 && time <= PAR[d] * 2 ? 2 : 1,
          cells: [
            { label: s.time, value: mmss(time) },
            { label: s.checks, value: String(checks) },
            { label: s.reveals, value: String(revealed.size) },
            { label: s.clues, value: `${total}/${total}` },
          ],
          xp: r.xpGained,
          hats: r.newHats,
          leveled: r.leveledUp,
          newBest,
          primary: { label: s.nextPuzzle, onClick: () => toStart(false) },
        }),
      700,
    );
  };

  const finishOnline = () => {
    if (!net || !view) return;
    setStatus("won");
    const mineSecs = net.secs[me] ?? elapsed;
    const kind: "won" | "lost" | "together" = net.mode === "together" ? "together" : view.winner === me ? "won" : "lost";
    const p = profile ?? loadProfile();
    const r = recordGame(p, { won: kind !== "lost", score: kind === "lost" ? 0 : 500 * MULT[net.d], difficulty: `crossword-${net.d}`, practice: true });
    setProfile({ ...p });
    if (kind !== "lost") cwSfx.win();
    setEndInfo({ kind, secs: mineSecs, mine: net.secs[me] ?? undefined, them: other >= 0 ? (net.secs[other] ?? undefined) : undefined, name: otherName });
    setEnd({
      result: kind === "lost" ? "lost" : "won",
      title: kind === "together" ? s.togetherA + s.togetherB : kind === "won" ? s.youFirstA + s.youFirstB : s.themFirstA(otherName) + s.themFirstB,
      cells: [{ label: s.time, value: mmss(mineSecs) }],
      xp: r.xpGained,
      hats: r.newHats,
      leveled: r.leveledUp,
      newBest: false,
      primary: { label: s.rematch, onClick: () => table.send({ t: "rematch" }) },
    });
  };

  const afterChange = (next: string[]) => {
    if (!puzzle) return;
    if (lesson) {
      const e = lesson.entry;
      if (lesson.kind === "recheck" ? e.cells.every((i, k) => next[i] === e.answer[k]) : e.cells.every((i) => next[i])) setLesson(null);
    }
    const full = puzzle.solution.every((v, i) => v === null || next[i]);
    if (online) return;
    if (full && puzzle.solution.every((v, i) => v === null || next[i] === v)) finishSolo(next);
  };

  /* ---------- typing ---------- */
  const playing = phase === "play" && status === "playing" && !menu && !invite && !!puzzle && (!online || net?.phase === "play");
  const nextEntry = (step: 1 | -1, from: Entry | null = active) => {
    if (!puzzle || !from) return;
    const list = puzzle.entries;
    const k = list.indexOf(from);
    for (let n = 1; n <= list.length; n++) {
      const e = list[(k + step * n + list.length * 2) % list.length];
      if (!set.skip || !doneEntry(e) || n === list.length) {
        setDir(e.dir);
        setCursor(e.cells.find((i) => !input[i]) ?? e.cells[0]);
        return;
      }
    }
  };
  const sendLetter = (i: number, ch: string) => {
    if (!online) return;
    table.send({ t: "live", d: { l: [i, ch] } });
  };
  const advance = (next: string[], at: number) => {
    if (!active) return;
    const k = active.cells.indexOf(at);
    const rest = active.cells.slice(k + 1);
    const tgt = set.skip ? (rest.find((i) => !next[i]) ?? (rest.length ? undefined : undefined)) : rest[0];
    if (tgt !== undefined) setCursor(tgt);
    else if (set.jump && active.cells.every((i) => next[i])) {
      // the word is full: on to the next clue with room
      const list = puzzle!.entries;
      const idx = list.indexOf(active);
      for (let n = 1; n < list.length; n++) {
        const e = list[(idx + n) % list.length];
        if (e.cells.some((i) => !next[i])) {
          setDir(e.dir);
          setCursor(e.cells.find((i) => !next[i])!);
          return;
        }
      }
    } else if (rest.length) setCursor(rest[0]);
  };
  const type = (raw: string) => {
    if (!playing || !active || cursor < 0) return;
    unlock();
    const ch = locale === "ja" ? (SMALL[raw] ?? raw) : raw;
    if (revealed.has(cursor)) {
      advance(input, cursor);
      return;
    }
    const next = input.slice();
    next[cursor] = ch;
    lastTyped.current = cursor;
    setInput(next);
    const pe = new Set(pencilSet);
    if (pencil) pe.add(cursor);
    else pe.delete(cursor);
    setPencilSet(pe);
    if (wrong.has(cursor)) {
      const w = new Set(wrong);
      w.delete(cursor);
      setWrong(w);
    }
    sendLetter(cursor, ch);
    cwSfx.tap();
    haptic(4);
    advance(next, cursor);
    afterChange(next);
  };
  const typeJamo = (key: string) => {
    if (!playing || !active || cursor < 0) return;
    unlock();
    const b = jamoBuf.current && jamoBuf.current.cell === cursor && input[cursor] ? jamoBuf.current.jamo : "";
    const joined = Array.from(fromJamo(b + toJamo(key)));
    const next = input.slice();
    const k = active.cells.indexOf(cursor);
    let at = cursor;
    if (joined.length > 1 && k < active.cells.length - 1 && !revealed.has(active.cells[k + 1])) {
      next[cursor] = joined[0];
      at = active.cells[k + 1];
      const rest = joined.slice(1).join("");
      next[at] = fromJamo(toJamo(rest));
      jamoBuf.current = { cell: at, jamo: toJamo(rest) };
      setCursor(at);
      sendLetter(cursor, next[cursor]);
    } else {
      next[cursor] = joined[0] ?? "";
      jamoBuf.current = { cell: cursor, jamo: toJamo(next[cursor]) };
    }
    sendLetter(at, next[at]);
    lastTyped.current = at;
    setInput(next);
    cwSfx.tap();
    afterChange(next);
  };
  const mod = (fn: KanaMod) => {
    if (!playing) return;
    const i = lastTyped.current !== null && input[lastTyped.current] ? lastTyped.current : cursor;
    if (i < 0 || !input[i] || revealed.has(i)) return;
    const v = SMALL[fn(input[i])] ?? fn(input[i]);
    if (v === input[i]) return;
    const next = input.slice();
    next[i] = v;
    setInput(next);
    sendLetter(i, v);
    afterChange(next);
  };
  const backspace = () => {
    lastTyped.current = null;
    if (!playing || !active || cursor < 0) return;
    const jb = jamoBuf.current;
    if (locale === "ko" && jb && jb.cell === cursor && jb.jamo.length > 1 && input[cursor] && !revealed.has(cursor)) {
      const j = Array.from(jb.jamo).slice(0, -1).join("");
      jamoBuf.current = { cell: cursor, jamo: j };
      const nx = input.slice();
      nx[cursor] = fromJamo(j);
      setInput(nx);
      sendLetter(cursor, nx[cursor]);
      return;
    }
    jamoBuf.current = null;
    const next = input.slice();
    let at = cursor;
    if (!next[cursor] || revealed.has(cursor)) {
      const k = active.cells.indexOf(cursor);
      const prev = active.cells[k - 1];
      if (prev === undefined) return;
      at = prev;
      setCursor(prev);
    }
    if (revealed.has(at)) return;
    next[at] = "";
    setInput(next);
    sendLetter(at, "");
    cwSfx.unflag();
  };
  const tapCell = (i: number) => {
    if (!puzzle || puzzle.solution[i] === null) return;
    unlock();
    jamoBuf.current = null;
    if (i === cursor) setDir(dir === "across" ? "down" : "across");
    else {
      setCursor(i);
      if (!puzzle.entries.some((e) => e.dir === dir && e.cells.includes(i))) setDir(dir === "across" ? "down" : "across");
    }
    if (online && net?.mode === "together") table.send({ t: "live", d: { c: i } });
  };
  const pickEntry = (e: Entry) => {
    setDir(e.dir);
    setCursor(e.cells.find((i) => !input[i]) ?? e.cells[0]);
  };
  const check = () => {
    if (!puzzle || !playing) return;
    setChecks((n) => n + 1);
    if (online) {
      table.send({ t: "live", d: { k: 1 } });
      return;
    }
    const w = new Set<number>();
    puzzle.solution.forEach((v, i) => v !== null && input[i] && input[i] !== v && w.add(i));
    setWrong(w);
    cwSfx[w.size ? "unflag" : "flag"]();
  };
  const reveal = () => {
    if (!puzzle || !playing || online || cursor < 0) return;
    const target = input[cursor] !== puzzle.solution[cursor] ? cursor : (active?.cells.find((i) => input[i] !== puzzle.solution[i]) ?? -1);
    if (target < 0) return;
    const next = input.slice();
    next[target] = puzzle.solution[target]!;
    setInput(next);
    setRevealed(new Set(revealed).add(target));
    const pe = new Set(pencilSet);
    pe.delete(target);
    setPencilSet(pe);
    cwSfx.flag();
    advance(next, target);
    afterChange(next);
  };
  const askTeach = () => {
    unlock();
    if (bubble) return setBubble(null);
    if (!puzzle || phase !== "play" || online || status !== "playing") return say("idle", s.sub);
    const l = teach(puzzle, input);
    if (!l) return;
    setLesson(l);
    setUsedTeach(true);
    setProfile(noteTeach(profile));
    setDir(l.entry.dir);
    setCursor(l.kind === "recheck" ? l.entry.cells[0] : (l.entry.cells.find((i) => !input[i]) ?? l.entry.cells[0]));
    say("think", crosswordTeach[locale](l), 9000);
  };

  // physical keys (Japanese: romaji, ka → カ; Korean: 두벌식 jamo)
  keyHandler.current = (e: KeyboardEvent) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = (e.target as HTMLElement)?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    if (!playing) return;
    if (!/^[a-zA-Z-]$/.test(e.key)) roma.current = "";
    if (e.key === "Backspace") {
      backspace();
      e.preventDefault();
    } else if (e.key.startsWith("Arrow")) {
      const d: Dir = e.key === "ArrowLeft" || e.key === "ArrowRight" ? "across" : "down";
      const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1;
      if (dir !== d) setDir(d);
      else if (puzzle) {
        // move to the next white square that way, skipping black ones
        let r = Math.floor(cursor / 9);
        let cc = cursor % 9;
        for (;;) {
          if (d === "across") cc += step;
          else r += step;
          if (r < 0 || cc < 0 || r > 8 || cc > 8) break;
          if (puzzle.solution[r * 9 + cc] !== null) {
            setCursor(r * 9 + cc);
            break;
          }
        }
      }
      e.preventDefault();
    } else if (e.key === "Tab" || e.key === "Enter") {
      nextEntry(e.shiftKey ? -1 : 1);
      e.preventDefault();
    } else if (e.key === " ") {
      setDir(dir === "across" ? "down" : "across");
      e.preventDefault();
    } else if (locale === "ko" && keyEventJamo(e)) {
      typeJamo(keyEventJamo(e));
      e.preventDefault();
    } else if (locale === "ja" && /^[a-zA-Z-]$/.test(e.key)) {
      if (e.key === "-") type("ー");
      else {
        const r = romaji(roma.current, e.key);
        roma.current = r.buf;
        r.out.forEach((k) => type(toKatakana(k)));
      }
      e.preventDefault();
    } else if (e.key.length === 1) {
      const ch = normalizeKey(e.key, locale);
      if (ch) {
        type(ch);
        e.preventDefault();
      }
    }
  };
  useEffect(() => {
    const on = (e: KeyboardEvent) => keyHandler.current(e);
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, []);

  /* ---------- screens ---------- */
  const toStart = (fromPlay: boolean) => {
    setMenu(false);
    setEnd(null);
    if (online) {
      table.leave();
      setMode("solo");
    }
    setFromGame(fromPlay && status === "playing");
    setPhase("start");
  };
  useEscapeClose(menu ? () => setMenu(false) : phase === "start" && fromGame ? () => setPhase("play") : invite && !table.code ? () => setInvite(false) : undefined);

  const openInvite = () => {
    unlock();
    setInvite(true);
    setCopied(false);
    if (!table.code && table.phase === "idle") void table.invite(2, { mode: netMode, diff, hops: hopsSeat ? "1" : "0" });
  };
  // a Together / Friends link (?play=invite|online|match): straight to the Play a friend card
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("table")) return;
    const pl = takePlayLink();
    if (pl) openInvite();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const closeInvite = () => {
    setInvite(false);
    if (table.phase !== "idle") table.leave();
    if (online) {
      setMode("solo");
      setPhase("start");
    }
  };
  const pickNetMode = (m: "challenge" | "together") => {
    setNetMode(m);
    if (table.code && view?.status === "waiting" && view.host === me) table.setOptions({ ...(view.options ?? {}), mode: m });
  };
  const flipHops = () => {
    const v = !hopsSeat;
    setHopsSeat(v);
    if (table.code && view?.status === "waiting" && view.host === me) table.setOptions({ ...(view.options ?? {}), hops: v ? "1" : "0" });
  };
  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(table.inviteUrl ?? "");
      table.noteInvite();
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* no clipboard */
    }
  };

  const dateLabel = useMemo(() => {
    try {
      return new Intl.DateTimeFormat(locale, { weekday: "short", day: "numeric", month: "short" }).format(new Date(now));
    } catch {
      return day;
    }
  }, [locale, now, day]);
  const toMidnight = useMemo(() => {
    const d = new Date(now);
    const m = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1).getTime();
    return Math.max(0, Math.floor((m - now) / 1000));
  }, [now]);
  const fullLabel = FULL[locale][ctl.full ? 1 : 0];

  const gameNameText = gameName("crossword", locale);
  const title = (big?: boolean) => (
    <h2 className={f.title} style={big ? { fontSize: 56 } : undefined} aria-label={gameNameText}>
      {s.titleA}
      <span className={f.hl}>{s.titleB}</span>
    </h2>
  );
  const hopsBtn = (
    <span style={{ position: "relative" }}>
      <button type="button" className={f.hop} aria-label={c.teachBtn} aria-expanded={!!bubble} onClick={askTeach}>
        <HopFace mood={mood} size={phase === "play" && !wide ? 38 : 40} />
      </button>
      {bubble && (
        <p className={f.bubble} role="status" aria-live="polite" onClick={() => setBubble(null)}>
          {bubble}
        </p>
      )}
    </span>
  );
  const fullBtn = (
    <button type="button" className={f.iconBtn} aria-label={fullLabel} title={fullLabel} onClick={() => ctl.toggleFull()}>
      {ctl.full ? I.exit : I.full}
    </button>
  );
  const diffPills = (cls?: string) => (
    <div role="radiogroup" aria-label={s.difficulty} className={f.pills}>
      {DIFFS.map((d) => (
        <button
          key={d}
          type="button"
          role="radio"
          aria-checked={(phase === "play" && cur ? cur.d : diff) === d}
          className={`${f.pill} ${cls ?? ""}`}
          disabled={online}
          onClick={() => {
            setDiff(d);
            write(PICK, d);
            if (phase === "play" && cur && cur.d !== d && !online) startSolo(d);
          }}
        >
          {s.diff[d]}
        </button>
      ))}
    </div>
  );
  const timerBtn = (phone: boolean) => (
    <button type="button" className={f.timer} aria-label={s.pause} onClick={() => setMenu(true)} disabled={online}>
      {I.pause(phone ? 16 : 18)}
      <span>{set.timer ? mmss(elapsed) : "··:··"}</span>
    </button>
  );
  const progress = (
    <div className={f.progress} aria-live="polite">
      <span>
        {filled}/{total}
      </span>
      <span>{s.solvedWord}</span>
      {online && net?.mode === "challenge" && other >= 0 && (
        <span className={f.mate}>
          <span className={f.mateDot} aria-hidden="true" />
          {otherName} {Math.round(((net.prog[other] ?? 0) / Math.max(1, puzzle?.solution.filter((x) => x !== null).length ?? 1)) * 100)}%
        </span>
      )}
    </div>
  );
  const tools = (phone: boolean) => (
    <>
      <button type="button" className={f.lblBtn} onClick={check} disabled={!playing}>
        {I.chk}
        <span>{s.check}</span>
      </button>
      {!online && (
        <button type="button" className={f.lblBtn} onClick={reveal} disabled={!playing}>
          {I.eye}
          <span>{s.reveal}</span>
        </button>
      )}
      <button type="button" className={f.lblBtn} aria-pressed={pencil} onClick={() => setPencil(!pencil)}>
        {I.pen}
        <span>{s.pencil}</span>
      </button>
      {phone && !online && (
        <button type="button" className={f.lblBtn} onClick={() => toStart(true)}>
          {I.nw18}
          <span>{s.newShort}</span>
        </button>
      )}
    </>
  );
  const dirName = (d: Dir) => (d === "across" ? s.across : s.down);

  /** The grid and clues stay hidden while paused, and online until both players pressed Start. */
  const veiled = menu || (online && net?.phase === "ready");
  const gridEl = (size: number, phone: boolean) =>
    puzzle && (
      <Grid
        puzzle={puzzle}
        letters={input}
        size={size}
        phone={phone}
        cursor={playing || phase === "play" ? cursor : undefined}
        word={wordSet}
        mate={online && net?.mode === "together" ? mateAt : null}
        pencil={pencilSet}
        wrong={shownWrong}
        revealed={revealed}
        onTap={tapCell}
        label={s.grid}
        square={s.square}
        black={s.black}
        hidden={veiled}
      />
    );

  const lists = (
    <div className={f.lists} ref={listRef}>
      {(["across", "down"] as Dir[]).map((d) => (
        <section key={d} className={f.list}>
          <h2 className={f.listTitle}>{dirName(d)}</h2>
          <ul className={f.ul}>
            {puzzle?.entries
              .filter((e) => e.dir === d)
              .map((e) => (
                <li key={`${e.dir}${e.num}`}>
                  <button
                    type="button"
                    className={f.row}
                    data-on={e === active || undefined}
                    data-done={doneEntry(e) || undefined}
                    onClick={() => pickEntry(e)}
                  >
                    <span className={f.rowN}>{e.num}</span>
                    <span className={f.rowT}>{veiled ? "" : e.clue}</span>
                  </button>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );

  /* ---------- the game, desktop ---------- */
  // the grid takes the height it has, but never more than 60% of the width (the clue lists need the rest)
  const deskGrid = Math.max(260, Math.min(box.h - 14, Math.floor((rootW - 56 - 32) * 0.6) - 14, 760));
  const deskGame = (
    <>
      <header className={f.hud}>
        <div className={f.brand}>
          {title()}
          <span className={f.date}>{dateLabel}</span>
        </div>
        <div className={f.hudMid}>
          {diffPills()}
          {timerBtn(false)}
          {progress}
        </div>
        <div className={f.hudEnd}>
          {hopsBtn}
          {!online && (
            <button type="button" className={f.iconBtn} aria-label={s.newPuzzle} title={s.newPuzzle} onClick={() => toStart(true)}>
              {I.nw}
            </button>
          )}
          <AudioMenu locale={locale} className={f.iconBtn} noMusic />
          {fullBtn}
        </div>
      </header>
      <div className={f.body}>
        <div className={f.gridBox} ref={boxRef} style={{ width: deskGrid + 14, alignSelf: "stretch" }}>
          {gridEl(deskGrid, false)}
        </div>
        <div className={f.side}>
          {active && (
            <div className={f.clueCard} aria-live="polite">
              <div className={f.clueHead}>
                <span className={f.kicker}>
                  {active.num} {dirName(active.dir)} <span style={{ opacity: 0.85 }}>{s.letters(active.cells.length)}</span>
                </span>
                <div style={{ display: "flex", gap: 6 }}>
                  <button type="button" className={f.iconBtn} style={{ width: 36, height: 36 }} aria-label={s.prevClue} onClick={() => nextEntry(-1)}>
                    {I.l}
                  </button>
                  <button type="button" className={f.iconBtn} style={{ width: 36, height: 36 }} aria-label={s.nextClue} onClick={() => nextEntry(1)}>
                    {I.r}
                  </button>
                </div>
              </div>
              <p className={f.clueText}>{veiled ? " " : active.clue}</p>
            </div>
          )}
          <div className={f.tools}>{tools(false)}</div>
          {lists}
        </div>
      </div>
    </>
  );

  /* ---------- the game, phone ---------- */
  const rows = keyboards[locale];
  const phoneGame = (
    <>
      <header className={f.hudPh}>
        {hopsBtn}
        <div className={f.phTitle}>{title()}</div>
        {timerBtn(true)}
        <AudioMenu locale={locale} className={f.iconBtn} noMusic />
        {fullBtn}
      </header>
      <div className={f.phBody}>
        <div className={f.meta}>
          {diffPills()}
          {progress}
        </div>
        {active && (
          <div className={f.clueBar} aria-live="polite">
            <button type="button" className={f.iconBtn} aria-label={s.prevClue} onClick={() => nextEntry(-1)}>
              {I.l}
            </button>
            <div className={f.clueMid}>
              <span className={f.chip}>
                {active.num}
                {active.dir === "across" ? s.acrossS : s.downS}
              </span>
              <span className={f.clueTextPh}>
                {veiled ? "" : active.clue} <span style={{ opacity: 0.8 }}>{s.letters(active.cells.length)}</span>
              </span>
            </div>
            <button type="button" className={f.iconBtn} aria-label={s.nextClue} onClick={() => nextEntry(1)}>
              {I.r}
            </button>
          </div>
        )}
        <div className={f.phGrid} ref={boxRef}>
          {gridEl(Math.min(box.w - 24, box.h) - 6, true)}
        </div>
        <div className={f.phTools}>{tools(true)}</div>
        {locale === "ja" ? (
          <div className={f.kb}>
            <KanaPad katakana extra={["ー"]} keyClass={f.kana} wideClass={f.kanaWide} onKey={type} onMod={mod} onDel={backspace} delLabel={a11yStrings[locale].backspace} />
          </div>
        ) : (
          <div className={f.kb}>
            {rows.map((row, ri) => (
              <div key={ri} className={f.kbRow}>
                {Array.from(row).map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    className={f.key}
                    onPointerDown={(e) => {
                      e.preventDefault();
                      if (locale === "ko") typeJamo(ch);
                      else type(ch);
                    }}
                  >
                    {ch}
                  </button>
                ))}
                {ri === rows.length - 1 && (
                  <button
                    type="button"
                    className={`${f.key} ${f.keyWide}`}
                    aria-label={a11yStrings[locale].backspace}
                    onPointerDown={(e) => {
                      e.preventDefault();
                      backspace();
                    }}
                  >
                    {I.bk}
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );

  /* ---------- start screen ---------- */
  const startDesk = (
    <>
      <header className={f.hud}>
        <div className={f.brand}>
          {title()}
          <span className={f.date}>{dateLabel}</span>
        </div>
        <div className={f.hudEnd}>
          {hopsBtn}
          <AudioMenu locale={locale} className={f.iconBtn} noMusic />
          {fullBtn}
        </div>
      </header>
      <div className={f.start}>
        <div className={f.startText}>
          <span className={f.kicker}>{s.today(dateLabel)}</span>
          <h2 className={f.head}>
            {s.headA}
            <br />
            <span className={f.hl}>{s.headB}</span>
          </h2>
          <p className={f.lead}>{s.sub}</p>
          <div role="radiogroup" aria-label={s.difficulty} className={f.diffs}>
            {DIFFS.map((d) => (
              <button key={d} type="button" role="radio" aria-checked={diff === d} className={f.diff} onClick={() => (setDiff(d), write(PICK, d))}>
                <b>{s.diff[d]}</b>
                <span>{s.diffDesc[d]}</span>
              </button>
            ))}
          </div>
          <div className={f.btnRow}>
            <button type="button" data-gl-play="" className={`${f.pri} ${lib ? "" : "gl-fill"}`} style={lib ? undefined : ({ "--p": libLoad ?? 0.06 } as CSSProperties)} onClick={() => startSolo(diff)}>
              {s.play}
            </button>
            <button type="button" className={f.sec} onClick={openInvite} disabled={!table.available}>
              {I.ppl}
              <span>{s.playFriend}</span>
            </button>
          </div>
        </div>
        <div ref={boxRef} style={{ flex: "0 1 480px", alignSelf: "stretch", display: "flex", alignItems: "center", justifyContent: "center", minWidth: 0 }}>
          {preview && <Grid puzzle={preview} letters={sample(preview)} size={Math.min(470, box.w - 24, box.h - 40)} mini label="" square={s.square} black={s.black} word={new Set(rowOf(preview))} cursor={-1} />}
        </div>
      </div>
    </>
  );
  const startPhone = (
    <>
      <header className={f.hudPh} style={{ justifyContent: "space-between" }}>
        {hopsBtn}
        <div style={{ display: "flex", gap: 4 }}>
          <AudioMenu locale={locale} className={f.iconBtn} noMusic />
          {fullBtn}
        </div>
      </header>
      <div className={f.startPh}>
        <div ref={boxRef} style={{ flex: "1 1 0", minHeight: 0, width: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
          {preview && <Grid puzzle={preview} letters={sample(preview)} size={Math.min(270, box.w - 40, box.h - 24)} mini phone label="" square={s.square} black={s.black} word={new Set(rowOf(preview))} cursor={-1} />}
        </div>
        <div className={f.stack} style={{ gap: 6 }}>
          {title(true)}
          <span className={f.date} style={{ fontSize: 14, fontWeight: 700 }}>
            {s.today(dateLabel)}
          </span>
        </div>
        <div className={f.stack}>
          {diffPills()}
          <span className={f.diffLine}>{s.diffDesc[diff]}</span>
        </div>
        <div className={f.stack} style={{ gap: 12 }}>
          <button type="button" data-gl-play="" className={`${f.pri} ${lib ? "" : "gl-fill"}`} style={lib ? undefined : ({ "--p": libLoad ?? 0.06 } as CSSProperties)} onClick={() => startSolo(diff)}>
            {s.play}
          </button>
          <button type="button" className={f.sec} onClick={openInvite} disabled={!table.available}>
            {I.ppl}
            <span>{s.playFriend}</span>
          </button>
        </div>
      </div>
    </>
  );

  /* ---------- Play a friend ---------- */
  const seatRow = (i: number) => {
    const p = view?.seats[i];
    if (!view || !p)
      return (
        <li key={`e${i}`} className={`${f.seat} ${f.seatEmpty}`}>
          <span className={f.seatDot} aria-hidden="true" />
          <span className={f.seatName}>{s.waiting}</span>
        </li>
      );
    const mine = i === me;
    return (
      <li key={i} className={f.seat}>
        <span className={f.seatDot} style={{ background: mine ? "var(--hl2)" : "var(--pink)" }} aria-hidden="true">
          {(mine ? s.you : p.name).slice(0, 1)}
        </span>
        <span className={f.seatName}>{mine ? s.you : p.name}</span>
        <span className={f.tag}>{i === view.host ? s.host : s.joined}</span>
      </li>
    );
  };
  const code = table.code ?? view?.code ?? "";
  const isHost = !view || view.host === me;
  const full2 = !!view && view.seats.filter(Boolean).length >= 2;
  const ready = !!net && net.ready[me];
  const inviteBody = (phone: boolean) => (
    <>
      {!phone && (
        <button type="button" className={`${f.iconBtn} ${f.closeX}`} aria-label={s.close} onClick={closeInvite}>
          {I.x}
        </button>
      )}
      {phone && <span className={f.grab} aria-hidden="true" />}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
        <h2 className={f.cardTitle} style={phone ? { fontSize: 36 } : undefined}>
          {s.inviteA}
          <span className={f.hl}>{s.inviteB}</span>
        </h2>
        {phone && (
          <button type="button" className={f.iconBtn} style={{ width: 44, height: 44 }} aria-label={s.close} onClick={closeInvite}>
            {I.x}
          </button>
        )}
      </div>
      <div role="radiogroup" aria-label={s.mode} className={f.modes}>
        {(["challenge", "together"] as const).map((m) => (
          <button key={m} type="button" role="radio" aria-checked={(view?.options?.mode ?? netMode) === m} className={f.modeBtn} disabled={!isHost || !!net} onClick={() => pickNetMode(m)}>
            <b>{m === "challenge" ? s.challenge : s.together}</b>
            <span>{m === "challenge" ? s.challengeDesc : s.togetherDesc}</span>
          </button>
        ))}
      </div>
      <div style={{ display: "flex", alignItems: phone ? "flex-end" : "center", justifyContent: "space-between", gap: 10 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <span className={f.kicker} style={phone ? { fontSize: 12 } : undefined}>
            {s.roomCode}
          </span>
          <div className={f.codeCells} aria-label={`${s.roomCode} ${Array.from(code).join(" ")}`}>
            {(code || "····").split("").map((ch, i) => (
              <span key={i} className={f.codeCell} style={{ width: phone ? 44 : 52, height: phone ? 44 : 52, fontSize: phone ? 24 : 28 }}>
                {ch}
              </span>
            ))}
          </div>
        </div>
        <button type="button" className={f.sec} style={phone ? { height: 44, padding: "0 14px", fontSize: 15 } : { height: 48 }} onClick={copyLink} disabled={!table.inviteUrl}>
          {I.copy}
          <span>{copied ? s.copied : s.copyLink}</span>
        </button>
      </div>
      <ul className={f.seats}>{[0, 1].map(seatRow)}</ul>
      <Switch on={(view?.options?.hops ?? (hopsSeat ? "1" : "0")) === "1"} label={s.hopsFill} onClick={flipHops} />
      {table.problem && <p className={f.note} role="alert">{o.unavailable ?? ""}</p>}
      {phone ? (
        <button type="button" className={f.pri} style={{ alignSelf: "center", minWidth: 220 }} disabled={!full2 || ready} onClick={() => table.send({ t: "live", d: { go: 1 } })}>
          {s.start}
        </button>
      ) : (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, paddingTop: 4 }}>
          <span className={f.note}>{s.startsWhen}</span>
          <button type="button" className={f.pri} disabled={!full2 || ready} onClick={() => table.send({ t: "live", d: { go: 1 } })}>
            {s.start}
          </button>
        </div>
      )}
    </>
  );

  /* ---------- the Paused menu ---------- */
  const settingsList = (
    <ul className={f.settings}>
      {(
        [
          ["skip", s.setSkip],
          ["jump", s.setJump],
          ["mistakes", s.setMistakes],
          ["timer", s.setTimer],
        ] as const
      ).map(([k, label]) => (
        <li key={k}>
          <button
            type="button"
            role="switch"
            aria-checked={set[k]}
            className={f.switchRow}
            onClick={() => {
              const n = { ...set, [k]: !set[k] };
              setSet(n);
              write(SETTINGS, n);
            }}
          >
            <span>{label}</span>
            <span className={f.track} aria-hidden="true">
              <span className={f.knob} />
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
  const menuBody = (phone: boolean) => (
    <>
      {phone && <span className={f.grab} aria-hidden="true" />}
      <span className={f.kicker} style={phone ? { fontSize: 12 } : undefined}>
        {cur ? s.diff[cur.d] : ""} · {s.solvedOf(filled, total)} · {mmss(elapsed)}
      </span>
      <h2 className={f.cardTitle} style={{ fontSize: phone ? 46 : 56 }}>
        <span className={f.hl}>{s.paused}</span>
      </h2>
      {!phone && <p className={f.note} style={{ margin: 0, fontSize: 15 }}>{s.hiddenNote}</p>}
      <button type="button" className={f.pri} onClick={() => setMenu(false)}>
        {s.resume}
      </button>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
        <button
          type="button"
          className={`${f.sec} ${f.small}`}
          onClick={() => {
            if (!cur) return;
            write(SAVE(locale), (read<Progress[]>(SAVE(locale)) ?? []).filter((x) => x.id !== gridId(cur.d, cur.idx)));
            openGrid(cur.d, cur.idx);
          }}
        >
          {s.restart}
        </button>
        <button type="button" className={`${f.sec} ${f.small}`} onClick={() => toStart(true)}>
          {s.newPuzzle}
        </button>
        <button
          type="button"
          className={`${f.sec} ${f.small}`}
          onClick={() => {
            setMenu(false);
            document.getElementById("how-to-play")?.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
        >
          {s.howTo}
        </button>
      </div>
      {settingsList}
    </>
  );

  /* ---------- the end card (the shell's parts in this look) ---------- */
  const endSkin = (parts: EndParts) => {
    const info = endInfo;
    const phone = !wide;
    if (!info) return null;
    const stat = (v: string, l: string) => (
      <div className={f.stat} key={l}>
        <b>{v}</b>
        <span>{l}</span>
      </div>
    );
    if (info.kind === "solo") {
      return (
        <section className={phone ? f.sheet : f.card} style={phone ? undefined : { width: 470, padding: "30px 32px" }} data-cw9-end={phone ? "sheet" : "card"}>
          <div className={f.col} style={{ gap: phone ? 14 : 20 }}>
            {phone && <span className={f.grab} aria-hidden="true" />}
            <span className={f.kicker}>
              {cur ? s.diff[cur.d] : ""} · {dateLabel}
            </span>
            <h2 className={f.cardTitle} style={{ fontSize: phone ? 60 : 76, lineHeight: 0.95 }}>
              <span className={f.hl}>{s.solved}</span>
            </h2>
            <div className={`${f.stats} ${f.bigStats}`}>
              {stat(mmss(info.secs), s.time)}
              {stat(String(checks), s.checks)}
              {stat(String(revealed.size), s.reveals)}
              {stat(`${total}/${total}`, s.clues)}
            </div>
            {parts.badges}
            <p className={f.note} style={{ margin: 0, fontWeight: 600, fontSize: 15 }}>
              {s.nextDaily(hms(toMidnight))}
            </p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center", alignItems: "center" }}>
              <button type="button" className={f.pri} onClick={() => toStart(false)}>
                {s.nextPuzzle}
              </button>
              <button
                type="button"
                className={f.sec}
                onClick={() => {
                  setEnd(null);
                  setPhase("start");
                  openInvite();
                }}
              >
                {I.ppl}
                <span>{s.playFriend}</span>
              </button>
              <span className={f.shareSlot} aria-label={s.share}>
                {parts.share}
              </span>
            </div>
            {parts.rewards}
            {parts.foot}
          </div>
        </section>
      );
    }
    const rank = [
      { name: s.you, secs: info.mine, me: true },
      { name: info.name ?? "", secs: info.them, me: false },
    ].sort((a, b) => (a.secs ?? 1e9) - (b.secs ?? 1e9));
    return (
      <section className={phone ? f.sheet : f.card} style={phone ? undefined : { width: 470, padding: "30px 32px" }} data-cw9-end={phone ? "sheet" : "card"}>
        <div className={f.col} style={{ gap: 16 }}>
          {phone && <span className={f.grab} aria-hidden="true" />}
          <span className={f.kicker}>
            {info.kind === "together" ? s.together : s.challenge} · {cur ? s.diff[cur.d] : ""}
          </span>
          <h2 className={f.cardTitle} style={{ fontSize: phone ? 50 : 60 }}>
            {info.kind === "together" ? s.togetherA : info.kind === "won" ? s.youFirstA : s.themFirstA(info.name ?? "")}
            <span className={f.hl}>{info.kind === "together" ? s.togetherB : info.kind === "won" ? s.youFirstB : s.themFirstB}</span>
          </h2>
          {info.kind !== "together" ? (
            <ol className={f.ranks}>
              {rank.map((x, k) => (
                <li key={x.name + k} className={f.rank} data-me={x.me || undefined}>
                  <b>{k + 1}</b>
                  <span>{x.name}</span>
                  <em>{x.secs !== undefined ? mmss(x.secs) : "—"}</em>
                </li>
              ))}
            </ol>
          ) : (
            <div className={`${f.stats} ${f.bigStats}`}>{stat(mmss(info.secs), s.time)}</div>
          )}
          <div className={f.stats}>
            {stat(String(checks), s.checks)}
            {stat(`${total}/${total}`, s.clues)}
          </div>
          {parts.badges}
          <button type="button" className={f.pri} style={{ minWidth: 220 }} onClick={() => table.send({ t: "rematch" })}>
            {s.rematch}
          </button>
          <div style={{ display: "flex", gap: 8, alignItems: "center", justifyContent: "center" }}>
            <button type="button" className={`${f.sec} ${f.small}`} onClick={() => toStart(false)}>
              {s.nextPuzzle}
            </button>
            <span className={f.shareSlot}>{parts.share}</span>
          </div>
          {parts.foot}
        </div>
      </section>
    );
  };

  const mid = phase === "start" ? (wide ? startDesk : startPhone) : wide ? deskGame : phoneGame;
  const showStartX = phase === "start" && fromGame && !invite;

  return (
    <GameShell
      locale={locale}
      scene="crossword"
      noMusic
      modes={[{ id: "play", label: gameNameText }]}
      mode="play"
      onMode={() => {}}
      hideModes
      stats={null}
      edge
      noCoach
      noAudio
      hopInside
      look={`${cz.look} ${f.look}`}
      mood={mood}
      quip={bubble ?? ""}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={end}
      endSkin={endSkin}
      help={s.sub}
    >
      <div {...ctl.rootProps} className={`${cz.root} ${f.root}`} lang={locale} data-wide={wide || undefined} data-end={end ? (wide ? "card" : "sheet") : undefined}>
        {mid}
        {showStartX && <MenuClose locale={locale} onClose={() => setPhase("play")} className={`${f.iconBtn} ${f.closeX}`} />}
        {phase === "play" && menu && (
          <div className={`${f.dim} ${f.frost} ${wide ? "" : f.dimPh}`}>
            {wide ? (
              <section role="dialog" aria-label={s.paused} className={f.card} style={{ width: 500, padding: "28px 32px" }}>
                <div className={f.col}>{menuBody(false)}</div>
              </section>
            ) : (
              <section role="dialog" aria-label={s.paused} className={f.sheet}>
                <div className={f.col} style={{ gap: 14 }}>
                  {menuBody(true)}
                </div>
              </section>
            )}
          </div>
        )}
        {invite && (
          <div className={`${f.dim} ${wide ? "" : f.dimPh}`}>
            {wide ? (
              <section role="dialog" aria-label={s.playFriend} className={f.card} style={{ width: 560, padding: "28px 32px", display: "flex", flexDirection: "column", gap: 18 }}>
                {inviteBody(false)}
              </section>
            ) : (
              <section role="dialog" aria-label={s.playFriend} className={f.sheet} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {inviteBody(true)}
              </section>
            )}
          </div>
        )}
        {sideways && touch && (
          <div className={f.turn} role="alert">
            <b style={{ fontSize: 22 }}>{ROOM_STRINGS[locale].turnTitle}</b>
          </div>
        )}
      </div>
    </GameShell>
  );
}

/** The start screen's picture: today's grid with a few of its words written in. */
function sample(p: Puzzle): string[] {
  const out = Array(81).fill("");
  const across = p.entries.filter((e) => e.dir === "across");
  for (const e of [across[0], across[Math.floor(across.length / 2)]]) if (e) e.cells.forEach((i, k) => (out[i] = e.answer[k]));
  const down = p.entries.find((e) => e.dir === "down" && e.cells.length >= 4);
  if (down) down.cells.forEach((i, k) => (out[i] = down.answer[k]));
  return out;
}
function rowOf(p: Puzzle): number[] {
  const across = p.entries.filter((e) => e.dir === "across");
  return across[Math.floor(across.length / 2)]?.cells ?? [];
}
