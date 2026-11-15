"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { ClockIcon, GameShell, Stat, StarIcon, type EndCard } from "../shared/GameShell";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import {
  MIDNIGHT_REAL_WITHIN,
  SHOW_SECS,
  WORLD_W,
  coachTarget,
  fireBig,
  inFinale,
  launch,
  newShow,
  secondsToNewYear,
  stars as starsFor,
  step,
  type Mode,
  type State,
} from "./engine";
import { burstSparks, drawFrame, stepSparks, toWorld, type Pop, type Spark } from "./draw";
import { fwStrings } from "./strings";
import s from "./fireworks.module.css";

type Status = "ready" | "playing" | "over";
const bestKey = (m: Mode) => `gl-fireworks-best-${m}`;
const pick = <T,>(l: readonly T[]) => l[Math.floor(Math.random() * l.length)];
/** After the last second, the sky keeps going off for this long before the end card. */
const GRAND_SECS = 2.6;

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

/** "1:05", or "3:12:07" when an hour or more is left (Midnight mode on New Year's Eve). */
function clock(secs: number): string {
  const t = Math.max(0, Math.ceil(secs));
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const sec = t % 60;
  const mm = h > 0 ? String(m).padStart(2, "0") : String(m);
  return `${h > 0 ? `${h}:` : ""}${mm}:${String(sec).padStart(2, "0")}`;
}

/** Midnight mode: seconds to the real New Year when it's close (or a test value from ?nye=SECS), else a practice minute. */
function midnightSecs(): { secs: number; real: boolean } {
  try {
    const t = new URLSearchParams(window.location.search).get("nye");
    if (t && /^\d+$/.test(t)) return { secs: Math.max(12, Number(t)), real: true };
  } catch {
    /* no window */
  }
  const left = secondsToNewYear();
  return left <= MIDNIGHT_REAL_WITHIN ? { secs: left, real: true } : { secs: SHOW_SECS, real: false };
}

export function Fireworks({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const t = fwStrings[locale];
  const [mode, setMode] = useState<Mode>("easy");
  const [status, setStatus] = useState<Status>("ready");
  const [hud, setHud] = useState({ left: SHOW_SECS, score: 0, combo: 0, meter: 0 });
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.start[0]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [teachOn, setTeachOn] = useState(false);
  const [lesson, setLesson] = useState<string | null>(null);
  const [touch, setTouch] = useState(false);
  const [best, setBest] = useState(0);
  const canvas = useRef<HTMLCanvasElement>(null);
  const field = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const g = useRef({
    st: newShow("easy", 560) as State,
    status: "ready" as Status,
    mode: "easy" as Mode,
    total: SHOW_SECS,
    real: false,
    /** Midnight mode on the real night: the moment of midnight (ms), so the clock follows the wall clock. */
    target: 0,
    sparks: [] as Spark[],
    pops: [] as Pop[],
    flash: 0,
    clock: 0,
    grand: 0,
    finished: false,
    coached: false,
    teach: false,
    finaleSaid: false,
    bigSaid: false,
    lastChainSaid: 0,
    reduced: false,
    cw: 0,
    ch: 0,
  });

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  useEffect(() => {
    setProfile(loadProfile());
    setTouch(window.matchMedia("(pointer: coarse)").matches);
    g.current.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setBest(store<number>(bestKey("easy")) ?? 0);
    say("idle", pick(t.hop.start));
    // the New Year's Eve page's countdown opens straight into Midnight mode
    if (window.location.hash === "#midnight") beginRef.current("midnight");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** A fresh show, waiting for the first tap. */
  const begin = useCallback(
    (m: Mode) => {
      const gg = g.current;
      let total = SHOW_SECS;
      gg.real = false;
      if (m === "midnight") {
        const mid = midnightSecs();
        total = mid.secs;
        gg.real = mid.real;
        gg.target = Date.now() + mid.secs * 1000;
      }
      gg.mode = m;
      gg.total = total;
      gg.st = newShow(m, gg.ch && gg.cw ? (gg.ch / gg.cw) * WORLD_W : 560, total);
      gg.sparks = [];
      gg.pops = [];
      gg.flash = 0;
      gg.grand = 0;
      gg.finished = false;
      gg.coached = gg.teach;
      gg.finaleSaid = false;
      gg.bigSaid = false;
      gg.lastChainSaid = 0;
      gg.status = "ready";
      setStatus("ready");
      setMode(m);
      setEnd(null);
      setHud({ left: total, score: 0, combo: 0, meter: 0 });
      setBest(store<number>(bestKey(m)) ?? 0);
      say("idle", m === "midnight" && !gg.real ? t.practiceMidnight : pick(t.hop.start));
    },
    [say, t],
  );
  const beginRef = useRef(begin);
  beginRef.current = begin;

  const finish = useCallback(() => {
    const gg = g.current;
    if (gg.finished) return;
    gg.finished = true;
    const st = gg.st;
    const practice = gg.coached;
    const ny = gg.mode === "midnight" && gg.real;
    const nStars = starsFor(st.level, st.score);
    // seeing the New Year in is always a happy ending
    const won = nStars >= 1 || ny;
    const p = profile ?? loadProfile();
    const r = recordGame(p, { won, score: st.score, difficulty: `fireworks-${gg.mode === "midnight" ? "midnight" : st.level}`, daily: null, practice });
    setProfile({ ...p });
    const prevBest = store<number>(bestKey(gg.mode)) ?? 0;
    const newBest = !practice && st.score > prevBest;
    if (newBest) {
      store(bestKey(gg.mode), st.score);
      setBest(st.score);
    }
    say("win", practice ? t.teach.practice : ny ? t.nyTitle : nStars >= 3 ? pick(t.hop.great) : pick(t.hop.ok));
    if (won) sfx.win();
    setEnd({
      result: won ? "won" : "lost",
      title: ny ? t.nyTitle : t.overTitle,
      body: `${ny ? t.nyBody : t.overBody}${practice ? ` ${t.teach.practice}` : ""}`,
      stars: nStars,
      cells: [
        { label: c.score, value: st.score.toLocaleString(locale) },
        { label: t.bursts, value: String(st.bursts) },
        { label: t.bestChain, value: `×${st.bestCombo}` },
        { label: c.best, value: Math.max(prevBest, practice ? 0 : st.score).toLocaleString(locale) },
      ],
      xp: r.xpGained,
      hats: r.newHats,
      leveled: r.leveledUp,
      newBest,
      primary: { label: c.playAgain, onClick: () => beginRef.current(gg.mode) },
    });
  }, [profile, say, t, c, locale]);
  const finishRef = useRef(finish);
  finishRef.current = finish;

  // the loop: step the show, sparks and pops, draw
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let hudAt = 0;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const gg = g.current;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      gg.clock += dt;
      const cv = canvas.current;
      const box = field.current;
      if (!cv || !box) return;
      const rect = box.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      if (rect.width !== gg.cw || rect.height !== gg.ch) {
        gg.cw = rect.width;
        gg.ch = rect.height;
        cv.width = Math.round(rect.width * dpr);
        cv.height = Math.round(rect.height * dpr);
        gg.st.h = (rect.height / rect.width) * WORLD_W;
      }
      const st = gg.st;
      if (gg.status === "playing") {
        if (gg.real && gg.mode === "midnight") st.left = Math.max(0, (gg.target - Date.now()) / 1000) + dt;
        const bursts = step(st, dt);
        for (const b of bursts) {
          burstSparks(gg.sparks, b.x, b.y, b.ring.hue, b.big, gg.reduced);
          gg.pops.push({ x: b.x, y: b.y - 18, text: `+${b.points}`, age: 0, big: b.big || b.link >= 5, hue: b.ring.hue });
          if (b.chained && b.link >= 3 && !b.big) gg.pops.push({ x: b.x, y: b.y + 20, text: t.chain(b.link), age: 0, big: false, hue: "#C8F53B" });
          if (b.big) {
            gg.flash = gg.reduced ? 0.15 : 0.5;
            sfx.boom();
            haptic([30, 40, 60]);
          } else {
            sfx.pop(Math.min(6, b.link));
            if (b.chained) haptic(12);
          }
          if (b.chained && b.link >= 5 && b.link % 5 === 0 && b.link > gg.lastChainSaid) {
            gg.lastChainSaid = b.link;
            say("happy", t.hop.chain(b.link));
          }
        }
        if (st.meter >= 1 && !gg.bigSaid) {
          gg.bigSaid = true;
          say("happy", t.hop.bigReady);
        }
        if (st.meter < 1) gg.bigSaid = false;
        if (inFinale(st) && !gg.finaleSaid) {
          gg.finaleSaid = true;
          say("nervous", t.hop.finale);
        }
        if (st.over) {
          gg.status = "over";
          gg.grand = 0;
          setStatus("over");
          if (!gg.reduced) particles.current?.fireworks();
        }
      } else if (gg.status === "over" && !gg.finished) {
        // the grand finale: the sky goes off on its own, then the end card
        gg.grand += dt;
        if (Math.random() < (gg.reduced ? 0.05 : 0.18)) {
          const hue = ["#FFD36B", "#FF5FA2", "#5FE3FF", "#C8F53B", "#B48CFF"][Math.floor(Math.random() * 5)];
          burstSparks(gg.sparks, 50 + Math.random() * 300, 60 + Math.random() * (st.h * 0.45), hue, false, gg.reduced);
        }
        if (gg.grand >= GRAND_SECS) finishRef.current();
      }
      gg.sparks = stepSparks(gg.sparks, dt);
      for (const p of gg.pops) p.age += dt;
      gg.pops = gg.pops.filter((p) => p.age < 1.1);
      gg.flash = Math.max(0, gg.flash - dt * 1.6);
      const coach = gg.teach && gg.status === "playing" ? coachTarget(st) : null;
      const ctx = cv.getContext("2d");
      if (ctx)
        drawFrame(ctx, st, gg.cw, gg.ch, dpr, {
          sparks: gg.sparks,
          pops: gg.pops,
          flash: gg.flash,
          coach,
          clock: gg.clock,
          endText: gg.status === "over" ? (gg.mode === "midnight" && gg.real ? t.happy : t.showOver) : null,
          reduced: gg.reduced,
        });
      if (now - hudAt > 100) {
        hudAt = now;
        setHud((h) =>
          h.left === Math.ceil(st.left) && h.score === st.score && h.combo === st.combo && h.meter === st.meter
            ? h
            : { left: Math.ceil(st.left), score: st.score, combo: st.combo, meter: st.meter },
        );
        if (gg.teach && gg.status === "playing") {
          const text = coach ? t.teach.aim : t.teach.none;
          setLesson((l) => (l === text ? l : text));
        }
      }
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [t, say]);

  const startIfReady = () => {
    const gg = g.current;
    if (gg.status !== "ready") return;
    unlock();
    gg.status = "playing";
    setStatus("playing");
    if (gg.mode === "midnight" && gg.real) gg.target = Date.now() + gg.st.left * 1000;
  };

  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    const gg = g.current;
    if (gg.status === "over" || end) return;
    const r = e.currentTarget.getBoundingClientRect();
    const w = toWorld(r.width, e.clientX - r.left, e.clientY - r.top);
    startIfReady();
    if (launch(gg.st, w.x, w.y)) sfx.tap();
  };

  const big = useCallback(() => {
    const gg = g.current;
    if (gg.status !== "playing") return;
    if (fireBig(gg.st)) {
      sfx.flag();
      setHud((h) => ({ ...h, meter: 0 }));
    }
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== "Space" && e.code !== "KeyB") return;
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable)) return;
      if (g.current.status !== "playing") return;
      e.preventDefault();
      big();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [big]);

  const toggleTeach = () => {
    const gg = g.current;
    gg.teach = !gg.teach;
    if (gg.teach) gg.coached = true;
    setTeachOn(gg.teach);
    setLesson(gg.teach ? t.teach.hello : null);
    if (gg.teach) say("think", t.teach.hello);
  };

  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "midnight", label: t.midnight },
  ];
  const ready = status === "ready" && !end;
  const meterPct = Math.round(hud.meter * 100);

  return (
    <GameShell
      locale={locale}
      scene="fireworks"
      modes={modes}
      mode={mode}
      onMode={(m) => begin(m as Mode)}
      stats={
        <>
          <Stat label={t.time} hot={hud.left <= 10 && status === "playing"}>
            <ClockIcon />
            <b>{clock(hud.left)}</b>
          </Stat>
          <Stat label={c.score} hot={hud.score > 0}>
            <StarIcon />
            <b>{hud.score.toLocaleString(locale)}</b>
          </Stat>
          <Stat label={t.combo} hot={hud.combo > 2}>
            <b>×{Math.max(1, hud.combo)}</b>
          </Stat>
        </>
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      progress={Math.round((hud.left / Math.max(1, g.current.total)) * 100)}
      end={end}
      help={touch ? t.helpTouch : t.help}
      lesson={teachOn ? lesson : null}
      teach={{ onClick: toggleTeach, on: teachOn }}
      below={
        <div className={s.bar}>
          <div className={s.meter} role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={meterPct} aria-label={t.bigOne}>
            <span style={{ width: `${meterPct}%` }} />
          </div>
          <button type="button" className={`${s.big} ${hud.meter >= 1 ? s.bigReady : ""}`} onClick={big} disabled={hud.meter < 1 || status !== "playing"} title={hud.meter < 1 ? t.bigCharging : t.bigOne}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />
            </svg>
            {t.bigOne}
          </button>
        </div>
      }
    >
      <div ref={field} className={s.field} onPointerDown={onDown} onContextMenu={(e) => e.preventDefault()}>
        <canvas ref={canvas} className={s.canvas} aria-label={t.help} />
        {ready && (
          <span className={s.startHint} aria-hidden="true">
            {touch ? t.startTouch : t.start}
            {best > 0 && <small>{c.best}: {best.toLocaleString(locale)}</small>}
          </span>
        )}
      </div>
      <Particles ref={particles} />
    </GameShell>
  );
}
