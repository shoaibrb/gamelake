"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard } from "../shared/GameShell";
import type { Mood } from "../shared/Mascot";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { useEmbed } from "../shared/EmbedContext";
import { OnlineBar, OnlineOverlay } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { decodePts, encodePts, newId, splitPts, PIECE_CHARS, type Head, type Op, type OpOut, type Piece, type StrokeOp, type ToolId } from "../drawtogether/engine";
import { Painting, type Pt } from "../drawtogether/paint";
import { choose, cleanAr, endTurn, guessFrom, maskOf, newGame, nextTurn, ROUND_COUNTS, step, TURN_SECONDS, view as viewOf, type Ev, type HS, type HsView } from "./engine";
import { hsStrings } from "./strings";
import s from "./hopsketch.module.css";

type Mode = "here" | "online";
const TOOLS: ToolId[] = ["pen", "marker", "fill", "eraser"];
const SIZES = [5, 14, 32];
const COLOURS = ["#1b1b1f", "#8a8f98", "#ffffff", "#7a4a2c", "#e5383b", "#ff6b2c", "#ffb703", "#8bc34a", "#2a9d5c", "#1fd1c1", "#3a86ff", "#8e5bd8", "#ff70a6", "#ffc8dd"];
/** Send a stroke's new points this often while drawing online (ms). */
const FLUSH_MS = 120;
const PAPER = "#ffffff";
/** The drawing's height in canvas pixels; its width follows the turn's shape. */
const DRAW_H = 900;
/** Does the drawing on this page have shape `ar`? */
const shapeIs = (p: Painting | null, ar: number) => !!p && Math.abs(p.W / p.H - cleanAr(ar)) < 0.02;

const ICON: Record<string, string> = {
  pen: "M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3",
  marker: "m14 4 6 6-8 8H6v-6zM4 21h9",
  fill: "m4 11 7-7 8 8-7 7zM20 15s2 3 2 4a2 2 0 0 1-4 0c0-1 2-4 2-4z",
  eraser: "m7 21-4-4 11-11 7 7-8 8zM7 21h13M9 11l7 7",
  undo: "M9 6 4 11l5 5M4 11h10a6 6 0 0 1 0 12h-3",
  clear: "M4 7h16M10 11v6M14 11v6M5 7l1 13h12l1-13M9 7V4h6v3",
  heart: "M12 20s-7-4.4-7-9.5A4 4 0 0 1 12 8a4 4 0 0 1 7 2.5C19 15.6 12 20 12 20z",
  pencil: "M4 20l4-1L19 8l-3-3L5 16z",
  check: "M5 12l5 5 9-10",
};
const Icon = ({ d, size = 20 }: { d: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

type FeedItem = { id: number; kind: "g" | "ok" | "hops" | "sys"; who?: number; text: string };
type Draw = { id: string; hd: Head; pointer: number; last: Pt; sx: number; sy: number; unsent: Pt[]; chunks: string[]; headSent: boolean };

/** The word's blanks: letters as "_", spaces as gaps, hints shown. */
function Blanks({ mask }: { mask: (string | null)[] }) {
  return (
    <span className={s.blanks} aria-hidden="true">
      {mask.map((ch, i) => (ch === " " ? <i key={i} className={s.gap} /> : <b key={i}>{ch ?? ""}</b>))}
    </span>
  );
}

/** `xmas`: the Christmas Drawing Game page (Christmas words on one device, and preselected for online tables). */
export function Hopsketch({ locale, xmas = false }: { locale: Locale; xmas?: boolean }) {
  const t = hsStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<Mode>("here");
  const [mood, setMood] = useState<Mood>("happy");
  const [quip, setQuip] = useState(t.hopsStart);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [lesson, setLesson] = useState<string | null>(null);
  const [tool, setTool] = useState<ToolId>("pen");
  const [color, setColor] = useState("#1b1b1f");
  const [size, setSize] = useState(1);
  const [feed, setFeed] = useState<FeedItem[]>([]);
  const [guess, setGuess] = useState("");
  const [now, setNow] = useState(() => Date.now());
  /** w: our width; avail: window height; room: the game area's height in full screen (0 otherwise) */
  const [box, setBox] = useState({ w: 0, avail: 800, room: 0 });
  // same device
  const [count, setCount] = useState(4);
  const [names, setNames] = useState<string[]>([]);
  const [laps, setLaps] = useState(2);
  const [secs, setSecs] = useState(80);
  const [screen, setScreen] = useState<"setup" | "pass" | "pick" | "play">("setup");
  const [ver, setVer] = useState(0);
  const [peek, setPeek] = useState(false);
  /** Same device: who is typing a guess now. */
  const [guesser, setGuesser] = useState(-1);

  const local = useRef<HS | null>(null);
  const painting = useRef<Painting | null>(null);
  const viewRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const draw = useRef<Draw | null>(null);
  const curTn = useRef(-1);
  const feedId = useRef(0);
  const tipAt = useRef(0);
  const recorded = useRef(false);
  const modeRef = useRef(mode);
  modeRef.current = mode;
  const feedRef = useRef<HTMLDivElement>(null);
  // the newest guesses stay in view
  useEffect(() => {
    const el = feedRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [feed]);

  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);
  const addFeed = useCallback((items: Omit<FeedItem, "id">[]) => {
    if (!items.length) return;
    setFeed((f) => [...f, ...items.map((x) => ({ ...x, id: ++feedId.current }))].slice(-40));
  }, []);

  // the drawing: one per turn, shaped like the artist's screen (width / height)
  const freshPainting = useCallback((ar = 1) => {
    painting.current = new Painting(Math.round(DRAW_H * cleanAr(ar)), DRAW_H);
    draw.current = null;
  }, []);
  if (!painting.current && typeof document !== "undefined") freshPainting();

  /* ---------- online ---------- */
  const tableRef = useRef<ReturnType<typeof useTable> | null>(null);
  const namesRef = useRef<(i: number) => string>(() => "");
  const seatRef = useRef(0);
  const onLive = useCallback(
    (d: unknown) => {
      const m = d as { tn: number; ar?: number; n?: number; o?: OpOut[]; pv?: (Piece & { s: number })[]; ev?: Ev[] };
      if (!m || typeof m !== "object") return;
      let pt = painting.current;
      if (m.tn !== curTn.current) {
        curTn.current = m.tn;
        freshPainting(m.ar ?? 1);
        pt = painting.current;
      } else if (m.ar && pt && !shapeIs(pt, m.ar) && !pt.total && !pt.pending.length) {
        // the turn's shape arrived (the artist picked a word): a blank drawing of that shape
        freshPainting(m.ar);
        pt = painting.current;
      }
      if (!pt) return;
      if (Array.isArray(m.pv)) for (const pc of m.pv) pt.previewPiece(pc.s, pc.i, pc.hd, pc.p ? decodePts(pc.p) : []);
      if (Array.isArray(m.o) && typeof m.n === "number") {
        let n = m.n;
        for (const op of m.o) {
          if (n < pt.total) {
            n++;
            continue;
          }
          if (n > pt.total) {
            tableRef.current?.send({ t: "live", d: { h: pt.total, tn: curTn.current } });
            break;
          }
          let full: Op | null = op as Op;
          if (op.k === "s" && "me" in op) {
            full = pt.pending.find((q) => q.id === op.id) ?? null;
            if (!full) {
              freshPainting();
              tableRef.current?.send({ t: "live", d: { h: 0, tn: curTn.current, f: 1 } });
              break;
            }
          }
          pt.push(n, full);
          n++;
        }
      }
      if (Array.isArray(m.ev)) {
        const me = seatRef.current;
        const items: Omit<FeedItem, "id">[] = [];
        for (const e of m.ev) {
          if (e.k === "g") items.push({ kind: "g", who: e.s, text: e.t });
          else if (e.k === "ok") {
            items.push({ kind: "ok", who: e.s, text: e.s === me ? t.youGotIt(e.p) : t.gotIt(namesRef.current(e.s), e.p) });
            if (e.s === me) {
              sfx.win();
              haptic([15, 30, 15]);
            } else sfx.pop(2);
          } else if (e.k === "letters") items.push({ kind: "hops", text: t.lettersFound(e.n, e.p) });
          else if (e.k === "close") items.push({ kind: "hops", text: t.close(e.t) });
          else if (e.k === "part") items.push({ kind: "hops", text: t.part(e.t) });
        }
        addFeed(items);
      }
    },
    [addFeed, freshPainting, t],
  );
  const table = useTable({ game: "hopsketch", locale, onLive });
  tableRef.current = table;
  const online = mode === "online";
  const round = useOnlineRound({ table, locale, game: "hopsketch", active: online, profile, setProfile: (p) => setProfile(p), setEnd, say, narrate: false });
  const tv = round.view;
  const ov = online && tv?.g ? (tv.g as HsView) : null;
  const playing = online && !!tv && tv.status === "playing" && table.phase === "live";
  const seat = online && tv ? tv.you : -1;
  seatRef.current = seat;

  /* ---------- local (same device) ---------- */
  // same device: the blanks of whoever is guessing (their own letters filled in)
  const lv: HsView | null = !online && local.current ? viewOf(local.current, guesser >= 0 && guesser !== local.current.artist ? guesser : -1) : null;
  const playerName = (i: number) => (online ? round.nameOf(i) : names[i]?.trim() || t.playerN(i + 1));
  namesRef.current = playerName;
  const v = online ? ov : lv;
  const iDraw = online ? !!ov && ov.artist === seat : screen === "play" && v?.phase === "draw";
  const canDraw = iDraw && v?.phase === "draw";

  // a clock for the timer and the local game's turns
  useEffect(() => {
    const id = setInterval(() => {
      const n = Date.now();
      setNow(n);
      const g = local.current;
      if (!online && g && screen === "play") {
        const before = g.phase;
        if (step(g, n)) setVer((x) => x + 1);
        if (before === "draw" && g.phase === "reveal") {
          // the local game waits for "Next" instead of moving on by itself
          g.phaseEnds = Infinity;
          say(g.got.length ? "happy" : "think", g.got.length ? t.hopsAllGot : t.hopsNobody);
        }
      }
    }, 250);
    return () => clearInterval(id);
  }, [online, screen, say, t]);

  // first visit: an invite link opens the online table
  useEffect(() => {
    setProfile(loadProfile());
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      void table.join(code.toUpperCase());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // online: a new turn wipes the canvas and the feed's hints; say hello so the table sends what we lack
  const lastTn = useRef(-1);
  useEffect(() => {
    if (!ov || !playing) return;
    if (lastTn.current !== ov.tn) {
      lastTn.current = ov.tn;
      if (curTn.current !== ov.tn) {
        curTn.current = ov.tn;
        freshPainting(ov.ar);
      }
      table.send({ t: "live", d: { h: painting.current?.total ?? 0, tn: ov.tn } });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ov?.tn, playing]);
  // Hops follows the turn
  useEffect(() => {
    if (!v) return;
    if (v.phase === "pick") say("think", iDraw ? t.hopsPick : t.choosing(playerName(v.artist)));
    else if (v.phase === "draw") say("happy", iDraw ? t.hopsDraw : t.hopsGuess);
    else if (v.phase === "reveal") say(v.got.length ? "happy" : "think", v.got.length && v.got.length >= v.order.filter((i) => !v.bots[i]).length - 1 ? t.hopsAllGot : v.got.length ? `${t.wordWas}: ${v.word}` : t.hopsNobody);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [v?.phase, v?.tn]);
  // reconnect: tell the table what we have
  const wasConnected = useRef(true);
  useEffect(() => {
    const pt = painting.current;
    if (table.connected && !wasConnected.current && playing && pt) {
      table.send({ t: "live", d: { h: pt.total, tn: curTn.current } });
      for (const op of pt.pending.slice(0, 20)) {
        const parts = splitPts(op.p, PIECE_CHARS);
        parts.forEach((part, k) => {
          const pc: Piece = { i: op.id, p: part, ...(k === 0 ? { hd: op.hd } : {}), ...(k === parts.length - 1 ? { e: 1 as const } : {}) };
          table.send({ t: "live", d: { a: [pc] } });
        });
      }
    }
    wasConnected.current = table.connected;
  }, [table.connected, playing, table]);

  /* ---------- layout and drawing loop ---------- */
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const check = () => {
      // full screen: the game area has a fixed height; measure it, not where we sit inside it
      let room = 0;
      const stage = document.documentElement.classList.contains("gl-full") ? el.closest<HTMLElement>("[data-gl-fit]")?.parentElement : null;
      if (stage) {
        const cs = getComputedStyle(stage);
        room = Math.round(stage.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom));
      }
      setBox((b) => (b.w === el.clientWidth && b.avail === window.innerHeight && b.room === room ? b : { w: el.clientWidth, avail: window.innerHeight, room: Math.max(0, room) }));
    };
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    const mo = new MutationObserver(check);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("resize", check);
    window.addEventListener("gl-relayout", check);
    return () => {
      ro.disconnect();
      mo.disconnect();
      window.removeEventListener("resize", check);
      window.removeEventListener("gl-relayout", check);
    };
  }, []);
  useEffect(() => {
    let raf = 0;
    let ctx: CanvasRenderingContext2D | null = null;
    let lastTidy = 0;
    const loop = (n: number) => {
      raf = requestAnimationFrame(loop);
      const p = painting.current;
      const c = viewRef.current;
      if (!p || !c) return;
      if (c.width !== p.W) {
        c.width = p.W;
        c.height = p.H;
        p.dirty = true;
        ctx = null;
      }
      ctx ??= c.getContext("2d");
      if (p.busy) p.pump(8);
      if (n - lastTidy > 1000) {
        lastTidy = n;
        p.tidyPreviews(performance.now());
      }
      if (p.dirty && ctx) p.present(ctx);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  // two layouts: wide screens put the tools in a rail left of the canvas and the players, guesses and
  // buttons in a column on the right, so the canvas takes all the height; phones stack everything under
  // a canvas as wide as the screen
  // three layouts. Wide (a computer at full width or in full screen): tools in a rail left of the canvas,
  // players, guesses and buttons in a column on the right. Mid (a narrower window or a tablet): the rail,
  // and the players over the canvas, guesses floating on it, the guess box under it. Phones: everything
  // stacked round a canvas as wide as the screen.
  const layout = box.w >= 1100 ? "wide" : box.w >= 760 ? "mid" : "phone";
  const wide = layout === "wide";
  const rail = layout !== "phone";
  const RAIL = 112, SIDE = 280, GAP = 12;
  const tall = box.room || box.avail - 96;
  // phones: the canvas gets the height the bars and buttons leave. Their heights are fixed per role (never
  // measured), so nothing on screen can change the canvas size while people play
  const guessingHere = !online && screen === "play" && v?.phase === "draw";
  const guessingOnline = online && v?.phase === "draw" && !iDraw;
  const around = 44 + 52 + 3 * 8 + (canDraw ? 108 : 0) + (guessingOnline ? 56 + 36 : 0) + (guessingHere ? 100 + 36 : 0);
  // the space the canvas may take; an artist draws in that shape, and everyone else sees the drawing fitted
  // into their own space (a wide screen draws wide, a phone draws upright)
  const aw = Math.max(220, wide ? box.w - RAIL - SIDE - 2 * GAP : rail ? box.w - RAIL - GAP : box.w);
  const ah = Math.max(200, wide ? tall - 58 : rail ? tall - 58 - 44 - 62 : box.room ? box.room - around : Math.round(box.w * 1.2));
  // the shape an artist draws in: the space left while drawing (tools and, on one device, the guess rows)
  const drawRoom = rail || !box.room ? ah : Math.max(200, box.room - (44 + 52 + 24 + 108 + (online ? 0 : 136)));
  const myAr = cleanAr(aw / drawRoom);
  const turnAr = v && (v.phase === "draw" || v.phase === "reveal") ? v.ar : myAr;
  const cw = Math.round(Math.min(aw, ah * turnAr));
  const ch = Math.round(cw / turnAr);
  const mainRef = useRef<HTMLDivElement>(null);
  // a blank drawing takes the turn's shape (strokes only start once the word is picked)
  useEffect(() => {
    const p = painting.current;
    if (v && (v.phase === "draw" || v.phase === "reveal") && p && !shapeIs(p, v.ar) && !p.total && !p.pending.length) freshPainting(v.ar);
  });

  /* ---------- strokes ---------- */
  const send = useCallback((d: unknown) => tableRef.current?.send({ t: "live", d }), []);
  const flushDraw = useCallback(
    (endIt: boolean) => {
      const d = draw.current;
      if (!d) return;
      const parts: string[] = [];
      for (let i = 0; i < d.unsent.length; i += 1200) parts.push(encodePts(d.unsent.slice(i, i + 1200)));
      d.unsent = [];
      d.chunks.push(...parts);
      if (modeRef.current !== "online") return;
      if (!parts.length && !endIt && d.headSent) return;
      if (!parts.length) parts.push("");
      parts.forEach((chunk, k) => {
        const pc: Piece = { i: d.id, p: chunk, ...(d.headSent ? {} : { hd: d.hd }), ...(endIt && k === parts.length - 1 ? { e: 1 as const } : {}) };
        d.headSent = true;
        send({ a: [pc] });
      });
    },
    [send],
  );
  useEffect(() => {
    if (!online) return;
    const id = setInterval(() => draw.current && flushDraw(false), FLUSH_MS);
    return () => clearInterval(id);
  }, [online, flushDraw]);

  const toCanvas = (x: number, y: number) => {
    const c = viewRef.current!;
    const r = c.getBoundingClientRect();
    return { x: ((x - r.left) / r.width) * c.width, y: ((y - r.top) / r.height) * c.height };
  };
  const finishStroke = () => {
    const d = draw.current;
    const p = painting.current;
    if (!d || !p) return;
    flushDraw(true);
    draw.current = null;
    if (!d.chunks.length) return p.cancel();
    const op: StrokeOp = { k: "s", id: d.id, s: Math.max(0, seatRef.current), hd: d.hd, p: d.chunks.join(".") };
    p.end(op);
    if (modeRef.current !== "online") p.push(p.total, op);
  };
  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    const p = painting.current;
    if (!p || !canDraw || draw.current || e.button > 0) return;
    unlock();
    e.currentTarget.setPointerCapture(e.pointerId);
    const q = toCanvas(e.clientX, e.clientY);
    const w = SIZES[size] * (tool === "eraser" ? 1.6 : tool === "marker" ? 1.5 : 1);
    const hd: Head = { b: tool, c: tool === "eraser" ? "#000000" : color, w: Math.round(w) };
    const first = { x: q.x, y: q.y, p: 0.5 };
    const id = newId();
    draw.current = { id, hd, pointer: e.pointerId, last: first, sx: q.x, sy: q.y, unsent: [first], chunks: [], headSent: false };
    p.begin(hd, id);
    p.more([first]);
    if (tool === "fill") finishStroke();
  };
  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    const d = draw.current;
    if (!d || d.pointer !== e.pointerId) return;
    const evs = (e.nativeEvent as PointerEvent).getCoalescedEvents?.() ?? [e.nativeEvent];
    const add: Pt[] = [];
    for (const ev of evs.length ? evs : [e.nativeEvent]) {
      const q = toCanvas(ev.clientX, ev.clientY);
      d.sx += (q.x - d.sx) * 0.55;
      d.sy += (q.y - d.sy) * 0.55;
      if (Math.hypot(d.sx - d.last.x, d.sy - d.last.y) < 1.2) continue;
      const pq = { x: d.sx, y: d.sy, p: ev.pointerType === "pen" ? Math.max(0.05, ev.pressure || 0.5) : 0.5 };
      add.push(pq);
      d.last = pq;
    }
    if (!add.length) return;
    d.unsent.push(...add);
    painting.current?.more(add);
  };
  const onUp = (e: RPointerEvent<HTMLDivElement>) => {
    const d = draw.current;
    if (!d || d.pointer !== e.pointerId) return;
    finishStroke();
  };
  // the turn ended (or this page lost the pen) mid-stroke: finish it
  useEffect(() => {
    if (!canDraw && draw.current) finishStroke();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canDraw]);

  const undo = () => {
    const p = painting.current;
    if (!p) return;
    const mine = p.strokesOf(Math.max(0, seatRef.current)).filter((x) => !x.deleted);
    const last = mine[mine.length - 1];
    if (!last) return;
    if (online) send({ u: last.id });
    else p.push(p.total, { k: "u", id: last.id });
  };
  const clear = () => {
    const p = painting.current;
    if (!p) return;
    if (online) send({ x: 1 });
    else p.push(p.total, { k: "x" });
  };

  /* ---------- guessing (online) ---------- */
  const sendGuess = () => {
    const g = guess.trim();
    if (!g || !playing) return;
    send({ g });
    setGuess("");
  };

  /* ---------- same device ---------- */
  const startLocal = () => {
    unlock();
    local.current = newGame(count, locale, Math.floor(Math.random() * 2 ** 31), Date.now(), [], { rounds: laps, seconds: secs, theme: xmas ? "xmas" : undefined });
    // on one device the word pick waits for the artist (no clock while the device is passed round)
    local.current.phaseEnds = Infinity;
    recorded.current = false;
    freshPainting();
    setScreen("pass");
    setVer((x) => x + 1);
    setEnd(null);
  };
  const localPick = (i: number) => {
    const g = local.current;
    if (!g) return;
    choose(g, i, Date.now(), myAr);
    freshPainting(g.ar);
    setScreen("play");
    setVer((x) => x + 1);
  };
  /** Same device: a guess typed by `guesser`; the engine judges it, and its events go to the feed. */
  const localGuess = () => {
    const g = local.current;
    const text = guess.trim();
    if (!g || guesser < 0 || !text) return;
    guessFrom(g, guesser, text, Date.now());
    setGuess("");
    const items: Omit<FeedItem, "id">[] = [];
    const seen = new Set<string>();
    g.ev.forEach((q, k) => {
      for (const e of q.splice(0)) {
        // everyone's queue gets the shared events: show each once
        const key = JSON.stringify(e);
        if ((e.k === "g" || e.k === "ok" || e.k === "like") && seen.has(key)) continue;
        seen.add(key);
        if (e.k === "g") items.push({ kind: "g", who: e.s, text: e.t });
        else if (e.k === "ok") items.push({ kind: "ok", who: e.s, text: t.gotIt(playerName(e.s), e.p) });
        else if (e.k === "letters") items.push({ kind: "hops", text: `${playerName(k)}: ${t.lettersFound(e.n, e.p)}` });
        else if (e.k === "close") items.push({ kind: "hops", text: `${playerName(k)}: ${t.close(e.t)}` });
        else if (e.k === "part") items.push({ kind: "hops", text: `${playerName(k)}: ${t.part(e.t)}` });
      }
    });
    addFeed(items);
    if (g.phase === "reveal") {
      // the word was typed: the turn is won
      g.phaseEnds = Infinity;
      sfx.win();
      haptic([15, 30, 15]);
      say("happy", t.hopsAllGot);
    } else sfx.pop(1);
    setVer((x) => x + 1);
  };
  const localEndTurn = () => {
    const g = local.current;
    if (!g) return;
    endTurn(g, Date.now());
    g.phaseEnds = Infinity;
    setVer((x) => x + 1);
  };
  const localNext = () => {
    const g = local.current;
    if (!g) return;
    nextTurn(g, Date.now());
    if (g.phase === "pick") g.phaseEnds = Infinity;
    setFeed([]);
    setGuesser(-1);
    freshPainting();
    setScreen(g.phase === "over" ? "play" : "pass");
    setVer((x) => x + 1);
  };
  // the local game's end: the podium and a game played together
  useEffect(() => {
    const g = local.current;
    if (online || !g || g.phase !== "over" || recorded.current) return;
    recorded.current = true;
    sfx.win();
    const best = Math.max(...g.score);
    const top = g.score.map((x, i) => (x === best ? i : -1)).filter((i) => i >= 0);
    say("win", top.length === 1 ? t.winner(playerName(top[0])) : t.tie);
    recordGame(profile ?? loadProfile(), { won: true, score: best, difficulty: "hopsketch-here" });
    setProfile(loadProfile());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ver, online]);

  /* ---------- modes ---------- */
  const toMode = (m: Mode) => {
    if (m === mode) return;
    setEnd(null);
    setFeed([]);
    if (online && m !== "online") table.leave();
    freshPainting();
    curTn.current = -1;
    lastTn.current = -1;
    if (m === "online") {
      table.setProblem(null);
      say("happy", t.hopsOnline);
    } else {
      setScreen("setup");
      say("happy", t.hopsStart);
    }
    setMode(m);
  };
  const modes = [{ id: "here", label: t.here }, ...(onlineMode(table, embedded, "online", o.online) as { id: string; label: string }[])];

  const teach = () => {
    const tip = t.tips[tipAt.current % t.tips.length];
    tipAt.current++;
    say("think", tip);
    setLesson(tip);
  };

  /* ---------- what's on screen ---------- */
  const left = v && v.ends && Number.isFinite(v.ends) ? Math.max(0, Math.ceil((v.ends - now) / 1000)) : null;
  const n = v ? v.score.length : 0;
  const seats = v ? v.order.filter((i) => !v.bots[i] || v.score[i] > 0) : [];
  const ranked = v ? [...Array(n).keys()].filter((i) => !v.bots[i] || v.score[i] > 0).sort((a, b) => v.score[b] - v.score[a]) : [];
  const mask = v?.mask ?? (v?.word && v.phase === "draw" ? maskOf(v.word, []) : null);
  const myLetters = v?.word ? [...v.word].filter((ch) => /[^\s\-'’]/.test(ch)).length : (mask?.filter((c) => c !== " ").length ?? 0);

  const wordBar = v && (
    <div className={s.wordBar}>
      <span className={s.round}>{t.roundOf(Math.min(v.round, v.rounds), v.rounds)}</span>
      <span className={s.word}>
        {v.phase === "draw" && (online && v.word ? <b>{v.word}</b> : mask ? <Blanks mask={mask} /> : null)}
        {v.phase === "pick" && <span className={s.dim}>{iDraw ? t.pickTitle : t.choosing(playerName(v.artist))}</span>}
        {(v.phase === "reveal" || v.phase === "over") && v.word && (
          <>
            <span className={s.dim}>{t.wordWas}</span> <b>{v.word}</b>
          </>
        )}
        {v.phase === "draw" && myLetters > 0 && <small className={s.dim}>{t.letters(myLetters)}</small>}
      </span>
      {left !== null && (v.phase === "draw" || v.phase === "pick") && <span className={`${s.timer} ${left <= 10 && v.phase === "draw" ? s.hurry : ""}`}>{left}</span>}
    </div>
  );

  const playersStrip = v && (
    <ol className={s.players} aria-label={t.players}>
      {seats.map((i) => (
        <li key={i} className={`${i === v.artist && v.phase !== "over" ? s.artist : ""} ${v.got.includes(i) && v.phase !== "over" ? s.got : ""} ${i === seat ? s.me : ""}`}>
          <span className={s.pname}>
            {i === v.artist && v.phase !== "over" && <Icon d={ICON.pencil} size={14} />}
            {v.got.includes(i) && v.phase !== "over" && <Icon d={ICON.check} size={14} />}
            {playerName(i)}
          </span>
          <span className={s.pscore}>
            {v.score[i]}
            {v.turnPts[i] > 0 && v.phase !== "over" && (v.phase === "reveal" || v.got.includes(i)) && <em>+{v.turnPts[i]}</em>}
          </span>
        </li>
      ))}
    </ol>
  );

  const toolsBar = canDraw && (
    <div className={`${s.tools} ${rail ? s.toolsRail : ""}`}>
      <div className={s.toolRow}>
        {TOOLS.map((tl) => (
          <button key={tl} type="button" className={`${s.tool} ${tool === tl ? s.on : ""}`} aria-label={t.tools[tl as "pen"]} title={t.tools[tl as "pen"]} aria-pressed={tool === tl} onClick={() => setTool(tl)}>
            <Icon d={ICON[tl]} />
          </button>
        ))}
        <span className={s.sep} />
        {SIZES.map((w, k) => (
          <button key={w} type="button" className={`${s.tool} ${size === k ? s.on : ""}`} aria-label={`${t.tools.size} ${k + 1}`} aria-pressed={size === k} onClick={() => setSize(k)}>
            <i className={s.sizeDot} style={{ width: 6 + k * 6, height: 6 + k * 6 }} />
          </button>
        ))}
        <span className={s.sep} />
        <button type="button" className={s.tool} aria-label={t.tools.undo} title={t.tools.undo} onClick={undo}>
          <Icon d={ICON.undo} />
        </button>
        <button type="button" className={s.tool} aria-label={t.tools.clear} title={t.tools.clear} onClick={clear}>
          <Icon d={ICON.clear} />
        </button>
      </div>
      <div className={s.colours} role="group" aria-label={t.tools.colour}>
        {COLOURS.map((c) => (
          <button key={c} type="button" className={`${s.dot} ${c === color ? s.dotOn : ""}`} style={{ background: c }} aria-label={c} aria-pressed={c === color} onClick={() => setColor(c)} />
        ))}
      </div>
    </div>
  );

  const guessBox = online && ov && ov.phase === "draw" && !iDraw && (
    <div className={s.guessRow}>
      {ov.got.includes(seat) ? (
        <span className={s.gotNote}>{t.youGotIt(ov.turnPts[seat])}</span>
      ) : (
        <form
          className={s.guessForm}
          onSubmit={(e) => {
            e.preventDefault();
            sendGuess();
          }}
        >
          <input value={guess} maxLength={40} onChange={(e) => setGuess(e.target.value)} placeholder={t.guessPh} aria-label={t.guessPh} autoComplete="off" autoCorrect="off" spellCheck={false} enterKeyHint="send" />
          <button type="submit" className={s.go}>
            {t.send}
          </button>
        </form>
      )}
      <button type="button" className={`${s.like} ${ov.liked ? s.on : ""}`} aria-label={t.like} aria-pressed={ov.liked} disabled={ov.liked} onClick={() => send({ like: 1 })}>
        <Icon d={ICON.heart} /> {ov.likes > 0 && t.likes(ov.likes)}
      </button>
    </div>
  );

  const feedEl = (online || (screen === "play" && feed.length > 0)) && (
    <div ref={feedRef} className={s.feed} aria-live="polite">
      {feed.slice(-12).map((f) => (
        <p key={f.id} className={f.kind === "ok" ? s.fOk : f.kind === "hops" ? s.fHops : ""}>
          {f.kind === "g" ? (
            <>
              <b>{playerName(f.who ?? 0)}</b> {f.text}
            </>
          ) : (
            f.text
          )}
        </p>
      ))}
      {!feed.length && ov?.phase === "draw" && !iDraw && <p className={s.fHops}>{t.waitingArtist}</p>}
    </div>
  );

  // phones and narrower windows: the latest guesses float over the canvas's bottom corner
  const floatFeed = v?.phase === "draw" && (
    <div className={s.strip} aria-live="polite">
      {feed.slice(-2).map((f) => (
        <p key={f.id} className={f.kind === "ok" ? s.fOk : f.kind === "hops" ? s.fHops : ""}>
          {f.kind === "g" ? (
            <>
              <b>{playerName(f.who ?? 0)}</b> {f.text}
            </>
          ) : (
            f.text
          )}
        </p>
      ))}
    </div>
  );

  const podium = v && v.phase === "over" && (
    <div className={`${s.card} ${s.over}`}>
      <h2>{t.podium}</h2>
      <ol className={s.podium}>
        {ranked.slice(0, 8).map((i, k) => (
          <li key={i} className={k === 0 ? s.first : ""}>
            <span>{k + 1}</span> <b>{playerName(i)}</b> <em>{t.pts(v.score[i])}</em>
          </li>
        ))}
      </ol>
      <div className={s.awards}>
        {v.fastest && (
          <p>
            <b>{t.awards.fastest}</b> {t.fastestAbout(playerName(v.fastest.s), Math.max(1, Math.round(v.fastest.ms / 1000)))}
          </p>
        )}
        {Math.max(...v.likesTotal) > 0 && (
          <p>
            <b>{t.awards.artist}</b> {t.likesAbout(playerName(v.likesTotal.indexOf(Math.max(...v.likesTotal))), Math.max(...v.likesTotal))}
          </p>
        )}
        {Math.max(...v.gotTotal) > 0 && (
          <p>
            <b>{t.awards.guesser}</b> {t.gotAbout(playerName(v.gotTotal.indexOf(Math.max(...v.gotTotal))), Math.max(...v.gotTotal))}
          </p>
        )}
      </div>
      {!online && (
        <button type="button" className={s.go} onClick={() => setScreen("setup")}>
          {t.again}
        </button>
      )}
    </div>
  );

  // the canvas, with what goes over it (word picks, passing the device, the answer)
  const g = local.current;
  let over: React.ReactNode = null;
  if (!online && screen === "setup") {
    over = (
      <div className={s.card}>
        <div className={s.lbl}>{t.players}</div>
        <div className={s.pills} role="radiogroup" aria-label={t.players}>
          {[2, 3, 4, 5, 6, 7, 8].map((k) => (
            <button key={k} type="button" role="radio" aria-checked={count === k} className={count === k ? s.on : ""} onClick={() => setCount(k)}>
              {k}
            </button>
          ))}
        </div>
        <div className={s.names}>
          {Array.from({ length: count }, (_, i) => (
            <input key={i} value={names[i] ?? ""} maxLength={16} placeholder={t.playerN(i + 1)} aria-label={t.playerN(i + 1)} onChange={(e) => setNames((x) => Object.assign([...x], { [i]: e.target.value }))} />
          ))}
        </div>
        <small className={s.dim}>{t.namesHint}</small>
        <div className={s.lbl}>{t.laps}</div>
        <div className={s.pills} role="radiogroup" aria-label={t.laps}>
          {ROUND_COUNTS.map((k) => (
            <button key={k} type="button" role="radio" aria-checked={laps === k} title={t.lapsAbout(k)} className={laps === k ? s.on : ""} onClick={() => setLaps(k)}>
              {k}
            </button>
          ))}
        </div>
        <div className={s.lbl}>{t.secs}</div>
        <div className={s.pills} role="radiogroup" aria-label={t.secs}>
          {TURN_SECONDS.map((k) => (
            <button key={k} type="button" role="radio" aria-checked={secs === k} className={secs === k ? s.on : ""} onClick={() => setSecs(k)}>
              {k}s
            </button>
          ))}
        </div>
        <button type="button" className={s.go} onClick={startLocal}>
          {t.start}
        </button>
      </div>
    );
  } else if (!online && g && screen === "pass" && g.phase === "pick") {
    over = (
      <div className={s.card}>
        <h2>{t.passTo(playerName(g.artist))}</h2>
        <p className={s.dim}>{t.passBody}</p>
        <button type="button" className={s.go} onClick={() => setScreen("pick")}>
          {t.showWords(playerName(g.artist))}
        </button>
      </div>
    );
  } else if (!online && g && screen === "pick" && g.phase === "pick") {
    over = (
      <div className={s.card}>
        <h2>{t.pickTitle}</h2>
        <p className={s.dim}>{t.pickBody}</p>
        {g.choices.map((c, i) => (
          <button key={c.w} type="button" className={`${s.choice} ${s[`d${c.d}`]}`} onClick={() => localPick(i)}>
            <b>{c.w}</b> <span>{t.diff[c.d]}</span>
          </button>
        ))}
      </div>
    );
  } else if (online && ov && ov.phase === "pick" && iDraw && ov.choices) {
    over = (
      <div className={s.card}>
        <h2>{t.pickTitle}</h2>
        <p className={s.dim}>{t.pickBody}</p>
        {ov.choices.map((c, i) => (
          <button key={c.w} type="button" className={`${s.choice} ${s[`d${c.d}`]}`} onClick={() => send({ pick: i, ar: myAr })}>
            <b>{c.w}</b> <span>{t.diff[c.d]}</span>
          </button>
        ))}
      </div>
    );
  } else if (v && v.phase === "pick") {
    over = (
      <div className={s.card}>
        <p>{t.choosing(playerName(v.artist))}</p>
      </div>
    );
  } else if (v && v.phase === "reveal") {
    over = (
      <div className={`${s.card} ${s.reveal}`}>
        <span className={s.dim}>{t.wordWas}</span>
        <h2>{v.word}</h2>
        {!v.got.length && <p className={s.dim}>{t.nobody}</p>}
        {!online && (
          <button type="button" className={s.go} onClick={localNext}>
            {t.next}
          </button>
        )}
      </div>
    );
  } else if (v && v.phase === "over") over = podium;

  // same device: tap who guessed it; the artist can peek at the word
  const peekBtn = g && (
    <button
      type="button"
      className={s.peek}
      onPointerDown={() => setPeek(true)}
      onPointerUp={() => setPeek(false)}
      onPointerLeave={() => setPeek(false)}
      onContextMenu={(e) => e.preventDefault()}
    >
      {peek ? (
        <>
          {wide && `${t.yourWord}: `}
          <b>{g.word}</b>
        </>
      ) : wide ? (
        t.holdWord
      ) : (
        t.yourWord
      )}
    </button>
  );
  const nameChips = g && (
    <div className={s.gotBtns} role="radiogroup" aria-label={t.whoGotIt}>
      {g.order
        .filter((i) => i !== g.artist)
        .map((i) => (
          <button key={i} type="button" role="radio" aria-checked={guesser === i} className={guesser === i ? s.on : ""} onClick={() => setGuesser(i)}>
            {playerName(i)}
          </button>
        ))}
    </div>
  );
  const localForm = (
    <form
      className={s.guessForm}
      onSubmit={(e) => {
        e.preventDefault();
        localGuess();
      }}
    >
      <input
        value={guess}
        maxLength={40}
        disabled={guesser < 0}
        onChange={(e) => setGuess(e.target.value)}
        placeholder={guesser < 0 ? t.whoGotIt : t.guessPh}
        aria-label={t.guessPh}
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        enterKeyHint="send"
      />
      <button type="submit" className={s.go} disabled={guesser < 0}>
        {t.send}
      </button>
    </form>
  );
  // same device: who is guessing, then their guess (judged by the engine). Phones get two fixed rows.
  const localControls =
    !online &&
    g &&
    screen === "play" &&
    g.phase === "draw" &&
    (wide ? (
      <div className={s.local}>
        {peekBtn}
        <div className={s.lbl}>{t.whoGotIt}</div>
        {g.tn < 3 && <small className={s.dim}>{t.whoGotItBody}</small>}
        {nameChips}
        {guesser >= 0 && localForm}
        <button type="button" className={s.nobody} onClick={localEndTurn}>
          {t.endTurn}
        </button>
      </div>
    ) : (
      <div className={`${s.local} ${s.localCompact}`}>
        <div className={s.localRow}>
          {peekBtn}
          {nameChips}
          <button type="button" className={s.nobody} onClick={localEndTurn}>
            {t.endTurn}
          </button>
        </div>
        {localForm}
      </div>
    ));

  const stats = <span className={s.stats}>{v && v.phase !== "over" ? (iDraw ? t.youDraw : t.drawing(playerName(v.artist))) : online ? o.online : t.here}</span>;
  void ver;

  return (
    <GameShell
      locale={locale}
      scene="hopsketch"
      modes={modes}
      mode={mode}
      onMode={(m) => toMode(m as Mode)}
      stats={stats}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      end={end}
      help={t.help}
      lesson={lesson}
      teach={{ onClick: teach }}
      overlay={online && !end ? <OnlineOverlay table={table} locale={locale} game="hopsketch" intro={t.onlineIntro} noHops preset={xmas ? { theme: "xmas" } : undefined} /> : undefined}
      below={online && !box.room ? <OnlineBar table={table} locale={locale} showTurn={false} /> : undefined}
    >
      <div ref={wrapRef} className={s.wrap}>
        <div className={`${s.layout} ${rail ? s.wideLayout : ""}`}>
          {rail && (
            <div className={s.rail} style={{ width: RAIL, maxHeight: ch, marginTop: wide ? 58 : 102 }}>
              {toolsBar}
            </div>
          )}
          {/* phones: the column is the full width (buttons never wrap round a narrow canvas), the canvas centred in it */}
          <div ref={mainRef} className={s.main} style={{ width: rail ? cw : box.w || undefined }}>
            {!wide && playersStrip}
            {wordBar}
            <div
              className={`${s.stage} ${canDraw ? s.drawing : ""}`}
              data-centre={!rail || undefined}
              style={{ width: cw, height: ch, background: PAPER }}
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
              onLostPointerCapture={onUp}
              onContextMenu={(e) => e.preventDefault()}
            >
              <canvas ref={viewRef} className={s.view} role="img" aria-label={v ? t.drawing(playerName(v.artist)) : t.here} />
              {over && <div className={s.overlay}>{over}</div>}
            </div>
            {!rail && toolsBar}
            {!wide && guessBox}
            {!wide && (guessingOnline || guessingHere || canDraw) && floatFeed}
            {!wide && localControls}
          </div>
          {wide && (
            <aside className={s.side} style={{ width: SIDE, maxHeight: ch + 58 }}>
              {localControls}
              {guessBox}
              {feedEl}
              {playersStrip}
            </aside>
          )}
        </div>
      </div>
    </GameShell>
  );
}
