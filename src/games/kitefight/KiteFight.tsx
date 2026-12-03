"use client";

import { chase, EXTRA_MS, predictStats, reconcile, remember } from "../shared/predict";
import { IoControls, ioControlsCard, KEYS_ICON } from "../shared/IoControls";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useFirstFrame } from "../shared/firstFrame";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard } from "../shared/GameShell";
import { CozyBar, CozyStart, CozyStat, cozyEnd, cz, Icon, ICONS, useCozy, useMenuPeek, CozyPeek, type PeekProps } from "../shared/cozy/Cozy";
import type { Mood } from "../shared/Mascot";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, unlock } from "../shared/sfx";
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
import { BOOST, EAT_R, HEAD_R, M, MIN_LEN, NECK, newGame, R, respawn, SEATS, SEG, SP_MAX, SPEED, START_LEN, step, STEP, stringOf, takeEvents, takeSpools, TUMBLE_S, TURN, type Ev, type Game } from "./engine";
import { LIVE_HZ, type KiteRow, type KiteSnap } from "./live";
import { botNames } from "./names";
import { easyRoom, hopsSeatName } from "../shared/hopsRoom";
import { Renderer, type VKite } from "./render";
import { kiteSprite, PAINTS, type Shape } from "./art/kite";
import { kiteSfx } from "./audio";
import { kiteStrings } from "./strings";
import s from "./kitefight.module.css";

/**
 * Kite Fight: an io kite-fighting game for 16 in squads of two (Ahrefs 23 Nov 2026: BR "jogo de pipa" 3.3K KD 0, the only
 * market whose kite term passes 900; the game exists nowhere else as an io game, so it was built anyway, Shoaib 23 Nov 2026).
 * Look B "Above the Clouds" (golden hour over a sea of clouds). Play drops you into a sky that is already going, Hops' kites in
 * every other seat under ordinary names; a party room seats friends and marks Hops' seats " · bot". Endless: you fly until
 * someone crosses your gold neck, then the end card.
 */
/** solo: Hops' sky in this browser (no table server); public: a drop-in sky near you; online: a party room of friends. */
type Mode = "solo" | "public" | "online";
type Phase = "menu" | "finding" | "play";
/** A snapshot at the table's time (ms). */
type Snap = { at: number; rows: KiteRow[] };
/** Your own kite online: predicted here (see Goo Squad's `Me` for the matching of rows by place and time). */
type Me = { x: number; y: number; ang: number; on: boolean; hist: { x: number; y: number; t: number }[]; cx: number; cy: number };
/** Online Play again: until the table shows your kite up again (or this long), rows still saying "cut" are old news. */
const BACK_MS = 4000;
/** A spool or a cut seen first on this screen waits this long for the table to agree. */
const GUESS_MS = 750;
/** Squared distance between two segments (they cross = 0). */
const segD2 = (ax: number, ay: number, bx: number, by: number, cx: number, cy: number, dx: number, dy: number) => {
  const pt = (px: number, py: number, x0: number, y0: number, x1: number, y1: number) => {
    const vx = x1 - x0;
    const vy = y1 - y0;
    const l = vx * vx + vy * vy;
    const t = l ? Math.max(0, Math.min(1, ((px - x0) * vx + (py - y0) * vy) / l)) : 0;
    return (px - x0 - vx * t) ** 2 + (py - y0 - vy * t) ** 2;
  };
  const cr = (ox: number, oy: number, px: number, py: number, qx: number, qy: number) => (px - ox) * (qy - oy) - (py - oy) * (qx - ox);
  if (cr(ax, ay, bx, by, cx, cy) * cr(ax, ay, bx, by, dx, dy) < 0 && cr(cx, cy, dx, dy, ax, ay) * cr(cx, cy, dx, dy, bx, by) < 0) return 0;
  return Math.min(pt(ax, ay, cx, cy, dx, dy), pt(bx, by, cx, cy, dx, dy), pt(cx, cy, ax, ay, bx, by), pt(dx, dy, ax, ay, bx, by));
};
/** How far ahead (s of turning) the heading sent to the table leads the one on screen. */
const LEAD_S = 0.15;
/** a − b as the shortest turn, −π..π, for any a and b (`% ` keeps the sign, so the old `(a − b + 3π) % 2π` broke once a heading had
 *  wound past a full turn or two: the kite or blob then turned the wrong way round and wouldn't follow the pointer). */
const angDiff = (a: number, b: number) => ((((a - b + Math.PI) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)) - Math.PI;
const freshMe = (): Me => ({ x: 0, y: 0, ang: 0, on: false, hist: [], cx: 0, cy: 0 });

const FONTS = "/fonts/kitefight.css";
const BEST = "gl-kitefight-best";
const LOOK = "gl-kitefight-look";
const SHAPES: Shape[] = ["diamond", "fighter", "hexagon"];
const fmt = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;
const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
const metres = (u: number) => Math.round(u / M);
const lerpAng = (a: number, b: number, k: number) => a + angDiff(b, a) * k;

function loadNum(key: string) {
  try {
    return Number(localStorage.getItem(key)) || 0;
  } catch {
    return 0;
  }
}
function loadLook(): { s: number; p: number } {
  try {
    const v = JSON.parse(localStorage.getItem(LOOK) || "null");
    if (v && Number.isInteger(v.s) && Number.isInteger(v.p)) return { s: clamp(v.s, 0, 2), p: clamp(v.p, 0, 7) };
  } catch {
    /* storage unavailable */
  }
  return { s: 0, p: 0 };
}

/** A kite drawn with the game's own sprite, for the start card. */
function KitePic({ shape, paint, size }: { shape: number; paint: number; size: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const px = Math.round(size * dpr);
    cv.width = cv.height = px;
    const c = cv.getContext("2d");
    if (!c) return;
    const sp = kiteSprite(SHAPES[shape], paint, px * 0.78);
    c.clearRect(0, 0, px, px);
    c.drawImage(sp.img as CanvasImageSource, px / 2 - sp.half, px / 2 - sp.half);
  }, [shape, paint, size]);
  return <canvas ref={ref} style={{ width: size, height: size }} aria-hidden="true" />;
}

/** A string rebuilt from where a kite has been (online): points every SEG, cut to its length from the far end. */
function extend(str: number[], x: number, y: number, len: number) {
  const n = str.length;
  if (n < 2 || Math.hypot(x - str[n - 2], y - str[n - 1]) >= SEG) str.push(x, y);
  let total = 0;
  for (let i = 2; i < str.length; i += 2) total += Math.hypot(str[i] - str[i - 2], str[i + 1] - str[i - 1]);
  total += Math.hypot(x - str[str.length - 2], y - str[str.length - 1]);
  let cut = 0;
  while (str.length - cut > 4) {
    const sl = Math.hypot(str[cut + 2] - str[cut], str[cut + 3] - str[cut + 1]);
    if (total - sl < len) break;
    total -= sl;
    cut += 2;
  }
  if (cut) str.splice(0, cut);
}
function straight(x: number, y: number, ang: number, len: number) {
  const out: number[] = [];
  for (let i = Math.floor(len / SEG); i >= 1; i--) out.push(x - Math.cos(ang) * i * SEG, y - Math.sin(ang) * i * SEG);
  return out;
}

export function KiteFight({ locale }: { locale: Locale }) {
  const x = kiteStrings(locale);
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const ctl = useCozy();
  const [mode, setMode] = useState<Mode>("solo");
  const [phase, setPhase] = useState<Phase>("menu");
  const firstFrame = useFirstFrame("kitefight");
  const [steps, setSteps] = useState(0);
  const [mood, setMood] = useState<Mood>("happy");
  const [quip, setQuip] = useState(x.hopsStart);
  const [lesson, setLesson] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [best, setBest] = useState(0);
  const [look, setLook] = useState({ s: 0, p: 0 });
  const [coarse, setCoarse] = useState(false);
  const [pulling, setPulling] = useState(false);
  const [hud, setHud] = useState({ len: 0, rank: 1, of: 1, cuts: 0, board: [] as { id: number; name: string; m: number; r: number; paint: number; me: boolean }[] });
  const [feed, setFeed] = useState<{ id: number; s: string }[]>([]);
  const stageRef = useRef<HTMLDivElement>(null);
  const canRef = useRef<HTMLCanvasElement>(null);
  const miniRef = useRef<HTMLCanvasElement>(null);
  const ren = useRef<Renderer | null>(null);
  const skyRef = useRef(R);
  const game = useRef<Game>(newGame((Math.random() * 2 ** 31) | 0, Array(SEATS).fill(true)));
  const names = useRef<string[]>(botNames(Math.random, SEATS));
  const ME = useRef(-1);
  const modeRef = useRef<Mode>("solo");
  /** This "solo" room is a game with no internet (Hops' room at Easy, practice), not the room behind the start card. */
  const hopsRoom = useRef(false);
  const phaseRef = useRef<Phase>("menu");
  const lookRef = useRef(look);
  lookRef.current = look;
  const follow = useRef(Math.floor(Math.random() * SEATS));
  const aim = useRef<number | null>(null);
  const keys = useRef(new Set<string>());
  const pull = useRef({ key: false, mouse: false, btn: false });
  const mouse = useRef<{ x: number; y: number } | null>(null);
  const touch = useRef<{ ox: number; oy: number; x: number; y: number } | null>(null);
  const run = useRef({ born: 0, cuts: 0, peak: 0, bestRank: 99, by: "", reported: false, of: 1 });
  const feedId = useRef(0);
  // online
  const snaps = useRef<Snap[]>([]);
  const me = useRef<Me>(freshMe());
  const lag = useRef(140);
  /** The table's clock as seen here: see onSnap. */
  const clk = useRef({ off: NaN, late: 0, last: 0, lates: [] as number[], dly: 80, offS: NaN });
  const backAt = useRef(0);
  const backSent = useRef(0);
  /** Each run's token: a timer from an earlier run (a cut's end card) never fires into a new one. */
  const runTok = useRef(0);
  /** Spools reeled in on this screen before the table said so: index → where it was and when. */
  const pendSp = useRef(new Map<number, { x: number; y: number; t: number }>());
  /** When this screen last saw your kite run through each string (the table's cut/chop then makes no second sound). */
  const guessed = useRef<number[]>(Array(SEATS).fill(-1e9));
  const sent = useRef({ a: 9, b: 0, at: 0 });
  const haveSky = useRef(false);
  const [skyReady, setSkyReady] = useState(false);
  const netSx = useRef(new Float64Array(SP_MAX).fill(NaN));
  const netSy = useRef(new Float64Array(SP_MAX).fill(NaN));
  const netStr = useRef<number[][]>(Array.from({ length: SEATS }, () => []));
  const netDown = useRef<number[]>(Array(SEATS).fill(0));
  const askedFull = useRef(0);
  const roomTries = useRef(0);
  const outRef = useRef<() => void>(() => undefined);
  const visRef = useRef<VKite[]>([]);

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
    setLook(loadLook());
    const mq = window.matchMedia("(pointer: coarse)");
    const on = () => setCoarse(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const pickLook = (n: { s: number; p: number }) => {
    setLook(n);
    try {
      localStorage.setItem(LOOK, JSON.stringify(n));
    } catch {
      /* storage unavailable */
    }
  };

  /* ---------------- online ---------------- */
  const online = mode === "online";
  const isNet = mode !== "solo";
  const onSnap = useRef<(d: KiteSnap) => void>(() => undefined);
  const onEmote = useRef<(seat: number, id: number) => void>(() => undefined);
  const { slots, setTools, setChat } = useSlotEls();
  const quick = ioQuick.kitefight[locale];
  const table = useTable({ game: "kitefight", locale, onLive: (d) => onSnap.current(d as KiteSnap), onEmote: (seat, id) => onEmote.current(seat, id) });
  const said = useIoSay(table, quick);
  const sendRef = useRef(table.send);
  sendRef.current = table.send;
  const round = useOnlineRound({
    table,
    locale,
    game: "kitefight",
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

  /** What a kite is called on screen: you; in a party room people by name and Hops' seats "name · bot"; elsewhere just names. */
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
    if (b && b.alive) ren.current?.pop(b.x, b.y - 60, text, PAINTS[b.paint].deep);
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
      if (n && n !== was[i]) toast(i === (tview.you ^ 1) ? x.mateJoined(n.slice(0, 14)) : x.joined(n.slice(0, 14)));
    });
  }, [tview, mode, table.phase, phase, toast, x]);

  /** Feed lines, sparks, pop-ups and sounds for what happened (both modes). */
  const onEvents = useCallback(
    (evs: Ev[]) => {
      const r = ren.current;
      const meId = ME.current;
      const play = phaseRef.current === "play";
      const mate = meId >= 0 ? meId ^ 1 : -1;
      for (const e of evs) {
        const seen = e.k !== "spawn" && e.by === meId && performance.now() - guessed.current[e.v] < GUESS_MS + 300;
        if (e.k === "cut") {
          if (!seen) r?.burst(e.x, e.y, "cut", PAINTS[visRef.current[e.v]?.paint ?? 0].base);
          if (!play) continue;
          if (e.v === meId) {
            kiteSfx.lost();
            haptic([40, 40, 60]);
            r?.bump(0.9);
            run.current.by = labelOf(e.by);
            say("nervous", x.hopsCut);
            toast(x.fCutYou(labelOf(e.by)));
            const tok = runTok.current;
            setTimeout(() => {
              if (tok === runTok.current) outRef.current();
            }, Math.round(TUMBLE_S * 600));
          } else if (e.by === meId) {
            run.current.cuts++;
            if (!seen) kiteSfx.cut();
            haptic(30);
            const k = visRef.current[meId];
            if (k) r?.pop(k.x, k.y - 60, `+${e.gain} m`, "#c0392b");
            toast(x.fYouCut(labelOf(e.v), e.gain));
            say("win", x.hopsBig);
          } else if (e.v === mate || e.by === mate) toast(x.fCut(labelOf(e.by), labelOf(e.v)));
        } else if (e.k === "chop") {
          if (!seen) r?.burst(e.x, e.y, "chop");
          if (!play) continue;
          if (e.v === meId) {
            kiteSfx.chop();
            toast(x.fChopYou(labelOf(e.by), e.m));
          } else if (e.by === meId) {
            if (!seen) kiteSfx.chop();
            r?.pop(e.x, e.y - 20, x.pSnip, "#7a4a2a");
            toast(x.fYouChop(labelOf(e.v), e.m));
          }
        } else if (e.k === "spawn" && e.v === meId && play) kiteSfx.launch();
      }
    },
    [labelOf, say, toast, x],
  );

  onSnap.current = (d) => {
    if (!d || d.k !== "s" || modeRef.current === "solo") return;
    // the sky's size at this table (a party room without bots flies in a smaller one)
    skyRef.current = R * (d.z ?? 1);
    if (ren.current) ren.current.sr = skyRef.current;
    if (!d.f && !haveSky.current) {
      const t = performance.now();
      if (t - askedFull.current > 1000) {
        askedFull.current = t;
        sendRef.current({ t: "live", d: { k: "full" } });
      }
      return;
    }
    const now = performance.now();
    const sx = netSx.current;
    const sy = netSy.current;
    if (d.f) {
      pendSp.current.clear();
      sx.fill(NaN);
      sy.fill(NaN);
      for (let i = 0; i < (d.sp?.length ?? 0); i += 3) {
        sx[d.sp![i]] = d.sp![i + 1];
        sy[d.sp![i]] = d.sp![i + 2];
      }
      netStr.current = d.f.map((f) => f.slice(0, Math.max(0, f.length - 2)));
      haveSky.current = true;
      setSkyReady(true);
      snaps.current = [];
    } else if (d.c) {
      for (let i = 0; i < d.c.length; i += 3) {
        const k = d.c[i];
        // the table has its word on this spool: a guess here is settled either way
        pendSp.current.delete(k);
        if (d.c[i + 1] > 1e8) {
          // reeled in: a little sparkle where it was (only if someone was near it, i.e. not a dropped spool fading)
          if (!Number.isNaN(sx[k])) {
            const near = d.p.some((r) => r[3] & 1 && Math.hypot(r[0] - sx[k], r[1] - sy[k]) < 60);
            if (near) {
              ren.current?.burst(sx[k], sy[k], "eat", "#fff1c8");
              if (Math.hypot(d.p[seatRef.current]?.[0] - sx[k], d.p[seatRef.current]?.[1] - sy[k]) < 60 && phaseRef.current === "play") kiteSfx.reel();
            }
          }
          sx[k] = NaN;
          sy[k] = NaN;
        } else {
          sx[k] = d.c[i + 1];
          sy[k] = d.c[i + 2];
        }
      }
    }
    // place each snapshot on the table's own clock (its `t`), not on when it happened to arrive: arrival jitter made other
    // kites stop and lurch. `clk.off` = the quickest arrival seen (local ms − table ms), `clk.lates` = how late each of the
    // last 3 s of snapshots came; the latest of them sets how far behind others are drawn (a delay that fell back too soon
    // after a late burst ran past the newest snapshot: kites froze for a few frames, then jumped).
    const tt = d.t * 1000;
    const ck = clk.current;
    const o = now - tt;
    const stale = Number.isFinite(ck.off) && tt <= ck.last && tt > ck.last - 2000;
    if (!stale && (!Number.isFinite(ck.off) || tt < ck.last || o < ck.off - 1000 || o > ck.off + 2000)) {
      // first snapshot, a new room (the table's clock starts again), or the clocks jumped: start over
      ck.off = o;
      ck.offS = o;
      ck.lates = [];
      snaps.current = [];
    } else if (o < ck.off) ck.off = o;
    else ck.off += (o - ck.off) * 0.002;
    if (!stale) {
      ck.lates.push(o - ck.off);
      if (ck.lates.length > LIVE_HZ * 3) ck.lates.shift();
      ck.late = Math.max(...ck.lates);
      ck.last = tt;
    }
    // kept on the table's time: `off` moves when a quicker arrival shows up, and adding it here had put newer snapshots
    // before older ones (the kites then held still for a few frames)
    // a repeated or out-of-order snapshot is left out of the timeline (it used to empty it)
    if (!stale) {
      snaps.current.push({ at: tt, rows: d.p });
      if (snaps.current.length > 12) snaps.current.shift();
    }
    // your own kite: predicted here, eased onto the table's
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
    }
    if (d.e?.length) onEvents(d.e);
    // after Play again, rows still saying "cut" were sent before the table put you back: wait for your kite (resent below)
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

  /* ---------------- the skies ---------------- */
  const freshRun = () => {
    run.current = { born: performance.now(), cuts: 0, peak: START_LEN, bestRank: 99, by: "", reported: false, of: 1 };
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
    haveSky.current = false;
    setSkyReady(false);
    snaps.current = [];
    me.current = freshMe();
    skyRef.current = R;
    if (ren.current) ren.current.sr = R;
    ME.current = -1;
    netSx.current.fill(NaN);
    netSy.current.fill(NaN);
    netStr.current = Array.from({ length: SEATS }, () => []);
  };

  /** Hops' sky right here (no table server: embeds, or tables unavailable), with you in one squad's seat. */
  const playSolo = () => {
    unlock();
    hopsRoom.current = true;
    easyRoom(game.current);
    if (modeRef.current !== "solo") table.leave();
    setMode("solo");
    skyRef.current = R;
    if (ren.current) ren.current.sr = R;
    modeRef.current = "solo";
    const g = game.current;
    const id = Math.floor(Math.random() * SEATS);
    ME.current = -1;
    setSteps(0);
    setPhase("finding");
    const timers = [1, 2].map((k) => setTimeout(() => setSteps(k), 420 * k));
    timers.push(
      setTimeout(() => {
        const p = g.p[id];
        p.bot = false;
        p.alive = false;
        p.out = true;
        respawn(g, p);
        p.shape = lookRef.current.s;
        p.paint = lookRef.current.p;
        ME.current = id;
        follow.current = id;
        aim.current = null;
        freshRun();
        setPhase("play");
        say("happy", x.hopsStart);
      }, 1300),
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
      sendRef.current({ t: "live", d: { k: "look", s: lookRef.current.s, p: lookRef.current.p } });
      sendRef.current({ t: "live", d: { k: "back" } });
      backAt.current = backSent.current = performance.now();
    } else {
      const p = game.current.p[ME.current];
      if (p) {
        p.shape = lookRef.current.s;
        p.paint = lookRef.current.p;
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

  // a public sky: once the table has seated us and sent the sky, the finding card lets go
  useEffect(() => {
    if (mode !== "public" || phase !== "finding" || table.phase !== "live" || !skyReady) return;
    setSteps(3);
    sendRef.current({ t: "live", d: { k: "look", s: lookRef.current.s, p: lookRef.current.p } });
    const t = setTimeout(() => {
      follow.current = seatRef.current;
      aim.current = null;
      freshRun();
      setPhase("play");
      say("happy", x.hopsStart);
    }, 800);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, phase, table.phase, skyReady]);
  // a party room: your look goes to the table once you're seated
  useEffect(() => {
    if (mode === "online" && table.phase === "live" && skyReady) sendRef.current({ t: "live", d: { k: "look", s: lookRef.current.s, p: lookRef.current.p } });
  }, [mode, table.phase, skyReady]);
  useEffect(() => {
    if (phase !== "finding" || mode !== "public") return;
    setSteps(others === null ? 0 : skyReady ? 2 : 1);
  }, [phase, mode, others, skyReady]);
  useEffect(() => {
    if (mode !== "public" || !table.problem) return;
    if (table.problem === "full" && roomTries.current < 3) {
      roomTries.current++;
      void table.room();
    } else if (phase === "finding") playSolo();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table.problem, mode]);

  /** Cut: the end card (the run is recorded once). */
  outRef.current = () => {
    const rr = run.current;
    if (rr.reported) return;
    rr.reported = true;
    const secs = Math.round((performance.now() - rr.born) / 1000);
    const peakM = metres(rr.peak);
    const prev = loadNum(BEST);
    const bestM = Math.max(prev, peakM);
    setBest(bestM);
    try {
      localStorage.setItem(BEST, String(bestM));
    } catch {
      /* storage unavailable */
    }
    const p = profile ?? loadProfile();
    const res = recordGame(p, { won: rr.cuts > 0 || peakM >= 80, score: peakM, difficulty: "kitefight-solo", secs, practice: modeRef.current === "solo" });
    setProfile(loadProfile());
    setEnd({
      result: "lost",
      title: x.endTitle,
      body: rr.by ? x.endBody(rr.by) : x.endTitle,
      cells: [
        { label: x.longest, value: `${peakM} m` },
        { label: x.kitesCut, value: String(rr.cuts) },
        { label: x.inSky, value: fmt(secs) },
        { label: x.topPlace, value: rr.bestRank < 99 ? `#${rr.bestRank} ${x.of(rr.of)}` : "–" },
      ],
      xp: res?.xpGained ?? 0,
      hats: res?.newHats ?? [],
      leveled: res?.leveledUp ?? false,
      newBest: peakM > prev && prev > 0,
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
      if (e.code === "Space" || e.code === "ShiftLeft" || e.code === "ShiftRight") {
        e.preventDefault();
        pull.current.key = true;
        return;
      }
      if (!/^(Arrow(Up|Down|Left|Right)|Key[WASD])$/.test(e.code)) return;
      e.preventDefault();
      keys.current.add(e.code);
      mouse.current = null;
    };
    const up = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.code.startsWith("Shift")) pull.current.key = false;
      keys.current.delete(e.code);
    };
    const blur = () => {
      keys.current.clear();
      pull.current = { key: false, mouse: false, btn: false };
    };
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
        if (e.button === 0 && phaseRef.current === "play") pull.current.mouse = true;
        return;
      }
      try {
        (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
      } catch {
        /* a pointer that already ended */
      }
      touch.current = { ox: px, oy: py, x: px, y: py };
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
      if (!t) return;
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
      if (e.pointerType === "mouse") pull.current.mouse = false;
      else touch.current = null;
    },
    onPointerCancel: () => {
      touch.current = null;
      pull.current.mouse = false;
    },
  };
  const pullBtn = {
    onPointerDown: (e: React.PointerEvent) => {
      e.stopPropagation();
      try {
        (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
      } catch {
        /* ignore */
      }
      pull.current.btn = true;
      setPulling(true);
    },
    onPointerUp: (e: React.PointerEvent) => {
      e.stopPropagation();
      pull.current.btn = false;
      setPulling(false);
    },
    onPointerCancel: () => {
      pull.current.btn = false;
      setPulling(false);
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
    let wasPull = false;
    const prevX = new Float64Array(SEATS);
    const prevY = new Float64Array(SEATS);
    const prevA = new Float64Array(SEATS);
    const vis: VKite[] = (visRef.current = Array.from({ length: SEATS }, (_, i) => ({
      id: i, team: i >> 1, x: 0, y: 0, ang: 0, alive: false, out: true, boost: false, shield: false, len: START_LEN, shape: 0, paint: 0, label: "",
      you: false, mate: false, down: 0, str: [],
    })));
    const pullOn = () => pull.current.key || pull.current.mouse || pull.current.btn;
    let headX = NaN;
    let headY = NaN;
    let reelAt = 0;
    /** Online: spools your kite flies over and strings it runs through, shown here before the table's word arrives. */
    const guessHere = (mv: VKite, now: number) => {
      const x0 = Number.isNaN(headX) ? mv.x : headX;
      const y0 = Number.isNaN(headY) ? mv.y : headY;
      headX = mv.x;
      headY = mv.y;
      const nx = netSx.current;
      const ny = netSy.current;
      const er = EAT_R - 4;
      for (let k = 0; k < nx.length; k++) {
        const qx = nx[k];
        if (Number.isNaN(qx) || Math.abs(qx - mv.x) > er) continue;
        const qy = ny[k];
        if ((qx - mv.x) ** 2 + (qy - mv.y) ** 2 > er * er) continue;
        pendSp.current.set(k, { x: qx, y: qy, t: now });
        nx[k] = NaN;
        ny[k] = NaN;
        ren.current?.burst(qx, qy, "eat", "#fff1c8");
        if (now - reelAt > 70) {
          reelAt = now;
          kiteSfx.reel();
        }
      }
      if (mv.shield) return;
      const hr = HEAD_R - 3;
      const mx = Math.min(x0, mv.x) - hr;
      const Mx = Math.max(x0, mv.x) + hr;
      const my = Math.min(y0, mv.y) - hr;
      const My = Math.max(y0, mv.y) + hr;
      for (const b of vis) {
        if (b.team === mv.team || !b.alive || b.shield || now - guessed.current[b.id] < GUESS_MS) continue;
        const str = b.str;
        const n = str.length >> 1;
        // walk from the kite's end (the neck first) back along the string
        let along = 0;
        for (let i = n - 1; i > 0; i--) {
          const ax = str[i * 2];
          const ay = str[i * 2 + 1];
          const bx = str[i * 2 - 2];
          const by = str[i * 2 - 1];
          along += Math.hypot(ax - bx, ay - by);
          if ((ax < mx && bx < mx) || (ax > Mx && bx > Mx) || (ay < my && by < my) || (ay > My && by > My)) continue;
          if (segD2(x0, y0, mv.x, mv.y, ax, ay, bx, by) < hr * hr) {
            guessed.current[b.id] = now;
            if (along <= NECK) {
              ren.current?.burst(ax, ay, "cut", PAINTS[b.paint].base);
              kiteSfx.cut();
            } else {
              ren.current?.burst(ax, ay, "chop");
              kiteSfx.chop();
            }
            break;
          }
        }
      }
    };
    const wantAim = (meV: VKite | undefined): number | null => {
      const k = keys.current;
      const dx = (k.has("ArrowRight") || k.has("KeyD") ? 1 : 0) - (k.has("ArrowLeft") || k.has("KeyA") ? 1 : 0);
      const dy = (k.has("ArrowDown") || k.has("KeyS") ? 1 : 0) - (k.has("ArrowUp") || k.has("KeyW") ? 1 : 0);
      if (dx || dy) return Math.atan2(dy, dx);
      const t = touch.current;
      if (t && Math.hypot(t.x - t.ox, t.y - t.oy) > 8) return Math.atan2(t.y - t.oy, t.x - t.ox);
      const m = mouse.current;
      if (m && meV) {
        // from your kite on screen to the pointer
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
      // the sim and your own kite move by the real time since the last frame (a 50 ms cap left a slow phone behind)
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
      const pl = play && pullOn();
      if (pl && !wasPull) kiteSfx.gust();
      wasPull = pl;
      let sx = game.current.sx;
      let sy = game.current.sy;
      if (!isOnline) {
        const g = game.current;
        acc = Math.min(0.25, acc + dt);
        const aims: (number | null)[] = Array(SEATS).fill(null);
        const pulls = Array(SEATS).fill(false);
        if (meId >= 0) {
          aims[meId] = aim.current;
          pulls[meId] = pl;
        }
        const before = meId >= 0 ? g.p[meId].len : 0;
        while (acc >= STEP) {
          acc -= STEP;
          // where every kite was before this step: frames are drawn between the last two steps (below)
          for (let i = 0; i < SEATS; i++) {
            const q = g.p[i];
            prevX[i] = q.x;
            prevY[i] = q.y;
            prevA[i] = q.ang;
          }
          step(g, aims, pulls, (i) => i === ME.current);
        }
        // the engine steps 60 times a second whatever the screen does; drawing straight from it showed a kite that stood still
        // one frame and jumped two steps the next (about 1 frame in 10). Draw each frame between the last two steps instead.
        const al = acc / STEP;
        const sp = takeSpools(g);
        for (let i = 0; i < sp.length; i += 3)
          if (sp[i + 1] > 1e8) {
            const mp = meId >= 0 ? g.p[meId] : null;
            if (mp?.alive && g.p[meId].len > before) kiteSfx.reel();
          }
        const evs = takeEvents(g);
        g.p.forEach((p, i) => {
          const v = vis[i];
          // a jump (launch, respawn) is drawn where it lands
          const near = Math.abs(p.x - prevX[i]) < 60 && Math.abs(p.y - prevY[i]) < 60;
          v.x = near ? prevX[i] + (p.x - prevX[i]) * al : p.x;
          v.y = near ? prevY[i] + (p.y - prevY[i]) * al : p.y;
          v.ang = near ? lerpAng(prevA[i], p.ang, al) : p.ang;
          v.alive = p.alive;
          v.out = p.out;
          v.boost = p.boost;
          v.shield = p.shield > 0;
          v.len = p.len;
          v.shape = p.shape;
          v.paint = p.paint;
          v.you = i === meId;
          v.mate = meId >= 0 && i === (meId ^ 1);
          v.down = p.alive ? 0 : p.down;
          v.label = labelOf(i);
          v.str = p.alive || !p.out ? stringOf(p) : [];
          if (p.alive && v.str.length >= 2) {
            // the string ends at the kite as drawn
            v.str[v.str.length - 2] = v.x;
            v.str[v.str.length - 1] = v.y;
          }
        });
        if (evs.length) onEvents(evs);
      } else if (haveSky.current && snaps.current.length) {
        sx = netSx.current;
        sy = netSy.current;
        // others drawn just as far behind as this connection's snapshot gaps and jitter need; you predicted at once
        const sn = snaps.current;
        // the delay moves smoothly (up fast, down slowly), so the timeline others are drawn on never jumps
        const ck = clk.current;
        const wantDly = clamp(1000 / LIVE_HZ + ck.late + 10, 40, 250);
        ck.dly += (wantDly - ck.dly) * (wantDly > ck.dly ? 0.15 : 0.01);
        if (!Number.isFinite(ck.offS)) ck.offS = ck.off;
        ck.offS += (ck.off - ck.offS) * 0.05;
        // the table time to draw others at
        const at = now - ck.offS - ck.dly;
        let i = sn.length - 1;
        while (i > 0 && sn[i - 1].at > at) i--;
        const b = sn[i];
        const pa = sn[Math.max(0, i - 1)];
        // past the newest snapshot (one came later than any lately) a kite flies on along its heading for up to EXTRA_MS rather
        // than stopping; when the late one lands, the difference is eased in (below), never snapped
        const span = b.at - pa.at;
        const k = span <= 0 ? 1 : clamp((at - pa.at) / span, 0, 1 + EXTRA_MS / span);
        for (let j = 0; j < SEATS; j++) {
          const q = b.rows[j];
          const p0 = pa.rows[j] ?? q;
          const newest = sn[sn.length - 1].rows[j] ?? q;
          const v = vis[j];
          const wasAlive = v.alive;
          // a cut shows the moment its snapshot arrives
          const alive = !!(q[3] & 1) && !!(newest[3] & 1);
          const jump = Math.hypot(q[0] - p0[0], q[1] - p0[1]) > 80 || !(p0[3] & 1);
          v.alive = alive;
          v.out = !!(q[3] & 4);
          v.boost = !!(q[3] & 2);
          v.shield = !!(q[3] & 8);
          v.shape = (q[3] >> 4) & 3;
          v.paint = (q[3] >> 6) & 7;
          v.len = p0[4] + (q[4] - p0[4]) * Math.min(1, k);
          chase(v, q, p0, k, span, dt, jump || !wasAlive, BOOST);
          v.ang = jump ? q[2] / 100 : lerpAng(p0[2] / 100, q[2] / 100, Math.min(1, k));
          v.you = j === meId;
          v.mate = meId >= 0 && j === (meId ^ 1);
          v.label = labelOf(j);
          if (j === meId && alive) {
            const m = me.current;
            if (m.on) {
              const want = aim.current ?? m.ang;
              const da = angDiff(want, m.ang);
              // kept within one turn (−π..π) so it never winds up
              m.ang = angDiff(m.ang + clamp(da, -TURN * dt, TURN * dt), 0);
              const ease = 1 - Math.exp(-dt * 10);
              // half the character's own speed for small differences (a bigger push looks like a jump forward), up to 2.5× for big
              // ones (a late network can leave the table well apart from this page): a quick slide, never a teleport
              const cap = (SPEED * (0.5 + Math.min(2, Math.hypot(m.cx, m.cy) / 60)) * dt) / Math.max(1e-6, Math.hypot(m.cx, m.cy) * ease);
              const ex = m.cx * ease * Math.min(1, cap);
              const ey = m.cy * ease * Math.min(1, cap);
              m.cx -= ex;
              m.cy -= ey;
              for (const h of m.hist) {
                h.x += ex;
                h.y += ey;
              }
              const spd = pl && v.len > MIN_LEN + M ? BOOST : SPEED;
              m.x += Math.cos(m.ang) * spd * dt + ex;
              m.y += Math.sin(m.ang) * spd * dt + ey;
              const d = Math.hypot(m.x, m.y);
              const SR = skyRef.current;
              if (d > SR) {
                m.x *= SR / d;
                m.y *= SR / d;
              }
              remember(m, now);
              v.x = m.x;
              v.y = m.y;
              v.ang = m.ang;
              v.boost = spd === BOOST;
            }
          }
          // the string: rebuilt from where the kite has been
          const str = netStr.current[j];
          if (!v.alive && !v.out) {
            if (wasAlive) netDown.current[j] = 0;
            netDown.current[j] += dt;
            v.down = netDown.current[j];
            // the tumbling kite drifts off; its string stays where it was
            v.str = str;
          } else if (v.out) {
            netStr.current[j] = [];
            v.str = [];
            v.down = 0;
          } else {
            v.down = 0;
            if (!wasAlive || str.length < 4 || Math.hypot(str[str.length - 2] - v.x, str[str.length - 1] - v.y) > 120) {
              if (!wasAlive || str.length < 4) netStr.current[j] = straight(v.x, v.y, v.ang, Math.min(v.len, START_LEN));
            }
            extend(netStr.current[j], v.x, v.y, v.len);
            v.str = netStr.current[j].concat(v.x, v.y);
          }
        }
        // what you reach shows at once; the table settles it a moment later
        const mv = meId >= 0 ? vis[meId] : null;
        if (play && mv && mv.alive && me.current.on) guessHere(mv, now);
        else headX = NaN;
        if (pendSp.current.size) {
          pendSp.current.forEach((q, k) => {
            if (now - q.t > GUESS_MS) {
              // the table never took it from here: put it back
              pendSp.current.delete(k);
              if (Number.isNaN(netSx.current[k])) {
                netSx.current[k] = q.x;
                netSy.current[k] = q.y;
              }
            }
          });
        }
        // where you're heading and whether you're pulling, a few times a second (and at once when it changes)
        // the heading this page is actually flying, not where the pointer is: the table turns toward the pointer at its own pace
        // and, with the pointer close to straight behind, could turn the other way round (circling made the two paths split and
        // your character lurch or snap to the table's)
        const mh = me.current;
        // plus a short lead the way it is still turning (at most LEAD_S of turning): sent bare, the table stopped turning whenever
        // the next message was late and flew straight, so a circle drifted apart from this page's and you were pulled sideways
        const want = aim.current === null ? null : mh.on ? angDiff(mh.ang + clamp(angDiff(aim.current, mh.ang), -TURN * LEAD_S, TURN * LEAD_S), 0) : aim.current;
        const sv = sent.current;
        const bb = pl ? 1 : 0;
        if (play && want !== null && (Math.abs(angDiff(want, sv.a)) > 0.03 || bb !== sv.b || now - sv.at > 400) && now - sv.at > 1000 / LIVE_HZ) {
          sv.a = want;
          sv.b = bb;
          sv.at = now;
          sendRef.current({ t: "live", d: { k: "a", a: Math.round(want * 1000) / 1000, b: bb } });
        }
      }
      // the camera: you, or (behind the start card) one of Hops' kites, a new one now and then
      let fol = vis[meId >= 0 ? meId : follow.current];
      if (meId < 0 && (now - followAt > 9000 || !fol.alive)) {
        followAt = now;
        const alive = vis.filter((v) => v.alive);
        if (alive.length) follow.current = alive[Math.floor(Math.random() * alive.length)].id;
        fol = vis[follow.current];
      }
      const meV = meId >= 0 ? vis[meId] : undefined;
      r.draw(vis, sx, sy, { T: now / 1000, say: said, dt, follow: fol, play, len: meV?.len ?? fol.len, pointer: null });
      if (play && now - hudAt > 220) {
        hudAt = now;
        const up = vis.filter((v) => v.alive);
        const ord = [...up].sort((p, q) => q.len - p.len);
        const narrow = stage.clientWidth < 640;
        const top = ord.slice(0, narrow ? 3 : 5);
        if (meV?.alive && !top.includes(meV)) top.push(meV);
        const rank = meV ? ord.indexOf(meV) + 1 : 0;
        if (meV?.alive) {
          run.current.peak = Math.max(run.current.peak, meV.len);
          if (rank > 0 && rank < run.current.bestRank) {
            run.current.bestRank = rank;
            run.current.of = ord.length;
          }
        }
        setHud({
          len: metres(meV?.len ?? 0),
          rank: Math.max(1, rank),
          of: ord.length,
          cuts: run.current.cuts,
          board: top.map((v) => ({ id: v.id, name: v.label, m: metres(v.len), r: ord.indexOf(v) + 1, paint: v.paint, me: v.you })),
        });
        const mc = miniRef.current?.getContext("2d");
        if (mc && miniRef.current) r.mini(mc, miniRef.current.width, vis);
      }
    };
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
    const w = window as unknown as { __GL_TEST__?: boolean; __kite?: () => unknown; __kiteAll?: () => unknown; __kiteCutMe?: () => boolean };
    if (!w.__GL_TEST__) return;
    w.__kite = () => {
      const k = visRef.current[ME.current];
      return { phase: phaseRef.current, mode: modeRef.current, me: ME.current, len: k ? Math.round(k.len / M) : 0, alive: !!k?.alive, x: k?.x, y: k?.y, ang: k?.ang, cuts: run.current.cuts, cx: ren.current?.cx, cy: ren.current?.cy, zoom: ren.current?.zoom, err: Math.hypot(me.current.cx, me.current.cy) * 2, lag: lag.current, far: predictStats.far };
    };
    w.__kiteAll = () => visRef.current.map((v) => (v.alive ? [Math.round(v.x * 10) / 10, Math.round(v.y * 10) / 10] : null));
    // offline only: a rival crosses your neck (the engine's own cut, as if it had flown there)
    w.__kiteCutMe = () => {
      const g = game.current;
      const meK = g.p[ME.current];
      if (modeRef.current !== "solo" || !meK?.alive) return false;
      const by = g.p.find((p) => p.alive && p.team !== meK.team);
      if (!by) return false;
      meK.alive = false;
      meK.down = 0;
      g.ev.push({ k: "cut", v: meK.id, by: by.id, gain: Math.round(meK.len / M / 4), x: Math.round(meK.x), y: Math.round(meK.y) });
      by.len += meK.len / 4;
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
  const mateName = ME.current >= 0 ? labelOf(ME.current ^ 1) : "";

  const picker = (
    <div className={s.picker}>
      <div className={s.pickLabel}>{x.yourKite}</div>
      <div className={s.shapes} role="radiogroup" aria-label={x.yourKite}>
        {SHAPES.map((_, i) => (
          <button key={i} type="button" role="radio" aria-checked={look.s === i} className={s.shape} data-on={look.s === i || undefined} onClick={() => pickLook({ ...look, s: i })}>
            <KitePic shape={i} paint={look.p} size={46} />
            <span>{x.shapes[i]}</span>
          </button>
        ))}
      </div>
      <div className={s.swatches} role="radiogroup">
        {PAINTS.map((p, i) => (
          <button
            key={i}
            type="button"
            role="radio"
            aria-checked={look.p === i}
            aria-label={`${i + 1}`}
            className={s.swatch}
            data-on={look.p === i || undefined}
            style={{ background: `linear-gradient(135deg, ${p.base} 0 55%, ${p.accent} 55% 100%)` }}
            onClick={() => pickLook({ ...look, p: i })}
          />
        ))}
      </div>
    </div>
  );

  const startCard = (pk: PeekProps = {}) => (
    <CozyStart
      {...pk}
      locale={locale}
      kicker={best > 0 ? `${x.kicker} · ${x.best} ${best} m` : x.kicker}
      title={x.title}
      blurb={x.tagline}
      hero={
        <div className={s.hero}>
          <KitePic shape={look.s} paint={look.p} size={coarse ? 92 : 150} />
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
    mode === "public"
      ? [x.stepRoom, !others ? null : x.stepPeople(others), you >= 0 && skyReady ? x.stepSquad(labelOf(you ^ 1)) : null, x.stepGo]
      : [x.stepRoom, x.stepSquad(labelOf((follow.current ^ 1) % SEATS) ?? ""), x.stepGo];
  const findingCard = (
    <div className={s.finding} role="status">
      <div className={s.flyer} aria-hidden="true">
        <KitePic shape={look.s} paint={look.p} size={70} />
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
      scene="kitefight"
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
      overlay={online && phase === "play" && table.phase !== "live" ? <OnlineOverlay table={table} locale={locale} game="kitefight" intro={x.onlineIntro} look={cz.online} /> : undefined}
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
          mode={playing ? (online ? `${x.party}${mateName ? ` · ${mateName}` : ""}` : mateName || undefined) : undefined}
          onMenu={phase === "play" ? peek.open : undefined}
          ctl={ctl}
          stats={
            playing ? (
              <>
                <CozyStat label={x.string} value={`${hud.len} m`} />
                <CozyStat label={x.cuts} value={String(hud.cuts)} />
                <CozyStat label={x.rank} value={`#${hud.rank}`} />
              </>
            ) : undefined
          }
        />
        {peek.on && <CozyPeek>{startCard(peek.props)}</CozyPeek>}
        {ctlOpen && <IoControls locale={locale} game="kitefight" onClose={closeCtl} />}
        <div className={`${cz.body} ${s.field}`}>
          <div className={s.stage} ref={stageRef} {...pointer} data-play={playing || undefined}>
            <canvas ref={canRef} className={s.sky} role="img" aria-label={x.title} />
            {playing && (
              <>
                <div className={s.board} aria-label={x.board}>
                  <div className={s.boardHead}>{x.board}</div>
                  <ol>
                    {hud.board.map((b) => (
                      <li key={b.id} data-me={b.me || undefined}>
                        <span className={s.bRank}>{b.r}</span>
                        <i style={{ background: PAINTS[b.paint].base }} />
                        <span className={s.bName}>{b.name}</span>
                        <span className={s.bLen}>{b.m} m</span>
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
                {coarse && (
                  <button type="button" className={s.pull} data-on={pulling || undefined} {...pullBtn} aria-label={x.pull}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M3 8h11a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                    </svg>
                    <span>{x.pull}</span>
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
      {isNet && table.phase === "live" && tview && <IoTalk table={table} locale={locale} quick={quick} colors={PAINTS.flatMap((p) => [p.base, p.base])} bg="#fff8ee" />}
    </GameShell>
    </RoomSlotsContext.Provider>
  );
}
