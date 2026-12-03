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
import { haptic, setMusicIntensity, unlock } from "../shared/sfx";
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
import {
  A, DASH_CD, PICK, fenceAim, DASH_S, DASH_X, FADE_S, inShade, M_MAX, newGame, radiusOf, respawn, SEATS, segDist, shadowLen, shadowW, speedOf, START_G, step, STEP, sunAt, TAG_S,
  takeEvents, takeMotes, TURN, type Ev, type Game,
} from "./engine";
import { LIVE_HZ, type KidRow, type TagSnap } from "./live";
import { botNames } from "./names";
import { easyRoom, hopsSeatName } from "../shared/hopsRoom";
import { LOOKS, Renderer, type VKid } from "./render";
import { tagSfx } from "./audio";
import { shadowStrings } from "./strings";
import s from "./shadowtag.module.css";

/**
 * Shadow Tag: an io game of shadows for 16, every one for themselves (built under Shoaib's rule of 23 Nov 2026: a game that
 * exists nowhere else is made whatever its search volume). Look B "Chalk Schoolyard" (Shoaib picked it on the canvas "Shadow
 * Tag: looks and screens"). Play drops you into a yard that is already going, Hops' players in every other seat under ordinary
 * names; a party room seats friends and marks Hops' seats " · bot". Endless: you run until a bigger player's shadow holds all of
 * you for a moment, then the end card.
 *
 * The sun is worked out from the yard's clock: offline the engine's own time, online the table's (from the snapshots' `t`, the
 * quickest arrival kept, like Kite Fight), so every screen sees the same hour. Your own runner is moved on this page the moment you
 * steer (predict.ts) and motes you run over vanish here at once; the table's word on what you picked up follows.
 */
type Mode = "solo" | "public" | "online";
type Phase = "menu" | "finding" | "play";
type Snap = { at: number; rows: KidRow[] };
type Me = { x: number; y: number; ang: number; on: boolean; hist: { x: number; y: number; t: number }[]; cx: number; cy: number; dash: number; cool: number };
/** Online Play again: until the table shows you back (or this long), rows still saying "tagged" are old news. */
const BACK_MS = 4000;
/** A mote picked up on this screen first waits this long for the table to agree. */
const GUESS_MS = 900;
/** How far ahead (s of turning) the heading sent to the table leads the one on screen. */
const LEAD_S = 0.15;
/** a − b as the shortest turn, −π..π, for any a and b (never the `(a − b + 3π) % 2π` form: `%` keeps the sign). */
const angDiff = (a: number, b: number) => ((((a - b + Math.PI) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)) - Math.PI;
const freshMe = (): Me => ({ x: 0, y: 0, ang: 0, on: false, hist: [], cx: 0, cy: 0, dash: 0, cool: 0 });

/** The coach line shows for the first 8 s of a run. */
const COACH_MS = 8000;
const FONTS = "/fonts/shadowtag.css";
const BEST = "gl-shadowtag-best";
const LOOK = "gl-shadowtag-shirt";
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
function loadLook() {
  try {
    const v = Number(localStorage.getItem(LOOK));
    if (Number.isInteger(v) && v >= 0 && v < LOOKS.length) return v;
  } catch {
    /* storage unavailable */
  }
  return 0;
}

export function ShadowTag({ locale }: { locale: Locale }) {
  const x = shadowStrings(locale);
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const ctl = useCozy();
  const [mode, setMode] = useState<Mode>("solo");
  const [phase, setPhase] = useState<Phase>("menu");
  const firstFrame = useFirstFrame("shadowtag");
  const [steps, setSteps] = useState(0);
  const [mood, setMood] = useState<Mood>("happy");
  const [quip, setQuip] = useState(x.hopsStart);
  const [lesson, setLesson] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [best, setBest] = useState(0);
  const [look, setLook] = useState(0);
  const [coarse, setCoarse] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [coach, setCoach] = useState(false);
  const [hud, setHud] = useState({
    glow: 0, rank: 1, of: 1, tags: 0, held: false, night: false, sunPos: 0, sunLabel: "", ready: 1,
    board: [] as { id: number; name: string; n: number; r: number; look: number; me: boolean }[],
  });
  const [feed, setFeed] = useState<{ id: number; s: string }[]>([]);
  const stageRef = useRef<HTMLDivElement>(null);
  const canRef = useRef<HTMLCanvasElement>(null);
  const miniRef = useRef<HTMLCanvasElement>(null);
  const ren = useRef<Renderer | null>(null);
  /** Half the side of the arena at this table (a party room without bots plays on a smaller one). */
  const arenaRef = useRef(A);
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
  const mouse = useRef<{ x: number; y: number } | null>(null);
  const touch = useRef<{ ox: number; oy: number; x: number; y: number; id: number } | null>(null);
  const run = useRef({ born: 0, peak: START_G, tags: 0, bestRank: 99, of: 1, by: "", reported: false, warnedAt: 0, lastBy: -1 });
  const feedId = useRef(0);
  /** The yard's clock as of the last frame: yard seconds at a performance.now() moment. */
  const clock = useRef({ g: 0, p: 0, on: false });
  /** Dash pressed since the last step (offline). */
  const dashPending = useRef(false);
  // online
  const snaps = useRef<Snap[]>([]);
  const me = useRef<Me>(freshMe());
  const lag = useRef(140);
  const clk = useRef({ off: NaN, late: 0, last: 0, lates: [] as number[], dly: 80, offS: NaN });
  const backAt = useRef(0);
  const backSent = useRef(0);
  const runTok = useRef(0);
  /** Motes picked up on this screen before the table said so: slot → where it was and when. */
  const pendM = useRef(new Map<number, { x: number; y: number; t: number }>());
  /** Others' events, shown when the drawing clock reaches them (they're drawn that far behind). */
  const later = useRef<{ at: number; fn: () => void }[]>([]);
  const sent = useRef({ a: 9, at: 0 });
  const haveYard = useRef(false);
  const [yardReady, setYardReady] = useState(false);
  const netMx = useRef(new Float64Array(M_MAX).fill(NaN));
  const netMy = useRef(new Float64Array(M_MAX).fill(NaN));
  const netDown = useRef<number[]>(Array(SEATS).fill(0));
  const askedFull = useRef(0);
  const roomTries = useRef(0);
  const outRef = useRef<() => void>(() => undefined);
  const dashRef = useRef<() => void>(() => undefined);
  const visRef = useRef<VKid[]>([]);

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

  const pickLook = (n: number) => {
    setLook(n);
    try {
      localStorage.setItem(LOOK, String(n));
    } catch {
      /* storage unavailable */
    }
  };

  /* ---------------- online ---------------- */
  const online = mode === "online";
  const isNet = mode !== "solo";
  const onSnap = useRef<(d: TagSnap) => void>(() => undefined);
  const onEmote = useRef<(seat: number, id: number) => void>(() => undefined);
  const { slots, setTools, setChat } = useSlotEls();
  const quick = ioQuick.shadowtag[locale];
  const table = useTable({ game: "shadowtag", locale, onLive: (d) => onSnap.current(d as TagSnap), onEmote: (seat, id) => onEmote.current(seat, id) });
  const said = useIoSay(table, quick);
  const sendRef = useRef(table.send);
  sendRef.current = table.send;
  const round = useOnlineRound({
    table,
    locale,
    game: "shadowtag",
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

  /** What a player is called on screen: you; in a party room people by name and Hops' seats "name · bot"; elsewhere just names. */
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
    if (b && b.alive) ren.current?.pop(b.x, b.y - 70, text, LOOKS[b.look]);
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

  /** Bursts, glow flying, feed lines and sounds for what happened (both modes). */
  const onEvents = useCallback(
    (evs: Ev[]) => {
      const r = ren.current;
      const meId = ME.current;
      const play = phaseRef.current === "play";
      for (const e of evs) {
        const v = visRef.current;
        if (e.k === "tag") {
          r?.burst(e.x, e.y, LOOKS[v[e.v]?.look ?? 0]);
          r?.stream(e.v, e.by, e.n);
          if (!play) continue;
          if (e.v === meId) {
            tagSfx.out();
            haptic([40, 40, 60]);
            r?.bump(0.8);
            run.current.by = labelOf(e.by);
            say("nervous", x.hopsOut);
            const tok = runTok.current;
            setTimeout(() => {
              if (tok === runTok.current) outRef.current();
            }, Math.round(FADE_S * 700));
          } else if (e.by === meId) {
            tagSfx.tagged();
            haptic(30);
            run.current.tags++;
            const k = v[meId];
            if (k) r?.pop(k.x, k.y - 70, `+${e.n}`, "#ffe066");
            toast(x.fYouTagged(labelOf(e.v), e.n));
            say("win", x.hopsBig);
          } else toast(x.fTag(labelOf(e.by), labelOf(e.v)));
        } else if (e.k === "dash") {
          const k = v[e.v];
          if (k && k.alive) r?.puff(k.x, k.y, k.ang);
          if (e.v === meId && play && modeRef.current === "solo") tagSfx.dash();
        } else if (e.k === "spawn" && e.v === meId && play) tagSfx.launch();
      }
    },
    [labelOf, say, toast, x],
  );

  /** The yard's time (seconds) at a performance.now() moment. */
  const yardAt = (p: number) => clock.current.g + (p - clock.current.p) / 1000;

  onSnap.current = (d) => {
    if (!d || d.k !== "s" || modeRef.current === "solo") return;
    arenaRef.current = A * (d.z ?? 1);
    if (ren.current) ren.current.A = arenaRef.current;
    if (!d.m && !haveYard.current) {
      const t = performance.now();
      if (t - askedFull.current > 1000) {
        askedFull.current = t;
        sendRef.current({ t: "live", d: { k: "full" } });
      }
      return;
    }
    const now = performance.now();
    const mx = netMx.current;
    const my = netMy.current;
    if (d.m) {
      pendM.current.clear();
      mx.fill(NaN);
      my.fill(NaN);
      for (let i = 0; i < d.m.length; i += 3) {
        mx[d.m[i]] = d.m[i + 1];
        my[d.m[i]] = d.m[i + 2];
      }
      haveYard.current = true;
      setYardReady(true);
      snaps.current = [];
    } else if (d.c) {
      for (let i = 0; i < d.c.length; i += 3) {
        const k = d.c[i];
        if (d.c[i + 1] > 1e8) {
          mx[k] = NaN;
          my[k] = NaN;
          pendM.current.delete(k);
        } else {
          // back somewhere new (or never picked up after all)
          pendM.current.delete(k);
          mx[k] = d.c[i + 1];
          my[k] = d.c[i + 2];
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
    }
    if (d.e?.length) {
      const mine: Ev[] = [];
      for (const e of d.e) {
        const who = "v" in e ? e.v : -1;
        const t = "t" in e ? e.t : NaN;
        // others' tags show when the drawing clock gets to them; yours (and anything about you) at once
        if (who === ME.current || ("by" in e && e.by === ME.current) || !Number.isFinite(t)) mine.push(e);
        else later.current.push({ at: t * 1000, fn: () => onEvents([e]) });
      }
      if (mine.length) onEvents(mine);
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

  /* ---------------- dashing ---------------- */
  dashRef.current = () => {
    if (phaseRef.current !== "play") return;
    const meId = ME.current;
    const v = visRef.current[meId];
    if (!v || !v.alive) return;
    setPressed(true);
    setTimeout(() => setPressed(false), 120);
    if (modeRef.current === "solo") {
      dashPending.current = true;
      return;
    }
    const m = me.current;
    if (m.cool > 0) return;
    m.dash = DASH_S;
    m.cool = DASH_CD;
    tagSfx.dash();
    ren.current?.puff(v.x, v.y, v.ang);
    sendRef.current({ t: "live", d: { k: "d" } });
  };

  /* ---------------- the yards ---------------- */
  const freshRun = () => {
    run.current = { born: performance.now(), peak: START_G, tags: 0, bestRank: 99, of: 1, by: "", reported: false, warnedAt: 0, lastBy: -1 };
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
    haveYard.current = false;
    setYardReady(false);
    snaps.current = [];
    later.current = [];
    me.current = freshMe();
    arenaRef.current = A;
    if (ren.current) ren.current.A = A;
    ME.current = -1;
    clk.current = { off: NaN, late: 0, last: 0, lates: [], dly: 80, offS: NaN };
    netMx.current.fill(NaN);
    netMy.current.fill(NaN);
    pendM.current.clear();
  };

  /** Hops' yard right here (no table server: embeds, or tables unavailable), with you in one seat. */
  const playSolo = () => {
    unlock();
    hopsRoom.current = true;
    easyRoom(game.current);
    if (modeRef.current !== "solo") table.leave();
    setMode("solo");
    arenaRef.current = A;
    if (ren.current) ren.current.A = A;
    modeRef.current = "solo";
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
        respawn(g, p);
        p.look = lookRef.current;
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
      sendRef.current({ t: "live", d: { k: "look", c: lookRef.current } });
      sendRef.current({ t: "live", d: { k: "back" } });
      backAt.current = backSent.current = performance.now();
    } else {
      const p = game.current.p[ME.current];
      if (p) {
        p.look = lookRef.current;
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
    if (mode !== "public" || phase !== "finding" || table.phase !== "live" || !yardReady) return;
    setSteps(2);
    sendRef.current({ t: "live", d: { k: "look", c: lookRef.current } });
    const t = setTimeout(() => {
      follow.current = seatRef.current;
      aim.current = null;
      freshRun();
      setPhase("play");
      say("happy", x.hopsStart);
    }, 700);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, phase, table.phase, yardReady]);
  useEffect(() => {
    if (mode === "online" && table.phase === "live" && yardReady) sendRef.current({ t: "live", d: { k: "look", c: lookRef.current } });
  }, [mode, table.phase, yardReady]);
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

  /** Tagged out: the end card (the run is recorded once). */
  outRef.current = () => {
    const rr = run.current;
    if (rr.reported) return;
    rr.reported = true;
    const secs = Math.round((performance.now() - rr.born) / 1000);
    const peak = Math.floor(rr.peak);
    const prev = loadNum(BEST);
    const bestN = Math.max(prev, peak);
    setBest(bestN);
    try {
      localStorage.setItem(BEST, String(bestN));
    } catch {
      /* storage unavailable */
    }
    const p = profile ?? loadProfile();
    const res = recordGame(p, { won: peak >= 100, score: peak, difficulty: "shadowtag-solo", secs, practice: modeRef.current === "solo" });
    setProfile(loadProfile());
    setEnd({
      result: "lost",
      title: x.endTitle,
      body: x.endBody(rr.by || "?"),
      cells: [
        { label: x.brightest, value: String(peak) },
        { label: x.tagsOut, value: String(rr.tags) },
        { label: x.topPlace, value: rr.bestRank < 99 ? `#${rr.bestRank}` : "–" },
        { label: x.timeOut, value: fmt(secs) },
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
      if (e.code === "Space" || e.code === "Enter" || e.code === "ShiftLeft" || e.code === "ShiftRight") {
        e.preventDefault();
        if (!e.repeat) dashRef.current();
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
        if (e.button === 0) dashRef.current();
        return;
      }
      // a second finger on the field dashes too (the first one steers)
      if (touch.current && touch.current.id !== e.pointerId) {
        dashRef.current();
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
  const dashBtn = {
    onPointerDown: (e: React.PointerEvent) => {
      e.stopPropagation();
      e.preventDefault();
      dashRef.current();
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
    let drainAt = 0;
    let heldAt = 0;
    let wasNight: boolean | null = null;
    const prevX = new Float64Array(SEATS);
    const prevY = new Float64Array(SEATS);
    const prevA = new Float64Array(SEATS);
    const vis: VKid[] = (visRef.current = Array.from({ length: SEATS }, (_, i) => ({
      id: i, x: 0, y: 0, ang: 0, alive: false, out: true, shield: false, dash: false, glow: START_G, look: 0, label: "", you: false, under: -1, held: 0, down: 0,
    })));
    const wantAim = (meV: VKid | undefined): number | null => {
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
      let mx = game.current.mx;
      let my = game.current.my;
      if (!isOnline) {
        const g = game.current;
        acc = Math.min(0.25, acc + dt);
        const aims: (number | null)[] = Array(SEATS).fill(null);
        const dashes: boolean[] = Array(SEATS).fill(false);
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
          if (first && meId >= 0 && dashPending.current) {
            dashes[meId] = true;
            dashPending.current = false;
          }
          const before = meId >= 0 ? g.p[meId].glow : 0;
          step(g, aims, dashes, (i) => i === ME.current);
          if (first && meId >= 0) dashes[meId] = false;
          first = false;
          if (meId >= 0 && play && g.p[meId].alive && g.p[meId].glow > before + 0.5) tagSfx.mote();
          const evs = takeEvents(g);
          if (evs.length) onEvents(evs);
        }
        takeMotes(g);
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
          v.dash = p.dash > 0;
          v.glow = p.glow;
          v.look = p.look;
          v.under = p.under;
          v.held = p.held / TAG_S;
          v.you = i === meId;
          v.down = p.alive ? 0 : p.down;
          v.label = labelOf(i);
        });
        if (meId >= 0) {
          me.current.cool = g.p[meId].cool;
          run.current.lastBy = g.p[meId].under;
        }
      } else if (haveYard.current && snaps.current.length) {
        mx = netMx.current;
        my = netMy.current;
        const sn = snaps.current;
        const ck = clk.current;
        const wantDly = clamp(1000 / LIVE_HZ + ck.late + 10, 40, 250);
        ck.dly += (wantDly - ck.dly) * (wantDly > ck.dly ? 0.15 : 0.01);
        if (!Number.isFinite(ck.offS)) ck.offS = ck.off;
        ck.offS += (ck.off - ck.offS) * 0.05;
        // the yard's clock here = the table's, as quickly as it reaches this screen
        clock.current = { g: (now - ck.offS) / 1000, p: now, on: true };
        const at = now - ck.offS - ck.dly;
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
          v.dash = !!(q[3] & 2);
          v.look = (q[3] >> 4) & 7;
          // glow and tag holds as they are now (a drain shows at once)
          v.glow = nw[4];
          v.under = (nw[5] >> 4) - 1;
          v.held = (nw[5] & 15) / 15;
          chase(v, q, p0, k, span, dt, jump || !wasAlive, speedOf(nw[4]) * (v.dash ? DASH_X : 1));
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
            if (m.dash > 0) m.dash = Math.max(0, m.dash - dt);
            if (m.cool > 0) m.cool = Math.max(0, m.cool - dt);
            if (m.on) {
              const want = fenceAim(m.x, m.y, aim.current ?? m.ang, arenaRef.current) ?? m.ang;
              const da = angDiff(want, m.ang);
              m.ang = angDiff(m.ang + clamp(da, -TURN * dt, TURN * dt), 0);
              const ez = 1 - Math.exp(-dt * 10);
              const spd = speedOf(v.glow) * (m.dash > 0 ? DASH_X : 1);
              const cap = (spd * (0.5 + Math.min(2, Math.hypot(m.cx, m.cy) / 60)) * dt) / Math.max(1e-6, Math.hypot(m.cx, m.cy) * ez);
              const ex = m.cx * ez * Math.min(1, cap);
              const ey = m.cy * ez * Math.min(1, cap);
              m.cx -= ex;
              m.cy -= ey;
              for (const h of m.hist) {
                h.x += ex;
                h.y += ey;
              }
              m.x = clamp(m.x + Math.cos(m.ang) * spd * dt + ex, -arenaRef.current, arenaRef.current);
              m.y = clamp(m.y + Math.sin(m.ang) * spd * dt + ey, -arenaRef.current, arenaRef.current);
              remember(m, now);
              v.x = m.x;
              v.y = m.y;
              v.ang = m.ang;
              v.dash = m.dash > 0;
              // motes underfoot vanish here at once; the table settles it a moment later
              const rr = (radiusOf(v.glow) + PICK) ** 2;
              for (let s2 = 0; s2 < M_MAX; s2++) {
                const qx = mx[s2];
                const qy = my[s2];
                if (Number.isNaN(qx) || (qx - m.x) ** 2 + (qy - m.y) ** 2 > rr) continue;
                pendM.current.set(s2, { x: qx, y: qy, t: now });
                mx[s2] = NaN;
                my[s2] = NaN;
                if (play) tagSfx.mote();
              }
            }
          }
        }
        if (pendM.current.size)
          pendM.current.forEach((q, kk) => {
            if (now - q.t > GUESS_MS) {
              // the table never took it from here: put it back
              pendM.current.delete(kk);
              if (Number.isNaN(netMx.current[kk])) {
                netMx.current[kk] = q.x;
                netMy.current[kk] = q.y;
              }
            }
          });
        // the heading this page is actually running, plus a short lead the way it is still turning (see Kite Fight)
        const mh = me.current;
        const want = aim.current === null ? null : mh.on ? angDiff(mh.ang + clamp(angDiff(aim.current, mh.ang), -TURN * LEAD_S, TURN * LEAD_S), 0) : aim.current;
        const sv = sent.current;
        if (play && want !== null && (Math.abs(angDiff(want, sv.a)) > 0.03 || now - sv.at > 400) && now - sv.at > 1000 / LIVE_HZ) {
          sv.a = want;
          sv.at = now;
          sendRef.current({ t: "live", d: { k: "a", a: Math.round(want * 1000) / 1000 } });
        }
        if (meId >= 0) run.current.lastBy = vis[meId].under;
      }
      const yT = clock.current.on ? clock.current.g + (now - clock.current.p) / 1000 : 30;
      const sun = sunAt(yT);
      let fol = vis[meId >= 0 ? meId : follow.current];
      if (meId < 0 && (now - followAt > 9000 || !fol.alive)) {
        followAt = now;
        const alive = vis.filter((v) => v.alive);
        if (alive.length) follow.current = alive[Math.floor(Math.random() * alive.length)].id;
        fol = vis[follow.current];
      }
      const meV = meId >= 0 ? vis[meId] : undefined;
      r.draw(vis, mx, my, { T: now / 1000, say: said, dt, t: yT, follow: fol, play, glow: meV?.glow ?? fol.glow });
      if (play && meV?.alive) {
        // sounds for what's happening to you: a drain, a hold, night and morning
        if (wasNight !== null && wasNight !== sun.night) {
          if (sun.night) tagSfx.night();
          else tagSfx.morning();
        }
        wasNight = sun.night;
        if (now - drainAt > 280 && !sun.night && !meV.shield && !inShade(meV.x, meV.y, sun)) {
          let by = -1;
          for (const c of vis) {
            if (c === meV || !c.alive) continue;
            const rc = radiusOf(c.glow);
            if (segDist(meV.x, meV.y, c.x, c.y, sun.dx, sun.dy, shadowLen(rc, sun.k)) <= shadowW(rc)) {
              by = c.id;
              break;
            }
          }
          if (by >= 0) {
            drainAt = now;
            tagSfx.drain();
            if (now - run.current.warnedAt > 6000) {
              run.current.warnedAt = now;
              toast(x.fOnYou(labelOf(by)));
            }
          }
        }
        if (meV.held > 0 && now - heldAt > 110 + 200 * (1 - meV.held)) {
          heldAt = now;
          tagSfx.held(meV.held);
          haptic(12);
        }
      }
      if (play && now - hudAt > 200) {
        hudAt = now;
        const up = vis.filter((v) => v.alive);
        const ord = [...up].sort((p, q) => q.glow - p.glow);
        const narrow = stage.clientWidth < 640;
        const top = ord.slice(0, narrow ? 3 : 5);
        if (meV?.alive && !top.includes(meV)) top.push(meV);
        const rank = meV ? ord.indexOf(meV) + 1 : 0;
        if (meV?.alive) {
          run.current.peak = Math.max(run.current.peak, meV.glow);
          if (rank > 0 && rank < run.current.bestRank) {
            run.current.bestRank = rank;
            run.current.of = ord.length;
          }
          setMusicIntensity(Math.min(1, meV.glow / 300));
        }
        setCoach(!!meV?.alive && performance.now() - run.current.born < COACH_MS);
        setHud({
          glow: Math.floor(meV?.glow ?? 0),
          rank: Math.max(1, rank),
          of: ord.length,
          tags: run.current.tags,
          held: !!meV?.alive && meV.held > 0.15,
          night: sun.night,
          sunPos: sun.p,
          sunLabel: sun.night ? x.night : x.sunset(fmt(sun.toSunset)),
          ready: 1 - clamp(me.current.cool / DASH_CD, 0, 1),
          board: top.map((v) => ({ id: v.id, name: v.label, n: Math.floor(v.glow), r: ord.indexOf(v) + 1, look: v.look, me: v.you })),
        });
        const mc = miniRef.current?.getContext("2d");
        if (mc && miniRef.current) r.mini(mc, miniRef.current.width, vis, yT);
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
    const w = window as unknown as { __GL_TEST__?: boolean; __shadow?: () => unknown; __shadowOut?: () => boolean };
    if (!w.__GL_TEST__) return;
    w.__shadow = () => {
      const k = visRef.current[ME.current];
      const c = clock.current;
      const t = c.on ? c.g + (performance.now() - c.p) / 1000 : 0;
      return { phase: phaseRef.current, mode: modeRef.current, me: ME.current, glow: k?.glow ?? 0, alive: !!k?.alive, x: k?.x, y: k?.y, t, tags: run.current.tags };
    };
    // offline only: a bigger player's shadow catches you (the engine's own end, as if it had happened)
    w.__shadowOut = () => {
      const g = game.current;
      const k = g.p[ME.current];
      if (modeRef.current !== "solo" || !k?.alive) return false;
      const by = g.p.find((p) => p.alive && p !== k);
      if (!by) return false;
      const half = Math.floor(k.glow / 2);
      by.glow += half;
      k.alive = false;
      k.glow = 0;
      k.down = 0;
      g.ev.push({ k: "tag", v: k.id, by: by.id, x: Math.round(k.x), y: Math.round(k.y), n: half, t: g.t });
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
      <div className={s.pickLabel}>{x.yourShirt}</div>
      <div className={s.swatches} role="radiogroup" aria-label={x.yourShirt}>
        {LOOKS.map((c, i) => (
          <button
            key={i}
            type="button"
            role="radio"
            aria-checked={look === i}
            aria-label={x.shirts[i]}
            className={s.swatch}
            data-on={look === i || undefined}
            style={{ ["--g" as string]: c }}
            onClick={() => pickLook(i)}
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
        <div className={s.hero} aria-hidden="true" style={{ ["--g" as string]: LOOKS[look] }}>
          <i />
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
      <div className={s.runner} aria-hidden="true" style={{ ["--g" as string]: LOOKS[look] }}>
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

  // the sun on its arc: left at sunrise, top at noon, right at sunset
  const sx = 14 + hud.sunPos * 142;
  const sy = 36 - Math.sin(hud.sunPos * Math.PI) * 26;
  const playing = phase === "play" && (mode === "solo" || live);
  return (
    <RoomSlotsContext.Provider value={slots}>
    <GameShell
      locale={locale}
      scene="shadowtag"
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
      overlay={online && phase === "play" && table.phase !== "live" ? <OnlineOverlay table={table} locale={locale} game="shadowtag" intro={x.onlineIntro} look={cz.online} /> : undefined}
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
                <CozyStat label={x.glow} value={String(hud.glow)} />
                <CozyStat label={x.rank} value={`#${hud.rank}`} />
                <CozyStat label={x.tags} value={String(hud.tags)} />
              </>
            ) : undefined
          }
        />
        {peek.on && <CozyPeek>{startCard(peek.props)}</CozyPeek>}
        {ctlOpen && <IoControls locale={locale} game="shadowtag" onClose={closeCtl} />}
        <div className={`${cz.body} ${s.field}`}>
          <div className={s.stage} ref={stageRef} {...pointer} data-play={playing || undefined}>
            <canvas ref={canRef} className={s.yard} role="img" aria-label={x.title} />
            {playing && (
              <>
                <div className={s.sun} data-night={hud.night || undefined} aria-label={hud.sunLabel}>
                  <svg viewBox="0 0 170 44" aria-hidden="true">
                    <path d="M8 40 Q 85 -8 162 40" fill="none" stroke="rgba(255,255,255,.45)" strokeWidth="2" strokeDasharray="3 5" />
                    {hud.night ? (
                      <circle cx="85" cy="20" r="8" fill="#dfe6ff" />
                    ) : (
                      <circle cx={sx} cy={sy} r="9" fill={hud.sunPos < 0.2 ? "#ffd58a" : hud.sunPos > 0.8 ? "#ff8a3d" : "#fff3b0"} stroke="#ffffff" strokeWidth="2" />
                    )}
                  </svg>
                  <span>{hud.sunLabel}</span>
                </div>
                <div className={s.board} aria-label={x.board}>
                  <div className={s.boardHead}>{x.board}</div>
                  <ol>
                    {hud.board.map((b) => (
                      <li key={b.id} data-me={b.me || undefined}>
                        <span className={s.bRank}>{b.r}</span>
                        <i style={{ background: LOOKS[b.look] }} />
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
                {coach && !hud.held && (
                  <div className={s.coach} aria-hidden="true">
                    {x.coach}
                  </div>
                )}
                {hud.held && (
                  <div className={s.held} aria-hidden="true">
                    {x.pHeld}
                  </div>
                )}
                {hud.night && (
                  <div className={s.nightTip} aria-hidden="true">
                    {x.nightTip}
                  </div>
                )}
                {coarse && (
                  <button
                    type="button"
                    className={s.dash}
                    data-on={pressed || undefined}
                    {...dashBtn}
                    aria-label={x.dash}
                    style={{ ["--r" as string]: hud.ready }}
                  >
                    <span>{x.dash}</span>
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
      {isNet && table.phase === "live" && tview && <IoTalk table={table} locale={locale} quick={quick} colors={LOOKS.flatMap((c) => [c, c])} bg="#1f2a24" />}
    </GameShell>
    </RoomSlotsContext.Provider>
  );
}
