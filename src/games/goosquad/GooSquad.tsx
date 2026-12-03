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
import { No3d } from "../shared/No3d";
import { bounds, CS, N, newGame, respawn, SEATS, SELF_GRACE, SPEED, SQUADS, step, STEP, takeChanges, takeEvents, TURN, WW, GHOST_S, type Ev, type Game } from "./engine";
import { LIVE_HZ, type BlobRow, type GooSnap } from "./live";
import { botNames } from "./names";
import { easyRoom, hopsSeatName } from "../shared/hopsRoom";
import { cellOf, Renderer, TEAMS, type VBlob } from "./render";
import { gooSfx } from "./audio";
import { gooStrings } from "./strings";
import s from "./goosquad.module.css";

/**
 * Goo Squad: an io territory game for 16 in squads of two (Ahrefs 22 Nov 2026: US "io games" 167K KD 82, "slime games" 3.2K
 * KD 12; TR "io oyunları" 10K KD 0, BR "jogos io" 8.6K KD 5, JP "ioゲーム" 5.1K KD 0, PL "gry io" 4.4K KD 1, ES "juegos io"
 * 3.0K KD 6, DE "io spiele" 2.7K KD 18, KR "io게임" 2.5K KD 12 + "땅따먹기" 2.1K KD 5, FR "jeux io" 2.1K KD 0). Glossy slime on a
 * green cutting mat (look B, plain mat, Shoaib 22 Nov 2026). Play drops you into a room that is already going, Hops' blobs in
 * every other seat under ordinary names; a party room (online, render.ts + live.ts + the tables plugin) seats friends and
 * marks Hops' seats " · bot". Endless, no timer: you play until you're splatted, then the splat card.
 */
/** solo: Hops' room in this browser (no table server); public: a drop-in room near you; online: a party room of friends. */
type Mode = "solo" | "public" | "online";
type Phase = "menu" | "finding" | "play";
type Snap = { at: number; rows: BlobRow[] };
/** Your own blob online: predicted here. `hist` = where it was and when (to match the table's rows), `cx/cy` = correction still to
 *  ease in, `cell` = the square it's on, `frozen` = when a splat was foreseen here (0 = none). */
type Me = { x: number; y: number; ang: number; on: boolean; hist: { x: number; y: number; t: number }[]; cx: number; cy: number; cell: number; frozen: number };
/** How far ahead (s of turning) the heading sent to the table leads the one on screen. */
const LEAD_S = 0.15;
/** a − b as the shortest turn, −π..π, for any a and b (`% ` keeps the sign, so the old `(a − b + 3π) % 2π` broke once a heading had
 *  wound past a full turn or two: the kite or blob then turned the wrong way round and wouldn't follow the pointer). */
const angDiff = (a: number, b: number) => ((((a - b + Math.PI) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)) - Math.PI;
const freshMe = (): Me => ({ x: 0, y: 0, ang: 0, on: false, hist: [], cx: 0, cy: 0, cell: -1, frozen: 0 });
/** How long a foreseen splat waits for the table to agree before it's taken back (ms). */
const GUESS_MS = 700;
/** How long a land claim shown at once waits for the table's own claim before the squares it didn't take go back (ms). */
const CLAIM_MS = 1600;
/** After Play again online: how long the table may still report you off the mat (its snapshots were already on their way). */
const BACK_MS = 4000;

const FONTS = "/fonts/boardroom.css";
const BEST = "gl-goosquad-best";
const fmt = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;
const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
const pct = (cells: number, area = N * N) => `${((cells / area) * 100).toFixed(1)}%`;
const lerpAng = (a: number, b: number, k: number) => a + angDiff(b, a) * k;

function loadBest() {
  try {
    return Number(localStorage.getItem(BEST)) || 0;
  } catch {
    return 0;
  }
}

export function GooSquad({ locale }: { locale: Locale }) {
  const x = gooStrings(locale);
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const ctl = useCozy();
  const [mode, setMode] = useState<Mode>("solo");
  const [phase, setPhase] = useState<Phase>("menu");
  const firstFrame = useFirstFrame("goosquad");
  const [steps, setSteps] = useState(0);
  const [mood, setMood] = useState<Mood>("happy");
  const [quip, setQuip] = useState(x.hopsStart);
  const [lesson, setLesson] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [no3d, setNo3d] = useState(false);
  const [pick, setPick] = useState(0);
  const [best, setBest] = useState(0);
  const [coarse, setCoarse] = useState(false);
  const [hud, setHud] = useState({ land: 0, rank: 1, kills: 0, board: [] as { t: number; v: number; r: number }[], dead: "" as string, deadSub: "" });
  const [feed, setFeed] = useState<{ id: number; s: string }[]>([]);
  const stageRef = useRef<HTMLDivElement>(null);
  const glRef = useRef<HTMLCanvasElement>(null);
  const fxRef = useRef<HTMLCanvasElement>(null);
  const miniRef = useRef<HTMLCanvasElement>(null);
  const ren = useRef<Renderer | null>(null);
  const game = useRef<Game>(newGame((Math.random() * 2 ** 31) | 0, Array(SEATS).fill(true)));
  const names = useRef<string[]>(botNames(Math.random, SEATS));
  const ME = useRef(-1);
  const modeRef = useRef<Mode>("solo");
  /** This "solo" room is a game with no internet (Hops' room at Easy, practice), not the room behind the start card. */
  const hopsRoom = useRef(false);
  const phaseRef = useRef<Phase>("menu");
  const follow = useRef(Math.floor(Math.random() * SEATS));
  const aim = useRef<number | null>(null);
  const keys = useRef(new Set<string>());
  const mouse = useRef<{ x: number; y: number } | null>(null);
  const touch = useRef<{ ox: number; oy: number; x: number; y: number } | null>(null);
  const run = useRef({ born: 0, kills: 0, peak: 0, reported: false });
  const feedId = useRef(0);
  // online
  const netOwner = useRef(new Int8Array(N * N).fill(-1));
  const snaps = useRef<Snap[]>([]);
  const me = useRef<Me>(freshMe());
  /** Splats foreseen on this page (blob → when): shown at once, the table's own event for them later says nothing new. */
  const guess = useRef<Map<number, number>>(new Map());
  /** How far behind your prediction the table's rows run (ms), learnt as they come. */
  const lag = useRef(140);
  /** Squares this page coloured in at once when you got home (cell → its owner before), until the table's claim settles them. */
  const pend = useRef<{ at: number; cells: Map<number, number>; shown: boolean } | null>(null);
  /** When Play again was pressed online (0 = not waiting): the table's older snapshots still say you're off the mat. */
  const backAt = useRef(0);
  /** Your blob is out of this round (no room left for a base): the splat card says so. */
  const elimRef = useRef(false);
  const backSent = useRef(0);
  /** Snapshot timing: average gap and its jitter (ms), so others are drawn only as far behind as this connection needs. */
  const clk = useRef({ off: NaN, late: 0, last: 0, lates: [] as number[], dly: 80, offS: NaN });
  /** Claims shown at once (for the test hook). */
  const predicted = useRef(0);
  const sent = useRef({ a: 9, at: 0 });
  const haveMat = useRef(false);
  /** The mat's scale at this table (a party room without bots plays on a smaller mat), and the seats nobody holds there. */
  const zRef = useRef(1);
  const awayRef = useRef<boolean[]>(Array(SEATS).fill(false));
  const areaNow = () => bounds({ z: zRef.current }).area;
  const setZ = (z: number) => {
    if (z === zRef.current) return;
    zRef.current = z;
    const b = bounds({ z });
    ren.current?.setBounds(b.lo, b.hi);
  };
  const shownRef = useRef<VBlob[]>([]);
  const askedFull = useRef(0);
  const [matReady, setMatReady] = useState(false);
  const roomTries = useRef(0);
  const outRef = useRef<() => void>(() => undefined);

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
    setTimeout(() => setFeed((f) => f.filter((q) => q.id !== id)), 2600);
  }, []);

  useEffect(() => {
    addFontCss(FONTS);
    setProfile(loadProfile());
    setBest(loadBest());
    const mq = window.matchMedia("(pointer: coarse)");
    const on = () => setCoarse(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  /* ---------------- online ---------------- */
  const online = mode === "online";
  const isNet = mode !== "solo";
  const onSnap = useRef<(d: GooSnap) => void>(() => undefined);
  /** Blob positions on the mat as last drawn (emotes float over the sender's blob). */
  const visRef = useRef<VBlob[]>([]);
  const onEmote = useRef<(seat: number, id: number) => void>(() => undefined);
  const { slots, setTools, setChat } = useSlotEls();
  const quick = ioQuick.goosquad[locale];
  const table = useTable({ game: "goosquad", locale, onLive: (d) => onSnap.current(d as GooSnap), onEmote: (seat, id) => onEmote.current(seat, id) });
  const said = useIoSay(table, quick);
  const sendRef = useRef(table.send);
  sendRef.current = table.send;
  const round = useOnlineRound({
    table,
    locale,
    game: "goosquad",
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
  // people in the room besides you (Hops' seats don't count)
  const others = tview ? tview.seats.filter((p, i) => i !== you && p && !p.bot).length : null;
  const tviewRef = useRef(tview);
  tviewRef.current = tview;

  /** What a blob is called on screen: you; in a party room people by name and Hops' seats "name · bot"; in a solo room just names. */
  const labelOf = useCallback(
    (i: number) => {
      if (i === ME.current) return x.you;
      if (modeRef.current === "solo") return hopsRoom.current ? hopsSeatName(locale, i) : names.current[i];
      const v = tviewRef.current;
      const p = v?.seats[i];
      const gv = v?.g as { names?: string[] } | undefined;
      if (p && !p.bot) return p.name.slice(0, 14);
      const bot = (gv?.names?.[i] ?? names.current[i]).slice(0, 14);
      // public rooms: Hops' blobs go by their names; party rooms made by friends mark his seats
      return modeRef.current === "online" ? `${bot} · ${x.bot}` : bot;
    },
    [x, locale],
  );

  // quick emotes (every room; typed chat only in party rooms made by friends): a line in the feed and a bubble over the sender's blob
  onEmote.current = (seatNo, id) => {
    const text = onlineStrings[locale].emotes[id];
    if (!text) return;
    const b = visRef.current[seatNo];
    if (b && b.alive) ren.current?.pop(b.x, b.y - 40, text, TEAMS[b.team].css);
    toast(seatNo === ME.current ? text : `${labelOf(seatNo)}: ${text}`);
  };

  // someone dropped into the room: a short line in the feed (people only; the first look at the room says nothing)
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

  /** The table has settled your claim (or never made it): squares coloured in at once that it didn't take go back. */
  const settleClaim = useCallback(() => {
    const pd = pend.current;
    pend.current = null;
    if (!pd || !pd.cells.size) return;
    const own = netOwner.current;
    const back: number[] = [];
    pd.cells.forEach((o, k) => {
      if (own[k] !== o) {
        own[k] = o;
        back.push(k);
      }
    });
    if (back.length) ren.current?.changed(back, ((back[0] % N) + 0.5) * CS, (Math.floor(back[0] / N) + 0.5) * CS, performance.now() / 1000);
  }, []);

  /** Feed lines, pop-ups and sounds for what happened (both modes). */
  const onEvents = useCallback(
    (evs: Ev[], pos: (i: number) => { x: number; y: number; team: number }) => {
      const r = ren.current;
      const meId = ME.current;
      const play = phaseRef.current === "play";
      const mate = meId >= 0 ? meId ^ 1 : -1;
      for (const e of evs) {
        if (e.k === "cap" || e.k === "stitch") {
          const who = e.k === "cap" ? e.p : e.a;
          // your own claim, already shown when you got home: the table agrees, the rest is said
          if (pend.current && (who === meId || (e.k === "stitch" && e.b === meId))) {
            const shown = pend.current.shown;
            settleClaim();
            if (shown && e.k === "cap") continue;
          }
          const p = pos(who);
          if (e.gain > 0.05) r?.pop(p.x, p.y - 30, e.k === "stitch" ? `${x.pStitch} +${e.gain.toFixed(1)}%` : `+${e.gain.toFixed(1)}%`, TEAMS[p.team].css);
          r?.squish(who);
          if (e.k === "stitch") r?.squish(e.b);
          const mine = who === meId || (e.k === "stitch" && e.b === meId);
          if (mine && play) {
            gooSfx.glorp(e.gain / 4);
            if (e.k === "stitch") gooSfx.stitch();
            haptic(e.k === "stitch" ? [20, 30, 20] : 20);
            if (e.gain > 6) say("win", x.hopsBig);
          }
          if (e.k === "stitch" && (e.a === meId || e.b === meId || e.a === mate) && play) toast(x.fStitch(labelOf(e.a), labelOf(e.b)));
        } else if (e.k === "kill" || e.k === "self") {
          // already shown when this page saw it coming
          const g0 = guess.current.get(e.v);
          if (g0 !== undefined && !("guess" in e)) {
            guess.current.delete(e.v);
            if (performance.now() - g0 < 2000) {
              if (e.k === "kill" && e.by === ME.current) run.current.kills++;
              continue;
            }
          }
          const p = pos(e.v);
          r?.pop(p.x, p.y - 30, x.splat, "#24584b");
          if (!play) continue;
          if (e.v === meId) {
            gooSfx.splat();
            haptic([40, 40, 60]);
            r?.bump(0.9);
            say("nervous", x.hopsSplat);
            toast(e.k === "self" ? x.fSelfYou : x.fKilledYou(labelOf(e.by)));
          } else if (e.k === "kill" && e.by === meId) {
            if (!("guess" in e)) run.current.kills++;
            gooSfx.hit();
            haptic(30);
            toast(x.fKill(x.you, labelOf(e.v)));
          } else if (e.v === mate || (e.k === "kill" && e.by === mate)) toast(e.k === "self" ? x.fSelf(labelOf(e.v)) : x.fKill(labelOf(e.by), labelOf(e.v)));
        } else if (e.k === "rev") {
          const p = pos(e.v);
          r?.pop(p.x, p.y - 34, x.pRevived, TEAMS[p.team].css);
          r?.squish(e.v);
          if (play && (e.v === meId || e.by === meId)) {
            gooSfx.revive();
            haptic(30);
            toast(e.v === meId ? x.fRevivedYou(labelOf(e.by)) : x.fRevive(x.you, labelOf(e.v)));
          }
        } else if (e.k === "pop") {
          const p = pos(e.v);
          r?.pop(p.x, p.y - 30, x.pPopped, "#24584b");
          if (play && (e.v === meId || e.v === mate)) {
            gooSfx.pop();
            toast(e.v === meId ? x.fPopYou(labelOf(e.by)) : x.fPop(labelOf(e.by), labelOf(e.v)));
          }
        } else if (e.k === "end") {
          if (play) toast(x.endgame);
        } else if (e.k === "win") {
          if (!play) continue;
          const mine = meId >= 0 && e.v === meId >> 1;
          toast(mine ? x.youWin : x.winRound(x.squads[e.v] ?? String(e.v + 1)));
          if (mine) {
            say("win", x.youWin);
            gooSfx.glorp(1);
          }
        } else if (e.k === "round") {
          if (!play) continue;
          toast(x.newRound);
          // everyone is back on their base: close the splat card and start a fresh run
          elimRef.current = false;
          backAt.current = 0;
          setEnd(null);
          freshRun();
        }
      }
    },
    [labelOf, say, toast, x, settleClaim],
  );

  onSnap.current = (d) => {
    if (!d || d.k !== "s" || modeRef.current === "solo") return;
    // a page without the mat yet (a new seat, a reconnect) asks for it
    if (!d.f && !haveMat.current) {
      const t = performance.now();
      if (t - askedFull.current > 1000) {
        askedFull.current = t;
        sendRef.current({ t: "live", d: { k: "full" } });
      }
      return;
    }
    const r = ren.current;
    const own = netOwner.current;
    const now = performance.now();
    if (d.f) {
      let k = 0;
      for (let i = 0; i < d.f.length; i += 2) {
        own.fill(d.f[i], k, k + d.f[i + 1]);
        k += d.f[i + 1];
      }
      r?.bind(own);
      d.tr?.forEach((cells, i) => cells.length && r?.seedPath(i, cells));
      haveMat.current = true;
      setMatReady(true);
      snaps.current = [];
    } else if (d.c && d.c.length) {
      // runs that changed: they flow in from a blob of their squad (cells that became nobody's are just redrawn)
      const byTeam = new Map<number, number[]>();
      for (let i = 0; i < d.c.length; i += 3) {
        const o2 = d.c[i + 2];
        const list = byTeam.get(o2) ?? [];
        byTeam.set(o2, list);
        const pc = pend.current?.cells;
        for (let k = d.c[i]; k < d.c[i] + d.c[i + 1]; k++) {
          pc?.delete(k);
          // a square this page already coloured the same way (a claim shown at once) isn't drawn again
          if (own[k] === o2) continue;
          own[k] = o2;
          list.push(k);
        }
      }
      byTeam.forEach((cells, t) => {
        const a = t < 0 ? null : d.p[t * 2][3] & 1 ? d.p[t * 2] : d.p[t * 2 + 1];
        r?.changed(cells, a ? a[0] : ((cells[0] % N) + 0.5) * CS, a ? a[1] : (Math.floor(cells[0] / N) + 0.5) * CS, now / 1000);
      });
    }
    // others are placed on the TABLE's clock (`t`), not on when each snapshot happened to arrive: arrival times wobble with the
    // network, and drawing by them made blobs near you stutter. `off` = the quickest arrival lately (table time → page time).
    const tt = d.t * 1000;
    const ck = clk.current;
    const o = now - tt;
    const stale = Number.isFinite(ck.off) && tt <= ck.last && tt > ck.last - 2000;
    if (!stale && (!Number.isFinite(ck.off) || tt < ck.last || o < ck.off - 1000 || o > ck.off + 2000)) {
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
      snaps.current.push({ at: tt, rows: d.p });
      if (snaps.current.length > 12) snaps.current.shift();
    }
    // your own blob: predicted here, eased onto the table's
    setZ(d.z ?? 1);
    awayRef.current = d.p.map((q) => !!(q[3] & 64));
    const m = me.current;
    const row = d.p[seatRef.current];
    ME.current = seatRef.current;
    if (row) elimRef.current = !!(row[3] & 32);
    if (row) {
      const alive = !!(row[3] & 1);
      const tNow = performance.now();
      if (m.frozen && alive && tNow - m.frozen > GUESS_MS) {
        // the splat we saw coming didn't happen on the table (a line that had just closed): carry on from the table's spot
        m.frozen = 0;
        m.on = false;
        guess.current.delete(seatRef.current);
      }
      // the row is matched to where this page had you when the table saw you (place AND time: a line that crosses itself passes
      // the same spot twice) and the difference eases in; only a row that matches nothing moves you there
      if (!alive || !m.on || (!m.frozen && !reconcile(m, row[0], row[1], lag, 320))) {
        if (!(m.frozen && alive)) {
          m.x = row[0];
          m.y = row[1];
          m.ang = row[2] / 100;
          m.on = alive;
          m.hist = [];
          m.cx = m.cy = 0;
          m.cell = -1;
          if (!alive) m.frozen = 0;
        }
      }
    }
    if (d.e?.length) onEvents(d.e, (i) => ({ x: d.p[i][0], y: d.p[i][1], team: i >> 1 }));
    if (backAt.current && row) {
      // Play again: wait for the table to put you back (resend once a second in case the message was lost)
      if (row[3] & 1) backAt.current = 0;
      else if (now - backAt.current > BACK_MS) backAt.current = 0;
      else if (now - backSent.current > 1000) {
        backSent.current = now;
        sendRef.current({ t: "live", d: { k: "back" } });
      }
    }
    if (row && row[3] & 4 && !run.current.reported && !backAt.current) outRef.current();
  };

  /* ---------------- the rooms ---------------- */
  const freshRun = () => {
    run.current = { born: performance.now(), kills: 0, peak: 0, reported: false };
    setEnd(null);
  };

  /** Play: a drop-in room near you on the table server (people and Hops' blobs), or Hops' room here when tables are off. */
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
  /** Getting ready for a table's snapshots (public or party room). */
  const netReset = () => {
    table.setProblem(null);
    setEnd(null);
    haveMat.current = false;
    setMatReady(false);
    snaps.current = [];
    me.current = freshMe();
    guess.current.clear();
    pend.current = null;
    backAt.current = 0;
    ME.current = -1;
    netOwner.current.fill(-1);
    ren.current?.bind(netOwner.current);
    setZ(1);
    awayRef.current = Array(SEATS).fill(false);
  };

  /** Hops' room right here (no table server: embeds, or tables unavailable): the room behind the start card, with you in one
   *  squad's seat. */
  const playSolo = () => {
    unlock();
    hopsRoom.current = true;
    easyRoom(game.current);
    if (modeRef.current !== "solo") table.leave();
    setMode("solo");
    modeRef.current = "solo";
    if (ren.current) ren.current.bind(game.current.owner);
    setZ(1);
    awayRef.current = Array(SEATS).fill(false);
    const g = game.current;
    // a squad that isn't the biggest, so you start somewhere with room
    const order = [...Array(SQUADS).keys()].sort(() => Math.random() - 0.5);
    const t = order.find((k) => g.p[k * 2].alive || g.p[k * 2 + 1].alive) ?? order[0];
    const id = t * 2 + (Math.random() < 0.5 ? 0 : 1);
    ME.current = -1;
    setSteps(0);
    setPhase("finding");
    setPick(id);
    const timers = [1, 2, 3].map((k) => setTimeout(() => setSteps(k), 420 * k));
    timers.push(
      setTimeout(() => {
        const p = g.p[id];
        p.bot = false;
        respawn(g, p);
        ME.current = id;
        follow.current = id;
        aim.current = null;
        freshRun();
        setPhase("play");
        say("happy", x.hopsStart);
      }, 1650),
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
      backAt.current = backSent.current = performance.now();
      sendRef.current({ t: "live", d: { k: "back" } });
    }
    else {
      const p = game.current.p[ME.current];
      if (p) respawn(game.current, p);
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
      // Hops takes your blob back, like a person leaving a room
      p.bot = true;
      if (p.out) respawn(g, p);
    }
    ME.current = -1;
    ren.current?.bind(g.owner);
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
  // a friend's invite (?table=CODE) or a Together link opens the party room at once
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      playOnline();
      void table.join(code.toUpperCase());
    } else if (table.available && !embedded && peekPlayLink()) playOnline();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table.available]);

  // a public room: once the table has seated us and sent the mat, the finding card lets go
  useEffect(() => {
    if (mode !== "public" || phase !== "finding" || table.phase !== "live" || !matReady) return;
    setSteps(3);
    const t = setTimeout(() => {
      follow.current = seatRef.current;
      aim.current = null;
      freshRun();
      setPhase("play");
      say("happy", x.hopsStart);
    }, 900);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, phase, table.phase, matReady]);
  // the finding card's lines light up as they become true
  useEffect(() => {
    if (phase !== "finding" || mode !== "public") return;
    setSteps(others === null ? 0 : matReady ? 2 : 1);
  }, [phase, mode, others, matReady]);
  // a public room that filled up between the list's answer and our arrival: try another; if the table server is gone,
  // Hops' room here
  useEffect(() => {
    if (mode !== "public" || !table.problem) return;
    if (table.problem === "full" && roomTries.current < 3) {
      roomTries.current++;
      void table.room();
    } else if (phase === "finding") playSolo();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table.problem, mode]);

  /** Splatted and the ghost is gone: the splat card (the run is recorded once). Out of the round (`elimRef`): the card says so
   *  and its button only closes it, to watch the round until the next one starts. */
  outRef.current = () => {
    const rr = run.current;
    if (rr.reported) return;
    rr.reported = true;
    const secs = Math.round((performance.now() - rr.born) / 1000);
    const best = Math.max(loadBest(), rr.peak);
    const newBest = rr.peak > loadBest() && rr.peak > 0;
    setBest(best);
    try {
      localStorage.setItem(BEST, String(best));
    } catch {
      /* storage unavailable */
    }
    const p = profile ?? loadProfile();
    const res = recordGame(p, { won: rr.peak >= N * N * 0.02, score: rr.peak, difficulty: "goosquad-solo", secs, practice: modeRef.current === "solo" });
    setProfile(loadProfile());
    setTimeout(
      () =>
        setEnd({
          result: "lost",
          title: elimRef.current ? x.elimTitle : x.endTitle,
          body: elimRef.current ? x.elimBody : x.endBody(pct(rr.peak, areaNow())),
          cells: [
            { label: x.best, value: pct(best) },
            { label: x.splats, value: String(rr.kills) },
            { label: x.time, value: fmt(secs) },
          ],
          xp: res?.xpGained ?? 0,
          hats: res?.newHats ?? [],
          leveled: res?.leveledUp ?? false,
          newBest,
          ...(elimRef.current
            ? { primary: { label: x.watch, onClick: () => setEnd(null) } }
            : { primary: { label: x.again, onClick: playAgain } }),
          secondary: { label: x.menu, onClick: toMenu },
        }),
      350,
    );
  };

  /* ---------------- input ---------------- */
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
      if (phaseRef.current !== "play") return;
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
      if (e.pointerType === "mouse") return;
      try {
        (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
      } catch {
        /* a pointer that already ended */
      }
      const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
      const px = e.clientX - r.left;
      const py = e.clientY - r.top;
      touch.current = { ox: px, oy: py, x: px, y: py };
    },
    onPointerMove: (e: React.PointerEvent) => {
      const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
      const px = e.clientX - r.left;
      const py = e.clientY - r.top;
      if (e.pointerType === "mouse") {
        mouse.current = { x: px - r.width / 2, y: py - r.height / 2 };
        return;
      }
      const t = touch.current;
      if (!t) return;
      t.x = px;
      t.y = py;
      const d = Math.hypot(t.x - t.ox, t.y - t.oy);
      if (d > 40) {
        const a = Math.atan2(t.y - t.oy, t.x - t.ox);
        t.ox = t.x - Math.cos(a) * 40;
        t.oy = t.y - Math.sin(a) * 40;
      }
    },
    onPointerUp: () => (touch.current = null),
    onPointerCancel: () => (touch.current = null),
  };

  /* ---------------- the loop ---------------- */
  useEffect(() => {
    const glc = glRef.current;
    const fxc = fxRef.current;
    const stage = stageRef.current;
    if (!glc || !fxc || !stage) return;
    let r: Renderer;
    try {
      r = new Renderer(glc, fxc, game.current.owner);
    } catch {
      setNo3d(true);
      return;
    }
    ren.current = r;
    const size = () => {
      const b = stage.getBoundingClientRect();
      r.resize(b.width, b.height, phaseRef.current === "play");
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
    let wasPlay = false;
    const vis: VBlob[] = (visRef.current = Array.from({ length: SEATS }, (_, i) => ({ id: i, team: i >> 1, x: 0, y: 0, ang: 0, alive: false, out: true, trailing: false, ghost: 0, gx: 0, gy: 0, norev: false, shield: 0, label: "", you: false })));
    shownRef.current = vis;
    const wantAim = (): number | null => {
      const k = keys.current;
      const dx = (k.has("ArrowRight") || k.has("KeyD") ? 1 : 0) - (k.has("ArrowLeft") || k.has("KeyA") ? 1 : 0);
      const dy = (k.has("ArrowDown") || k.has("KeyS") ? 1 : 0) - (k.has("ArrowUp") || k.has("KeyW") ? 1 : 0);
      if (dx || dy) return Math.atan2(dy, dx);
      const t = touch.current;
      if (t && Math.hypot(t.x - t.ox, t.y - t.oy) > 8) return Math.atan2(t.y - t.oy, t.x - t.ox);
      const m = mouse.current;
      if (m) {
        // from your blob on screen to the pointer (the camera trails the blob a little, so the screen's middle is not the blob)
        const mv = vis[ME.current];
        const bx = mv?.alive ? (mv.x - r.cam[0]) * r.scale : 0;
        const by = mv?.alive ? (mv.y - r.cam[1]) * r.scale : 0;
        if (Math.hypot(m.x - bx, m.y - by) > 12) return Math.atan2(m.y - by, m.x - bx);
      }
      return null;
    };
    /** Online: your blob just moved onto square k. What the table will decide a moment later is shown now: crossing your own
     *  line (not its newest SELF_GRACE squares, like the engine) splats you; touching a rival's line splats them. Each guess is taken back
     *  if the table hasn't agreed within GUESS_MS. Lines come from the renderer's paths (what the player sees). */
    const foresee = (meId: number, k: number, team: number) => {
      const own = netOwner.current;
      if (own[k] === team) return;
      const r = ren.current;
      if (!r) return;
      const t0 = performance.now();
      const at = (pt: [number, number]) => cellOf(pt[0], pt[1]) === k;
      const mine = r.paths[meId];
      if (mine?.length) {
        // walk back past the newest squares of the line the engine forgives (SELF_GRACE)
        let len = 0;
        for (let i = mine.length - 1; i > 0; i--) {
          len += Math.hypot(mine[i][0] - mine[i - 1][0], mine[i][1] - mine[i - 1][1]);
          if (len > CS * (SELF_GRACE + 0.5) && at(mine[i - 1])) {
            me.current.frozen = t0;
            guess.current.set(meId, t0);
            onEvents([{ k: "self", v: meId, guess: 1 } as Ev], () => ({ x: me.current.x, y: me.current.y, team }));
            return;
          }
        }
      }
      for (const b of vis) {
        if (!b.alive || b.team === team || b.shield > 0 || guess.current.has(b.id)) continue;
        const path = r.paths[b.id];
        if (path?.length && path.some(at)) {
          guess.current.set(b.id, t0);
          onEvents([{ k: "kill", v: b.id, by: meId, guess: 1 } as Ev], () => ({ x: b.x, y: b.y, team: b.team }));
        }
      }
    };
    /** Online: your blob just got home with a line out. The claim (your line and everything it closes off from the mat's edge,
     *  as the engine's `claim`) is coloured in now; the table's own claim a moment later settles it (`settleClaim`). */
    const predictClaim = (meId: number, team: number, x0: number, y0: number, t: number) => {
      const own = netOwner.current;
      const r = ren.current;
      const path = r?.paths[meId];
      if (!r || !path || path.length < 2) return;
      const wall = new Uint8Array(N * N);
      for (let k = 0; k < N * N; k++) if (own[k] === team) wall[k] = 1;
      for (let i = 1; i < path.length; i++) {
        const [ax, ay] = path[i - 1];
        const [bx, by] = path[i];
        const n = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / (CS / 3)));
        for (let q = 0; q <= n; q++) wall[cellOf(ax + ((bx - ax) * q) / n, ay + ((by - ay) * q) / n)] ||= 2;
      }
      const vis = new Uint8Array(N * N);
      const Q = new Int32Array(N * N);
      let qh = 0;
      let qt = 0;
      const push = (k: number) => {
        if (!vis[k] && !wall[k]) {
          vis[k] = 1;
          Q[qt++] = k;
        }
      };
      for (let i = 0; i < N; i++) {
        push(i);
        push((N - 1) * N + i);
        push(i * N);
        push(i * N + N - 1);
      }
      while (qh < qt) {
        const k = Q[qh++];
        const cx = k % N;
        if (cx > 0) push(k - 1);
        if (cx < N - 1) push(k + 1);
        if (k >= N) push(k - N);
        if (k < N * (N - 1)) push(k + N);
      }
      const pd = pend.current ?? { at: 0, cells: new Map<number, number>(), shown: true };
      const cells: number[] = [];
      for (let k = 0; k < N * N; k++)
        if (!vis[k] && own[k] !== team) {
          if (!pd.cells.has(k)) pd.cells.set(k, own[k]);
          own[k] = team;
          cells.push(k);
        }
      if (!cells.length) return;
      pd.at = t;
      pd.shown = true;
      predicted.current++;
      pend.current = pd;
      r.changed(cells, x0, y0, t / 1000);
      const gain = (cells.length / areaNow()) * 100;
      if (gain > 0.05) r.pop(x0, y0 - 30, `+${gain.toFixed(1)}%`, TEAMS[team].css);
      r.squish(meId);
      if (phaseRef.current === "play") {
        gooSfx.glorp(gain / 4);
        haptic(20);
        if (gain > 6) say("win", x.hopsBig);
      }
    };
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      firstFrame.mark();
      const raw = (now - last) / 1000;
      const dt = Math.min(0.05, raw);
      last = now;
      const play = phaseRef.current === "play";
      if (play !== wasPlay) {
        wasPlay = play;
        size();
      }
      // a slow machine: draw the goo at 1× from here on (never mid-claim swaps of anything else)
      if (!r.lowQ && play) {
        fcnt++;
        fsum += raw;
        if (fcnt === 90) {
          if (fsum / fcnt > 0.024) {
            r.lowQ = true;
            size();
          }
          fcnt = 0;
          fsum = 0;
        }
      }
      const isOnline = modeRef.current !== "solo";
      const a = play ? wantAim() : null;
      if (a !== null) aim.current = a;
      if (!isOnline) {
        const g = game.current;
        acc = Math.min(0.25, acc + dt);
        const aims: (number | null)[] = Array(SEATS).fill(null);
        if (ME.current >= 0) aims[ME.current] = aim.current;
        while (acc >= STEP) {
          acc -= STEP;
          step(g, aims, (i) => i === ME.current);
        }
        const ch = takeChanges(g);
        if (ch.length) {
          const by = new Map<number, number[]>();
          for (let i = 0; i < ch.length; i += 3) {
            const list = by.get(ch[i + 2]) ?? [];
            by.set(ch[i + 2], list);
            list.push(ch[i]);
          }
          by.forEach((cells, who) => {
            const p = g.p[who];
            r.changed(cells, p ? p.x : ((cells[0] % N) + 0.5) * CS, p ? p.y : (Math.floor(cells[0] / N) + 0.5) * CS, now / 1000);
          });
        }
        const evs = takeEvents(g);
        if (evs.length) onEvents(evs, (i) => ({ x: g.p[i].x, y: g.p[i].y, team: g.p[i].team }));
        g.p.forEach((p, i) => {
          const v = vis[i];
          v.x = p.x;
          v.y = p.y;
          v.ang = p.ang;
          v.alive = p.alive;
          v.out = p.out;
          v.trailing = p.tr.length > 0;
          v.ghost = p.ghost;
          v.gx = p.gx;
          v.gy = p.gy;
          v.norev = p.norev;
          v.shield = p.shield;
          v.you = i === ME.current;
          v.label = labelOf(i);
        });
        const mp = g.p[ME.current];
        if (mp) elimRef.current = !!mp.elim;
        if (play && mp?.out && !run.current.reported) outRef.current();
      } else if (haveMat.current && snaps.current.length) {
        // others drawn just as far behind as this connection's snapshot gaps and jitter need (on the table's clock); you predicted at once
        const sn = snaps.current;
        const ck = clk.current;
        const wantDly = clamp(1000 / LIVE_HZ + ck.late + 10, 40, 250);
        ck.dly += (wantDly - ck.dly) * (wantDly > ck.dly ? 0.15 : 0.01);
        if (!Number.isFinite(ck.offS)) ck.offS = ck.off;
        ck.offS += (ck.off - ck.offS) * 0.05;
        const at = now - ck.offS - ck.dly;
        if (pend.current && now - pend.current.at > CLAIM_MS) settleClaim();
        let i = sn.length - 1;
        while (i > 0 && sn[i - 1].at > at) i--;
        const b = sn[i];
        const pa = sn[Math.max(0, i - 1)];
        const span = b.at - pa.at;
        // past the newest snapshot a blob goes on along its way (up to EXTRA_MS) rather than stopping
        const k = span <= 0 ? 1 : clamp((at - pa.at) / span, 0, 1 + EXTRA_MS / span);
        const odt = Math.min(0.25, raw);
        const meId = seatRef.current;
        const own = netOwner.current;
        for (let j = 0; j < SEATS; j++) {
          const q = b.rows[j];
          const p0 = pa.rows[j] ?? q;
          const v = vis[j];
          // a splat shows the moment its snapshot arrives (not 110 ms later), or when this page saw it coming
          const newest = sn[sn.length - 1].rows[j] ?? q;
          const g0 = guess.current.get(j);
          const guessed = g0 !== undefined && now - g0 < GUESS_MS && !!(newest[3] & 1);
          if (g0 !== undefined && !guessed && now - g0 >= GUESS_MS) guess.current.delete(j);
          const alive = !!(q[3] & 1) && !!(newest[3] & 1) && !guessed;
          const jump = Math.hypot(q[0] - p0[0], q[1] - p0[1]) > 60 || !(p0[3] & 1);
          const wasAlive = v.alive;
          v.alive = alive;
          v.out = !!(q[3] & 4);
          v.trailing = !!(q[3] & 2);
          v.norev = !!(q[3] & 8);
          v.shield = q[3] & 16 ? 1 : 0;
          v.ghost = q[4] / 10;
          chase(v, q, p0, k, span, odt, jump || !wasAlive, SPEED);
          v.ang = jump ? q[2] / 100 : lerpAng(p0[2] / 100, q[2] / 100, Math.min(1, k));
          v.gx = q[0];
          v.gy = q[1];
          v.you = j === meId;
          v.label = labelOf(j);
          if (j === meId && alive) {
            const m = me.current;
            // your blob moves by the real time since the last frame (a slow frame capped at 50 ms left it behind the table,
            // which then pulled it back with a jerk)
            const dt = Math.min(1, raw);
            if (m.on && !m.frozen) {
              const want = aim.current ?? m.ang;
              const da = angDiff(want, m.ang);
              // kept within one turn (−π..π) so it never winds up
              m.ang = angDiff(m.ang + clamp(da, -TURN * dt, TURN * dt), 0);
              // the table's correction, a little each frame (never a jump)
              const ease = 1 - Math.exp(-dt * 10);
              // half the character's own speed for small differences (a bigger push looks like a jump forward), up to 2.5× for big
              // ones (a late network can leave the table well apart from this page): a quick slide, never a teleport
              const cap = (SPEED * (0.5 + Math.min(2, Math.hypot(m.cx, m.cy) / 60)) * dt) / Math.max(1e-6, Math.hypot(m.cx, m.cy) * ease);
              const sx = m.cx * ease * Math.min(1, cap);
              const sy = m.cy * ease * Math.min(1, cap);
              m.cx -= sx;
              m.cy -= sy;
              for (const h of m.hist) {
                h.x += sx;
                h.y += sy;
              }
              const sub = Math.ceil((SPEED * dt) / (CS * 0.4));
              for (let st = 0; st < sub && !m.frozen; st++) {
                const { b0, b1 } = bounds({ z: zRef.current });
                m.x = clamp(m.x + (Math.cos(m.ang) * SPEED * dt) / sub + sx / sub, b0 + CS * 1.5, b1 - CS * 1.5);
                m.y = clamp(m.y + (Math.sin(m.ang) * SPEED * dt) / sub + sy / sub, b0 + CS * 1.5, b1 - CS * 1.5);
                const kc = cellOf(m.x, m.y);
                if (kc !== m.cell) {
                  const from = m.cell;
                  m.cell = kc;
                  foresee(j, kc, v.team);
                  // home with a line out: claim it now
                  if (!m.frozen && from >= 0 && own[kc] === v.team && own[from] !== v.team) predictClaim(j, v.team, m.x, m.y, now);
                }
              }
              remember(m, now);
            }
            if (m.on) {
              v.x = m.x;
              v.y = m.y;
              v.ang = m.ang;
              // your line: off your land (the table's flag comes a moment later, and lags your claim)
              v.trailing = own[cellOf(m.x, m.y)] !== v.team;
            }
            if (m.frozen) {
              v.alive = false;
              v.trailing = false;
              v.gx = m.x;
              v.gy = m.y;
              v.ghost = GHOST_S;
            }
          }
        }
        // where you're heading, a few times a second (and at once when it turns)
        // the heading this page is actually flying, not where the pointer is: the table turns toward the pointer at its own pace
        // and, with the pointer close to straight behind, could turn the other way round (circling made the two paths split and
        // your character lurch or snap to the table's)
        const mh = me.current;
        // plus a short lead the way it is still turning (at most LEAD_S of turning): sent bare, the table stopped turning whenever
        // the next message was late and flew straight, so a circle drifted apart from this page's and you were pulled sideways
        const want = aim.current === null ? null : mh.on ? angDiff(mh.ang + clamp(angDiff(aim.current, mh.ang), -TURN * LEAD_S, TURN * LEAD_S), 0) : aim.current;
        const sv = sent.current;
        if (want !== null && play && (Math.abs(angDiff(want, sv.a)) > 0.03 || now - sv.at > 400) && now - sv.at > 1000 / LIVE_HZ) {
          sv.a = want;
          sv.at = now;
          sendRef.current({ t: "live", d: { k: "a", a: Math.round(want * 1000) / 1000 } });
        }
      }
      r.track(vis, dt);
      // the camera: you, or (behind the start card) one of Hops' blobs, a new one now and then
      let fol = vis[ME.current >= 0 ? ME.current : follow.current];
      if (ME.current < 0 && (now - followAt > 9000 || !fol.alive)) {
        followAt = now;
        const alive = vis.filter((v) => v.alive);
        if (alive.length) follow.current = alive[Math.floor(Math.random() * alive.length)].id;
        fol = vis[follow.current];
      }
      const meV = ME.current >= 0 ? vis[ME.current] : undefined;
      r.draw(vis, { T: now / 1000, say: said, dt, follow: fol, me: meV, play, touch: touch.current, noRevive: x.noRevive, revive: x.revive });
      if (play && now - hudAt > 200) {
        hudAt = now;
        const owner = isOnline ? netOwner.current : game.current.owner;
        const c = new Array(SQUADS).fill(0);
        for (let q = 0; q < N * N; q++) if (owner[q] >= 0) c[owner[q]]++;
        const mt = meV?.team ?? 0;
        if (meV?.alive) run.current.peak = Math.max(run.current.peak, c[mt]);
        // squads with nobody in them (a party room without bots) aren't on the board
        const ord = [...Array(SQUADS).keys()].filter((t) => !(awayRef.current[t * 2] && awayRef.current[t * 2 + 1])).sort((p, q) => c[q] - c[p]);
        const narrow = stage.clientWidth < 640;
        const top = ord.slice(0, narrow ? 3 : 5);
        if (!top.includes(mt)) top.push(mt);
        const area = isOnline ? areaNow() : N * N;
        const board = top.map((t) => ({ t, v: (c[t] / area) * 100, r: ord.indexOf(t) + 1 }));
        let dead = "";
        let deadSub = "";
        if (meV && !meV.alive && !meV.out) {
          const mate = vis[meV.id ^ 1];
          dead = x.splat;
          deadSub = meV.norev ? x.cooldown : mate.alive ? x.canRevive(mate.label, Math.max(0, Math.ceil(meV.ghost))) : x.downToo(mate.label);
        }
        setHud({ land: (c[mt] / area) * 100, rank: ord.indexOf(mt) + 1, kills: run.current.kills, board, dead, deadSub });
        const mc = miniRef.current?.getContext("2d");
        if (mc && miniRef.current) r.mini(mc, miniRef.current.width, vis, meV);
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

  /* ---------------- screens ---------------- */
  const endSkin = useMemo(() => cozyEnd({ kicker: x.title }), [x.title]);
  const onlineOk = onlineMode(table, embedded, "online", o.online).length > 0;
  const live = isNet && table.phase === "live";
  const peek = useMenuPeek(phase === "play", toMenu);
  const [ctlOpen, setCtlOpen] = useState(false);
  const closeCtl = useCallback(() => setCtlOpen(false), []);
  const meTeam = ME.current >= 0 ? ME.current >> 1 : pick >> 1;
  const squad = x.squadOf(x.squads[meTeam]);
  const mateSeat = (ME.current >= 0 ? ME.current : pick) ^ 1;
  const mateName = hopsRoom.current && mode === "solo" ? hopsSeatName(locale, mateSeat) : names.current[mateSeat];

  const startCard = (pk: PeekProps = {}) => (
    <CozyStart
      {...pk}
      locale={locale}
      kicker={best > 0 ? `${x.kicker} · ${x.best} ${pct(best)}` : x.kicker}
      title={x.title}
      blurb={x.tagline}
      cards={[
        ...(onlineOk ? [{ id: "race", icon: <Icon d={ICONS.users} />, title: x.party, sub: x.partySub, badge: "2–16", onClick: playOnline }] : []),
        { id: "controls", icon: <Icon d={KEYS_ICON} />, ...ioControlsCard(locale), onClick: () => setCtlOpen(true), stay: true },
      ]}
      playLabel={undefined}
      onPlay={() => firstFrame.whenReady(play)}
      loading={firstFrame.loading}
    />
  );

  // what the finding card can say: in a public room only what the table has told us (who else is there, your squad)
  const findSteps: (string | null)[] =
    mode === "public"
      ? [x.stepRoom, !others ? null : x.stepPeople(others), you >= 0 && matReady ? x.stepSquad(x.squads[you >> 1], labelOf(you ^ 1)) : null, x.stepGo]
      : [x.stepSquad(x.squads[meTeam], mateName), x.stepGo];
  const findingCard = (
    <div className={s.finding} role="status">
      <div className={s.goo} aria-hidden="true">
        <i />
        <i />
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

  // test hook: only when a test sets window.__GL_TEST__ before the page loads
  useEffect(() => {
    const w = window as unknown as { __GL_TEST__?: boolean; __goo?: () => unknown };
    if (!w.__GL_TEST__) return;
    w.__goo = () => {
      const own = modeRef.current === "solo" ? game.current.owner : netOwner.current;
      const meId = ME.current;
      const team = meId >= 0 ? meId >> 1 : -1;
      let cells = 0;
      for (let k = 0; k < N * N; k++) if (own[k] === team) cells++;
      const v = shownRef.current[meId];
      return { mode: modeRef.current, me: meId, cells, pending: pend.current?.cells.size ?? -1, predicted: predicted.current, path: ren.current?.paths[meId]?.length ?? -1, trailing: v?.trailing, onLand: !!v && own[cellOf(v.x, v.y)] === team, alive: v?.alive, out: v?.out, x: v?.x, y: v?.y, ang: v?.ang, back: backAt.current, frozen: me.current.frozen > 0, near: v ? shownRef.current.filter((q) => q.alive && q.id !== meId && Math.hypot(q.x - v.x, q.y - v.y) < 300).length : 0 };
    };
  }, []);
  const playing = phase === "play" && (mode === "solo" || live);
  return (
    <RoomSlotsContext.Provider value={slots}>
    <GameShell
      locale={locale}
      scene="goosquad"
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
      overlay={online && phase === "play" && table.phase !== "live" ? <OnlineOverlay table={table} locale={locale} game="goosquad" intro={x.onlineIntro} look={cz.online} /> : undefined}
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
          mode={playing ? (online ? `${x.party} · ${squad}` : squad) : undefined}
          onMenu={phase === "play" ? peek.open : undefined}
          ctl={ctl}
          stats={
            playing ? (
              <>
                <CozyStat label={x.land} value={`${hud.land.toFixed(1)}%`} />
                <CozyStat label={x.rank} value={`#${hud.rank}`} />
                <CozyStat label={x.splats} value={String(hud.kills)} />
              </>
            ) : undefined
          }
        />
        {peek.on && <CozyPeek>{startCard(peek.props)}</CozyPeek>}
        {ctlOpen && <IoControls locale={locale} game="goosquad" onClose={closeCtl} />}
        <div className={`${cz.body} ${s.field}`}>
          <div className={s.stage} ref={stageRef} {...pointer} data-play={playing || undefined}>
            <canvas ref={glRef} className={s.gl} aria-hidden="true" />
            <canvas ref={fxRef} className={s.fx} role="img" aria-label={x.title} />
            {no3d && (
              <div className={s.over}>
                <No3d locale={locale} />
              </div>
            )}
            {playing && (
              <>
                <ol className={s.board} aria-label={x.rank}>
                  {hud.board.map((b) => (
                    <li key={b.t} style={{ background: TEAMS[b.t].css }} data-me={b.t === meTeam || undefined}>
                      <span>
                        {b.r} {x.squads[b.t]}
                      </span>
                      <span>{b.v.toFixed(1)}%</span>
                    </li>
                  ))}
                </ol>
                <canvas ref={miniRef} className={s.mini} width={132} height={132} aria-hidden="true" />
                <div className={s.feed} aria-live="polite">
                  {feed.map((f) => (
                    <div key={f.id}>{f.s}</div>
                  ))}
                </div>
                {hud.dead && !end && (
                  <div className={s.dead}>
                    {hud.dead}
                    <small>{hud.deadSub}</small>
                  </div>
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
      {isNet && table.phase === "live" && tview && <IoTalk table={table} locale={locale} quick={quick} colors={TEAMS.flatMap((t) => [t.css, t.css])} bg="#2e6b55" />}
    </GameShell>
    </RoomSlotsContext.Provider>
  );
}
