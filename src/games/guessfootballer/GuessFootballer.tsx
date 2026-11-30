"use client";

// Guess the Footballer: the page opens on today's scout file (no start card: type a name and you're playing). Every guess
// comes back with five clues (nation, league, club, position, born). PLAY A MATCH finds an opponent (a rival who looks like
// any other player: Shoaib's rule of 29 Nov 2026) who hunts the same mystery player; fewer guesses wins. A friend plays
// you online through the table, which holds the answer. Built to the approved canvas "Guess the Footballer: looks and
// screens" (look B "Scout File", 29 Nov 2026): a cream scout file on a navy desk; phones stack, wide frames put the file
// left and the search, legend and match button right.
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { getAccount } from "@/lib/account";
import { GameShell, type EndCard, type EndParts } from "../shared/GameShell";
import type { Mood } from "../shared/Mascot";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { useTable } from "../shared/useTable";
import { useOnlineRound } from "../shared/useOnlineRound";
import { OnlineOverlay, RaceCountdown, RaceStrip, useOnlineClose, useRaceClock } from "../shared/Online";
import { toggleFull, useFull, useFullHeight, useSideways } from "../shared/edgeFrame";
import { AudioMenu } from "../shared/AudioMenu";
import { HopFace } from "../shared/HopFace";
import { finishVs } from "../shared/vs";
import { addFontCss } from "../shared/fontLink";
import { dailyNumber, takeDailyLink, todayKey } from "../shared/dailies";
import { unlock } from "../shared/sfx";
import { peekPlayLink } from "../shared/playLink";
import { findMs, type Rival, matchRival, rivalBadge } from "../streetfootball/rivals";
import { useEmbed } from "../shared/EmbedContext";
import {
  GUESSES, botGuess, dailyAnswer, guess, hintOf, newRun, prepare, search, seededAnswer, type Clue, type Db, type Mark,
  type Pre, type Run,
} from "./engine";
import { HOME, TEXT, fill, type T } from "./strings";
import { gfSfx } from "./audio";
import s from "./guessfootballer.module.css";
import { byBand } from "../shared/rivalSkill";

const DATA = "/guessfootballer/players.json?v=1";
const LOCAL: Partial<Record<Locale, string>> = { ja: "/guessfootballer/names.ja.json?v=1", ko: "/guessfootballer/names.ko.json?v=1" };
const LEAGUE_ABBR = ["PL", "LL", "SA", "BL", "L1"];
const LEAGUE_NAME = ["Premier League", "LaLiga", "Serie A", "Bundesliga", "Ligue 1"];
const dailyKey = (day: string) => `gl-gtf-daily-${day}`;

let dbPromise: Promise<Pre> | null = null;
function loadPre(locale: Locale): Promise<Pre> {
  if (!dbPromise) {
    const local = LOCAL[locale];
    dbPromise = Promise.all([
      fetch(DATA).then((r) => (r.ok ? (r.json() as Promise<Db>) : Promise.reject(new Error("data")))),
      local ? fetch(local).then((r) => (r.ok ? (r.json() as Promise<Record<string, string>>) : null)).catch(() => null) : Promise.resolve(null),
    ]).then(([db, loc]) => prepare(db, loc));
    dbPromise.catch(() => (dbPromise = null));
  }
  return dbPromise;
}

/** A saved daily: the guesses (player indexes) and the hints used. */
type Saved = { g: number[]; hints: number };
type Phase = "daily" | "free" | "finding" | "found" | "match";
/** One side of a match: its run and when it found him (ms since the start). */
type Side = { run: Run; at: number };

export function GuessFootballer({ locale }: { locale: Locale }) {
  const embedded = !!useEmbed();
  const t = TEXT[locale];
  const boxRef = useRef<HTMLDivElement | null>(null);
  const [pre, setPre] = useState<Pre | null>(null);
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
  const [phase, setPhase] = useState<Phase>("daily");
  const [dailyRun, setDailyRun] = useState<Run | null>(null);
  const [freeRun, setFreeRun] = useState<Run | null>(null);
  const [rival, setRival] = useState<Rival | null>(null);
  const [me, setMe] = useState<Side | null>(null);
  const [them, setThem] = useState<Side | null>(null);
  const [count, setCount] = useState(3);
  const [online, setOnline] = useState(false);
  const started = useRef(0);

  const [q, setQ] = useState("");
  const [hi, setHi] = useState(0);
  const [focus, setFocus] = useState(false);
  const [note, setNote] = useState<{ text: string; kind: "bad" | "info" } | null>(null);
  const [hintText, setHintText] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  const [fresh, setFresh] = useState(-1);
  useEffect(() => {
    if (!note) return;
    const id = window.setTimeout(() => setNote(null), 3200);
    return () => clearTimeout(id);
  }, [note]);

  // ---------- load the players and today's file
  useEffect(() => {
    addFontCss("/fonts/guessfootballer.css");
    setProfile(loadProfile());
    loadPre(locale)
      .then(setPre)
      .catch(() => setFailed(true));
    takeDailyLink();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const answer = useMemo(() => (pre ? dailyAnswer(pre, day) : -1), [pre, day]);
  useEffect(() => {
    if (!pre || answer < 0) return;
    let r = newRun(answer);
    try {
      const raw = localStorage.getItem(dailyKey(day));
      if (raw) {
        const sv = JSON.parse(raw) as Saved;
        for (const p of sv.g) r = guess(pre, r, p) ?? r;
        r = { ...r, hints: sv.hints };
      }
    } catch {
      /* storage off */
    }
    setDailyRun(r);
  }, [pre, answer, day]);
  const saveDaily = (r: Run) => {
    setDailyRun(r);
    try {
      localStorage.setItem(dailyKey(day), JSON.stringify({ g: r.g, hints: r.hints } satisfies Saved));
    } catch {
      /* storage off */
    }
  };

  // ---------- a friend's table
  const table = useTable({ game: "guessfootballer", locale });
  const round = useOnlineRound({ table, locale, game: "guessfootballer", active: online, profile, setProfile, setEnd, say });
  const view = round.view;
  const clock = useRaceClock(table, online);
  type OnMine = { g: number[]; c: Clue[]; done: boolean; won: boolean; a?: number };
  const onMine = online ? ((view?.race?.mine as OnMine | undefined) ?? null) : null;
  const onRun: Run | null = onMine ? { a: onMine.a ?? -1, g: onMine.g, c: onMine.c, done: onMine.done, won: onMine.won, hints: 0 } : null;
  const onLive = online && round.live && !clock.counting && view?.status === "playing";
  useOnlineClose(() => {
    table.leave();
    setOnline(false);
    setPhase("daily");
  });
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setOnline(true);
      void table.join(code.toUpperCase());
    } else if (peekPlayLink()) setOnline(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const playFriend = () => {
    unlock();
    setOnline(true);
    setEnd(null);
  };

  // ---------- what the file shows right now
  const inMatch = phase === "match" && !!me;
  const run: Run | null = online && onRun ? onRun : inMatch ? me!.run : phase === "free" ? freeRun : dailyRun;
  const shownAnswer = run && run.a >= 0 ? run.a : -1;
  const canGuess = !!pre && !!run && !run.done && (online ? onLive : phase === "daily" || phase === "free" || inMatch);
  const results = useMemo(() => (pre && q.trim() ? search(pre, q, 6, new Set(run?.g ?? [])) : []), [pre, q, run]);
  useEffect(() => setHi(0), [q]);

  const playerName = (p: number) => pre?.db.p[p]?.[0] ?? "";
  const shownName = (p: number) => pre?.local?.[p] ? (localNames.current?.[p] ?? playerName(p)) : playerName(p);
  const localNames = useRef<string[] | null>(null);
  useEffect(() => {
    const local = LOCAL[locale];
    if (!local || !pre) return;
    fetch(local)
      .then((r) => (r.ok ? (r.json() as Promise<Record<string, string>>) : null))
      .then((m) => {
        if (m) localNames.current = pre.db.p.map((row, i) => m[i] ?? row[0]);
      })
      .catch(() => {});
  }, [pre, locale]);

  const country = (i: number) => countryName(pre?.db.countries[i] ?? "", locale);

  // ---------- making a guess
  const choose = (p: number) => {
    if (!pre || !run || !canGuess) return;
    unlock();
    setQ("");
    if (run.g.includes(p)) {
      setNote({ text: fill(t.already, { name: shownName(p) }), kind: "bad" });
      return;
    }
    if (online) {
      table.send({ t: "race", d: { p } });
      gfSfx("pick");
      return;
    }
    const next = guess(pre, run, p);
    if (!next) return;
    setFresh(next.g.length - 1);
    gfSfx(next.won ? "solved" : "pick");
    if (phase === "daily") saveDaily(next);
    else if (phase === "free") setFreeRun(next);
    else if (inMatch) setMe({ run: next, at: next.won ? Date.now() - started.current : me!.at });
  };
  // online: reveal the newest row when the table's answer comes in
  const onCount = onRun?.g.length ?? 0;
  const seenOn = useRef(0);
  useEffect(() => {
    if (!online) return;
    if (onCount > seenOn.current) {
      setFresh(onCount - 1);
      if (onRun?.won) gfSfx("solved");
    }
    seenOn.current = onCount;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, onCount]);
  useEffect(() => {
    if (online && view?.race && onCount === 0) setHintText([]);
  }, [online, view?.race, onCount]);

  // the daily is over: record it once
  useEffect(() => {
    if (!dailyRun?.done || !pre || phase !== "daily") return;
    const key = `gl-gtf-rec-${day}`;
    try {
      if (localStorage.getItem(key)) return;
      localStorage.setItem(key, "1");
    } catch {
      return;
    }
    const p = profile ?? loadProfile();
    recordGame(p, {
      won: dailyRun.won,
      score: dailyRun.won ? (GUESSES + 1 - dailyRun.g.length) * 100 : 0,
      difficulty: "guessfootballer-daily",
      daily: day,
      ...(dailyRun.hints < 2 ? { practice: true } : {}),
    });
    setProfile({ ...p });
    if (!dailyRun.won) gfSfx("lost");
    say(dailyRun.won ? "win" : "happy", dailyRun.won ? fill(t.won, { name: shownName(answer) }) : fill(t.lost, { name: shownName(answer) }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dailyRun?.done, pre]);
  // unlimited: XP only (practice)
  useEffect(() => {
    if (!freeRun?.done || phase !== "free") return;
    const p = profile ?? loadProfile();
    recordGame(p, { won: freeRun.won, score: 0, difficulty: "guessfootballer-medium", practice: true });
    setProfile({ ...p });
    if (!freeRun.won) gfSfx("lost");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [freeRun?.done]);

  // ---------- Hops' hints (the daily and unlimited only)
  const canHint = !online && !inMatch && !!run && !run.done && run.hints > 0;
  const hint = () => {
    if (!pre || !run || !canHint) return;
    const step = 2 - run.hints;
    const h = hintOf(pre, run, step);
    const line = h.kind === "num" ? fill(t.hintNum, { v: h.v }) : fill(t.hintLetter, { v: h.v });
    setHintText((x) => [...x, line]);
    const next = { ...run, hints: run.hints - 1 };
    if (phase === "daily") saveDaily(next);
    else setFreeRun(next);
    gfSfx("hint");
    say("think", line);
  };
  useEffect(() => {
    if (!pre || !dailyRun || phase !== "daily" || hintText.length) return;
    // a reload keeps the hints you already had on today's file
    const used = 2 - dailyRun.hints;
    const lines: string[] = [];
    for (let i = 0; i < used; i++) {
      const h = hintOf(pre, dailyRun, i);
      lines.push(h.kind === "num" ? fill(t.hintNum, { v: h.v }) : fill(t.hintLetter, { v: h.v }));
    }
    if (lines.length) setHintText(lines);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pre, dailyRun?.a]);

  // ---------- unlimited
  const playFree = () => {
    if (!pre) return;
    unlock();
    setEnd(null);
    setHintText([]);
    setFresh(-1);
    setFreeRun(newRun(seededAnswer(pre, `gtf-free-${Date.now()}-${Math.random()}`)));
    setPhase("free");
  };

  // ---------- a match against a rival who looks like any other player
  const timers = useRef<number[]>([]);
  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => clearTimers, []);
  const play = (keep = false) => {
    if (!pre) return;
    unlock();
    clearTimers();
    setEnd(null);
    setNote(null);
    setQ("");
    setHintText([]);
    setFresh(-1);
    const r = keep && rival ? rival : matchRival(locale, rival?.name, "guessfootballer", embedded);
    setRival(r);
    const a = seededAnswer(pre, `gtf-m-${Date.now()}-${Math.random()}`);
    setMe({ run: newRun(a), at: 0 });
    setThem({ run: newRun(a), at: 0 });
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
        started.current = Date.now();
        setPhase("match");
        gfSfx("whistle");
      } else setCount(n);
    }, 800);
    return () => clearInterval(id);
  }, [phase]);
  const toDaily = () => {
    clearTimers();
    setEnd(null);
    setQ("");
    setPhase("daily");
    setMe(null);
    setThem(null);
    setFresh(-1);
    setHintText([]);
    if (online) {
      table.leave();
      setOnline(false);
    }
  };
  // the rival's guesses: a fan working through the clues, quicker once you're done
  const themRef = useRef<Side | null>(null);
  themRef.current = them;
  const meRef = useRef<Side | null>(null);
  meRef.current = me;
  const decided = useMemo(() => (me && them ? decide(me, them) : null), [me, them]);
  useEffect(() => {
    if (online || phase !== "match" || !them || !pre || them.run.done || decided !== null) return;
    const waitMore = meRef.current?.run.done;
    const wait = them.run.g.length === 0 ? 5000 + Math.random() * 4000 : waitMore ? 1400 + Math.random() * 1600 : 6500 + Math.random() * 8000;
    const id = window.setTimeout(() => {
      const cur = themRef.current;
      if (!cur || cur.run.done) return;
      const p = botGuess(pre, cur.run, Math.random, byBand(rival?.level ?? 13, [0.5, 0.62, 0.72, 0.8, 0.88]));
      const next = guess(pre, cur.run, p);
      if (!next) return;
      setThem({ run: next, at: next.won ? Date.now() - started.current : 0 });
      gfSfx(next.won ? "theyWon" : "them");
      if (next.won) setNote({ text: fill(t.theyFound, { name: rival?.name ?? "", n: next.g.length }), kind: "info" });
      else if (next.done) setNote({ text: fill(t.theyOut, { name: rival?.name ?? "" }), kind: "info" });
    }, wait);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, phase, them?.run.g.length, decided, me?.run.done]);
  // the match is decided: the end card
  useEffect(() => {
    if (online || phase !== "match" || decided === null || !me || !them) return;
    const won = decided === 0, drew = decided === "draw";
    gfSfx(won ? "win" : "lost");
    const id = window.setTimeout(() => {
      const r = finishVs("guessfootballer", "online", drew ? "draw" : won ? "won" : "lost", profile, !!rival?.hops);
      setProfile(r.profile);
      const n = (x: Side) => (x.run.won ? String(x.run.g.length) : "–");
      setEnd({
        result: drew ? "draw" : won ? "won" : "lost",
        title: drew ? t.draw : won ? t.youWin : fill(t.theyWin, { name: rival?.name ?? "" }),
        body: fill(me.run.won ? t.won : t.lost, { name: shownName(me.run.a) }),
        cells: [
          { label: t.you, value: me.run.won ? fill(t.guesses, { n: n(me) }) : "–" },
          { label: rival?.name ?? "", value: them.run.won ? fill(t.guesses, { n: n(them) }) : "–" },
        ],
        xp: r.xp,
        hats: r.hats,
        leveled: r.leveled,
        primary: { label: t.rematch, onClick: () => play(true) },
        secondary: { label: t.newOpp, onClick: () => play(false) },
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
    }, 1500);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [decided, online, phase]);

  // test hook: only when a test sets window.__GL_TEST__ before the page loads
  useEffect(() => {
    const w = window as unknown as { __GL_TEST__?: boolean; __gf?: unknown };
    if (!w.__GL_TEST__ || !pre) return;
    w.__gf = { answer: () => (run && run.a >= 0 ? pre.db.p[run.a][0] : null), run: () => run, phase: () => phase, them: () => them };
  });

  // ---------- keys: arrows move through the results, Enter guesses
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHi((h) => Math.min(results.length - 1, h + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHi((h) => Math.max(0, h - 1));
    } else if (e.key === "Enter" && results[hi] !== undefined) {
      e.preventDefault();
      choose(results[hi]);
    } else if (e.key === "Escape") setQ("");
  };

  // ---------- share (no names, just the colours)
  const share = async () => {
    if (!run) return;
    const em: Record<Mark, string> = { y: "🟩", c: "🟨", x: "⬛" };
    const rows = run.c.map((c) => [c.nat, c.lg, c.club, c.pos, c.born].map((m) => em[m]).join("")).join("\n");
    const head = phase === "daily" ? fill(t.daily, { n: dailyNumber(day) }) : t.free;
    const text = `${t.shareText} · ${head} · ${run.won ? `${run.g.length}/${GUESSES}` : `X/${GUESSES}`}\n${rows}`;
    const url = window.location.origin + window.location.pathname;
    try {
      if (navigator.share) {
        await navigator.share({ text, url });
        return;
      }
    } catch (e) {
      if ((e as Error)?.name === "AbortError") return;
    }
    try {
      await navigator.clipboard.writeText(`${text}\n${url}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard refused */
    }
  };

  // ---------- drawing
  const tiles = (p: number, c: Clue, idx: number) => {
    const row = pre!.db.p[p];
    const cc = pre!.db.countries[row[2]];
    const lg = pre!.db.clubs[row[3]][1];
    const club = pre!.db.clubs[row[3]][0];
    const anim = idx === fresh;
    const cell = (k: number, m: Mark, body: ReactNode, label: string) => (
      <div key={k} className={`${s.t} ${s[m]} ${anim ? s.flip : ""}`} style={{ ["--i" as string]: k }} aria-label={`${t.cols[k]}: ${label}, ${m === "y" ? t.same : m === "c" ? t.close.split(":")[0] : t.no}`}>
        {body}
        {m !== "x" && <i className={s.mk}>{m === "y" ? "✓" : "≈"}</i>}
      </div>
    );
    return (
      <div className={s.tiles}>
        {cell(0, c.nat, <><Flag cc={cc} /><small>{country(row[2])}</small></>, country(row[2]))}
        {cell(1, c.lg, <><b>{LEAGUE_ABBR[lg]}</b><small>{LEAGUE_NAME[lg]}</small></>, LEAGUE_NAME[lg])}
        {cell(2, c.club, <b className={s.club} style={{ ["--fit" as string]: fitOf(club) }}>{club}</b>, club)}
        {cell(3, c.pos, <b>{t.pos[row[4]]}</b>, t.posLong[row[4]])}
        {cell(
          4,
          c.born,
          <>
            <b>{row[1]}</b>
            {c.dir !== 0 && <Arrow up={c.dir > 0} label={c.dir > 0 ? t.later : t.earlier} />}
          </>,
          `${row[1]}${c.dir ? `, ${c.dir > 0 ? t.later : t.earlier}` : ""}`,
        )}
      </div>
    );
  };

  // the newest guess stays in view when the file is short (phones)
  const rowsRef = useRef<HTMLDivElement | null>(null);
  const rowCount = run?.g.length ?? 0;
  useEffect(() => {
    const el = rowsRef.current;
    if (!el || !rowCount) return;
    const last = el.children[rowCount - 1] as HTMLElement | undefined;
    if (last) el.scrollTo({ top: Math.max(0, last.offsetTop - el.offsetTop - 8), behavior: "smooth" });
  }, [rowCount]);
  const left = run ? GUESSES - run.g.length : GUESSES;
  const solvedName = run?.done && shownAnswer >= 0 ? shownName(shownAnswer) : "";
  const shirtNo = (() => {
    if (!pre || !run || shownAnswer < 0) return "?";
    if (run.done) return pre.db.p[shownAnswer][5] ? String(pre.db.p[shownAnswer][5]) : "";
    return hintText.length && 2 - run.hints > 0 && pre.db.p[shownAnswer][5] ? String(pre.db.p[shownAnswer][5]) : "?";
  })();

  const paper = (
    <div className={s.paper}>
      <span className={s.clip} aria-hidden="true" />
      <span className={`${s.stamp} ${run?.done ? (run.won ? s.stampWon : s.stampLost) : ""}`} key={run?.done ? "d" : "o"}>
        {run?.done ? t.closed : fill(t.left, { n: left })}
      </span>
      <div className={s.file}>
        <svg viewBox="0 0 64 60" className={s.shirt} aria-hidden="true">
          <path d="M20 4 8 10 2 24l10 5 3-6v33h34V23l3 6 10-5-6-14L44 4c-2 5-7 8-12 8S22 9 20 4z" fill="currentColor" />
          <text x="32" y="44" textAnchor="middle" fontSize={shirtNo.length > 1 ? 18 : 22} fontWeight="800" fill="#f3ecdc">
            {shirtNo}
          </text>
        </svg>
        <div className={s.fileText}>
          <span className={s.lab}>{run?.done ? (run.won ? fill(t.wonSub, { n: run.g.length }) : t.lostSub) : t.subject}</span>
          <b>
            {run?.done
              ? fill(run.won ? t.won : t.lost, { name: solvedName })
              : phase === "daily" && !online
                ? t.head
                : t.headFree}
          </b>
        </div>
      </div>
      <div className={s.cols} aria-hidden="true">
        {t.cols.map((c) => (
          <span key={c}>{c}</span>
        ))}
      </div>
      <div className={s.rows} ref={rowsRef}>
        {pre && run
          ? run.g.map((p, i) => (
              <div key={`${p}-${i}`} className={s.gr}>
                <div className={s.gn}>
                  <span>{i + 1}</span>
                  {shownName(p)}
                </div>
                {tiles(p, run.c[i], i)}
              </div>
            ))
          : Array.from({ length: 3 }, (_, i) => <div key={i} className={`${s.skel} gl-shimmer`} />)}
        {pre &&
          run &&
          Array.from({ length: Math.max(0, GUESSES - run.g.length) }, (_, i) => (
            <div key={`e${i}`} className={s.em}>
              <span>{run.g.length + i + 1}</span>
            </div>
          ))}
      </div>
      {hintText.length > 0 && !run?.done && (
        <div className={s.hints}>
          {hintText.map((h) => (
            <p key={h}>
              <span className={s.hopsMini}>
                <HopFace mood="think" size={24} />
              </span>
              {h}
            </p>
          ))}
        </div>
      )}
    </div>
  );

  const searchBox = (
    <div className={s.searchWrap}>
      {focus && q.trim().length > 0 && canGuess && (
        <ul className={s.res} role="listbox">
          {results.map((p, i) => {
            const row = pre!.db.p[p];
            const nm = shownName(p);
            return (
              <li key={p} role="option" aria-selected={i === hi} className={i === hi ? s.hi : undefined} onMouseEnter={() => setHi(i)} onMouseDown={(e) => e.preventDefault()} onClick={() => choose(p)}>
                <b>{mark(nm, q)}</b>
                <span>
                  {country(row[2])} · {t.posLong[row[4]]}
                  {nm !== row[0] ? ` · ${row[0]}` : ""}
                </span>
              </li>
            );
          })}
          {q.trim().length >= 2 && !results.length && <li className={s.none}>{t.none}</li>}
        </ul>
      )}
      <label className={`${s.in} ${focus ? s.inOn : ""}`}>
        <svg viewBox="0 0 24 24" className={s.si} aria-hidden="true">
          <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="2.2" fill="none" />
          <path d="m16 16 4 4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          onKeyDown={onKey}
          placeholder={pre ? t.type : t.loading}
          aria-label={t.type}
          disabled={!canGuess}
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="go"
        />
      </label>
      {note && <p className={`${s.note} ${note.kind === "bad" ? s.bad : ""}`} role="status">{note.text}</p>}
    </div>
  );

  const hintBtn = !online && !inMatch && (
    <button type="button" className={s.hint} onClick={hint} disabled={!canHint}>
      <span className={s.hops}>
        <HopFace mood="think" size={36} />
      </span>
      <span>
        <b>{t.hintFrom}</b>
        <small>
          {run && run.hints > 0 ? (
            <>
              {fill(t.hintsLeft, { n: run.hints })}
              <span className={s.hintSub}>: {t.hintSub}</span>
            </>
          ) : (
            t.hintNone
          )}
        </small>
      </span>
    </button>
  );
  const matchBtn = (big?: boolean) => (
    <button type="button" className={`${s.match} ${big ? s.matchBig : ""}`} data-gl-play="" onClick={() => play(false)} disabled={!pre}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M13 2 4 14h7l-1 8 9-12h-7z" fill="currentColor" />
      </svg>
      {t.play}
    </button>
  );
  const legend = (
    <div className={s.leg}>
      <span>
        <i className={`${s.sw} ${s.y}`}>✓</i>
        {t.same}
      </span>
      <span>
        <i className={`${s.sw} ${s.c}`}>≈</i>
        {t.close}
      </span>
      <span>
        <i className={`${s.sw} ${s.x}`} />
        {t.no}
      </span>
    </div>
  );
  const msLeft = msLeftToday();
  const doneRow =
    run?.done && !inMatch && !online ? (
      <div className={s.doneRow}>
        <button type="button" className={s.ghost} onClick={share} aria-live="polite">
          {copied ? t.copied : t.share}
        </button>
        {phase === "daily" ? (
          <>
            <span className={s.count}>
              {t.next} <b>{fmtLeft(msLeft)}</b>
            </span>
            <button type="button" className={s.ghost} onClick={playFree}>
              {t.unlimited}
            </button>
          </>
        ) : (
          <>
            <button type="button" className={s.ghost} onClick={playFree}>
              {t.nextPlayer}
            </button>
            <button type="button" className={s.ghost} onClick={toDaily}>
              {t.backDaily}
            </button>
          </>
        )}
      </div>
    ) : null;
  const rivalStrip =
    inMatch && them && rival ? (
      <div className={s.rival} aria-live="polite">
        <span className={s.rivalWho}>
          {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
          <img src={rivalBadge(rival)} alt="" />
          <b>{rival.name}</b>
          {!rival.hops && <small>{fill(t.level, { n: rival.level })}</small>}
        </span>
        <span className={s.strips}>
          {them.run.c.map((c, i) => (
            <span key={i} className={s.strip} aria-hidden="true">
              {[c.nat, c.lg, c.club, c.pos, c.born].map((m, k) => (
                <i key={k} className={s[m]} />
              ))}
            </span>
          ))}
          {them.run.done ? null : <span className={s.typing}>…</span>}
        </span>
        {me?.run.done && !them.run.done && <small className={s.wait}>{fill(t.waiting, { name: rival.name })}</small>}
      </div>
    ) : null;

  const pill =
    online ? t.match : phase === "daily" ? `${t.file} · ${fill(t.daily, { n: dailyNumber(day) })}` : phase === "free" ? `${t.file} · ${t.free}` : t.match;
  const top = (
    <div className={s.top}>
      {phase === "daily" && !online ? (
        <span className={s.rbGap} />
      ) : (
        <button type="button" className={s.rb} aria-label={t.menu} onClick={toDaily}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="2.3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      )}
      <span className={s.pill}>{pill}</span>
      <AudioMenu locale={locale} className={s.rb} noMusic />
      <button type="button" className={s.rb} aria-label="Full screen" aria-pressed={full} onClick={() => toggleFull(full, touch)}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d={full ? "M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" : "M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"} stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        </svg>
      </button>
      <span data-player-tools="" className={s.slot} />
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
                <div className={s.vsMark}>VS</div>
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
              <div className={s.bigCount}>{count}</div>
              <p className={s.rulesLine}>{t.playSub}</p>
            </>
          )}
        </div>
      </div>
    ) : null;

  const side = (
    <div className={s.side}>
      {searchBox}
      {online && <RaceStrip table={table} locale={locale} emotes />}
      {rivalStrip}
      {doneRow}
      {hintBtn}
      <div className={`${s.paper} ${s.legPaper}`}>
        <div className={s.lab}>{t.legend}</div>
        {legend}
      </div>
      <span className={s.grow} />
      {!inMatch && !online && (
        <>
          {matchBtn(true)}
          <small className={s.matchSub}>{t.playSub}</small>
          <button type="button" className={s.link} onClick={playFriend}>
            {t.friend}
          </button>
        </>
      )}
    </div>
  );

  return (
    <GameShell
      locale={locale}
      scene="guessfootballer"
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
      endSkin={(parts) => endCard(parts, t, toDaily)}
      help={t.playSub}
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
            <OnlineOverlay table={table} locale={locale} game="guessfootballer" look={s.olLook} heading={t.friend} />
          ) : (
            <RaceCountdown table={table} locale={locale} game="guessfootballer" />
          )
        ) : undefined
      }
    >
      <div ref={boxRef} className={s.gf} data-gl-whole={full || undefined} style={full && fullH ? { height: fullH } : undefined}>
        {top}
        <div className={s.lay}>
          <div className={s.main}>{paper}</div>
          <div className={s.phoneDock}>
            {searchBox}
            {online && <RaceStrip table={table} locale={locale} emotes />}
            {rivalStrip}
            {doneRow}
            {!inMatch && !online && !run?.done && (
              <div className={s.phoneRow}>
                {hintBtn}
                <span className={s.grow} />
                {matchBtn()}
              </div>
            )}
            {!inMatch && !online && run?.done && <div className={s.phoneRow}>{matchBtn()}</div>}
            {!inMatch && !online && (
              <button type="button" className={s.link} onClick={playFriend}>
                {t.friend}
              </button>
            )}
          </div>
          {side}
        </div>
        {finding}
        {failed && <p className={s.fail}>{t.noData}</p>}
      </div>
    </GameShell>
  );
}

/** Who has won a match so far, or null while it can still go either way. */
function decide(a: Side, b: Side): 0 | 1 | "draw" | null {
  const settle = (x: Side, y: Side) => {
    // x has found him in n; y can only still win with fewer guesses
    if (!x.run.won) return false;
    if (y.run.won) return true;
    return y.run.done || y.run.g.length + 1 >= x.run.g.length;
  };
  if (a.run.done && b.run.done) return pick(a, b);
  if (settle(a, b) || settle(b, a)) return pick(a, b);
  return null;
}
function pick(a: Side, b: Side): 0 | 1 | "draw" {
  if (a.run.won && !b.run.won) return 0;
  if (b.run.won && !a.run.won) return 1;
  if (!a.run.won && !b.run.won) return "draw";
  if (a.run.g.length !== b.run.g.length) return a.run.g.length < b.run.g.length ? 0 : 1;
  return a.at <= b.at ? 0 : 1;
}

// ---------- small parts

const regionNames = new Map<string, Intl.DisplayNames>();
function countryName(cc: string, locale: Locale): string {
  if (cc === "EN" || cc === "SC" || cc === "WA" || cc === "NIR") return HOME[locale][cc];
  try {
    let d = regionNames.get(locale);
    if (!d) regionNames.set(locale, (d = new Intl.DisplayNames([locale], { type: "region" })));
    return d.of(cc) ?? cc;
  } catch {
    return cc;
  }
}

/** Flags: the site's flag files; the home nations are drawn here (they have no country code). */
function Flag({ cc }: { cc: string }) {
  if (cc === "EN" || cc === "SC" || cc === "WA" || cc === "NIR")
    return (
      <svg viewBox="0 0 30 20" className={s.fl} aria-hidden="true">
        {cc === "EN" && (
          <>
            <rect width="30" height="20" fill="#fff" />
            <rect x="12.5" width="5" height="20" fill="#c8102e" />
            <rect y="7.5" width="30" height="5" fill="#c8102e" />
          </>
        )}
        {cc === "SC" && (
          <>
            <rect width="30" height="20" fill="#0065bd" />
            <path d="M0 1.6 2.4 0 30 18.4 27.6 20ZM27.6 0 30 1.6 2.4 20 0 18.4Z" fill="#fff" />
          </>
        )}
        {cc === "WA" && (
          <>
            <rect width="30" height="10" fill="#fff" />
            <rect y="10" width="30" height="10" fill="#00b140" />
            <path d="M7 13c2-4 6-6 10-6 1.5-2 3.5-2.6 5.6-2l-1.4 2 2.2.7-2.8 1.4c.7 2.1 0 4.2-2.1 5.6l1.4 2.8-2.8-1.4-2.1 2.1-.7-2.8c-2.1.7-4.2 0-5.6-.7l-1.4 2.1z" fill="#d30731" />
          </>
        )}
        {cc === "NIR" && (
          <>
            <rect width="30" height="20" fill="#fff" />
            <rect x="12.5" width="5" height="20" fill="#c8102e" />
            <rect y="7.5" width="30" height="5" fill="#c8102e" />
            <circle cx="15" cy="10" r="4" fill="#fff" stroke="#c8102e" strokeWidth="1.5" />
          </>
        )}
      </svg>
    );
  return (
    // eslint-disable-next-line @next/next/no-img-element -- static export
    <img className={s.fl} src={`/flags/${cc.toLowerCase()}.svg`} alt="" />
  );
}
const Arrow = ({ up, label }: { up: boolean; label: string }) => (
  <svg viewBox="0 0 12 12" className={s.ar} role="img" aria-label={label}>
    <path d={up ? "M6 10V2M2.5 5.5 6 2l3.5 3.5" : "M6 2v8M2.5 6.5 6 10l3.5-3.5"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
/** Long club names shrink a little so they fit (never under the CSS floor). */
function fitOf(name: string): number {
  const longest = Math.max(...name.split(/[ -]/).map((w) => w.length));
  return longest ? Math.min(1, Math.round((6.4 / longest) * 1000) / 1000) : 1;
}
function mark(name: string, q: string): ReactNode {
  const f = q.trim();
  if (f.length < 2) return name;
  const i = name.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").indexOf(f.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, ""));
  if (i < 0 || name.normalize("NFKD").length !== name.length) return name;
  return (
    <>
      {name.slice(0, i)}
      <mark>{name.slice(i, i + f.length)}</mark>
      {name.slice(i + f.length)}
    </>
  );
}
function msLeftToday() {
  const n = new Date();
  const m = new Date(n);
  m.setHours(24, 0, 0, 0);
  return m.getTime() - n.getTime();
}
function fmtLeft(ms: number) {
  const sec = Math.floor(ms / 1000);
  return `${Math.floor(sec / 3600)}:${String(Math.floor((sec % 3600) / 60)).padStart(2, "0")}`;
}

/** The match's end: a closed scout file over the desk. */
function endCard(parts: EndParts, t: T, back: () => void): ReactNode {
  const { end } = parts;
  return (
    <div className={s.end}>
      <span className={s.clip} aria-hidden="true" />
      <div className={s.lab}>{t.match}</div>
      <h2>{end.title}</h2>
      {end.body && <p className={s.endBody}>{end.body}</p>}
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
      <div className={s.extra}>
        {parts.badges}
        {parts.rewards}
      </div>
      <div className={s.endRow}>
        <button type="button" className={s.match} onClick={end.primary.onClick} autoFocus>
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
