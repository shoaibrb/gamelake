"use client";

// Football Quiz: a penalty shootout where every kick is a question. The page opens on today's shootout (no start card:
// take the kicks and you're playing): four answers sit in the goal's corners, the right one scores. PLAY A MATCH finds an
// opponent (a rival who looks like any other player: Shoaib's rule of 29 Nov 2026): five kicks each, then sudden death;
// on their kick you dive, and answering right before they do saves it. A friend plays you online through the table, which
// holds the answers. Built to the approved canvas "Football Bingo and Quiz" (look "Twilight Shootout", artboards
// Quiz2_Phone / Quiz2_PC, 29 Nov 2026): a twilight sky, a stadium skyline, a jumbotron scoreboard and a shaded goal.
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
import { dailyNumber, takeDailyLink, todayKey } from "../shared/dailies";
import { unlock } from "../shared/sfx";
import { peekPlayLink } from "../shared/playLink";
import { findMs, type Rival, matchRival, rivalBadge } from "../streetfootball/rivals";
import { useEmbed } from "../shared/EmbedContext";
import {
  DAILY_KICKS, KICKS, SHOT_MS, botAnswer, dailySeed, goalsOf, kick, newShoot, nextBy, prepare, questions, type Db, type Feats,
  type Pre, type Q, type Shoot,
} from "./engine";
import { HOME, TEXT, fill, type T } from "./strings";
import { fqSfx } from "./audio";
import s from "./footballquiz.module.css";
import { byBand } from "../shared/rivalSkill";

const DATA = "/guessfootballer/players.json?v=1";
const FEATS = "/footballbingo/feats.json?v=1";
const LEAGUES = ["Premier League", "LaLiga", "Serie A", "Bundesliga", "Ligue 1"];
const dailyKey = (day: string) => `gl-fquiz-daily-${day}`;
const SHOW_MS = 1700;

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
/** A question the online table handed out (no answer in it). */
type PubQ = Omit<Q, "right">;
/** One kick on screen: the question, who shoots, when it started, what you picked, and how it ended. */
type Live = {
  i: number;
  by: 0 | 1;
  t0: number;
  pick: number;
  pickAt: number;
  /** the rival's answer on their kick */
  bot?: { pick: number; ms: number };
  res: null | { goal: boolean; right: number; line: string; saveByMe?: boolean };
};
/** Online: what this seat sees of its own run. */
type OnMine = { n: number; res: { pick: number; right: number; ok: boolean }[] };

export function FootballQuiz({ locale }: { locale: Locale }) {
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
  // read inside startKick (made once): the rival of the match in play
  const rivalRef = useRef<Rival | null>(null);
  rivalRef.current = rival;
  const [count, setCount] = useState(3);
  const [qs, setQs] = useState<(Q | PubQ)[]>([]);
  /** your picks so far (daily / practice / online), -1 = too slow */
  const [picks, setPicks] = useState<number[]>([]);
  const [goals, setGoals] = useState<boolean[]>([]);
  const [shoot, setShoot] = useState<Shoot>(newShoot());
  const [saves, setSaves] = useState(0);
  const [cur, setCur] = useState<Live | null>(null);
  const [started, setStarted] = useState(false);
  const [now, setNow] = useState(0);
  const [over, setOver] = useState(false);

  // ---------- load the players and today's questions
  useEffect(() => {
    addFontCss("/fonts/footballquiz.css");
    setProfile(loadProfile());
    loadPre()
      .then(setPre)
      .catch(() => setFailed(true));
    takeDailyLink();
  }, []);
  const loadDaily = useCallback(() => {
    if (!pre) return;
    const list = questions(pre, dailySeed(day), DAILY_KICKS);
    setQs(list);
    let saved: number[] = [];
    try {
      const raw = localStorage.getItem(dailyKey(day));
      if (raw) saved = (JSON.parse(raw) as { p: number[] }).p ?? [];
    } catch {
      /* storage off */
    }
    setPicks(saved);
    setGoals(saved.map((p, i) => p === (list[i] as Q).right));
    setStarted(saved.length > 0);
    setOver(saved.length >= DAILY_KICKS);
    setCur(null);
  }, [pre, day]);
  useEffect(() => {
    if (pre && phase === "daily" && !online) loadDaily();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pre]);

  // ---------- a friend's table
  const table = useTable({ game: "footballquiz", locale });
  const round = useOnlineRound({ table, locale, game: "footballquiz", active: online, profile, setProfile, setEnd, say });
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
  const pubQs = online ? (view?.race?.pub as { q: PubQ[] } | undefined)?.q : undefined;
  const pubKey = pubQs ? JSON.stringify(pubQs.map((q) => q.opts)) : "";
  useEffect(() => {
    if (!pubQs) return;
    setQs(pubQs);
    setPicks([]);
    setGoals([]);
    setCur(null);
    setOver(false);
    setStarted(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pubKey]);
  // the table's verdict on our last answer
  const onN = onMine?.res.length ?? 0;
  useEffect(() => {
    if (!online || !onMine || !cur || cur.res || onN <= cur.i) return;
    const r = onMine.res[cur.i];
    resolve(r.ok, r.right);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, onN]);
  // the first kick once the race is on
  useEffect(() => {
    if (online && onLive && !cur && !over && qs.length && picks.length === 0) startKick(0, 0, qs);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, onLive, pubKey]);
  const playFriend = () => {
    unlock();
    setOnline(true);
    setEnd(null);
  };

  // ---------- names on the chips and in the question
  const playerName = (p: number) => pre?.db.p[p]?.[0] ?? "";
  const country = (i: number) => countryName(pre?.db.countries[i] ?? "", locale);
  const optText = (q: Q | PubQ, o: number) => {
    if (!pre) return "";
    switch (q.k) {
      case "club":
        return pre.db.clubs[o][0];
      case "nation":
        return country(o);
      case "league":
        return LEAGUES[o];
      case "pos":
        return t.posLong[o];
      default:
        return playerName(o);
    }
  };
  const qText = (q: Q | PubQ) =>
    q.k === "plays" ? fill(t.q.plays, { club: pre?.db.clubs[q.s]?.[0] ?? "" }) : fill(t.q[q.k], { name: q.s >= 0 ? playerName(q.s) : "" });

  // ---------- kicking
  const mode: "solo" | "match" | "online" = online ? "online" : phase === "match" ? "match" : "solo";
  const startKick = useCallback(
    (i: number, by: 0 | 1, list: (Q | PubQ)[]) => {
      const q = list[i];
      if (!q) return;
      const bot = by === 1 && "right" in q ? botAnswer(q as Q, Math.random, byBand(rivalRef.current?.level ?? 13, [0.7, 0.85, 1, 1.12, 1.25])) : undefined;
      setCur({ i, by, t0: Date.now(), pick: -1, pickAt: 0, bot, res: null });
    },
    [],
  );
  const resolve = (ok: boolean, right: number, opts?: { saveByMe?: boolean; by?: 0 | 1 }) => {
    setCur((c) => {
      if (!c || c.res) return c;
      const by = opts?.by ?? c.by;
      const line =
        by === 0 ? (ok ? t.goal : t.saved) : opts?.saveByMe ? t.youSaved : ok ? fill(t.theyScored, { name: rival?.name ?? "" }) : fill(t.theyMissed, { name: rival?.name ?? "" });
      return { ...c, res: { goal: ok, right, line, saveByMe: opts?.saveByMe } };
    });
    fqSfx("kick");
    fqSfx(ok ? "net" : "save");
  };
  const choose = (o: number) => {
    if (!cur || cur.res || cur.pick >= 0 || !pre) return;
    unlock();
    fqSfx("pick");
    const q = qs[cur.i];
    const at = Date.now() - cur.t0;
    setCur({ ...cur, pick: o, pickAt: at });
    if (mode === "online") {
      table.send({ t: "race", d: { i: cur.i, pick: o } });
      return;
    }
    const right = (q as Q).right;
    if (cur.by === 0) return resolve(o === right, right);
    // their kick: a right answer before theirs is a save; a wrong one doesn't stop them
    if (o === right && (!cur.bot || at < cur.bot.ms)) resolve(false, right, { saveByMe: true });
  };
  // the clock: too slow is a miss on your kick; on theirs, their answer lands when it lands
  const live = !!cur && !cur.res && (mode !== "online" || onLive);
  useEffect(() => {
    if (!live) return;
    const id = window.setInterval(() => setNow(Date.now()), 100);
    return () => clearInterval(id);
  }, [live]);
  const elapsed = cur ? now - cur.t0 : 0;
  useEffect(() => {
    if (!cur || cur.res || !live) return;
    const q = qs[cur.i];
    if (cur.by === 1 && cur.bot && elapsed >= cur.bot.ms) {
      const right = (q as Q).right;
      resolve(cur.bot.pick === right, right);
      return;
    }
    if (cur.by === 0 && cur.pick < 0 && elapsed >= SHOT_MS) {
      if (mode === "online") {
        table.send({ t: "race", d: { i: cur.i, pick: -1 } });
        setCur({ ...cur, pick: -2, pickAt: elapsed });
      } else resolve(false, (q as Q).right);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [elapsed]);
  const secsLeft = cur && !cur.res ? Math.max(0, Math.ceil((SHOT_MS - elapsed) / 1000)) : 0;
  const lastTick = useRef(0);
  useEffect(() => {
    if (live && secsLeft <= 3 && secsLeft > 0 && secsLeft !== lastTick.current) fqSfx("tick");
    lastTick.current = secsLeft;
  }, [live, secsLeft]);
  // keys 1 to 4
  const chooseRef = useRef(choose);
  chooseRef.current = choose;
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const n = ["Digit1", "Digit2", "Digit3", "Digit4", "Numpad1", "Numpad2", "Numpad3", "Numpad4"].indexOf(e.code);
      if (n < 0 || (e.target as HTMLElement | null)?.closest("input,textarea")) return;
      chooseRef.current(n % 4);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  // after a kick: record it, then the next one (or the end)
  useEffect(() => {
    if (!cur?.res || !pre) return;
    const res = cur.res;
    const i = cur.i;
    const id = window.setTimeout(() => {
      if (mode === "match") {
        const sh = kick(shoot, res.goal);
        setShoot(sh);
        if (cur.by === 1 && !res.goal) setSaves((n) => n + 1);
        if (sh.done) return finishMatch(sh);
        startKick(i + 1, nextBy(sh), qs);
        return;
      }
      const p = [...picks, cur.pick < 0 ? -1 : cur.pick];
      const g = [...goals, res.goal];
      setPicks(p);
      setGoals(g);
      if (mode === "solo" && phase === "daily") {
        try {
          localStorage.setItem(dailyKey(day), JSON.stringify({ p }));
        } catch {
          /* storage off */
        }
      }
      if (p.length >= Math.min(DAILY_KICKS, qs.length)) {
        setCur(null);
        setOver(true);
        if (mode === "solo") finishSolo(g);
        return;
      }
      startKick(i + 1, 0, qs);
    }, SHOW_MS);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cur?.res]);

  const finishSolo = (g: boolean[]) => {
    const n = g.filter(Boolean).length;
    const isDaily = phase === "daily";
    const p = profile ?? loadProfile();
    if (isDaily) {
      const key = `gl-fquiz-rec-${day}`;
      try {
        if (localStorage.getItem(key)) return;
        localStorage.setItem(key, "1");
      } catch {
        return;
      }
    }
    const res = recordGame(p, {
      won: n >= 6,
      score: n * 100,
      difficulty: isDaily ? "footballquiz-daily" : "footballquiz-medium",
      ...(isDaily ? { daily: day } : { practice: true }),
    });
    setProfile({ ...p });
    fqSfx(n >= 6 ? "win" : "lost");
    window.setTimeout(() => {
      setEnd({
        result: n >= 6 ? "won" : "lost",
        title: fill(t.scored, { n, m: g.length }),
        body: isDaily ? fill(t.daily, { n: dailyNumber(day) }) : t.free,
        cells: [
          { label: t.cellGoals, value: String(n) },
          { label: t.keeper, value: String(g.length - n) },
        ],
        xp: res.xpGained,
        hats: res.newHats,
        leveled: res.leveledUp,
        primary: { label: t.again, onClick: playFree },
        secondary: { label: t.play, onClick: () => play(false) },
      });
    }, 900);
  };

  const takeDaily = () => {
    if (!pre || !qs.length) return;
    unlock();
    setStarted(true);
    fqSfx("whistle");
    try {
      if (!picks.length) localStorage.setItem(dailyKey(day), JSON.stringify({ p: [] }));
    } catch {
      /* storage off */
    }
    startKick(picks.length, 0, qs);
  };
  const playFree = () => {
    if (!pre) return;
    unlock();
    clearTimers();
    setEnd(null);
    const list = questions(pre, Math.floor(Math.random() * 2 ** 31), DAILY_KICKS);
    setQs(list);
    setPicks([]);
    setGoals([]);
    setOver(false);
    setStarted(true);
    setPhase("free");
    fqSfx("whistle");
    startKick(0, 0, list);
  };
  const toDaily = () => {
    clearTimers();
    setEnd(null);
    setCur(null);
    setShoot(newShoot());
    if (online) {
      table.leave();
      setOnline(false);
    }
    setPhase("daily");
    loadDaily();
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
    setCur(null);
    const r = keep && rival ? rival : matchRival(locale, rival?.name, "footballquiz", embedded);
    setRival(r);
    setQs(questions(pre, Math.floor(Math.random() * 2 ** 31), 2 * (KICKS + 10)));
    setShoot(newShoot());
    setSaves(0);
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
        setPhase("match");
        setStarted(true);
        fqSfx("whistle");
        startKick(0, 0, qs);
      } else setCount(n);
    }, 800);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);
  const finishMatch = (sh: Shoot) => {
    setCur(null);
    const won = sh.winner === 0;
    fqSfx(won ? "win" : "lost");
    const r = finishVs("footballquiz", "online", won ? "won" : "lost", profile, !!rival?.hops);
    setProfile(r.profile);
    window.setTimeout(() => {
      setEnd({
        result: won ? "won" : "lost",
        title: won ? t.youWin : fill(t.theyWin, { name: rival?.name ?? "" }),
        body: `${goalsOf(sh, 0)} – ${goalsOf(sh, 1)}`,
        cells: [
          { label: t.cellGoals, value: String(goalsOf(sh, 0)) },
          { label: t.cellSaves, value: String(savesRef.current) },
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
    }, 1000);
  };
  const savesRef = useRef(0);
  savesRef.current = saves;

  // test hook: only when a test sets window.__GL_TEST__ before the page loads
  useEffect(() => {
    const w = window as unknown as { __GL_TEST__?: boolean; __fq?: unknown };
    if (!w.__GL_TEST__ || !pre) return;
    w.__fq = { cur: () => cur, right: () => (cur && "right" in (qs[cur.i] ?? {}) ? (qs[cur.i] as Q).right : -1), shoot: () => shoot, phase: () => phase };
  });

  // ---------- drawing
  const q = cur ? qs[cur.i] : null;
  const idle = !online && !cur && !over && phase === "daily" && !started;
  const dailyOver = !online && phase === "daily" && over;
  const dots = (row: (boolean | null)[], n: number) => (
    <div className={s.dots}>
      {Array.from({ length: Math.max(n, row.length) }, (_, i) => (
        <i key={i} className={row[i] === true ? s.dg : row[i] === false ? s.dm : s.de} />
      ))}
    </div>
  );
  const mineRow: (boolean | null)[] = mode === "match" ? shoot.kicks.filter((k) => k.by === 0).map((k) => k.goal) : goals;
  const theirRow: (boolean | null)[] = mode === "match" ? shoot.kicks.filter((k) => k.by === 1).map((k) => k.goal) : [];
  const friendScore = online ? Math.floor(((view?.race?.scores ?? []).find((_, i) => i !== view?.you) ?? 0) / 10000) : 0;
  const friendName = online ? (view?.seats?.find((_, i) => i !== view?.you)?.name ?? "") : "";
  const myGoals = mineRow.filter((g) => g === true).length;
  const right = mode === "match" ? goalsOf(shoot, 1) : online ? friendScore : mineRow.filter((g) => g === false).length;
  const rightName = mode === "match" ? rival?.name ?? "" : online ? friendName : t.keeper;
  const board = (
    <div className={s.board}>
      <div>
        <div className={s.bName}>{t.you}</div>
        {dots(mineRow, mode === "match" ? KICKS : DAILY_KICKS)}
      </div>
      <div className={s.score}>
        {myGoals} – {right}
      </div>
      <div className={s.bRight}>
        <div className={s.bName}>
          {mode === "match" && rival && (
            // eslint-disable-next-line @next/next/no-img-element -- static export
            <img src={rivalBadge(rival)} alt="" />
          )}
          {rightName.toUpperCase()}
        </div>
        {mode === "match" ? dots(theirRow, KICKS) : <div className={s.dots} />}
      </div>
    </div>
  );
  const kickNo = cur ? (mode === "match" ? Math.floor(cur.i / 2) + 1 : cur.i + 1) : picks.length;
  const sudden = mode === "match" && cur && cur.i >= 2 * KICKS;
  const panelHead = cur ? (
    <>
      <span>
        {sudden ? t.sudden : mode === "match" ? fill(t.kick, { n: kickNo }) : fill(t.kickOf, { n: kickNo, m: DAILY_KICKS })} ·{" "}
        {cur.by === 0 ? t.yourShot : fill(t.theirShot, { name: (rival?.name ?? "").toUpperCase() })}
        <span className={s.cat}> · {q ? t.cats[q.k] : ""}</span>
      </span>
      <span className={s.gold}>{cur.res ? cur.res.line : fill(cur.by === 0 ? t.shootIn : t.diveIn, { n: secsLeft })}</span>
    </>
  ) : null;
  const panel = (
    <div className={s.panel}>
      {failed ? (
        <div className={s.qText}>{t.noData}</div>
      ) : !pre ? (
        <div className={`${s.qText} gl-shimmer`}>{t.loading}</div>
      ) : cur && q ? (
        <>
          <div className={s.pHead}>{panelHead}</div>
          <div className={s.qText}>{qText(q)}</div>
        </>
      ) : (
        <>
          <div className={s.pHead}>
            <span>{phase === "daily" && !online ? fill(t.daily, { n: dailyNumber(day) }).toUpperCase() : ""}</span>
          </div>
          <div className={s.qText}>{dailyOver ? fill(t.doneToday, { n: goals.filter(Boolean).length }) : t.dailyHead}</div>
          {!dailyOver && <p className={s.pSub}>{t.dailySub}</p>}
        </>
      )}
    </div>
  );
  // the four corners: idle, they hold the start buttons
  const corner = (i: number): ReactNode => {
    if (!q || !cur) return null;
    const picked = cur.pick === i;
    const res = cur.res;
    const cls = res ? (i === res.right ? s.cRight : picked ? s.cWrong : s.cDim) : picked ? s.cPick : "";
    const text = optText(q, q.opts[i]);
    return (
      <button key={i} type="button" className={`${s.chip} ${s["c" + i]} ${cls}`} onClick={() => choose(i)} disabled={!!res || cur.pick >= 0} style={{ ["--fit" as string]: fitOf(text) }}>
        <span className={s.num}>{i + 1}</span>
        {text}
      </button>
    );
  };
  const shotTo = cur?.res ? (cur.by === 0 ? (cur.pick >= 0 ? cur.pick : -1) : cur.bot?.pick ?? -1) : -1;
  const keeperTo = cur?.res ? (cur.res.goal ? (shotTo === 0 || shotTo === 2 ? 1 : 0) : shotTo >= 0 ? shotTo % 2 : 0) : -1;
  const goal = (
    <div className={s.goalBox}>
      <div className={s.goal}>
        <div className={s.gShadow} />
        <div className={s.net} />
        <div className={s.backBar} />
        <div className={`${s.post} ${s.postL}`} />
        <div className={`${s.post} ${s.postR}`} />
        <div className={s.bar} />
        <div className={`${s.keeper} ${keeperTo === 0 ? s.diveL : keeperTo === 1 ? s.diveR : ""}`} aria-hidden="true">
          <i className={s.kHead} />
          <i className={`${s.kArm} ${s.kArmL}`} />
          <i className={`${s.kArm} ${s.kArmR}`} />
          <i className={s.kBody} />
          <i className={`${s.kLeg} ${s.kLegL}`} />
          <i className={`${s.kLeg} ${s.kLegR}`} />
        </div>
        {cur && q ? (
          [0, 1, 2, 3].map(corner)
        ) : (
          <>
            {(idle || dailyOver) && (
              <button type="button" className={`${s.chip} ${s.c0} ${s.cPick}`} data-gl-play="" onClick={idle ? takeDaily : playFree} disabled={!pre || !qs.length}>
                {idle ? t.take : t.again}
              </button>
            )}
            {!online && phase !== "match" && (
              <button type="button" className={`${s.chip} ${s.c1}`} onClick={() => play(false)} disabled={!pre}>
                {t.play}
              </button>
            )}
            {!online && phase !== "match" && (
              <button type="button" className={`${s.chip} ${s.c3}`} onClick={playFriend}>
                {t.friend}
              </button>
            )}
          </>
        )}
        {cur?.res && <div className={`${s.burst} ${cur.res.goal ? s.burstGoal : s.burstSave}`}>{cur.res.goal ? t.goal : t.saved}</div>}
      </div>
    </div>
  );
  const ball = (
    <div className={s.ballWrap}>
      <div className={`${s.ball} ${shotTo >= 0 ? s["shot" + shotTo] : ""}`} key={cur ? cur.i : "b"}>
        <i />
      </div>
      <div className={s.ballShadow} />
    </div>
  );
  const help = cur?.by === 1 ? fill(t.helpDive, { name: rival?.name ?? "" }) : null;

  const sub = online ? t.friendMode : phase === "match" || phase === "finding" || phase === "found" ? t.match : phase === "free" ? t.free : fill(t.daily, { n: dailyNumber(day) });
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
      <div className={s.title}>{t.title.toUpperCase()}</div>
      <div className={s.sub}>{sub}</div>
      <span className={s.grow} />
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
      scene="footballquiz"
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
            <OnlineOverlay table={table} locale={locale} game="footballquiz" look={s.olLook} heading={t.friend} />
          ) : (
            <RaceCountdown table={table} locale={locale} game="footballquiz" />
          )
        ) : undefined
      }
    >
      <div ref={boxRef} className={s.fq} data-gl-whole={full || undefined} style={full && fullH ? { height: fullH } : undefined}>
        <div className={s.skyPart}>
          <div className={s.sky} aria-hidden="true" />
          <div className={s.skyline} aria-hidden="true" />
          {top}
          <div className={s.boardWrap}>{board}</div>
          <div className={s.panelWrap}>{panel}</div>
          {goal}
        </div>
        <div className={s.pitch}>
          {ball}
          <p className={s.help}>
            <span className={s.helpPhone}>{help ?? t.help}</span>
            <span className={s.helpWide}>{help ?? (mode === "match" ? fill(t.helpWide, { name: rival?.name ?? "" }) : t.help)}</span>
          </p>
        </div>
        {finding}
        {online && clock.left !== null && clock.running && <span className={s.raceClock}>{clock.left}</span>}
      </div>
    </GameShell>
  );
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
/** Long answers shrink so they fit their chip. */
function fitOf(text: string): number {
  return text.length > 12 ? Math.max(0.62, Math.round((12 / text.length) * 1000) / 1000) : 1;
}

/** The end: the jumbotron's final whistle. */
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
        <button type="button" className={`${s.chip} ${s.cPick} ${s.endBtn}`} onClick={end.primary.onClick} autoFocus>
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
