"use client";

import { chase, EXTRA_MS, reconcile, remember } from "../shared/predict";
import { IoControls, ioControlsCard, KEYS_ICON } from "../shared/IoControls";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useFirstFrame } from "../shared/firstFrame";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard } from "../shared/GameShell";
import { CozyBar, CozyStart, CozyStat, cozyEnd, cz, Icon, ICONS, useCozy, useMenuPeek, CozyPeek, type PeekProps } from "../shared/cozy/Cozy";
import type { Mood } from "../shared/Mascot";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, setMusicIntensity, setMusicTrack, unlock } from "../shared/sfx";
import { addFontCss } from "../shared/fontLink";
import { peekPlayLink } from "../shared/playLink";
import { useEmbed } from "../shared/EmbedContext";
import { OnlineOverlay, useOnlineClose } from "../shared/Online";
import { IoTalk } from "../shared/IoTalk";
import { ioQuick } from "../shared/ioQuick";
import { useIoSay } from "../shared/ioSay";
import { RoomSlotsContext, useSlotEls } from "../shared/roomSlots";
import io from "../shared/ioTalk.module.css";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { BEAT_S, FADE_S, MISS_MUTE, nearestBeat, newGame, PERFECT, pulseOf, R, respawn, SEATS, speedOf, START_N, step, STEP, takeEvents, takeWild, TURN, W_MAX, WINDOW, type Ev, type Game } from "./engine";
import { LIVE_HZ, type ChoirSnap, type LeadRow } from "./live";
import { botNames } from "./names";
import { easyRoom, hopsSeatName } from "../shared/hopsRoom";
import { GLOWS, Renderer, type VLead } from "./render";
import { choirMusic, choirSfx, setClock } from "./audio";
import { choirStrings } from "./strings";
import s from "./fireflychoir.module.css";

/**
 * Firefly Choir: an io game of rhythm for 16 (built under Shoaib's rule of 23 Nov 2026: a game that exists nowhere else is made
 * whatever its search volume). Look D "Moon Garden" (Shoaib picked it on the canvas "Firefly Choir: looks and screens"). Play
 * drops you into a garden that is already going, Hops' choirs in every other seat under ordinary names; a party room seats
 * friends and marks Hops' seats " · bot". Endless: you sing until you're out-sung with no choir left, then the end card.
 *
 * Timing is the game, so the page keeps the garden's clock: offline the engine's own time, online the table's (from the
 * snapshots' `t`, the quickest arrival kept, like Kite Fight). A blink is dated by that clock at the moment it's pressed (the
 * event's own timestamp), sent to the table with that date, and judged here at once for the ring and the note; the table's word
 * on what the song caught and took follows.
 */
type Mode = "solo" | "public" | "online";
type Phase = "menu" | "finding" | "play";
type Snap = { at: number; rows: LeadRow[] };
type Me = { x: number; y: number; ang: number; on: boolean; hist: { x: number; y: number; t: number }[]; cx: number; cy: number };
/** Online Play again: until the table shows your lead back (or this long), rows still saying "scattered" are old news. */
const BACK_MS = 4000;
/** A firefly seen caught on this screen first waits this long for the table to agree. */
const GUESS_MS = 900;
/** How far ahead (s of turning) the heading sent to the table leads the one on screen. */
const LEAD_S = 0.15;
/** a − b as the shortest turn, −π..π, for any a and b (`% ` keeps the sign, so the old `(a − b + 3π) % 2π` broke once a heading had
 *  wound past a full turn or two: the kite or blob then turned the wrong way round and wouldn't follow the pointer). */
const angDiff = (a: number, b: number) => ((((a - b + Math.PI) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)) - Math.PI;
const freshMe = (): Me => ({ x: 0, y: 0, ang: 0, on: false, hist: [], cx: 0, cy: 0 });

/** The coach line shows for the first 10 s of a run, until 3 beats in a row are sung. */
const COACH_MS = 10000;
const COACH_UNTIL = 3;
const FONTS = "/fonts/fireflychoir.css";
const BEST = "gl-fireflychoir-best";
const LOOK = "gl-fireflychoir-glow";
const fmt = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;
const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
const lerpAng = (a: number, b: number, k: number) => a + angDiff(b, a) * k;

function loadNum(key: string) {
  try {
    return Number(localStorage.getItem(key)) || 0;
  } catch {
    return 0;
  }
}
function loadGlow() {
  try {
    const v = Number(localStorage.getItem(LOOK));
    if (Number.isInteger(v) && v >= 0 && v < GLOWS.length) return v;
  } catch {
    /* storage unavailable */
  }
  return 0;
}

export function FireflyChoir({ locale }: { locale: Locale }) {
  const x = choirStrings(locale);
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const ctl = useCozy();
  const [mode, setMode] = useState<Mode>("solo");
  const [phase, setPhase] = useState<Phase>("menu");
  const firstFrame = useFirstFrame("fireflychoir");
  const [steps, setSteps] = useState(0);
  const [mood, setMood] = useState<Mood>("happy");
  const [quip, setQuip] = useState(x.hopsStart);
  const [lesson, setLesson] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [best, setBest] = useState(0);
  const [glow, setGlow] = useState(0);
  const [coarse, setCoarse] = useState(false);
  const [pressed, setPressed] = useState(false);
  /** The coach line over your choir: the first moments of a run, until you've sung a few beats in a row. */
  const [coach, setCoach] = useState(false);
  const [hud, setHud] = useState({ n: 0, rank: 1, of: 1, streak: 0, board: [] as { id: number; name: string; n: number; r: number; glow: number; me: boolean }[] });
  const [meter, setMeter] = useState({ beat: 0, sung: [] as boolean[] });
  const [feed, setFeed] = useState<{ id: number; s: string }[]>([]);
  const stageRef = useRef<HTMLDivElement>(null);
  const canRef = useRef<HTMLCanvasElement>(null);
  const miniRef = useRef<HTMLCanvasElement>(null);
  const ren = useRef<Renderer | null>(null);
  const gardenRef = useRef(R);
  const game = useRef<Game>(newGame((Math.random() * 2 ** 31) | 0, Array(SEATS).fill(true)));
  const names = useRef<string[]>(botNames(Math.random, SEATS));
  const ME = useRef(-1);
  const modeRef = useRef<Mode>("solo");
  /** This "solo" room is a game with no internet (Hops' room at Easy, practice), not the room behind the start card. */
  const hopsRoom = useRef(false);
  const phaseRef = useRef<Phase>("menu");
  const glowRef = useRef(glow);
  glowRef.current = glow;
  const follow = useRef(Math.floor(Math.random() * SEATS));
  const aim = useRef<number | null>(null);
  const keys = useRef(new Set<string>());
  const mouse = useRef<{ x: number; y: number } | null>(null);
  const touch = useRef<{ ox: number; oy: number; x: number; y: number; id: number } | null>(null);
  const run = useRef({ born: 0, peak: START_N, bestStreak: 0, bestRank: 99, of: 1, by: "", reported: false, lastDrift: 0 });
  const feedId = useRef(0);
  /** The garden's clock as of the last frame: garden seconds at a performance.now() moment. */
  const clock = useRef({ g: 0, p: 0, on: false });
  /** Blinks pressed since the last step (offline), dated in garden seconds. */
  const pending = useRef<number[]>([]);
  /** This screen's own judging of your blinks (online: instant ring and note; offline the engine does it in the same frame). */
  const judge = useRef({ lastBeat: -9, muteTo: 0, streak: 0, lastBlink: -9 });
  /** Beats you sang (for the meter). */
  const sung = useRef(new Set<number>());
  // online
  const snaps = useRef<Snap[]>([]);
  const me = useRef<Me>(freshMe());
  const lag = useRef(140);
  const clk = useRef({ off: NaN, late: 0, last: 0, lates: [] as number[], dly: 80, offS: NaN });
  const backAt = useRef(0);
  const backSent = useRef(0);
  const runTok = useRef(0);
  /** Wild fireflies caught on this screen before the table said so: slot → where it was and when. */
  const pendW = useRef(new Map<number, { x: number; y: number; t: number }>());
  /** Others' song events, shown when the drawing clock reaches them (they're drawn that far behind). */
  const later = useRef<{ at: number; fn: () => void }[]>([]);
  const sent = useRef({ a: 9, at: 0 });
  const haveGarden = useRef(false);
  const [gardenReady, setGardenReady] = useState(false);
  const netWx = useRef(new Float64Array(W_MAX).fill(NaN));
  const netWy = useRef(new Float64Array(W_MAX).fill(NaN));
  const netDown = useRef<number[]>(Array(SEATS).fill(0));
  const askedFull = useRef(0);
  const roomTries = useRef(0);
  const outRef = useRef<() => void>(() => undefined);
  const blinkRef = useRef<(at: number) => void>(() => undefined);
  const visRef = useRef<VLead[]>([]);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);
  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);
  const toast = useCallback((t: string) => {
    const id = ++feedId.current;
    setFeed((f) => [...f.slice(-2), { id, s: t }]);
    setTimeout(() => setFeed((f) => f.filter((q) => q.id !== id)), 2800);
  }, []);

  useEffect(() => {
    addFontCss(FONTS);
    setProfile(loadProfile());
    setBest(loadNum(BEST));
    setGlow(loadGlow());
    const mq = window.matchMedia("(pointer: coarse)");
    const on = () => setCoarse(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  // the choir's own music, laid on the garden's beat (audio.ts)
  useEffect(() => {
    setMusicTrack(choirMusic);
    setClock(() => (clock.current.on ? clock.current.g + (performance.now() - clock.current.p) / 1000 : performance.now() / 1000));
    return () => {
      setMusicTrack(null);
      setClock(null);
    };
  }, []);

  const pickGlow = (n: number) => {
    setGlow(n);
    try {
      localStorage.setItem(LOOK, String(n));
    } catch {
      /* storage unavailable */
    }
  };

  /* ---------------- online ---------------- */
  const online = mode === "online";
  const isNet = mode !== "solo";
  const onSnap = useRef<(d: ChoirSnap) => void>(() => undefined);
  const onEmote = useRef<(seat: number, id: number) => void>(() => undefined);
  const { slots, setTools, setChat } = useSlotEls();
  const quick = ioQuick.fireflychoir[locale];
  const table = useTable({ game: "fireflychoir", locale, onLive: (d) => onSnap.current(d as ChoirSnap), onEmote: (seat, id) => onEmote.current(seat, id) });
  const said = useIoSay(table, quick);
  const sendRef = useRef(table.send);
  sendRef.current = table.send;
  const round = useOnlineRound({
    table,
    locale,
    game: "fireflychoir",
    active: isNet,
    profile,
    setProfile: (p) => setProfile(p),
    setEnd: () => undefined,
    say,
    narrate: false,
    together: true,
  });
  const seat = round.view?.you ?? table.view?.you ?? 0;
  const seatRef = useRef(seat);
  seatRef.current = seat;
  const tview = table.view;
  const you = tview?.you ?? -1;
  const others = tview ? tview.seats.filter((p, i) => i !== you && p && !p.bot).length : null;
  const tviewRef = useRef(tview);
  tviewRef.current = tview;

  /** What a choir is called on screen: you; in a party room people by name and Hops' seats "name · bot"; elsewhere just names. */
  const labelOf = useCallback(
    (i: number) => {
      if (i === ME.current) return x.you;
      if (modeRef.current === "solo") return hopsRoom.current ? hopsSeatName(locale, i) : names.current[i];
      const v = tviewRef.current;
      const p = v?.seats[i];
      const gv = v?.g as { names?: string[] } | undefined;
      if (p && !p.bot) return p.name.slice(0, 14);
      const bot = (gv?.names?.[i] ?? names.current[i]).slice(0, 14);
      return modeRef.current === "online" ? `${bot} · ${x.bot}` : bot;
    },
    [x, locale],
  );

  onEmote.current = (seatNo, id) => {
    const text = onlineStrings[locale].emotes[id];
    if (!text) return;
    const b = visRef.current[seatNo];
    if (b && b.alive) ren.current?.pop(b.x, b.y - 70, text, GLOWS[b.glow]);
    toast(seatNo === ME.current ? text : `${labelOf(seatNo)}: ${text}`);
  };

  const people = useRef<string[] | null>(null);
  useEffect(() => {
    if (!tview || mode === "solo" || table.phase !== "live") {
      people.current = null;
      return;
    }
    const now = tview.seats.map((p, i) => (p && !p.bot && i !== tview.you ? `${p.name}` : ""));
    const was = people.current;
    people.current = now;
    if (!was || phase !== "play") return;
    now.forEach((n, i) => {
      if (n && n !== was[i]) toast(x.joined(n.slice(0, 14)));
    });
  }, [tview, mode, table.phase, phase, toast, x]);

  /** Rings, light, fireflies flying, feed lines and sounds for what happened (both modes). `pos`: where caught wild ones were. */
  const onEvents = useCallback(
    (evs: Ev[], pos?: Map<number, [number, number]>) => {
      const r = ren.current;
      const meId = ME.current;
      const play = phaseRef.current === "play";
      const net = modeRef.current !== "solo";
      for (const e of evs) {
        const v = visRef.current;
        if (e.k === "sing") {
          const mine = e.v === meId;
          // online your own ring and note came the moment you blinked; only what it caught is news
          if (!(net && mine)) r?.sing(e.v, e.x, e.y, e.r, v[e.v]?.glow ?? 0, !!e.p, mine && play);
          if (mine && play) {
            if (!net) {
              choirSfx.sing(e.s, !!e.p);
              if (e.s >= 5 && e.s % 5 === 0) r?.pop(e.x, e.y - 60, `×${e.s}`, "#fff1c4");
            }
            if (e.c.length) choirSfx.catch(e.c.length);
            run.current.bestStreak = Math.max(run.current.bestStreak, e.s);
          }
          for (const k of e.c) {
            const p = pos?.get(k) ?? (net ? null : [game.current.wx[k], game.current.wy[k]]);
            // a wild one this screen already flew in: nothing more to show
            if (!p || (net && mine && pendW.current.has(k))) {
              pendW.current.delete(k);
              continue;
            }
            if (!Number.isNaN(p[0])) r?.flyIn(p[0], p[1], e.v, v[e.v]?.glow ?? 0);
          }
        } else if (e.k === "miss") {
          if (e.v === meId && play && !net) {
            choirSfx.miss();
            const k = v[meId];
            if (k) r?.pop(k.x, k.y - 60, x.pOff, "#9aa3c8");
          }
        } else if (e.k === "steal") {
          r?.steal(e.v, e.by, e.n, v[e.v]?.glow ?? 0);
          if (!play) continue;
          if (e.by === meId) {
            choirSfx.steal();
            haptic(20);
            const k = v[meId];
            if (k) r?.pop(k.x, k.y - 70, `+${e.n}`, GLOWS[k.glow]);
            toast(x.fYouTook(labelOf(e.v), e.n));
          } else if (e.v === meId) {
            choirSfx.lost();
            haptic([20, 30, 20]);
            toast(x.fTookYou(labelOf(e.by), e.n));
          }
        } else if (e.k === "out") {
          r?.burst(e.x, e.y, v[e.v]?.glow ?? 0);
          if (!play) continue;
          if (e.v === meId) {
            choirSfx.scattered();
            haptic([40, 40, 60]);
            r?.bump(0.8);
            run.current.by = labelOf(e.by);
            say("nervous", x.hopsOut);
            const tok = runTok.current;
            setTimeout(() => {
              if (tok === runTok.current) outRef.current();
            }, Math.round(FADE_S * 700));
          } else if (e.by === meId) {
            choirSfx.win();
            toast(x.fYouOut(labelOf(e.v)));
            say("win", x.hopsBig);
          } else toast(x.fOut(labelOf(e.by), labelOf(e.v)));
        } else if (e.k === "drift") {
          if (e.v === meId && play && performance.now() - run.current.lastDrift > 8000) {
            run.current.lastDrift = performance.now();
            toast(x.fDrift);
          }
        } else if (e.k === "spawn" && e.v === meId && play) choirSfx.launch();
      }
    },
    [labelOf, say, toast, x],
  );

  /** The garden's time (seconds) at a performance.now() moment. */
  const gardenAt = (p: number) => clock.current.g + (p - clock.current.p) / 1000;

  onSnap.current = (d) => {
    if (!d || d.k !== "s" || modeRef.current === "solo") return;
    // the garden's size at this table (a party room without bots plays in a smaller one)
    gardenRef.current = R * (d.z ?? 1);
    ren.current?.setRadius(gardenRef.current);
    if (!d.w && !haveGarden.current) {
      const t = performance.now();
      if (t - askedFull.current > 1000) {
        askedFull.current = t;
        sendRef.current({ t: "live", d: { k: "full" } });
      }
      return;
    }
    const now = performance.now();
    const wx = netWx.current;
    const wy = netWy.current;
    // where the wild ones a song caught were, before this snapshot moves them
    let pos: Map<number, [number, number]> | undefined;
    if (d.e) {
      for (const e of d.e)
        if (e.k === "sing")
          for (const k of e.c) {
            pos ??= new Map();
            const pw = pendW.current.get(k);
            pos.set(k, Number.isNaN(wx[k]) && pw ? [pw.x, pw.y] : [wx[k], wy[k]]);
          }
    }
    if (d.w) {
      pendW.current.clear();
      wx.fill(NaN);
      wy.fill(NaN);
      for (let i = 0; i < d.w.length; i += 3) {
        wx[d.w[i]] = d.w[i + 1];
        wy[d.w[i]] = d.w[i + 2];
      }
      haveGarden.current = true;
      setGardenReady(true);
      snaps.current = [];
    } else if (d.c) {
      for (let i = 0; i < d.c.length; i += 3) {
        const k = d.c[i];
        if (d.c[i + 1] > 1e8) {
          wx[k] = NaN;
          wy[k] = NaN;
        } else {
          // back somewhere new (or never caught after all)
          pendW.current.delete(k);
          wx[k] = d.c[i + 1];
          wy[k] = d.c[i + 2];
        }
      }
    }
    // the table's clock: the quickest arrival kept (see Kite Fight), later ones measure how far behind to draw others
    const tt = d.t * 1000;
    const ck = clk.current;
    const o2 = now - tt;
    const stale = Number.isFinite(ck.off) && tt <= ck.last && tt > ck.last - 2000;
    if (!stale && (!Number.isFinite(ck.off) || tt < ck.last || o2 < ck.off - 1000 || o2 > ck.off + 2000)) {
      ck.off = o2;
      ck.offS = o2;
      ck.lates = [];
      snaps.current = [];
    } else if (o2 < ck.off) ck.off = o2;
    else ck.off += (o2 - ck.off) * 0.002;
    if (!stale) {
      ck.lates.push(o2 - ck.off);
      if (ck.lates.length > LIVE_HZ * 3) ck.lates.shift();
      ck.late = Math.max(...ck.lates);
      ck.last = tt;
      snaps.current.push({ at: tt, rows: d.p });
      if (snaps.current.length > 12) snaps.current.shift();
    }
    const m = me.current;
    const row = d.p[seatRef.current];
    ME.current = seatRef.current;
    if (row) {
      const alive = !!(row[3] & 1);
      // the row is matched to where this page had you when the table saw you; only a row that matches nothing moves you there
      if (!alive || !m.on || !reconcile(m, row[0], row[1], lag, 320)) {
        m.x = row[0];
        m.y = row[1];
        m.ang = row[2] / 100;
        m.on = alive;
        m.hist = [];
        m.cx = m.cy = 0;
      }
      // the table's streak is the one that counts (a blink the table dated differently can disagree)
      const j = judge.current;
      if (row[5] < j.streak) j.streak = row[5];
    }
    if (d.e?.length) {
      const mine: Ev[] = [];
      for (const e of d.e) {
        const who = "v" in e ? e.v : -1;
        const t = "t" in e ? e.t : NaN;
        // others' songs show when the drawing clock gets to them; yours (and anything about you) at once
        if (who === ME.current || ("by" in e && e.by === ME.current) || !Number.isFinite(t)) mine.push(e);
        else later.current.push({ at: t * 1000, fn: () => onEvents([e], pos) });
      }
      if (mine.length) onEvents(mine, pos);
    }
    if (backAt.current && row) {
      if (row[3] & 1) backAt.current = 0;
      else if (now - backAt.current > BACK_MS) backAt.current = 0;
      else if (now - backSent.current > 1000) {
        backSent.current = now;
        sendRef.current({ t: "live", d: { k: "back" } });
      }
    }
    if (row && row[3] & 4 && phaseRef.current === "play" && !run.current.reported && !backAt.current) outRef.current();
  };

  /* ---------------- blinking ---------------- */
  /** A blink pressed at performance time `p`: dated on the garden's clock, judged here, sent or queued. */
  blinkRef.current = (p: number) => {
    if (phaseRef.current !== "play") return;
    const meId = ME.current;
    const v = visRef.current[meId];
    if (!v || !v.alive) return;
    const at = gardenAt(p);
    setPressed(true);
    setTimeout(() => setPressed(false), 120);
    if (modeRef.current === "solo") {
      pending.current.push(at);
      return;
    }
    sendRef.current({ t: "live", d: { k: "b", t: Math.round(at * 1000) / 1000 } });
    // judged here at once (the same rules as engine.blink), so the ring and the note never wait for the table
    const j = judge.current;
    if (at - j.lastBlink < 0.12) return;
    j.lastBlink = at;
    const { b, err } = nearestBeat(at);
    const r = ren.current;
    if (Math.abs(err) > WINDOW || b === j.lastBeat || at < j.muteTo) {
      j.streak = Math.max(0, j.streak - 1);
      j.muteTo = at + MISS_MUTE;
      choirSfx.miss();
      r?.pop(v.x, v.y - 60, x.pOff, "#9aa3c8");
      return;
    }
    const perfect = Math.abs(err) <= PERFECT;
    j.lastBeat = b;
    j.streak++;
    sung.current.add(b);
    run.current.bestStreak = Math.max(run.current.bestStreak, j.streak);
    choirSfx.sing(j.streak, perfect);
    if (j.streak >= 5 && j.streak % 5 === 0) r?.pop(v.x, v.y - 60, `×${j.streak}`, "#fff1c4");
    const rad = pulseOf(v.n, j.streak, perfect);
    r?.sing(meId, v.x, v.y, rad, v.glow, perfect, true);
    // the wild ones inside it come in now; the table settles it a moment later
    const wx = netWx.current;
    const wy = netWy.current;
    const rr = (rad - 6) ** 2;
    const now = performance.now();
    for (let k = 0; k < W_MAX; k++) {
      const qx = wx[k];
      const qy = wy[k];
      if (Number.isNaN(qx) || (qx - v.x) ** 2 + (qy - v.y) ** 2 > rr) continue;
      pendW.current.set(k, { x: qx, y: qy, t: now });
      wx[k] = NaN;
      wy[k] = NaN;
      r?.flyIn(qx, qy, meId, v.glow);
    }
  };

  /* ---------------- the gardens ---------------- */
  const freshRun = () => {
    run.current = { born: performance.now(), peak: START_N, bestStreak: 0, bestRank: 99, of: 1, by: "", reported: false, lastDrift: 0 };
    judge.current = { lastBeat: -9, muteTo: 0, streak: 0, lastBlink: -9 };
    sung.current.clear();
    ren.current?.resetMine();
    runTok.current++;
    backAt.current = 0;
    setEnd(null);
  };

  const play = () => {
    unlock();
    if (!table.available || embedded) {
      playSolo();
      return;
    }
    hopsRoom.current = false;
    if (modeRef.current !== "solo") table.leave();
    netReset();
    setMode("public");
    modeRef.current = "public";
    roomTries.current = 0;
    setSteps(0);
    setPhase("finding");
    void table.room().then((ok) => {
      if (!ok) playSolo();
    });
  };
  const netReset = () => {
    table.setProblem(null);
    setEnd(null);
    haveGarden.current = false;
    setGardenReady(false);
    snaps.current = [];
    later.current = [];
    me.current = freshMe();
    gardenRef.current = R;
    ren.current?.setRadius(R);
    ME.current = -1;
    clk.current = { off: NaN, late: 0, last: 0, lates: [], dly: 80, offS: NaN };
    netWx.current.fill(NaN);
    netWy.current.fill(NaN);
    pendW.current.clear();
  };

  /** Hops' garden right here (no table server: embeds, or tables unavailable), with you in one seat. */
  const playSolo = () => {
    unlock();
    hopsRoom.current = true;
    easyRoom(game.current);
    if (modeRef.current !== "solo") table.leave();
    setMode("solo");
    modeRef.current = "solo";
    gardenRef.current = R;
    ren.current?.setRadius(R);
    const g = game.current;
    const id = Math.floor(Math.random() * SEATS);
    ME.current = -1;
    setSteps(0);
    setPhase("finding");
    const timers = [1].map((k) => setTimeout(() => setSteps(k), 420 * k));
    timers.push(
      setTimeout(() => {
        const p = g.p[id];
        p.bot = false;
        p.alive = false;
        p.out = true;
        p.planAt = NaN;
        respawn(g, p);
        p.glow = glowRef.current;
        ME.current = id;
        follow.current = id;
        aim.current = null;
        freshRun();
        setPhase("play");
        say("happy", x.hopsStart);
      }, 1100),
    );
    findTimers.current = timers;
  };
  const findTimers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => findTimers.current.forEach(clearTimeout), []);

  const playAgain = () => {
    unlock();
    setEnd(null);
    freshRun();
    if (modeRef.current !== "solo") {
      sendRef.current({ t: "live", d: { k: "look", c: glowRef.current } });
      sendRef.current({ t: "live", d: { k: "back" } });
      backAt.current = backSent.current = performance.now();
    } else {
      const p = game.current.p[ME.current];
      if (p) {
        p.glow = glowRef.current;
        respawn(game.current, p);
      }
    }
  };

  const toMenu = () => {
    findTimers.current.forEach(clearTimeout);
    if (modeRef.current !== "solo") {
      table.leave();
      setMode("solo");
      modeRef.current = "solo";
    }
    const g = game.current;
    const p = g.p[ME.current];
    if (p) {
      p.bot = true;
      if (p.out) respawn(g, p);
    }
    ME.current = -1;
    setEnd(null);
    setPhase("menu");
  };
  useOnlineClose(toMenu);

  const playOnline = () => {
    unlock();
    if (modeRef.current === "public") table.leave();
    netReset();
    setMode("online");
    modeRef.current = "online";
    freshRun();
    setPhase("play");
  };
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      playOnline();
      void table.join(code.toUpperCase());
    } else if (table.available && !embedded && peekPlayLink()) playOnline();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table.available]);

  useEffect(() => {
    if (mode !== "public" || phase !== "finding" || table.phase !== "live" || !gardenReady) return;
    setSteps(2);
    sendRef.current({ t: "live", d: { k: "look", c: glowRef.current } });
    const t = setTimeout(() => {
      follow.current = seatRef.current;
      aim.current = null;
      freshRun();
      setPhase("play");
      say("happy", x.hopsStart);
    }, 700);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, phase, table.phase, gardenReady]);
  useEffect(() => {
    if (mode === "online" && table.phase === "live" && gardenReady) sendRef.current({ t: "live", d: { k: "look", c: glowRef.current } });
  }, [mode, table.phase, gardenReady]);
  useEffect(() => {
    if (phase !== "finding" || mode !== "public") return;
    setSteps(others === null ? 0 : 1);
  }, [phase, mode, others]);
  useEffect(() => {
    if (mode !== "public" || !table.problem) return;
    if (table.problem === "full" && roomTries.current < 3) {
      roomTries.current++;
      void table.room();
    } else if (phase === "finding") playSolo();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table.problem, mode]);

  /** Scattered (or drifted away): the end card (the run is recorded once). */
  outRef.current = () => {
    const rr = run.current;
    if (rr.reported) return;
    rr.reported = true;
    const secs = Math.round((performance.now() - rr.born) / 1000);
    const peak = rr.peak;
    const prev = loadNum(BEST);
    const bestN = Math.max(prev, peak);
    setBest(bestN);
    try {
      localStorage.setItem(BEST, String(bestN));
    } catch {
      /* storage unavailable */
    }
    const lit = Math.round((ren.current?.litShare() ?? 0) * 100);
    const p = profile ?? loadProfile();
    const res = recordGame(p, { won: peak >= 40, score: peak, difficulty: "fireflychoir-solo", secs, practice: modeRef.current === "solo" });
    setProfile(loadProfile());
    setEnd({
      result: "lost",
      title: x.endTitle,
      body: rr.by ? x.endBody(rr.by) : x.endQuiet,
      cells: [
        { label: x.biggest, value: String(peak) },
        { label: x.meadow, value: `${lit}%` },
        { label: x.bestStreak, value: `×${rr.bestStreak}` },
        { label: x.timeSung, value: fmt(secs) },
      ],
      xp: res?.xpGained ?? 0,
      hats: res?.newHats ?? [],
      leveled: res?.leveledUp ?? false,
      newBest: peak > prev && prev > 0,
      primary: { label: x.again, onClick: playAgain },
      secondary: { label: x.menu, onClick: toMenu },
    });
  };

  /* ---------------- input ---------------- */
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
      if (phaseRef.current !== "play") return;
      if (e.code === "Space" || e.code === "Enter") {
        e.preventDefault();
        if (!e.repeat) blinkRef.current(e.timeStamp || performance.now());
        return;
      }
      if (!/^(Arrow(Up|Down|Left|Right)|Key[WASD])$/.test(e.code)) return;
      e.preventDefault();
      keys.current.add(e.code);
      mouse.current = null;
    };
    const up = (e: KeyboardEvent) => keys.current.delete(e.code);
    const blur = () => keys.current.clear();
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", blur);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", blur);
    };
  }, []);

  const pointer = {
    onPointerDown: (e: React.PointerEvent) => {
      const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
      const px = e.clientX - r.left;
      const py = e.clientY - r.top;
      if (e.pointerType === "mouse") {
        if (e.button === 0) blinkRef.current(e.timeStamp || performance.now());
        return;
      }
      // a second finger on the field blinks too (the first one steers)
      if (touch.current && touch.current.id !== e.pointerId) {
        blinkRef.current(e.timeStamp || performance.now());
        return;
      }
      try {
        (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
      } catch {
        /* a pointer that already ended */
      }
      touch.current = { ox: px, oy: py, x: px, y: py, id: e.pointerId };
    },
    onPointerMove: (e: React.PointerEvent) => {
      const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
      const px = e.clientX - r.left;
      const py = e.clientY - r.top;
      if (e.pointerType === "mouse") {
        mouse.current = { x: px, y: py };
        return;
      }
      const t = touch.current;
      if (!t || t.id !== e.pointerId) return;
      t.x = px;
      t.y = py;
      const d = Math.hypot(t.x - t.ox, t.y - t.oy);
      if (d > 44) {
        const a = Math.atan2(t.y - t.oy, t.x - t.ox);
        t.ox = t.x - Math.cos(a) * 44;
        t.oy = t.y - Math.sin(a) * 44;
      }
    },
    onPointerUp: (e: React.PointerEvent) => {
      if (e.pointerType !== "mouse" && touch.current?.id === e.pointerId) touch.current = null;
    },
    onPointerCancel: () => {
      touch.current = null;
    },
  };
  const blinkBtn = {
    onPointerDown: (e: React.PointerEvent) => {
      e.stopPropagation();
      e.preventDefault();
      blinkRef.current(e.timeStamp || performance.now());
    },
  };

  /* ---------------- the loop ---------------- */
  useEffect(() => {
    const cv = canRef.current;
    const stage = stageRef.current;
    if (!cv || !stage) return;
    let r: Renderer;
    try {
      r = new Renderer(cv);
    } catch {
      return;
    }
    ren.current = r;
    const size = () => {
      const b = stage.getBoundingClientRect();
      r.resize(b.width, b.height);
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(stage);
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    let hudAt = 0;
    let followAt = 0;
    let fcnt = 0;
    let fsum = 0;
    let ticked = -1;
    let meterBeat = -1;
    const prevX = new Float64Array(SEATS);
    const prevY = new Float64Array(SEATS);
    const prevA = new Float64Array(SEATS);
    const vis: VLead[] = (visRef.current = Array.from({ length: SEATS }, (_, i) => ({
      id: i, x: 0, y: 0, ang: 0, alive: false, out: true, shield: false, n: START_N, streak: 0, glow: 0, label: "", you: false, down: 0,
    })));
    const wantAim = (meV: VLead | undefined): number | null => {
      const k = keys.current;
      const dx = (k.has("ArrowRight") || k.has("KeyD") ? 1 : 0) - (k.has("ArrowLeft") || k.has("KeyA") ? 1 : 0);
      const dy = (k.has("ArrowDown") || k.has("KeyS") ? 1 : 0) - (k.has("ArrowUp") || k.has("KeyW") ? 1 : 0);
      if (dx || dy) return Math.atan2(dy, dx);
      const t = touch.current;
      if (t && Math.hypot(t.x - t.ox, t.y - t.oy) > 8) return Math.atan2(t.y - t.oy, t.x - t.ox);
      const m = mouse.current;
      if (m && meV) {
        const kx = (meV.x - r.cx) * r.zoom + r.w / 2;
        const ky = (meV.y - r.cy) * r.zoom + r.h / 2;
        if (Math.hypot(m.x - kx, m.y - ky) > 14) return Math.atan2(m.y - ky, m.x - kx);
      }
      return null;
    };
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      firstFrame.mark();
      const raw = (now - last) / 1000;
      const dt = Math.min(0.25, Math.max(0, raw));
      last = now;
      const play = phaseRef.current === "play";
      if (!r.lowQ && play) {
        fcnt++;
        fsum += raw;
        if (fcnt === 90) {
          if (fsum / fcnt > 0.026) {
            r.lowQ = true;
            size();
          }
          fcnt = 0;
          fsum = 0;
        }
      }
      const isOnline = modeRef.current !== "solo";
      const meId = ME.current;
      const a = play ? wantAim(meId >= 0 ? vis[meId] : undefined) : null;
      if (a !== null) aim.current = a;
      let wx = game.current.wx;
      let wy = game.current.wy;
      if (!isOnline) {
        const g = game.current;
        acc = Math.min(0.25, acc + dt);
        const aims: (number | null)[] = Array(SEATS).fill(null);
        const blinks: number[][] = Array.from({ length: SEATS }, () => []);
        if (meId >= 0) aims[meId] = aim.current;
        let first = true;
        while (acc >= STEP) {
          acc -= STEP;
          for (let i = 0; i < SEATS; i++) {
            const q = g.p[i];
            prevX[i] = q.x;
            prevY[i] = q.y;
            prevA[i] = q.ang;
          }
          if (first && meId >= 0 && pending.current.length) {
            blinks[meId] = pending.current;
            pending.current = [];
          }
          // positions of wild ones before this step (a song in it moves base ones somewhere new)
          step(g, aims, blinks, (i) => i === ME.current);
          if (first) blinks[meId >= 0 ? meId : 0] = [];
          first = false;
          const evs = takeEvents(g);
          if (evs.length) {
            // caught wild ones: where they were (the engine has already moved or emptied them)
            const pos = new Map<number, [number, number]>();
            for (const e of evs) if (e.k === "sing") for (const k of e.c) pos.set(k, [wildSeen.x[k], wildSeen.y[k]]);
            onEvents(evs, pos);
            if (meId >= 0) for (const e of evs) if (e.k === "sing" && e.v === meId) sung.current.add(Math.round(e.t / BEAT_S));
          }
          wildSeen.x.set(g.wx);
          wildSeen.y.set(g.wy);
        }
        takeWild(g);
        clock.current = { g: g.t + acc, p: now, on: true };
        const al = acc / STEP;
        g.p.forEach((p, i) => {
          const v = vis[i];
          const near = Math.abs(p.x - prevX[i]) < 60 && Math.abs(p.y - prevY[i]) < 60;
          v.x = near ? prevX[i] + (p.x - prevX[i]) * al : p.x;
          v.y = near ? prevY[i] + (p.y - prevY[i]) * al : p.y;
          v.ang = near ? lerpAng(prevA[i], p.ang, al) : p.ang;
          v.alive = p.alive;
          v.out = p.out;
          v.shield = p.shield > 0;
          v.n = p.n;
          v.streak = p.streak;
          v.glow = p.glow;
          v.you = i === meId;
          v.down = p.alive ? 0 : p.down;
          v.label = labelOf(i);
        });
      } else if (haveGarden.current && snaps.current.length) {
        wx = netWx.current;
        wy = netWy.current;
        const sn = snaps.current;
        const ck = clk.current;
        const wantDly = clamp(1000 / LIVE_HZ + ck.late + 10, 40, 250);
        ck.dly += (wantDly - ck.dly) * (wantDly > ck.dly ? 0.15 : 0.01);
        if (!Number.isFinite(ck.offS)) ck.offS = ck.off;
        ck.offS += (ck.off - ck.offS) * 0.05;
        // the garden's clock here = the table's, as quickly as it reaches this screen
        clock.current = { g: (now - ck.offS) / 1000, p: now, on: true };
        const at = now - ck.offS - ck.dly;
        // others' songs whose moment has come
        if (later.current.length) {
          const due = later.current.filter((q) => q.at <= at);
          if (due.length) {
            later.current = later.current.filter((q) => q.at > at && q.at > at - 3000);
            due.forEach((q) => q.fn());
          }
        }
        let i = sn.length - 1;
        while (i > 0 && sn[i - 1].at > at) i--;
        const b = sn[i];
        const pa = sn[Math.max(0, i - 1)];
        const span = b.at - pa.at;
        const k = span <= 0 ? 1 : clamp((at - pa.at) / span, 0, 1 + EXTRA_MS / span);
        const newest = sn[sn.length - 1].rows;
        for (let j = 0; j < SEATS; j++) {
          const q = b.rows[j];
          const p0 = pa.rows[j] ?? q;
          const nw = newest[j] ?? q;
          const v = vis[j];
          const wasAlive = v.alive;
          const alive = !!(q[3] & 1) && !!(nw[3] & 1);
          const jump = Math.hypot(q[0] - p0[0], q[1] - p0[1]) > 80 || !(p0[3] & 1);
          v.alive = alive;
          v.out = !!(q[3] & 4);
          v.shield = !!(q[3] & 8);
          v.glow = (q[3] >> 4) & 7;
          // sizes and streaks as they are now (a steal shows at once)
          v.n = nw[4];
          v.streak = nw[5];
          chase(v, q, p0, k, span, dt, jump || !wasAlive, speedOf(nw[4]));
          v.ang = jump ? q[2] / 100 : lerpAng(p0[2] / 100, q[2] / 100, Math.min(1, k));
          v.you = j === meId;
          v.label = labelOf(j);
          if (!v.alive && !v.out) {
            if (wasAlive) netDown.current[j] = 0;
            netDown.current[j] += dt;
            v.down = netDown.current[j];
          } else v.down = 0;
          if (j === meId && alive) {
            const m = me.current;
            if (m.on) {
              const want = aim.current ?? m.ang;
              const da = angDiff(want, m.ang);
              // kept within one turn (−π..π) so it never winds up
              m.ang = angDiff(m.ang + clamp(da, -TURN * dt, TURN * dt), 0);
              const ez = 1 - Math.exp(-dt * 10);
              // half the character's own speed for small differences (a bigger push looks like a jump forward), up to 2.5× for big
              // ones (a late network can leave the table well apart from this page): a quick slide, never a teleport
              const spd = speedOf(v.n);
              const cap = (spd * (0.5 + Math.min(2, Math.hypot(m.cx, m.cy) / 60)) * dt) / Math.max(1e-6, Math.hypot(m.cx, m.cy) * ez);
              const ex = m.cx * ez * Math.min(1, cap);
              const ey = m.cy * ez * Math.min(1, cap);
              m.cx -= ex;
              m.cy -= ey;
              for (const h of m.hist) {
                h.x += ex;
                h.y += ey;
              }
              m.x += Math.cos(m.ang) * spd * dt + ex;
              m.y += Math.sin(m.ang) * spd * dt + ey;
              const d = Math.hypot(m.x, m.y);
              const GR = gardenRef.current;
              if (d > GR) {
                m.x *= GR / d;
                m.y *= GR / d;
              }
              remember(m, now);
              v.x = m.x;
              v.y = m.y;
              v.ang = m.ang;
            }
          }
        }
        if (pendW.current.size)
          pendW.current.forEach((q, kk) => {
            if (now - q.t > GUESS_MS) {
              // the table never took it from here: put it back
              pendW.current.delete(kk);
              if (Number.isNaN(netWx.current[kk])) {
                netWx.current[kk] = q.x;
                netWy.current[kk] = q.y;
              }
            }
          });
        // the heading this page is actually flying, not where the pointer is: the table turns toward the pointer at its own pace
        // and, with the pointer close to straight behind, could turn the other way round (circling made the two paths split and
        // your character lurch or snap to the table's)
        const mh = me.current;
        // plus a short lead the way it is still turning (at most LEAD_S of turning): sent bare, the table stopped turning whenever
        // the next message was late and flew straight, so a circle drifted apart from this page's and you were pulled sideways
        const want = aim.current === null ? null : mh.on ? angDiff(mh.ang + clamp(angDiff(aim.current, mh.ang), -TURN * LEAD_S, TURN * LEAD_S), 0) : aim.current;
        const sv = sent.current;
        if (play && want !== null && (Math.abs(angDiff(want, sv.a)) > 0.03 || now - sv.at > 400) && now - sv.at > 1000 / LIVE_HZ) {
          sv.a = want;
          sv.at = now;
          sendRef.current({ t: "live", d: { k: "a", a: Math.round(want * 1000) / 1000 } });
        }
      }
      // the beat: ticks scheduled a little ahead, the meter moved on
      const gNow = clock.current.on ? clock.current.g + (now - clock.current.p) / 1000 : now / 1000;
      const lastBeat = Math.floor(gNow / BEAT_S);
      if (play) {
        const next = lastBeat + 1;
        if (next > ticked && next * BEAT_S - gNow < 0.25) {
          ticked = next;
          choirSfx.tick(next);
        }
        if (lastBeat !== meterBeat) {
          meterBeat = lastBeat;
          const start = Math.floor(lastBeat / 8) * 8;
          setMeter({ beat: lastBeat - start, sung: Array.from({ length: 8 }, (_, i) => sung.current.has(start + i)) });
          if (sung.current.size > 64) for (const b of [...sung.current]) if (b < lastBeat - 16) sung.current.delete(b);
        }
      }
      let fol = vis[meId >= 0 ? meId : follow.current];
      if (meId < 0 && (now - followAt > 9000 || !fol.alive)) {
        followAt = now;
        const alive = vis.filter((v) => v.alive);
        if (alive.length) follow.current = alive[Math.floor(Math.random() * alive.length)].id;
        fol = vis[follow.current];
      }
      const meV = meId >= 0 ? vis[meId] : undefined;
      r.draw(vis, wx, wy, { T: now / 1000, say: said, dt, follow: fol, play, n: meV?.n ?? fol.n, beat: gNow - lastBeat * BEAT_S });
      if (play && now - hudAt > 220) {
        hudAt = now;
        const up = vis.filter((v) => v.alive);
        const ord = [...up].sort((p, q) => q.n - p.n);
        const narrow = stage.clientWidth < 640;
        const top = ord.slice(0, narrow ? 3 : 5);
        if (meV?.alive && !top.includes(meV)) top.push(meV);
        const rank = meV ? ord.indexOf(meV) + 1 : 0;
        if (meV?.alive) {
          run.current.peak = Math.max(run.current.peak, meV.n);
          if (rank > 0 && rank < run.current.bestRank) {
            run.current.bestRank = rank;
            run.current.of = ord.length;
          }
          setMusicIntensity(Math.min(1, meV.n / 160));
        }
        const streak = isOnline ? Math.min(judge.current.streak, meV?.streak ?? 0) || judge.current.streak : meV?.streak ?? 0;
        const young = meV?.alive && performance.now() - run.current.born < COACH_MS && streak < COACH_UNTIL;
        setCoach(!!young);
        setHud({
          n: meV?.n ?? 0,
          rank: Math.max(1, rank),
          of: ord.length,
          streak,
          board: top.map((v) => ({ id: v.id, name: v.label, n: v.n, r: ord.indexOf(v) + 1, glow: v.glow, me: v.you })),
        });
        const mc = miniRef.current?.getContext("2d");
        if (mc && miniRef.current) r.mini(mc, miniRef.current.width, vis);
      }
    };
    /** The wild fireflies as the last step left them (a song moves the ones it caught, so their old spots come from here). */
    const wildSeen = { x: new Float64Array(W_MAX), y: new Float64Array(W_MAX) };
    wildSeen.x.set(game.current.wx);
    wildSeen.y.set(game.current.wy);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      r.dispose();
      ren.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // test hook: only when a test sets window.__GL_TEST__ before the page loads
  useEffect(() => {
    const w = window as unknown as { __GL_TEST__?: boolean; __choir?: () => unknown; __choirOut?: () => boolean };
    if (!w.__GL_TEST__) return;
    w.__choir = () => {
      const k = visRef.current[ME.current];
      const c = clock.current;
      const g = c.on ? c.g + (performance.now() - c.p) / 1000 : 0;
      return { phase: phaseRef.current, mode: modeRef.current, me: ME.current, n: k?.n ?? 0, alive: !!k?.alive, x: k?.x, y: k?.y, streak: k?.streak ?? 0, best: run.current.bestStreak, garden: g, beat: BEAT_S };
    };
    // offline only: a rival out-sings you with no choir left (the engine's own end, as if it had happened)
    w.__choirOut = () => {
      const g = game.current;
      const k = g.p[ME.current];
      if (modeRef.current !== "solo" || !k?.alive) return false;
      const by = g.p.find((p) => p.alive && p !== k);
      if (!by) return false;
      by.n += k.n;
      k.n = 0;
      k.alive = false;
      k.down = 0;
      g.ev.push({ k: "out", v: k.id, by: by.id, x: Math.round(k.x), y: Math.round(k.y), t: g.t });
      return true;
    };
  }, []);

  /* ---------------- screens ---------------- */
  const endSkin = useMemo(() => cozyEnd({ kicker: x.title }), [x.title]);
  const onlineOk = onlineMode(table, embedded, "online", o.online).length > 0;
  const live = isNet && table.phase === "live";
  const peek = useMenuPeek(phase === "play", toMenu);
  const [ctlOpen, setCtlOpen] = useState(false);
  const closeCtl = useCallback(() => setCtlOpen(false), []);

  const picker = (
    <div className={s.picker}>
      <div className={s.pickLabel}>{x.yourGlow}</div>
      <div className={s.swatches} role="radiogroup" aria-label={x.yourGlow}>
        {GLOWS.map((c, i) => (
          <button
            key={i}
            type="button"
            role="radio"
            aria-checked={glow === i}
            aria-label={x.glows[i]}
            className={s.swatch}
            data-on={glow === i || undefined}
            style={{ ["--g" as string]: c }}
            onClick={() => pickGlow(i)}
          />
        ))}
      </div>
    </div>
  );

  const startCard = (pk: PeekProps = {}) => (
    <CozyStart
      {...pk}
      locale={locale}
      kicker={best > 0 ? `${x.kicker} · ${x.best} ${best}` : x.kicker}
      title={x.title}
      blurb={x.tagline}
      hero={
        <div className={s.hero} aria-hidden="true" style={{ ["--g" as string]: GLOWS[glow] }}>
          {Array.from({ length: 9 }, (_, i) => (
            <i key={i} style={{ ["--i" as string]: i }} />
          ))}
          <b />
        </div>
      }
      extra={picker}
      cards={[
        ...(onlineOk ? [{ id: "race", icon: <Icon d={ICONS.users} />, title: x.party, sub: x.partySub, badge: "2–16", onClick: playOnline }] : []),
        { id: "controls", icon: <Icon d={KEYS_ICON} />, ...ioControlsCard(locale), onClick: () => setCtlOpen(true), stay: true },
      ]}
      onPlay={() => firstFrame.whenReady(play)}
      loading={firstFrame.loading}
    />
  );

  const findSteps: (string | null)[] =
    mode === "public" ? [x.stepRoom, !others ? null : x.stepPeople(others), x.stepGo] : [x.stepRoom, x.stepGo];
  const findingCard = (
    <div className={s.finding} role="status">
      <div className={s.flyer} aria-hidden="true" style={{ ["--g" as string]: GLOWS[glow] }}>
        <b />
      </div>
      <h2>{x.finding}</h2>
      <ul>
        {findSteps.map((t, i) => (
          <li key={i} data-on={(t !== null && i < steps + 1) || undefined}>
            {t ?? "…"}
          </li>
        ))}
      </ul>
    </div>
  );

  const playing = phase === "play" && (mode === "solo" || live);
  return (
    <RoomSlotsContext.Provider value={slots}>
    <GameShell
      locale={locale}
      scene="fireflychoir"
      modes={[{ id: mode, label: online ? x.party : x.title }]}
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
      end={end}
      endSkin={endSkin}
      help={x.help}
      lesson={lesson}
      overlay={online && phase === "play" && table.phase !== "live" ? <OnlineOverlay table={table} locale={locale} game="fireflychoir" intro={x.onlineIntro} look={cz.online} /> : undefined}
      teach={
        playing && !end
          ? {
              onClick: () => {
                const h = x.hints[Math.floor(Math.random() * x.hints.length)];
                say("think", h);
                setLesson(h);
              },
            }
          : null
      }
      together
    >
      <div {...ctl.rootProps} className={`${cz.root} ${s.frame}`}>
        <CozyBar
          locale={locale}
          slot={isNet && table.phase === "live" && tview ? setTools : undefined}
          title={x.title}
          mode={playing && online ? x.party : undefined}
          onMenu={phase === "play" ? peek.open : undefined}
          ctl={ctl}
          track={x.title}
          stats={
            playing ? (
              <>
                <CozyStat label={x.choir} value={String(hud.n)} />
                <CozyStat label={x.rank} value={`#${hud.rank}`} />
                <CozyStat label={x.inTime} value={`×${hud.streak}`} />
              </>
            ) : undefined
          }
        />
        {peek.on && <CozyPeek>{startCard(peek.props)}</CozyPeek>}
        {ctlOpen && <IoControls locale={locale} game="fireflychoir" onClose={closeCtl} />}
        <div className={`${cz.body} ${s.field}`}>
          <div className={s.stage} ref={stageRef} {...pointer} data-play={playing || undefined}>
            <canvas ref={canRef} className={s.garden} role="img" aria-label={x.title} />
            {playing && (
              <>
                <div className={s.board} aria-label={x.board}>
                  <div className={s.boardHead}>{x.board}</div>
                  <ol>
                    {hud.board.map((b) => (
                      <li key={b.id} data-me={b.me || undefined}>
                        <span className={s.bRank}>{b.r}</span>
                        <i style={{ background: GLOWS[b.glow], boxShadow: `0 0 8px ${GLOWS[b.glow]}` }} />
                        <span className={s.bName}>{b.name}</span>
                        <span className={s.bN}>{b.n}</span>
                      </li>
                    ))}
                  </ol>
                </div>
                <canvas ref={miniRef} className={s.mini} width={132} height={132} aria-hidden="true" />
                <div className={s.feed} aria-live="polite">
                  {feed.map((f) => (
                    <div key={f.id}>{f.s}</div>
                  ))}
                </div>
                {coach && (
                  <div className={s.coach} aria-hidden="true">
                    {x.hopsStart}
                  </div>
                )}
                <div className={s.meter} aria-hidden="true">
                  <div className={s.dots}>
                    {meter.sung.map((on, i) => (
                      <span key={i} data-now={i === meter.beat || undefined} data-sung={on || undefined} data-past={i < meter.beat || undefined} />
                    ))}
                  </div>
                  <span className={s.meterTip}>{x.meter}</span>
                </div>
                {coarse && (
                  <button type="button" className={s.blink} data-on={pressed || undefined} {...blinkBtn} aria-label={x.blink} style={{ ["--g" as string]: GLOWS[glow] }}>
                    <span>{x.blink}</span>
                  </button>
                )}
                <p className={s.tip}>{coarse ? x.touchTip : x.keysTip}</p>
              </>
            )}
            {phase === "menu" && (
              <div className={s.over}>
                <div className={s.card}>
                  <div className={s.cardIn}>{startCard()}</div>
                </div>
              </div>
            )}
            {phase === "finding" && <div className={s.over}>{findingCard}</div>}
          </div>
          {isNet && table.phase === "live" && <aside ref={setChat} className={`${io.side} ${s.chatSide}`} />}
        </div>
      </div>
      {isNet && table.phase === "live" && tview && <IoTalk table={table} locale={locale} quick={quick} colors={GLOWS.flatMap((c) => [c, c])} bg="#111a31" />}
    </GameShell>
    </RoomSlotsContext.Provider>
  );
}
