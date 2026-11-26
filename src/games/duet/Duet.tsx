"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import type { Locale } from "@/lib/i18n";
import { GameShell } from "../shared/GameShell";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { audioCtx, haptic, setMusicTrack, unlock } from "../shared/sfx";
import { useEmbed } from "../shared/EmbedContext";
import { OnlineBar, OnlineOverlay } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { useVelvet, velvetCss, velvetTrackOf } from "../shared/velvet/Velvet";
import { PairStart } from "../shared/velvet/PairStart";
import { gameName } from "@/lib/gameNames";
import { playSong, songTime, type Band } from "./audio";
import { accuracy, grade, newPlay, press, remote, starsOf, tick, type Grade, type Judge, type Play, type Stats } from "./engine";
import { BANDS, BLUE, drawBand, drawBandThumb, drawHighways, drawStage, GOLD, layout, PINK, setWords, STAGE_AT, type BandId, type Fx } from "./draw";
import { DIFFS, J_CODE, J_OF, LIVE_HZ, type DuSnap } from "./live";
import { chartOf, SONGS, type Diff } from "./songs";
import { duetStrings } from "./strings";
import s from "./duet.module.css";

/**
 * Duet Rhythm: a rhythm game for two. Player 1 plays the melody (pink, keytar), player 2 the drums (blue); gold duet
 * notes come down both highways at once and filling Harmony together doubles the points. Twelve original songs
 * (songs.ts, played by audio.ts), Easy / Medium / Hard, three bands (turtles by default). Two players on one keyboard
 * (A S D / J K L) or one phone (three pads each), or online on two devices (live.ts). No solo mode (couples games).
 */
type Mode = "duo" | "online";
type Screen = "songs" | "play" | "results";
type Rec = { stars: number; grade: Grade; score: number };
type Result = { grade: Grade; acc: [number, number]; stats: [Stats, Stats]; sync: number; together: number; duets: number; best: boolean };

const SAVE = "gl-duet";
function loadSave(): { songs: Record<string, Rec>; band: BandId; diff: Diff } {
  try {
    const j = JSON.parse(localStorage.getItem(SAVE) || "{}");
    return { songs: j.songs ?? {}, band: BANDS.includes(j.band) ? j.band : "turtles", diff: DIFFS.includes(j.diff) ? j.diff : "medium" };
  } catch {
    return { songs: {}, band: "turtles", diff: "medium" };
  }
}
function writeSave(songs: Record<string, Rec>, band: BandId, diff: Diff) {
  try {
    localStorage.setItem(SAVE, JSON.stringify({ songs, band, diff }));
  } catch {
    /* storage unavailable */
  }
}

const KEYS: Record<string, [0 | 1, number]> = { KeyA: [0, 0], KeyS: [0, 1], KeyD: [0, 2], KeyJ: [1, 0], KeyK: [1, 1], KeyL: [1, 2], ArrowLeft: [1, 0], ArrowDown: [1, 1], ArrowRight: [1, 2] };
const OPEN = 3;

function BandPic({ band }: { band: BandId }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    c.width = 104;
    c.height = 64;
    const g = c.getContext("2d");
    if (g) drawBandThumb(g, band, 104, 64);
  }, [band]);
  return <canvas ref={ref} aria-hidden="true" />;
}

export function Duet({ locale }: { locale: Locale }) {
  const vel = useVelvet("duet");
  const x = duetStrings(locale);
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<Mode>("duo");
  const [screen, setScreen] = useState<Screen>("songs");
  const [songIdx, setSongIdx] = useState(0);
  const [diff, setDiff] = useState<Diff>("medium");
  const [band, setBand] = useState<BandId>("turtles");
  // the stage you play on (0 Night Club, 1 Sunset Pier: opens at STAGE_AT stars), kept apart from the song saves
  const [stageId, setStageId] = useState(0);
  const [recs, setRecs] = useState<Record<string, Rec>>({});
  const [result, setResult] = useState<Result | null>(null);
  const [hud, setHud] = useState({ s0: 0, s1: 0, c0: 0, c1: 0, harm: 0, dbl: false, prog: 0, left: 0, ready: -1 });
  const [coarse, setCoarse] = useState(false);
  const [mood, setMood] = useState<Mood>("happy");
  const [quip, setQuip] = useState(x.hopsStart);
  const [lesson, setLesson] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [vol, setVol] = useState(1);
  const particles = useRef<ParticlesHandle>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);
  const fsMine = useRef(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const playRef = useRef<Play | null>(null);
  const bandRef = useRef<Band | null>(null);
  const lenRef = useRef(0);
  const held = useRef<boolean[][]>([
    [false, false, false],
    [false, false, false],
  ]);
  const fx = useRef<Fx[]>([]);
  const act = useRef<[number, number]>([0, 0]);
  const modeRef = useRef<Mode>("duo");
  const net = useRef({ me: 0, gen: 0, sentAt: 0, seen: new Set<number>(), finished: false });
  const finishRef = useRef<() => void>(() => undefined);

  useEffect(() => {
    setWords(x.words);
  }, [x]);
  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);
  useEffect(() => {
    setProfile(loadProfile());
    const sv = loadSave();
    setRecs(sv.songs);
    setBand(sv.band);
    try {
      const st = Number(localStorage.getItem("gl-duet-stage") || 0);
      if (st > 0 && st < STAGE_AT.length) setStageId(st);
    } catch {
      /* storage unavailable */
    }
    setDiff(sv.diff);
    const mq = window.matchMedia("(pointer: coarse)");
    const on = () => setCoarse(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);
  // stop the band when leaving
  useEffect(() => () => bandRef.current?.stop(), []);

  const totalStars = useMemo(() => Object.values(recs).reduce((a, r) => a + r.stars, 0), [recs]);
  /** The stage actually played: a picked stage that isn't open yet falls back to the Night Club. */
  const stageOk = totalStars >= (STAGE_AT[stageId] ?? 0) ? stageId : 0;
  const pickStage = (i: number) => {
    if (totalStars < STAGE_AT[i]) return;
    setStageId(i);
    vel.sfx.pick();
    try {
      localStorage.setItem("gl-duet-stage", String(i));
    } catch {
      /* storage unavailable */
    }
  };
  const open = (i: number) => i < OPEN || !!recs[SONGS[i - 1].id];
  const sp = SONGS[songIdx];

  const stopSong = useCallback(() => {
    bandRef.current?.stop();
    bandRef.current = null;
    setMusicTrack(velvetTrackOf("duet"));
  }, []);

  /** Starts a song; online gives the audio-clock start and which part this device plays. */
  const begin = useCallback(
    (i: number, d: Diff, startAt?: number, seat?: number) => {
      unlock();
      // a music game plays on the whole screen: the browser's own full screen (from a click; online it may be refused,
      // the stage still covers the page)
      try {
        const el = document.documentElement as HTMLElement & { webkitRequestFullscreen?: () => void };
        if (!document.fullscreenElement) {
          if (el.requestFullscreen) void el.requestFullscreen({ navigationUI: "hide" }).then(() => (fsMine.current = true)).catch(() => {});
          else el.webkitRequestFullscreen?.();
        }
      } catch {
        /* not supported */
      }
      bandRef.current?.stop();
      setMusicTrack(null);
      const song = SONGS[i];
      const chart = chartOf(song, d);
      playRef.current = newPlay(chart.notes, 60 / song.bpm, seat === undefined ? [true, true] : [seat === 0, seat === 1]);
      lenRef.current = chart.length;
      // your part plays only when you hit it; online the partner's part plays by itself here
      const b = playSong(song, 3.6, vol, startAt, undefined, { notes: chart.notes, auto: seat === undefined ? [false, false] : [seat !== 0, seat !== 1] });
      bandRef.current = b;
      fx.current = [];
      setSongIdx(i);
      setDiff(d);
      setResult(null);
      setScreen("play");
      setLesson(null);
      say("happy", x.hopsStart);
      setHud({ s0: 0, s1: 0, c0: 0, c1: 0, harm: 0, dbl: false, prog: 0, left: Math.ceil(chart.length), ready: 0 });
    },
    [say, vol, x],
  );

  finishRef.current = () => {
    const pl = playRef.current;
    if (!pl) return;
    const a: [number, number] = [accuracy(pl.stats[0]), accuracy(pl.stats[1])];
    const online = modeRef.current === "online";
    const both = online ? (a[0] + a[1]) / 2 : (a[0] + a[1]) / 2;
    const g = grade(both);
    const duets = pl.notes.filter((n) => n.duet && n.p === 0).length;
    const prev = recs[sp.id];
    const st = starsOf(g);
    const score = pl.stats[0].score + pl.stats[1].score;
    const better = !prev || st > prev.stars || score > prev.score;
    const next = better ? { ...recs, [sp.id]: { stars: Math.max(st, prev?.stars ?? 0), grade: prev && prev.stars > st ? prev.grade : g, score: Math.max(score, prev?.score ?? 0) } } : recs;
    setRecs(next);
    writeSave(next, band, diff);
    setResult({ grade: g, acc: a, stats: [{ ...pl.stats[0] }, { ...pl.stats[1] }], sync: duets ? Math.round((pl.together / duets) * 100) : 0, together: pl.together, duets, best: !!prev && better });
    setScreen("results");
    stopSong();
    const p = profile ?? loadProfile();
    recordGame(p, { won: st > 0, score, difficulty: `duet-${diff}`, daily: null, practice: false });
    setProfile(loadProfile());
    vel.sfx.done();
    haptic(30);
    if (st >= 2) particles.current?.fireworks();
    say(st >= 2 ? "win" : "happy", x.hopsDone(g));
  };

  /* ---------------- online ---------------- */
  const onSnap = useRef<(d: DuSnap) => void>(() => undefined);
  const skewMin = useRef(Infinity);
  const table = useTable({ game: "duet", locale, onLive: (d) => onSnap.current(d as DuSnap) });
  const sendRef = useRef(table.send);
  sendRef.current = table.send;
  const online = mode === "online";
  const round = useOnlineRound({
    table,
    locale,
    game: "duet",
    active: online,
    profile,
    setProfile: (p) => setProfile(p),
    setEnd: () => undefined,
    say,
    fireworks: () => particles.current?.fireworks(),
    narrate: false,
    together: true,
  });
  const me = round.view?.you ?? 0;
  onSnap.current = (d) => {
    if (!d || d.k !== "s" || modeRef.current !== "online") return;
    const n = net.current;
    const seat = table.view?.you ?? 0;
    // the server's clock against ours: the fastest update so far carries the least delay, so the smallest gap is the best guess
    const gap = Date.now() - d.now;
    if (gap < skewMin.current) skewMin.current = gap;
    if (d.gen !== n.gen) {
      net.current = { me: seat, gen: d.gen, sentAt: 0, seen: new Set(), finished: false };
      // the table's start time (server clock) → this device's audio clock
      const ac = audioCtx();
      const at = ac ? ac.currentTime + Math.max(0.3, ((Number.isFinite(skewMin.current) ? d.t0 + skewMin.current : table.local(d.t0)) - Date.now()) / 1000) : undefined;
      begin(d.song, DIFFS[d.diff], at, seat);
      return;
    }
    const pl = playRef.current;
    const b = bandRef.current;
    if (!pl) return;
    const t = b ? songTime(b) : 0;
    const other = 1 - n.me;
    const h = d.h[other] ?? [];
    for (let i = 0; i + 1 < h.length; i += 2) {
      if (n.seen.has(h[i])) continue;
      n.seen.add(h[i]);
      const j = J_OF[h[i + 1]] as Judge;
      remote(pl, h[i], j, t);
      if (j === "miss") b?.miss(other as 0 | 1);
      const note = pl.notes[h[i]];
      if (note) fx.current.push({ p: note.p, j, at: performance.now(), lane: note.lane });
    }
    if (d.done && screen !== "results") {
      // the partner's own count wins over what reached this device
      const ps = d.st[other];
      if (ps) pl.stats[other as 0 | 1] = { perfect: ps.pf, great: ps.gr, good: ps.gd, miss: ps.ms, combo: ps.cb, best: ps.bc, score: ps.sc };
      finishRef.current();
    }
  };
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      void table.join(code.toUpperCase());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (!online) return;
    stopSong();
    setScreen("songs");
    playRef.current = null;
    net.current.gen = 0;
  }, [online, stopSong]);
  const goSong = (i: number) => {
    unlock();
    sendRef.current({ t: "live", d: { k: "go", song: i, diff: DIFFS.indexOf(diff), gen: net.current.gen } });
  };

  /* ---------------- input ---------------- */
  const hit = useCallback((p: 0 | 1, lane: number) => {
    const pl = playRef.current;
    const b = bandRef.current;
    if (!pl || !b) return;
    if (modeRef.current === "online") p = net.current.me as 0 | 1;
    if (!pl.mine[p]) return;
    const t = songTime(b);
    held.current[p][lane] = true;
    const j = press(pl, p, lane, t);
    if (j) {
      b.hit(pl.events[pl.events.length - 1].id);
      fx.current.push({ p, j, at: performance.now(), lane });
      act.current[p] = 1;
      haptic(8);
    }
  }, []);
  const release = (p: 0 | 1, lane: number) => {
    if (modeRef.current === "online") p = net.current.me as 0 | 1;
    held.current[p][lane] = false;
  };
  useEffect(() => {
    if (screen !== "play") return;
    const down = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
      const k = KEYS[e.code];
      if (!k) return;
      e.preventDefault();
      if (e.repeat) return;
      hit(k[0], k[1]);
    };
    const up = (e: KeyboardEvent) => {
      const k = KEYS[e.code];
      if (k) release(k[0], k[1]);
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, [screen, hit]);

  // the stage covers the whole screen: no page scrolling under it; leaving it leaves the browser's full screen we asked for
  const stageOpen = screen === "play" || screen === "results";
  useEffect(() => {
    if (!stageOpen) return;
    const body = document.body;
    const was = body.style.overflow;
    body.style.overflow = "hidden";
    return () => {
      body.style.overflow = was;
      if (fsMine.current && document.fullscreenElement) void document.exitFullscreen().catch(() => {});
      fsMine.current = false;
    };
  }, [stageOpen]);

  /* ---------------- the loop ---------------- */
  useEffect(() => {
    if (screen !== "play") return;
    const cv = canvasRef.current;
    const stage = stageRef.current;
    if (!cv || !stage) return;
    let raf = 0;
    let dpr = 1;
    let hudAt = 0;
    const size = () => {
      // phones paint at 1.75× at most: a quarter fewer pixels, the tiles still sharp
      dpr = Math.min(coarse ? 1.75 : 2, window.devicePixelRatio || 1);
      const r = stage.getBoundingClientRect();
      cv.width = Math.max(1, Math.round(r.width * dpr));
      cv.height = Math.max(1, Math.round(r.height * dpr));
      cv.style.width = `${r.width}px`;
      cv.style.height = `${r.height}px`;
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(stage);
    let wasDbl = false;
    let sentEnd = false;
    const frame = (wall: number) => {
      raf = requestAnimationFrame(frame);
      const c = cv.getContext("2d");
      if (!c) return;
      const pl = playRef.current;
      const b = bandRef.current;
      const w = cv.width / dpr;
      const h = cv.height / dpr;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      const L = layout(w, h, hudRef.current?.offsetHeight ?? 0);
      const t = b && pl ? songTime(b) : -9;
      const beat = pl ? t / pl.spb : 0;
      const dbl = !!pl && t < pl.dbl;
      drawStage(c, L, wall / 1000, beat, dbl, !coarse, stageOk);
      act.current[0] = Math.max(0, act.current[0] - 0.08);
      act.current[1] = Math.max(0, act.current[1] - 0.08);
      drawBand(c, L, band, wall / 1000, Math.max(0, beat), act.current);
      if (!pl || !b) return;
      // misses
      for (const e of tick(pl, t)) {
        fx.current.push({ p: e.p, j: e.j, at: wall, lane: e.lane });
        b.miss(e.p);
      }
      if (dbl) b.duet(pl.dbl);
      if (dbl && !wasDbl) {
        say("win", x.hopsDuet);
        haptic([20, 40, 20]);
      }
      wasDbl = dbl;
      fx.current = fx.current.filter((f) => wall - f.at < 700);
      const keys: [string[], string[]] = coarse ? [["", "", ""], ["", "", ""]] : modeRef.current === "online" ? (net.current.me === 0 ? [["A", "S", "D"], ["", "", ""]] : [["", "", ""], ["J", "K", "L"]]) : [["A", "S", "D"], ["J", "K", "L"]];
      drawHighways(c, L, pl, t, diff, held.current, keys, fx.current, wall);
      // online: report what this device judged
      if (modeRef.current === "online") {
        const n = net.current;
        if (wall - n.sentAt > 1000 / LIVE_HZ) {
          n.sentAt = wall;
          const mine = pl.events.filter((e) => e.p === n.me).slice(-20);
          const st = pl.stats[n.me];
          const end = t > lenRef.current + 0.5;
          sendRef.current({ t: "live", d: { k: "p", gen: n.gen, sc: st.score, pf: st.perfect, gr: st.great, gd: st.good, ms: st.miss, cb: st.combo, bc: st.best, h: mine.flatMap((e) => [e.id, J_CODE[e.j]]), d: end ? 1 : 0, len: lenRef.current } });
          if (end && !sentEnd) sentEnd = true;
        }
      } else if (t > lenRef.current + 1.2) finishRef.current();
      if (wall - hudAt > 100) {
        hudAt = wall;
        const st = pl.stats;
        const next = {
          s0: st[0].score,
          s1: st[1].score,
          c0: st[0].combo,
          c1: st[1].combo,
          harm: Math.round(pl.harmony * 50) / 50,
          dbl,
          prog: Math.round(Math.max(0, Math.min(1, t / lenRef.current)) * 200) / 200,
          left: Math.max(0, Math.ceil(lenRef.current - Math.max(0, t))),
          // the get-ready card: 0 = "get ready", 1–4 = the count-in, -1 = gone
          ready: t >= 0 ? -1 : t > -pl.spb * 4 ? Math.ceil(-t / pl.spb) : 0,
        };
        setHud((o) => (Object.keys(next).every((k) => o[k as keyof typeof o] === next[k as keyof typeof next]) ? o : next));
      }
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [screen, band, diff, coarse, say, x, stageOk]);

  const pickBand = (b: BandId) => {
    setBand(b);
    writeSave(recs, b, diff);
    vel.sfx.pick();
  };
  const pickDiff = (d: Diff) => {
    setDiff(d);
    writeSave(recs, band, d);
    vel.sfx.pick();
  };
  const toMode = (m: Mode) => {
    if (mode === "online" && m !== "online") {
      table.leave();
      stopSong();
      playRef.current = null;
      setScreen("songs");
    }
    if (m === "online") table.setProblem(null);
    setMode(m);
  };
  const quit = () => {
    stopSong();
    playRef.current = null;
    setScreen("songs");
  };

  const names = x.who[BANDS.indexOf(band)];
  const fmt = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.round(sec) % 60).padStart(2, "0")}`;
  const lengths = useMemo(() => SONGS.map((so) => chartOf(so, "easy").length), []);
  const Stars = ({ n, big }: { n: number; big?: boolean }) => (
    <span className={big ? `${s.stars} ${s.starsBig}` : s.stars} aria-label={`${n}/3`}>
      {[0, 1, 2].map((i) => (
        <i key={i} data-on={i < n ? "" : undefined}>
          ★
        </i>
      ))}
    </span>
  );
  const rec = recs[sp.id];
  const keysOf = (p: 0 | 1) => (coarse ? null : p ? ["J", "K", "L"] : ["A", "S", "D"]);

  /* ---------------- before a song: the setlist ---------------- */
  const songsScreen = (
    <div className={s.songs}>
      {mode !== "online" && onlineMode(table, embedded, "online", o.online).length > 0 && open(songIdx) && (
        <div className={s.pairRow}>
          <PairStart locale={locale} table={table} name={gameName("duet", locale)} options={{ song: String(songIdx + 1), diff }} onSame={() => begin(songIdx, diff)} onJoined={() => toMode("online")} />
        </div>
      )}
      <section className={s.hero} style={{ ["--sc" as string]: sp.col } as CSSProperties}>
        <div className={s.cover} aria-hidden="true">
          <span className={s.disc} />
          <span className={s.coverArt}>{sp.art}</span>
          <span className={s.coverNum}>{String(songIdx + 1).padStart(2, "0")}</span>
        </div>
        <div className={s.heroText}>
          <span className={s.kick}>
            {x.original} · {songIdx + 1}/{SONGS.length}
          </span>
          <h2 className={s.big}>{x.songNames[songIdx]}</h2>
          <div className={s.meta}>
            <span>{x.styles[songIdx]}</span>
            <span>{sp.bpm} BPM</span>
            <span>{fmt(lengths[songIdx])}</span>
          </div>
          <div className={s.bestRow}>
            <Stars n={rec?.stars ?? 0} />
            {rec && (
              <span className={s.bestChip}>
                {x.best} {rec.grade} · {rec.score.toLocaleString(locale)}
              </span>
            )}
          </div>
        </div>
        <div className={s.opts}>
          <div className={s.optRow}>
            <span className={s.kick}>{x.difficulty}</span>
            <div className={s.seg} role="group" aria-label={x.difficulty}>
              {DIFFS.map((d, i) => (
                <button key={d} type="button" aria-pressed={diff === d} onClick={() => pickDiff(d)}>
                  <span className={s.dots} aria-hidden="true">
                    {[0, 1, 2].map((k) => (
                      <i key={k} data-on={k <= i ? "" : undefined} />
                    ))}
                  </span>
                  {x.diffs[d]}
                </button>
              ))}
            </div>
          </div>
          <div className={s.optRow}>
            <span className={s.kick}>{x.band}</span>
            <div className={s.bands} role="group" aria-label={x.band}>
              {BANDS.map((b, i) => (
                <button key={b} type="button" aria-pressed={band === b} onClick={() => pickBand(b)}>
                  <BandPic band={b} />
                  <span>{x.bands[i]}</span>
                </button>
              ))}
            </div>
          </div>
          <div className={s.optRow}>
            <span className={s.kick}>{x.stage}</span>
            <div className={s.stages} role="group" aria-label={x.stage}>
              {STAGE_AT.map((need, i) => {
                const locked = totalStars < need;
                return (
                  <button key={i} type="button" aria-pressed={stageOk === i} disabled={locked} onClick={() => pickStage(i)} data-stage={i}>
                    <span className={s.stageArt} aria-hidden="true" />
                    <span className={s.stageName}>{x.stageNames[i]}</span>
                    {locked && <span className={s.stageLock}>🔒 {x.stageLock(need)}</span>}
                  </button>
                );
              })}
            </div>
          </div>
          <div className={s.parts}>
            {[0, 1].map((k) => (
              <div key={k} className={s.part} style={{ ["--pc" as string]: k ? BLUE.core : PINK.core } as CSSProperties}>
                <b>{names[k]}</b>
                <span>{k ? x.drums : x.melody}</span>
                {keysOf(k as 0 | 1) && (
                  <span className={s.keyRow}>
                    {keysOf(k as 0 | 1)!.map((key) => (
                      <kbd key={key}>{locale === "fr" && key === "A" ? "Q" : key}</kbd>
                    ))}
                  </span>
                )}
              </div>
            ))}
          </div>
          {!(mode !== "online" && onlineMode(table, embedded, "online", o.online).length > 0 && open(songIdx)) && (
            <button type="button" className={s.go} disabled={!open(songIdx)} onClick={() => begin(songIdx, diff)}>
              <span aria-hidden="true">▶</span> {x.playTogether}
            </button>
          )}
        </div>
      </section>
      <section className={s.list} aria-label={x.setlist}>
        <div className={s.listHead}>
          <span className={s.kick}>{x.setlist}</span>
          <span className={s.total}>★ {totalStars}/{SONGS.length * 3}</span>
        </div>
        <ol className={s.tracks}>
          {SONGS.map((so, i) => {
            const ok = open(i);
            const r = recs[so.id];
            return (
              <li key={so.id}>
                <button type="button" className={s.track} data-on={i === songIdx ? "" : undefined} disabled={!ok} title={ok ? undefined : x.locked} onClick={() => setSongIdx(i)} style={{ ["--sc" as string]: so.col } as CSSProperties}>
                  <span className={s.num}>{String(i + 1).padStart(2, "0")}</span>
                  <span className={s.art}>{so.art}</span>
                  <span className={s.songTxt}>
                    <b>{x.songNames[i]}</b>
                    <i>
                      {x.styles[i]} · {so.bpm} BPM
                    </i>
                  </span>
                  <span className={s.trackEnd}>{ok ? r ? <span className={s.gradeChip}>{r.grade}</span> : <Stars n={0} /> : <span aria-hidden="true">🔒</span>}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );

  /* online, before the first song: a poster under the table card */
  const poster = (
    <div className={s.poster}>
      <BandPic band={band} />
      <h2 className={s.big}>{x.game}</h2>
      <p>{x.onlineIntro}</p>
    </div>
  );

  /** Touch screens: tap the highways themselves; each finger is its own key (several at once is fine). */
  const touches = useRef(new Map<number, [0 | 1, number]>());
  const onTouch = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.preventDefault();
    const r = e.currentTarget.getBoundingClientRect();
    const L = layout(r.width, r.height, hudRef.current?.offsetHeight ?? 0);
    const x = e.clientX - r.left;
    let k: number;
    let lane: number;
    if (L.narrow) {
      // phones: each player owns half the screen, and each lane is a full third of that half, top to bottom
      k = x < r.width / 2 ? 0 : 1;
      lane = Math.max(0, Math.min(2, Math.floor((x - k * (r.width / 2)) / (r.width / 6))));
    } else {
      k = Math.abs(x - L.hw[0].cx) < Math.abs(x - L.hw[1].cx) ? 0 : 1;
      const g = L.hw[k];
      if (Math.abs(x - g.cx) > g.wb * 1.6) return;
      lane = Math.max(0, Math.min(2, Math.floor(((x - (g.cx - g.wb)) / (g.wb * 2)) * 3)));
    }
    e.currentTarget.setPointerCapture?.(e.pointerId);
    touches.current.set(e.pointerId, [k as 0 | 1, lane]);
    hit(k as 0 | 1, lane);
  };
  const offTouch = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const t = touches.current.get(e.pointerId);
    if (!t) return;
    touches.current.delete(e.pointerId);
    release(t[0], t[1]);
  };

  /* ---------------- the stage: the whole screen ---------------- */
  const player = (k: 0 | 1) => (
    <div className={s.pl} data-side={k ? "r" : "l"} style={{ ["--pc" as string]: k ? BLUE.core : PINK.core } as CSSProperties}>
      <span className={s.plName}>
        <b>{names[k]}</b>
        <i>
          {online && me === k ? x.youAre(names[k]) : k ? x.drums : x.melody}
        </i>
      </span>
      <span className={s.plScore}>{(k ? hud.s1 : hud.s0).toLocaleString(locale)}</span>
      <span className={s.plCombo} data-hot={(k ? hud.c1 : hud.c0) >= 10 ? "" : undefined}>
        ×{k ? hud.c1 : hud.c0}
      </span>
    </div>
  );
  const exitStage = () => {
    if (online) {
      stopSong();
      playRef.current = null;
      setScreen("songs");
    } else quit();
  };
  const Ring = ({ v, col }: { v: number; col: string }) => (
    <span className={s.ring} style={{ ["--v" as string]: `${Math.round(v * 100)}`, ["--pc" as string]: col } as CSSProperties}>
      <b>{Math.round(v * 100)}%</b>
    </span>
  );
  const resultsCard = result && (
    <div className={s.res}>
      <div className={s.resCard}>
        <header className={s.resHead}>
          <span className={s.kick}>
            {x.complete} · {x.diffs[diff]}
          </span>
          <h2 className={s.big}>{x.songNames[songIdx]}</h2>
        </header>
        <div className={s.resGrid}>
          {[0, 1].map((k) => {
            const st = result.stats[k];
            const tot = Math.max(1, st.perfect + st.great + st.good + st.miss);
            const rows: [string, number, string][] = [
              [x.perfect, st.perfect, GOLD],
              [x.great, st.great, k ? BLUE.core : PINK.core],
              [x.good, st.good, k ? "#9fd0ff" : "#ffb3cd"],
              [x.miss, st.miss, "#8a7fa3"],
            ];
            return (
              <div key={k} className={s.who} data-side={k ? "r" : "l"} style={{ ["--pc" as string]: k ? BLUE.core : PINK.core } as CSSProperties}>
                <div className={s.whoTop}>
                  <Ring v={result.acc[k]} col={k ? BLUE.core : PINK.core} />
                  <span className={s.whoName}>
                    <b>{names[k]}</b>
                    <i>{k ? x.drums : x.melody}</i>
                    <em>{st.score.toLocaleString(locale)}</em>
                  </span>
                </div>
                <ul className={s.rows}>
                  {rows.map(([label, n, col]) => (
                    <li key={label}>
                      <span>{label}</span>
                      <span className={s.rowBar}>
                        <i style={{ width: `${(n / tot) * 100}%`, background: col }} />
                      </span>
                      <b>{n}</b>
                    </li>
                  ))}
                </ul>
                <span className={s.comboLine}>
                  {x.bestCombo} <b>×{st.best}</b>
                </span>
              </div>
            );
          })}
          <div className={s.medal}>
            <span className={s.medalRing}>
              <span className={s.g}>{result.grade}</span>
            </span>
            <Stars n={starsOf(result.grade)} big />
            <span className={s.total2}>
              {(result.stats[0].score + result.stats[1].score).toLocaleString(locale)}
              <small>{x.score}</small>
            </span>
            {result.best && <span className={s.newBest}>{x.newBest}</span>}
          </div>
        </div>
        <div className={s.sync}>
          <span>{x.inSync(result.sync)}</span>
          <div className={s.syncBar}>
            <i style={{ width: `${result.sync}%` }} />
          </div>
          <span className={s.small}>{x.duetNotes(result.together)}</span>
        </div>
        <div className={s.btns}>
          {online ? (
            <>
              {songIdx + 1 < SONGS.length && (
                <button type="button" className={s.go} onClick={() => goSong(songIdx + 1)}>
                  {x.next}
                </button>
              )}
              <button type="button" className={s.ghost} onClick={() => goSong(songIdx)}>
                {x.again}
              </button>
              <button type="button" className={s.ghost} onClick={exitStage}>
                {x.songs}
              </button>
            </>
          ) : (
            <>
              {songIdx + 1 < SONGS.length && open(songIdx + 1) && (
                <button type="button" className={s.go} onClick={() => begin(songIdx + 1, diff)}>
                  {x.next}
                </button>
              )}
              <button type="button" className={s.ghost} onClick={() => begin(songIdx, diff)}>
                {x.again}
              </button>
              <button type="button" className={s.ghost} onClick={exitStage}>
                {x.songs}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );

  const ready = hud.ready >= 0 && screen === "play";
  const stage = (
    <div className={s.stageWrap} data-coarse={coarse ? "1" : undefined} data-dbl={hud.dbl ? "" : undefined}>
      <div className={s.stage} ref={stageRef}>
        <canvas ref={canvasRef} className={s.canvas} onPointerDown={onTouch} onPointerUp={offTouch} onPointerCancel={offTouch} onContextMenu={(e) => e.preventDefault()} />
      </div>
      <div className={s.hud} ref={hudRef}>
        <button type="button" className={s.hudBtn} data-pos="l" aria-label={x.quit} onClick={exitStage}>
          ✕
        </button>
        {player(0)}
        <div className={s.mid}>
          <span className={s.songLine}>
            <b>{x.songNames[songIdx]}</b> · {x.diffs[diff]}
          </span>
          <div className={s.progress} aria-hidden="true">
            <i style={{ width: `${hud.prog * 100}%` }} />
          </div>
          <div className={s.harm} data-dbl={hud.dbl ? "" : undefined}>
            <span>{hud.dbl ? x.duetMode : x.harmony}</span>
            <div className={s.harmBar}>
              <i style={{ width: `${(hud.dbl ? 1 : hud.harm) * 100}%` }} />
            </div>
            <span className={s.time}>{fmt(hud.left)}</span>
          </div>
        </div>
        {player(1)}
        <button
          type="button"
          className={s.hudBtn}
          data-pos="r"
          aria-label={x.volume}
          aria-pressed={vol > 0}
          onClick={() => {
            const v = vol > 0 ? 0 : 1;
            setVol(v);
            bandRef.current?.setVolume(v);
          }}
        >
          {vol > 0 ? "🔊" : "🔇"}
        </button>
      </div>
      {ready && (
        <div className={s.ready} aria-live="polite">
          <div className={s.readyCard}>
            {[0, 1].map((k) => (
              <div key={k} className={s.readyP} style={{ ["--pc" as string]: k ? BLUE.core : PINK.core } as CSSProperties}>
                <span className={s.readyRole}>{k ? x.drums : x.melody}</span>
                <b>{names[k]}</b>
                {keysOf(k as 0 | 1) && (!online || me === k) && (
                  <span className={s.keyRow}>
                    {keysOf(k as 0 | 1)!.map((key) => (
                      <kbd key={key}>{locale === "fr" && key === "A" ? "Q" : key}</kbd>
                    ))}
                  </span>
                )}
              </div>
            ))}
            <div className={s.count}>{hud.ready > 0 ? <span key={hud.ready}>{hud.ready}</span> : <span className={s.getReady}>{x.getReady}</span>}</div>
          </div>
        </div>
      )}
      {screen === "results" && result && resultsCard}
      <Particles ref={particles} />
    </div>
  );

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <GameShell
      locale={locale}
      scene="duet"
      modes={[{ id: "duo", label: x.duo }, ...onlineMode(table, embedded, "online", o.online)]}
      mode={mode}
      onMode={(m) => toMode(m as Mode)}
      stats={<span className={s.stat}>★ {totalStars}/{SONGS.length * 3}</span>}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      end={null}
      help={x.teach}
      lesson={lesson}
      overlay={online && !stageOpen ? <OnlineOverlay table={table} locale={locale} game="duet" intro={x.onlineIntro} look={velvetCss.online} /> : undefined}
      below={online ? <OnlineBar table={table} locale={locale} colors={[PINK.core, BLUE.core]} showTurn={false} coop /> : undefined}
      teach={null}
      together
      edge
      noCoach
      noAudio
      look={vel.look}
      lookStyle={vel.style}
      velvet={{ onMenu: quit }}
    >
      <div className={s.root} data-coarse={coarse ? "1" : undefined}>
        {online ? poster : songsScreen}
      </div>
      {mounted && stageOpen && createPortal(stage, document.body)}
    </GameShell>
  );
}
