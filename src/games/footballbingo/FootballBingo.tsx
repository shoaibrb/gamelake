"use client";

// Football Bingo: the page opens on today's album page (no start card: open the pack and you're playing). Each sticker is
// called for 7 seconds; drag it onto a slot he fits (or tap the slot). A wrong slot tears a life, too slow and he goes
// back in the pack. PLAY A MATCH finds an opponent (a rival who looks like any other player: Shoaib's rule of 29 Nov
// 2026) on the same page and pack; first to fill it wins. A friend plays you online through the table. Built to the
// approved canvas "Football Bingo and Quiz" (look "Floodlit Album", artboards Bingo2_Phone / Bingo2_PC, 29 Nov 2026):
// a night stadium, an amber LED board, a red pack and a foil sticker over a navy album page.
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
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
import { finishVs } from "../shared/vs";
import { addFontCss } from "../shared/fontLink";
import { dailyNumber, takeDailyLink, todayKey } from "../shared/dailies";
import { unlock } from "../shared/sfx";
import { peekPlayLink } from "../shared/playLink";
import { findMs, type Rival, matchRival, rivalBadge } from "../streetfootball/rivals";
import { useEmbed } from "../shared/EmbedContext";
import {
  CALL_MS, DECK, SLOTS, botStep, calledOf, codeOf, current, dailySeed, deal, filled, fits, kindOf, multOf, newRun, prepare,
  step, type Db, type Deal, type Feats, type Key, type Pre, type Run, type Step,
} from "./engine";
import { HOME, TEXT, fill, type T } from "./strings";
import { fbSfx } from "./audio";
import s from "./footballbingo.module.css";
import { byBand } from "../shared/rivalSkill";

const DATA = "/guessfootballer/players.json?v=1";
const FEATS = "/footballbingo/feats.json?v=1";
const LEAGUES = ["Premier League", "LaLiga", "Serie A", "Bundesliga", "Ligue 1"];
const dailyKey = (day: string) => `gl-fbingo-daily-${day}`;

let prePromise: Promise<Pre> | null = null;
function loadPre(): Promise<Pre> {
  if (!prePromise) {
    prePromise = Promise.all([
      fetch(DATA).then((r) => (r.ok ? (r.json() as Promise<Db>) : Promise.reject(new Error("data")))),
      fetch(FEATS).then((r) => (r.ok ? (r.json() as Promise<Feats>) : Promise.reject(new Error("feats")))),
    ]).then(([db, f]) => prepare(db, f));
    prePromise.catch(() => (prePromise = null));
  }
  return prePromise;
}

type Phase = "daily" | "free" | "finding" | "found" | "match";
/** A saved daily: its steps, and whether it was opened at all. */
type Saved = { st: Step[] };
type Side = { run: Run; at: number };
type Note = { text: string; bad?: boolean };

/** Kit colours for the clubs a page can ask for (no crests: kit colours belong to no one). [chip, ink] */
const KIT: Record<string, [string, string]> = {
  Chelsea: ["#034694", "#ffffff"], "Real Madrid": ["#ffffff", "#1b2a6b"], Barcelona: ["#a50044", "#ffffff"], Arsenal: ["#db0007", "#ffffff"],
  "Man United": ["#da291c", "#ffffff"], "Man City": ["#6cabdd", "#0b1f3a"], "Paris SG": ["#004170", "#ffffff"], Tottenham: ["#ffffff", "#132257"],
  Liverpool: ["#c8102e", "#ffffff"], "RB Leipzig": ["#ffffff", "#c8102e"], Dortmund: ["#fde100", "#111111"], Roma: ["#8e1f2f", "#ffffff"],
  "AC Milan": ["#c8102e", "#ffffff"], "Bayern Munich": ["#dc052d", "#ffffff"], Juventus: ["#141414", "#ffffff"], "Atlético Madrid": ["#c0272d", "#ffffff"],
  Newcastle: ["#141414", "#ffffff"], Monaco: ["#d81920", "#ffffff"], Leverkusen: ["#e32221", "#ffffff"], "Aston Villa": ["#670e36", "#ffffff"],
  Inter: ["#0068a8", "#ffffff"], Napoli: ["#4fb3e6", "#0b1f3a"], "Real Sociedad": ["#0067b1", "#ffffff"], Atalanta: ["#1e71b8", "#ffffff"],
  Villarreal: ["#ffe25a", "#14284b"], Brighton: ["#0057b8", "#ffffff"], Marseille: ["#2faee0", "#0b1f3a"], Valencia: ["#ffffff", "#1a1a1a"],
  Lyon: ["#ffffff", "#1a3d8f"], Lille: ["#e01e13", "#ffffff"], Everton: ["#003399", "#ffffff"], "Crystal Palace": ["#1b458f", "#ffffff"],
  "Real Betis": ["#00954c", "#ffffff"], Fiorentina: ["#482e92", "#ffffff"], Bournemouth: ["#da291c", "#ffffff"], Rennes: ["#e13327", "#ffffff"],
  Hoffenheim: ["#1961b5", "#ffffff"], Fulham: ["#ffffff", "#111111"], Sevilla: ["#ffffff", "#b0101f"], Lazio: ["#87d8f7", "#0b1f3a"],
};
/** Country chips: a colour of the shirt with the code. */
const NAT: Record<string, [string, string]> = {
  BE: ["#111111", "#fdda24"], FR: ["#1f3fa8", "#ffffff"], DE: ["#111111", "#ffce00"], IT: ["#008c45", "#ffffff"], ES: ["#c60b1e", "#ffc400"],
  EN: ["#ffffff", "#c8102e"], BR: ["#f4d03f", "#0b3d2e"], AR: ["#75aadb", "#0b1f3a"], PT: ["#b5121b", "#ffffff"], NL: ["#ff7f00", "#1b1b1b"],
  HR: ["#ffffff", "#b5121b"], JP: ["#1f3f99", "#ffffff"], US: ["#ffffff", "#0b2a6b"], DK: ["#c8102e", "#ffffff"], UY: ["#5cbfeb", "#0b1f3a"],
  CO: ["#fcd116", "#0b2a6b"], SC: ["#1d2c5c", "#ffffff"], WA: ["#c8102e", "#ffffff"], NO: ["#ba0c2f", "#ffffff"], SE: ["#fecc00", "#0b2a6b"],
  CH: ["#d52b1e", "#ffffff"], PL: ["#ffffff", "#c8102e"], MA: ["#c1272d", "#ffffff"], SN: ["#ffffff", "#0b6b3a"], NG: ["#008751", "#ffffff"],
  RS: ["#c6363c", "#ffffff"], AT: ["#ed2939", "#ffffff"], TR: ["#e30a17", "#ffffff"], KR: ["#c60c30", "#ffffff"], CI: ["#f77f00", "#1b1b1b"],
};

export function FootballBingo({ locale }: { locale: Locale }) {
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
  const [online, setOnline] = useState(false);
  const [rival, setRival] = useState<Rival | null>(null);
  const [count, setCount] = useState(3);
  /** the run on the page now (daily, unlimited, a match or a friend's table) and its steps */
  const [run, setRun] = useState<Run | null>(null);
  const [steps, setSteps] = useState<Step[]>([]);
  const [opened, setOpened] = useState(false);
  const [dailyDone, setDailyDone] = useState(false);
  const [them, setThem] = useState<Side | null>(null);
  const [me, setMe] = useState<Side | null>(null);
  const [deadline, setDeadline] = useState(0);
  const [now, setNow] = useState(0);
  const [note, setNote] = useState<Note | null>(null);
  const [flash, setFlash] = useState<{ s: number; ok: boolean } | null>(null);
  const started = useRef(0);
  const dealRef = useRef<Deal | null>(null);
  useEffect(() => {
    if (!note) return;
    const id = window.setTimeout(() => setNote(null), 2600);
    return () => clearTimeout(id);
  }, [note]);

  // ---------- load the stickers and today's page
  useEffect(() => {
    addFontCss("/fonts/footballbingo.css");
    setProfile(loadProfile());
    loadPre()
      .then(setPre)
      .catch(() => setFailed(true));
    takeDailyLink();
  }, []);
  const begin = useCallback(
    (d: Deal, st: Step[] = []) => {
      if (!pre) return null;
      dealRef.current = d;
      let r = newRun(d);
      for (const a of st) r = step(pre, r, a)?.run ?? r;
      setRun(r);
      setSteps(st);
      setFlash(null);
      return r;
    },
    [pre],
  );
  useEffect(() => {
    if (!pre || phase !== "daily" || online) return;
    let sv: Saved | null = null;
    try {
      const raw = localStorage.getItem(dailyKey(day));
      if (raw) sv = JSON.parse(raw) as Saved;
    } catch {
      /* storage off */
    }
    const r = begin(deal(pre, dailySeed(day)), sv?.st ?? []);
    setOpened(!!sv);
    setDailyDone(!!r?.done);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pre]);

  // ---------- a friend's table
  const table = useTable({ game: "footballbingo", locale });
  const round = useOnlineRound({ table, locale, game: "footballbingo", active: online, profile, setProfile, setEnd, say });
  const view = round.view;
  const clock = useRaceClock(table, online);
  const onLive = online && round.live && !clock.counting && view?.status === "playing";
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
  // the table's page and pack: a new one each round
  const pub = online ? (view?.race?.pub as Deal | undefined) : undefined;
  const pubKey = pub ? pub.deck.join(".") + pub.slots.join(".") : "";
  useEffect(() => {
    if (!pub || !pre) return;
    begin(pub);
    setOpened(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pubKey, pre]);
  const playFriend = () => {
    unlock();
    setOnline(true);
    setEnd(null);
  };

  // ---------- the clock: 7 seconds a sticker
  const live = !!run && !run.done && opened && (online ? onLive : phase === "daily" || phase === "free" || phase === "match");
  const cur = run ? current(run) : -1;
  const callNo = run ? run.queue.length + run.got.filter((p) => p >= 0).length : 0;
  useEffect(() => {
    if (!live) return;
    // a new sticker (or the same one back) gets a fresh clock
    setDeadline(Date.now() + CALL_MS);
  }, [live, cur, callNo, run?.back.length]);
  useEffect(() => {
    if (!live) return;
    const id = window.setInterval(() => setNow(Date.now()), 100);
    return () => clearInterval(id);
  }, [live]);
  const left = live && deadline ? Math.max(0, deadline - now) : CALL_MS;
  const secs = Math.ceil(left / 1000);
  const lastTick = useRef(0);
  useEffect(() => {
    if (live && secs <= 3 && secs > 0 && secs !== lastTick.current) fbSfx("tick");
    lastTick.current = secs;
  }, [live, secs]);

  const playerName = (p: number) => pre?.db.p[p]?.[0] ?? "";
  const surname = (p: number) => {
    const n = playerName(p).split(" ");
    if (n.length < 2) return n[0] ?? "";
    let i = n.length - 1;
    while (i > 1 && /^(de|da|di|del|der|den|van|von|ter|ten|le|la|dos|das|el|al)$/i.test(n[i - 1])) i--;
    return n.slice(i).join(" ");
  };
  const firstName = (p: number) => {
    const full = playerName(p), last = surname(p);
    return full.endsWith(last) ? full.slice(0, full.length - last.length).trim() : "";
  };
  const country = (i: number) => countryName(pre?.db.countries[i] ?? "", locale);
  const labelOf = (k: Key): string => {
    if (!pre) return "";
    const i = +k.slice(1);
    switch (kindOf(k)) {
      case "c":
        return pre.db.clubs[i][0];
      case "n":
        return country(i);
      case "l":
        return LEAGUES[i];
      case "p":
        return t.posLong[i];
      case "d":
        return fill(t.decade, { n: i });
      case "f":
        return i === 1 ? t.wc : t.cl;
    }
  };
  const chipOf = (k: Key): [string, string] => {
    if (!pre) return ["#2a4fae", "#ffffff"];
    const i = +k.slice(1);
    const kind = kindOf(k);
    if (kind === "c") return KIT[pre.db.clubs[i][0]] ?? ["#2a4fae", "#ffffff"];
    if (kind === "n") return NAT[pre.db.countries[i]] ?? ["#2a4fae", "#ffffff"];
    if (kind === "l") return ["#0b5bd3", "#ffffff"];
    if (kind === "f") return ["#ffb02e", "#3a2300"];
    return ["#2a4fae", "#ffffff"];
  };

  // ---------- a move: stick him, swap him, or the clock ran out
  const apply = (a: Step) => {
    if (!pre || !run || !live) return;
    const p = cur;
    const out = step(pre, run, a);
    if (!out) return;
    const next = out.run;
    const st = [...steps, a];
    setRun(next);
    setSteps(st);
    if (online) table.send({ t: "race", d: a });
    if (phase === "daily" && !online) {
      try {
        localStorage.setItem(dailyKey(day), JSON.stringify({ st } satisfies Saved));
      } catch {
        /* storage off */
      }
    }
    if (phase === "match" && !online) setMe({ run: next, at: next.won ? Date.now() - started.current : 0 });
    if (a.k === "put") {
      setFlash({ s: a.s, ok: !!out.ok });
      if (out.ok) fbSfx("stick", next.streak);
      else {
        fbSfx("tear");
        setNote({ text: fill(t.wrong, { name: playerName(p), slot: labelOf(run.slots[a.s]) }), bad: true });
      }
    } else {
      fbSfx("back");
      if (a.k === "late") setNote({ text: out.gone ? fill(t.gone, { name: playerName(p) }) : fill(t.late, { name: playerName(p) }) });
    }
    if (next.done && !run.done) fbSfx(next.won ? "win" : "lost");
  };
  const applyRef = useRef(apply);
  applyRef.current = apply;
  useEffect(() => {
    if (live && deadline && now >= deadline) {
      setDeadline(0);
      applyRef.current({ k: "late" });
    }
  }, [live, now, deadline]);
  const put = (slot: number) => {
    if (!run || run.got[slot] >= 0) return;
    unlock();
    apply({ k: "put", s: slot });
  };
  const swap = () => {
    if (!run || run.swaps <= 0) return;
    unlock();
    apply({ k: "swap" });
  };
  // Space swaps on a keyboard
  useEffect(() => {
    if (!live) return;
    const k = (e: KeyboardEvent) => {
      if (e.code !== "Space" || (e.target as HTMLElement | null)?.closest("input,textarea,button,select")) return;
      e.preventDefault();
      applyRef.current({ k: "swap" });
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [live]);

  // ---------- dragging the sticker onto a slot
  const [drag, setDrag] = useState<{ x: number; y: number; over: number } | null>(null);
  const dragStart = useRef<{ x: number; y: number; id: number } | null>(null);
  const slotAt = (x: number, y: number) => {
    const el = document.elementFromPoint(x, y)?.closest("[data-slot]") as HTMLElement | null;
    return el ? +(el.dataset.slot ?? -1) : -1;
  };
  const onDown = (e: React.PointerEvent) => {
    if (!live) return;
    dragStart.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    const d = dragStart.current;
    if (!d || d.id !== e.pointerId) return;
    if (!drag && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 8) return;
    if (!drag) fbSfx("peel");
    setDrag({ x: e.clientX, y: e.clientY, over: slotAt(e.clientX, e.clientY) });
  };
  const onUp = (e: React.PointerEvent) => {
    const d = dragStart.current;
    dragStart.current = null;
    if (!d || !drag) return setDrag(null);
    const slot = slotAt(e.clientX, e.clientY);
    setDrag(null);
    if (slot >= 0) put(slot);
  };

  // ---------- the daily and unlimited
  const openPack = () => {
    if (!pre || !run) return;
    unlock();
    setOpened(true);
    fbSfx("whistle");
    try {
      localStorage.setItem(dailyKey(day), JSON.stringify({ st: [] } satisfies Saved));
    } catch {
      /* storage off */
    }
  };
  const playFree = () => {
    if (!pre) return;
    unlock();
    clearTimers();
    setEnd(null);
    setThem(null);
    setMe(null);
    begin(deal(pre, Math.floor(Math.random() * 2 ** 31)));
    setOpened(true);
    setPhase("free");
    fbSfx("whistle");
  };
  const toDaily = () => {
    clearTimers();
    setEnd(null);
    setThem(null);
    setMe(null);
    setDrag(null);
    if (online) {
      table.leave();
      setOnline(false);
    }
    setPhase("daily");
    if (!pre) return;
    let sv: Saved | null = null;
    try {
      const raw = localStorage.getItem(dailyKey(day));
      if (raw) sv = JSON.parse(raw) as Saved;
    } catch {
      /* storage off */
    }
    const r = begin(deal(pre, dailySeed(day)), sv?.st ?? []);
    setOpened(!!sv);
    setDailyDone(!!r?.done);
  };

  // a run is over: record it and show the end card (matches decide their own end below)
  useEffect(() => {
    if (!run?.done || online || phase === "match" || !pre) return;
    const isDaily = phase === "daily";
    if (isDaily) {
      setDailyDone(true);
      const key = `gl-fbingo-rec-${day}`;
      try {
        if (localStorage.getItem(key)) return;
        localStorage.setItem(key, "1");
      } catch {
        return;
      }
    }
    const p = profile ?? loadProfile();
    const res = recordGame(p, {
      won: run.won,
      score: run.score,
      difficulty: isDaily ? "footballbingo-daily" : "footballbingo-medium",
      ...(isDaily ? { daily: day } : { practice: true }),
    });
    setProfile({ ...p });
    const id = window.setTimeout(() => {
      setEnd({
        result: run.won ? "won" : "lost",
        title: run.won ? t.won : run.lives <= 0 ? t.lost : t.empty,
        body: isDaily ? fill(t.daily, { n: dailyNumber(day) }) : t.free,
        cells: [
          { label: t.cellStuck, value: `${filled(run)}/${SLOTS}` },
          { label: t.cellStreak, value: `x${multOf(run.best)}` },
          { label: t.cellScore, value: String(run.score) },
        ],
        xp: res.xpGained,
        hats: res.newHats,
        leveled: res.leveledUp,
        primary: { label: isDaily ? t.unlimited : t.newPage, onClick: playFree },
        secondary: { label: t.play, onClick: () => play(false) },
      });
    }, 1300);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run?.done]);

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
    const r = keep && rival ? rival : matchRival(locale, rival?.name, "footballbingo", embedded);
    setRival(r);
    const d = deal(pre, Math.floor(Math.random() * 2 ** 31));
    const mine = begin(d);
    setOpened(false);
    if (mine) setMe({ run: mine, at: 0 });
    setThem({ run: newRun(d), at: 0 });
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
        setOpened(true);
        setPhase("match");
        fbSfx("whistle");
      } else setCount(n);
    }, 800);
    return () => clearInterval(id);
  }, [phase]);
  // the rival's stickers: a collector working through the same pack on their own clock
  const themRef = useRef<Side | null>(null);
  themRef.current = them;
  const decided = useMemo(() => (me && them ? decide(me, them) : null), [me, them]);
  useEffect(() => {
    if (online || phase !== "match" || !them || !pre || them.run.done || decided !== null) return;
    const wait = 1400 + Math.random() * 3600;
    const id = window.setTimeout(() => {
      const cur2 = themRef.current;
      if (!cur2 || cur2.run.done) return;
      const out = step(pre, cur2.run, botStep(pre, cur2.run, Math.random, byBand(rival?.level ?? 13, [0.7, 0.79, 0.86, 0.91, 0.95])));
      if (!out) return;
      setThem({ run: out.run, at: out.run.won ? Date.now() - started.current : 0 });
      if (out.ok) fbSfx("them");
      if (out.run.won) setNote({ text: fill(t.theyDone, { name: rival?.name ?? "" }) });
    }, wait);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, phase, them?.run, decided]);
  useEffect(() => {
    if (online || phase !== "match" || decided === null || !me || !them) return;
    const won = decided === 0, drew = decided === "draw";
    fbSfx(won ? "win" : "lost");
    const id = window.setTimeout(() => {
      const r = finishVs("footballbingo", "online", drew ? "draw" : won ? "won" : "lost", profile, !!rival?.hops);
      setProfile(r.profile);
      setEnd({
        result: drew ? "draw" : won ? "won" : "lost",
        title: drew ? t.draw : won ? t.youWin : fill(t.theyWin, { name: rival?.name ?? "" }),
        body: t.match,
        cells: [
          { label: t.you, value: `${filled(me.run)}/${SLOTS}` },
          { label: rival?.name ?? "", value: `${filled(them.run)}/${SLOTS}` },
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
  }, [decided, online, phase]);

  // test hook: only when a test sets window.__GL_TEST__ before the page loads
  useEffect(() => {
    const w = window as unknown as { __GL_TEST__?: boolean; __fb?: unknown };
    if (!w.__GL_TEST__ || !pre) return;
    w.__fb = {
      run: () => run,
      phase: () => phase,
      fit: () => (run ? run.slots.map((k, i) => (run.got[i] < 0 && fits(pre, current(run), k) ? i : -1)).filter((i) => i >= 0) : []),
      them: () => them,
    };
  });

  // ---------- drawing
  const hasRun = !!run && !!pre;
  const total = run?.total ?? DECK;
  const called = run ? (opened ? calledOf(run) : 0) : 0;
  const inPack = run ? (opened ? run.queue.length - (run.done ? 0 : 1) : run.queue.length) : DECK;
  const idle = !online && !opened && (phase === "daily" || phase === "match" || phase === "free");
  const ledTime = `00:${String(live ? Math.min(9, secs) : 0).padStart(2, "0")}`;
  const pct = live ? left / CALL_MS : idle ? 1 : 0;

  const led = (
    <div className={s.led} aria-live="off">
      <span>{t.calling}</span>
      <span>{ledTime}</span>
      <span>
        {called} / {total}
      </span>
    </div>
  );
  const pack = (
    <div className={s.pack} aria-hidden="true">
      <span className={s.packTop} />
      <b>{Math.max(0, inPack)}</b>
      <small>{t.inPack}</small>
    </div>
  );
  const stickerCard = (wide: boolean) => {
    if (failed) return <div className={`${s.foil} ${s.foilMsg}`}>{t.noData}</div>;
    if (!hasRun) return <div className={`${s.foil} gl-shimmer`}>{t.loading}</div>;
    if (phase === "daily" && !online && dailyDone && run!.done)
      return (
        <div className={`${s.foil} ${s.foilMsg}`}>
          <div className={s.kick}>{fill(t.daily, { n: dailyNumber(day) })}</div>
          <b className={s.foilBig}>{`${filled(run!)}/${SLOTS}`}</b>
          <span>
            {t.doneToday} {t.next} <b>{fmtLeft(msLeftToday())}</b>
          </span>
        </div>
      );
    if (idle && phase === "daily")
      return (
        <button type="button" className={`${s.foil} ${s.foilOpen}`} onClick={openPack} data-gl-play="">
          <div className={s.kick}>{fill(t.daily, { n: dailyNumber(day) })}</div>
          <b className={s.foilBig}>{t.openPack}</b>
          <span className={s.foilSub}>{t.openSub}</span>
        </button>
      );
    if (cur < 0 || !live)
      return (
        <div className={`${s.foil} ${s.foilMsg}`}>
          <div className={s.kick}>{t.newSticker}</div>
        </div>
      );
    return (
      <div
        className={`${s.foil} ${drag ? s.lifted : ""}`}
        key={cur + "-" + called}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={() => {
          dragStart.current = null;
          setDrag(null);
        }}
        role="img"
        aria-label={`${t.newSticker}: ${playerName(cur)}`}
      >
        <div className={s.kick}>{wide ? t.dragMe : t.newSticker}</div>
        <div className={s.first}>{firstName(cur)}</div>
        <div className={s.last} style={{ ["--fit" as string]: fitOf(surname(cur)) }}>
          {surname(cur).toUpperCase()}
        </div>
      </div>
    );
  };
  const bar = (
    <div className={s.timer} aria-hidden="true">
      <i style={{ width: `${Math.round(pct * 100)}%` }} />
    </div>
  );
  const album = (
    <div className={s.album}>
      <div className={s.grid}>
        {(run?.slots ?? Array.from({ length: SLOTS }, () => "")).map((k, i) => {
          if (!k || !pre) return <span key={i} className={`${s.slot} ${s.empty} gl-shimmer`} />;
          const p = run!.got[i];
          const [a, b] = chipOf(k);
          const label = labelOf(k);
          const fl = flash?.s === i ? (flash.ok ? s.okFlash : s.badFlash) : "";
          if (p >= 0)
            return (
              <div key={i} className={`${s.slot} ${s.stuck} ${fl}`} style={{ ["--tilt" as string]: i % 2 ? "1.4deg" : "-1.2deg" } as CSSProperties} data-slot={i}>
                <span className={s.band} style={{ background: a === "#ffffff" ? "#1b2a6b" : a }} />
                <span className={s.sName} style={{ ["--fit" as string]: fitOf(surname(p)) }}>
                  {surname(p).toUpperCase()}
                </span>
                <span className={s.sLab}>{label}</span>
              </div>
            );
          return (
            <button
              key={i}
              type="button"
              className={`${s.slot} ${s.empty} ${drag?.over === i ? s.over : ""} ${fl}`}
              data-slot={i}
              onClick={() => put(i)}
              disabled={!live}
              aria-label={label}
            >
              <span className={`${s.mark} ${kindOf(k) === "c" ? s.round : ""}`} style={{ background: a, color: b }}>
                {codeOf(pre, k)}
              </span>
              <span className={s.eLab}>{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
  const stat = (n: ReactNode, unit: string, red?: boolean) => (
    <span>
      <b className={red ? s.red : undefined}>{n}</b>
      {unit}
    </span>
  );
  const rivalStat = phase === "match" && them && rival && !online ? (
    <span className={s.rivalStat}>
      {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
      <img src={rivalBadge(rival)} alt="" />
      {fill(t.rivalLine, { name: rival.name, n: filled(them.run) })}
    </span>
  ) : null;
  const stats = (
    <div className={s.stats}>
      {stat(run ? filled(run) : 0, `/${SLOTS}`)}
      {stat(`x${multOf(run?.streak ?? 0)}`, ` ${t.streak}`)}
      {stat(run?.lives ?? 3, ` ${t.lives}`, true)}
    </div>
  );
  const statsWide = (
    <div className={s.statsWide}>
      {rivalStat}
      {stat(run ? filled(run) : 0, `/${SLOTS} ${t.stuck}`)}
      {stat(`x${multOf(run?.streak ?? 0)}`, ` ${t.streak}`)}
      {stat(run?.lives ?? 3, ` ${t.lives}`, true)}
    </div>
  );
  const swapBtn = (wide: boolean) => (
    <button type="button" className={s.swap} onClick={swap} disabled={!live || (run?.swaps ?? 0) <= 0}>
      {fill(wide ? t.swapLong : t.swap, { n: run?.swaps ?? 0 })}
    </button>
  );
  const matchBtn = (
    <button type="button" className={s.swap} data-gl-play={phase === "daily" && dailyDone ? "" : undefined} onClick={() => play(false)} disabled={!pre}>
      {t.play}
    </button>
  );
  const friendLink = (
    <button type="button" className={s.link} onClick={playFriend}>
      {t.friend}
    </button>
  );
  const showPlay = !online && (phase === "daily" && (!opened || dailyDone));

  const sub = online ? t.match : phase === "daily" ? fill(t.daily, { n: dailyNumber(day) }) : phase === "free" ? t.free : t.match;
  const iconBtn = (label: string, onClick: () => void, d: ReactNode, pressed?: boolean) => (
    <button type="button" className={s.ib} aria-label={label} aria-pressed={pressed} onClick={onClick}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {d}
      </svg>
    </button>
  );
  const top = (
    <div className={s.top}>
      {iconBtn(t.menu, toDaily, <path d="M4 7h16M4 12h16M4 17h16" />)}
      <div className={s.titles}>
        <div className={s.title}>{t.title.toUpperCase()}</div>
        <div className={`${s.sub} ${rivalStat ? s.subPc : ""}`}>{sub}</div>
        {rivalStat && <div className={s.subRival}>{rivalStat}</div>}
      </div>
      {statsWide}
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
              <div className={s.kick}>{t.found}</div>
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

  return (
    <GameShell
      locale={locale}
      scene="footballbingo"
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
      help={t.rules}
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
            <OnlineOverlay table={table} locale={locale} game="footballbingo" look={s.olLook} heading={t.friend} />
          ) : (
            <RaceCountdown table={table} locale={locale} game="footballbingo" />
          )
        ) : undefined
      }
    >
      <div ref={boxRef} className={s.fb} data-gl-whole={full || undefined} style={full && fullH ? { height: fullH } : undefined}>
        {top}
        <div className={s.lay}>
          <div className={s.left}>
            <div className={s.ledWrap}>{led}</div>
            <div className={s.packRow}>
              {pack}
              {stickerCard(false)}
            </div>
            {bar}
            <p className={s.rules}>{t.rules}</p>
            <div className={s.swapRow}>
              {showPlay ? (
                <>
                  {matchBtn}
                  {friendLink}
                </>
              ) : (
                <>
                  {swapBtn(true)}
                  <span className={s.key}>Space</span>
                </>
              )}
            </div>
            {online && <RaceStrip table={table} locale={locale} emotes />}
          </div>
          {album}
          <div className={s.bottom}>
            {showPlay ? (
              <>
                {matchBtn}
                {friendLink}
              </>
            ) : (
              <>
                {swapBtn(false)}
                {stats}
              </>
            )}
          </div>
          {online && <div className={s.racePhone}><RaceStrip table={table} locale={locale} emotes /></div>}
        </div>
        {note && (
          <p className={`${s.note} ${note.bad ? s.noteBad : ""}`} role="status">
            {note.text}
          </p>
        )}
        {drag && cur >= 0 && (
          <div className={s.ghostSticker} style={{ left: drag.x, top: drag.y }} aria-hidden="true">
            <b>{surname(cur).toUpperCase()}</b>
          </div>
        )}
        {finding}
      </div>
    </GameShell>
  );
}

function decide(a: Side, b: Side): 0 | 1 | "draw" | null {
  if (a.run.won || b.run.won) {
    if (a.run.won && b.run.won) return a.at <= b.at ? 0 : 1;
    return a.run.won ? 0 : 1;
  }
  if (!a.run.done || !b.run.done) return null;
  const fa = filled(a.run), fb = filled(b.run);
  if (fa !== fb) return fa > fb ? 0 : 1;
  if (a.run.score !== b.run.score) return a.run.score > b.run.score ? 0 : 1;
  return "draw";
}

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
/** Long surnames shrink so they fit their sticker. */
function fitOf(name: string): number {
  return name.length > 8 ? Math.max(0.55, Math.round((8 / name.length) * 1000) / 1000) : 1;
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

/** The end: a full-size foil sticker under the floodlights. */
function endCard(parts: EndParts, t: T, back: () => void): ReactNode {
  const { end } = parts;
  return (
    <div className={s.end}>
      <div className={s.kick}>{end.body}</div>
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
      <div className={s.extra}>
        {parts.badges}
        {parts.rewards}
      </div>
      <div className={s.endRow}>
        <button type="button" className={s.swap} onClick={end.primary.onClick} autoFocus>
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
