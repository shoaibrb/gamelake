"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard } from "../shared/GameShell";
import type { Mood } from "../shared/Mascot";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, unlock } from "../shared/sfx";
import { useEmbed } from "../shared/EmbedContext";
import { OnlineBar, OnlineOverlay } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import {
  decodePts,
  encodePts,
  isPaper,
  MAX_SIZE,
  MIN_SIZE,
  newId,
  PAPERS,
  PIECE_CHARS,
  SEND_CHARS,
  SIZE_PX,
  splitPts,
  TOOLS,
  type Head,
  type LiveView,
  type Op,
  type OpOut,
  type PaperId,
  type Piece,
  type StrokeOp,
  type ToolId,
} from "./engine";
import { basePicture, drawSample, exportPicture, Painting, PAPER_BG, type Pt } from "./paint";
import { loadLocal, saveLocal, type Saved } from "./store";
import { COLOURS, COLOUR_NAMES, dtStrings, type TipTarget } from "./strings";
import s from "./drawtogether.module.css";
import { useVelvet, VelvetRoot, VelvetTitle, velvetEnd, velvetCss } from "../shared/velvet/Velvet";
import { DRAW_TITLE, VSTEPS } from "../shared/velvet/steps";

type Mode = "here" | "online";
/** panel: tools, colours, size and paper (a sheet on phones, always open beside the canvas on wide screens). */
type Sheet = "panel" | "save" | null;

const SIZES: Record<ToolId, number> = { pen: 6, marker: 26, crayon: 14, rainbow: 14, stamp: 20, eraser: 32, fill: 8 };
const PREFS = "gl-dt-prefs2";
/** Send the points of a stroke being drawn this often (ms): batches, never one message per pointer event. */
const FLUSH_MS = 150;
/** Keep the drawing on this device this long after the last change. */
const KEEP_MS = 1500;

/* ---------- tiny icons ---------- */
const P = {
  undo: "M9 6 4 11l5 5M4 11h10a6 6 0 0 1 0 12h-3",
  redo: "m15 6 5 5-5 5M20 11H10a6 6 0 0 0 0 12h3",
  idea: "M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z",
  save: "M12 4v11m-5-5 5 5 5-5M5 20h14",
  more: "M4 6h16M4 12h16M4 18h10",
  close: "M6 6l12 12M18 6 6 18",
};
const TOOL_ICON: Record<ToolId, string> = {
  pen: "M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3",
  marker: "m14 4 6 6-8 8H6v-6zM4 21h9",
  crayon: "M6 21l-3-3L14 7l3 3zM14 7l2-4 5 5-4 2",
  rainbow: "M2 18a10 10 0 0 1 20 0M6 18a6 6 0 0 1 12 0M10 18a2 2 0 0 1 4 0",
  stamp: "M12 20s-7-4.4-7-9.5A4 4 0 0 1 12 8a4 4 0 0 1 7 2.5C19 15.6 12 20 12 20z",
  eraser: "m7 21-4-4 11-11 7 7-8 8zM7 21h13M9 11l7 7",
  fill: "m4 11 7-7 8 8-7 7zM20 15s2 3 2 4a2 2 0 0 1-4 0c0-1 2-4 2-4z",
};
const STAMP_ICON = [TOOL_ICON.stamp, "M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z", "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 3a3 3 0 0 1 0 6 3 3 0 0 1 0-6zM12 15a3 3 0 0 1 0 6 3 3 0 0 1 0-6zM3 12a3 3 0 0 1 6 0 3 3 0 0 1-6 0zM15 12a3 3 0 0 1 6 0 3 3 0 0 1-6 0z"];
const Icon = ({ d, size = 22 }: { d: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

/** A small stroke drawn with the real tool, for the wide panel's tool buttons. */
function ToolSample({ tool, color }: { tool: ToolId; color: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const g = c.getContext("2d")!;
    g.clearRect(0, 0, c.width, c.height);
    if (tool === "fill") {
      g.fillStyle = color;
      g.beginPath();
      g.roundRect(40, 12, 112, 40, 10);
      g.fill();
      return;
    }
    if (tool === "eraser") {
      g.fillStyle = "#3a5a66";
      g.fillRect(18, 18, 156, 28);
    }
    // the eraser's sample cuts through a band of colour
    if (tool === "eraser") g.globalCompositeOperation = "destination-out";
    drawSample(g, { b: tool, c: tool === "eraser" ? "#000000" : color, w: tool === "pen" ? 6 : tool === "stamp" ? 12 : 14, k: 0 }, 192, 64);
    g.globalCompositeOperation = "source-over";
  }, [tool, color]);
  return <canvas ref={ref} width={192} height={64} aria-hidden="true" />;
}

/** Strokes as seen from seat `me`: my strokes become seat 0 and the partner's seat 1. */
const fromSeat = (strokes: StrokeOp[], me: number): StrokeOp[] => (me === 0 ? strokes : strokes.map((op) => ({ ...op, s: op.s === me ? 0 : 1 })));
const isTool = (v: unknown): v is ToolId => typeof v === "string" && (TOOLS as readonly string[]).includes(v);

type Draw = {
  id: string;
  hd: Head;
  pointer: number;
  at: number;
  n: number;
  last: Pt;
  unsent: Pt[];
  chunks: string[];
  headSent: boolean;
  sx: number;
  sy: number;
};

export function DrawTogether({ locale }: { locale: Locale }) {
  const t = dtStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<Mode>("here");
  // drawing here while the invite table waits (28 Nov 2026: hosts sat on the start card and left before the partner came)
  const [waiting, setWaiting] = useState(false);
  const [copiedWait, setCopiedWait] = useState(false);
  const vel = useVelvet("drawtogether");
  // the title card over the canvas when the game opens (not when joining a table from a link)
  const [intro, setIntro] = useState(true);
  // the title card opened again from Menu: the drawing is still there, so it gets a ✕ back to it
  const [introBack, setIntroBack] = useState(false);
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("table") || new URLSearchParams(window.location.search).get("play")) setIntro(false);
  }, []);
  const [tool, setTool] = useState<ToolId>("pen");
  const [sizes, setSizes] = useState<Record<ToolId, number>>(SIZES);
  const [color, setColor] = useState("#3a86ff");
  const [stampKind, setStampKind] = useState(0);
  const [sheet, setSheet] = useState<Sheet>(null);
  const [paper, setPaper] = useState<PaperId>("paper");
  const [pver, setPver] = useState(0);
  const [mood, setMood] = useState<Mood>("happy");
  const [quip, setQuip] = useState(t.hopsStart);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [hint, setHint] = useState<TipTarget | null>(null);
  const [lesson, setLesson] = useState<string | null>(null);
  const [freshConfirm, setFreshConfirm] = useState(false);
  const [saveUrl, setSaveUrl] = useState<string | null>(null);
  const [savedNote, setSavedNote] = useState(false);
  const [zoom, setZoom] = useState({ k: 1, x: 0, y: 0 });
  /** w: our width; avail: window height; room: the height the game area gives us in full screen (0 = not full screen); short: a phone on its side */
  const [box, setBox] = useState({ w: 0, avail: 800, room: 0, short: false });
  const [undoState, setUndoState] = useState({ undo: false, redo: false });

  const painting = useRef<Painting | null>(null);
  const viewRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const tagRef = useRef<HTMLDivElement>(null);
  const loadRef = useRef<HTMLDivElement>(null);
  const draw = useRef<Draw | null>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<{ d: number; cx: number; cy: number; k: number; x: number; y: number } | null>(null);
  const redo = useRef<string[]>([]);
  const ideaSeen = useRef<number[]>([]);
  const tipAt = useRef(0);
  const carry = useRef<{ strokes: StrokeOp[]; paper: PaperId } | null>(null);
  /** The table and round we last started a drawing for (round numbers start again at every table). */
  const lastRound = useRef("");
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const loaded = useRef(false);
  /** This drawing already counted as a game played together (saving it again doesn't count again). */
  const counted = useRef(false);
  /** My seat at the table (0 on this device), for handlers made before the round is known. */
  const seatRef = useRef(0);
  const zoomRef = useRef(zoom);
  zoomRef.current = zoom;
  const modeRef = useRef(mode);
  modeRef.current = mode;
  const paperRef = useRef(paper);
  paperRef.current = paper;

  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);

  /* ---------- online ---------- */
  const onLive = useCallback((d: unknown) => {
    const pt = painting.current;
    if (!pt || !d || typeof d !== "object") return;
    const m = d as { b: number; n?: number; o?: OpOut[]; pv?: (Piece & { s: number })[] };
    // previews first: a stroke finished in this same message then replaces its own preview
    if (Array.isArray(m.pv)) for (const pc of m.pv) pt.previewPiece(pc.s, pc.i, pc.hd, pc.p ? decodePts(pc.p) : []);
    if (Array.isArray(m.o) && typeof m.n === "number") {
      if (pt.total < m.b) pt.reset(m.b);
      let n = m.n;
      for (const op of m.o) {
        if (n < pt.total) {
          n++;
          continue;
        }
        if (n > pt.total) {
          // missed something: ask again from where we are
          tableRef.current?.send({ t: "live", d: { h: pt.total, f: 0 } });
          break;
        }
        let full: Op | null = op as Op;
        if (op.k === "s" && "me" in op) {
          full = pt.pending.find((q) => q.id === op.id) ?? null;
          if (!full) {
            // our own stroke, but this page doesn't have it (a reload): get everything again
            pt.reset(m.b);
            tableRef.current?.send({ t: "live", d: { h: m.b, f: 1 } });
            break;
          }
        }
        pt.push(n, full);
        // a fresh canvas is a new drawing: saving it counts again
        if (full.k === "x") counted.current = false;
        n++;
      }
    }
  }, []);
  const table = useTable({ game: "drawtogether", locale, onLive });
  const tableRef = useRef(table);
  tableRef.current = table;
  const online = mode === "online";

  /* ---------- the drawing ---------- */
  /** A new drawing, from strokes (and a picture of them, so they needn't be drawn again). */
  const makePainting = useCallback((strokes: StrokeOp[] = [], pic?: ImageBitmap | null) => {
    const p = new Painting(SIZE_PX, SIZE_PX);
    // strokes keep whose they are (0 = this device's artist, 1 = the partner), so undo stays with its owner
    strokes.forEach((op, i) => p.push(i, { ...op, s: op.s === 1 ? 1 : 0 }));
    if (pic) {
      p.restore(pic);
      pic.close();
    }
    counted.current = false;
    painting.current = p;
    draw.current = null;
    redo.current = [];
    setZoom({ k: 1, x: 0, y: 0 });
    setPver((v) => v + 1);
    return p;
  }, []);

  /** The drawing kept on this device; strokes from the old painting tools start a fresh canvas. */
  const openLocal = useCallback(async (): Promise<{ paper: PaperId; strokes: StrokeOp[]; pic: ImageBitmap | null }> => {
    const sv = await loadLocal();
    const strokes = sv && Array.isArray(sv.strokes) && sv.strokes.every((op) => isTool(op?.hd?.b)) ? sv.strokes : [];
    let pic: ImageBitmap | null = null;
    if (strokes.length && sv?.pic && sv.picN === strokes.length)
      try {
        pic = await createImageBitmap(sv.pic);
      } catch {
        pic = null;
      }
    return { paper: sv && isPaper(sv.paper) ? sv.paper : "paper", strokes, pic };
  }, []);

  const keepNow = useCallback(async () => {
    const p = painting.current;
    if (!p || modeRef.current !== "here") return;
    const strokes = p.liveStrokes();
    const v: Saved = { paper: paperRef.current, strokes };
    // a picture of the drawing comes back at once next visit (only when it shows exactly these strokes)
    if (strokes.length && !p.busy && !p.pending.length) {
      const pic = await basePicture(p);
      if (pic && painting.current === p && p.liveStrokes().length === strokes.length) {
        v.pic = pic;
        v.picN = strokes.length;
      }
    }
    await saveLocal(v);
  }, []);
  const persist = useCallback(() => {
    if (modeRef.current !== "here" || !loaded.current) return;
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => void keepNow(), KEEP_MS);
  }, [keepNow]);

  const toHere = (from?: { strokes: StrokeOp[]; paper: PaperId }) => {
    setMode("here");
    setSheet(null);
    if (from) {
      setPaper(from.paper);
      makePainting(from.strokes);
      void saveLocal({ paper: from.paper, strokes: from.strokes });
    } else
      void openLocal().then((sv) => {
        setPaper(sv.paper);
        makePainting(sv.strokes, sv.pic);
      });
    say("happy", t.hopsStart);
  };

  const setOnlineEnd = useCallback(
    (e: EndCard | null) => {
      if (!e) return setEnd(null);
      // the partner left: keep the drawing, here or at a new table
      setEnd({
        ...e,
        primary: {
          label: t.inviteAgain,
          onClick: () => {
            const pt = painting.current;
            carry.current = pt ? { strokes: fromSeat(pt.liveStrokes(), seatRef.current), paper: paperRef.current } : null;
            setEnd(null);
            tableRef.current.leave();
            void tableRef.current.invite(2);
          },
        },
        secondary: {
          label: t.keepPainting,
          onClick: () => {
            const pt = painting.current;
            const strokes = pt ? fromSeat(pt.liveStrokes(), seatRef.current) : [];
            setEnd(null);
            tableRef.current.leave();
            toHere({ strokes, paper: paperRef.current });
          },
        },
      });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t],
  );
  const round = useOnlineRound({
    table,
    locale,
    game: "drawtogether",
    active: online,
    profile,
    setProfile: (p) => setProfile(p),
    setEnd: setOnlineEnd,
    say,
    narrate: false,
    together: true,
  });
  const view = round.view;
  const lv = online && view?.g ? (view.g as LiveView) : null;
  const playing = online && !!view && view.status === "playing" && table.phase === "live";
  const seat = online && view ? view.you : 0;
  const other = seat === 0 ? 1 : 0;
  seatRef.current = seat;
  const them = view ? round.nameOf(view.seats.findIndex((_, k) => k !== view.you)) : "";

  // first visit: preferences and the drawing kept on this device, or a table from an invite link
  useEffect(() => {
    setProfile(loadProfile());
    try {
      const raw = localStorage.getItem(PREFS);
      if (raw) {
        const v = JSON.parse(raw) as Partial<{ tool: ToolId; sizes: Record<ToolId, number>; color: string; stamp: number }>;
        if (isTool(v.tool)) setTool(v.tool);
        if (v.sizes) setSizes({ ...SIZES, ...v.sizes });
        if (v.color && /^#[0-9a-f]{6}$/i.test(v.color)) setColor(v.color);
        if (v.stamp === 0 || v.stamp === 1 || v.stamp === 2) setStampKind(v.stamp);
      }
    } catch {
      /* storage unavailable */
    }
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      makePainting();
      void table.join(code.toUpperCase());
      loaded.current = true;
    } else
      void openLocal().then((sv) => {
        setPaper(sv.paper);
        makePainting(sv.strokes, sv.pic);
        loaded.current = true;
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(PREFS, JSON.stringify({ tool, sizes, color, stamp: stampKind }));
    } catch {
      /* storage unavailable */
    }
  }, [tool, sizes, color, stampKind]);

  useEffect(() => {
    persist();
  }, [paper, persist]);

  // online: a new round (a table just filled) starts a fresh log; tell the table what we have
  useEffect(() => {
    if (!playing || !view || !lv) return;
    const key = `${table.code}:${view.round}`;
    if (lastRound.current === key) return;
    lastRound.current = key;
    const c = carry.current;
    carry.current = null;
    makePainting();
    table.send({ t: "live", d: { h: 0, f: 1 } });
    say("happy", them ? t.hopsJoined(them) : t.hopsOnline);
    if (c && view.you === 0 && lv.n === 0) {
      // bring the drawing from before to the new table
      if (c.paper !== lv.paper) table.send({ t: "live", d: { pp: c.paper } });
      // whole strokes in batches under the table's message limit; a long stroke goes in parts (m: 1 = more to come)
      type SeedItem = { i: string; hd?: Head; p: string; s?: number; m?: 1 };
      let batch: SeedItem[] = [];
      let chars = 0;
      const flush = () => {
        if (batch.length) table.send({ t: "live", d: { seed: batch } });
        batch = [];
        chars = 0;
      };
      for (const st of c.strokes) {
        const parts = splitPts(st.p, SEND_CHARS);
        parts.forEach((part, k) => {
          const item: SeedItem = { i: st.id, p: part, ...(k === parts.length - 1 ? {} : { m: 1 as const }) };
          if (k === 0) Object.assign(item, { hd: st.hd, s: st.s === 1 ? 1 : 0 });
          if (chars + part.length + 200 > SEND_CHARS || batch.length >= 40) flush();
          batch.push(item);
          chars += part.length + 200;
        });
      }
      flush();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, view?.round, table.code]);

  // the paper chosen at the table
  useEffect(() => {
    if (lv && isPaper(lv.paper) && lv.paper !== paper) setPaper(lv.paper);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lv?.paper]);

  // reconnected after a drop: say what we have, and resend strokes the table may never have got
  const wasConnected = useRef(true);
  useEffect(() => {
    const pt = painting.current;
    if (table.connected && !wasConnected.current && playing && pt) {
      table.send({ t: "live", d: { h: pt.total, f: 0 } });
      // each stroke whole again, in pieces the table takes (the first carries the settings, so the table starts it afresh)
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

  /* ---------- layout ---------- */
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const check = () => {
      const full = document.documentElement.classList.contains("gl-full");
      // full screen: the game area (the shell's stage) has a fixed height; measure it, not where we sit inside it
      let room = 0;
      const stage = full ? el.closest<HTMLElement>("[data-gl-fit]")?.parentElement : null;
      if (stage) {
        const cs = getComputedStyle(stage);
        room = stage.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      }
      const short = window.innerHeight < 560 && window.innerWidth > window.innerHeight * 1.2;
      setBox((b) => {
        const n = { w: el.clientWidth, avail: window.innerHeight, room: Math.max(0, Math.round(room)), short };
        return b.w === n.w && b.avail === n.avail && b.room === n.room && b.short === n.short ? b : n;
      });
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
  // three layouts: a phone on its side (tools in slim rails left and right of the canvas), wide screens (panel on
  // the right) and phones upright (tools under the canvas)
  const side = box.short;
  const wide = !side && box.w >= 760;
  const RAIL = 56;
  // on its side, ask the game frame for its tight full-screen spacing (see shell.module.css, gl-compact)
  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle("gl-compact", side);
    window.dispatchEvent(new Event("gl-relayout"));
    return () => html.classList.remove("gl-compact");
  }, [side]);
  const maxW = Math.max(200, (side ? box.w - 2 * RAIL - 24 : wide ? box.w - 314 : box.w) - 4);
  // the height the canvas may take: in full screen, the game area less the rows around the canvas;
  // otherwise the window less the page around the game (phones scroll a little to reach the tools)
  const around = side ? 12 : wide ? 70 : 210;
  const maxH = box.room ? Math.max(side ? 160 : 240, box.room - around) : Math.max(side ? 160 : 260, Math.min(900, box.avail - (side ? 16 : wide ? 300 : 380)));
  const disp = Math.round(Math.min(maxW, maxH));

  /* ---------- drawing loop ---------- */
  useEffect(() => {
    let raf = 0;
    let lastTidy = 0;
    let ctx: CanvasRenderingContext2D | null = null;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const p = painting.current;
      const c = viewRef.current;
      if (!p || !c) return;
      if (c.width !== p.W || c.height !== p.H) {
        c.width = p.W;
        c.height = p.H;
        p.dirty = true;
        ctx = null;
      }
      ctx ??= c.getContext("2d");
      if (p.busy) p.pump(8);
      if (now - lastTidy > 1000) {
        lastTidy = now;
        p.tidyPreviews(performance.now());
      }
      if (p.dirty && ctx) p.present(ctx);
      // the partner's name tag at their pen
      const tag = tagRef.current;
      if (tag) {
        const pen = p.partnerPen;
        if (pen && performance.now() - pen.at < 2500) {
          tag.style.display = "flex";
          tag.style.left = `${(pen.x / p.W) * 100}%`;
          tag.style.top = `${(pen.y / p.H) * 100}%`;
          tag.style.transform = `translate(10px, 10px) scale(${1 / zoomRef.current.k})`;
          const dot = tag.firstElementChild as HTMLElement | null;
          if (dot) dot.style.background = pen.hd.c;
        } else if (tag.style.display !== "none") tag.style.display = "none";
      }
      const ld = loadRef.current;
      if (ld) {
        const behind = p.total - p.rendered;
        if (behind > 60) {
          ld.style.display = "flex";
          ld.textContent = t.loading(Math.round((p.rendered / Math.max(1, p.total)) * 100));
        } else if (ld.style.display !== "none") ld.style.display = "none";
      }
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [t]);

  // undo / redo buttons follow the log
  useEffect(() => {
    const id = setInterval(() => {
      const p = painting.current;
      if (!p) return;
      const mine = p.strokesOf(seat);
      const can = mine.some((x) => !x.deleted) && !p.pending.length && !p.busy;
      const canRedo = redo.current.length > 0 && !p.pending.length && !p.busy;
      setUndoState((u) => (u.undo === can && u.redo === canRedo ? u : { undo: can, redo: canRedo }));
    }, 250);
    return () => clearInterval(id);
  }, [seat]);

  /* ---------- strokes ---------- */
  const head = (tl: ToolId): Head => ({ b: tl, c: tl === "eraser" ? "#000000" : color, w: sizes[tl], ...(tl === "stamp" ? { k: stampKind } : {}) });
  const send = useCallback((d: unknown) => tableRef.current.send({ t: "live", d }), []);
  const canPaint = !online || (playing && table.connected && !lv?.full);

  const flushDraw = useCallback(
    (endIt: boolean) => {
      const d = draw.current;
      if (!d) return;
      // the table takes up to ~6000 characters per piece: long lines go in several
      const parts: string[] = [];
      for (let i = 0; i < d.unsent.length; i += 1200) parts.push(encodePts(d.unsent.slice(i, i + 1200)));
      d.unsent = [];
      d.chunks.push(...parts);
      if (modeRef.current !== "online") return;
      if (!parts.length && !endIt && d.headSent) return;
      if (!parts.length) parts.push("");
      parts.forEach((chunk, k) => {
        const last = k === parts.length - 1;
        const pc: Piece = { i: d.id, p: chunk, ...(d.headSent ? {} : { hd: d.hd }), ...(endIt && last ? { e: 1 as const } : {}) };
        d.headSent = true;
        send({ a: [pc] });
      });
    },
    [send],
  );

  // while drawing online, send the new points in batches
  useEffect(() => {
    if (!online) return;
    const id = setInterval(() => draw.current && flushDraw(false), FLUSH_MS);
    return () => clearInterval(id);
  }, [online, flushDraw]);

  const toCanvas = (clientX: number, clientY: number) => {
    const c = viewRef.current!;
    const r = c.getBoundingClientRect();
    return { x: ((clientX - r.left) / r.width) * c.width, y: ((clientY - r.top) / r.height) * c.height };
  };

  const finishStroke = () => {
    const d = draw.current;
    const p = painting.current;
    if (!d || !p) return;
    flushDraw(true);
    draw.current = null;
    if (!d.chunks.length) {
      p.cancel();
      return;
    }
    const op: StrokeOp = { k: "s", id: d.id, s: seatRef.current, hd: d.hd, p: d.chunks.join(".") };
    p.end(op);
    redo.current = [];
    if (modeRef.current !== "online") {
      p.push(p.total, op);
      persist();
    }
  };

  const cancelStroke = () => {
    const p = painting.current;
    if (!draw.current || !p) return;
    draw.current = null;
    p.cancel();
  };

  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    const p = painting.current;
    // phones: a tap on the canvas while a sheet is open just closes it (wide screens keep the panel open beside it)
    if (!p || (sheet && !wide)) {
      if (sheet && !wide) setSheet(null);
      return;
    }
    unlock();
    // the same pen pressed again: its lift never reached us, so that stroke is done
    if (draw.current?.pointer === e.pointerId) {
      pointers.current.delete(e.pointerId);
      finishStroke();
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    // two fingers: zoom and move (a stroke that only just started is dropped)
    if (pointers.current.size === 2) {
      const d = draw.current;
      if (d) {
        if (performance.now() - d.at < 260 || d.n < 8) cancelStroke();
        else finishStroke();
      }
      const [a, b] = [...pointers.current.values()];
      const z = zoomRef.current;
      pinch.current = { d: Math.hypot(a.x - b.x, a.y - b.y), cx: (a.x + b.x) / 2, cy: (a.y + b.y) / 2, k: z.k, x: z.x, y: z.y };
      return;
    }
    if (pointers.current.size > 2 || e.button === 1 || e.button === 2) return;
    if (!canPaint) return;
    const q = toCanvas(e.clientX, e.clientY);
    const hd = head(tool);
    const id = newId();
    const pr = e.pointerType === "pen" ? Math.max(0.05, e.pressure || 0.5) : 0.5;
    const first = { x: q.x, y: q.y, p: pr };
    draw.current = { id, hd, pointer: e.pointerId, at: performance.now(), n: 1, last: first, unsent: [first], chunks: [], headSent: false, sx: q.x, sy: q.y };
    p.begin(hd, id);
    p.more([first]);
    if (tool === "fill") {
      // one tap
      pointers.current.delete(e.pointerId);
      finishStroke();
      haptic(8);
    }
  };

  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    if (pointers.current.has(e.pointerId)) pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const pn = pinch.current;
    if (pn && pointers.current.size >= 2) {
      const [a, b] = [...pointers.current.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      const k = Math.max(1, Math.min(8, (pn.k * d) / Math.max(10, pn.d)));
      const st = stageRef.current!.getBoundingClientRect();
      const cx = (a.x + b.x) / 2 - st.left, cy = (a.y + b.y) / 2 - st.top;
      const ox = pn.cx - st.left, oy = pn.cy - st.top;
      // keep the point under the fingers under the fingers
      const x = cx - ((ox - pn.x) / pn.k) * k;
      const y = cy - ((oy - pn.y) / pn.k) * k;
      setZoom(clampZoom({ k, x, y }));
      return;
    }
    if ((e.buttons & 4 || e.buttons & 2) && !draw.current) {
      // middle or right button: move the canvas
      setZoom((z) => clampZoom({ ...z, x: z.x + e.movementX, y: z.y + e.movementY }));
      return;
    }
    const d = draw.current;
    if (!d || d.pointer !== e.pointerId) return;
    const evs = (e.nativeEvent as PointerEvent).getCoalescedEvents?.() ?? [e.nativeEvent];
    const add: Pt[] = [];
    for (const ev of evs.length ? evs : [e.nativeEvent]) {
      const q = toCanvas(ev.clientX, ev.clientY);
      // a little smoothing takes the shake out of finger lines
      d.sx += (q.x - d.sx) * 0.55;
      d.sy += (q.y - d.sy) * 0.55;
      const pr = ev.pointerType === "pen" ? Math.max(0.05, ev.pressure || 0.5) : 0.5;
      if (Math.hypot(d.sx - d.last.x, d.sy - d.last.y) < 1.2) continue;
      const pq = { x: d.sx, y: d.sy, p: pr };
      add.push(pq);
      d.last = pq;
    }
    if (!add.length) return;
    d.n += add.length;
    d.unsent.push(...add);
    painting.current?.more(add);
  };

  const onUp = (e: RPointerEvent<HTMLDivElement>) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) pinch.current = null;
    const d = draw.current;
    if (!d || d.pointer !== e.pointerId) return;
    // finish exactly where the pen lifted
    const q = toCanvas(e.clientX, e.clientY);
    if (Math.hypot(q.x - d.last.x, q.y - d.last.y) > 1) {
      const pq = { x: q.x, y: q.y, p: d.last.p };
      d.unsent.push(pq);
      d.n++;
      painting.current?.more([pq]);
    }
    finishStroke();
  };

  // the canvas lost the pen without a lift (another window or app took it): finish the stroke as drawn so far
  const onLost = (e: RPointerEvent<HTMLDivElement>) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) pinch.current = null;
    if (draw.current?.pointer === e.pointerId) finishStroke();
  };
  // leaving the page mid-stroke (tab switch, app switch, a call): the lift may never come, so finish it now
  const finishRef = useRef(finishStroke);
  finishRef.current = finishStroke;
  useEffect(() => {
    const away = () => {
      if (document.visibilityState === "visible" && document.hasFocus()) return;
      pointers.current.clear();
      pinch.current = null;
      if (draw.current) finishRef.current();
    };
    window.addEventListener("blur", away);
    document.addEventListener("visibilitychange", away);
    return () => {
      window.removeEventListener("blur", away);
      document.removeEventListener("visibilitychange", away);
    };
  }, []);

  const clampZoom = (z: { k: number; x: number; y: number }) => {
    const k = Math.max(1, Math.min(8, z.k));
    if (k === 1) return { k, x: 0, y: 0 };
    const min = disp - disp * k;
    return { k, x: Math.max(min - disp * 0.3, Math.min(disp * 0.3, z.x)), y: Math.max(min - disp * 0.3, Math.min(disp * 0.3, z.y)) };
  };
  const zoomBy = (f: number, cx = disp / 2, cy = disp / 2) =>
    setZoom((z) => {
      const k = Math.max(1, Math.min(8, z.k * f));
      return clampZoom({ k, x: cx - ((cx - z.x) / z.k) * k, y: cy - ((cy - z.y) / z.k) * k });
    });

  // mouse wheel zooms around the pointer (not a page scroll)
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      const r = el.getBoundingClientRect();
      zoomBy(Math.exp(-e.deltaY * 0.0018), e.clientX - r.left, e.clientY - r.top);
    };
    el.addEventListener("wheel", wheel, { passive: false });
    return () => el.removeEventListener("wheel", wheel);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [disp]);

  /* ---------- actions ---------- */
  const chooseTool = (tl: ToolId) => {
    setTool(tl);
    if (hint === tl) setHint(null);
  };
  const setSize = (v: number) => setSizes((st) => ({ ...st, [tool]: v }));

  const undo = () => {
    const p = painting.current;
    if (!p) return;
    const mine = p.strokesOf(seat).filter((x) => !x.deleted);
    const last = mine[mine.length - 1];
    if (!last) return;
    if (last.idx < p.undoFloor) {
      say("think", t.undoTooOld);
      return;
    }
    redo.current.push(last.id);
    if (online) send({ u: last.id });
    else {
      p.push(p.total, { k: "u", id: last.id });
      persist();
    }
    if (hint === "undo") setHint(null);
  };
  const redoIt = () => {
    const p = painting.current;
    const id = redo.current.pop();
    if (!p || !id) return;
    if (online) send({ r: id });
    else {
      p.push(p.total, { k: "r", id });
      persist();
    }
  };

  // keyboard: Ctrl+Z / Ctrl+Shift+Z, [ and ] for size, E eraser, P pen
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const tg = e.target as HTMLElement | null;
      if (tg && (tg.tagName === "INPUT" || tg.tagName === "TEXTAREA" || tg.isContentEditable)) return;
      const mod = e.ctrlKey || e.metaKey;
      if (mod && e.key.toLowerCase() === "z") {
        e.preventDefault();
        if (e.shiftKey) redoIt();
        else undo();
      } else if (mod && e.key.toLowerCase() === "y") {
        e.preventDefault();
        redoIt();
      } else if (!mod && e.key === "[") setSize(Math.max(MIN_SIZE, sizes[tool] - 2));
      else if (!mod && e.key === "]") setSize(Math.min(MAX_SIZE, sizes[tool] + 2));
      else if (!mod && e.key.toLowerCase() === "e") chooseTool("eraser");
      else if (!mod && e.key.toLowerCase() === "p") chooseTool("pen");
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });

  const idea = () => {
    const pool = t.ideas;
    const free = pool.map((_, i) => i).filter((i) => !ideaSeen.current.includes(i));
    const i = free[Math.floor(Math.random() * free.length)] ?? 0;
    ideaSeen.current = [...ideaSeen.current, i].slice(-Math.max(1, pool.length - 3));
    say("happy", pool[i]);
    vel.sfx.tap();
  };

  const teach = () => {
    const tip = t.tips[tipAt.current % t.tips.length];
    tipAt.current++;
    say("think", tip.text);
    setLesson(tip.text);
    setHint(tip.on);
    setTimeout(() => setHint((h) => (h === tip.on ? null : h)), 5000);
  };

  const fresh = () => {
    setFreshConfirm(false);
    setSheet(null);
    if (online) {
      send({ ask: true });
      return;
    }
    makePainting();
    void saveLocal({ paper, strokes: [] });
  };
  const changePaper = (pp: PaperId) => {
    setPaper(pp);
    if (online) send({ pp });
  };

  const openSave = () => {
    if (!painting.current) return;
    setSheet("save");
    setSavedNote(false);
    // a small copy is plenty for the preview
    const p = painting.current;
    const sm = document.createElement("canvas");
    sm.width = sm.height = 420;
    const g = sm.getContext("2d")!;
    g.fillStyle = PAPER_BG[paper];
    g.fillRect(0, 0, 420, 420);
    g.drawImage(p.base, 0, 0, 420, 420);
    sm.toBlob((b) => b && setSaveUrl((u) => (u && URL.revokeObjectURL(u), URL.createObjectURL(b))), "image/png");
  };
  const doSave = async (share: boolean) => {
    const p = painting.current;
    if (!p) return;
    const b = await exportPicture(p, paper);
    if (!b) return;
    const name = `gamelake-drawing-${new Date().toISOString().slice(0, 10)}.png`;
    const file = new File([b], name, { type: "image/png" });
    let done = false;
    const canShare = share && !!navigator.canShare?.({ files: [file] });
    if (canShare) {
      try {
        await navigator.share({ files: [file] });
        done = true;
      } catch {
        /* cancelled */
      }
    }
    // Save, or Share in a browser that can't share files: download it (a share the person cancelled does nothing)
    if (!done && !canShare) {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(b);
      a.download = name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      done = true;
    }
    if (done) {
      setSavedNote(true);
      vel.sfx.done();
      haptic([20, 40, 20]);
      say("win", t.hopsSaved);
      // a drawing counts once as a game played together, however often it's saved or shared
      if (!counted.current) {
        counted.current = true;
        recordGame(profile ?? loadProfile(), { won: true, score: 100, difficulty: `drawtogether-${online ? "online" : "here"}` });
        setProfile(loadProfile());
      }
    }
  };
  useEffect(() => () => void (saveUrl && URL.revokeObjectURL(saveUrl)), [saveUrl]);

  /* ---------- modes ---------- */
  const toMode = (m: Mode) => {
    if (m === mode) return;
    setEnd(null);
    setSheet(null);
    if (online && m !== "online") table.leave();
    if (m === "online") {
      // keep what's on this device before the canvas is handed to the table
      if (saveTimer.current) clearTimeout(saveTimer.current);
      void keepNow();
      table.setProblem(null);
      setMode("online");
      lastRound.current = "";
      makePainting();
      say("happy", t.hopsOnline);
    } else toHere();
  };
  // the partner sat down at the table we kept while drawing here: the shared round takes over (this drawing stays saved here)
  const waitView = table.view;
  const waitPartner = !!waitView && waitView.seats.some((p, i) => i !== waitView.you && p && !p.bot);
  const waitGone = !!waitView && waitView.status !== "waiting" && waitView.status !== "playing";
  useEffect(() => {
    if (!waiting || online) return;
    if (waitPartner) {
      setWaiting(false);
      toMode("online");
    } else if (waitGone || (!waitView && table.phase === "idle")) setWaiting(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [waiting, online, waitPartner, waitGone, waitView, table.phase]);
  const copyWait = async () => {
    if (!table.inviteUrl) return;
    try {
      await navigator.clipboard.writeText(table.inviteUrl);
      table.noteInvite();
      setCopiedWait(true);
      setTimeout(() => setCopiedWait(false), 1600);
    } catch {
      /* clipboard refused */
    }
  };
  const modes = [{ id: "here", label: t.here }, ...(onlineMode(table, embedded, "online", o.online) as { id: string; label: string }[])];

  /* ---------- controls ---------- */
  const size = sizes[tool];
  const partnerColour = online && painting.current?.partnerPen ? painting.current.partnerPen.hd.c : null;
  const toolBtn = (tl: ToolId) => (
    <button key={tl} type="button" className={`${s.tool} ${tool === tl ? s.on : ""} ${hint === tl ? s.hint : ""}`} aria-label={t.brushes[tl]} title={t.brushes[tl]} aria-pressed={tool === tl} onClick={() => chooseTool(tl)}>
      <Icon d={TOOL_ICON[tl]} />
    </button>
  );
  const colours = (
    <div className={s.colours} role="group" aria-label={t.sheets.colours}>
      {COLOURS.map((c, i) => (
        <button key={c} type="button" className={`${s.dot} ${c === color ? s.dotOn : ""}`} style={{ background: c }} aria-label={COLOUR_NAMES[locale][i] ?? c} aria-pressed={c === color} onClick={() => setColor(c)} />
      ))}
      {partnerColour && !COLOURS.includes(partnerColour) && (
        <button type="button" className={`${s.dot} ${s.partner} ${partnerColour === color ? s.dotOn : ""}`} style={{ background: partnerColour }} aria-label={t.partnerColour(them)} title={t.partnerColour(them)} onClick={() => setColor(partnerColour)} />
      )}
      <label className={`${s.dot} ${s.custom} ${!COLOURS.includes(color) && color !== partnerColour ? s.dotOn : ""} ${hint === "colour" ? s.hint : ""}`} title={t.customColour} style={!COLOURS.includes(color) ? { background: color } : undefined}>
        <span className="sr-only">{t.customColour}</span>
        <input type="color" value={color} onChange={(e) => setColor(e.target.value.toLowerCase())} />
      </label>
    </div>
  );
  const sizeRow =
    tool === "fill" ? null : (
      <div className={s.sizeRow}>
        <label className={s.qs}>
          {t.size}
          <input className={s.range} type="range" min={MIN_SIZE} max={MAX_SIZE} value={size} style={{ ["--p" as string]: `${((size - MIN_SIZE) / (MAX_SIZE - MIN_SIZE)) * 100}%` }} onChange={(e) => setSize(Number(e.target.value))} />
        </label>
        <span className={s.sizeDot} aria-hidden="true">
          <i style={{ width: Math.max(4, Math.min(34, size * 0.6)), height: Math.max(4, Math.min(34, size * 0.6)), background: tool === "eraser" ? PAPER_BG[paper] : color }} />
        </span>
        {tool === "stamp" && (
          <div className={s.stamps} role="radiogroup" aria-label={t.brushes.stamp}>
            {t.stampNames.map((nm, k) => (
              <button key={k} type="button" role="radio" aria-checked={stampKind === k} aria-label={nm} title={nm} className={stampKind === k ? s.on : ""} onClick={() => setStampKind(k)}>
                <Icon d={STAMP_ICON[k]} size={18} />
              </button>
            ))}
          </div>
        )}
      </div>
    );
  const paperRow = (
    <>
      <div className={s.lbl}>{t.paper}</div>
      <div className={s.papers}>
        {PAPERS.map((pp) => (
          <button key={pp} type="button" className={`${s.pp} ${paper === pp ? s.on : ""}`} aria-pressed={paper === pp} onClick={() => changePaper(pp)}>
            <i style={{ background: PAPER_BG[pp] }} />
            {t.paperNames[pp]}
          </button>
        ))}
      </div>
      {freshConfirm ? (
        <>
          <span className={s.small}>{t.freshConfirm}</span>
          <div className={s.row}>
            <button type="button" className={s.ghost} onClick={() => setFreshConfirm(false)}>
              {t.freshNo}
            </button>
            <button type="button" className={`${s.ghost} ${s.warn}`} onClick={fresh}>
              {t.freshYes}
            </button>
          </div>
        </>
      ) : (
        <button type="button" className={`${s.ghost} ${s.warn}`} disabled={online && !playing} onClick={() => setFreshConfirm(true)}>
          {t.fresh}
        </button>
      )}
    </>
  );
  /** The whole panel: tools with samples, colours, size, paper. */
  const panel = (
    <>
      <div className={s.bgrid}>
        {TOOLS.map((b) => (
          <button key={b} type="button" className={`${s.bt} ${tool === b ? s.on : ""} ${hint === b ? s.hint : ""}`} aria-pressed={tool === b} onClick={() => chooseTool(b)}>
            <ToolSample tool={b} color={color} />
            <span>{t.brushes[b]}</span>
          </button>
        ))}
      </div>
      <div className={s.small}>{t.brushNotes[tool]}</div>
      {sizeRow}
      <div className={s.lbl}>{t.sheets.colours}</div>
      {colours}
      {paperRow}
    </>
  );
  const saveSheet = (
    <>
      <div className={s.preview}>
        {saveUrl ? (
          // a blob made on this device: next/image can't optimise it
          // eslint-disable-next-line @next/next/no-img-element
          <img src={saveUrl} alt={t.yourPainting} />
        ) : (
          <div style={{ aspectRatio: "1 / 1" }} />
        )}
      </div>
      <span className={s.small} style={{ textAlign: "center" }}>
        {savedNote ? t.saved : t.saveNote}
      </span>
      <div className={s.row}>
        {typeof navigator !== "undefined" && "share" in navigator && (
          <button type="button" className={s.ghost} onClick={() => void doSave(true)}>
            {t.share}
          </button>
        )}
        <button type="button" className={s.go} onClick={() => void doSave(false)}>
          <Icon d={P.save} size={20} /> {t.savePicture}
        </button>
      </div>
    </>
  );
  const titles: Record<Exclude<Sheet, null>, string> = { panel: t.tools.brush, save: t.sheets.save };
  const body: Record<Exclude<Sheet, null>, React.ReactNode> = { panel, save: saveSheet };

  /* ---------- what's on screen ---------- */
  const askBanner =
    online && lv && lv.ask[other] && !lv.ask[seat] ? (
      <div className={s.banner}>
        <span>{t.freshAsked(them)}</span>
        <div>
          <button type="button" className={s.ghost} onClick={() => send({ ask: true })}>
            {t.freshYes}
          </button>
        </div>
      </div>
    ) : online && lv && lv.ask[seat] ? (
      <div className={s.banner}>
        <span>{t.freshAsk(them)}</span>
        <div>
          <button type="button" className={s.ghost} onClick={() => send({ ask: false })}>
            {t.freshNo}
          </button>
        </div>
      </div>
    ) : null;

  // phones: the panel opens in a sheet over the canvas (upright) or over the right side of the game (on its side)
  const sheetEl =
    !wide && sheet ? (
      <div className={s.sheet} role="dialog" aria-label={titles[sheet]} onPointerDown={(e) => e.stopPropagation()}>
        <div className={s.grab} />
        <div className={s.sh}>
          <h2>{titles[sheet]}</h2>
          <button type="button" className={s.ib} aria-label={t.sheets.close} onClick={() => setSheet(null)}>
            <Icon d={P.close} size={20} />
          </button>
        </div>
        {sheet === "panel" && !side ? paperRow : body[sheet]}
      </div>
    ) : null;
  const undoBtn = (
    <button type="button" className={`${side ? s.tool : s.ib} ${hint === "undo" ? s.hint : ""}`} aria-label={t.tools.undo} disabled={!undoState.undo} onClick={undo}>
      <Icon d={P.undo} />
    </button>
  );
  const redoBtn = (
    <button type="button" className={side ? s.tool : s.ib} aria-label={t.tools.redo} disabled={!undoState.redo} onClick={redoIt}>
      <Icon d={P.redo} />
    </button>
  );
  const moreBtn = (
    <button type="button" className={`${s.tool} ${hint === "more" ? s.hint : ""}`} aria-label={side ? t.tools.brush : t.tools.more} title={side ? t.tools.brush : t.tools.more} aria-expanded={sheet === "panel"} onClick={() => setSheet((x) => (x === "panel" ? null : "panel"))}>
      <Icon d={P.more} />
    </button>
  );
  // small zoom control in the canvas corner: − and +, and the percentage puts the whole picture back
  const zoomCtl = (
    <div className={`${s.zoomCtl} ${hint === "more" ? s.hint : ""}`} onPointerDown={(e) => e.stopPropagation()}>
      <button type="button" aria-label={t.tools.zoomOut} disabled={zoom.k <= 1.01} onClick={() => zoomBy(1 / 1.5)}>
        <Icon d="M6 12h12" size={18} />
      </button>
      <button type="button" className={s.zoomPct} aria-label={t.tools.fit} title={t.tools.fit} disabled={zoom.k <= 1.01} onClick={() => setZoom({ k: 1, x: 0, y: 0 })}>
        {Math.round(zoom.k * 100)}%
      </button>
      <button type="button" aria-label={t.tools.zoomIn} disabled={zoom.k >= 7.99} onClick={() => zoomBy(1.5)}>
        <Icon d="M6 12h12M12 6v12" size={18} />
      </button>
    </div>
  );

  const stats = <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.05rem" }}>{online ? (them ? t.paintingWith(them) : o.online) : t.yourPainting}</span>;

  return (
    <GameShell
      locale={locale}
      scene="drawtogether"
      modes={modes}
      mode={mode}
      onMode={(m) => toMode(m as Mode)}
      stats={stats}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      end={end}
      endSkin={velvetEnd(locale)}
      look={vel.look}
      lookStyle={vel.style}
      velvet={{ onMenu: () => (setIntro(true), setIntroBack(true)) }}
      noCoach
      help={t.help}
      lesson={lesson}
      teach={online || intro ? null : { onClick: teach }}
      together
      overlay={
        online && !end ? (
          <OnlineOverlay table={table} locale={locale} game="drawtogether" intro={t.onlineIntro} look={velvetCss.online} />
        ) : undefined
      }
      below={online ? <OnlineBar table={table} locale={locale} colors={["#C8F53B", "#FFB8C9"]} showTurn={false} coop /> : undefined}
    >
      {/* the start card sits inside the frame's body (as an overlay of the whole stage it slid under the bar) */}
      {intro && !online && (
          <div className={velvetCss.cover}>
            <VelvetRoot theme={vel.theme}>
              <VelvetTitle
                locale={locale}
                onClose={introBack ? () => setIntro(false) : undefined}
                title={DRAW_TITLE[locale].name}
                steps={VSTEPS.drawtogether[locale]}
                quit={introBack ? () => setIntroBack(false) : undefined}
                pair={
                  !introBack && modes.some((m) => m.id === "online")
                    ? {
                        table,
                        name: DRAW_TITLE[locale].name,
                        onSame: () => {
                          vel.sfx.pick();
                          setIntro(false);
                        },
                        onJoined: () => {
                          toMode("online");
                          setIntro(false);
                        },
                        waitLabel: t.drawWait,
                        onWait: () => {
                          vel.sfx.pick();
                          setWaiting(true);
                          setIntro(false);
                        },
                      }
                    : undefined
                }
                play={{
                  label: DRAW_TITLE[locale].go,
                  onClick: () => {
                    unlock();
                    vel.sfx.pick();
                    setIntro(false);
                  },
                }}
              />
            </VelvetRoot>
          </div>
      )}
      {waiting && !online && !intro && table.code && (
        <div className={s.waitBar} role="status">
          <i aria-hidden="true" />
          <span>{t.waiting}</span>
          <b>{`${table.code.slice(0, 3)} ${table.code.slice(3)}`}</b>
          <button type="button" onClick={copyWait} aria-live="polite">
            {copiedWait ? t.copied : t.copyLink}
          </button>
        </div>
      )}
      <div ref={wrapRef} className={s.wrap} data-pver={pver}>
        <div className={`${s.layout} ${side ? s.sideLayout : ""}`}>
          {side && (
            <div className={s.rail}>
              {undoBtn}
              {redoBtn}
              <button type="button" className={s.tool} aria-label={t.tools.idea} title={t.tools.idea} onClick={idea}>
                <Icon d={P.idea} />
              </button>
              <button type="button" className={`${s.tool} ${s.toolGo}`} aria-label={t.tools.save} onClick={openSave}>
                <Icon d={P.save} />
              </button>
            </div>
          )}
          <div className={s.main}>
            {!side && (
              <div className={s.bar} style={{ maxWidth: disp }}>
                {undoBtn}
                {redoBtn}
                {disp >= 420 ? (
                  <button type="button" className={s.pill} onClick={idea}>
                    <Icon d={P.idea} size={20} /> {t.tools.idea}
                  </button>
                ) : (
                  <button type="button" className={s.ib} aria-label={t.tools.idea} title={t.tools.idea} onClick={idea}>
                    <Icon d={P.idea} />
                  </button>
                )}
                <span className={s.grow} />
                <button type="button" className={`${s.pill} ${s.go}`} onClick={openSave}>
                  <Icon d={P.save} size={20} /> {t.tools.save}
                </button>
              </div>
            )}
            {askBanner}
            <div
              ref={stageRef}
              className={s.stage}
              style={{ width: disp, height: disp }}
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
              onLostPointerCapture={onLost}
              onContextMenu={(e) => e.preventDefault()}
            >
              <div className={s.zoomer} style={{ width: disp, height: disp, background: PAPER_BG[paper], transform: `translate(${zoom.x}px, ${zoom.y}px) scale(${zoom.k})` }}>
                <canvas ref={viewRef} className={s.view} role="img" aria-label={online && them ? t.paintingWith(them) : t.yourPainting} />
                <div ref={tagRef} className={s.tag}>
                  <i />
                  {them}
                </div>
              </div>
              {!(sheet && !wide) && zoomCtl}
              <div ref={loadRef} className={s.loading} />
              {online && lv?.full && <div className={s.note}>{t.full}</div>}
              {online && !playing && table.phase === "live" && view?.status === "waiting" && <div className={s.note}>{t.waiting}</div>}
              {!wide && !side && sheetEl}
            </div>
            {!wide && !side && (
              <>
                <div className={s.dock}>{TOOLS.map(toolBtn)}</div>
                <div className={s.strip}>{colours}</div>
                <div className={s.quick}>
                  {sizeRow ?? <span className={s.small}>{t.brushNotes.fill}</span>}
                  {moreBtn}
                </div>
              </>
            )}
          </div>
          {side && (
            <div className={s.rail}>
              {moreBtn}
              {toolBtn(tool === "eraser" ? "pen" : tool)}
              {toolBtn("eraser")}
              <button type="button" className={`${s.swatch} ${hint === "colour" ? s.hint : ""}`} style={{ background: color }} aria-label={t.tools.colour} onClick={() => setSheet((x) => (x === "panel" ? null : "panel"))} />
            </div>
          )}
          {side && sheetEl}
          {wide && (
            <aside className={s.side} aria-label={sheet === "save" ? titles.save : titles.panel}>
              {sheet === "save" ? (
                <>
                  <div className={s.sh}>
                    <h2>{titles.save}</h2>
                    <button type="button" className={s.ib} aria-label={t.sheets.close} onClick={() => setSheet(null)}>
                      <Icon d={P.close} size={20} />
                    </button>
                  </div>
                  {saveSheet}
                </>
              ) : (
                panel
              )}
            </aside>
          )}
        </div>
      </div>
    </GameShell>
  );
}
