"use client";

// Goalkeeper: you keep goal, a run of shooters take turns at you. Read the run-up, dive, save; three goals and you're out.
// PLAY finds an opponent (a keeper who looks like any other player: Shoaib's rule of 29 Nov 2026) who faces the very same
// shots; more saves win, and it counts on the Online board. Daily save: today's fifteen shots, one go, Hops' ring as the only
// help (it makes the run practice). A friend plays the same shots online (score race). Built to the approved canvas
// "Goalkeeper: screens and HUD" (look "Last Line", 29 Nov 2026): no bar, round buttons and a scoreboard over the pitch; phones
// play sideways only.
// The 3D game (play/game.ts) mounts after the start screen is on screen (speed budgets); Play fills with what has arrived and a
// press before it's ready is kept ("Finding your opponent…" covers the rest of the load).
import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { getAccount } from "@/lib/account";
import { GameShell, type EndCard, type EndParts } from "../shared/GameShell";
import type { Mood } from "../shared/Mascot";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { useTable } from "../shared/useTable";
import { useOnlineRound } from "../shared/useOnlineRound";
import { OnlineOverlay, RaceCountdown, RaceStrip, useOnlineClose, useRaceClock } from "../shared/Online";
import { toggleFull, useFull, useFullHeight, useSideways, useUprightPhone } from "../shared/edgeFrame";
import { AudioMenu } from "../shared/AudioMenu";
import { HopFace } from "../shared/HopFace";
import { useLoadProgress } from "../shared/loadProgress";
import { saveTier, tierFor, type Tier } from "../shared/gpuTier";
import { finishVs } from "../shared/vs";
import { useSideHeight } from "../shared/useSideHeight";
import { MenuClose, useBlockGameKeys } from "../shared/MenuClose";
import { TurnSideways, lockLandscape } from "../shared/TurnSideways";
import { addFontCss } from "../shared/fontLink";
import { dailyNumber, takeDailyLink, todayKey } from "../shared/dailies";
import { unlock } from "../shared/sfx";
import { peekPlayLink } from "../shared/playLink";
import { findMs, newRival, type Rival } from "../streetfootball/rivals";
import {
  DAILY_SHOTS, GOALS_OUT, hashStr, isGoal, isSave, multOf, newRun, pointsFor, record, rivalRun, shotFor,
  type Run, type Shot, type Verdict,
} from "./engine";
import type { GkApi, GkEvent } from "./play/game";
import { TEXT, fill, type GkText } from "./strings";
import { ambience } from "./audio";
import s from "./goalkeeper.module.css";

const ART = ["/goalkeeper/keeper.glb", "/goalkeeper/kicker.glb", "/goalkeeper/grass_n.webp", "/goalkeeper/concrete.webp"];
const BEST_KEY = "gl-gk-best";
const dailyKey = (day: string) => `gl-gk-daily-${day}`;
/** "Opponent found" stays up this long before the first shot. */
const FOUND_MS = 1500;
/** How long a save or a goal stays on screen before the next shooter walks up. */
const POP_MS = 1300;

type Phase = "menu" | "finding" | "found" | "play";
type Mode = "match" | "daily" | "online";
type Pop = { kind: "save" | "goal" | "miss"; title: string; sub: string; chips: string[] };

export function Goalkeeper({ locale }: { locale: Locale }) {
  const t = TEXT[locale];
  const boxRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const api = useRef<GkApi | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [phase, setPhase] = useState<Phase>("menu");
  const [mode, setMode] = useState<Mode>("match");
  const [peek, setPeek] = useState(false);
  const [rival, setRival] = useState<Rival | null>(null);
  const [run, setRun] = useState<Run | null>(null);
  const [riv, setRiv] = useState<Run | null>(null);
  const [shooter, setShooter] = useState<Shot | null>(null);
  // the shooter's card shows as he steps up, then gets out of the way after 2 s
  const [cardOn, setCardOn] = useState(false);
  useEffect(() => {
    if (!shooter) return;
    setCardOn(true);
    const id = window.setTimeout(() => setCardOn(false), 2000);
    return () => window.clearTimeout(id);
  }, [shooter]);
  const [pop, setPop] = useState<Pop | null>(null);
  const [teach, setTeach] = useState(false);
  const [online, setOnline] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [best, setBest] = useState(0);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState("");
  const [hardest, setHardest] = useState("");
  const [newBest, setNewBest] = useState(false);
  const [queued, setQueued] = useState<null | (() => void)>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const full = useFull();
  const fullRef = useRef(full);
  fullRef.current = full;
  const { touch } = useSideways();
  const upright = useUprightPhone();
  const fullH = useFullHeight(boxRef, full);
  const sideH = useSideHeight(boxRef, full);
  const progress = useLoadProgress({ game: "goalkeeper", files: ART, on: !ready });
  const day = useMemo(() => todayKey(), []);
  const [dailyDone, setDailyDone] = useState(false);
  const timers = useRef<number[]>([]);
  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  useEffect(() => {
    addFontCss("/fonts/rooftop.css");
    setProfile(loadProfile());
    try {
      setBest(Number(localStorage.getItem(BEST_KEY)) || 0);
      setDailyDone(!!localStorage.getItem(dailyKey(day)));
    } catch {
      /* storage off */
    }
    return () => {
      clearTimers();
      ambience(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---------- the run, kept in refs too (the 3D game's events arrive outside React)
  const runRef = useRef<Run | null>(null);
  runRef.current = run;
  const modeRef = useRef(mode);
  modeRef.current = mode;
  const phaseRef = useRef(phase);
  phaseRef.current = phase;
  const shooterRef = useRef<Shot | null>(null);
  const conceded = useRef<Record<string, number>>({});
  const teachRef = useRef(teach);
  teachRef.current = teach;
  const usedTeach = useRef(false);

  // ---------- the friend's table (score race on the same shots)
  const table = useTable({ game: "goalkeeper", locale });
  const round = useOnlineRound({
    table, locale, game: "goalkeeper", active: online, profile, setProfile, setEnd,
    scoreOf: (n) => Math.floor(n / 100000),
    say: (m, text) => {
      setMood(m);
      setQuip(text);
    },
  });
  const view = round.view;
  const clock = useRaceClock(table, online);
  const onLive = online && round.live && !clock.counting && view?.status === "playing";
  const raceSeed = online ? ((view?.race?.pub as { seed?: string } | undefined)?.seed ?? null) : null;
  const roundNo = view?.round ?? 0;
  const tableRef = useRef(table);
  tableRef.current = table;
  useOnlineClose(() => toMenu());
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setOnline(true);
      void table.join(code.toUpperCase());
    } else if (peekPlayLink()) setOnline(true);
    else if (takeDailyLink()) setMode("daily");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---------- the 3D game: mounted once, after the start screen is on screen
  const onEvent = useRef<(e: GkEvent) => void>(() => {});
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let gone = false;
    let made: GkApi | null = null;
    const coarse = matchMedia("(pointer: coarse)").matches;
    const tier: Tier = tierFor("gl-goalkeeper-q", coarse);
    import("./play/game")
      .then(({ mountGoalkeeper }) => {
        if (gone) return;
        made = mountGoalkeeper(canvas, {
          tier,
          small: coarse && Math.min(screen.width, screen.height) < 600,
          board: t.title,
          ready: () => {
            setReady(true);
            made?.attract(true);
          },
          progress: (p) => p < 0 && setFailed(true),
          event: (e) => onEvent.current(e),
          slow: () => saveTier("gl-goalkeeper-q", Math.max(0, tier - 1) as Tier),
        });
        api.current = made;
      })
      .catch(() => setFailed(true));
    return () => {
      gone = true;
      made?.destroy();
      api.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // a press before the stadium is in plays as soon as it is
  useEffect(() => {
    if (ready && queued) {
      const f = queued;
      setQueued(null);
      f();
    }
  }, [ready, queued]);

  // ---------- one shot after another
  const shootNext = (r: Run) => {
    const a = api.current;
    if (!a) return;
    a.teach(modeRef.current === "daily" && teachRef.current);
    a.shoot(shotFor(r.seed, r.n));
  };
  onEvent.current = (e) => {
    if (phaseRef.current !== "play") return;
    if (e.t === "setup") {
      shooterRef.current = e.shot;
      setShooter(e.shot);
      return;
    }
    if (e.t === "verdict") {
      const cur = runRef.current;
      if (!cur || cur.done) return;
      const next = record(cur, e.v);
      setRun(next);
      runRef.current = next;
      setPop(popFor(e.v, next, t));
      const sh = shooterRef.current;
      if (isGoal(e.v.out) && sh) conceded.current[sh.kind] = (conceded.current[sh.kind] ?? 0) + 1;
      if (isSave(e.v.out)) setMood("happy");
      if (modeRef.current === "online")
        tableRef.current.send({
          t: "race",
          d: { i: next.n - 1, out: e.v.out, how: e.v.touch?.how ?? null, corner: e.v.corner },
        });
      return;
    }
    if (e.t === "settled") {
      const cur = runRef.current;
      if (!cur) return;
      clearTimers();
      timers.current.push(
        window.setTimeout(() => {
          setPop(null);
          if (cur.done) finish(cur);
          else shootNext(cur);
        }, Math.max(0, POP_MS - 900)),
      );
    }
  };

  /** Phones play in full screen on their side: the goal and the shooter need the whole width. */
  const goFull = () => {
    unlock();
    if (touch && !fullRef.current) toggleFull(false, true, "landscape");
    else if (touch) lockLandscape();
  };

  const begin = (m: Mode, seed: string, shots: number | null) => {
    clearTimers();
    setPeek(false);
    setEnd(null);
    setPop(null);
    setNewBest(false);
    conceded.current = {};
    usedTeach.current = false;
    const r = newRun(seed, shots);
    setMode(m);
    modeRef.current = m;
    setRun(r);
    runRef.current = r;
    setPhase("play");
    phaseRef.current = "play";
    api.current?.pause(false);
    api.current?.attract(false);
    api.current?.hold(false);
    ambience(true);
    shootNext(r);
  };

  // PLAY: a new opponent every time (Rematch keeps the one you just played)
  const play = (keep = false) => {
    goFull();
    clearTimers();
    setPeek(false);
    setEnd(null);
    setOnline(false);
    const r = keep && rival ? rival : newRival(locale, rival?.name);
    setRival(r);
    const seed = `gk-m-${Date.now().toString(36)}-${Math.floor(Math.random() * 1e6)}`;
    // he faces the same shots; how good he is comes from his level, so the scoreboard is fair from shot one
    const skill = 0.62 + (Math.min(40, r.level) / 40) * 0.14 + (hashStr(r.name) % 7) / 100;
    setRiv(rivalRun(seed, skill, hashStr(seed + r.name)));
    setRun(newRun(seed));
    setMode("match");
    setPhase(keep ? "found" : "finding");
    if (!keep) timers.current.push(window.setTimeout(() => setPhase((p) => (p === "finding" ? "found" : p)), findMs()));
  };
  useEffect(() => {
    if (phase !== "found" || !ready || !run) return;
    const id = window.setTimeout(() => begin("match", run.seed, null), FOUND_MS);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, ready]);

  const playDaily = () => {
    if (dailyDone) return;
    goFull();
    const go = () => {
      try {
        localStorage.setItem(dailyKey(day), "1");
      } catch {
        /* storage off */
      }
      setDailyDone(true);
      setRiv(null);
      setTeach(false);
      begin("daily", `gk-daily-${day}`, DAILY_SHOTS);
    };
    if (!ready) setQueued(() => go);
    else go();
  };

  const playFriend = () => {
    unlock();
    clearTimers();
    setPeek(false);
    setEnd(null);
    setOnline(true);
    setMode("online");
  };
  // the race starts on both screens: the same shots from the table's seed
  useEffect(() => {
    if (!onLive || !raceSeed) return;
    const go = () => {
      setRiv(null);
      setTeach(false);
      begin("online", raceSeed, null);
    };
    if (touch) lockLandscape();
    if (!ready) setQueued(() => go);
    else go();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onLive, raceSeed, roundNo]);

  const cancel = () => {
    clearTimers();
    setPhase("menu");
  };
  function toMenu() {
    clearTimers();
    setPeek(false);
    setEnd(null);
    setPop(null);
    setPhase("menu");
    phaseRef.current = "menu";
    setShooter(null);
    ambience(false);
    if (online) {
      table.leave();
      setOnline(false);
    }
    api.current?.pause(false);
    api.current?.teach(false);
    api.current?.attract(true);
  }
  const openMenu = () => {
    if (online) {
      toMenu();
      return;
    }
    api.current?.pause(true);
    setPeek(true);
  };
  const closePeek = () => {
    setPeek(false);
    api.current?.pause(false);
  };
  useBlockGameKeys(peek, cardRef);
  // an upright phone stops the clock (the card asks to turn it)
  useEffect(() => {
    if (phase !== "play" || online) return;
    api.current?.pause(!!(touch && upright) || peek);
  }, [touch, upright, phase, online, peek]);

  // ---------- the run is over
  const finish = (r: Run) => {
    ambience(false);
    if (r.best > best) {
      setBest(r.best);
      setNewBest(true);
      try {
        localStorage.setItem(BEST_KEY, String(r.best));
      } catch {
        /* storage off */
      }
    }
    const top = Object.entries(conceded.current).sort((a, b) => b[1] - a[1])[0];
    setHardest(top ? t.kinds[top[0] as Shot["kind"]][0] : "–");
    const m = modeRef.current;
    if (m === "online") return; // the table decides; useOnlineRound shows full time
    if (m === "daily") {
      const p = profile ?? loadProfile();
      const res = recordGame(p, {
        won: r.saves >= 8,
        score: r.points,
        difficulty: "goalkeeper-daily",
        daily: day,
        ...(usedTeach.current ? { practice: true } : {}),
      });
      setProfile({ ...p });
      setEnd({
        result: r.saves >= 8 ? "won" : "lost",
        title: fill(t.dailyTitle, { n: dailyNumber(day) }),
        body: fill(t.dailyBody, { n: r.saves }),
        cells: [],
        xp: res.xpGained,
        hats: res.newHats,
        leveled: res.leveledUp,
        primary: { label: t.again, onClick: () => play(false) },
      });
      return;
    }
    const his = riv?.saves ?? 0;
    const won = r.saves > his, drew = r.saves === his;
    if (!won) api.current?.defeat();
    const res = finishVs("goalkeeper", "online", drew ? "draw" : won ? "won" : "lost", profile);
    setProfile(res.profile);
    timers.current.push(
      window.setTimeout(() => {
        setEnd({
          result: drew ? "draw" : won ? "won" : "lost",
          title: drew ? t.draw : won ? t.youWin : fill(t.theyWin, { name: rival?.name ?? "" }),
          body: fill(t.endBody, { n: r.saves }),
          cells: [],
          xp: res.xp,
          hats: res.hats,
          leveled: res.leveled,
          primary: { label: t.rematch, onClick: () => play(true) },
          secondary: { label: t.newOpp, onClick: () => play(false) },
        });
      }, won ? 300 : 1400),
    );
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
  };

  // ---------- Hops' ring (the daily only: he never helps in a match)
  const toggleTeach = () => {
    const on = !teach;
    setTeach(on);
    if (on) {
      usedTeach.current = true;
      setMood("think");
      setQuip(t.hopsOn);
    }
    api.current?.teach(on);
  };

  // test hook: only when a test sets window.__GL_TEST__ before the page loads
  useEffect(() => {
    const w = window as unknown as { __GL_TEST__?: boolean; __gkp?: unknown };
    if (!w.__GL_TEST__) return;
    w.__gkp = { run: () => runRef.current, phase: () => phase, mode: () => modeRef.current, api: () => api.current, riv: () => riv };
  });

  // ---------- drawing
  const pct = progress == null ? 0 : Math.round(progress * 100);
  const showStart = ((phase === "menu" && !online) || peek) && !end;
  const finding = (phase === "finding" || phase === "found") && !online;
  const playing = phase === "play" && !!run;
  const hisSaves = riv && run ? riv.outs.slice(0, Math.max(run.n, 0)).filter(isSave).length : 0;
  const hisOut = !!riv && !!run && riv.n <= run.n && riv.done;
  const goalsLeft = run ? Math.max(0, GOALS_OUT - run.goals) : GOALS_OUT;
  const first = !!run && run.n < 3;
  const otherName = online && view ? (view.seats.find((p, i) => i !== view.you && p)?.name ?? "") : rival?.name ?? "";

  const round_ = (label: string, onClick: () => void, icon: ReactNode, extra?: Partial<React.ButtonHTMLAttributes<HTMLButtonElement>>) => (
    <button type="button" className={s.rb} aria-label={label} onClick={onClick} {...extra}>
      {icon}
    </button>
  );
  const fullBtn = round_(
    t.full,
    () => toggleFull(full, touch, "landscape"),
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={full ? "M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" : "M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"} />
    </svg>,
    { "aria-pressed": full },
  );

  const scoreboard = playing ? (
    <div className={s.board} role="status" aria-live="off">
      <div className={s.me}>
        <span className={s.who}>{t.you}</span>
        <span className={s.num}>
          {run!.saves} <small>{t.saves}</small>
        </span>
      </div>
      <div className={s.mid}>
        <span>{t.shot}</span>
        <b>{mode === "daily" ? `${Math.min(run!.n + 1, DAILY_SHOTS)}/${DAILY_SHOTS}` : run!.n + 1}</b>
      </div>
      {mode === "match" && rival ? (
        <div className={s.them}>
          <span className={s.who}>
            {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
            <img src={`/flags/${rival.cc.toLowerCase()}.svg`} alt="" className={s.flag} />
            {rival.name}
          </span>
          <span className={s.num}>
            {hisOut ? <em>{t.out}</em> : null} {hisOut ? riv!.saves : hisSaves} <small>{t.saves}</small>
          </span>
        </div>
      ) : mode === "online" ? (
        <div className={s.them}>
          <span className={s.who}>{otherName}</span>
          <span className={s.num}>
            {Math.floor((view?.race?.scores?.find((_, i) => i !== view?.you) ?? 0) / 100000)} <small>{t.saves}</small>
          </span>
        </div>
      ) : (
        <div className={s.them}>
          <span className={s.who}>{t.points}</span>
          <span className={s.num}>{run!.points.toLocaleString(locale)}</span>
        </div>
      )}
    </div>
  ) : null;

  const shooterCard = (sh: Shot, next = false) => (
    <div className={s.card}>
      <span className={s.no}>{sh.n + 1}</span>
      <span className={s.cardText}>
        <b>{next ? fill(t.next, { name: t.kinds[sh.kind][0] }) : t.kinds[sh.kind][0]}</b>
        <span>{t.kinds[sh.kind][1]}</span>
      </span>
    </div>
  );

  const hud = playing ? (
    <>
      <div className={s.tl}>
        {round_(
          t.menu,
          openMenu,
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>,
        )}
        {mode === "daily" && (
          <button type="button" className={`${s.rb} ${s.hop}`} aria-label={t.hops} aria-pressed={teach} onClick={toggleTeach}>
            <HopFace mood={teach ? "think" : "idle"} size={30} />
          </button>
        )}
      </div>
      <div className={s.tr}>
        <AudioMenu locale={locale} className={s.rb} noMusic />
        {fullBtn}
        <span data-player-tools="" className={s.slot} />
      </div>
      {scoreboard}
      {online && (
        <div className={s.strip}>
          <RaceStrip table={table} locale={locale} emotes scoreOf={(n) => Math.floor(n / 100000)} />
        </div>
      )}
      <div className={s.bl}>
        <div className={s.goals} aria-label={fill(t.goalsLeft, { n: goalsLeft })} role="img">
          {mode !== "daily" &&
            Array.from({ length: GOALS_OUT }, (_, i) => <span key={i} data-on={i < goalsLeft || undefined} />)}
        </div>
        {multOf(run!.streak) > 1 && <span className={s.streak}>{fill(t.streak, { n: multOf(run!.streak) })}</span>}
        {shooter && cardOn && !pop && <div className={s.desk}>{shooterCard(shooter)}</div>}
      </div>
      {shooter && cardOn && !pop && <div className={s.br}>{shooterCard(shooter)}</div>}
      {first && !pop && (
        <p className={s.how}>
          <span className={s.touchOnly}>{t.swipe}</span>
          <span className={s.keysOnly}>
            {t.keys} · {t.keys2}
          </span>
        </p>
      )}
      {pop && (
        <div className={s.pop} data-kind={pop.kind} key={run!.n}>
          <div className={s.popTitle}>{pop.title}</div>
          {pop.sub && <div className={s.popSub}>{pop.sub}</div>}
          {pop.chips.length > 0 && (
            <div className={s.chips}>
              {pop.chips.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  ) : null;

  return (
    <GameShell
      locale={locale}
      scene="goalkeeper"
      modes={[{ id: "play", label: t.title }, { id: "online", label: t.friend }]}
      mode={online ? "online" : "play"}
      onMode={() => {}}
      hideModes
      stats={null}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      end={end}
      endSkin={(parts) => fullTime(parts, t, run, mode === "match" ? riv : null, otherName, best, newBest, hardest, mode === "online" ? null : toMenu)}
      help={t.sub}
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
            <OnlineOverlay table={table} locale={locale} game="goalkeeper" look={s.olLook} heading={t.friend} />
          ) : (
            <RaceCountdown table={table} locale={locale} game="goalkeeper" />
          )
        ) : undefined
      }
    >
      <div
        ref={boxRef}
        className={s.box}
        data-gl-whole={full || undefined}
        data-start={showStart || finding || undefined}
        style={full && fullH ? { height: fullH } : sideH ? { height: sideH, aspectRatio: "auto", maxHeight: "none" } : undefined}
        onContextMenu={(e) => e.preventDefault()}
      >
        <canvas ref={canvasRef} className={s.canvas} aria-label={t.title} />
        {!showStart && hud}
        {showStart && (
          <div className={s.start} ref={cardRef} data-peek={peek || undefined}>
            <div className={s.tr}>
              <AudioMenu locale={locale} className={s.rb} noMusic />
              {fullBtn}
              <span data-player-tools="" className={s.slot} />
              {peek && <MenuClose locale={locale} onClose={closePeek} className={`${s.rb} ${s.closeX}`} />}
            </div>
            <div className={s.logo}>
              <p className={s.kicker}>{t.kicker}</p>
              <h1 className={s.big}>{t.title}</h1>
              <p className={s.sub}>{t.sub}</p>
              {best > 0 && (
                <span className={s.best}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 3h10v4a5 5 0 0 1-10 0zM12 12v5M8 21h8" />
                  </svg>
                  {fill(t.best, { n: best })}
                </span>
              )}
            </div>
            <button
              type="button"
              className={s.go}
              data-gl-play=""
              data-loading={!ready || undefined}
              style={{ ["--p" as string]: ready ? 1 : pct / 100 } as CSSProperties}
              onClick={() => play(false)}
              disabled={failed}
            >
              <b>{t.play}</b>
              <small>{failed ? t.loadFail : ready ? t.playSub : t.loading}</small>
            </button>
            <div className={s.acts}>
              <div className={s.two}>
                <button type="button" className={s.alt} onClick={playDaily} disabled={dailyDone || failed}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="16" rx="3" />
                    <path d="M3 10h18M8 3v4M16 3v4" />
                  </svg>
                  <span>
                    {t.daily}
                    {dailyDone && <small>{t.dailyDone}</small>}
                  </span>
                </button>
                <button type="button" className={s.alt} onClick={playFriend}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="9" cy="8" r="3.5" />
                    <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6" />
                  </svg>
                  {t.friend}
                </button>
              </div>
            </div>
          </div>
        )}
        {finding && rival && (
          <div className={s.finding} role="status" aria-live="polite">
            {phase === "finding" || !ready ? (
              <>
                <div className={s.spin} aria-hidden="true" />
                <b>{t.finding}</b>
                <button type="button" className={s.ghost} onClick={cancel}>
                  {t.cancel}
                </button>
              </>
            ) : (
              <>
                <span className={s.kicker}>{t.found}</span>
                <div className={s.vs}>
                  <span className={s.face} data-frame={rival.frame}>
                    {rival.name.replace(/[^\p{L}\p{N}]/gu, "").slice(0, 1).toUpperCase() || "?"}
                  </span>
                  <div>
                    <b>
                      {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                      <img src={`/flags/${rival.cc.toLowerCase()}.svg`} alt="" className={s.flag} />
                      {rival.name}
                    </b>
                    <small>{fill(t.level, { n: rival.level })}</small>
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </div>
      {touch && upright && <TurnSideways locale={locale} name={t.title} waits={!online} look={{ bg: "#0a1216", ink: "#f2f5f2", card: "#122028", line: "#ff8a2a" }} />}
    </GameShell>
  );
}

/** What the pop-up over the pitch says about a shot. */
function popFor(v: Verdict, r: Run, t: GkText): Pop {
  if (isSave(v.out)) {
    const how = v.touch ? t.how[v.touch.how] : "";
    const pts = pointsFor(v, r.streak);
    const chips: string[] = [];
    if (multOf(r.streak) > 1) chips.push(fill(t.streak, { n: multOf(r.streak) }));
    if (v.corner) chips.push(t.corner);
    return { kind: "save", title: v.out === "caught" ? t.caught : t.saved, sub: `${how ? `${how} · ` : ""}+${pts}`, chips };
  }
  if (isGoal(v.out)) return { kind: "goal", title: t.goal, sub: "", chips: [] };
  return { kind: "miss", title: v.out === "post" ? t.post : v.out === "over" ? t.over : t.wide, sub: "", chips: [] };
}

/** Full time: the result over the blurred stadium (approved mockup). */
function fullTime(
  parts: EndParts, t: GkText, run: Run | null, riv: Run | null, other: string, best: number, newBest: boolean, hardest: string,
  menu: (() => void) | null,
): ReactNode {
  const { end } = parts;
  return (
    <div className={s.end}>
      <div className={s.endLeft}>
        <p className={s.kicker}>{t.fullTime}</p>
        <h2 className={s.result}>{end.title}</h2>
        {end.body && <p className={s.endBody}>{end.body}</p>}
        {run && riv && (
          <div className={s.vsBox}>
            <div>
              <span className={s.who}>{t.you}</span>
              <b>{run.saves}</b>
            </div>
            <i>VS</i>
            <div>
              <span className={`${s.who} ${s.whoThem}`}>{other}</span>
              <b className={s.dim}>{riv.saves}</b>
            </div>
          </div>
        )}
      </div>
      <div className={s.endRight}>
        {run && (
          <div className={s.tiles}>
            <div>
              <span>{t.longest}</span>
              <b>
                {run.best} {newBest && run.best >= best && <em>{t.newBest}</em>}
              </b>
            </div>
            <div>
              <span>{t.points}</span>
              <b>{run.points.toLocaleString()}</b>
            </div>
            <div>
              <span>{t.tips}</span>
              <b>{run.tips}</b>
            </div>
            <div>
              <span>{t.hardest}</span>
              <b className={s.small}>{hardest || "–"}</b>
            </div>
          </div>
        )}
        <div className={s.extra}>
          {parts.badges}
          {parts.rewards}
        </div>
        <button type="button" className={s.play} onClick={end.primary.onClick} autoFocus>
          {end.primary.label}
        </button>
        <div className={s.three}>
          {end.secondary && (
            <button type="button" className={s.ghost} onClick={end.secondary.onClick}>
              {end.secondary.label}
            </button>
          )}
          {menu && (
            <button type="button" className={s.ghost} onClick={menu}>
              {t.menu}
            </button>
          )}
          {parts.share}
        </div>
        {parts.foot}
      </div>
    </div>
  );
}
