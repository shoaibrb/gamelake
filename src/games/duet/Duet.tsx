"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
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
import { playSong, songTime, type Band } from "./audio";
import { accuracy, grade, newPlay, press, remote, starsOf, tick, type Grade, type Judge, type Play, type Stats } from "./engine";
import { BANDS, BLUE, drawBand, drawBandThumb, drawHighways, drawMeter, drawStage, layout, PINK, setWords, type BandId, type Fx } from "./draw";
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
  const [recs, setRecs] = useState<Record<string, Rec>>({});
  const [result, setResult] = useState<Result | null>(null);
  const [hud, setHud] = useState({ score: 0, left: 0 });
  const [coarse, setCoarse] = useState(false);
  const [mood, setMood] = useState<Mood>("happy");
  const [quip, setQuip] = useState(x.hopsStart);
  const [lesson, setLesson] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [vol, setVol] = useState(1);
  const particles = useRef<ParticlesHandle>(null);
  const stageRef = useRef<HTMLDivElement>(null);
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
      // a music game plays on the whole screen
      window.dispatchEvent(new Event("gl-want-full"));
      bandRef.current?.stop();
      setMusicTrack(null);
      const song = SONGS[i];
      const chart = chartOf(song, d);
      playRef.current = newPlay(chart.notes, 60 / song.bpm, seat === undefined ? [true, true] : [seat === 0, seat === 1]);
      lenRef.current = chart.length;
      // your part plays only when you hit it; online the partner's part plays by itself here
      const b = playSong(song, 2.6, vol, startAt, undefined, { notes: chart.notes, auto: seat === undefined ? [false, false] : [seat !== 0, seat !== 1] });
      bandRef.current = b;
      fx.current = [];
      setSongIdx(i);
      setDiff(d);
      setResult(null);
      setScreen("play");
      setLesson(null);
      say("happy", x.hopsStart);
      setHud({ score: 0, left: chart.length });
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
    if (d.gen !== n.gen) {
      net.current = { me: seat, gen: d.gen, sentAt: 0, seen: new Set(), finished: false };
      // the table's start time (server clock) → this device's audio clock
      const ac = audioCtx();
      const at = ac ? ac.currentTime + Math.max(0.3, (table.local(d.t0) - Date.now()) / 1000) : undefined;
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
    setScreen("play");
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

  useEffect(() => {
    const html = document.documentElement;
    if (screen === "play") html.setAttribute("data-duet-play", "");
    else html.removeAttribute("data-duet-play");
    window.dispatchEvent(new Event("gl-relayout"));
    return () => html.removeAttribute("data-duet-play");
  }, [screen]);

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
      dpr = Math.min(2, window.devicePixelRatio || 1);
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
      const L = layout(w, h);
      const t = b && pl ? songTime(b) : -9;
      const beat = pl ? t / pl.spb : 0;
      const dbl = !!pl && t < pl.dbl;
      drawStage(c, L, wall / 1000, beat, dbl);
      act.current[0] = Math.max(0, act.current[0] - 0.08);
      act.current[1] = Math.max(0, act.current[1] - 0.08);
      drawBand(c, L, band, wall / 1000, Math.max(0, beat), act.current);
      if (!pl || !b) return;
      // misses
      for (const e of tick(pl, t)) {
        fx.current.push({ p: e.p, j: e.j, at: wall, lane: e.lane });
        b.miss(e.p);
      }
      if (dbl && !wasDbl) {
        say("win", x.hopsDuet);
        haptic([20, 40, 20]);
      }
      wasDbl = dbl;
      fx.current = fx.current.filter((f) => wall - f.at < 700);
      const keys: [string[], string[]] = coarse ? [["", "", ""], ["", "", ""]] : modeRef.current === "online" ? (net.current.me === 0 ? [["A", "S", "D"], ["", "", ""]] : [["", "", ""], ["J", "K", "L"]]) : [["A", "S", "D"], ["J", "K", "L"]];
      drawHighways(c, L, pl, t, diff, held.current, keys, fx.current, wall);
      drawMeter(c, L, pl.harmony, dbl ? pl.dbl - t : 0, x.harmony, x.duetMode, [pl.stats[0].combo, pl.stats[1].combo]);
      if (t < 0) {
        c.fillStyle = "#fff";
        c.font = `900 ${Math.round(Math.min(64, w / 8))}px Figtree, system-ui, sans-serif`;
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.fillText(t > -pl.spb * 4 ? String(Math.ceil(-t / pl.spb)) : x.waiting, w / 2, L.narrow ? L.h * 0.12 : h * 0.24);
      }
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
      if (wall - hudAt > 150) {
        hudAt = wall;
        const sc = pl.stats[0].score + pl.stats[1].score;
        const left = Math.max(0, Math.ceil(lenRef.current - t));
        setHud((o) => (o.score === sc && o.left === left ? o : { score: sc, left }));
      }
    };
    raf = requestAnimationFrame(frame);
    // bring the whole stage and the pads into view: the hit line must be on screen
    if (!document.documentElement.classList.contains("gl-full")) {
      const play = stage.parentElement;
      const r = play?.getBoundingClientRect();
      if (play && r && (r.bottom > window.innerHeight - 90 || r.top < 0)) play.scrollIntoView({ block: r.height > window.innerHeight ? "start" : "end", behavior: "smooth" });
    }
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [screen, band, diff, coarse, say, x]);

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
  const fmt = (sec: number) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
  const starsTxt = (n: number) => "★★★".slice(0, n) + "☆☆☆".slice(0, 3 - n);

  const songsScreen = (
    <div className={s.songs}>
      <div className={s.list}>
        <span className={s.kick}>{x.setlist}</span>
        {SONGS.map((so, i) => {
          const ok = open(i);
          const r = recs[so.id];
          return (
            <button key={so.id} type="button" className={`${s.song} ${i === songIdx ? s.on : ""}`} disabled={!ok} title={ok ? undefined : x.locked} onClick={() => setSongIdx(i)}>
              <span className={s.art} style={{ background: `${so.col}33`, borderColor: so.col }}>
                {so.art}
              </span>
              <span className={s.songTxt}>
                <b>{x.songNames[i]}</b>
                <i>
                  {x.styles[i]} · {so.bpm} BPM
                </i>
              </span>
              <span className={s.stars}>{ok ? starsTxt(r?.stars ?? 0) : "🔒"}</span>
            </button>
          );
        })}
      </div>
      <div className={s.pick}>
        <span className={s.kick}>
          {x.songs} {songIdx + 1}/12 · {x.original}
        </span>
        <h2 className={s.big}>{x.songNames[songIdx]}</h2>
        <div className={s.bandPic}>
          <BandPic band={band} />
        </div>
        <div>
          <span className={s.kick}>{x.difficulty}</span>
          <div className={s.seg}>
            {DIFFS.map((d) => (
              <button key={d} type="button" aria-pressed={diff === d} onClick={() => pickDiff(d)}>
                {x.diffs[d]}
              </button>
            ))}
          </div>
        </div>
        <div>
          <span className={s.kick}>{x.band}</span>
          <div className={s.seg}>
            {BANDS.map((b, i) => (
              <button key={b} type="button" aria-pressed={band === b} onClick={() => pickBand(b)}>
                {["🐢", "🐰", "🧂"][i]} {x.bands[i]}
              </button>
            ))}
          </div>
        </div>
        <button type="button" className={s.go} disabled={!open(songIdx)} onClick={() => begin(songIdx, diff)}>
          ▶ {x.playTogether}
        </button>
        <p className={s.keys}>{x.keysDuo}</p>
      </div>
    </div>
  );

  /** Touch screens: tap the highways themselves; each finger is its own key (several at once is fine). */
  const touches = useRef(new Map<number, [0 | 1, number]>());
  const onTouch = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.preventDefault();
    const r = e.currentTarget.getBoundingClientRect();
    const L = layout(r.width, r.height);
    const x = e.clientX - r.left;
    let k = 0;
    let bestD = Infinity;
    L.hw.forEach((g, i) => {
      const d = Math.abs(x - g.cx);
      if (d < bestD) {
        bestD = d;
        k = i;
      }
    });
    const g = L.hw[k];
    if (bestD > g.wb * 1.25) return;
    const lane = Math.max(0, Math.min(2, Math.floor(((x - (g.cx - g.wb)) / (g.wb * 2)) * 3)));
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

  const playScreen = (
    <div className={s.play}>
      <div className={s.hud}>
        <span className={s.chip}>
          ♪ {x.songNames[songIdx]} · {x.diffs[diff]}
        </span>
        <span className={s.gap} />
        {online && playRef.current && <span className={s.chip}>{x.youAre(names[me])}</span>}
        <span className={`${s.chip} ${s.score}`}>{hud.score.toLocaleString(locale)}</span>
        <span className={s.chip}>{fmt(hud.left)}</span>
        <button type="button" className={s.hudBtn} aria-label={x.volume} aria-pressed={vol > 0} onClick={() => {
          const v = vol > 0 ? 0 : 1;
          setVol(v);
          bandRef.current?.setVolume(v);
        }}>
          {vol > 0 ? "🔊" : "🔇"}
        </button>
        {!online && (
          <button type="button" className={s.hudBtn} aria-label={x.quit} onClick={quit}>
            ✕
          </button>
        )}
      </div>
      <div className={s.stage} ref={stageRef}>
        <canvas
          ref={canvasRef}
          className={s.canvas}
          onPointerDown={onTouch}
          onPointerUp={offTouch}
          onPointerCancel={offTouch}
          onContextMenu={(e) => e.preventDefault()}
        />
      </div>
    </div>
  );

  const resultsScreen = result && (
    <div className={s.res}>
      <div className={s.card}>
        {[0, 1].map((k) => (
          <div key={k} className={s.who} style={{ ["--pc" as string]: k ? BLUE.core : PINK.core }}>
            <b>{names[k]}</b>
            <span className={s.acc}>{Math.round(result.acc[k] * 100)}%</span>
            <span className={s.row}>
              {x.perfect} {result.stats[k].perfect} · {x.miss} {result.stats[k].miss}
            </span>
            <span className={s.row}>
              {x.bestCombo} {result.stats[k].best}
            </span>
          </div>
        ))}
        <div className={s.grade}>
          <span className={s.kick}>
            {x.songNames[songIdx]} · {x.diffs[diff]}
          </span>
          <span className={s.g}>{result.grade}</span>
          <span className={s.stars}>{starsTxt(starsOf(result.grade))}</span>
          <span>{x.inSync(result.sync)}</span>
          <span className={s.small}>{x.duetNotes(result.together)}</span>
          <div className={s.bar}>
            <i style={{ width: `${result.sync}%` }} />
          </div>
        </div>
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
            <button type="button" className={s.ghost} onClick={() => setScreen("songs")}>
              {x.songs}
            </button>
          </>
        )}
      </div>
    </div>
  );

  return (
    <GameShell
      locale={locale}
      scene="duet"
      modes={[{ id: "duo", label: x.duo }, ...onlineMode(table, embedded, "online", o.online)]}
      mode={mode}
      onMode={(m) => toMode(m as Mode)}
      stats={<span className={s.stat}>★ {totalStars}/36</span>}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      end={null}
      help={x.teach}
      lesson={lesson}
      overlay={online ? <OnlineOverlay table={table} locale={locale} game="duet" intro={x.onlineIntro} look={velvetCss.online} /> : undefined}
      below={online ? <OnlineBar table={table} locale={locale} colors={[PINK.core, BLUE.core]} showTurn={false} /> : undefined}
      teach={
        screen === "play"
          ? {
              onClick: () => {
                say("think", x.teach);
                setLesson(x.teach);
              },
            }
          : null
      }
      together
      edge
      noCoach
      noAudio
      look={vel.look}
      lookStyle={vel.style}
    >
      <div className={s.root} data-screen={screen} data-coarse={coarse ? "1" : undefined}>
        {screen === "results" && result ? resultsScreen : screen === "play" || online ? playScreen : songsScreen}
      </div>
      <Particles ref={particles} />
    </GameShell>
  );
}
