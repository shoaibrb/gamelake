"use client";

import { readableOn } from "@/lib/contrast";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard } from "../shared/GameShell";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, setMusicIntensity, unlock } from "../shared/sfx";
import { osc, hiss } from "../shared/synth";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import {
  beatTimes,
  emptyTaps,
  gradeOf,
  hopsTaps,
  LEVELS,
  levelOf,
  ROUND_MS,
  score,
  tap,
  TRACK_IDS,
  TRACKS,
  type Grade,
  type Result,
  type Taps,
  type TrackId,
} from "./engine";
import { ltStrings } from "./strings";
import { useVelvet, velvetCss, VelvetQuit } from "../shared/velvet/Velvet";
import { PairStart } from "../shared/velvet/PairStart";
import { gameName } from "@/lib/gameNames";
import l from "./lovetester.module.css";

/**
 * Love Tester: a retro arcade cabinet. Two thumb pads; tap when the ring reaches the heart. The closer the
 * two taps, the hotter the meter. Same phone (two pads, keys A and L), with Hops (he plays the other pad)
 * or online (each on their own phone, counted in together by the table).
 */
type Mode = "same" | "hops" | "online";
type Screen = "setup" | "play" | "result";
type OV = { track: TrackId; phase: "ready" | "play" | "done"; ready: boolean; theyReady: boolean; startAt: number; sent: boolean; mine: Taps | null; theirs: Taps | null };

const NAMES_KEY = "gl-cpl-names";
const COUNT_MS = 3000;
// each level's colour, lifted where needed so its name reads on the cabinet's dark panel (4.5:1)
const LEVEL_COLORS = ["#6fd3ff", "#8ab6d6", "#c78bff", "#ff6f9a", "#ff2d5f", "#ffd1de"].map((c) => readableOn(c, ["#4a0b1e", "#3a0818"], "#ffffff", 4.6));

/** The beat: a soft kick on every beat, a tick between, a bell on the one; scheduled on the audio clock. */
function scheduleBeats(beats: number[], startPerf: number) {
  const now = performance.now();
  beats.forEach((b, k) => {
    const d = (startPerf + b - now) / 1000;
    if (d < 0) return;
    osc({ f: 120, to: 48, dur: 0.16, type: "sine", vol: 0.22, delay: d });
    if (k % 4 === 0) osc({ f: 880, dur: 0.18, type: "triangle", vol: 0.05, delay: d });
    if (k + 1 < beats.length) hiss({ dur: 0.03, f: 7000, q: 1.2, vol: 0.05, delay: d + (beats[k + 1] - b) / 2000 });
  });
}

function Fingerprint() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 8a5 5 0 0 1 10 0v4" />
      <path d="M9.5 9a2.5 2.5 0 0 1 5 0v5a6 6 0 0 1-1.5 4" />
      <path d="M12 10v5a8 8 0 0 1-2 5" />
      <path d="M5 11v2a9 9 0 0 0 1.5 5" />
      <path d="M17 14a10 10 0 0 1-1 4" />
    </svg>
  );
}

export function LoveTester({ locale }: { locale: Locale }) {
  const vel = useVelvet("lovetester");
  const x = ltStrings(locale);
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<Mode>("same");
  const [screen, setScreen] = useState<Screen>("setup");
  // the round has its own beat: the music rests while you tap
  useEffect(() => {
    setMusicIntensity(screen === "play" ? 1 : 0);
    return () => setMusicIntensity(0);
  }, [screen]);
  const [track, setTrack] = useState<TrackId>("slow");
  const [names, setNames] = useState<[string, string]>(["", ""]);
  const [mood, setMood] = useState<Mood>("happy");
  const [quip, setQuip] = useState(x.hopsStart);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [live, setLive] = useState<{ love: number; sync: number; streak: number; left: number; count: number }>({ love: 0, sync: 0, streak: 0, left: 30, count: 3 });
  const [flash, setFlash] = useState<[{ g: Grade | "miss"; k: number } | null, { g: Grade | "miss"; k: number } | null]>([null, null]);
  const [press, setPress] = useState<[boolean, boolean]>([false, false]);
  const [res, setRes] = useState<{ r: Result; track: TrackId; na: string; nb: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const [rematch, setRematch] = useState<EndCard["primary"] | null>(null);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // the running round (refs: the animation loop and the pads read them every frame)
  const run = useRef<{ beats: number[]; start: number; taps: [Taps, Taps]; partner: Taps | null; seats: 1 | 2; lastBeat: number; burst: number; done: boolean; track: TrackId } | null>(null);
  const raf = useRef(0);

  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);

  const table = useTable({
    game: "lovetester",
    locale,
    onEmote: (seat, id) => {
      const mineSeat = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine: mineSeat, key: Date.now() });
      if (!mineSeat) vel.sfx.tap();
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
  });
  const online = mode === "online";

  useEffect(() => {
    setProfile(loadProfile());
    try {
      const a = JSON.parse(localStorage.getItem(NAMES_KEY) ?? "[]") as unknown;
      if (Array.isArray(a)) setNames([String(a[0] ?? "").slice(0, 16), String(a[1] ?? "").slice(0, 16)]);
    } catch {
      /* none */
    }
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      void table.join(code.toUpperCase());
    }
    return () => cancelAnimationFrame(raf.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const nameA = names[0].trim() || x.namePh(1);
  const nameB = mode === "hops" ? "Hops" : names[1].trim() || x.namePh(2);

  /* ---------------- drawing ---------------- */
  const draw = useCallback(() => {
    const c = canvas.current;
    const r = run.current;
    if (!c) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = c.clientWidth;
    const h = c.clientHeight;
    if (w < 40 || h < 40) return;
    if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) {
      c.width = Math.round(w * dpr);
      c.height = Math.round(h * dpr);
    }
    const g = c.getContext("2d");
    if (!g) return;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, w, h);
    const cx = w / 2;
    const cy = h / 2;
    const R = Math.min(w, h) / 2 - 6;
    const hr = R * 0.32;
    const t = r ? performance.now() - r.start : -1;
    // the beat pulse: the heart swells on every beat
    let pulse = 0;
    if (r && t >= 0) {
      for (const b of r.beats) {
        const d = t - b;
        if (d >= 0 && d < 260) pulse = Math.max(pulse, 1 - d / 260);
      }
    }
    // the target ring and incoming rings
    g.lineWidth = 3;
    g.strokeStyle = "rgba(255,209,222,0.35)";
    g.beginPath();
    g.arc(cx, cy, hr * 1.18, 0, Math.PI * 2);
    g.stroke();
    if (r) {
      for (const b of r.beats) {
        const d = b - t;
        if (d < -80 || d > 1300) continue;
        const k = Math.max(0, d) / 1300;
        const rad = hr * 1.18 + (R - hr * 1.18) * k;
        g.strokeStyle = d < 0 ? `rgba(255,255,255,${0.6 + d / 200})` : `rgba(255,${160 + 60 * k},${200 + 40 * k},${0.95 - k * 0.55})`;
        g.lineWidth = 5 - 2 * k;
        g.beginPath();
        g.arc(cx, cy, rad, 0, Math.PI * 2);
        g.stroke();
      }
    }
    // the heart
    const s = (hr / 11) * (1 + 0.14 * pulse);
    g.save();
    g.translate(cx, cy + s * 1);
    g.scale(s, s);
    g.translate(-12, -12.5);
    const p = new Path2D("M12 21s-9-5.6-9-12A5 5 0 0 1 12 6a5 5 0 0 1 9 3c0 6.4-9 12-9 12z");
    g.shadowColor = "#ff2d5f";
    g.shadowBlur = 18 + 30 * pulse + (r && r.burst > performance.now() ? 30 : 0);
    g.fillStyle = r && r.burst > performance.now() ? "#ff6f9a" : "#ff2d5f";
    g.fill(p);
    g.shadowBlur = 0;
    g.lineWidth = 0.9;
    g.strokeStyle = "#ffd1de";
    g.stroke(p);
    g.restore();
  }, []);

  /* ---------------- a round ---------------- */
  const finishRound = useCallback(
    (r: NonNullable<typeof run.current>, partner: Taps) => {
      const a = r.taps[0];
      const b = r.seats === 2 ? r.taps[1] : partner;
      const result = score(a, b);
      const na = online ? onlineStrings[locale].you : nameA;
      const nb = online ? themName.current : nameB;
      setRes({ r: result, track: r.track, na, nb });
      setScreen("result");
      const lvl = levelOf(result.love);
      recordGame(profile ?? loadProfile(), { won: true, score: 100 + result.love * 2, difficulty: `lovetester-${online ? "online" : mode}`, daily: null, practice: false });
      setProfile(loadProfile());
      if (result.love >= 60) {
        vel.sfx.done();
        particles.current?.fireworks();
      } else vel.sfx.tap();
      haptic([20, 40, 20]);
      say(result.love >= 60 ? "win" : "happy", x.levels[lvl][0]);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [online, nameA, nameB, profile, mode, locale, x],
  );

  const loop = useCallback(() => {
    const r = run.current;
    draw();
    if (!r || r.done) return;
    const t = performance.now() - r.start;
    // beats that have passed: count Hops' (or the partner's) taps and refresh the meter
    let passed = 0;
    while (passed < r.beats.length && r.beats[passed] + 300 < t) passed++;
    if (passed !== r.lastBeat) {
      r.lastBeat = passed;
      const a = r.taps[0];
      const b = r.seats === 2 ? r.taps[1] : (r.partner ?? a.map((v) => (v === null ? null : 0)));
      const sc = score(a, b, passed);
      // the streak running into the newest beat
      let streak = 0;
      for (let k = passed - 1; k >= 0; k--) {
        const ok = a[k] !== null && b[k] !== null && Math.abs((a[k] as number) - (b[k] as number)) <= 80;
        if (!ok) break;
        streak++;
      }
      setLive((v) => ({ ...v, love: sc.love, sync: sc.sync, streak }));
      // Hops' pad flashes as his taps land
      if (r.seats === 1 && r.partner && mode === "hops") {
        const k = passed - 1;
        if (k >= 0) {
          const e = r.partner[k];
          setFlash((f) => [f[0], { g: e === null ? "miss" : gradeOf(e), k: Date.now() }]);
          if (e !== null) {
            setPress((p) => [p[0], true]);
            setTimeout(() => setPress((p) => [p[0], false]), 120);
          }
        }
      }
    }
    setLive((v) => {
      const left = Math.max(0, Math.ceil((ROUND_MS - t) / 1000));
      const count = t < 0 ? Math.ceil(-t / 1000) : 0;
      return left === v.left && count === v.count ? v : { ...v, left, count };
    });
    if (t >= ROUND_MS + 400) {
      r.done = true;
      if (online) {
        table.send({ t: "move", m: { taps: r.taps[0] } });
        say("think", x.waitTaps(themName.current));
      } else finishRound(r, r.partner ?? emptyTaps(r.beats.length));
      return;
    }
    raf.current = requestAnimationFrame(loop);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [draw, finishRound, mode, online]);

  const begin = (tr: TrackId, startPerf: number, seats: 1 | 2, partner: Taps | null) => {
    cancelAnimationFrame(raf.current);
    const beats = beatTimes(tr);
    run.current = { beats, start: startPerf, taps: [emptyTaps(beats.length), emptyTaps(beats.length)], partner, seats, lastBeat: 0, burst: 0, done: false, track: tr };
    setLive({ love: 0, sync: 0, streak: 0, left: 30, count: 3 });
    setFlash([null, null]);
    setRes(null);
    setScreen("play");
    scheduleBeats(beats, startPerf);
    say("happy", mode === "hops" ? x.hopsPartner : x.hopsPlay);
    raf.current = requestAnimationFrame(loop);
  };

  const startLocal = () => {
    unlock();
    try {
      localStorage.setItem(NAMES_KEY, JSON.stringify(names));
    } catch {
      /* fine */
    }
    const beats = beatTimes(track);
    begin(track, performance.now() + COUNT_MS, mode === "hops" ? 1 : 2, mode === "hops" ? hopsTaps(beats, Math.random, 0.85) : null);
  };

  const hit = (seat: 0 | 1) => {
    const r = run.current;
    if (!r || r.done) return;
    if (r.seats === 1 && seat === 1) return;
    const t = performance.now() - r.start;
    setPress((p) => (seat === 0 ? [true, p[1]] : [p[0], true]));
    setTimeout(() => setPress((p) => (seat === 0 ? [false, p[1]] : [p[0], false])), 110);
    if (t < -200) return;
    const got = tap(r.beats, r.taps[seat], t);
    if (!got) return;
    const g = gradeOf(got.err);
    haptic(g === "perfect" ? 14 : 8);
    setFlash((f) => (seat === 0 ? [{ g, k: Date.now() }, f[1]] : [f[0], { g, k: Date.now() }]));
    // both landed on the same beat close together: the heart flares
    const other = r.seats === 2 ? r.taps[1 - seat][got.k] : r.partner?.[got.k] ?? null;
    if (other !== null && other !== undefined && Math.abs(other - got.err) <= 60 && r.seats === 2) {
      r.burst = performance.now() + 180;
      const b = canvas.current?.getBoundingClientRect();
      const s = stage.current?.getBoundingClientRect();
      if (b && s) particles.current?.ripple(b.left - s.left + b.width / 2, b.top - s.top + b.height / 2, 70, "#FF7AA2");
    }
  };

  // keys: A for the left pad, L for the right (online / with Hops: any of them, or space)
  useEffect(() => {
    if (screen !== "play") return;
    const down = (e: KeyboardEvent) => {
      if (e.repeat) return;
      const k = e.key.toLowerCase();
      const solo = online || mode === "hops";
      if (k === "a" || (solo && (k === " " || k === "l"))) {
        e.preventDefault();
        hit(0);
      } else if (k === "l") {
        e.preventDefault();
        hit(1);
      }
    };
    window.addEventListener("keydown", down);
    return () => window.removeEventListener("keydown", down);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen, online, mode]);

  // keep the canvas drawn while it's idle (resize, setup)
  useEffect(() => {
    draw();
    const on = () => draw();
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, [draw, screen]);

  /* ---------------- online ---------------- */
  const themName = useRef("");
  const setOnlineEnd = useCallback((e: EndCard | null) => setRematch(e ? e.primary : null), []);
  const round = useOnlineRound({
    table,
    locale,
    game: "lovetester",
    active: online,
    profile,
    setProfile: (p) => setProfile(p),
    setEnd: setOnlineEnd,
    say,
    narrate: false,
    together: true,
  });
  const view = round.view;
  const ov = online ? (view?.g as OV | undefined) : undefined;
  themName.current = view ? round.nameOf(view.seats.findIndex((_, k) => k !== view.you)) || x.namePh(2) : x.namePh(2);
  // both ready: count in on the table's start time
  const started = useRef("");
  useEffect(() => {
    if (!ov || ov.phase !== "play" || ov.sent) return;
    const key = `${view?.round}:${ov.startAt}`;
    if (started.current === key) return;
    started.current = key;
    const localStart = table.local(ov.startAt);
    unlock();
    begin(ov.track, performance.now() + (localStart - Date.now()), 1, null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ov?.phase, ov?.startAt, view?.round]);
  const shown = useRef("");
  useEffect(() => {
    if (!ov || ov.phase !== "done" || !ov.mine || !ov.theirs) return;
    const key = `${view?.round}`;
    if (shown.current === key) return;
    shown.current = key;
    const beats = beatTimes(ov.track);
    finishRound({ beats, start: 0, taps: [ov.mine, emptyTaps(beats.length)], partner: ov.theirs, seats: 1, lastBeat: 0, burst: 0, done: true, track: ov.track }, ov.theirs);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ov?.phase, view?.round]);
  useEffect(() => {
    if (online && ov && ov.phase === "ready" && screen !== "setup") {
      cancelAnimationFrame(raf.current);
      run.current = null;
      setScreen("setup");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, ov?.phase, view?.round]);

  const toMode = (m: Mode) => {
    cancelAnimationFrame(raf.current);
    run.current = null;
    if (online && m !== "online") table.leave();
    if (m === "online") table.setProblem(null);
    setMode(m);
    setScreen("setup");
    setRes(null);
    setRematch(null);
    say("happy", m === "hops" ? x.hopsPartner : m === "online" ? o.pickTitle : x.hopsStart);
  };

  const modes = [
    { id: "same", label: x.same },
    ...(onlineMode(table, embedded, "online", o.online) as { id: string; label: string }[]),
  ];

  /* ---------------- pieces ---------------- */
  const solo = online || mode === "hops";
  const lvlIndex = LEVELS.indexOf(levelOf(live.love));
  const meter = (love: number, big = false) => (
    <div className={`${l.meter} ${big ? l.meterBig : ""}`}>
      <div className={l.tube} aria-hidden="true">
        <span style={{ "--h": `${Math.max(3, love)}%` } as React.CSSProperties} />
      </div>
      <ol className={l.levels}>
        {[...LEVELS].reverse().map((lv) => (
          <li key={lv} className={levelOf(love) === lv ? l.lvOn : ""} style={{ color: LEVEL_COLORS[LEVELS.indexOf(lv)] }}>
            {x.levels[lv][0]}
          </li>
        ))}
      </ol>
    </div>
  );

  const pad = (seat: 0 | 1, name: string, key: string, auto = false) => {
    const f = flash[seat];
    return (
      <button
        type="button"
        className={`${l.pad} ${seat ? l.padB : l.padA} ${press[seat] ? l.pressed : ""} ${auto ? l.auto : ""}`}
        aria-label={name}
        onPointerDown={(e) => {
          e.preventDefault();
          if (!auto) hit(seat);
        }}
        disabled={auto}
      >
        <Fingerprint />
        <b>{name}</b>
        {!auto && <small className={l.keyHint}>{x.key(key)}</small>}
        {f && (
          <span key={f.k} className={`${l.grade} ${l[`g_${f.g}`] ?? ""}`}>
            {f.g === "miss" ? x.miss : x.grades[f.g]}
          </span>
        )}
      </button>
    );
  };

  let body: React.ReactNode = null;
  // the setup card; Menu lays it over a round in progress (VelvetFrame's peek) without the art, whose canvas is the round's
  const setupCard = (art: boolean) => (
    <div className={l.setup}>
      <div className={l.setupMain}>
        <span className={l.neonSmall}>{x.marquee}</span>
        <h2 className={l.setupTitle}>{x.setupTitle}</h2>
        <p className={l.muted}>{x.setupBody}</p>
        {art && modes.some((m) => m.id === "online") && (
          <PairStart locale={locale} table={table} name={gameName("lovetester", locale)} options={{ track }} onSame={startLocal} onJoined={() => toMode("online")} />
        )}
        <span className={l.group}>{x.names}</span>
        <div className={l.names}>
          {[0, 1].map((k) =>
            k === 1 && mode === "hops" ? (
              <div key={k} className={`${l.nameField} ${l.hopsField}`}>
                Hops
              </div>
            ) : (
              <input
                key={k}
                className={l.nameField}
                value={names[k]}
                maxLength={16}
                placeholder={x.namePh(k + 1)}
                aria-label={x.namePh(k + 1)}
                onChange={(e) => {
                  const nn: [string, string] = [names[0], names[1]];
                  nn[k] = e.target.value;
                  setNames(nn);
                }}
              />
            ),
          )}
        </div>
        <span className={l.group}>{x.track}</span>
        <div className={l.tracks}>
          {TRACK_IDS.map((id) => (
            <button key={id} type="button" className={`${l.trackBtn} ${track === id ? l.on : ""}`} aria-pressed={track === id} onClick={() => setTrack(id)}>
              <b>{x.tracks[id]}</b>
              <small>{x.bpm(TRACKS[id].bpm)}</small>
            </button>
          ))}
        </div>
        {!(art && modes.some((m) => m.id === "online")) && (
          <button type="button" className={l.go} onClick={startLocal} data-v-leave>
            {x.start}
          </button>
        )}
        {!art && <VelvetQuit locale={locale} onClick={() => toMode("same")} />}
      </div>
      {art && (
        <div className={l.setupArt}>
          <canvas ref={canvas} className={l.canvas} aria-hidden="true" />
          {meter(72)}
        </div>
      )}
    </div>
  );

  if (screen === "result" && res) {
    const lvl = levelOf(res.r.love);
    const leanLine = (n: string, ms: number, hits: number) => (hits === 0 ? null : Math.abs(ms) <= 35 ? x.onBeat(n) : ms < 0 ? x.early(n) : x.late(n));
    const nextT = TRACK_IDS[(TRACK_IDS.indexOf(res.track) + 1) % TRACK_IDS.length];
    const share = async () => {
      const text = x.shareText(res.r.love, x.levels[lvl][0]);
      const url = window.location.href.split("?")[0];
      try {
        if (navigator.share) await navigator.share({ text, url });
        else {
          await navigator.clipboard.writeText(`${text} ${url}`);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        }
      } catch {
        /* cancelled */
      }
    };
    body = (
      <div className={l.result}>
        <div className={l.resMeter}>{meter(res.r.love, true)}</div>
        <div className={l.resSide}>
          <span className={l.resPct} style={{ color: LEVEL_COLORS[LEVELS.indexOf(lvl)] }}>
            {res.r.love}%
          </span>
          <h2 className={l.resTitle}>{x.levels[lvl][0]}</h2>
          <p className={l.resNames}>
            {res.na} + {res.nb}
          </p>
          <p className={l.resSub}>{x.levels[lvl][1]}</p>
          <div className={l.stats}>
            <div>
              <b>{res.r.sync}%</b>
              <span>{x.syncLabel}</span>
            </div>
            <div>
              <b>
                {res.r.perfect}/{res.r.beats}
              </b>
              <span>{x.perfectLabel}</span>
            </div>
            <div>
              <b>×{res.r.bestStreak}</b>
              <span>{x.streakLabel}</span>
            </div>
          </div>
          <ul className={l.leans}>
            {[leanLine(res.na, res.r.lean[0], res.r.hits[0]), leanLine(res.nb, res.r.lean[1], res.r.hits[1])]
              .filter(Boolean)
              .map((s, k) => (
                <li key={k}>{s}</li>
              ))}
          </ul>
          <div className={l.actions}>
            {online ? (
              rematch && (
                <button type="button" className={l.go} onClick={rematch.onClick}>
                  {rematch.label}
                </button>
              )
            ) : (
              <button type="button" className={l.go} onClick={startLocal}>
                {x.again}
              </button>
            )}
            <div className={l.two}>
              {!online && (
                <button
                  type="button"
                  className={l.ghost}
                  onClick={() => {
                    setTrack(nextT);
                    setScreen("setup");
                  }}
                >
                  {x.nextTrack(x.tracks[nextT])}
                </button>
              )}
              <button type="button" className={l.ghost} onClick={share}>
                {copied ? x.copied : x.share}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  } else if (screen === "play") {
    const counting = live.count > 0;
    body = (
      <div className={`${l.play} ${solo ? l.solo : ""}`}>
        <div className={l.marquee}>
          <span className={l.neon}>{x.marquee}</span>
          <span className={l.sub}>
            <span>{x.tracks[run.current?.track ?? track].toUpperCase()}</span>
            <span>{x.left(live.left)}</span>
          </span>
        </div>
        <div className={l.mid}>
          {meter(live.love)}
          <div className={l.center}>
            <canvas ref={canvas} className={l.canvas} aria-hidden="true" />
            {counting && <span className={l.count}>{live.count}</span>}
            <p className={l.hint}>{counting ? x.getReady : x.tapHint}</p>
            <div className={l.chips}>
              <span className={l.chipLime}>{x.inSync(live.sync)}</span>
              <span className={l.chip}>{x.streak(live.streak)}</span>
            </div>
          </div>
        </div>
        <div className={l.pads}>
          {pad(0, online ? onlineStrings[locale].you : nameA, "A")}
          {!online && pad(1, nameB, "L", mode === "hops")}
        </div>
      </div>
    );
  } else if (online && ov && table.phase === "live") {
    body = (
      <div className={l.setup}>
        <div className={l.setupMain}>
          <span className={l.neonSmall}>{x.marquee}</span>
          <h2 className={l.setupTitle}>{x.readyTitle}</h2>
          <p className={l.muted}>{x.readyBody}</p>
          <p className={l.trackLine}>
            {x.tracks[ov.track]} · {x.bpm(TRACKS[ov.track].bpm)}
          </p>
          {ov.phase === "ready" && !ov.ready ? (
            <button
              type="button"
              className={l.go}
              onClick={() => {
                unlock();
                table.send({ t: "move", m: { ready: true } });
              }}
            >
              {x.readyBtn}
            </button>
          ) : (
            <p className={l.muted}>{ov.phase === "play" ? x.waitTaps(themName.current) : x.waitReady(themName.current)}</p>
          )}
        </div>
        <div className={l.setupArt}>
          <canvas ref={canvas} className={l.canvas} aria-hidden="true" />
        </div>
      </div>
    );
  } else if (!online) {
    body = setupCard(true);
  }

  void lvlIndex;
  return (
    <GameShell
      locale={locale}
      scene="lovetester"
      modes={modes}
      mode={mode}
      onMode={(m) => toMode(m as Mode)}
      stats={screen === "play" ? <span className={l.stat}>{x.inSync(live.sync)}</span> : null}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={null}
      help={x.setupBody}
      teach={null}
      together
      edge
      noCoach
      look={vel.look}
      lookStyle={vel.style}
      velvet={{ peek: !online && screen !== "setup" ? setupCard(false) : null }}
      overlay={online && screen !== "result" ? <OnlineOverlay table={table} locale={locale} game="lovetester" intro={x.readyBody} look={velvetCss.online} /> : undefined}
      below={online ? <OnlineBar table={table} locale={locale} colors={["#FF4F86", "#6FD3FF"]} /> : undefined}
    >
      <div className={l.root} data-screen={screen}>
        {body}
      </div>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}
