"use client";

import { visitStage } from "@/lib/visit";
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import type { Locale } from "@/lib/i18n";
import { gameName } from "@/lib/gameNames";
import { headerCodeWords } from "@/lib/headerCodeWords";
import { enablePush } from "@/lib/push";
import { GameShell, type EndCard } from "../shared/GameShell";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, unlock } from "../shared/sfx";
import { dailyNumber, takeDailyLink, todayKey } from "../shared/dailies";
import { hashSeed, mulberry32 } from "../minesweeper/engine";
import { useEmbed } from "../shared/EmbedContext";
import { OnlineOverlay } from "../shared/Online";
import { peekPlayLink } from "../shared/playLink";
import { useTable } from "../shared/useTable";
import { useOnlineRound } from "../shared/useOnlineRound";
import { AudioMenu } from "../shared/AudioMenu";
import { DndEye } from "../shared/DndEye";
import { MenuClose } from "../shared/MenuClose";
import { COZY } from "../shared/cozy/strings";
import { toggleFull, useFull, useFullHeight, useSideways } from "../shared/edgeFrame";
import { useSideHeight } from "../shared/useSideHeight";
import { answerOrder, ITEM_COUNT, packOf, pickQuestions, points, PACKS, type Pack, type PackChoice } from "./packs";
import { xqStrings } from "./strings";
import { nyStrings } from "./nyStrings";
import { xqUi } from "./ui";
import { hangBaubles, loadTree, nextMilestone, SLOTS } from "./tree";
import { Tree } from "./Tree";
import { xqSfx } from "./audio";
import type { QuizItem } from "./types";
import s from "./xmasquiz.module.css";

/**
 * Christmas Quiz, revamped on 5 Dec 2026 to Shoaib's approved canvas "Christmas Quiz revamp" (players came from AI
 * answers looking for a quiz to run for a room, saw a one-player phone game and left within seconds). One start screen
 * with three ways in: Play now (10 questions, straight into the first one), Host for a group (a big screen with the
 * questions and everyone answering on their phone, or teams with no phones) and Print the questions. Every right answer
 * hangs a bauble on your tree (130 questions, 130 baubles); right answers in a row grow a snowball (×1 to ×5 points).
 * The advent door is the Daily (five questions a day, the same for everyone). No Hops in this game (Shoaib).
 */
type Mode = "solo" | "daily" | "teams" | "print" | "online";
type Phase = "ask" | "reveal";
type Local = {
  qs: number[];
  orders: number[][];
  i: number;
  phase: Phase;
  /** option picked per question (0 = right), -1 = time ran out, null = not yet */
  picks: (number | null)[];
  gained: number[];
  /** seconds each answer took */
  took: number[];
  daily: string | null;
  mult: number;
  best: number;
  pack: PackChoice;
};
type Done = { right: number; n: number; pts: number; best: number; fast: number | null; fresh: number; picks: (number | null)[]; pack: PackChoice; daily: string | null };
type Team = { name: string; pts: number };

const LIMIT = 20;
const LETTERS = ["A", "B", "C", "D"];
const DAILY_N = 5;
const SEEN_KEY = "gl-xq-seen";
const SET_KEY = "gl-xq-set";
const PHONES = 7;
const dailyKeyOf = (d: string) => `gl-xq-daily-${d}`;
const TAG = ["cran", "pine", "candle", "frost"] as const;

const loaders: Record<Locale, () => Promise<{ items: QuizItem[] }>> = {
  en: () => import("./q/en"),
  es: () => import("./q/es"),
  pt: () => import("./q/pt"),
  tr: () => import("./q/tr"),
  fr: () => import("./q/fr"),
  de: () => import("./q/de"),
  it: () => import("./q/it"),
  pl: () => import("./q/pl"),
  nl: () => import("./q/nl"),
  sv: () => import("./q/sv"),
  ja: () => import("./q/ja"),
  ko: () => import("./q/ko"),
};

/** Today's five: a shuffled walk through every question, a new shuffle each lap, the same for everyone. */
export function dailyItems(day: string): number[] {
  const n = dailyNumber(day);
  const perLap = Math.floor(ITEM_COUNT / DAILY_N);
  const lap = Math.floor((n - 1) / perLap);
  const at = ((n - 1) % perLap + perLap) % perLap;
  const rnd = mulberry32(hashSeed(`xmasquiz-lap-${lap}`));
  const all = Array.from({ length: ITEM_COUNT }, (_, i) => i);
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [all[i], all[j]] = [all[j], all[i]];
  }
  return all.slice(at * DAILY_N, at * DAILY_N + DAILY_N);
}

function loadSeen(): number[] {
  try {
    const v = JSON.parse(localStorage.getItem(SEEN_KEY) ?? "[]") as unknown;
    return Array.isArray(v) ? (v.filter((x) => typeof x === "number") as number[]) : [];
  } catch {
    return [];
  }
}
function saveSeen(ids: number[]) {
  try {
    localStorage.setItem(SEEN_KEY, JSON.stringify([...ids, ...loadSeen()].slice(0, ITEM_COUNT - 25)));
  } catch {
    /* storage unavailable */
  }
}
const readDaily = (day: string) => {
  try {
    const raw = localStorage.getItem(dailyKeyOf(day));
    return raw ? (JSON.parse(raw) as { r: number; n: number; pts: number }) : null;
  } catch {
    return null;
  }
};
/** Days in a row with the daily done, counting today if it's done, else from yesterday. */
function dailyRun(): number {
  const d = new Date();
  if (!readDaily(todayKey(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (n < 400 && readDaily(todayKey(d))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}
/** The advent door: the day of December up to the 24th, else null (the plain "today's 5 questions"). */
const doorOf = (d = new Date()) => (d.getMonth() === 11 && d.getDate() <= 24 ? d.getDate() : null);
const toMidnight = () => {
  const n = new Date();
  const m = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1);
  return m.getTime() - n.getTime();
};

/** Time to the visitor's next midnight on 1 January, or null from 1 to 7 January (it's New Year). */
function toNewYear(now = new Date()): number | null {
  if (now.getMonth() === 0 && now.getDate() <= 7) return null;
  return Math.max(0, new Date(now.getFullYear() + 1, 0, 1).getTime() - now.getTime());
}
function NyClock({ locale }: { locale: Locale }) {
  const t = nyStrings[locale];
  const [ms, setMs] = useState<number | null | undefined>(undefined);
  useEffect(() => {
    const tick = () => setMs(toNewYear());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  if (ms === undefined) return null;
  if (ms === null || ms === 0) return <p className={s.nyClock}>{t.happy}</p>;
  const sec = Math.floor(ms / 1000);
  return (
    <p className={s.nyClock}>
      {t.midnightIn} <b>{t.left(Math.floor(sec / 86400), Math.floor(sec / 3600) % 24, Math.floor(sec / 60) % 60, sec % 60)}</b>
    </p>
  );
}

/* ---------- small drawn parts ---------- */
const Icon = ({ d, size = 22 }: { d: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);
const ICON = {
  play: "M7 4l13 8-13 8z",
  tv: "M3 5h18v12H3zM8 21h8M12 17v4",
  print: "M6 9V3h12v6M6 18H4v-7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7h-2M6 14h12v7H6z",
  phone: "M7 2h10v20H7zM11 18h2",
  people: "M8 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM16 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 19q5-6 10 0M11 19q5-6 10 0",
  menu: "M4 7h16M4 12h16M4 17h16",
  full: "M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5",
  exit: "M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5",
  check: "M5 12l5 5 9-10",
  x: "M6 6l12 12M18 6 6 18",
  next: "M9 5l7 7-7 7",
  bell: "M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0",
  up: "M12 19V5M6 11l6-6 6 6",
  down: "M12 5v14M6 13l6 6 6-6",
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  back: "M15 5l-7 7 7 7",
  share: "M12 3v12M7 8l5-5 5 5M5 14v6h14v-6",
};

/** A gift-tag answer: colour, pattern and the letter in the tag's hole, so colour is never the only cue. */
function TagBtn({ k, text, state, onClick, size = "m", disabled }: { k: number; text: string; state?: "right" | "wrong" | "dim" | "picked"; onClick?: () => void; size?: "s" | "m" | "l" | "xl"; disabled?: boolean }) {
  return (
    <button type="button" className={`${s.tag} ${s[TAG[k]]} ${s[`tag_${size}`]} ${state ? s[`st_${state}`] : ""}`} onClick={onClick} disabled={disabled}>
      <span className={s.hole}>{LETTERS[k]}</span>
      <span className={s.tagText}>{text}</span>
      {state === "right" && (
        <span className={s.mark} aria-hidden="true">
          <Icon d={ICON.check} size={20} />
        </span>
      )}
      {state === "wrong" && (
        <span className={`${s.mark} ${s.markWrong}`} aria-hidden="true">
          <Icon d={ICON.x} size={18} />
        </span>
      )}
    </button>
  );
}

/** This round's questions as baubles on a string. */
function BaubleString({ picks, cur, label }: { picks: (number | null)[]; cur: number; label: string }) {
  return (
    <div className={s.string} aria-label={label} role="img">
      {picks.map((p, i) => (
        <span key={i} className={s.knot}>
          <i className={p === 0 ? s.sRight : p !== null ? s.sWrong : i === cur ? s.sNow : s.sTodo} style={{ ["--c" as string]: ["#b8284a", "#f7c75a", "#a8dcec", "#f4f8f7", "#e86a8a", "#3fa37a"][i % 6] }} />
        </span>
      ))}
    </div>
  );
}

function Snowball({ mult, label }: { mult: number; label: string }) {
  return (
    <div className={s.snow}>
      <span className={s.snowBox} aria-hidden="true">
        <i className={s.snowBall} style={{ ["--k" as string]: String([0.42, 0.55, 0.68, 0.82, 1][mult - 1] ?? 1) }} />
      </span>
      <span className={s.snowTxt}>
        <b>×{mult}</b>
        <small>{label}</small>
      </span>
    </div>
  );
}

function Candle({ frac }: { frac: number }) {
  return (
    <div className={s.candle} role="img" aria-hidden="true" style={{ ["--f" as string]: String(Math.max(0, Math.min(1, frac))) }}>
      <span className={s.wax} />
      <span className={s.flame} />
    </div>
  );
}

/** The join code as a QR code, drawn once the little library is in (only on the big screen's lobby). */
function JoinQr({ url }: { url: string }) {
  const [cells, setCells] = useState<boolean[][] | null>(null);
  useEffect(() => {
    let live = true;
    void import("qrcode-generator").then((m) => {
      const qr = m.default(0, "M");
      qr.addData(url);
      qr.make();
      const n = qr.getModuleCount();
      const out = Array.from({ length: n }, (_, y) => Array.from({ length: n }, (_, x) => qr.isDark(y, x)));
      if (live) setCells(out);
    });
    return () => {
      live = false;
    };
  }, [url]);
  if (!cells) return <span className={`${s.qr} gl-shimmer`} aria-hidden="true" />;
  const n = cells.length;
  return (
    <svg className={s.qr} viewBox={`-2 -2 ${n + 4} ${n + 4}`} role="img" aria-label="QR">
      <rect x={-2} y={-2} width={n + 4} height={n + 4} rx={1.5} fill="#fff" />
      <path
        fill="#0d2a2e"
        d={cells.map((row, y) => row.map((on, x) => (on ? `M${x} ${y}h1.02v1.02h-1.02z` : "")).join("")).join("")}
      />
    </svg>
  );
}

const AVATAR = ["#e86a8a", "#f7c75a", "#a8dcec", "#3fa37a", "#c99bf0", "#ff9f68", "#8fb6ff", "#f4f8f7"];
const Face = ({ name, i, big }: { name: string; i: number; big?: boolean }) => (
  <span className={`${s.face} ${big ? s.faceBig : ""}`} style={{ background: AVATAR[i % 8] }} aria-hidden="true">
    {(name.trim()[0] ?? "?").toUpperCase()}
  </span>
);

export function XmasQuiz({ locale, pack: fixedPack }: { locale: Locale; pack?: Pack }) {
  /** The New Year's Eve Quiz (its own page): only the New Year pack, no tree or advent door, its own lines. */
  const ny = fixedPack === "newyear";
  const t = xqStrings[locale];
  const u = xqUi[locale];
  const cz = COZY[locale];
  const embedded = !!useEmbed();
  const title = ny ? t.kicker.newyear : gameName("xmasquiz", locale);
  const [items, setItems] = useState<QuizItem[] | null>(null);
  const [mode, setMode] = useState<Mode | null>(null);
  const [pack, setPack] = useState<PackChoice>(fixedPack ?? "mix");
  const [count, setCount] = useState(10);
  const [clock, setClock] = useState(true);
  const clockRef = useRef(true);
  clockRef.current = clock;
  const [settingsOn, setSettingsOn] = useState(false);
  const [hostPick, setHostPick] = useState(false);
  const [g, setG] = useState<Local | null>(null);
  const [done, setDone] = useState<Done | null>(null);
  const [left, setLeft] = useState(LIMIT);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [tree, setTree] = useState(0);
  const [dailyDone, setDailyDone] = useState(false);
  const [run, setRun] = useState(0);
  const [now, setNow] = useState(() => Date.now());
  const [reminded, setReminded] = useState(false);
  const [shared, setShared] = useState(false);
  const [peek, setPeek] = useState(false);
  // teams with no phones: the host reads aloud from this screen and keeps the score here
  const [tq, setTq] = useState<{ qs: number[]; orders: number[][]; i: number; shown: boolean } | null>(null);
  const [teams, setTeams] = useState<Team[]>([]);
  // the printed sheet
  const [sheet, setSheet] = useState<{ qs: number[]; orders: number[][]; answers: boolean } | null>(null);
  const [onlineEnd, setOnlineEnd] = useState<EndCard | null>(null);
  /** This screen made a Host for a group table (the big screen), from the moment it asked for one. */
  const [hosting, setHosting] = useState(false);
  const deadline = useRef(0);
  const askedAt = useRef(0);
  const boxRef = useRef<HTMLDivElement | null>(null);
  const full = useFull();
  const { touch } = useSideways();
  const fullH = useFullHeight(boxRef, full);
  const sideH = useSideHeight(boxRef, full);

  useEffect(() => {
    let live = true;
    void loaders[locale]().then((m) => live && setItems(m.items));
    return () => {
      live = false;
    };
  }, [locale]);

  // the settings people picked last time
  useEffect(() => {
    try {
      const v = JSON.parse(localStorage.getItem(SET_KEY) ?? "null") as { p?: string; n?: number; c?: boolean } | null;
      if (v) {
        if (!fixedPack && v.p && (v.p === "mix" || (PACKS as string[]).includes(v.p))) setPack(v.p as PackChoice);
        if (v.n === 10 || v.n === 15 || v.n === 20) setCount(v.n);
        if (typeof v.c === "boolean") setClock(v.c);
      }
    } catch {
      /* storage unavailable */
    }
  }, [fixedPack]);
  useEffect(() => {
    try {
      localStorage.setItem(SET_KEY, JSON.stringify({ p: fixedPack ? undefined : pack, n: count, c: clock }));
    } catch {
      /* storage unavailable */
    }
  }, [pack, count, clock, fixedPack]);

  const table = useTable({ game: "xmasquiz", locale });
  const online = mode === "online";

  useEffect(() => {
    setProfile(loadProfile());
    setTree(loadTree().length);
    setDailyDone(!!readDaily(todayKey()));
    setRun(dailyRun());
    const q = new URLSearchParams(window.location.search);
    const code = q.get("table");
    if (code) {
      setMode("online");
      void table.join(code.toUpperCase());
    } else if (peekPlayLink()) {
      // a Friends page link (?play=invite): the online card takes it from here
      setMode("online");
    } else if (window.location.hash === "#host") {
      // the Christmas page's "Read the quiz aloud" button: straight to the teams screen
      window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
      startTeams();
    } else if (!ny && takeDailyLink()) {
      startDaily();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // the clock for "new questions in …" lines
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(id);
  }, []);

  const packName = (p: PackChoice) => t.packs[p].name;
  const inTime = useMemo(() => {
    void now;
    const ms = toMidnight();
    return u.hours(Math.floor(ms / 3600000), Math.floor(ms / 60000) % 60);
  }, [now, u]);

  /* ---------------- play alone and the daily ---------------- */
  const begin = useCallback(
    (daily: string | null, as?: PackChoice) => {
      unlock();
      xqSfx.tap();
      const qs = daily ? dailyItems(daily) : pickQuestions(as ?? pack, count, Math.random, loadSeen());
      if (!daily) saveSeen(qs);
      const rnd = daily ? mulberry32(hashSeed(`xmasquiz-order-${daily}`)) : Math.random;
      setG({ qs, orders: qs.map(() => answerOrder(rnd)), i: 0, phase: "ask", picks: qs.map(() => null), gained: qs.map(() => 0), took: qs.map(() => 0), daily, mult: 1, best: 1, pack: as ?? pack });
      deadline.current = Date.now() + LIMIT * 1000;
      askedAt.current = Date.now();
      setLeft(LIMIT);
      setDone(null);
      setPeek(false);
      setShared(false);
      setReminded(false);
      setHostPick(false);
      setSettingsOn(false);
      setTq(null);
      setSheet(null);
      if (online) table.leave();
      setMode(daily ? "daily" : "solo");
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [pack, count, online],
  );
  const startSolo = () => begin(null);
  function startDaily() {
    begin(todayKey());
  }

  const answer = useCallback((opt: number) => {
    setG((cur) => {
      if (!cur || cur.phase !== "ask" || cur.picks[cur.i] !== null) return cur;
      const right = opt === 0;
      const secs = clockRef.current || cur.daily ? Math.max(0, (deadline.current - Date.now()) / 1000) : 0;
      const mult = right ? Math.min(5, cur.mult) : 1;
      const pts = points(right, secs, LIMIT) * mult;
      const picks = cur.picks.slice();
      picks[cur.i] = opt;
      const gained = cur.gained.slice();
      gained[cur.i] = pts;
      const took = cur.took.slice();
      took[cur.i] = Math.max(0, (Date.now() - askedAt.current) / 1000);
      if (right) {
        xqSfx.right(mult);
        haptic(15);
      } else {
        xqSfx.wrong();
        haptic([10, 30, 10]);
      }
      return { ...cur, picks, gained, took, phase: "reveal", mult: right ? Math.min(5, cur.mult + 1) : 1, best: Math.max(cur.best, right ? mult : 1) };
    });
  }, []);

  // how far a round got (Admin › Games › Christmas Quiz › Modes shows where quitters stopped)
  useEffect(() => {
    if (g && !done) visitStage("xmasquiz", `q${g.i + 1}/${g.qs.length}`);
  }, [g?.i, g?.qs.length, g, done]);

  // the candle burns down
  useEffect(() => {
    if (!g || g.phase !== "ask" || done || (!clock && !g.daily)) return;
    const id = setInterval(() => {
      const secs = (deadline.current - Date.now()) / 1000;
      setLeft(Math.max(0, secs));
      if (secs <= 0) answer(-1);
    }, 100);
    return () => clearInterval(id);
  }, [g?.phase, g?.i, answer, g, clock, done]);

  const finish = (cur: Local) => {
    const right = cur.picks.filter((p) => p === 0).length;
    const n = cur.qs.length;
    const pts = cur.gained.reduce((a, b) => a + b, 0);
    const first = cur.daily ? !readDaily(cur.daily) : true;
    recordGame(profile ?? loadProfile(), {
      won: right / n >= 0.4,
      score: pts,
      difficulty: cur.daily ? "xmasquiz-daily" : "xmasquiz-solo",
      daily: cur.daily && first ? cur.daily : null,
      practice: (!!cur.daily && !first) || (!cur.daily && !clockRef.current),
    });
    if (cur.daily && first) {
      try {
        localStorage.setItem(dailyKeyOf(cur.daily), JSON.stringify({ r: right, n, pts }));
      } catch {
        /* storage unavailable */
      }
      setDailyDone(true);
      setRun(dailyRun());
    }
    setProfile(loadProfile());
    const fresh = ny ? 0 : hangBaubles(cur.qs.filter((q, k) => cur.picks[k] === 0));
    setTree(loadTree().length);
    const times = cur.took.filter((_, k) => cur.picks[k] === 0);
    xqSfx.end();
    setDone({ right, n, pts, best: cur.best, fast: times.length ? Math.min(...times) : null, fresh, picks: cur.picks, pack: cur.pack, daily: cur.daily });
  };

  const next = () => {
    if (!g) return;
    unlock();
    xqSfx.tap();
    if (g.i + 1 >= g.qs.length) {
      finish(g);
      return;
    }
    setG({ ...g, i: g.i + 1, phase: "ask" });
    deadline.current = Date.now() + LIMIT * 1000;
    askedAt.current = Date.now();
    setLeft(LIMIT);
  };

  // keys A B C D answer, Enter goes on
  useEffect(() => {
    if (!g || done || peek || (mode !== "solo" && mode !== "daily")) return;
    const h = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.metaKey || e.ctrlKey || e.altKey) return;
      const k = "abcd".indexOf(e.key.toLowerCase());
      if (g.phase === "ask" && k >= 0) answer(g.orders[g.i][k]);
      else if (g.phase === "reveal" && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        next();
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [g, done, peek, mode, answer]);

  /* ---------------- host for a group ---------------- */
  function startTeams() {
    unlock();
    const qs = pickQuestions(pack, count, Math.random, loadSeen());
    saveSeen(qs);
    setTq({ qs, orders: qs.map(() => answerOrder(Math.random)), i: 0, shown: false });
    setTeams(u.teamNames.slice(0, 3).map((name) => ({ name, pts: 0 })));
    setHostPick(false);
    setG(null);
    setDone(null);
    setPeek(false);
    setMode("teams");
  }
  const teamsFinished = useRef(false);
  const teamsDone = () => {
    if (teamsFinished.current) return;
    teamsFinished.current = true;
    recordGame(profile ?? loadProfile(), { won: true, score: count * 10, difficulty: "xmasquiz-host", daily: null, practice: true });
    setProfile(loadProfile());
  };
  function startPhones() {
    unlock();
    setHostPick(false);
    setG(null);
    setDone(null);
    setPeek(false);
    setOnlineEnd(null);
    setHosting(true);
    setMode("online");
    void table.invite(PHONES + 1, { pack: fixedPack ?? pack, rounds: String(count), host: "1" });
  }
  function startPrint() {
    const qs = pickQuestions(pack, count, Math.random, []);
    setSheet({ qs, orders: qs.map(() => answerOrder(Math.random)), answers: true });
    setHostPick(false);
    setG(null);
    setDone(null);
    setPeek(false);
    setMode("print");
    recordGame(profile ?? loadProfile(), { won: true, score: count * 10, difficulty: "xmasquiz-host", daily: null, practice: true });
  }
  const printNow = () => {
    const root = document.documentElement;
    root.setAttribute("data-gl-print", "");
    window.addEventListener("afterprint", () => root.removeAttribute("data-gl-print"), { once: true });
    window.print();
  };

  const toMenu = () => {
    if (online) table.leave();
    setMode(null);
    setG(null);
    setDone(null);
    setTq(null);
    setSheet(null);
    setPeek(false);
    setHostPick(false);
    setOnlineEnd(null);
    setHosting(false);
    teamsFinished.current = false;
  };

  /* ---------------- online: the big screen and the players' phones ---------------- */
  type OV = {
    qs: number[];
    orders: number[][];
    i: number;
    phase: "ask" | "reveal";
    mine: (number | null)[];
    all: (number | null)[][];
    answered: boolean[];
    score: number[];
    gained: number[][];
    ready: boolean[];
    done: boolean;
    hostSeat?: number;
  };
  const view = table.view;
  const hosted = online && view?.options?.host === "1";
  const iHost = (hosted && view?.you === 0) || (online && hosting && !view);
  const round = useOnlineRound({
    table,
    locale,
    game: "xmasquiz",
    active: online,
    profile,
    setProfile: (p) => setProfile(p),
    setEnd: setOnlineEnd,
    say: () => {},
    sounds: { won: () => xqSfx.end(), lost: () => xqSfx.wrong() },
    narrate: false,
    together: iHost,
  });
  const ov = online && table.phase === "live" ? (view?.g as OV | undefined) : undefined;
  const lastRev = useRef("");
  useEffect(() => {
    if (!ov || ov.phase !== "reveal" || !view || iHost) return;
    const key = `${view.code}:${view.round}:${ov.i}`;
    if (key === lastRev.current) return;
    lastRev.current = key;
    if (ov.mine[ov.i] === 0) xqSfx.right();
    else xqSfx.wrong();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ov?.phase, ov?.i, view?.round]);
  // the online clock: the table's turn clock, shown as the candle
  const [oleft, setOleft] = useState(1);
  useEffect(() => {
    if (!ov || ov.phase !== "ask") return;
    const start = Date.now();
    const id = setInterval(() => setOleft(Math.max(0, 1 - (Date.now() - start) / 25000)), 200);
    setOleft(1);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ov?.i, ov?.phase]);
  // a player's right answers hang baubles too
  const hungFor = useRef("");
  useEffect(() => {
    if (!ov?.done || !view || iHost || ny) return;
    const key = `${view.code}:${view.round}`;
    if (hungFor.current === key) return;
    hungFor.current = key;
    hangBaubles(ov.qs.filter((q, k) => ov.mine[k] === 0));
    setTree(loadTree().length);
  }, [ov?.done, view, iHost, ny, ov]);
  // the big screen chimes when someone joins
  const people = view ? view.seats.filter((p, i) => p && i !== 0).length : 0;
  const lastPeople = useRef(0);
  useEffect(() => {
    if (iHost && people > lastPeople.current) xqSfx.join();
    lastPeople.current = people;
  }, [people, iHost]);

  const nameAt = (k: number) => {
    const p = view?.seats[k];
    return p ? (p.bot ? round.nameOf(k) : p.name) : "";
  };

  /* ---------------- drawing ---------------- */
  const fullBtn = (
    <button type="button" className={s.rb} aria-label={full ? cz.exitFull : cz.full} aria-pressed={full} onClick={() => toggleFull(full, touch)}>
      <Icon d={full ? ICON.exit : ICON.full} size={20} />
    </button>
  );
  const tools = (
    <div className={s.tools}>
      {full && <DndEye locale={locale} className={s.rb} />}
      <AudioMenu locale={locale} className={s.rb} noMusic />
      {fullBtn}
      <span data-player-tools="" className={s.slot} />
    </div>
  );
  const menuBtn = (onClick: () => void) => (
    <div className={s.menuCorner}>
      <button type="button" className={s.rb} aria-label={u.menu} onClick={onClick}>
        <Icon d={ICON.menu} size={20} />
      </button>
    </div>
  );

  const milestone = (n: number) => {
    const m = nextMilestone(n);
    return m.kind === "full" ? u.treeFull : m.kind === "lights" ? u.toLights(m.left) : m.kind === "garland" ? u.toGarland(m.left) : u.toStar(m.left);
  };
  const door = doorOf();
  const choice = (icon: string, head: string, sub: string, onClick: () => void, primary = false, play = false) => (
    <button type="button" className={`${s.choice} ${primary ? s.choiceMain : ""}`} onClick={onClick} {...(play ? { "data-gl-play": "" } : {})}>
      <span className={s.choiceIcon}>
        <Icon d={icon} size={26} />
      </span>
      <span className={s.choiceTxt}>
        <b>{head}</b>
        <span>{sub}</span>
      </span>
    </button>
  );

  const startScreen = (asPeek: boolean) => (
    <div className={`${s.start} ${asPeek ? s.peekLayer : ""}`} data-gl-menu="">
      {tools}
      {asPeek && (
        <div className={s.closeCorner}>
          <MenuClose locale={locale} onClose={() => setPeek(false)} className={s.rb} />
        </div>
      )}
      <div className={s.startGrid}>
        {!ny && (
          <div className={s.treeCol}>
            <Tree count={tree} label={u.treeTitle(tree)} className={s.treeBig} />
            <p className={s.treeHead}>{u.treeTitle(tree)}</p>
            <p className={s.treeLine}>
              {tree < SLOTS && `${u.treeHint} `}
              {milestone(tree)}
            </p>
          </div>
        )}
        <div className={s.startMain}>
          <h2 className={s.title}>{title}</h2>
          {ny ? <NyClock locale={locale} /> : null}
          <p className={s.lead}>{ny ? nyStrings[locale].introSolo : u.lead}</p>
          <div className={s.choices}>
            {choice(ICON.play, u.playNow, u.playNowSub(count), startSolo, true, true)}
            {choice(ICON.tv, u.hostGroup, u.hostGroupSub, () => setHostPick(true))}
            {choice(ICON.print, u.printQs, u.printSub, startPrint)}
          </div>
          {!ny && (
            <div className={s.door}>
              <span className={s.doorTile} aria-hidden="true">
                <b>{door ?? dailyNumber()}</b>
              </span>
              <span className={s.doorTxt}>
                <b>{door ? u.door(door) : u.doorPlain}</b>
                <span>{dailyDone ? u.doorDone(inTime) : `${u.doorSub}${run > 1 ? ` ${u.run(run)}` : ""}`}</span>
              </span>
              {!dailyDone && (
                <button type="button" className={s.link} onClick={startDaily}>
                  {u.doorOpen}
                </button>
              )}
            </div>
          )}
          <p className={s.setLine}>
            {u.settingsLine(packName(fixedPack ?? pack), count, clock)}{" "}
            <button type="button" className={s.link} onClick={() => setSettingsOn(true)}>
              {u.change}
            </button>
          </p>
        </div>
      </div>
      {!ny && (
        <div className={s.treeFoot}>
          <Tree count={tree} label={u.treeTitle(tree)} className={s.treeSmall} />
          <span>
            <b>{u.treeTitle(tree)}</b>
            <span>{milestone(tree)}</span>
          </span>
        </div>
      )}
    </div>
  );

  const settingsSheet = settingsOn && (
    <div className={s.scrim} onClick={() => setSettingsOn(false)}>
      <div className={s.sheet} role="dialog" aria-label={u.settings} onClick={(e) => e.stopPropagation()}>
        <h3>{u.settings}</h3>
        {!fixedPack && (
          <>
            <span className={s.group}>{t.packTitle}</span>
            <div className={s.row}>
              {(["mix", ...PACKS] as PackChoice[]).map((p) => (
                <button key={p} type="button" className={`${s.chip} ${pack === p ? s.chipOn : ""}`} aria-pressed={pack === p} onClick={() => setPack(p)}>
                  {packName(p)}
                </button>
              ))}
            </div>
          </>
        )}
        <span className={s.group}>{t.countTitle}</span>
        <div className={s.row}>
          {[10, 15, 20].map((n) => (
            <button key={n} type="button" className={`${s.chip} ${count === n ? s.chipOn : ""}`} aria-pressed={count === n} onClick={() => setCount(n)}>
              {n}
            </button>
          ))}
        </div>
        <span className={s.group}>{t.clockTitle}</span>
        <div className={s.row}>
          {[true, false].map((c) => (
            <button key={String(c)} type="button" className={`${s.chip} ${clock === c ? s.chipOn : ""}`} aria-pressed={clock === c} onClick={() => setClock(c)}>
              {c ? t.clockOn : t.clockOff}
            </button>
          ))}
        </div>
        <button type="button" className={s.go} onClick={() => setSettingsOn(false)}>
          {u.done}
        </button>
      </div>
    </div>
  );

  const hostPickSheet = hostPick && (
    <div className={s.scrim} onClick={() => setHostPick(false)}>
      <div className={s.sheet} role="dialog" aria-label={u.hostGroup} onClick={(e) => e.stopPropagation()}>
        <h3>{u.howHost}</h3>
        <div className={s.choices}>
          {table.available !== false && !embedded && choice(ICON.phone, u.hostPhones, u.hostPhonesSub(PHONES), startPhones, true)}
          {choice(ICON.people, u.hostTeams, u.hostTeamsSub, startTeams)}
        </div>
        <button type="button" className={s.ghost} onClick={() => setHostPick(false)}>
          {u.back}
        </button>
      </div>
    </div>
  );

  let body: React.ReactNode = null;
  if (!items) {
    body = <div data-gl-wait="" style={{ minHeight: 480 }} />;
  } else if (mode === "print" && sheet) {
    body = (
      <div className={s.printView}>
        {menuBtn(toMenu)}
        {tools}
        <div className={s.printBar}>
          <button type="button" className={s.go} onClick={printNow}>
            <Icon d={ICON.print} size={20} /> {u.printNow}
          </button>
          <button type="button" className={s.ghost} onClick={() => setSheet({ ...sheet, answers: !sheet.answers })}>
            {sheet.answers ? u.hideAnswers : u.showAnswers}
          </button>
          <button type="button" className={s.ghost} onClick={startPrint}>
            {u.newSet}
          </button>
        </div>
        <PrintSheet items={items} sheet={sheet} title={title} line={u.printLine(packName(fixedPack ?? pack), sheet.qs.length)} />
        {createPortal(
          <div className={s.printOnly} data-gl-print-me="">
            <PrintSheet items={items} sheet={sheet} title={title} line={u.printLine(packName(fixedPack ?? pack), sheet.qs.length)} />
          </div>,
          document.body,
        )}
      </div>
    );
  } else if (mode === "teams" && tq) {
    const id = tq.qs[tq.i];
    const it = items[id];
    const last = tq.i + 1 >= tq.qs.length;
    body = (
      <div className={s.teams}>
        {menuBtn(() => setPeek(true))}
        {tools}
        <p className={s.kick}>{u.teamsKicker(tq.i + 1, tq.qs.length)}</p>
        <div className={s.teamsGrid}>
          <div className={s.teamsQ}>
            <QuestionText it={it} id={id} emojiAsk={t.emojiAsk} cls={s.qTv} />
            <div className={s.tags2}>
              {tq.orders[tq.i].map((o, k) => (
                <TagBtn key={k} k={k} text={it[1 + o] as string} size="l" state={tq.shown ? (o === 0 ? "right" : "dim") : undefined} disabled />
              ))}
            </div>
            {tq.shown && it[5] && <Fact title={t.fact} text={it[5]} />}
            <div className={s.btnRow}>
              {tq.shown ? (
                <button
                  type="button"
                  className={s.go}
                  onClick={() => {
                    xqSfx.tap();
                    if (last) teamsDone();
                    setTq(last ? { ...tq, shown: false, i: 0, qs: pickQuestions(pack, count, Math.random, loadSeen()) } : { ...tq, i: tq.i + 1, shown: false });
                  }}
                >
                  {last ? u.oneMore : t.next}
                </button>
              ) : (
                <button type="button" className={s.go} onClick={() => { xqSfx.right(); setTq({ ...tq, shown: true }); }}>
                  {t.showAnswer}
                </button>
              )}
              {tq.shown && (
                <button type="button" className={s.ghost} onClick={() => setTq({ ...tq, shown: false })}>
                  {u.hideAnswer}
                </button>
              )}
            </div>
          </div>
          <div className={s.teamCol}>
            <b className={s.colHead}>{t.scoreboard}</b>
            {teams.map((tm, k) => (
              <div key={k} className={s.team}>
                <b className={s.teamName}>{tm.name}</b>
                <b className={s.teamPts}>{tm.pts}</b>
                <button type="button" className={s.roundGhost} aria-label={u.takePoint(tm.name)} onClick={() => setTeams(teams.map((x, j) => (j === k ? { ...x, pts: Math.max(0, x.pts - 1) } : x)))}>
                  <Icon d={ICON.minus} />
                </button>
                <button type="button" className={s.roundGo} aria-label={u.givePoint(tm.name)} onClick={() => { xqSfx.tap(); setTeams(teams.map((x, j) => (j === k ? { ...x, pts: x.pts + 1 } : x))); }}>
                  <Icon d={ICON.plus} />
                </button>
              </div>
            ))}
            {teams.length < u.teamNames.length && (
              <button type="button" className={s.link} onClick={() => setTeams([...teams, { name: u.teamNames[teams.length], pts: 0 }])}>
                {u.addTeam}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  } else if (online) {
    body = onlineBody();
  } else if (done) {
    body = endScreen(done);
  } else if (g) {
    body = playScreen(g);
  } else {
    body = startScreen(false);
  }

  function playScreen(cur: Local) {
    if (!items) return null;
    const id = cur.qs[cur.i];
    const it = items[id];
    const reveal = cur.phase === "reveal";
    const pick = cur.picks[cur.i];
    const pts = cur.gained.reduce((a, b) => a + b, 0);
    const timed = clock || !!cur.daily;
    const showMult = reveal ? (pick === 0 ? Math.max(1, cur.mult - 1) : 1) : cur.mult;
    return (
      <div className={s.play}>
        {menuBtn(() => setPeek(true))}
        {tools}
        <div className={s.stringRow}>
          <BaubleString picks={cur.picks} cur={cur.i} label={t.qOf(cur.i + 1, cur.qs.length)} />
        </div>
        <div className={s.hud}>
          <Snowball mult={showMult} label={u.snowball} />
          <span className={s.qOf}>
            {t.kicker[packOf(id)]}, {t.qOf(cur.i + 1, cur.qs.length).toLowerCase()}
          </span>
          <span className={s.pts}>
            <b>{pts}</b>
            <small>{t.points}</small>
          </span>
        </div>
        {reveal ? (
          <div className={s.verdict} aria-live="polite">
            {pick === 0 ? (
              <>
                <b className={s.plus}>+{cur.gained[cur.i]}</b>
                <span>
                  {timed ? u.rightIn(cur.took[cur.i].toFixed(1)) : t.right} {showMult > 1 ? u.snowballUp(showMult) : ""}
                </span>
              </>
            ) : (
              <>
                <b className={s.miss}>{pick === -1 ? t.timeUp : t.wrong}</b>
                <span>{t.answerWas(it[1])}</span>
              </>
            )}
          </div>
        ) : (
          <>
            <QuestionText it={it} id={id} emojiAsk={t.emojiAsk} cls={s.q} />
            {timed && (
              <div className={s.candleRow}>
                <Candle frac={left / LIMIT} />
              </div>
            )}
          </>
        )}
        <div className={`${s.tags} ${reveal ? s.tagsReveal : ""}`}>
          {cur.orders[cur.i].map((o, k) => (
            <TagBtn
              key={k}
              k={k}
              text={it[1 + o] as string}
              size={reveal ? "s" : "m"}
              state={reveal ? (o === 0 ? "right" : o === pick ? "wrong" : "dim") : undefined}
              onClick={reveal ? undefined : () => answer(o)}
              disabled={reveal}
            />
          ))}
        </div>
        {reveal && it[5] && <Fact title={t.fact} text={it[5]} />}
        {reveal && (
          <button type="button" className={`${s.go} ${s.nextBtn}`} onClick={next} autoFocus>
            {cur.i + 1 >= cur.qs.length ? t.seeEnd : t.next} <Icon d={ICON.next} size={22} />
          </button>
        )}
        {!reveal && !touch && <p className={s.keys}>{u.keys}</p>}
      </div>
    );
  }

  function endScreen(d: Done) {
    const other = (PACKS.filter((p) => p !== d.pack)[Math.floor((tree + d.right) % (PACKS.length - 1))] ?? "movies") as Pack;
    const share = async () => {
      const text = d.daily ? t.share(dailyNumber(d.daily), d.right, d.n) : u.shareText(d.right, d.n);
      const url = window.location.origin + window.location.pathname;
      try {
        if (navigator.share) await navigator.share({ text, url });
        else {
          await navigator.clipboard.writeText(`${text} ${url}`);
          setShared(true);
        }
      } catch {
        /* closed */
      }
    };
    return (
      <div className={s.end}>
        {menuBtn(toMenu)}
        {tools}
        <div className={s.startGrid}>
          {!ny && (
            <div className={s.treeCol}>
              <Tree count={tree} fresh={d.fresh} label={u.treeTitle(tree)} className={s.treeBig} />
              <p className={s.treeHead}>{d.fresh > 0 ? u.newBaubles(d.fresh) : u.treeTitle(tree)}</p>
              <p className={s.treeLine}>
                {u.treeTitle(tree)}. {milestone(tree)}
              </p>
            </div>
          )}
          <div className={s.startMain}>
            <p className={s.kick}>{u.doneKicker(d.daily ? u.doorPlain : packName(d.pack))}</p>
            <h2 className={s.big}>{u.outOf(d.right, d.n)}</h2>
            <p className={s.lead}>{t.bands[d.right / d.n >= 0.9 ? "top" : d.right / d.n >= 0.7 ? "good" : d.right / d.n >= 0.4 ? "mid" : "low"]}</p>
            <div className={s.endString}>
              <BaubleString picks={d.picks} cur={-1} label={u.outOf(d.right, d.n)} />
            </div>
            <div className={s.stats}>
              <span>
                <b>{d.pts.toLocaleString(locale)}</b>
                <small>{t.points}</small>
              </span>
              <span>
                <b>×{d.best}</b>
                <small>{u.biggest}</small>
              </span>
              <span>
                <b>{d.fast === null ? "–" : `${d.fast.toFixed(1)} s`}</b>
                <small>{u.fastest}</small>
              </span>
            </div>
            <div className={s.endBtns}>
              <button type="button" className={s.go} onClick={startSolo} autoFocus>
                {u.oneMore}
              </button>
              {!fixedPack && (
                <button
                  type="button"
                  className={s.ghost}
                  onClick={() => {
                    setPack(other);
                    begin(null, other);
                  }}
                >
                  {u.tryPack(packName(other))}
                </button>
              )}
            </div>
            {!ny && (
              <p className={s.after}>
                <Icon d={ICON.bell} size={18} />
                <span>{u.newIn(inTime)}</span>
                {!embedded && typeof Notification !== "undefined" && Notification.permission !== "denied" && (
                  <button
                    type="button"
                    className={s.link}
                    disabled={reminded}
                    onClick={async () => {
                      const r = await enablePush(locale, window.location.pathname + "#daily").catch(() => "off");
                      if (r === "on") setReminded(true);
                    }}
                  >
                    {reminded ? u.reminded : u.remindMe}
                  </button>
                )}
                <span className={s.spacer} />
                <button type="button" className={s.link} onClick={share}>
                  <Icon d={ICON.share} size={16} /> {shared ? u.shared : u.shareScore}
                </button>
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  function onlineBody() {
    if (!items) return null;
    // the big screen's lobby (our own table, waiting for players)
    if (iHost && table.phase !== "live") {
      const seated = view ? view.seats.map((p, i) => (p && i !== 0 ? { name: p.name, i } : null)).filter((x): x is { name: string; i: number } => !!x) : [];
      return (
        <div className={s.lobby}>
          {menuBtn(toMenu)}
          {tools}
          <div className={s.lobbyGrid}>
            <div className={s.lobbyJoin}>
              <h2 className={s.title}>{u.joinTitle}</h2>
              <p className={s.lead}>{u.joinHow(headerCodeWords[locale])}</p>
              <div className={s.codeRow}>
                {table.inviteUrl ? <JoinQr url={table.inviteUrl} /> : <span className={`${s.qr} gl-shimmer`} aria-hidden="true" />}
                <span className={s.codeBox}>
                  <small>{u.code}</small>
                  <b>{table.code ? `${table.code.slice(0, 3)} ${table.code.slice(3)}` : "··· ···"}</b>
                </span>
              </div>
            </div>
            <div className={s.lobbyPeople}>
              <b className={s.colHead}>{seated.length ? u.playersIn(seated.length) : u.waitingPlayers}</b>
              <div className={s.chips}>
                {seated.map((p) => (
                  <span key={p.i} className={s.person}>
                    <Face name={p.name} i={p.i} />
                    <b>{p.name}</b>
                  </span>
                ))}
              </div>
              <span className={s.small}>{u.roomFor(PHONES)}</span>
            </div>
          </div>
          <div className={s.lobbyFoot}>
            <span className={s.setLine}>
              {u.settingsLine(packName(fixedPack ?? pack), count, true)}
            </span>
            <button type="button" className={s.go} disabled={!seated.length} onClick={() => table.start(false)} data-gl-play="">
              {u.startQuiz}
            </button>
          </div>
        </div>
      );
    }
    // a player waiting at a hosted table
    if (hosted && !iHost && view && view.status === "waiting") {
      const me = view.seats[view.you];
      return (
        <div className={s.phoneWait}>
          {tools}
          <Face name={me?.name ?? "?"} i={view.you} big />
          <h2 className={s.title}>{u.youreIn(me?.name ?? "")}</h2>
          <p className={s.lead}>{u.watchScreen}</p>
          <p className={s.waitLine}>{u.waitingHost}</p>
        </div>
      );
    }
    if (!ov || !view) return <div className={s.olHold}>{tools}</div>;
    const id = ov.qs[ov.i];
    const it = items[id];
    const reveal = ov.phase === "reveal" || ov.done;
    const players = view.seats.map((_, k) => k).filter((k) => !hosted || k !== 0);
    const ranked = players.slice().sort((a, b) => ov.score[b] - ov.score[a]);
    const answered = players.filter((k) => ov.answered[k]).length;
    const gotIt = players.filter((k) => ov.all[k]?.[ov.i] === 0).length;
    const end = ov.done && view.status === "over";

    // the big screen
    if (iHost) {
      if (end) {
        return (
          <div className={s.tv}>
            {menuBtn(toMenu)}
            {tools}
            <h2 className={s.big}>{u.wins(nameAt(ranked[0]))}</h2>
            <p className={s.kick}>{u.finalScores}</p>
            <Board ranked={ranked} ov={ov} nameAt={nameAt} last={-1} />
            <div className={s.btnRow}>
              {onlineEnd?.primary && (
                <button type="button" className={s.go} onClick={onlineEnd.primary.onClick}>
                  {onlineEnd.primary.label}
                </button>
              )}
              <button type="button" className={s.ghost} onClick={toMenu}>
                {u.back}
              </button>
            </div>
          </div>
        );
      }
      return (
        <div className={s.tv}>
          {menuBtn(toMenu)}
          {tools}
          <div className={s.tvTop}>
            <span>{t.qOf(ov.i + 1, ov.qs.length)}</span>
            {!reveal && <Candle frac={oleft} />}
            {!reveal && <b>{Math.ceil(oleft * 25)}</b>}
          </div>
          {!reveal ? (
            <>
              <QuestionText it={it} id={id} emojiAsk={t.emojiAsk} cls={s.qTv} />
              <div className={s.tags2}>
                {ov.orders[ov.i].map((o, k) => (
                  <TagBtn key={k} k={k} text={it[1 + o] as string} size="xl" disabled />
                ))}
              </div>
              <div className={s.tvFoot}>
                <b>{u.answeredOf(answered, players.length)}</b>
                <span className={s.faces}>
                  {players.map((k) => (
                    <span key={k} className={s.faceWrap}>
                      <Face name={nameAt(k)} i={k} />
                      {ov.answered[k] && (
                        <i className={s.tick}>
                          <Icon d={ICON.check} size={12} />
                        </i>
                      )}
                    </span>
                  ))}
                </span>
                <span className={s.spacer} />
                <button type="button" className={s.ghost} onClick={() => table.send({ t: "move", m: { show: true } })}>
                  {u.showNow}
                </button>
              </div>
            </>
          ) : (
            <div className={s.tvReveal}>
              <div className={s.tvRevealLeft}>
                <TagBtn k={ov.orders[ov.i].indexOf(0)} text={it[1] as string} size="xl" state="right" disabled />
                <b className={s.gotIt}>{u.gotIt(gotIt, players.length)}</b>
                {it[5] && <Fact title={t.fact} text={it[5]} />}
              </div>
              <div className={s.tvRevealRight}>
                <Board ranked={ranked} ov={ov} nameAt={nameAt} last={ov.i} />
                <button type="button" className={`${s.go} ${s.nextBtn}`} onClick={() => table.send({ t: "move", m: { next: true } })}>
                  {ov.i + 1 >= ov.qs.length ? t.seeEnd : t.next} <Icon d={ICON.next} size={22} />
                </button>
              </div>
            </div>
          )}
        </div>
      );
    }

    // a player's phone (a hosted table: answers only; a plain online table: the question too)
    const mine = ov.mine[ov.i];
    const place = ranked.indexOf(view.you) + 1;
    return (
      <div className={s.phonePlay}>
        {menuBtn(toMenu)}
        {tools}
        <div className={s.meRow}>
          <span className={s.meName}>
            <Face name={nameAt(view.you)} i={view.you} />
            <b>{nameAt(view.you)}</b>
          </span>
          <span className={s.pts}>
            <b>{(ov.score[view.you] ?? 0).toLocaleString(locale)}</b>
            <small>{u.placeOf(place, players.length)}</small>
          </span>
        </div>
        {end ? (
          <div className={s.phoneEnd}>
            <h2 className={s.big}>{place === 1 ? u.wins(nameAt(view.you)) : u.placeOf(place, players.length)}</h2>
            <Board ranked={ranked} ov={ov} nameAt={nameAt} last={-1} />
            <div className={s.btnRow}>
              {onlineEnd?.primary && (
                <button type="button" className={s.go} onClick={onlineEnd.primary.onClick}>
                  {onlineEnd.primary.label}
                </button>
              )}
              <button type="button" className={s.ghost} onClick={toMenu}>
                {u.back}
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className={s.kick}>
              {t.qOf(ov.i + 1, ov.qs.length)}
              {hosted ? `. ${u.lookScreen}` : ""}
            </p>
            {!hosted && !reveal && <QuestionText it={it} id={id} emojiAsk={t.emojiAsk} cls={s.q} />}
            {!hosted && !reveal && (
              <div className={s.candleRow}>
                <Candle frac={oleft} />
              </div>
            )}
            {reveal && (
              <div className={s.verdict} aria-live="polite">
                {mine === 0 ? <b className={s.plus}>+{ov.gained[view.you]?.[ov.i] ?? 0}</b> : <b className={s.miss}>{mine === -1 ? t.timeUp : t.wrong}</b>}
                <span>{mine === 0 ? t.right : t.answerWas(it[1])}</span>
              </div>
            )}
            <div className={`${s.tags} ${hosted && !reveal ? s.tagsPad : ""}`}>
              {ov.orders[ov.i].map((o, k) => (
                <TagBtn
                  key={k}
                  k={k}
                  text={it[1 + o] as string}
                  size={hosted && !reveal ? "xl" : reveal ? "s" : "m"}
                  state={reveal ? (o === 0 ? "right" : o === mine ? "wrong" : "dim") : mine === o ? "picked" : mine !== null ? "dim" : undefined}
                  disabled={reveal || mine !== null}
                  onClick={() => {
                    unlock();
                    xqSfx.tap();
                    haptic(10);
                    table.send({ t: "move", m: { a: o } });
                  }}
                />
              ))}
            </div>
            {!reveal && mine !== null && <p className={s.waitLine}>{u.lockedIn}</p>}
            {reveal && !hosted && it[5] && <Fact title={t.fact} text={it[5]} />}
            {reveal && !hosted && !ov.ready[view.you] && (
              <button type="button" className={`${s.go} ${s.nextBtn}`} onClick={() => table.send({ t: "move", m: { next: true } })}>
                {ov.i + 1 >= ov.qs.length ? t.seeEnd : t.next}
              </button>
            )}
          </>
        )}
      </div>
    );
  }

  const showOverlay = online && !onlineEnd && table.phase !== "live" && (!!table.problem || !(iHost || (hosted && view?.status === "waiting")));
  const look: CSSProperties = full && fullH ? { height: fullH } : sideH ? { height: sideH, minHeight: 0 } : {};

  return (
    <GameShell
      locale={locale}
      scene={ny ? "newyear" : "xmasquiz"}
      sceneGame={ny ? "newyear" : undefined}
      modes={[{ id: "solo", label: u.playNow }]}
      mode="solo"
      onMode={() => {}}
      hideModes
      stats={null}
      mood="happy"
      quip=""
      profile={profile}
      onProfile={setProfile}
      end={null}
      help={t.help}
      lesson={null}
      teach={null}
      edge
      noCoach
      noAudio
      noMusic
      hopInside
      look={s.look}
      overlay={showOverlay ? <OnlineOverlay table={table} locale={locale} game="xmasquiz" look={s.olLook} intro={t.onlineIntro} preset={ny ? { pack: "newyear" } : undefined} /> : undefined}
    >
      <div ref={boxRef} className={`${s.box} ${ny ? s.ny : ""}`} data-gl-whole={full || undefined} style={look} data-mode={mode ?? "start"}>
        {body}
        {peek && startScreen(true)}
        {settingsSheet}
        {hostPickSheet}
      </div>
    </GameShell>
  );
}

function QuestionText({ it, id, emojiAsk, cls }: { it: QuizItem; id: number; emojiAsk: string; cls: string }) {
  if (packOf(id) === "emoji")
    return (
      <div className={cls}>
        <span className={s.emoji} aria-label={emojiAsk}>
          {it[0]}
        </span>
        <span className={s.emojiAsk}>{emojiAsk}</span>
      </div>
    );
  return <h3 className={cls}>{it[0]}</h3>;
}

function Fact({ title, text }: { title: string; text: string }) {
  return (
    <div className={s.fact}>
      <b>{title}</b>
      <p>{text}</p>
    </div>
  );
}

function Board({ ranked, ov, nameAt, last }: { ranked: number[]; ov: { score: number[]; gained: number[][] }; nameAt: (k: number) => string; last: number }) {
  return (
    <ol className={s.board}>
      {ranked.map((k, r) => (
        <li key={k} className={r === 0 ? s.lead1 : undefined}>
          <b className={s.rank}>{r + 1}</b>
          <Face name={nameAt(k)} i={k} />
          <b className={s.who}>{nameAt(k)}</b>
          {last >= 0 && <span className={s.gain}>+{ov.gained[k]?.[last] ?? 0}</span>}
          <b className={s.total}>{(ov.score[k] ?? 0).toLocaleString()}</b>
        </li>
      ))}
    </ol>
  );
}

function PrintSheet({ items, sheet, title, line }: { items: QuizItem[]; sheet: { qs: number[]; orders: number[][]; answers: boolean }; title: string; line: string }) {
  return (
    <div className={s.paper}>
      <div className={s.paperHead}>
        <span>
          <h3>{title}</h3>
          <span>{line}</span>
        </span>
        <span className={s.paperSite}>gamelake.com</span>
      </div>
      <ol className={s.paperList}>
        {sheet.qs.map((q, k) => {
          const it = items[q];
          return (
            <li key={q}>
              <b className={s.num}>{k + 1}</b>
              <span>
                <span className={s.pq}>{packOf(q) === "emoji" ? `${it[0]}` : it[0]}</span>
                <span className={s.pa}>
                  {sheet.orders[k].map((o, n) => (
                    <span key={n} className={sheet.answers && o === 0 ? s.paRight : undefined}>
                      {LETTERS[n]}. {it[1 + o]}
                      {sheet.answers && o === 0 ? " ✓" : ""}
                    </span>
                  ))}
                </span>
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
