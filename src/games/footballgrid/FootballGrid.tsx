"use client";

// Football Grid: the page opens on today's grid (no start card: one tap and you're naming players). PLAY A MATCH finds an
// opponent (a rival who looks like any other player: Shoaib's rule of 29 Nov 2026) for a 1v1 tic-tac-toe of names; a friend
// plays you online through the table. Built to the approved canvas "Football Grid: looks and screens" (29 Nov 2026): club
// badges in kit colours, a shirt + pick rate over a name plate, one fluid layout (phones stack, anything wider than tall puts
// the grid left and the panel right).
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { getAccount } from "@/lib/account";
import { GameShell, type EndCard, type EndParts } from "../shared/GameShell";
import type { Mood } from "../shared/Mascot";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { useTable } from "../shared/useTable";
import { useOnlineRound } from "../shared/useOnlineRound";
import { OnlineOverlay, useOnlineClose } from "../shared/Online";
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
  TURN_S, answers, botGuess, dailyGrid, dailyGuess, hintFor, lineOf, makeGrid, matchGuess, named, newDaily, newMatch,
  prepare, rng, search, type Daily, type Db, type Grid, type Match, type Pre,
} from "./engine";
import { catView, countryName, type CatView } from "./kits";
import { TEXT, fill, type T } from "./strings";
import { fgSfx } from "./audio";
import s from "./footballgrid.module.css";
import { byBand } from "../shared/rivalSkill";

const DATA = "/footballgrid/players.json?v=1";
const LOCAL: Partial<Record<Locale, string>> = { ja: "/footballgrid/names.ja.json?v=1", ko: "/footballgrid/names.ko.json?v=1" };
const SHIRT = "M30 8 L42 4 Q50 13 58 4 L70 8 L94 22 L83 42 L72 35 L72 96 L28 96 L28 35 L17 42 L6 22 Z";
const dailyKey = (day: string) => `gl-fgrid-daily-${day}`;
const RARE = 5;

/** The player list is shared by every Football Grid on the page (loaded once). */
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

type Stats = Map<number, { total: number; by: Map<number, number> }>;
type Phase = "daily" | "finding" | "found" | "match";

export function FootballGrid({ locale }: { locale: Locale }) {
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
  // anything wider than tall names in the side panel; phones in a sheet over the keyboard (the CSS's container query)
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const measure = () => setWide(el.clientWidth >= el.clientHeight * 1.2);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const day = useMemo(() => todayKey(), []);
  const [daily, setDaily] = useState<Daily>(() => newDaily(day));
  const [stats, setStats] = useState<Stats>(new Map());
  const [hinted, setHinted] = useState<{ cell: number; p: number } | null>(null);

  const [phase, setPhase] = useState<Phase>("daily");
  const [rival, setRival] = useState<Rival | null>(null);
  const [match, setMatch] = useState<Match | null>(null);
  const [count, setCount] = useState(3);
  const [clock, setClock] = useState(TURN_S);
  const [online, setOnline] = useState(false);

  const [sel, setSel] = useState<number | null>(null);
  const [q, setQ] = useState("");
  const [hi, setHi] = useState(0);
  const [note, setNote] = useState<{ text: string; kind: "ok" | "bad" | "info" } | null>(null);
  const [pop, setPop] = useState<number | null>(null);
  useEffect(() => {
    if (!note) return;
    const id = window.setTimeout(() => setNote(null), 3400);
    return () => clearTimeout(id);
  }, [note]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    addFontCss("/fonts/footballgrid.css");
    setProfile(loadProfile());
    loadPre(locale)
      .then(setPre)
      .catch(() => setFailed(true));
    try {
      const raw = localStorage.getItem(dailyKey(day));
      if (raw) setDaily({ ...newDaily(day), ...(JSON.parse(raw) as Daily) });
    } catch {
      /* storage off */
    }
    takeDailyLink();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const dgrid = useMemo(() => (pre ? dailyGrid(pre, day) : null), [pre, day]);

  // today's pick counts (the rarity on each square)
  const loadStats = useCallback(() => {
    fetch(`/api/fgrid?day=${day}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { c?: [number, number, number][] } | null) => {
        if (!d?.c) return;
        const m: Stats = new Map();
        for (const [cell, p, n] of d.c) {
          let e = m.get(cell);
          if (!e) m.set(cell, (e = { total: 0, by: new Map() }));
          e.total += n;
          e.by.set(p, n);
        }
        setStats(m);
      })
      .catch(() => {});
  }, [day]);
  useEffect(() => {
    loadStats();
  }, [loadStats]);

  const saveDaily = (d: Daily) => {
    setDaily(d);
    try {
      localStorage.setItem(dailyKey(d.day), JSON.stringify(d));
    } catch {
      /* storage off */
    }
  };
  /** A square's likely spread of picks before many people have played it: the better known an answer, the more often
   *  it's picked (weights fall off with its place among that square's answers). Blended with the real counts as they come. */
  const priors = useMemo(() => {
    const m = new Map<number, Map<number, number>>();
    if (!pre || !dgrid) return m;
    for (let c = 0; c < 9; c++) {
      const a = answers(pre, dgrid, c);
      const w = a.map((_, i) => 1 / Math.pow(i + 1, 1.1));
      const sum = w.reduce((x, y) => x + y, 0) || 1;
      m.set(c, new Map(a.map((p, i) => [p, w[i] / sum])));
    }
    return m;
  }, [pre, dgrid]);
  const PRIOR = 12;
  const pctOf = (cell: number, p: number): number | null => {
    const e = stats.get(cell);
    const prior = priors.get(cell)?.get(p);
    if (prior === undefined) return null;
    const n = e?.by.get(p) ?? 0, total = e?.total ?? 0;
    return Math.max(1, Math.min(100, Math.round(((n + PRIOR * prior) / (total + PRIOR)) * 100)));
  };
  const rarity = (d: Daily) =>
    d.picks.reduce((sum, p, c) => sum + (p < 0 ? 100 : pctOf(c, p) ?? 100), 0);

  // ---------- the table (a friend's match)
  const table = useTable({ game: "footballgrid", locale });
  const round = useOnlineRound({ table, locale, game: "footballgrid", active: online, profile, setProfile, setEnd, say });
  const view = round.view;
  const og = online ? ((view?.g as Match | undefined) ?? null) : null;
  const shownMatch = online ? og : match;
  const me = online ? (view?.you ?? 0) : 0;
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
    } else if (peekPlayLink()) setOnline(true); // Friends' Invite / a challenge: the online card takes it from here
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const playFriend = () => {
    unlock();
    setSel(null);
    setOnline(true);
    setEnd(null);
  };
  useEffect(() => {
    if (online && og && view?.status === "playing") setPhase("match");
  }, [online, og, view?.status]);

  // ---------- what the grid shows right now
  const inMatch = phase === "match" && !!shownMatch;
  const grid: Grid | null = inMatch ? shownMatch!.g : phase === "daily" ? dgrid : (match?.g ?? dgrid);
  const views = useMemo(() => {
    if (!pre || !grid) return null;
    const v = (k: string) => catView(k, pre.db.clubs, pre.db.names, pre.db.countries, pre.db.feats, locale, t);
    return { rows: grid.rows.map(v), cols: grid.cols.map(v) };
  }, [pre, grid, locale, t]);

  const myTurn = inMatch && shownMatch!.winner === null && shownMatch!.turn === me && (!online || round.myTurn);
  const canName = (cell: number) => {
    if (!pre || !grid) return false;
    if (inMatch) return myTurn && shownMatch!.own[cell] < 0;
    return phase === "daily" && !daily.done && daily.picks[cell] < 0;
  };
  const results = useMemo(() => (pre && sel !== null ? search(pre, q, 6) : []), [pre, q, sel]);
  useEffect(() => setHi(0), [q]);
  const openCell = (cell: number) => {
    if (!canName(cell)) {
      if (!inMatch && daily.picks[cell] >= 0) setPop(pop === cell ? null : cell);
      return;
    }
    unlock();
    fgSfx("tap");
    setPop(null);
    setSel(cell);
    setQ("");
    setNote(null);
  };
  const closeSheet = () => {
    setSel(null);
    setQ("");
  };

  const playerName = (p: number) => pre?.db.p[p]?.[0] ?? "";
  const localName = (p: number) => {
    const l = pre?.local?.[p];
    return l ? (pre!.db.p[p][0] === l ? l : pre!.db.p[p][0]) : playerName(p);
  };

  // ---------- naming a player
  const choose = (p: number) => {
    if (!pre || !grid || sel === null) return;
    const cell = sel;
    const name = playerName(p);
    if (inMatch) {
      closeSheet();
      if (online) {
        table.send({ t: "move", m: { cell, p } });
        return;
      }
      const m = matchGuess(pre, match!, 0, cell, p);
      if (m) applyMatch(m);
      return;
    }
    const d: Daily = { ...daily, picks: daily.picks.slice(), helped: daily.helped.slice() };
    const r = dailyGuess(pre, grid, d, cell, p);
    if (r === "used") {
      setNote({ text: fill(t.used, { name }), kind: "bad" });
      fgSfx("wrong");
      return;
    }
    if (r === "full") return;
    if (hinted?.cell === cell) d.helped.push(cell);
    saveDaily(d);
    if (r === "ok") {
      fgSfx("right");
      setNote({ text: fill(t.right, { name }), kind: "ok" });
      closeSheet();
      fetch("/api/fgrid", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ day, cell, p }) })
        .then(() => setTimeout(loadStats, 70_000))
        .catch(() => {});
      // count our own pick at once
      setStats((old) => {
        const m: Stats = new Map(old);
        const e = m.get(cell) ?? { total: 0, by: new Map<number, number>() };
        const by = new Map(e.by);
        by.set(p, (by.get(p) ?? 0) + 1);
        m.set(cell, { total: e.total + 1, by });
        return m;
      });
    } else {
      fgSfx("wrong");
      setNote({ text: fill(t.wrong, { name }), kind: "bad" });
    }
  };

  // the daily is over: record it once
  useEffect(() => {
    if (!daily.done || !pre) return;
    const key = `gl-fgrid-rec-${daily.day}`;
    try {
      if (localStorage.getItem(key)) return;
      localStorage.setItem(key, "1");
    } catch {
      return;
    }
    closeSheet();
    const p = profile ?? loadProfile();
    const n = named(daily);
    const r = recordGame(p, {
      won: n > 0,
      score: Math.max(0, 1000 - rarity(daily)),
      difficulty: "footballgrid-daily",
      daily: daily.day,
      ...(daily.helped.length ? { practice: true } : {}),
    });
    setProfile({ ...p });
    fgSfx(n >= 7 ? "win" : "end");
    say(n >= 7 ? "win" : "happy", fill(t.doneHead, { n, r: rarity(daily) }));
    void r;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [daily.done, pre]);

  // Hops' hint (the daily only)
  const hint = () => {
    if (!pre || !grid || sel === null || daily.hints <= 0) return;
    const p = hintFor(pre, grid, sel, daily.picks, rng(Date.now()));
    if (p < 0) return;
    const [name, by] = pre.db.p[p];
    const last = name.split(" ").pop() ?? name;
    setHinted({ cell: sel, p });
    saveDaily({ ...daily, hints: daily.hints - 1 });
    setNote({ text: fill(t.hintLine, { y: by || "?", l: last.slice(0, 2) }), kind: "info" });
    say("think", fill(t.hintLine, { y: by || "?", l: last.slice(0, 2) }));
  };

  // ---------- a match against a rival who looks like any other player
  const timers = useRef<number[]>([]);
  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => clearTimers, []);
  const matchRef = useRef<Match | null>(null);
  matchRef.current = match;
  const play = (keep = false) => {
    if (!pre) return;
    unlock();
    clearTimers();
    closeSheet();
    setEnd(null);
    setPop(null);
    setNote(null);
    const r = keep && rival ? rival : matchRival(locale, rival?.name, "footballgrid", embedded);
    setRival(r);
    const m = newMatch(makeGrid(pre, `fgm-${Date.now()}-${Math.random()}`), Math.random() < 0.5 ? 0 : 1);
    setMatch(m);
    setPhase(keep || r.hops ? "found" : "finding");
    if (!keep && !r.hops) timers.current.push(window.setTimeout(() => setPhase((ph) => (ph === "finding" ? "found" : ph)), findMs()));
  };
  // found: a short count to kick-off
  useEffect(() => {
    if (phase !== "found") return;
    setCount(3);
    let n = 3;
    const id = window.setInterval(() => {
      n--;
      if (n <= 0) {
        clearInterval(id);
        setPhase("match");
        fgSfx("whistle");
      } else setCount(n);
    }, 800);
    return () => clearInterval(id);
  }, [phase]);
  const cancel = () => {
    clearTimers();
    setPhase("daily");
    setMatch(null);
  };
  const toDaily = () => {
    clearTimers();
    closeSheet();
    setEnd(null);
    setPhase("daily");
    setMatch(null);
    if (online) {
      table.leave();
      setOnline(false);
    }
  };

  const applyMatch = (m: Match) => {
    setMatch(m);
    const l = m.last;
    if (l && l.seat === 0) {
      if (l.ok) fgSfx("right");
      else {
        fgSfx("wrong");
        setNote({ text: l.p < 0 ? t.timeUp : t.youMissed, kind: "bad" });
      }
    }
  };
  // the rival's turn
  useEffect(() => {
    if (online || phase !== "match" || !match || !pre || match.winner !== null || match.turn !== 1) return;
    setNote({ text: fill(t.thinking, { name: rival?.name ?? "" }), kind: "info" });
    const wait = 2200 + Math.random() * 4800;
    const id = window.setTimeout(() => {
      const cur = matchRef.current;
      if (!cur || cur.turn !== 1 || cur.winner !== null) return;
      const g = botGuess(pre, cur, 1, Math.random, byBand(rival?.level ?? 13, [0.55, 0.68, 0.78, 0.86, 0.93]));
      const nm = matchGuess(pre, cur, 1, g.cell, g.p) ?? matchGuess(pre, cur, 1, -1, -1);
      if (!nm) return;
      setMatch(nm);
      fgSfx(nm.last?.ok ? "them" : "wrong");
      setNote({
        text: nm.last?.ok ? fill(t.theyGot, { name: rival?.name ?? "", p: playerName(nm.last.p) }) : fill(t.theyMissed, { name: rival?.name ?? "" }),
        kind: "info",
      });
    }, wait);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, phase, match?.moves, match?.turn, pre]);
  // your turn's clock
  useEffect(() => {
    if (!inMatch || !myTurn) return;
    setClock(TURN_S);
    const started = Date.now();
    const id = window.setInterval(() => {
      const left = Math.max(0, TURN_S - Math.floor((Date.now() - started) / 1000));
      setClock(left);
      if (left <= 0) {
        clearInterval(id);
        closeSheet();
        if (online) table.send({ t: "move", m: { cell: -1, p: -1 } });
        else if (matchRef.current && pre) {
          const nm = matchGuess(pre, matchRef.current, 0, -1, -1);
          if (nm) applyMatch(nm);
        }
      }
    }, 250);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inMatch, myTurn, shownMatch?.moves]);
  // online: what the other side did
  const seenMove = useRef(-1);
  useEffect(() => {
    if (!online || !og?.last || og.moves === seenMove.current) return;
    seenMove.current = og.moves;
    const l = og.last;
    const who = round.nameOf(l.seat);
    if (l.seat === me) {
      fgSfx(l.ok ? "right" : "wrong");
      if (!l.ok) setNote({ text: l.p < 0 ? t.timeUp : t.youMissed, kind: "bad" });
    } else {
      fgSfx(l.ok ? "them" : "wrong");
      setNote({ text: l.ok ? fill(t.theyGot, { name: who, p: playerName(l.p) }) : fill(t.theyMissed, { name: who }), kind: "info" });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, og?.moves]);

  // the match ends (offline): the end card
  useEffect(() => {
    if (online || !match || match.winner === null || phase !== "match") return;
    const won = match.winner === 0, drew = match.winner === "draw";
    fgSfx(won ? "win" : "end");
    const id = window.setTimeout(() => {
      const r = finishVs("footballgrid", "online", drew ? "draw" : won ? "won" : "lost", profile, !!rival?.hops);
      setProfile(r.profile);
      const mine = match.own.filter((o) => o === 0).length, theirs = match.own.filter((o) => o === 1).length;
      setEnd({
        result: drew ? "draw" : won ? "won" : "lost",
        title: drew ? t.draw : won ? t.youWin : fill(t.theyWin, { name: rival?.name ?? "" }),
        body: `${mine} – ${theirs}`,
        cells: [
          { label: t.you, value: fill(t.squares, { n: mine }) },
          { label: rival?.name ?? t.oppTag, value: fill(t.squares, { n: theirs }) },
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
    }, 1400);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [match?.winner, online, phase]);

  // test hook: only when a test sets window.__GL_TEST__ before the page loads
  useEffect(() => {
    const w = window as unknown as { __GL_TEST__?: boolean; __fg?: unknown };
    if (!w.__GL_TEST__ || !pre || !grid) return;
    w.__fg = {
      answers: (cell: number) => answers(pre, grid, cell, 50).filter((p) => !(shownMatch?.pick ?? daily.picks).includes(p)).map((p) => pre.db.p[p][0]),
      match: () => shownMatch,
      daily: () => daily,
      seat: () => me,
    };
  });

  // ---------- keys: arrows move through the results, Enter picks, Escape closes
  useEffect(() => {
    if (sel === null) return;
    const on = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSheet();
      else if (e.key === "ArrowDown") {
        e.preventDefault();
        setHi((h) => Math.min(results.length - 1, h + 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setHi((h) => Math.max(0, h - 1));
      } else if (e.key === "Enter" && results[hi] !== undefined) {
        e.preventDefault();
        choose(results[hi]);
      }
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sel, results, hi]);

  // ---------- share the daily (no names, just which squares and how rare)
  const share = async () => {
    const rows = [0, 1, 2]
      .map((r) => [0, 1, 2].map((c) => (daily.picks[r * 3 + c] >= 0 ? ((pctOf(r * 3 + c, daily.picks[r * 3 + c]) ?? 100) <= RARE ? "🟨" : "🟩") : "⬜")).join(""))
      .join("\n");
    const text = `${t.shareText} ${fill(t.daily, { n: dailyNumber(day) })}\n${fill(t.doneHead, { n: named(daily), r: rarity(daily) })}\n${rows}`;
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
  const own = (cell: number) => (inMatch ? shownMatch!.own[cell] : -1);
  const pickAt = (cell: number) => (inMatch ? shownMatch!.pick[cell] : phase === "daily" ? daily.picks[cell] : -1);
  const winLine = inMatch ? lineOf(shownMatch!.own) : null;
  const oppName = online ? round.nameOf(1 - me) || t.oppTag : (rival?.name ?? t.oppTag);
  const mineCount = inMatch ? shownMatch!.own.filter((o) => o === me).length : 0;
  const theirCount = inMatch ? shownMatch!.own.filter((o) => o >= 0 && o !== me).length : 0;

  const cellNode = (cell: number) => {
    const p = pickAt(cell);
    const o = own(cell);
    const r = Math.floor(cell / 3), c = cell % 3;
    const label = views ? `${views.rows[r].full} × ${views.cols[c].full}` : "";
    if (sel === cell)
      return (
        <button key={cell} type="button" className={`${s.cell} ${s.sel}`} aria-label={label} onClick={() => setSel(null)}>
          <span>{t.nameIt}</span>
        </button>
      );
    if (p >= 0 && pre && views) {
      const name = localName(p);
      const plate = plateName(name);
      const pct = inMatch ? null : pctOf(cell, p);
      const who = o < 0 ? null : o === me ? "you" : "them";
      const kit = views.cols[c].kind === "f" ? views.rows[r].kit : views.cols[c].kit;
      return (
        <button
          key={cell}
          type="button"
          className={`${s.cell} ${s.full} ${who === "you" ? s.you : who === "them" ? s.them : ""} ${winLine?.includes(cell) ? s.win : ""}`}
          aria-label={`${label}: ${name}`}
          onClick={() => openCell(cell)}
        >
          {who && <span className={`${s.tag} ${who === "you" ? s.tagYou : s.tagThem}`}>{who === "you" ? t.you : oppTagName(oppName)}</span>}
          <span className={s.ctop}>
            <svg className={s.shirt} viewBox="0 0 100 100" aria-hidden="true">
              <path d={SHIRT} fill={kit.shirt} stroke="#10200f" strokeWidth="5" strokeLinejoin="round" />
            </svg>
            {pct !== null && (
              <span className={`${s.pct} ${pct <= RARE ? s.rare : ""}`}>
                <small>{pct <= RARE ? t.rare : t.picked}</small>
                {pct}%
              </span>
            )}
          </span>
          <span className={s.plate} style={{ ["--fit" as string]: fitOf(plate) }}>
            {plate}
          </span>
        </button>
      );
    }
    if (phase === "daily" && daily.done && p < 0)
      return (
        <div key={cell} className={`${s.cell} ${s.miss}`}>
          <span>{t.missed}</span>
        </div>
      );
    const can = canName(cell);
    return (
      <button key={cell} type="button" className={`${s.cell} ${s.empty}`} aria-label={label} disabled={!can} onClick={() => openCell(cell)}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
          <path d="M12 5v14M5 12h14" />
        </svg>
      </button>
    );
  };

  const gridNode = views ? (
    <div className={s.grid} role="grid">
      <div />
      {views.cols.map((v, i) => (
        <Badge key={i} v={v} />
      ))}
      {[0, 1, 2].map((r) => [<RowHead key={`r${r}`} v={views.rows[r]} />, ...[0, 1, 2].map((c) => cellNode(r * 3 + c))])}
    </div>
  ) : (
    <div className={`${s.grid} ${s.skeleton}`} aria-busy="true">
      <div />
      {Array.from({ length: 15 }, (_, i) => (
        <div key={i} className="gl-shimmer" />
      ))}
    </div>
  );

  // the naming sheet / panel
  const selView = sel !== null && views ? { r: views.rows[Math.floor(sel / 3)], c: views.cols[sel % 3] } : null;
  const namer =
    selView && sel !== null ? (
      <div className={s.namer} role="dialog" aria-label={`${selView.r.full} × ${selView.c.full}`}>
        <div className={s.namerTop}>
          <div className={s.chips}>
            <Chip v={selView.r} />
            <span className={s.times}>×</span>
            <Chip v={selView.c} />
          </div>
          {inMatch ? (
            <span className={s.clockDark}>{`0:${String(clock).padStart(2, "0")}`}</span>
          ) : (
            <button type="button" className={s.x} aria-label={t.close} onClick={closeSheet}>
              <Ico n="x" />
            </button>
          )}
        </div>
        <label className={s.search}>
          <Ico n="search" />
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t.type}
            aria-label={t.type}
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="go"
          />
        </label>
        {note && <p className={`${s.note} ${note.kind === "bad" ? s.bad : note.kind === "ok" ? s.good : ""}`}>{note.text}</p>}
        <ul className={s.res}>
          {results.map((p, i) => {
            const [name, by, cs] = pre!.db.p[p];
            const shown = localName(p);
            const where = cs.length ? countryName(pre!.db.countries[cs[0]], locale, t) : "";
            return (
              <li key={p} className={i === hi ? s.hi : undefined} onMouseEnter={() => setHi(i)}>
                <div>
                  <b>{mark(shown, q)}</b>
                  <span>
                    {[where, by ? fill(t.born, { y: by }) : ""].filter(Boolean).join(" · ")}
                    {shown !== name ? ` · ${name}` : ""}
                  </span>
                </div>
                <button type="button" className={s.pick} onClick={() => choose(p)}>
                  {t.pick}
                </button>
              </li>
            );
          })}
          {q.trim().length >= 2 && !results.length && <li className={s.none}>{t.none}</li>}
        </ul>
        {!inMatch && (
          <div className={s.namerFoot}>
            <button type="button" className={s.hintSmall} onClick={hint} disabled={daily.hints <= 0}>
              <span className={s.hops}>
                <HopFace mood="think" />
              </span>
              {daily.hints > 0 ? `${t.hint} · ${fill(t.hintsLeft, { n: daily.hints })}` : t.hintNone}
            </button>
            <span className={s.keys}>{t.keys}</span>
          </div>
        )}
      </div>
    ) : null;

  // the popover: a named player's full name, country, club and pick rate
  const popNode =
    pop !== null && pre && views && daily.picks[pop] >= 0 ? (
      <div className={s.popWrap} onClick={() => setPop(null)}>
        <div className={s.pop} onClick={(e) => e.stopPropagation()} role="dialog" aria-label={playerName(daily.picks[pop])}>
          <h3>{localName(daily.picks[pop])}</h3>
          <div className={s.chips}>
            <Chip v={views.rows[Math.floor(pop / 3)]} />
            <Chip v={views.cols[pop % 3]} />
          </div>
          <p>
            {(() => {
              const pc = pctOf(pop, daily.picks[pop]);
              return pc === null ? t.noStats : (
                <>
                  <b>{fill(t.popPick, { p: pc })}</b> {pc <= RARE ? t.popRare : ""}
                </>
              );
            })()}
          </p>
          <button type="button" className={s.ghostDark} onClick={() => setPop(null)}>
            {t.close}
          </button>
        </div>
      </div>
    ) : null;

  const pill =
    phase === "daily"
      ? `${fill(t.daily, { n: dailyNumber(day) })} · ${daily.done ? t.doneTag : fill(t.left, { n: daily.guesses })}`
      : t.match;
  const left = Math.max(0, msLeftToday());
  const top = (
    <div className={s.top}>
      {phase === "daily" ? (
        <span className={s.rbGap} />
      ) : (
        <button type="button" className={s.rb} aria-label={t.menu} onClick={toDaily}>
          <Ico n="back" />
        </button>
      )}
      <span className={s.pill}>
        <span>{pill}</span>
      </span>
      <AudioMenu locale={locale} className={s.rb} noMusic />
      <button
        type="button"
        className={s.rb}
        aria-label="Full screen"
        aria-pressed={full}
        onClick={() => toggleFull(full, touch)}
      >
        <Ico n={full ? "exit" : "full"} />
      </button>
      {/* the frame's own exit has nowhere to show: this game's button is the way in and out */}
      <span data-player-tools="" className={s.slot} />
    </div>
  );

  let head: ReactNode = null;
  let panel: ReactNode = null;
  if (phase === "daily") {
    head = daily.done ? (
      <div className={s.head}>
        <h2>{fill(t.doneHead, { n: named(daily), r: rarity(daily) })}</h2>
        <p>{t.doneSub}</p>
      </div>
    ) : (
      <div className={s.head}>
        <h2>{t.head}</h2>
        <p>{t.sub}</p>
      </div>
    );
    panel = (
      <div className={s.panel}>
        {daily.done ? (
          <div className={s.row}>
            <button type="button" className={s.ghost} onClick={share} aria-live="polite">
              <Ico n="share" />
              {copied ? t.copied : t.share}
            </button>
            <button type="button" className={s.link} onClick={playFriend}>
              {t.friend}
            </button>
            <span className={s.count}>
              <b>{fmtLeft(left)}</b>
              {t.next}
            </span>
          </div>
        ) : (
          <div className={s.row}>
            <button type="button" className={s.hintChip} onClick={() => openCell(daily.picks.findIndex((x) => x < 0))} disabled={!pre}>
              <span className={s.hops}>
                <HopFace mood="think" />
              </span>
              <span>
                <b>{t.hint}</b>
                <small>{fill(t.hintsLeft, { n: daily.hints })}</small>
              </span>
            </button>
            <button type="button" className={s.link} onClick={playFriend}>
              {t.friend}
            </button>
            <span className={s.count}>
              <b>{`${named(daily)} / 9`}</b>
              {t.named}
            </span>
          </div>
        )}
        <button type="button" className={s.btn} data-gl-play="" data-loading={!pre || undefined} onClick={() => play(false)} disabled={!pre}>
          {t.play}
          <small>{failed ? t.noTable : pre ? t.playSub : t.loading}</small>
        </button>
      </div>
    );
  } else if (inMatch) {
    const sm = shownMatch!;
    const theirs = sm.winner === null && sm.turn !== me;
    panel = (
      <div className={`${s.panel} ${s.panelTop}`}>
        <div className={s.score}>
          <div className={sm.turn === me && sm.winner === null ? s.on : undefined}>
            <span className={s.dot} style={{ background: "#ffd84a" }} />
            <div>
              <b>{t.you}</b>
              <small>{`${mineCount} / 9`}</small>
            </div>
          </div>
          <div className={theirs ? s.onThem : undefined}>
            <span className={s.dot} style={{ background: "#7fd3ff" }} />
            <div>
              <b>{oppName}</b>
              <small>{`${theirCount} / 9`}</small>
            </div>
          </div>
        </div>
        {sm.winner === null && (
          <div className={s.turn}>
            <div>
              <div className={theirs ? s.turnThem : s.turnYou}>{theirs ? fill(t.theirTurn, { name: oppName.toUpperCase() }) : t.yourTurn}</div>
              <div className={s.turnSub}>{note?.text ?? (theirs ? fill(t.thinking, { name: oppName }) : t.tapSquare)}</div>
            </div>
            {!theirs && <span className={s.clock}>{`0:${String(clock).padStart(2, "0")}`}</span>}
          </div>
        )}
        <p className={s.small}>{fill(t.rules, { s: TURN_S })}</p>
      </div>
    );
  } else {
    head = (
      <div className={s.head}>
        <h2>{phase === "finding" ? t.finding : fill(t.kickoff, { n: count })}</h2>
      </div>
    );
    panel = <div className={s.panel} />;
  }

  const finding =
    (phase === "finding" || phase === "found") && rival ? (
      <div className={s.dim}>
        <div className={s.foundCard} role="status" aria-live="polite">
          {phase === "finding" ? (
            <>
              <div className={s.spin} aria-hidden="true" />
              <b className={s.findTitle}>{t.finding}</b>
              <button type="button" className={s.ghostDark} onClick={cancel}>
                {t.cancel}
              </button>
            </>
          ) : (
            <>
              <div className={s.kicker}>{t.found}</div>
              <div className={s.vs}>
                <div className={s.player}>
                  <div className={s.ava} style={{ background: "#ffd84a" }}>
                    {(getAccount()?.user.username ?? t.you).slice(0, 1).toUpperCase()}
                  </div>
                  <b>{t.you}</b>
                </div>
                <div className={s.vsMark}>VS</div>
                <div className={s.player}>
                  <div className={s.ava} style={{ background: "#7fd3ff" }}>
                    {rival.hops ? <img src="/hop/face-happy.svg" alt="" style={{ width: "100%", height: "100%", borderRadius: "inherit" }} /> : rival.name.replace(/[^\p{L}\p{N}]/gu, "").slice(0, 1).toUpperCase() || "?"}
                    {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                    <img className={s.avaFlag} src={rivalBadge(rival)} alt="" />
                  </div>
                  <b>{rival.name}</b>
                  {!rival.hops && <span>{fill(t.level, { n: rival.level })}</span>}
                </div>
              </div>
              <div className={s.bigCount}>{count}</div>
              <p className={s.rulesLine}>{fill(t.rules, { s: TURN_S })}</p>
            </>
          )}
        </div>
      </div>
    ) : null;

  return (
    <GameShell
      locale={locale}
      scene="footballgrid"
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
      help={t.sub}
      lesson={null}
      teach={null}
      edge
      noCoach
      noAudio
      noMusic
      hopInside
      look={s.look}
      overlay={online && !og ? <OnlineOverlay table={table} locale={locale} game="footballgrid" look={s.olLook} heading={t.friend} /> : undefined}
    >
      <div
        ref={boxRef}
        className={s.fg}
        data-gl-whole={full || undefined}
        style={full && fullH ? { height: fullH } : undefined}
        data-match={inMatch || undefined}
      >
        <div className={s.lines} aria-hidden="true" />
        <div className={`${s.lay} ${views?.rows.some((v) => v.kind !== "n") ? s.clubRows : ""}`}>
          <div className={s.gcol}>{gridNode}</div>
          <div className={s.side}>
            {top}
            {head}
            {sel !== null && wide && <div className={s.wideNamer}>{namer}</div>}
            {panel}
          </div>
        </div>
        {sel !== null && !wide && (
          <div className={s.sheetWrap} onClick={closeSheet}>
            <div className={s.sheet} onClick={(e) => e.stopPropagation()}>
              {namer}
            </div>
          </div>
        )}
        {note && sel === null && phase === "daily" && <div className={`${s.toast} ${note.kind === "bad" ? s.bad : s.good}`}>{note.text}</div>}
        {popNode}
        {finding}
        {failed && <p className={s.fail}>{t.noTable}</p>}
      </div>
    </GameShell>
  );
}

// ---------- small parts

function Badge({ v, row }: { v: CatView; row?: boolean }) {
  return (
    <div className={`${s.badge} ${v.kind !== "c" ? s.feat : ""} ${row ? s.rowBadge : ""}`} style={{ ["--bg" as string]: v.kit.bg, ["--ink" as string]: v.kit.ink, ["--band" as string]: v.kit.band }} title={v.full}>
      <i className={s.band} />
      {v.kind === "f" && <span className={s.ico}>{v.feat === "wc" ? <Trophy /> : <Cup />}</span>}
      {v.kind === "n" && <Flag cc={v.cc!} size={30} />}
      <b style={{ ["--fit" as string]: Math.min(1, Math.round((8 / Math.max(...v.name.split(/[ -]/).map((w) => w.length))) * 1000) / 1000) }}>{v.name}</b>
    </div>
  );
}
function RowHead({ v }: { v: CatView }) {
  if (v.kind !== "n") return <Badge v={v} row />;
  return (
    <div className={s.rowh}>
      <Flag cc={v.cc!} />
      <b>{v.name}</b>
    </div>
  );
}
function Chip({ v }: { v: CatView }) {
  if (v.kind === "n")
    return (
      <span className={s.chip}>
        <Flag cc={v.cc!} size={22} />
        {v.name}
      </span>
    );
  return (
    <span className={`${s.chip} ${s.club}`} style={{ ["--bg" as string]: v.kit.bg, ["--ink" as string]: v.kit.ink }}>
      {v.full}
    </span>
  );
}

/** Round flags: the site's flag files, the home nations drawn here (they have no country code). */
function Flag({ cc, size }: { cc: string; size?: number }) {
  const st = size ? { width: size, height: size } : undefined;
  if (cc === "EN" || cc === "SC" || cc === "WA")
    return (
      <svg className={s.flag} style={st} viewBox="0 0 40 40" aria-hidden="true">
        <clipPath id={`fgf-${cc}`}>
          <circle cx="20" cy="20" r="18" />
        </clipPath>
        <g clipPath={`url(#fgf-${cc})`}>
          {cc === "EN" && (
            <>
              <rect width="40" height="40" fill="#fff" />
              <rect x="16.5" width="7" height="40" fill="#d0202f" />
              <rect y="16.5" width="40" height="7" fill="#d0202f" />
            </>
          )}
          {cc === "SC" && (
            <>
              <rect width="40" height="40" fill="#0065bd" />
              <path d="M0 4L4 0L40 36L36 40ZM36 0L40 4L4 40L0 36Z" fill="#fff" />
            </>
          )}
          {cc === "WA" && (
            <>
              <rect width="40" height="20" fill="#fff" />
              <rect y="20" width="40" height="20" fill="#00b140" />
              <path d="M9 25c3-6 8-9 14-9 2-3 5-4 8-3l-2 3 3 1-4 2c1 3 0 6-3 8l2 4-4-2-3 3-1-4c-3 1-6 0-8-1l-2 3z" fill="#d30731" />
            </>
          )}
        </g>
        <circle cx="20" cy="20" r="18" fill="none" stroke="#f4f7f2" strokeWidth="2.4" />
      </svg>
    );
  return (
    <span className={s.flagImg} style={st}>
      {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
      <img src={`/flags/${cc.toLowerCase()}.svg`} alt="" />
    </span>
  );
}

const Trophy = () => (
  <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true">
    <path d="M7 3h10v4a5 5 0 0 1-10 0z" fill="#e9c46a" />
    <path d="M7 5H4a3 3 0 0 0 3 4M17 5h3a3 3 0 0 1-3 4" fill="none" stroke="#e9c46a" strokeWidth="1.8" />
    <path d="M11 12h2v4h-2zM8 20h8v-2H8z" fill="#e9c46a" />
  </svg>
);
const Cup = () => (
  <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true">
    <path d="M8 3h8l-1 7a3 3 0 0 1-6 0z" fill="#c9d3e0" />
    <path d="M8.5 5C4 4 4 11 9.4 11M15.5 5c4.5-1 4.5 6-.9 6" fill="none" stroke="#c9d3e0" strokeWidth="1.8" />
    <path d="M11 13h2v4h-2zM8 20h8v-2.4H8z" fill="#c9d3e0" />
  </svg>
);
const ICONS: Record<string, ReactNode> = {
  back: <path d="M15 5l-7 7 7 7" />,
  full: <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />,
  exit: <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />,
  share: <path d="M12 3v12M7 8l5-5 5 5M5 14v6h14v-6" />,
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16l4.5 4.5" />
    </>
  ),
  x: <path d="M6 6l12 12M18 6L6 18" />,
};
const Ico = ({ n }: { n: string }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {ICONS[n]}
  </svg>
);

/** The name plate shows the surname (or the one name a player goes by). */
function plateName(name: string): string {
  const parts = name.split(" ");
  if (parts.length < 2) return name;
  // particles stay with the surname: "ter Stegen", "Van Dijk", "Di María", "Mac Allister"
  const low = /^(de|da|di|del|der|den|van|von|ter|ten|le|la|dos|das|mac|mc|el|al|bin)$/i;
  let i = parts.length - 1;
  while (i > 1 && low.test(parts[i - 1])) i--;
  // "Vinícius Júnior", "Ronaldo Nazário": two-word names keep both when the last is a suffix
  if (/^(júnior|junior|jr\.?|filho|neto|sobrinho)$/i.test(parts[parts.length - 1])) return parts.slice(-2).join(" ");
  return parts.slice(i).join(" ");
}
/** Long single words shrink a little so they fit on one line (never under 12 px: the CSS floor). */
function fitOf(name: string): number {
  const longest = Math.max(...name.split(/[ -]/).map((w) => w.length));
  return longest ? Math.min(1, Math.round((9.8 / longest) * 1000) / 1000) : 1;
}
const oppTagName = (n: string) => (n.length > 7 ? n.slice(0, 6) + "…" : n).toUpperCase();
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
  const s = Math.floor(ms / 1000);
  return `${Math.floor(s / 3600)}:${String(Math.floor((s % 3600) / 60)).padStart(2, "0")}`;
}

/** The match's end: the result over the dimmed pitch, in the game's look. */
function endCard(parts: EndParts, t: T, back: () => void): ReactNode {
  const { end } = parts;
  return (
    <div className={s.end}>
      <div className={s.kicker}>{t.match}</div>
      <h2>{end.title}</h2>
      {end.body && <div className={s.endScore}>{end.body}</div>}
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
        <button type="button" className={s.btn} onClick={end.primary.onClick} autoFocus>
          {end.primary.label}
        </button>
        {end.secondary && (
          <button type="button" className={s.ghostDark} onClick={end.secondary.onClick}>
            {end.secondary.label}
          </button>
        )}
        <button type="button" className={s.ghostDark} onClick={back}>
          {t.menu}
        </button>
        {parts.share}
      </div>
      {parts.foot}
    </div>
  );
}
