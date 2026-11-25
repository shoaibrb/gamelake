"use client";

/**
 * Stop! (categories game: Stadt Land Fluss, Petit Bac, Nomi Cose Città, İsim Şehir, Adedonha, Państwa Miasta), built to the
 * mockup Shoaib approved on 23 Nov 2026 (a game-show stage in deep plum,
 * a gold letter tile in a coral timer ring, the categories as underlined lines, the table on the right and a round coral STOP
 * button). A letter and 8 categories; write an answer for each that starts with the letter, call STOP when all 8 are filled.
 * Modes: against Hops (Easy / Normal / Hard, 5 letters), the Daily (today's letter alone, 90 s) and online for 2–8 people
 * (tables/src/plugins/stop.ts keeps everyone's words hidden until the pens are down, then the table can strike answers our
 * word bank doesn't know). Answers the bank doesn't know never count by themselves against Hops or in the Daily: the player
 * may count them, and the run becomes practice. Own frame (Cozy kit); phones play upright.
 */

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { dailyNumber, hashSeed, todayKey } from "../minesweeper/engine";
import { GameShell, type EndCard } from "../shared/GameShell";
import { useLoadProgress } from "../shared/loadProgress";
import { CozyBar, CozyStart, CozyStat, cozyEnd, cz, COZY, Icon, ICONS, useCozy, useMenuPeek, CozyPeek, type PeekProps } from "../shared/cozy/Cozy";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, unlock } from "../shared/sfx";
import { stSfx } from "./audio";
import { HopFace } from "../shared/HopFace";
import { takeDailyLink } from "../shared/dailies";
import { useEmbed } from "../shared/EmbedContext";
import { addFontCss } from "../shared/fontLink";
import { EmoteBubble, OnlineBar, OnlineOverlay, useOnlineClose } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { peekPlayLink } from "../shared/playLink";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import type { StopView } from "../../../tables/src/plugins/stop";
import { counts as tableCounts, hint, hopsPlan, isKnown, makeBank, PENS_MS, PER_ROUND, planRounds, ROUNDS, scoreRound, startsOk, WRITE_MS, type Bank, type BankFile, type HopsPlan, type Level, type Mark, type Round } from "./engine";
import { stopStrings } from "./strings";
import s from "./stop.module.css";

type Mode = Level | "daily" | "online";
type Phase = "menu" | "play";
type Step = "count" | "write" | "pens" | "review";
const PICK = "gl-stop-pick";
const COUNT_MS = 2200;
const dailyKey = () => `gl-stop-daily-${todayKey()}`;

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

const bankCache = new Map<Locale, Promise<Bank>>();
function loadBank(locale: Locale): Promise<Bank> {
  let p = bankCache.get(locale);
  if (!p) {
    p = import(`./banks/${locale}.json`).then((m) => makeBank(locale, (m.default ?? m) as BankFile));
    bankCache.set(locale, p);
  }
  return p;
}

const SEAT_COLORS = ["#ffc93c", "#4fd1c5", "#ff8fb1", "#8fb3ff", "#b6f08a", "#ffb17a", "#d7a6ff", "#9fe6ff"];
const SEAT_INK = ["#2a1240", "#0f2a2a", "#3a0c1c", "#0d1a3a", "#1b3a0c", "#3a1c06", "#2a0d3a", "#06303a"];
const initials = (name: string) => Array.from(name.trim()).slice(0, 2).join("").toUpperCase() || "?";
const blank = () => new Array<string>(PER_ROUND).fill("");

export function Stop({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const t = stopStrings[locale];
  const z = COZY[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [bank, setBank] = useState<Bank | null>(null);
  const [phase, setPhase] = useState<Phase>("menu");
  const [mode, setMode] = useState<Mode>("medium");
  const [pick, setPick] = useState<Mode>("medium");
  const [rounds, setRounds] = useState<Round[]>([]);
  const [r, setR] = useState(0);
  const [step, setStep] = useState<Step>("count");
  const [stepEnd, setStepEnd] = useState(0);
  const [ans, setAns] = useState<string[]>(blank);
  const [hopsAns, setHopsAns] = useState<string[]>(blank);
  const [counted, setCounted] = useState<boolean[]>(() => new Array<boolean>(PER_ROUND).fill(false));
  const [stopBy, setStopBy] = useState<number>(-1);
  const [totals, setTotals] = useState({ me: 0, hops: 0 });
  const [goodN, setGoodN] = useState(0);
  const [bestWord, setBestWord] = useState("");
  const [now, setNow] = useState(0);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.start);
  const [lesson, setLesson] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [onlineEnd, setOnlineEnd] = useState<EndCard | null>(null);
  const [dailyDone, setDailyDone] = useState(false);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const ctl = useCozy();
  const stage = useRef<HTMLDivElement>(null);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const particles = useRef<ParticlesHandle>(null);
  const plan = useRef<HopsPlan | null>(null);
  const planDone = useRef(0);
  const writeAt = useRef(0);
  const taught = useRef(false);
  const recorded = useRef(false);
  const seed = useRef(0);
  const online = mode === "online";

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  // ---- online ------------------------------------------------------------------------------
  const table = useTable({
    game: "stop",
    locale,
    onNoOpponent: () => {
      setPhase("play");
      begin("medium");
      setTimeout(() => say("happy", o.hopSits), 80);
    },
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (!mine) stSfx.pop(4);
      setTimeout(() => setEmote(null), 2200);
    },
  });
  const round = useOnlineRound({
    table,
    locale,
    game: "stop",
    active: online,
    profile,
    setProfile,
    setEnd: setOnlineEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
    narrate: false,
  });
  const ov = online ? (round.view?.g as StopView | undefined) : undefined;
  const me = online ? (round.view?.you ?? 0) : 0;
  const wl: Locale = online && ov ? ov.locale : locale;

  useEffect(() => {
    let live = true;
    setBank((b) => (b && b.locale === wl ? b : null));
    void loadBank(wl).then((b) => live && setBank(b));
    return () => {
      live = false;
    };
  }, [wl]);

  // ---- the round on screen ----------------------------------------------------------------------
  const rd: Round | null = online ? (ov ? { letter: ov.letter, cats: ov.cats } : null) : (rounds[r] ?? null);
  const cur: Step = online ? (ov ? (ov.phase === "done" ? "review" : ov.phase) : "count") : step;
  const endsAt = online ? (ov ? table.local(ov.at) : 0) : stepEnd;
  const left = Math.max(0, endsAt - now);
  const roundNo = online ? (ov?.r ?? 0) + 1 : r + 1;
  const roundsOf = online ? (ov?.of ?? 3) : rounds.length;
  const filledMine = rd ? ans.filter((w) => startsOk(wl, rd.letter, w)).length : 0;
  const canStop = cur === "write" && !!rd && filledMine === PER_ROUND;

  // tick the clock while playing
  useEffect(() => {
    if (phase !== "play") return;
    setNow(online ? Date.now() : performance.now());
    const id = setInterval(() => setNow(online ? Date.now() : performance.now()), 200);
    return () => clearInterval(id);
  }, [phase, online]);

  // ---- offline game ----------------------------------------------------------------------------
  const startRound = useCallback(
    (list: Round[], i: number, b: Bank | null, m: Mode) => {
      setR(i);
      setAns(blank());
      setHopsAns(blank());
      setCounted(new Array<boolean>(PER_ROUND).fill(false));
      setStopBy(-1);
      setLesson(null);
      setStep("count");
      const t0 = performance.now();
      setStepEnd(t0 + COUNT_MS);
      writeAt.current = t0 + COUNT_MS;
      planDone.current = 0;
      plan.current = b && m !== "daily" ? hopsPlan(b, list[i], m as Level, Math.random) : null;
      setNow(t0);
    },
    [],
  );

  const begin = useCallback(
    (m: Mode, b: Bank | null = bank) => {
      setMode(m);
      setEnd(null);
      setOnlineEnd(null);
      setTotals({ me: 0, hops: 0 });
      setGoodN(0);
      setBestWord("");
      taught.current = false;
      recorded.current = false;
      if (m === "online") {
        setAns(blank());
        return;
      }
      if (m === "daily") {
        seed.current = hashSeed(`stop-${locale}-${todayKey()}`);
        store(dailyKey(), 1);
        setDailyDone(true);
      } else seed.current = Math.floor(Math.random() * 2 ** 31);
      const list = planRounds(locale, seed.current, m === "daily" ? 1 : ROUNDS);
      setRounds(list);
      startRound(list, 0, b, m);
      say("happy", m === "daily" ? t.hop.daily : t.hop.start);
    },
    [bank, locale, startRound, say, t],
  );

  useEffect(() => {
    addFontCss("/fonts/stop.css");
    setProfile(loadProfile());
    setDailyDone(!!store(dailyKey()));
    const saved = store<Mode>(PICK);
    if (saved && ["easy", "medium", "hard"].includes(saved)) setPick(saved);
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setPhase("play");
      begin("online");
      void table.join(code.toUpperCase());
    } else if (takeDailyLink()) {
      setPhase("play");
      if (!store(dailyKey())) setTimeout(() => setMode("daily"), 0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // the Daily from a #daily link waits for the bank
  const pendingDaily = useRef(true);
  useEffect(() => {
    if (!bank || phase !== "play" || mode !== "daily" || !pendingDaily.current || rounds.length) return;
    pendingDaily.current = false;
    begin("daily", bank);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bank, phase, mode]);
  // Hops needs the bank: a plan made before it arrived is made now
  useEffect(() => {
    if (!bank || online || mode === "daily" || phase !== "play" || plan.current || !rounds[r] || step === "review") return;
    plan.current = hopsPlan(bank, rounds[r], mode as Level, Math.random);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bank]);

  useEffect(() => {
    if (phase !== "menu" || !table.available || embedded) return;
    if (peekPlayLink()) play("online");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table.available]);

  const pensDown = useCallback(
    (by: number) => {
      setStopBy(by);
      setStep("pens");
      const t0 = performance.now();
      setStepEnd(t0 + (by < 0 ? 600 : PENS_MS));
      stSfx.pens();
      haptic([20, 40, 20]);
      if (by === 1) say("happy", t.hop.stopped);
      else if (by < 0) say("think", t.timeUp);
    },
    [say, t],
  );

  // the offline clock: count-in, Hops writing, pens down, review
  useEffect(() => {
    if (online || phase !== "play" || !rounds[r] || end) return;
    if (step === "count" && now >= stepEnd) {
      setStep("write");
      setStepEnd(writeAt.current + WRITE_MS);
      say("idle", t.hop.write);
      setTimeout(() => inputs.current[0]?.focus(), 30);
      return;
    }
    if (step === "write") {
      const p = plan.current;
      const el = now - writeAt.current;
      if (p) {
        let changed = false;
        const next = hopsAns.slice();
        while (planDone.current < p.fills.length && p.fills[planDone.current].at <= el) {
          const f = p.fills[planDone.current++];
          next[f.i] = f.word;
          changed = true;
        }
        if (changed) setHopsAns(next);
        if (p.stopAt !== null && el >= p.stopAt && planDone.current >= p.fills.length) {
          pensDown(1);
          return;
        }
      }
      if (now >= stepEnd) pensDown(-1);
      return;
    }
    if (step === "pens" && now >= stepEnd) {
      setStep("review");
      say("think", t.hop.review);
    }
  }, [online, phase, rounds, r, end, step, now, stepEnd, hopsAns, pensDown, say, t]);

  // ---- online: answers go to the table as they're typed ----------------------------------------
  const sentKey = useRef("");
  const sendTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sendNow = useCallback(
    (a: string[], stop = false) => {
      if (!online) return;
      const key = JSON.stringify(a) + stop;
      if (key === sentKey.current) return;
      sentKey.current = key;
      table.send({ t: "live", d: { a, ...(stop ? { stop: true } : {}) } });
    },
    [online, table],
  );
  useEffect(() => {
    if (!online || !ov || (ov.phase !== "write" && ov.phase !== "pens")) return;
    if (sendTimer.current) clearTimeout(sendTimer.current);
    sendTimer.current = setTimeout(() => sendNow(ans), ov.phase === "pens" ? 0 : 450);
    return () => {
      if (sendTimer.current) clearTimeout(sendTimer.current);
    };
  }, [online, ov?.phase, ans, sendNow]); // eslint-disable-line react-hooks/exhaustive-deps
  // a new letter at the table: clear the page's answers
  const seenRound = useRef("");
  useEffect(() => {
    if (!online || !ov) return;
    const key = `${round.view?.round}:${ov.r}`;
    if (key !== seenRound.current) {
      seenRound.current = key;
      setAns(blank());
      sentKey.current = "";
      say("idle", t.hop.write);
    }
    if (ov.phase === "pens" && ov.stopBy >= 0) say("think", t.pens(ov.stopBy === me ? t.you : round.nameOf(ov.stopBy)));
    if (ov.phase === "review") say("think", t.hop.review);
    if (ov.phase === "write") setTimeout(() => inputs.current.find((el) => el && !el.value)?.focus(), 30);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, ov?.r, ov?.phase, round.view?.round]);

  // ---- review and scoring ----------------------------------------------------------------------
  const knownMine = useMemo(() => (bank && rd ? ans.map((w, i) => !!w.trim() && isKnown(bank, rd.cats[i], w)) : []), [bank, rd, ans]);
  const offScore = useMemo(() => {
    if (online || !rd) return null;
    const rows = mode === "daily" ? [ans] : [ans, hopsAns];
    return scoreRound(locale, rd.letter, rows, (seat, i) => seat === 1 || knownMine[i] || counted[i]);
  }, [online, rd, mode, ans, hopsAns, knownMine, counted, locale]);
  const onScore = online && ov && cur === "review" ? { marks: ov.marks, pts: ov.pts } : null;
  const marksMine: Mark[] = (onScore ? onScore.marks[me] : offScore?.marks[0]) ?? [];
  const ptsMine: number[] = (onScore ? onScore.pts[me] : offScore?.pts[0]) ?? [];

  const nextLetter = () => {
    if (online) {
      table.send({ t: "live", d: { ready: true } });
      stSfx.tap();
      return;
    }
    if (!offScore || !rd) return;
    const mineRound = offScore.total[0];
    const hopsRound = offScore.total[1] ?? 0;
    const tot = { me: totals.me + mineRound, hops: totals.hops + hopsRound };
    setTotals(tot);
    const good = offScore.marks[0].filter((m) => m === "ok" || m === "shared").length;
    const n = goodN + good;
    setGoodN(n);
    let best = bestWord;
    ans.forEach((w, i) => {
      if ((offScore.marks[0][i] === "ok" || offScore.marks[0][i] === "shared") && Array.from(w.trim()).length > Array.from(best).length) best = w.trim();
    });
    setBestWord(best);
    if (counted.some(Boolean)) taught.current = true;
    if (r + 1 < rounds.length) {
      startRound(rounds, r + 1, bank, mode);
      stSfx.tap();
      return;
    }
    finish(tot, n, best);
  };

  const finish = (tot: { me: number; hops: number }, good: number, best: string) => {
    if (recorded.current) return;
    recorded.current = true;
    const daily = mode === "daily";
    const won = daily ? tot.me > 0 : tot.me > tot.hops;
    const draw = !daily && tot.me === tot.hops;
    const p = profile ?? loadProfile();
    const res = recordGame(p, {
      won,
      score: tot.me,
      difficulty: `stop-${mode}`,
      daily: daily ? todayKey() : null,
      ...(taught.current ? { practice: true } : {}),
    });
    setProfile({ ...p });
    if (won) {
      particles.current?.fireworks();
      stSfx.win();
    } else stSfx.lose();
    const title = daily ? t.dailyEnd : draw ? t.draw : won ? t.won : t.lost;
    say(won ? "win" : draw ? "happy" : "lost", title);
    setTimeout(
      () =>
        setEnd({
          result: draw ? "draw" : won ? "won" : "lost",
          title,
          body: daily ? t.dailyBody(tot.me) : won ? t.wonBody(tot.me, tot.hops) : t.lostBody(tot.me, tot.hops),
          cells: [
            { label: t.points, value: String(tot.me) },
            { label: t.good, value: String(good) },
            { label: t.best, value: best || "–" },
          ],
          xp: res.xpGained,
          hats: res.newHats,
          leveled: res.leveledUp,
          newBest: res.newBestScore,
          primary: { label: c.playAgain, onClick: () => begin(daily ? "medium" : mode) },
        }),
      500,
    );
  };

  // ---- input -------------------------------------------------------------------------------
  const writing = phase === "play" && cur === "write" && !!rd && !end && (!online || table.phase === "live");
  const typeAt = (i: number, v: string) => {
    if (!writing && !(online && cur === "pens")) return;
    if (!online && cur !== "write") return;
    setAns((a) => {
      const n = a.slice();
      n[i] = v.slice(0, 32);
      return n;
    });
  };
  const onKey = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "Enter" || e.nativeEvent.isComposing) return;
    e.preventDefault();
    const next = inputs.current.findIndex((el, k) => k > i && el && !el.value);
    const target = next >= 0 ? next : inputs.current.findIndex((el) => el && !el.value);
    if (target >= 0) inputs.current[target]?.focus();
    else if (canStop) callStop();
  };
  const callStop = () => {
    if (!canStop) return;
    unlock();
    if (online) {
      sentKey.current = "";
      sendNow(ans, true);
      return;
    }
    pensDown(0);
    say("happy", t.pens(t.you));
  };

  const teach = () => {
    if (online || !bank || !rd || cur !== "write") return;
    unlock();
    const i = ans.findIndex((w) => !startsOk(locale, rd.letter, w));
    if (i < 0) return;
    const w = hint(bank, rd.cats[i], rd.letter, Math.random);
    taught.current = true;
    const line = w ? t.teach(t.cats[rd.cats[i]], w) : t.noIdea;
    setLesson(line);
    say("think", line);
    stSfx.flag();
    inputs.current[i]?.focus();
  };

  const bankLoad = useLoadProgress({ game: "stop", on: !bank });
  const play = (m: Mode) => {
    unlock();
    if (online && m !== "online") table.leave();
    setPhase("play");
    if (m === "online") {
      table.setProblem(null);
      begin("online");
      return;
    }
    if (m === "daily" && store(dailyKey()) && !(mode === "daily" && !end)) {
      begin("medium");
      say("think", z.dailyDone);
      return;
    }
    if (bank) begin(m);
    else {
      setMode(m);
      pendingDaily.current = m === "daily";
      if (m !== "daily") void loadBank(locale).then((b) => begin(m, b));
    }
  };
  const choose = (m: Mode) => {
    setPick(m);
    store(PICK, m);
    stSfx.tap();
  };
  const toMenu = () => {
    if (online) table.leave();
    setPhase("menu");
  };
  useOnlineClose(toMenu);
  const peek = useMenuPeek(phase === "play", toMenu);

  // ---- people at the table ------------------------------------------------------------------------
  type Seat = { name: string; short: string; status: string; total: number; mine: boolean; color: string; ink: string; on: boolean; hops: boolean };
  const seats: Seat[] = online
    ? (round.view?.seats ?? []).map((p, i) => ({
        name: i === me ? t.you : p?.bot ? t.hops : p?.name || o.hop,
        short: i === me ? t.you : initials(p?.bot ? t.hops : p?.name || "?"),
        status:
          cur === "review"
            ? ov?.ready[i]
              ? `✓ ${t.ready}`
              : `+${ov?.pts[i]?.reduce((a, b) => a + b, 0) ?? 0}`
            : `${t.filled(ov?.filled[i] ?? 0, PER_ROUND)}`,
        total: (ov?.totals[i] ?? 0) + (cur === "review" ? (ov?.pts[i]?.reduce((a, b) => a + b, 0) ?? 0) : 0),
        mine: i === me,
        color: SEAT_COLORS[i % 8],
        ink: SEAT_INK[i % 8],
        on: cur === "write" && (ov?.filled[i] ?? 0) > 0 && i !== me,
        hops: !!p?.bot,
      }))
    : [
        { name: t.you, short: t.you, status: cur === "review" ? `+${offScore?.total[0] ?? 0}` : t.filled(filledMine, PER_ROUND), total: totals.me + (cur === "review" ? (offScore?.total[0] ?? 0) : 0), mine: true, color: SEAT_COLORS[0], ink: SEAT_INK[0], on: false, hops: false },
        ...(mode === "daily"
          ? []
          : [
              {
                name: t.hops,
                short: "H",
                status: cur === "write" ? (hopsAns.some(Boolean) ? t.typing : "…") : cur === "review" ? `+${offScore?.total[1] ?? 0}` : t.filled(rd ? hopsAns.filter((w) => startsOk(locale, rd.letter, w)).length : 0, PER_ROUND),
                total: totals.hops + (cur === "review" ? (offScore?.total[1] ?? 0) : 0),
                mine: false,
                color: "#c8f53b",
                ink: "#0d1420",
                on: cur === "write" && hopsAns.some(Boolean),
                hops: true,
              },
            ]),
      ];

  /** Other people's answers for category i in the review. */
  const othersAt = (i: number) => {
    if (online && ov) {
      return seats
        .map((st, seat) => ({ st, seat }))
        .filter(({ seat }) => seat !== me)
        .map(({ st, seat }) => {
          const w = ov.ans[seat]?.[i] ?? "";
          const strikes = ov.strikes[seat]?.[i] ?? [];
          const canStrike = cur === "review" && ov.phase === "review" && !!w.trim() && !ov.known[seat]?.[i] && startsOk(wl, ov.letter, w) && !ov.bots[me];
          return { key: seat, who: st.short, hops: st.hops, color: st.color, ink: st.ink, word: w, mark: ov.marks[seat]?.[i] ?? "empty", pts: ov.pts[seat]?.[i] ?? 0, unknown: !!w.trim() && !ov.known[seat]?.[i], strikes: strikes.length, mineStruck: strikes.includes(me), counts: tableCounts(ov, seat, i), canStrike, seat };
        });
    }
    if (mode === "daily") return [];
    const w = hopsAns[i] ?? "";
    return [{ key: 1, who: "H", hops: true, color: "#c8f53b", ink: "#0d1420", word: w, mark: offScore?.marks[1]?.[i] ?? "empty", pts: offScore?.pts[1]?.[i] ?? 0, unknown: false, strikes: 0, mineStruck: false, counts: true, canStrike: false, seat: 1 }];
  };
  const strike = (seat: number, i: number) => {
    if (!online) return;
    table.send({ t: "live", d: { x: i, of: seat } });
    stSfx.tap();
  };
  const waitingFor = online && ov && cur === "review" ? ov.ready.filter((x) => !x).length : 0;
  const iAmReady = online && ov ? !!ov.ready[me] : false;

  const modeLabel = online ? o.online : mode === "daily" ? c.dailyTitle(dailyNumber()) : t[mode];
  const endSkin = useMemo(() => cozyEnd({ kicker: modeLabel }), [modeLabel]);
  const secs = Math.ceil(left / 1000);
  const clock = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`;
  const ring = cur === "write" ? left / WRITE_MS : cur === "count" ? 1 : 0;
  const letter = rd?.letter ?? "";
  const hideWords = cur === "count";
  const pensLine = cur === "pens" ? (stopBy === 0 || (online && ov?.stopBy === me) ? t.pens(t.you) : online && ov && ov.stopBy >= 0 ? t.pens(round.nameOf(ov.stopBy)) : stopBy === 1 ? t.pens(t.hops) : t.timeUp) : null;

  const startCard = (pk: PeekProps = {}) => (
    <CozyStart
      {...pk}
      locale={locale}
      kicker={t[pick === "daily" || pick === "online" ? "medium" : pick]}
      title={t.title}
      blurb={t.help}
      hero={
        <div className={s.hero} aria-hidden="true">
          <span className={s.heroTile}>{locale === "ja" ? "か" : locale === "ko" ? "ㅁ" : "M"}</span>
          <span className={s.heroLines}>
            <i />
            <i />
            <i />
          </span>
        </div>
      }
      diffs={[
        { id: "easy", label: t.easy, sub: t.easySub },
        { id: "medium", label: t.medium, sub: t.mediumSub },
        { id: "hard", label: t.hard, sub: t.hardSub },
      ]}
      diff={pick === "daily" || pick === "online" ? undefined : pick}
      onDiff={(id) => choose(id as Mode)}
      cards={[
        { id: "daily", icon: <Icon d={ICONS.cal} />, title: z.daily, sub: t.dailySub, badge: dailyDone ? z.dailyDone : `#${dailyNumber()}`, onClick: () => play("daily") },
        ...(onlineMode(table, embedded, "online", o.online).length
          ? [{ id: "online", icon: <Icon d={ICONS.play} />, title: o.online, sub: t.onlineSub, badge: "2–8", onClick: () => play("online") }]
          : []),
      ]}
      onPlay={() => play(pick)}
      loading={bank ? null : (bankLoad ?? 0.06)}
    />
  );

  const review = cur === "review";
  const tileLetter = hideWords ? "?" : letter;

  return (
    <GameShell
      noMusic
      locale={locale}
      scene="stop"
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
      end={online ? onlineEnd : end}
      endSkin={endSkin}
      help={t.help}
      lesson={lesson}
      teach={phase === "play" && !online ? { onClick: teach, disabled: cur !== "write" } : null}
      overlay={online && phase === "play" && !onlineEnd && table.phase !== "live" ? <OnlineOverlay table={table} locale={locale} game="stop" look={cz.online} /> : undefined}
    >
      <div {...ctl.rootProps} className={cz.root}>
        <CozyBar
          noMusic
          locale={locale}
          title={t.title}
          mode={phase === "play" ? `${modeLabel} · ${t.round(roundNo, Math.max(roundsOf, 1))}` : undefined}
          onMenu={phase === "play" ? peek.open : undefined}
          ctl={ctl}
          stats={phase === "play" ? <CozyStat label={t.points} value={seats.find((x) => x.mine)?.total ?? 0} /> : undefined}
        />
        {peek.on && <CozyPeek>{startCard(peek.props)}</CozyPeek>}
        {phase === "menu" ? (
          <div className={cz.body}>{startCard()}</div>
        ) : (
          <div className={`${cz.body} ${s.body}`}>
            <div className={s.stage} data-review={review || undefined}>
              <section className={s.letterCol} aria-live="polite">
                <span className={s.kicker}>{t.letterIs}</span>
                <div className={s.dial}>
                  <svg viewBox="0 0 240 240" className={s.ring} aria-hidden="true">
                    <circle cx="120" cy="120" r="110" className={s.ringBack} />
                    <circle cx="120" cy="120" r="110" className={s.ringFill} style={{ strokeDashoffset: 691 * (1 - ring) }} data-low={(cur === "write" && left < 15000) || undefined} />
                  </svg>
                  <div className={s.tile} data-spin={hideWords || undefined} key={`${roundNo}-${hideWords}`}>
                    <span>{tileLetter}</span>
                  </div>
                </div>
                <span className={s.clock} data-small={review || undefined}>{cur === "write" ? clock : cur === "count" ? "…" : review ? t.round(roundNo, Math.max(roundsOf, 1)) : "0:00"}</span>
                <span className={s.rules}>{t.typeHint || t.rules}</span>
              </section>

              <section className={s.list} aria-label={t.answers}>
                {pensLine && <p className={s.pens}>{pensLine}</p>}
                {(rd?.cats ?? []).map((cat, i) => {
                  const w = ans[i] ?? "";
                  const ok = !!rd && startsOk(wl, rd.letter, w);
                  const mark = marksMine[i];
                  const unknown = review && !!w.trim() && ok && !(online ? ov?.known[me]?.[i] : knownMine[i]);
                  return (
                    <div key={cat} className={s.row}>
                      <label htmlFor={`stop-${i}`} className={s.cat}>
                        {t.cats[cat]}
                      </label>
                      <div className={s.mine}>
                        <input
                          id={`stop-${i}`}
                          ref={(el) => {
                            inputs.current[i] = el;
                          }}
                          className={s.input}
                          value={w}
                          onChange={(e) => typeAt(i, e.target.value)}
                          onKeyDown={(e) => onKey(i, e)}
                          placeholder={rd && !hideWords ? t.starts(rd.letter) : ""}
                          readOnly={!writing && !(online && cur === "pens")}
                          autoComplete="off"
                          autoCorrect="off"
                          autoCapitalize={wl === "de" ? "sentences" : "off"}
                          spellCheck={false}
                          enterKeyHint="next"
                          lang={wl}
                          data-mark={review ? (mark ?? "empty") : undefined}
                        />
                        {!review && ok && (
                          <svg className={s.tick} viewBox="0 0 24 24" role="img" aria-label="✓">
                            <path d="M5 12l5 5 9-10" />
                          </svg>
                        )}
                        {review && <b className={s.pts} data-mark={mark ?? "empty"}>{ptsMine[i] ? `+${ptsMine[i]}` : "0"}</b>}
                      </div>
                      {review && (
                        <div className={s.others}>
                          {unknown && !online && (
                            <button type="button" className={s.count} title={t.unknown} aria-label={`${t.countIt}: ${t.unknown}`} aria-pressed={counted[i]} data-on={counted[i] || undefined} onClick={() => setCounted((cs) => cs.map((x, k) => (k === i ? !x : x)))}>
                              {counted[i] ? `✓ ${t.counted}` : `? ${t.countIt}`}
                            </button>
                          )}
                          {unknown && online && <small className={s.note}>{t.unknown}</small>}
                          {othersAt(i).map((x) => (
                            <span key={x.key} className={s.chip} data-mark={x.mark} data-struck={(x.unknown && !x.counts) || undefined}>
                              {x.hops ? <HopFace mood="idle" size={24} /> : <i style={{ background: x.color, color: x.ink } as CSSProperties}>{x.who}</i>}
                              <span>{x.word || "–"}</span>
                              <b>{x.pts ? `+${x.pts}` : "0"}</b>
                              {x.canStrike && (
                                <button type="button" className={s.strike} data-on={x.mineStruck || undefined} onClick={() => strike(x.seat, i)} aria-pressed={x.mineStruck}>
                                  {x.mineStruck ? `✕ ${t.struckBy(x.strikes)}` : t.strike}
                                </button>
                              )}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </section>

              <section className={s.side}>
                <div className={s.seats}>
                  <span className={s.kicker}>{t.atTable}</span>
                  {seats.map((x, k) => (
                    <div key={k} className={s.seat} data-on={x.on || undefined}>
                      {x.hops ? <HopFace mood={cur === "review" ? "happy" : x.on ? "think" : "idle"} size={44} /> : <i style={{ background: x.color, color: x.ink } as CSSProperties}>{x.short}</i>}
                      <div>
                        <b>{x.name}</b>
                        <span>
                          {x.status} · {t.pts(x.total)}
                        </span>
                      </div>
                    </div>
                  ))}
                  {online && <OnlineBar table={table} locale={locale} />}
                </div>
                <div className={s.act}>
                  {review ? (
                    online && ov?.phase === "done" ? null : (
                      <button type="button" className={s.next} onClick={nextLetter} disabled={iAmReady}>
                        {online ? (iAmReady ? t.waiting(waitingFor) : t.ready) : r + 1 < rounds.length ? t.nextLetter : t.seeResults}
                      </button>
                    )
                  ) : (
                    <>
                      <span className={s.hint}>{t.fillAll}</span>
                      <button type="button" className={s.stop} onClick={callStop} disabled={!canStop}>
                        {t.stop}
                      </button>
                    </>
                  )}
                </div>
              </section>
            </div>
          </div>
        )}
      </div>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}
