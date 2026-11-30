"use client";

// General Knowledge Quiz: ten questions a day from eight topics, 15 seconds each, quicker right answers score more.
// Built to the approved canvas "General Knowledge Quiz: looks and screens" (look B "Pocket Encyclopedia", 30 Nov 2026):
// off-white paper, big black serif type, a colour stripe for the topic, ruled answer rows with lettered circles, and on
// wide screens three columns (question | answers | score and index). The page opens on today's quiz (no start card).
// PLAY A MATCH finds an opponent who looks like any other player (Shoaib's rule of 29 Nov 2026); Play a friend races
// the same ten questions through the table. Hops only helps in the daily and practice (cross out two answers).
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { getAccount } from "@/lib/account";
import { GameShell, type EndCard, type EndParts } from "../shared/GameShell";
import type { Mood } from "../shared/Mascot";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { useTable } from "../shared/useTable";
import { useOnlineRound } from "../shared/useOnlineRound";
import { OnlineOverlay, RaceCountdown, useOnlineClose, useRaceClock } from "../shared/Online";
import { toggleFull, useFull, useFullHeight, useSideways } from "../shared/edgeFrame";
import { AudioMenu } from "../shared/AudioMenu";
import { finishVs } from "../shared/vs";
import { addFontCss } from "../shared/fontLink";
import { msToReset, takeDailyLink, todayKey } from "../shared/dailies";
import { unlock } from "../shared/sfx";
import { peekPlayLink } from "../shared/playLink";
import { findMs, type Rival, matchRival, rivalBadge } from "../streetfootball/rivals";
import { useEmbed } from "../shared/EmbedContext";
import { CATS, Q_MS, ROUND, botAnswer, catOf, crossOut, dailyRound, points, quizNo, rightOf, seededRound, type Cat, type Q, type Row } from "./engine";
import { TEXT, fill, type T } from "./strings";
import { gkSfx } from "./audio";
import s from "./gkquiz.module.css";
import { byBand } from "../shared/rivalSkill";

const BANKS: Record<Locale, () => Promise<{ default: unknown }>> = {
  en: () => import("./bank/en.json"),
  es: () => import("./bank/es.json"),
  pt: () => import("./bank/pt.json"),
  tr: () => import("./bank/tr.json"),
  fr: () => import("./bank/fr.json"),
  de: () => import("./bank/de.json"),
  it: () => import("./bank/it.json"),
  pl: () => import("./bank/pl.json"),
  nl: () => import("./bank/nl.json"),
  sv: () => import("./bank/sv.json"),
  ja: () => import("./bank/ja.json"),
  ko: () => import("./bank/ko.json"),
};
/** The topic's stripe and ink (each passes 4.5:1 with white text and on the paper). */
const CAT_COLOR: Record<Cat, string> = {
  science: "#1d6f52",
  history: "#a0461f",
  geography: "#2659a0",
  art: "#a52c5b",
  sport: "#8a5a00",
  nature: "#4b7020",
  food: "#8f3a1a",
  space: "#4a3a9c",
};
const dailyKey = (day: string) => `gl-gkquiz-daily-${day}`;
/** How long a match or online answer is shown before the next question (the table counts the same). */
const REVEAL_MS = 3000;

/** A pick sent sooner than this after the question showed waits (the table refuses under 600 ms from its own start). */
const SEND_AFTER_MS = 900;
type Mode = "daily" | "practice" | "match" | "online";
type Phase = "intro" | "finding" | "found" | "play" | "over";
/** One answer: what was picked (-1 too slow), how long it took, the points, whether Hops helped. */
type Ans = { pick: number; ms: number; pts: number; hint: boolean };
type Saved = { a: Ans[]; h: number };
/** The question on screen. */
type Live = {
  n: number;
  t0: number;
  pick: number;
  /** Hops crossed these out */
  gone: number[];
  bot?: { pick: number; ms: number };
  res: null | { ok: boolean; right: number; pts: number; botOk?: boolean; botPts?: number };
};
type OnMine = { n: number; res: { pick: number; right: number; ok: boolean; pts: number }[]; pts: number };

export function GkQuiz({ locale }: { locale: Locale }) {
  const embedded = !!useEmbed();
  const t = TEXT[locale];
  const boxRef = useRef<HTMLDivElement | null>(null);
  const [bank, setBank] = useState<Row[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState("");
  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);
  const full = useFull();
  const fullH = useFullHeight(boxRef, full);
  const { touch } = useSideways();

  const day = useMemo(() => todayKey(), []);
  const [mode, setMode] = useState<Mode>("daily");
  const [phase, setPhase] = useState<Phase>("intro");
  const [online, setOnline] = useState(false);
  const [rival, setRival] = useState<Rival | null>(null);
  const [count, setCount] = useState(3);
  const [qs, setQs] = useState<Q[]>([]);
  const [ans, setAns] = useState<Ans[]>([]);
  const [botAns, setBotAns] = useState<{ ok: boolean; pts: number }[]>([]);
  const [hintsLeft, setHintsLeft] = useState(1);
  const [cur, setCur] = useState<Live | null>(null);
  const [now, setNow] = useState(0);
  const [left, setLeft] = useState(0);
  const breakdown = useRef<Record<Cat, [number, number]> | null>(null);

  // ---------- the questions in the page's language
  useEffect(() => {
    addFontCss("/fonts/letterpress.css");
    setProfile(loadProfile());
    takeDailyLink();
    BANKS[locale]()
      .then((m) => setBank(m.default as Row[]))
      .catch(() => setFailed(true));
  }, [locale]);
  const savedDaily = useCallback((): Saved => {
    try {
      const raw = localStorage.getItem(dailyKey(day));
      if (raw) {
        const v = JSON.parse(raw) as Saved;
        if (Array.isArray(v.a)) return { a: v.a, h: typeof v.h === "number" ? v.h : -1 };
      }
    } catch {
      /* storage off */
    }
    return { a: [], h: -1 };
  }, [day]);
  const writeDaily = (a: Ans[], h: number) => {
    try {
      localStorage.setItem(dailyKey(day), JSON.stringify({ a, h }));
    } catch {
      /* storage off */
    }
  };
  const loadDaily = useCallback(() => {
    const sv = savedDaily();
    setQs(dailyRound(day));
    setAns(sv.a);
    setHintsLeft(sv.h >= 0 ? 0 : 1);
    setCur(null);
    setMode("daily");
    setPhase(sv.a.length >= ROUND ? "over" : "intro");
  }, [day, savedDaily]);
  useEffect(() => {
    if (!online) loadDaily();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (phase !== "intro" && phase !== "over") return;
    setLeft(msToReset());
    const id = window.setInterval(() => setLeft(msToReset()), 30000);
    return () => clearInterval(id);
  }, [phase]);

  // ---------- a friend's table
  const table = useTable({ game: "gkquiz", locale });
  const round = useOnlineRound({ table, locale, game: "gkquiz", active: online, profile, setProfile, setEnd, say, scoreOf: (n) => Math.floor(n / 1000) });
  const view = round.view;
  const clock = useRaceClock(table, online);
  const onLive = online && round.live && !clock.counting && view?.status === "playing";
  const onMine = online ? ((view?.race?.mine as OnMine | undefined) ?? null) : null;
  useOnlineClose(() => {
    table.leave();
    setOnline(false);
    toDaily();
  });
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setOnline(true);
      void table.join(code.toUpperCase());
    } else if (peekPlayLink()) setOnline(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const pubQs = online ? (view?.race?.pub as { q: Q[] } | undefined)?.q : undefined;
  const pubKey = pubQs ? pubQs.map((q) => q.i).join(",") : "";
  useEffect(() => {
    if (!pubQs) return;
    setQs(pubQs);
    setAns([]);
    setCur(null);
    setMode("online");
    setPhase("play");
    setHintsLeft(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pubKey]);
  const onN = onMine?.res.length ?? 0;
  useEffect(() => {
    if (!online || !onMine || !cur || cur.res || onN <= cur.n) return;
    const r = onMine.res[cur.n];
    resolve(r.pick, r.ok, r.right, r.pts);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, onN]);
  useEffect(() => {
    if (online && onLive && !cur && phase === "play" && qs.length && ans.length === 0) ask(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, onLive, pubKey]);
  const playFriend = () => {
    unlock();
    clearTimers();
    setOnline(true);
    setEnd(null);
  };

  // ---------- asking and answering
  const ask = (n: number, list = qs, m: Mode = mode) => {
    const q = list[n];
    if (!q) return;
    gkSfx("turn");
    const bot = m === "match" ? botAnswer(q, Math.random, byBand(rival?.level ?? 13, [0.7, 0.85, 1, 1.12, 1.25])) : undefined;
    setCur({ n, t0: Date.now(), pick: -1, gone: [], bot, res: null });
    if (m === "daily") {
      // the question counts as missed until it's answered, so leaving to look it up doesn't help
      const a = [...savedDaily().a.slice(0, n), { pick: -1, ms: Q_MS, pts: 0, hint: false }];
      writeDaily(a, savedDaily().h);
    }
  };
  const resolve = (pick: number, ok: boolean, right: number, pts: number) => {
    setCur((c) => {
      if (!c || c.res) return c;
      let botOk: boolean | undefined;
      let botPts: number | undefined;
      if (c.bot) {
        botOk = c.bot.pick === right;
        botPts = points(botOk, c.bot.ms);
      }
      return { ...c, pick, res: { ok, right, pts, botOk, botPts } };
    });
    gkSfx(ok ? "right" : "wrong");
  };
  const choose = (k: number) => {
    if (!cur || cur.res || cur.pick >= 0 || cur.gone.includes(k) || !bank) return;
    unlock();
    gkSfx("pick");
    const q = qs[cur.n];
    const ms = Date.now() - cur.t0;
    if (mode === "online") {
      setCur({ ...cur, pick: k });
      // the table refuses an answer under 0.6 s from when it showed the question (scripts); never send one that early
      const d = { t: "race" as const, d: { i: cur.n, pick: k } };
      const wait = SEND_AFTER_MS - ms;
      if (wait > 0) timers.current.push(window.setTimeout(() => table.send(d), wait));
      else table.send(d);
      return;
    }
    const right = rightOf(q);
    resolve(k, k === right, right, points(k === right, ms, cur.gone.length > 0));
  };
  const live = phase === "play" && !!cur && !cur.res && (mode !== "online" || onLive);
  useEffect(() => {
    if (!live) return;
    const id = window.setInterval(() => setNow(Date.now()), 100);
    return () => clearInterval(id);
  }, [live]);
  const elapsed = cur ? now - cur.t0 : 0;
  useEffect(() => {
    if (!cur || cur.res || !live || cur.pick >= 0) return;
    if (elapsed >= Q_MS) {
      if (mode === "online") {
        table.send({ t: "race", d: { i: cur.n, pick: -1 } });
        setCur({ ...cur, pick: -2 });
      } else resolve(-1, false, rightOf(qs[cur.n]), 0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [elapsed]);
  const secsLeft = cur && !cur.res ? Math.max(0, Math.ceil((Q_MS - elapsed) / 1000)) : 0;
  const lastTick = useRef(0);
  useEffect(() => {
    if (live && secsLeft <= 3 && secsLeft > 0 && secsLeft !== lastTick.current) gkSfx("tick");
    lastTick.current = secsLeft;
  }, [live, secsLeft]);
  const takeHint = () => {
    if (!cur || cur.res || cur.gone.length || hintsLeft <= 0 || (mode !== "daily" && mode !== "practice")) return;
    gkSfx("hint");
    setCur({ ...cur, gone: crossOut(qs[cur.n], Date.now() & 0xffff) });
    setHintsLeft(0);
    if (mode === "daily") writeDaily(savedDaily().a, cur.n);
    say("happy", t.hintUsed);
  };

  // after an answer: keep it, then the next question or the end
  useEffect(() => {
    if (!cur?.res) return;
    const r = cur.res;
    const a: Ans = { pick: cur.pick < 0 ? -1 : cur.pick, ms: Math.min(Q_MS, Date.now() - cur.t0), pts: r.pts, hint: cur.gone.length > 0 };
    const all = [...ans.slice(0, cur.n), a];
    setAns(all);
    if (cur.bot) setBotAns((b) => [...b.slice(0, cur.n), { ok: !!r.botOk, pts: r.botPts ?? 0 }]);
    if (mode === "daily") writeDaily(all, savedDaily().h);
    if (mode === "match" || mode === "online") {
      const id = window.setTimeout(() => next(all), REVEAL_MS);
      return () => clearTimeout(id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cur?.res]);
  const next = (all = ans) => {
    if (!cur?.res) return;
    if (all.length >= Math.min(ROUND, qs.length)) return finish(all);
    ask(cur.n + 1);
  };
  const nextRef = useRef(next);
  nextRef.current = next;
  const chooseRef = useRef(choose);
  chooseRef.current = choose;
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement | null)?.closest("input,textarea")) return;
      const n = ["Digit1", "Digit2", "Digit3", "Digit4", "Numpad1", "Numpad2", "Numpad3", "Numpad4"].indexOf(e.code);
      if (n >= 0) chooseRef.current(n % 4);
      else if (e.code === "Enter" || e.code === "Space") {
        const btn = document.querySelector<HTMLButtonElement>("[data-gk-next]");
        if (btn) {
          e.preventDefault();
          btn.click();
        }
      }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  const tally = (all: Ans[]) => {
    const per = Object.fromEntries(CATS.map((c) => [c, [0, 0]])) as Record<Cat, [number, number]>;
    all.forEach((a, n) => {
      const q = qs[n];
      if (!q) return;
      const c = catOf(q.i);
      per[c][1]++;
      if (a.pick >= 0 && a.pick === rightOf(q)) per[c][0]++;
    });
    return per;
  };
  const finish = (all: Ans[]) => {
    setCur(null);
    setPhase("over");
    breakdown.current = tally(all);
    const total = all.reduce((x, a) => x + a.pts, 0);
    const right = all.filter((a, n) => qs[n] && a.pick === rightOf(qs[n])).length;
    const fastest = all.filter((a, n) => qs[n] && a.pick === rightOf(qs[n])).reduce((m, a) => Math.min(m, a.ms), Infinity);
    const cells = [
      { label: t.points, value: String(total) },
      { label: t.rightCell, value: `${right}/${all.length}` },
      ...(Number.isFinite(fastest) ? [{ label: t.fastest, value: `${(fastest / 1000).toFixed(1)} s` }] : []),
    ];
    if (mode === "online") return; // the table's end card (useOnlineRound)
    if (mode === "match") {
      const theirs = botAns.reduce((x, b) => x + b.pts, 0);
      const won = total > theirs;
      const draw = total === theirs;
      gkSfx(won ? "win" : "lost");
      const r = finishVs("gkquiz", "online", won ? "won" : draw ? "draw" : "lost", profile, !!rival?.hops);
      setProfile(r.profile);
      window.setTimeout(() => {
        setEnd({
          result: won ? "won" : draw ? "draw" : "lost",
          title: won ? t.youWin : draw ? t.draw : fill(t.theyWin, { name: rival?.name ?? "" }),
          body: `${total} – ${theirs}`,
          cells,
          xp: r.xp,
          hats: r.hats,
          leveled: r.leveled,
          primary: { label: t.rematch, onClick: () => playMatch(true) },
          secondary: { label: t.newOpp, onClick: () => playMatch(false) },
        });
        if (!getAccount()?.user.username) {
          try {
            if (!sessionStorage.getItem("gl-signup-later") && !sessionStorage.getItem("gl-ol-signup")) {
              sessionStorage.setItem("gl-ol-signup", "1");
              setTimeout(() => window.dispatchEvent(new Event("gl-online-signup")), 2500);
            }
          } catch {
            /* storage off */
          }
        }
      }, 700);
      return;
    }
    const isDaily = mode === "daily";
    const p = profile ?? loadProfile();
    if (isDaily) {
      const key = `gl-gkquiz-rec-${day}`;
      try {
        if (localStorage.getItem(key)) return;
        localStorage.setItem(key, "1");
      } catch {
        return;
      }
    }
    const res = recordGame(p, {
      won: right >= 6,
      score: total,
      difficulty: isDaily ? "gkquiz-daily" : "gkquiz-medium",
      ...(isDaily ? { daily: day } : { practice: true }),
    });
    setProfile({ ...p });
    gkSfx(right >= 6 ? "win" : "lost");
    window.setTimeout(() => {
      setEnd({
        result: right >= 6 ? "won" : "lost",
        title: fill(t.endRight, { n: right }),
        body: isDaily ? fill(t.endDaily, { n: quizNo(day) }) : t.subPractice,
        cells,
        xp: res.xpGained,
        hats: res.newHats,
        leveled: res.leveledUp,
        primary: { label: t.again, onClick: playPractice },
        secondary: { label: t.match, onClick: () => playMatch(false) },
      });
    }, 600);
  };

  const playDaily = () => {
    if (!bank) return;
    unlock();
    const sv = savedDaily();
    setQs(dailyRound(day));
    setAns(sv.a);
    setHintsLeft(sv.h >= 0 ? 0 : 1);
    setMode("daily");
    setPhase("play");
    ask(sv.a.length, dailyRound(day), "daily");
  };
  const playPractice = () => {
    if (!bank) return;
    unlock();
    clearTimers();
    setEnd(null);
    const list = seededRound(Math.floor(Math.random() * 2 ** 31));
    setQs(list);
    setAns([]);
    setHintsLeft(1);
    setMode("practice");
    setPhase("play");
    ask(0, list, "practice");
  };
  const toDaily = () => {
    clearTimers();
    setEnd(null);
    setCur(null);
    if (online) {
      table.leave();
      setOnline(false);
    }
    loadDaily();
  };

  // ---------- a match against a rival who looks like any other player
  const timers = useRef<number[]>([]);
  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => clearTimers, []);
  const playMatch = (keep = false) => {
    if (!bank) return;
    unlock();
    clearTimers();
    setEnd(null);
    setCur(null);
    const r = keep && rival ? rival : matchRival(locale, rival?.name, "gkquiz", embedded);
    setRival(r);
    const list = seededRound(Math.floor(Math.random() * 2 ** 31));
    setQs(list);
    setAns([]);
    setBotAns([]);
    setHintsLeft(0);
    setMode("match");
    setPhase(keep || r.hops ? "found" : "finding");
    if (!keep && !r.hops) timers.current.push(window.setTimeout(() => setPhase((ph) => (ph === "finding" ? "found" : ph)), findMs()));
  };
  useEffect(() => {
    if (phase !== "found") return;
    setCount(3);
    let n = 3;
    const id = window.setInterval(() => {
      n--;
      if (n <= 0) {
        clearInterval(id);
        setPhase("play");
        ask(0, qs, "match");
      } else setCount(n);
    }, 800);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  // test hook: only when a test sets window.__GL_TEST__ before the page loads
  useEffect(() => {
    const w = window as unknown as { __GL_TEST__?: boolean; __gk?: unknown };
    if (!w.__GL_TEST__) return;
    w.__gk = { right: () => (cur ? rightOf(qs[cur.n]) : -1), cur: () => cur, phase: () => phase, mode: () => mode, ans: () => ans };
  });

  // ---------- drawing
  const q = cur ? qs[cur.n] : null;
  const row = q && bank ? bank[q.i] : null;
  const cat: Cat = q ? catOf(q.i) : "science";
  const color = CAT_COLOR[cat];
  const myPts = ans.reduce((x, a) => x + a.pts, 0) + (cur?.res && ans.length <= (cur?.n ?? 0) ? cur.res.pts : 0);
  const theirPts =
    mode === "match"
      ? botAns.reduce((x, b) => x + b.pts, 0) + (cur?.res && botAns.length <= (cur?.n ?? 0) ? (cur.res.botPts ?? 0) : 0)
      : mode === "online"
        ? Math.floor(((view?.race?.scores ?? []).find((_, i) => i !== view?.you) ?? 0) / 1000)
        : 0;
  const theirName = mode === "match" ? (rival?.name ?? "") : mode === "online" ? (view?.seats?.find((_, i) => i !== view?.you)?.name ?? "") : "";
  const sub =
    mode === "online" ? t.subFriend : mode === "match" ? fill(t.subMatch, { name: rival?.name ?? "" }) : mode === "practice" ? t.subPractice : fill(t.subDaily, { n: quizNo(day) });
  const tabs = (
    <div className={s.tabs} aria-hidden="true">
      {Array.from({ length: ROUND }, (_, n) => {
        const a = ans[n];
        const done = a && qs[n] && (cur?.n !== n || cur.res);
        const cls = !done ? (cur?.n === n ? s.tNow : "") : a.pick === rightOf(qs[n]) ? s.tOk : s.tNo;
        return <i key={n} className={cls} />;
      })}
    </div>
  );
  const pcLeft = Math.max(0, Math.min(1, 1 - elapsed / Q_MS));
  const answers =
    row && q && cur ? (
      <ol className={s.ans}>
        {[0, 1, 2, 3].map((k) => {
          const text = row[1 + q.o[k]];
          const res = cur.res;
          const picked = cur.pick === k;
          const gone = cur.gone.includes(k);
          const cls = res ? (k === res.right ? s.aOk : picked ? s.aNo : s.aDim) : picked ? s.aSel : gone ? s.aGone : "";
          return (
            <li key={k}>
              <button type="button" className={`${s.an} ${cls}`} onClick={() => choose(k)} disabled={!!res || cur.pick >= 0 || gone || (mode === "online" && !onLive)}>
                <i>{String.fromCharCode(65 + k)}</i>
                <span>{text}</span>
              </button>
            </li>
          );
        })}
      </ol>
    ) : null;
  const status = cur?.res
    ? cur.res.ok
      ? `${t.right} · +${cur.res.pts}`
      : cur.pick === -1
        ? t.timeUp
        : t.wrong
    : null;
  const theirLine =
    mode === "match" && cur && rival
      ? cur.res
        ? fill(cur.res.botOk ? t.theyGot : t.theyMissed, { name: rival.name })
        : fill(t.thinking, { name: rival.name })
      : null;
  const reveal =
    cur?.res && row ? (
      <div className={s.reveal}>
        <div className={`${s.verdict} ${cur.res.ok ? s.vOk : s.vNo}`}>
          {status}
          {!cur.res.ok && <span> · {fill(t.rightIs, { a: row[1] })}</span>}
        </div>
        <p className={s.fact}>
          <b>{t.fact}</b> {row[5]}
        </p>
        {theirLine && <p className={s.them}>{theirLine}</p>}
        {(mode === "daily" || mode === "practice") && (
          <button type="button" className={s.next} data-gk-next="" onClick={() => next()}>
            {t.next} →
          </button>
        )}
      </div>
    ) : null;
  const hintBtn =
    mode === "daily" || mode === "practice" ? (
      <button type="button" className={s.hint} onClick={takeHint} disabled={!cur || !!cur.res || hintsLeft <= 0 || cur.gone.length > 0}>
        {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
        <img src="/hop/face-think.svg" alt="" width={34} height={34} />
        <span>
          <b>{t.hint}</b>
          <small>{cur?.gone.length ? t.hintNote : fill(t.hintLeft, { n: hintsLeft })}</small>
        </span>
      </button>
    ) : (
      <p className={s.noHelp}>{t.noHelp}</p>
    );
  const scoreSide = (
    <div className={s.side}>
      <div className={s.lab}>{t.points}</div>
      <div className={s.row}>
        <span>{t.you}</span>
        <b>{myPts}</b>
      </div>
      {(mode === "match" || mode === "online") && (
        <div className={s.row}>
          <span>
            {mode === "match" && rival && (
              // eslint-disable-next-line @next/next/no-img-element -- static export
              <img src={rivalBadge(rival)} alt="" className={s.flag} />
            )}
            {theirName}
          </span>
          <b className={s.dimNum}>{theirPts}</b>
        </div>
      )}
      <div className={s.idx}>
        <div className={s.lab}>{t.index}</div>
        {CATS.map((c) => {
          const per = tally(ans.filter((_, n) => !cur || n !== cur.n || cur.res));
          const [r, n] = per[c];
          return (
            <div key={c} className={c === cat && cur ? s.idxNow : ""}>
              <i style={{ background: CAT_COLOR[c] }} />
              {t.cats[c]}
              <em>{n ? `${r}/${n}` : "·"}</em>
            </div>
          );
        })}
      </div>
      <div className={s.sideFoot}>{hintBtn}</div>
    </div>
  );

  const dq = useMemo(() => dailyRound(day), [day]);
  const ds = phase === "intro" || phase === "over" ? savedDaily() : { a: [], h: -1 };
  const dailyDone = ds.a.length >= ROUND;
  const dailyPts = ds.a.reduce((x, a) => x + a.pts, 0);
  const dailyRight = ds.a.filter((a, n) => dq[n] && a.pick === rightOf(dq[n])).length;
  const hhmm = (ms: number) => {
    const m = Math.max(0, Math.floor(ms / 60000));
    return `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")} m`;
  };
  const intro = (
    <div className={s.intro}>
      <div className={s.kicker}>{fill(t.subDaily, { n: quizNo(day) })}</div>
      <h2 className={s.big}>{dailyDone ? fill(t.endRight, { n: dailyRight }) : t.dailyHead}</h2>
      <p className={s.lead}>{dailyDone ? fill(t.doneToday, { p: dailyPts, n: dailyRight }) : t.dailyLine}</p>
      {failed ? (
        <p className={s.lead}>{t.noData}</p>
      ) : !dailyDone ? (
        <button type="button" className={s.go} data-gl-play="" onClick={playDaily} disabled={!bank}>
          {!bank ? t.loading : ds.a.length ? t.resume : t.play}
        </button>
      ) : (
        <p className={s.newIn}>{fill(t.newIn, { t: hhmm(left) })}</p>
      )}
      <div className={s.ways}>
        <button type="button" className={s.way} onClick={() => playMatch(false)} disabled={!bank}>
          <b>{t.match} →</b>
          <small>{t.matchSub}</small>
        </button>
        <button type="button" className={s.way} onClick={playFriend}>
          <b>{t.friend} →</b>
          <small>{t.friendSub}</small>
        </button>
        <button type="button" className={s.way} onClick={playPractice} disabled={!bank}>
          <b>{t.practice} →</b>
          <small>{t.help}</small>
        </button>
      </div>
      <div className={s.catsRow} aria-hidden="true">
        {CATS.map((c) => (
          <span key={c}>
            <i style={{ background: CAT_COLOR[c] }} />
            {t.cats[c]}
          </span>
        ))}
      </div>
    </div>
  );
  const page =
    phase === "play" && q && row && cur ? (
      <div className={s.page} data-reveal={cur.res ? "" : undefined}>
        <div className={s.c1}>
          <div className={s.meta}>
            <span>
              {fill(t.entry, { n: cur.n + 1, m: qs.length })} · <b style={{ color }}>{t.cats[cat]}</b>
            </span>
            <span className={s.metaPts}>
              {t.you} {myPts}
              {(mode === "match" || mode === "online") && (
                <>
                  {" · "}
                  {theirName} {theirPts}
                </>
              )}
            </span>
          </div>
          <h2 className={s.qt}>{row[0]}</h2>
          <div className={s.clock}>
            <div className={s.cbar}>
              <i style={{ width: `${cur.res ? 0 : pcLeft * 100}%` }} />
            </div>
            <b>{cur.res ? "–" : `0:${String(secsLeft).padStart(2, "0")}`}</b>
          </div>
          <p className={s.keys}>{t.keys}</p>
        </div>
        <div className={s.c2}>
          {answers}
          {reveal}
        </div>
        {scoreSide}
        <div className={s.foot}>
          {hintBtn}
          {tabs}
        </div>
      </div>
    ) : null;

  const iconBtn = (label: string, onClick: () => void, d: ReactNode, pressed?: boolean) => (
    <button type="button" className={s.ib} aria-label={label} aria-pressed={pressed} onClick={onClick}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {d}
      </svg>
    </button>
  );
  const top = (
    <div className={s.bar}>
      {iconBtn(t.menu, toDaily, <path d="M4 7h16M4 12h16M4 17h16" />)}
      <div className={s.ttl}>
        <b>{t.title}</b>
        <span>{sub}</span>
      </div>
      <AudioMenu locale={locale} className={s.ib} noMusic />
      {iconBtn("Full screen", () => toggleFull(full, touch), <path d={full ? "M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" : "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"} />, full)}
      <span data-player-tools="" className={s.slotTools} />
    </div>
  );
  const finding =
    (phase === "finding" || phase === "found") && rival ? (
      <div className={s.dim}>
        <div className={s.foundCard} role="status" aria-live="polite">
          {phase === "finding" ? (
            <>
              <div className={s.spin} aria-hidden="true" />
              <b className={s.findTitle}>{t.finding}</b>
              <button type="button" className={s.ghost} onClick={toDaily}>
                {t.cancel}
              </button>
            </>
          ) : (
            <>
              <div className={s.kicker}>{t.found}</div>
              <div className={s.vs}>
                <div className={s.player}>
                  <div className={s.ava}>{(getAccount()?.user.username ?? t.you).slice(0, 1).toUpperCase()}</div>
                  <b>{t.you}</b>
                </div>
                <div className={s.vsMark}>vs</div>
                <div className={s.player}>
                  <div className={`${s.ava} ${s.avaThem}`}>
                    {rival.hops ? <img src="/hop/face-happy.svg" alt="" style={{ width: "100%", height: "100%", borderRadius: "inherit" }} /> : rival.name.replace(/[^\p{L}\p{N}]/gu, "").slice(0, 1).toUpperCase() || "?"}
                    {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                    <img className={s.avaFlag} src={rivalBadge(rival)} alt="" />
                  </div>
                  <b>{rival.name}</b>
                  {!rival.hops && <span>{fill(t.level, { n: rival.level })}</span>}
                </div>
              </div>
              <p className={s.lead}>{fill(t.foundSub, { n: count })}</p>
            </>
          )}
        </div>
      </div>
    ) : null;

  return (
    <GameShell
      locale={locale}
      scene="gkquiz"
      modes={[{ id: "daily", label: t.title }, { id: "online", label: t.friend }]}
      mode={online ? "online" : "daily"}
      onMode={() => {}}
      hideModes
      stats={null}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      end={end}
      endSkin={(parts) => endCard(parts, t, toDaily, breakdown.current)}
      help={t.help}
      lesson={null}
      teach={null}
      edge
      noCoach
      noAudio
      noMusic
      hopInside
      look={s.look}
      overlay={
        online && !end ? (
          table.phase !== "live" ? (
            <OnlineOverlay table={table} locale={locale} game="gkquiz" look={s.olLook} heading={t.friend} />
          ) : (
            <RaceCountdown table={table} locale={locale} game="gkquiz" />
          )
        ) : undefined
      }
    >
      <div ref={boxRef} className={s.gk} data-gl-whole={full || undefined} style={{ ...(full && fullH ? { height: fullH } : {}), ["--cat" as string]: color }}>
        {top}
        <div className={s.stripe} aria-hidden="true" />
        <div className={s.body}>{page ?? (online ? <div className={s.intro} /> : intro)}</div>
        {finding}
        {online && clock.left !== null && clock.running && <span className={s.raceClock}>{clock.left}</span>}
      </div>
    </GameShell>
  );
}

/** The end: a page of the encyclopedia with the round's index. */
function endCard(parts: EndParts, t: T, back: () => void, per: Record<Cat, [number, number]> | null): ReactNode {
  const { end } = parts;
  return (
    <div className={s.end}>
      <div className={s.kicker}>{end.body}</div>
      <h2>{end.title}</h2>
      {end.cells && (
        <div className={s.endCells}>
          {end.cells.map((c) => (
            <div key={c.label}>
              <b>{c.value}</b>
              {c.label}
            </div>
          ))}
        </div>
      )}
      {per && (
        <div className={s.endIdx}>
          {CATS.filter((c) => per[c][1] > 0).map((c) => (
            <div key={c}>
              <span>{t.cats[c]}</span>
              <s>
                <i style={{ width: `${(per[c][0] / per[c][1]) * 100}%`, background: CAT_COLOR[c] }} />
              </s>
              <em>
                {per[c][0]}/{per[c][1]}
              </em>
            </div>
          ))}
        </div>
      )}
      <div className={s.extra}>
        {parts.badges}
        {parts.rewards}
      </div>
      <div className={s.endRow}>
        <button type="button" className={s.go} onClick={end.primary.onClick} autoFocus>
          {end.primary.label}
        </button>
        {end.secondary && (
          <button type="button" className={s.ghost} onClick={end.secondary.onClick}>
            {end.secondary.label}
          </button>
        )}
        <button type="button" className={s.ghost} onClick={back}>
          {t.menu}
        </button>
        {parts.share}
      </div>
      {parts.foot}
    </div>
  );
}
