"use client";

import { visitStage } from "@/lib/visit";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Locale } from "@/lib/i18n";
import { gameName } from "@/lib/gameNames";
import { GameShell, type EndCard } from "../shared/GameShell";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { takeDailyLink, todayKey } from "../shared/dailies";
import { dailyNumber, hashSeed, mulberry32 } from "../minesweeper/engine";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { answerOrder, ITEM_COUNT, packOf, pickQuestions, points, PACKS, type Pack, type PackChoice } from "./packs";
import { xqStrings, type XqStrings } from "./strings";
import { nyStrings, type NyStrings } from "./nyStrings";
import type { QuizItem } from "./types";
import s from "./xmasquiz.module.css";

/**
 * Christmas Quiz: four answers, one right, against a clock. Solo (10/15/20 questions), Party (2–6 people
 * take turns on one phone, each with their own questions), Daily (five questions a day, the same for
 * everyone) and online for 2–8 (everyone answers the same question at once; the table scores).
 * Texts per language in ./q/<locale>.ts, loaded only for the page's language.
 */
type Mode = "solo" | "party" | "daily" | "online" | "host";
type Phase = "pass" | "ask" | "reveal";
type Local = {
  qs: number[];
  orders: number[][];
  i: number;
  phase: Phase;
  /** option picked per question (0 = right), -1 = time ran out, null = not yet */
  picks: (number | null)[];
  gained: number[];
  players: number;
  daily: string | null;
};

const LIMIT = 20;
const LETTERS = ["A", "B", "C", "D"];
const DAILY_N = 5;
const SEEN_KEY = "gl-xq-seen";
const dailyKeyOf = (d: string) => `gl-xq-daily-${d}`;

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
    const raw = localStorage.getItem(SEEN_KEY);
    const v = raw ? (JSON.parse(raw) as unknown) : [];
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

/** Time to the visitor's next midnight on 1 January, or null from 1 to 7 January (it's New Year). */
function toNewYear(now = new Date()): number | null {
  if (now.getMonth() === 0 && now.getDate() <= 7) return null;
  return Math.max(0, new Date(now.getFullYear() + 1, 0, 1).getTime() - now.getTime());
}

/** The small countdown on the New Year's Eve Quiz's start card. */
function NyClock({ t }: { t: NyStrings }) {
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

export function XmasQuiz({ locale, pack: fixedPack }: { locale: Locale; pack?: Pack }) {
  /** The New Year's Eve Quiz (its own page): only the New Year pack, no Daily, its own lines and look. */
  const ny = fixedPack === "newyear";
  const t: XqStrings & Partial<NyStrings> = ny ? { ...xqStrings[locale], ...nyStrings[locale] } : xqStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [items, setItems] = useState<QuizItem[] | null>(null);
  const [mode, setMode] = useState<Mode>("solo");
  const [pack, setPack] = useState<PackChoice>(fixedPack ?? "mix");
  const [count, setCount] = useState(10);
  // Timer off (28 Nov 2026 audit: most quitters left after 3–10 answers, many hosting the quiz for a room): no clock, every
  // right answer is worth 100, and the round is practice so the boards stay comparable.
  const [clock, setClock] = useState(true);
  const clockRef = useRef(true);
  clockRef.current = clock;
  const [players, setPlayers] = useState(2);
  const [g, setG] = useState<Local | null>(null);
  // Read aloud (29 Nov 2026 audit: AI answers send people looking for a quiz to run at a party): a host reads each
  // question to the room and shows the answer; the whole list can be printed
  const [hq, setHq] = useState<{ qs: number[]; orders: number[][]; i: number; shown: boolean; all: boolean } | null>(null);
  const hostDone = useRef(false);
  const [left, setLeft] = useState(LIMIT);
  const [teachOn, setTeachOn] = useState(false);
  const [lesson, setLesson] = useState<string | null>(null);
  const [mood, setMood] = useState<Mood>("happy");
  const [quip, setQuip] = useState(t.hopsStart);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [dailyDone, setDailyDone] = useState<{ r: number; n: number; pts: number } | null>(null);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const deadline = useRef(0);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lineAt = useRef(0);

  useEffect(() => {
    let live = true;
    void loaders[locale]().then((m) => live && setItems(m.items));
    return () => {
      live = false;
    };
  }, [locale]);

  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);
  const line = (pool: string[]) => pool[lineAt.current++ % pool.length];

  const table = useTable({
    game: "xmasquiz",
    locale,
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (!mine) sfx.pop(4);
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
  });
  const online = mode === "online";

  useEffect(() => {
    setProfile(loadProfile());
    setDailyDone(readDaily(todayKey()));
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      void table.join(code.toUpperCase());
    } else if (window.location.hash === "#host") {
      // the Christmas page's "Read the quiz aloud" button opens Read aloud straight away
      window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
      setMode("host");
      startHost();
    } else if (!ny && takeDailyLink()) {
      setMode("daily");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---------------- solo, party and daily ---------------- */
  const start = (m: Mode) => {
    unlock();
    setEnd(null);
    setLesson(null);
    let qs: number[];
    let daily: string | null = null;
    const n = m === "party" ? players : 1;
    if (m === "daily") {
      daily = todayKey();
      qs = dailyItems(daily);
    } else {
      const total = m === "party" ? n * Math.max(3, Math.round(count / 2)) : count;
      qs = pickQuestions(pack, total, Math.random, loadSeen());
      saveSeen(qs);
    }
    const rnd = daily ? mulberry32(hashSeed(`xmasquiz-order-${daily}`)) : Math.random;
    const orders = qs.map(() => answerOrder(rnd));
    setG({ qs, orders, i: 0, phase: n > 1 ? "pass" : "ask", picks: qs.map(() => null), gained: qs.map(() => 0), players: n, daily });
    if (n === 1) deadline.current = Date.now() + LIMIT * 1000;
    setLeft(LIMIT);
    say("happy", t.hopsStart);
  };

  const startHost = () => {
    unlock();
    setEnd(null);
    setLesson(null);
    const qs = pickQuestions(pack, count, Math.random, loadSeen());
    saveSeen(qs);
    setHq({ qs, orders: qs.map(() => answerOrder(Math.random)), i: 0, shown: false, all: false });
    hostDone.current = false;
    say("happy", t.hostSub);
  };
  // reading every question to the room is a finished quiz (practice: no score to rank)
  const hostFinish = () => {
    if (hostDone.current) return;
    hostDone.current = true;
    recordGame(profile ?? loadProfile(), { won: true, score: count * 10, difficulty: "xmasquiz-host", daily: null, practice: true });
    setProfile(loadProfile());
  };

  const toMode = (m: Mode) => {
    if (m !== "host") setHq(null);
    if (online && m !== "online") table.leave();
    if (m === "online") table.setProblem(null);
    setMode(m);
    setG(null);
    setEnd(null);
    setLesson(null);
    say("happy", m === "online" ? o.pickTitle : t.hopsStart);
    if (m === "daily") setDailyDone(readDaily(todayKey()));
    if (m === "host") startHost();
  };

  const answer = useCallback(
    (opt: number) => {
      setG((cur) => {
        if (!cur || cur.phase !== "ask" || cur.picks[cur.i] !== null) return cur;
        const right = opt === 0;
        const secs = clockRef.current || cur.daily ? Math.max(0, (deadline.current - Date.now()) / 1000) : 0;
        const pts = points(right, secs, LIMIT);
        const picks = cur.picks.slice();
        picks[cur.i] = opt;
        const gained = cur.gained.slice();
        gained[cur.i] = pts;
        if (right) {
          sfx.win();
          haptic(15);
          const b = stage.current?.getBoundingClientRect();
          particles.current?.ripple((b?.width ?? 300) / 2, (b?.height ?? 300) / 3, 90, "#f2c14e");
        } else {
          sfx.pop(2);
          haptic([10, 30, 10]);
        }
        return { ...cur, picks, gained, phase: "reveal" };
      });
    },
    [],
  );

  // how far a round got (Admin › Games › Christmas Quiz › Modes shows where quitters stopped)
  useEffect(() => {
    if (g && !online) visitStage("xmasquiz", `q${g.i + 1}/${g.qs.length}`);
  }, [g?.i, g?.qs.length, online, g]);

  // the clock
  useEffect(() => {
    if (!g || g.phase !== "ask" || online || (!clock && !g.daily)) return;
    const id = setInterval(() => {
      const secs = (deadline.current - Date.now()) / 1000;
      setLeft(Math.max(0, secs));
      if (secs <= 0) answer(-1);
    }, 100);
    return () => clearInterval(id);
  }, [g?.phase, g?.i, online, answer, g, clock]);

  // Hops reacts to a reveal
  useEffect(() => {
    if (!g || g.phase !== "reveal" || !items) return;
    const pick = g.picks[g.i];
    if (pick === 0) say("win", line(t.hopsRight));
    else say("happy", pick === -1 ? t.timeUp : line(t.hopsWrong));
    setLesson(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [g?.phase, g?.i]);

  // Teach me: Hops points at the right answer
  useEffect(() => {
    if (!g || g.phase !== "ask" || !teachOn || !items || g.daily) return;
    const it = items[g.qs[g.i]];
    const msg = t.teach(it[1]) + (it[5] ? ` ${it[5]}` : "");
    setLesson(msg);
    say("think", msg);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [g?.phase, g?.i, teachOn, items]);

  const whoOf = (cur: Local, i = cur.i) => i % cur.players;
  const totals = (cur: Local) => {
    const sc = new Array(cur.players).fill(0) as number[];
    cur.gained.forEach((v, j) => (sc[j % cur.players] += v));
    return sc;
  };

  const finish = (cur: Local) => {
    const sc = totals(cur);
    const right = cur.picks.filter((p) => p === 0).length;
    let streak = 0;
    let best = 0;
    for (const p of cur.picks) {
      streak = p === 0 ? streak + 1 : 0;
      best = Math.max(best, streak);
    }
    const n = cur.qs.length;
    const ratio = right / n;
    const band = ratio >= 0.9 ? "top" : ratio >= 0.7 ? "good" : ratio >= 0.4 ? "mid" : "low";
    const first = cur.daily ? !readDaily(cur.daily) : true;
    const r = recordGame(profile ?? loadProfile(), {
      won: ratio >= 0.4 || cur.players > 1,
      score: sc.reduce((a, b) => a + b, 0) / cur.players,
      difficulty: cur.daily ? "xmasquiz-daily" : cur.players > 1 ? "xmasquiz-party" : "xmasquiz-solo",
      daily: cur.daily && first ? cur.daily : null,
      practice: (!!cur.daily && !first) || (!cur.daily && !clockRef.current),
    });
    if (cur.daily && first) {
      const rec = { r: right, n, pts: sc[0] };
      try {
        localStorage.setItem(dailyKeyOf(cur.daily), JSON.stringify(rec));
      } catch {
        /* storage unavailable */
      }
      setDailyDone(rec);
    }
    setProfile(loadProfile());
    sfx.win();
    particles.current?.fireworks();
    let title: string;
    let cells: { label: string; value: string }[];
    if (cur.players > 1) {
      const top = Math.max(...sc);
      const winners = sc.map((v, k) => (v === top ? k : -1)).filter((k) => k >= 0);
      title = winners.length === 1 ? t.partyWin(t.player(winners[0] + 1)) : t.partyTie;
      cells = sc.map((v, k) => ({ label: t.player(k + 1), value: String(v) }));
    } else {
      title = cur.daily ? `${t.dailyTitle(dailyNumber(cur.daily))} · ${t.bands[band]}` : t.bands[band];
      cells = [
        { label: t.rightCount, value: `${right} / ${n}` },
        { label: t.points, value: String(sc[0]) },
        { label: t.streak, value: String(best) },
      ];
    }
    say("win", title);
    setTimeout(
      () =>
        setEnd({
          result: "won",
          title,
          cells,
          xp: r.xpGained,
          hats: r.newHats,
          leveled: r.leveledUp,
          newBest: r.newBestScore,
          share: cur.daily ? t.share(dailyNumber(cur.daily), right, n) : undefined,
          primary: { label: t.playAgain, onClick: () => (cur.daily ? toMode("solo") : start(mode)) },
          secondary: cur.daily ? undefined : { label: t.newQuiz, onClick: () => { setEnd(null); setG(null); } },
        }),
      700,
    );
  };

  const next = () => {
    if (!g) return;
    unlock();
    if (g.i + 1 >= g.qs.length) {
      finish(g);
      return;
    }
    const i = g.i + 1;
    const pass = g.players > 1;
    setG({ ...g, i, phase: pass ? "pass" : "ask" });
    if (!pass) {
      deadline.current = Date.now() + LIMIT * 1000;
      setLeft(LIMIT);
    }
    say("happy", t.qOf(i + 1, g.qs.length));
  };

  /* ---------------- online ---------------- */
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
  };
  const round = useOnlineRound({
    table,
    locale,
    game: "xmasquiz",
    active: online,
    profile,
    setProfile: (p) => setProfile(p),
    setEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
    narrate: false,
  });
  const view = round.view;
  const ov = online ? (view?.g as OV | undefined) : undefined;
  const lastRev = useRef("");
  useEffect(() => {
    if (!ov || ov.phase !== "reveal" || !view) return;
    const key = `${view.round}:${ov.i}`;
    if (key === lastRev.current) return;
    lastRev.current = key;
    const mine = ov.mine[ov.i];
    if (mine === 0) {
      sfx.win();
      say("win", line(t.hopsRight));
    } else {
      sfx.pop(2);
      say("happy", line(t.hopsWrong));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ov?.phase, ov?.i, view?.round]);
  // online clock: the table's turn clock, shown as a bar
  const [oleft, setOleft] = useState(1);
  useEffect(() => {
    if (!online || !ov || ov.phase !== "ask") return;
    const startAt = Date.now();
    const id = setInterval(() => setOleft(Math.max(0, 1 - (Date.now() - startAt) / 25000)), 200);
    setOleft(1);
    return () => clearInterval(id);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, ov?.i, ov?.phase]);

  /* ---------------- drawing ---------------- */
  const modes = [
    { id: "solo", label: t.solo },
    { id: "party", label: t.party },
    { id: "host", label: t.host },
    ...(ny ? [] : [{ id: "daily", label: t.daily, daily: true, done: !!dailyDone }]),
    ...(onlineMode(table, embedded, "online", o.online) as { id: string; label: string }[]),
  ];

  const question = (it: QuizItem, id: number, kickerRight: string, timeFrac: number | null) => {
    const p = packOf(id);
    const emoji = p === "emoji";
    return (
      <div className={s.card}>
        <div className={s.kicker}>
          <span>{t.kicker[p]}</span>
          <span>{kickerRight}</span>
        </div>
        {emoji ? (
          <>
            <span className={s.emoji} aria-label={t.emojiAsk}>
              {it[0]}
            </span>
            <p className={s.ask}>{t.emojiAsk}</p>
          </>
        ) : (
          <h2 className={s.q}>{it[0]}</h2>
        )}
        {timeFrac !== null && (
          <div className={s.timer} aria-hidden="true">
            <i style={{ transform: `scaleX(${timeFrac})` }} />
          </div>
        )}
      </div>
    );
  };

  const answerList = (
    it: QuizItem,
    order: number[],
    opts: { picked: number | null; reveal: boolean; onPick?: (o: number) => void; hint?: boolean; who?: (o: number) => string[] },
  ) => (
    <div className={s.answers}>
      {order.map((optIdx, k) => {
        const text = it[1 + optIdx] as string;
        const isRight = optIdx === 0;
        const cls = [
          s.ans,
          opts.reveal && isRight ? s.right : "",
          opts.reveal && opts.picked === optIdx && !isRight ? s.wrongPick : "",
          opts.reveal && !isRight && opts.picked !== optIdx ? s.dim : "",
          !opts.reveal && opts.hint && isRight ? s.hint : "",
          !opts.reveal && opts.picked === optIdx ? s.right : "",
        ].join(" ");
        const who = opts.who?.(optIdx) ?? [];
        return (
          <button key={k} type="button" className={cls} disabled={opts.reveal || !opts.onPick || opts.picked !== null} onClick={() => opts.onPick?.(optIdx)}>
            <span className={s.letter}>{LETTERS[k]}</span>
            <span>{text}</span>
            {who.length > 0 && (
              <span className={s.who}>
                {who.map((w, n) => (
                  <span key={n}>{w}</span>
                ))}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );

  const verdict = (it: QuizItem, picked: number | null, pts: number) => (
    <div className={s.verdict}>
      <h3 className={picked === 0 ? s.good : s.bad}>
        {picked === 0 ? `${t.right} +${pts}` : picked === -1 ? t.timeUp : t.wrong}
      </h3>
      {picked !== 0 && <p>{t.answerWas(it[1])}</p>}
      {it[5] && (
        <>
          <small>{t.fact}</small>
          <p>{it[5]}</p>
        </>
      )}
    </div>
  );

  let body: React.ReactNode = null;
  let counter = "";
  let ptsNow = 0;

  if (!items) {
    body = null;
  } else if (mode === "host") {
    if (hq) {
      const id = hq.qs[hq.i];
      const it = items[id];
      const last = hq.i + 1 >= hq.qs.length;
      counter = t.qOf(hq.i + 1, hq.qs.length);
      const printList = (
        <ol className={s.hostList}>
          {hq.qs.map((q, k) => {
            const item = items[q];
            return (
              <li key={q}>
                <p className={s.hostQ}>{packOf(q) === "emoji" ? `${t.emojiAsk} ${item[0]}` : item[0]}</p>
                <p className={s.hostA}>
                  {hq.orders[k].map((o, n) => (
                    <span key={n} className={o === 0 ? s.hostRight : undefined}>
                      {LETTERS[n]}. {item[1 + o]}
                    </span>
                  ))}
                </p>
              </li>
            );
          })}
        </ol>
      );
      body = (
        <div className={s.host}>
          <div className={s.hostBar}>
            <button type="button" className={s.ghostBtn} onClick={() => { setHq({ ...hq, all: !hq.all }); if (!hq.all) hostFinish(); }}>
              {hq.all ? t.oneByOne : t.allQs}
            </button>
            <button type="button" className={s.ghostBtn} onClick={() => {
                hostFinish();
                const root = document.documentElement;
                root.setAttribute("data-gl-print", "");
                window.addEventListener("afterprint", () => root.removeAttribute("data-gl-print"), { once: true });
                window.print();
              }}>
              {t.print}
            </button>
          </div>
          {!hq.all && (
            <>
              {question(it, id, t.qOf(hq.i + 1, hq.qs.length), null)}
              {answerList(it, hq.orders[hq.i], { picked: null, reveal: hq.shown })}
              {hq.shown && it[5] && (
                <div className={s.verdict}>
                  <small>{t.fact}</small>
                  <p>{it[5]}</p>
                </div>
              )}
              {hq.shown ? (
                <button type="button" className={s.go} onClick={() => { sfx.pop(3); if (last) { hostFinish(); setHq({ ...hq, all: true }); } else setHq({ ...hq, i: hq.i + 1, shown: false }); }}>
                  {last ? t.allQs : t.next}
                </button>
              ) : (
                <button type="button" className={s.go} onClick={() => { sfx.flag(); setHq({ ...hq, shown: true }); }}>
                  {t.showAnswer}
                </button>
              )}
            </>
          )}
          {hq.all && printList}
          {/* the copy that prints: straight under <body>, so no frame around the game can clip it */}
          {createPortal(<div className={s.printOnly} data-gl-print-me="">{printList}</div>, document.body)}
        </div>
      );
    }
  } else if (!online) {
    if (!g) {
      body =
        mode === "daily" ? (
          <div className={s.panel}>
            <h2>{t.dailyTitle(dailyNumber())}</h2>
            <p>{t.introDaily}</p>
            {dailyDone && <p>{t.dailyDone}</p>}
            <button type="button" className={s.go} onClick={() => start("daily")}>
              {t.start}
            </button>
          </div>
        ) : (
          <div className={s.panel}>
            <h2>{ny ? t.kicker.newyear : t.party}</h2>
            {ny && <NyClock t={nyStrings[locale]} />}
            <p>{mode === "party" ? t.introParty : t.introSolo}</p>

            {mode === "party" ? (
              <>
                <span className={s.group}>{t.playersTitle}</span>
                <div className={s.row}>
                  {[2, 3, 4, 5, 6].map((n) => (
                    <button key={n} type="button" className={`${s.chip} ${players === n ? s.on : ""}`} aria-pressed={players === n} onClick={() => setPlayers(n)}>
                      {n}
                    </button>
                  ))}
                </div>
              </>
            ) : null}
            <button type="button" className={s.go} onClick={() => start(mode)}>
              {t.start}
            </button>
          </div>
        );
    } else {
      const it = items[g.qs[g.i]];
      const order = g.orders[g.i];
      const who = whoOf(g);
      const sc = totals(g);
      ptsNow = g.players > 1 ? sc[who] : sc[0];
      counter = t.qOf(g.i + 1, g.qs.length);
      const board =
        g.players > 1 ? (
          <div className={s.board}>
            {sc.map((v, k) => (
              <div key={k} className={`${s.player} ${k === who ? s.now : ""}`}>
                {t.player(k + 1)}
                <b>{v}</b>
              </div>
            ))}
          </div>
        ) : null;
      if (g.phase === "pass") {
        body = (
          <>
            {board}
            <div className={`${s.panel} ${s.pass}`}>
              <h2>{t.passTo(t.player(who + 1))}</h2>
              <p>{t.passBody}</p>
              <button
                type="button"
                className={s.go}
                onClick={() => {
                  unlock();
                  deadline.current = Date.now() + LIMIT * 1000;
                  setLeft(LIMIT);
                  setG({ ...g, phase: "ask" });
                }}
              >
                {t.ready(t.player(who + 1))}
              </button>
            </div>
          </>
        );
      } else {
        const reveal = g.phase === "reveal";
        body = (
          <>
            {board}
            {question(it, g.qs[g.i], g.players > 1 ? t.turnOf(t.player(who + 1)) : reveal || (!clock && !g.daily) ? "" : `${Math.ceil(left)} s`, reveal || (!clock && !g.daily) ? null : left / LIMIT)}
            {answerList(it, order, { picked: g.picks[g.i], reveal, onPick: reveal ? undefined : answer, hint: teachOn && !g.daily })}
            {reveal && verdict(it, g.picks[g.i], g.gained[g.i])}
            {reveal && (
              <button type="button" className={s.go} onClick={next}>
                {g.i + 1 >= g.qs.length ? t.seeEnd : t.next}
              </button>
            )}
          </>
        );
      }
    }
  } else if (ov && view && table.phase === "live" && ov.qs.length) {
    const id = ov.qs[ov.i];
    const it = items[id];
    const order = ov.orders[ov.i];
    const reveal = ov.phase === "reveal" || ov.done;
    counter = t.qOf(ov.i + 1, ov.qs.length);
    ptsNow = ov.score[view.you] ?? 0;
    const mine = ov.mine[ov.i];
    const nameAt = (k: number) => (k === view.you ? o.you : round.nameOf(k) || t.player(k + 1));
    const waiting = ov.answered.filter((a) => !a).length;
    body = (
      <>
        <div className={s.board}>
          {ov.score.map((v, k) => (
            <div key={k} className={`${s.player} ${k === view.you ? s.now : ""} ${!reveal && ov.answered[k] ? s.done : ""}`}>
              {nameAt(k)}
              <b>{v}</b>
            </div>
          ))}
        </div>
        {question(it, id, reveal ? "" : `${Math.ceil(oleft * 25)} s`, reveal ? null : oleft)}
        {answerList(it, order, {
          picked: mine ?? null,
          reveal,
          onPick: reveal || mine !== null ? undefined : (opt) => {
            unlock();
            sfx.flag();
            haptic(10);
            table.send({ t: "move", m: { a: opt } });
          },
          who: reveal ? (opt) => ov.all.map((a, k) => (a[ov.i] === opt ? nameAt(k) : "")).filter(Boolean) : undefined,
        })}
        {!reveal && mine !== null && <p className={s.wait}>{t.waitAll(waiting)}</p>}
        {reveal && verdict(it, mine ?? -1, ov.gained[view.you]?.[ov.i] ?? 0)}
        {reveal &&
          !ov.done &&
          (ov.ready[view.you] ? (
            <p className={s.wait}>{t.waitAll(ov.ready.filter((r) => !r).length)}</p>
          ) : (
            <button type="button" className={s.go} onClick={() => table.send({ t: "move", m: { next: true } })}>
              {ov.i + 1 >= ov.qs.length ? t.seeEnd : t.next}
            </button>
          ))}
      </>
    );
  }

  const canTeach = !online && !!g && !g.daily && g.phase === "ask";
  const teachControl = online ? null : { onClick: () => setTeachOn((v) => !v), disabled: !canTeach && !teachOn, on: teachOn };

  return (
    <GameShell
      locale={locale}
      room={{
        id: ny ? "xmasquizNy" : "xmasquiz",
        title: ny ? t.kicker.newyear : gameName("xmasquiz", locale),
        board: true,
        modesLabel: t.playersTitle,
        icon: ny ? "/covers/xmasquiz-newyear.webp" : undefined,
        // pack and length live on the start card, so Solo's Play goes straight to the first question (21 Nov 2026: most visitors
        // left on the second setup screen the old Play opened)
        options: [
          ...(ny ? [] : [{ label: t.packTitle, items: (["mix", ...PACKS] as PackChoice[]).map((id) => ({ id, label: t.packs[id].name })), value: pack, onPick: (id: string) => setPack(id as PackChoice) }]),
          { label: t.countTitle, items: [10, 15, 20].map((n) => ({ id: String(n), label: String(n) })), value: String(count), onPick: (id: string) => setCount(Number(id)) },
          { label: t.clockTitle, items: [{ id: "on", label: t.clockOn }, { id: "off", label: t.clockOff }], value: clock ? "on" : "off", onPick: (id: string) => setClock(id === "on") },
        ],
        sides: [{ id: "host", sub: t.hostSub, icon: <path d="M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM6 11a6 6 0 0 0 12 0M12 17v4M8 21h8" /> }],
        onPlay: (m) => {
          if (m === "solo") {
            setMode("solo");
            start("solo");
          } else toMode(m as Mode);
        },
        inPlay: (!!g || (mode === "host" && !!hq)) && !end,
      }}
      scene={ny ? "newyear" : "xmasquiz"}
      sceneGame={ny ? "newyear" : undefined}
      modes={modes}
      mode={mode}
      onMode={(m) => toMode(m as Mode)}
      stats={
        <>
          <span className={s.count}>{counter || t.packs[pack].name}</span>
          {mode !== "host" && (
            <span className={s.pts}>
              {ptsNow} {t.points}
            </span>
          )}
        </>
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={end}
      help={t.help}
      lesson={lesson}
      teach={teachControl}
      overlay={online && !end ? <OnlineOverlay table={table} locale={locale} game="xmasquiz" intro={t.onlineIntro} preset={ny ? { pack: "newyear" } : undefined} /> : undefined}
      below={online ? <OnlineBar table={table} locale={locale} colors={["#e94b4b", "#3fb36b", "#ffd36b", "#2EC4B6", "#9b8cff", "#ff9f43", "#5ec8ff", "#ff7aa2"]} /> : undefined}
    >
      <div className={`${s.wrap} ${ny ? s.ny : ""}`}>{body}</div>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}
