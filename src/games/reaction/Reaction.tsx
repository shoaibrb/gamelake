"use client";

/**
 * Reaction Time Test (반응속도 테스트, Shoaib approved the "Signal Lab" mockup, 21 Nov 2026): the whole frame is the button.
 * Sight (red → green), Sound (a beep) and Aim (a target) tests of five tries; the average in milliseconds is the result.
 * Times are taken from the event's own timestamp against the frame the signal was painted in (or the moment the beep leaves the
 * speaker), never through the network. Online Challenge: the same five signals at the same moments for both players.
 */

import { flushSync } from "react-dom";
import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard } from "../shared/GameShell";
import { CozyBar, CozyStart, CozyStat, cozyEnd, cz, COZY, Icon, ICONS, useCozy, useMenuPeek, CozyPeek, type PeekProps } from "../shared/cozy/Cozy";
import { peekPlayLink } from "../shared/playLink";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { audioCtx, haptic, sfx, unlock } from "../shared/sfx";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay, RaceCountdown, RaceStrip, useRaceClock, useOnlineClose } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { average, clampMs, EARLY, MAX_MS, plan, RACE_GAP, signalAt, tierOf, totalPoints, TRIES, type Test } from "./engine";
import { reactionStrings } from "./strings";
import s from "./reaction.module.css";

type Mode = Test | "race";
type Step = "ready" | "wait" | "go" | "early" | "shown";
const PICK = "gl-reaction-pick";
const bestKey = (t: Test) => `gl-reaction-best-${t}`;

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

/** A short, clean beep through the shared audio context; returns when it reaches the speaker (performance.now() time). */
function beep(): number {
  const ctx = audioCtx();
  if (!ctx) return performance.now();
  const at = ctx.currentTime + 0.03;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = "sine";
  o.frequency.value = 1320;
  g.gain.setValueAtTime(0.0001, at);
  g.gain.exponentialRampToValueAtTime(0.5, at + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0001, at + 0.16);
  o.connect(g).connect(ctx.destination);
  o.start(at);
  o.stop(at + 0.18);
  const lat = (ctx as AudioContext & { outputLatency?: number }).outputLatency ?? ctx.baseLatency ?? 0;
  return performance.now() + (0.03 + lat) * 1000;
}

export function Reaction({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const t = reactionStrings[locale];
  const o = onlineStrings[locale];
  const z = COZY[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<Mode>("visual");
  const race = mode === "race";
  const test: Test = race ? "visual" : mode;
  const [phase, setPhase] = useState<"menu" | "play">("menu");
  const [pick, setPick] = useState<Test>("visual");
  const [step, setStep] = useState<Step>("ready");
  const [tries, setTries] = useState<number[]>([]);
  const [spot, setSpot] = useState<[number, number]>([0.5, 0.5]);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.start);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [raceEnd, setRaceEnd] = useState<EndCard | null>(null);
  const [best, setBest] = useState(0);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const ctl = useCozy();
  const field = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  /** When the signal reached the screen (or the speaker), in performance.now() time; 0 = no signal out. */
  const t0 = useRef(0);
  const triesRef = useRef<number[]>([]);
  const seed = useRef(Math.floor(Math.random() * 2 ** 31));
  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  const clear = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };
  useEffect(() => clear, []);

  const begin = useCallback(
    (m: Mode) => {
      clear();
      setMode(m);
      setEnd(null);
      setRaceEnd(null);
      setTries([]);
      triesRef.current = [];
      t0.current = 0;
      setStep("ready");
      seed.current = Math.floor(Math.random() * 2 ** 31);
      if (m !== "race") setBest(store<number>(bestKey(m)) ?? 0);
      say("idle", m === "race" ? t.race.intro : t.hop.start);
    },
    [say, t],
  );
  const beginRef = useRef(begin);
  beginRef.current = begin;

  const endSkin = useMemo(() => cozyEnd({ kicker: race ? o.race : t.tests[test].name }), [race, o.race, t, test]);

  // ---- solo ---------------------------------------------------------------------------------------
  /** The signal: the colour (painted by the browser at its next frame), the beep or the target. */
  const signal = useCallback(
    (i: number) => {
      const { spots } = plan(seed.current);
      if (test === "sound") {
        t0.current = beep();
        setStep("go");
        return;
      }
      // the field turns green (or the target appears) straight away; the time starts at the frame that shows it
      const el = field.current;
      if (test === "aim") {
        // the target must be in the page before the frame that starts the clock
        flushSync(() => {
          setSpot(spots[i]);
          setStep("go");
        });
      } else {
        if (el) el.dataset.step = "go";
        setStep("go");
      }
      requestAnimationFrame((ts) => {
        t0.current = ts;
      });
    },
    [test],
  );

  const arm = useCallback(() => {
    const i = triesRef.current.length;
    if (i >= TRIES) return;
    const { waits } = plan(seed.current);
    t0.current = 0;
    setStep("wait");
    say("think", t.tests[test].wait);
    clear();
    timer.current = setTimeout(() => signal(i), waits[i]);
  }, [say, signal, t, test]);

  const finish = useCallback(
    (list: number[]) => {
      clear();
      const avg = average(list);
      const p = profile ?? loadProfile();
      const pts = Math.max(1, Math.round(totalPoints(list) / TRIES));
      const r = recordGame(p, {
        won: avg > 0,
        score: pts,
        difficulty: `reaction-${test === "visual" ? "ms" : test === "sound" ? "easy" : "medium"}`,
        // only the Sight test has a board (milliseconds, fewest first)
        ...(test === "visual" && avg > 0 ? { board: avg } : { practice: true }),
      });
      setProfile({ ...p });
      const prev = best;
      if (avg > 0 && (!prev || avg < prev)) {
        setBest(avg);
        store(bestKey(test), avg);
      }
      const tier = avg > 0 ? tierOf(avg, test) : 4;
      if (tier <= 1) particles.current?.fireworks();
      sfx.win();
      setEnd({
        result: avg > 0 ? "won" : "lost",
        title: avg > 0 ? t.endTitle(avg) : t.allEarly,
        body: avg > 0 ? t.tiers[tier] : t.tooSoonSub,
        stars: avg > 0 ? Math.max(0, 3 - tier) : 0,
        cells: [
          { label: t.average, value: avg > 0 ? `${avg} ${t.ms}` : "–" },
          { label: t.best, value: (avg > 0 ? Math.min(prev || avg, avg) : prev) ? `${avg > 0 ? Math.min(prev || avg, avg) : prev} ${t.ms}` : "–" },
          { label: t.tries, value: `${list.filter((x) => x > EARLY).length}/${TRIES}` },
        ],
        xp: r.xpGained,
        hats: r.newHats,
        leveled: r.leveledUp,
        newBest: avg > 0 && !!prev && avg < prev,
        primary: { label: c.playAgain, onClick: () => begin(test) },
      });
    },
    [profile, test, best, t, c, begin],
  );

  /** A tap (or key) on the field. `ts` is the event's own time. */
  const hit = useCallback(
    (ts: number, x?: number, y?: number) => {
      if (phase !== "play" || end || race) return;
      unlock();
      if (step === "ready" || step === "early" || step === "shown") {
        if (triesRef.current.length < TRIES) arm();
        return;
      }
      if (step === "wait") {
        clear();
        const list = [...triesRef.current, EARLY];
        triesRef.current = list;
        setTries(list);
        setStep("early");
        say("nervous", t.hop.early);
        sfx.boom();
        haptic([20, 30, 20]);
        if (list.length >= TRIES) setTimeout(() => finish(list), 700);
        return;
      }
      if (step === "go") {
        if (!t0.current) return;
        if (test === "aim" && x !== undefined && y !== undefined && field.current) {
          // only a tap on the target counts
          const r = field.current.getBoundingClientRect();
          const tx = r.left + spot[0] * r.width;
          const ty = r.top + spot[1] * r.height;
          const rad = Math.max(34, Math.min(r.width, r.height) * 0.09);
          if (Math.hypot(x - tx, y - ty) > rad * 1.15) return;
        }
        const ms = clampMs(ts - t0.current);
        const list = [...triesRef.current, ms];
        triesRef.current = list;
        setTries(list);
        setStep("shown");
        sfx.pop(4);
        haptic(10);
        if (ms < 220) say("happy", t.hop.fast);
        else say("idle", t.hop.ok);
        if (list.length >= TRIES) setTimeout(() => finish(list), 650);
      }
    },
    [phase, end, race, step, arm, say, t, finish, test, spot],
  );

  // the keyboard: any key is the tap (Sight and Sound)
  const hitRef = useRef(hit);
  hitRef.current = hit;
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (phase !== "play" || e.repeat || (e.target as HTMLElement)?.tagName === "INPUT" || e.metaKey || e.ctrlKey || e.altKey) return;
      if (test === "aim" || race) return;
      if (e.key === "Tab" || e.key === "Escape" || /^F\d/.test(e.key)) return;
      e.preventDefault();
      hitRef.current(e.timeStamp);
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [phase, test, race]);

  // ---- online Challenge: the table's clock drives the signals ---------------------------------------
  const table = useTable({
    game: "reaction",
    locale,
    onNoOpponent: () => {
      beginRef.current("visual");
      setTimeout(() => say("happy", o.hopSits), 80);
    },
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (!mine) sfx.pop(4);
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
  });
  const round = useOnlineRound({
    table,
    locale,
    game: "reaction",
    active: race,
    profile,
    setProfile,
    setEnd: setRaceEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
  });
  const view = round.view;
  const clock = useRaceClock(table, race);
  const racePub = clock.race?.pub as { seed: number } | undefined;
  const raceRound = useRef(0);
  useEffect(() => {
    if (!race || !racePub || !view || view.round === raceRound.current) return;
    raceRound.current = view.round;
    const have = (view.race?.mine as { tries?: number[] } | undefined)?.tries ?? [];
    triesRef.current = have;
    setTries(have);
    setStep("ready");
    say("think", o.getReady);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, view?.round, racePub]);
  useEffect(() => {
    if (race && table.phase !== "live" && raceRound.current !== 0) beginRef.current("race");
  }, [race, table.phase]);
  /** Race: where we are (which try, waiting or signalled), worked out from the table's start time every frame. */
  const raceTap = useRef<(ts: number) => void>(() => {});
  useEffect(() => {
    if (!race || !racePub || !clock.race || view?.status !== "playing") return;
    const startsAt = table.local(clock.race.startsAt);
    const { waits } = plan(racePub.seed);
    const send = (list: number[]) => table.send({ t: "race", d: { tries: list } });
    let raf = 0;
    let shownGo = -1;
    let waitedFor = -1;
    const loop = () => {
      // performance.now() and Date.now() run together: the signal's moment on the page's own clock
      const off = Date.now() - performance.now();
      const now = performance.now();
      const i = triesRef.current.length;
      if (i < TRIES) {
        const sig = startsAt - off + signalAt(waits, i);
        const waitFrom = sig - waits[i];
        if (now >= sig + RACE_GAP - 200) {
          // no tap in time: the slowest time
          const list = [...triesRef.current, MAX_MS];
          triesRef.current = list;
          setTries(list);
          setStep("shown");
          send(list);
        } else if (now >= sig) {
          if (shownGo !== i) {
            shownGo = i;
            const el = field.current;
            if (el) el.dataset.step = "go";
            setStep("go");
            requestAnimationFrame((ts) => (t0.current = ts));
          }
        } else if (now >= waitFrom && waitedFor !== i) {
          waitedFor = i;
          setStep("wait");
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raceTap.current = (ts: number) => {
      const i = triesRef.current.length;
      if (i >= TRIES) return;
      const now = performance.now();
      const off = Date.now() - now;
      const sig = startsAt - off + signalAt(waits, i);
      if (now < sig - waits[i]) return;
      let ms: number;
      if (now < sig || !t0.current) {
        ms = EARLY;
        setStep("early");
        say("nervous", t.hop.early);
        sfx.boom();
      } else {
        ms = clampMs(ts - t0.current);
        setStep("shown");
        sfx.pop(4);
      }
      t0.current = 0;
      const list = [...triesRef.current, ms];
      triesRef.current = list;
      setTries(list);
      send(list);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, racePub, clock.race?.startsAt, view?.status]);

  useEffect(() => {
    setProfile(loadProfile());
    const saved = store<Test>(PICK);
    if (saved === "visual" || saved === "sound" || saved === "aim") setPick(saved);
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setPhase("play");
      begin("race");
      void table.join(code.toUpperCase());
    } else begin("visual");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const play = (m: Mode) => {
    unlock();
    setPhase("play");
    begin(m);
  };
  const toMenu = () => {
    clear();
    if (race) table.leave();
    setPhase("menu");
  };
  // the online card's × goes back to this game's own start card
  useOnlineClose(toMenu);

  useEffect(() => {
    if (phase !== "menu" || !table.available || embedded) return;
    if (peekPlayLink()) play("race");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table.available]);

  const down = (e: RPointerEvent) => {
    if (race) {
      unlock();
      raceTap.current(e.timeStamp);
      return;
    }
    hit(e.timeStamp, e.clientX, e.clientY);
  };

  const raceOk = onlineMode(table, embedded, "race", o.race).length > 0;
  const avg = average(tries);
  const last = tries.length ? tries[tries.length - 1] : 0;
  const tt = t.tests[test];
  const big =
    step === "wait" ? tt.wait : step === "go" ? (test === "sound" ? tt.wait : tt.go) : step === "early" ? t.tooSoon : step === "shown" ? `${last} ${t.ms}` : t.tapToStart;
  const small =
    step === "early" ? t.tooSoonSub : step === "shown" ? (tries.length < TRIES ? (race ? `${tries.length}/${TRIES}` : t.next) : "") : step === "ready" ? tt.hint : "";
  const modeLabel = race ? o.race : tt.name;
  const hideField = race && (clock.counting || table.phase !== "live");

  // Menu lays the start card over the game; ✕ / Escape go back to it (Shoaib, 22 Nov 2026)
  const peek = useMenuPeek(phase === "play", toMenu);

  const startCard = (pk: PeekProps = {}) => (
    <CozyStart
      {...pk}
      locale={locale}
      kicker={`${t.best} ${(store<number>(bestKey(pick)) ?? 0) || "–"}${store<number>(bestKey(pick)) ? ` ${t.ms}` : ""}`}
      title={t.title}
      blurb={t.help}
      hero={
        <div className={s.hero} aria-hidden="true">
          <span className={s.lamp} />
          <b>219</b>
          <small>{t.ms}</small>
        </div>
      }
      diffLabel={t.testLabel}
      diffs={(["visual", "sound", "aim"] as const).map((id) => ({ id, label: t.tests[id].name, sub: t.tests[id].sub }))}
      diff={pick}
      onDiff={(id) => {
        setPick(id as Test);
        store(PICK, id);
        sfx.tap();
      }}
      cards={raceOk ? [{ id: "race", icon: <Icon d={ICONS.users} />, title: z.challenge, sub: t.race.intro, badge: z.online, onClick: () => play("race") }] : []}
      onPlay={() => play(pick)}
    />
  );

  return (
    <GameShell
      locale={locale}
      scene="reaction"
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
      end={race ? raceEnd : end}
      endSkin={endSkin}
      help={race ? t.race.help : t.help}
      overlay={
        phase === "play" && race && !raceEnd ? (
          table.phase !== "live" ? (
            <OnlineOverlay table={table} locale={locale} game="reaction" look={cz.online} />
          ) : (
            <RaceCountdown table={table} locale={locale} game="reaction" />
          )
        ) : undefined
      }
      lesson={null}
      teach={!race && phase === "play" ? { onClick: () => say("think", t.teach), disabled: !!end } : null}
    >
      <div {...ctl.rootProps} className={cz.root}>
        <CozyBar
          locale={locale}
          title={t.title}
          mode={phase === "play" ? `${modeLabel} · ${Math.min(tries.length + (step === "wait" || step === "go" ? 1 : 0), TRIES)}/${TRIES}` : undefined}
          onMenu={phase === "play" ? peek.open : undefined}
          ctl={ctl}
          stats={phase === "play" ? <CozyStat label={t.average} value={avg ? `${avg}` : "–"} /> : undefined}
        />
        {peek.on && <CozyPeek>{startCard(peek.props)}</CozyPeek>}
        {phase === "menu" ? (
          <div className={cz.body}>
            {startCard()}
          </div>
        ) : (
          <>
            <div className={cz.body}>
              <div
                ref={field}
                className={s.field}
                data-step={step}
                data-test={test}
                onPointerDown={down}
                style={hideField ? { filter: "blur(8px)" } : undefined}
                role="button"
                tabIndex={0}
                aria-label={big}
              >
                {test === "aim" && step === "go" ? (
                  <span className={s.target} style={{ left: `${spot[0] * 100}%`, top: `${spot[1] * 100}%` }} aria-hidden="true" />
                ) : (
                  <div className={s.mid}>
                    {(step === "ready" || step === "wait" || step === "go") && <span className={s.bigLamp} data-sound={test === "sound" || undefined} />}
                    <b className={s.big} data-num={step === "shown" || undefined}>
                      {big}
                    </b>
                    {small && <span className={s.small}>{small}</span>}
                  </div>
                )}
                <div className={s.dots} aria-hidden="true">
                  {Array.from({ length: TRIES }, (_, i) => (
                    <span key={i} data-early={tries[i] === EARLY || undefined} data-empty={tries[i] === undefined || undefined}>
                      {tries[i] === undefined ? "–" : tries[i] === EARLY ? "✕" : `${tries[i]}`}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            {race && (
              <div className={cz.dock}>
                <div className={s.raceBox}>
                  <RaceStrip table={table} locale={locale} />
                  <OnlineBar table={table} locale={locale} showTurn={false} />
                </div>
              </div>
            )}
          </>
        )}
      </div>
      {race && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}

