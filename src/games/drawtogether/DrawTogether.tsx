"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard } from "../shared/GameShell";
import type { Mood } from "../shared/Mascot";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { useEmbed } from "../shared/EmbedContext";
import { useSponsorLogo } from "../shared/SponsorContext";
import { SPONSOR_LOGO_ALT } from "../shared/SponsorMark";
import { OnlineBar, OnlineOverlay } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import {
  BRUSHES,
  decodePts,
  encodePts,
  isPaper,
  isShape,
  newId,
  PAPERS,
  SHAPE_IDS,
  SHAPES,
  PIECE_CHARS,
  SEND_CHARS,
  splitPts,
  type Head,
  type LiveView,
  type Mirror,
  type Op,
  type OpOut,
  type PaperId,
  type Piece,
  type ShapeId,
  type StrokeOp,
  type ToolId,
} from "./engine";
import { exportPicture, FRAMES, framedPicture, NO_FINISH, paintPaper, Painting, PAPER_LOOK, type Finish, type Painter } from "./paint";
import { loadLocal, saveLocal } from "./store";
import { dtStrings, PALETTES, type PaletteId, type TipTarget } from "./strings";
import s from "./drawtogether.module.css";

type Mode = "here" | "online";
type Sheet = "brush" | "colour" | "canvas" | "save" | null;
type Settings = { w: number; o: number; h: number; g: number; wet: number; tp: 0 | 1 };

const DEFAULTS: Record<ToolId, Settings> = {
  pencil: { w: 4, o: 85, h: 20, g: 40, wet: 0, tp: 1 },
  ink: { w: 6, o: 100, h: 10, g: 0, wet: 0, tp: 1 },
  marker: { w: 18, o: 80, h: 20, g: 0, wet: 0, tp: 0 },
  water: { w: 40, o: 60, h: 70, g: 35, wet: 55, tp: 0 },
  oil: { w: 28, o: 85, h: 30, g: 0, wet: 45, tp: 0 },
  crayon: { w: 14, o: 90, h: 10, g: 60, wet: 0, tp: 0 },
  air: { w: 70, o: 60, h: 100, g: 0, wet: 0, tp: 0 },
  soft: { w: 30, o: 60, h: 70, g: 0, wet: 0, tp: 0 },
  calli: { w: 16, o: 100, h: 0, g: 0, wet: 0, tp: 1 },
  sparkle: { w: 24, o: 90, h: 0, g: 0, wet: 0, tp: 0 },
  neon: { w: 14, o: 100, h: 0, g: 0, wet: 0, tp: 0 },
  blend: { w: 40, o: 70, h: 60, g: 0, wet: 0, tp: 0 },
  eraser: { w: 30, o: 100, h: 30, g: 0, wet: 0, tp: 0 },
  fill: { w: 1, o: 100, h: 20, g: 0, wet: 0, tp: 0 },
};
/** Which settings each tool shows. */
const SHOWS: Record<ToolId, (keyof Settings)[]> = {
  pencil: ["w", "o", "g", "tp"],
  ink: ["w", "o", "h", "tp"],
  marker: ["w", "o", "h", "tp"],
  water: ["w", "o", "h", "g", "wet"],
  oil: ["w", "o", "wet"],
  crayon: ["w", "o", "g"],
  air: ["w", "o"],
  soft: ["w", "o", "h", "g"],
  calli: ["w", "o", "tp"],
  sparkle: ["w", "o"],
  neon: ["w", "o"],
  blend: ["w", "o", "h"],
  eraser: ["w", "o", "h"],
  fill: ["o", "h"],
};

const PREFS = "gl-dt-prefs";
/** Send the points of a stroke being drawn this often (ms): batches, never one message per pointer event. */
const FLUSH_MS = 150;

/* ---------- tiny icons ---------- */
const P: Record<string, string> = {
  undo: "M9 6 4 11l5 5M4 11h10a6 6 0 0 1 0 12h-3",
  redo: "m15 6 5 5-5 5M20 11H10a6 6 0 0 0 0 12h3",
  idea: "M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z",
  save: "M12 4v11m-5-5 5 5 5-5M5 20h14",
  brush: "M18 3 9 12M9 12c-3 0-5 2-5 5 0 1-1 3-2 3 3 1 8 0 9-3l1-3zM14 7l3 3",
  eraser: "m7 21-4-4 11-11 7 7-8 8zM7 21h13M9 11l7 7",
  fill: "m4 11 7-7 8 8-7 7zM20 15s2 3 2 4a2 2 0 0 1-4 0c0-1 2-4 2-4z",
  more: "M4 6h16M4 12h16M4 18h10",
  close: "M6 6l12 12M18 6 6 18",
  drop: "m19 5-3-3-3 3 2 2-9 9-2 5 5-2 9-9 2 2 3-3z",
  share: "M12 3v12M7 8l5-5 5 5M5 14v6h14v-6",
};
const Icon = ({ d, size = 22 }: { d: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

/** Brush previews already painted (tool + colour), and the one small painting they are painted on. */
const sampleCache = new Map<string, HTMLCanvasElement>();
let samplePainting: Painting | null = null;

/** A stroke preview for the brush picker, painted with the real brush (once per tool and colour). */
function BrushSample({ tool, color }: { tool: ToolId; color: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const key = `${tool}${color}`;
    const hit = sampleCache.get(key);
    if (hit) {
      const g = c.getContext("2d")!;
      g.clearRect(0, 0, c.width, c.height);
      g.drawImage(hit, 0, 0);
      return;
    }
    const p = (samplePainting ??= new Painting(192, 64));
    p.reset(0);
    const st = DEFAULTS[tool];
    const hd: Head = { b: tool, c: tool === "eraser" ? "#000000" : color, w: Math.min(st.w, tool === "air" ? 40 : 26), o: st.o, h: st.h, g: st.g, wet: st.wet, tp: st.tp };
    const pts = Array.from({ length: 40 }, (_, i) => ({ x: 16 + i * 4, y: 34 + Math.sin(i / 5.5) * 14, p: 0.4 + 0.6 * Math.sin((i / 39) * Math.PI) }));
    if (tool === "blend" || tool === "eraser") {
      // something to blend or erase first
      p.paintStroke(p.baseG, { k: "s", id: "pre1", s: 0, hd: { b: "marker", c: color, w: 22, o: 100, h: 20, g: 0, wet: 0, tp: 0 }, p: encodePts(pts.map((q) => ({ ...q, y: q.y - 6 }))) }, false);
      p.paintStroke(p.baseG, { k: "s", id: "pre2", s: 0, hd: { b: "marker", c: "#ffd27a", w: 22, o: 100, h: 20, g: 0, wet: 0, tp: 0 }, p: encodePts(pts.map((q) => ({ ...q, y: q.y + 8 }))) }, false);
    }
    if (tool === "fill") {
      const g = p.baseG;
      g.strokeStyle = "#6b7a80";
      g.lineWidth = 3;
      g.strokeRect(40, 14, 112, 38);
      p.paintStroke(g, { k: "s", id: "fillx", s: 0, hd: { ...hd, h: 30 }, p: encodePts([{ x: 96, y: 32, p: 1 }]) }, false);
    } else p.paintStroke(p.baseG, { k: "s", id: `sample${tool}`, s: 0, hd, p: encodePts(pts) }, false);
    const keep = document.createElement("canvas");
    keep.width = 192;
    keep.height = 64;
    keep.getContext("2d")!.drawImage(p.base, 0, 0);
    sampleCache.set(key, keep);
    if (sampleCache.size > 120) sampleCache.delete(sampleCache.keys().next().value!);
    const g = c.getContext("2d")!;
    g.clearRect(0, 0, c.width, c.height);
    g.drawImage(keep, 0, 0);
  }, [tool, color]);
  return <canvas ref={ref} width={192} height={64} aria-hidden="true" />;
}

const cap = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);

/** Strokes as seen from seat `me`: my strokes become seat 0 and the partner's seat 1 (in an eraser's skip list too). */
const fromSeat = (strokes: StrokeOp[], me: number): StrokeOp[] =>
  me === 0 ? strokes : strokes.map((op) => ({ ...op, s: op.s === me ? 0 : 1, ...(op.x ? { x: op.x.map((v) => (v === me ? 0 : 1)) } : {}) }));

/* ---------- colour helpers ---------- */
function hexHsv(hex: string): [number, number, number] {
  const r = parseInt(hex.slice(1, 3), 16) / 255, g = parseInt(hex.slice(3, 5), 16) / 255, b = parseInt(hex.slice(5, 7), 16) / 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  let h = 0;
  if (d) h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [((h * 60) + 360) % 360, mx ? d / mx : 0, mx];
}
function hsvHex(h: number, sv: number, v: number): string {
  const f = (n: number) => {
    const k = (n + h / 60) % 6;
    return v - v * sv * Math.max(0, Math.min(k, 4 - k, 1));
  };
  return "#" + [f(5), f(3), f(1)].map((x) => Math.round(x * 255).toString(16).padStart(2, "0")).join("");
}

function Wheel({ color, onPick, label }: { color: string; onPick: (c: string) => void; label: string }) {
  const [hsv, setHsv] = useState(() => hexHsv(color));
  const last = useRef(color);
  useEffect(() => {
    if (color !== last.current) {
      setHsv(hexHsv(color));
      last.current = color;
    }
  }, [color]);
  const emit = (h: number, sv: number, v: number) => {
    setHsv([h, sv, v]);
    const c = hsvHex(h, sv, v);
    last.current = c;
    onPick(c);
  };
  const ring = (e: RPointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
    if (Math.hypot(x, y) < r.width * 0.36 && e.type === "pointerdown") return;
    emit(((Math.atan2(y, x) * 180) / Math.PI + 360) % 360, hsv[1] || 0.8, hsv[2] || 0.9);
  };
  const sq = (e: RPointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    const r = e.currentTarget.getBoundingClientRect();
    emit(hsv[0], Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)), Math.max(0, Math.min(1, 1 - (e.clientY - r.top) / r.height)));
  };
  const drag = (fn: (e: RPointerEvent<HTMLDivElement>) => void) => ({
    onPointerDown: (e: RPointerEvent<HTMLDivElement>) => {
      e.currentTarget.setPointerCapture(e.pointerId);
      fn(e);
    },
    onPointerMove: (e: RPointerEvent<HTMLDivElement>) => e.buttons && fn(e),
  });
  const ang = (hsv[0] * Math.PI) / 180;
  return (
    <div className={s.wheel} role="group" aria-label={label} {...drag(ring)}>
      <div className={s.hole} />
      <span className={s.knob} style={{ left: 90 + Math.cos(ang) * 80, top: 90 + Math.sin(ang) * 80, background: hsvHex(hsv[0], 1, 1) }} />
      <div className={s.sv} style={{ background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${hsvHex(hsv[0], 1, 1)})` }} {...drag(sq)}>
        <span className={s.knob} style={{ left: `${hsv[1] * 100}%`, top: `${(1 - hsv[2]) * 100}%`, background: color }} />
      </div>
    </div>
  );
}

function Range({ label, value, min, max, onChange, show }: { label: string; value: number; min: number; max: number; onChange: (v: number) => void; show?: string }) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <label className={s.sl}>
      <span>{label}</span>
      <input className={s.range} type="range" min={min} max={max} value={value} style={{ ["--p" as string]: `${pct}%` }} onChange={(e) => onChange(Number(e.target.value))} />
      <output>{show ?? value}</output>
    </label>
  );
}

function Toggle({ label, note, checked, onChange }: { label: string; note?: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className={s.tog}>
      <span>
        {label}
        {note && (
          <>
            <br />
            <span className={s.small}>{note}</span>
          </>
        )}
      </span>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span className={s.sw} aria-hidden="true" />
    </label>
  );
}

type ShapeTool = "free" | "line" | "rect" | "ellipse";
type Pt = { x: number; y: number; p: number };

/** The outline of a line, rectangle or ellipse from a drag, as points about 2 px apart. Shift keeps it straight, square or round. */
function shapePoints(kind: Exclude<ShapeTool, "free">, a: { x: number; y: number }, b0: { x: number; y: number }, keep: boolean): Pt[] {
  let b = b0;
  if (kind === "line") {
    const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy);
    let ang = Math.atan2(dy, dx);
    const step = Math.PI / 12;
    const snapped = Math.round(ang / step) * step;
    // Shift: every 15°; otherwise flat, upright and diagonal lines snap when they are within 4°
    if (keep || (Math.abs(snapped - ang) < (4 * Math.PI) / 180 && Math.round(ang / step) % 3 === 0)) ang = snapped;
    b = { x: a.x + Math.cos(ang) * len, y: a.y + Math.sin(ang) * len };
    const n = Math.max(2, Math.ceil(len / 2));
    return Array.from({ length: n + 1 }, (_, i) => ({ x: a.x + (b.x - a.x) * (i / n), y: a.y + (b.y - a.y) * (i / n), p: 1 }));
  }
  if (keep) {
    const s = Math.max(Math.abs(b.x - a.x), Math.abs(b.y - a.y));
    b = { x: a.x + Math.sign(b.x - a.x || 1) * s, y: a.y + Math.sign(b.y - a.y || 1) * s };
  }
  if (kind === "rect") {
    const c = [a, { x: b.x, y: a.y }, b, { x: a.x, y: b.y }, a];
    const out: Pt[] = [];
    for (let k = 0; k < 4; k++) {
      const p = c[k], q = c[k + 1];
      const n = Math.max(1, Math.ceil(Math.hypot(q.x - p.x, q.y - p.y) / 2));
      for (let i = 0; i < n; i++) out.push({ x: p.x + (q.x - p.x) * (i / n), y: p.y + (q.y - p.y) * (i / n), p: 1 });
    }
    out.push({ ...a, p: 1 });
    return out;
  }
  const cx = (a.x + b.x) / 2, cy = (a.y + b.y) / 2, rx = Math.abs(b.x - a.x) / 2, ry = Math.abs(b.y - a.y) / 2;
  const n = Math.max(48, Math.ceil((Math.PI * (rx + ry)) / 2));
  return Array.from({ length: n + 1 }, (_, i) => ({ x: cx + Math.cos((i / n) * Math.PI * 2) * rx, y: cy + Math.sin((i / n) * Math.PI * 2) * ry, p: 1 }));
}

type Draw = {
  id: string;
  hd: Head;
  painter: Painter;
  pointer: number;
  at: number;
  all: { x: number; y: number; p: number }[];
  unsent: { x: number; y: number; p: number }[];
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
  const [tool, setTool] = useState<ToolId>("water");
  const [settings, setSettings] = useState<Record<ToolId, Settings>>(DEFAULTS);
  const [color, setColor] = useState("#ff6b2c");
  const [recent, setRecent] = useState<string[]>(["#ff6b2c", "#1d5470", "#ffd27a", "#e0567f", "#0a1f2b", "#fbf3e4"]);
  const [smoothing, setSmoothing] = useState(30);
  const [pressure, setPressure] = useState(true);
  const [sheet, setSheet] = useState<Sheet>(null);
  const [colourTab, setColourTab] = useState<"wheel" | "palettes">("wheel");
  const [picking, setPicking] = useState(false);
  const [paper, setPaper] = useState<PaperId>("smooth");
  const [shape, setShape] = useState<ShapeId>("square");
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
  const [mirror, setMirror] = useState<Mirror>(0);
  const [shapeTool, setShapeTool] = useState<ShapeTool>("free");
  const [finish, setFinish] = useState<Finish>(NO_FINISH);
  const sponsorLogo = useSponsorLogo();

  const painting = useRef<Painting | null>(null);
  const viewRef = useRef<HTMLCanvasElement>(null);
  const paperRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const tagRef = useRef<HTMLDivElement>(null);
  const guideRef = useRef<HTMLCanvasElement>(null);
  /** A line or shape being dragged out (canvas px). */
  const shapeDraft = useRef<{ a: { x: number; y: number }; b: { x: number; y: number }; keep: boolean; pointer: number } | null>(null);
  const loadRef = useRef<HTMLDivElement>(null);
  const draw = useRef<Draw | null>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<{ d: number; cx: number; cy: number; k: number; x: number; y: number } | null>(null);
  const redo = useRef<string[]>([]);
  const ideaSeen = useRef<number[]>([]);
  const tipAt = useRef(0);
  const carry = useRef<{ strokes: StrokeOp[]; shape: ShapeId; paper: PaperId } | null>(null);
  /** The table and round we last started a painting for (round numbers start again at every table). */
  const lastRound = useRef("");
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const loaded = useRef(false);
  /** This painting already counted as a game played together (saving it again doesn't count again). */
  const counted = useRef(false);
  /** My seat at the table (0 on this device), for handlers made before the round is known. */
  const seatRef = useRef(0);
  const zoomRef = useRef(zoom);
  zoomRef.current = zoom;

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
    if (Array.isArray(m.pv)) for (const pc of m.pv) pt.previewPiece(pc.s, pc.i, pc.hd, pc.p ? decodePts(pc.p) : [], pc.e === 1);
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
        // a fresh canvas is a new painting: saving it counts again
        if (full.k === "x") counted.current = false;
        n++;
      }
    }
  }, []);
  const table = useTable({ game: "drawtogether", locale, onLive });
  const tableRef = useRef(table);
  tableRef.current = table;
  const online = mode === "online";

  const setOnlineEnd = useCallback(
    (e: EndCard | null) => {
      if (!e) return setEnd(null);
      // the partner left: keep the painting, here or at a new table
      setEnd({
        ...e,
        primary: {
          label: t.inviteAgain,
          onClick: () => {
            const pt = painting.current;
            carry.current = pt ? { strokes: fromSeat(pt.liveStrokes(), seatRef.current), shape: (Object.keys(SHAPES) as ShapeId[]).find((k) => SHAPES[k][0] === pt.W && SHAPES[k][1] === pt.H) ?? "square", paper } : null;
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
            toHere({ strokes, shape, paper });
          },
        },
      });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, paper, shape],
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

  /* ---------- the painting ---------- */
  const makePainting = useCallback((sh: ShapeId, strokes: StrokeOp[] = []) => {
    const [w, h] = SHAPES[sh];
    const p = new Painting(w, h);
    // strokes keep whose they are (0 = this device's painter, 1 = the partner), so erasers still skip what they skipped
    strokes.forEach((op, i) => p.push(i, { ...op, s: op.s === 1 ? 1 : 0 }));
    counted.current = false;
    painting.current = p;
    draw.current = null;
    redo.current = [];
    setZoom({ k: 1, x: 0, y: 0 });
    setPver((v) => v + 1);
    return p;
  }, []);

  const persist = useCallback(() => {
    if (mode !== "here" || !loaded.current) return;
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      const p = painting.current;
      if (p) void saveLocal({ shape, paper, strokes: p.liveStrokes() });
    }, 1200);
  }, [mode, shape, paper]);

  const toHere = (from?: { strokes: StrokeOp[]; shape: ShapeId; paper: PaperId }) => {
    setMode("here");
    setSheet(null);
    if (from) {
      setShape(from.shape);
      setPaper(from.paper);
      makePainting(from.shape, from.strokes);
      void saveLocal(from);
    } else {
      void loadLocal().then((sv) => {
        const sh = sv && isShape(sv.shape) ? sv.shape : "square";
        setShape(sh);
        setPaper(sv && isPaper(sv.paper) ? sv.paper : "smooth");
        makePainting(sh, sv?.strokes ?? []);
      });
    }
    say("happy", t.hopsStart);
  };

  // first visit: preferences and the painting kept on this device, or a table from an invite link
  useEffect(() => {
    setProfile(loadProfile());
    try {
      const raw = localStorage.getItem(PREFS);
      if (raw) {
        const v = JSON.parse(raw) as Partial<{ tool: ToolId; settings: Record<ToolId, Settings>; color: string; recent: string[]; smoothing: number; pressure: boolean }>;
        if (v.tool && v.tool in DEFAULTS) setTool(v.tool);
        if (v.settings) setSettings({ ...DEFAULTS, ...v.settings });
        if (v.color && /^#[0-9a-f]{6}$/i.test(v.color)) setColor(v.color);
        if (Array.isArray(v.recent)) setRecent(v.recent.filter((c) => /^#[0-9a-f]{6}$/i.test(c)).slice(0, 8));
        if (typeof v.smoothing === "number") setSmoothing(v.smoothing);
        if (typeof v.pressure === "boolean") setPressure(v.pressure);
      }
    } catch {
      /* storage unavailable */
    }
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      makePainting("square");
      void table.join(code.toUpperCase());
      loaded.current = true;
    } else
      void loadLocal().then((sv) => {
        const sh = sv && isShape(sv.shape) ? sv.shape : "square";
        setShape(sh);
        if (sv && isPaper(sv.paper)) setPaper(sv.paper);
        makePainting(sh, sv?.strokes ?? []);
        loaded.current = true;
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(PREFS, JSON.stringify({ tool, settings, color, recent, smoothing, pressure }));
    } catch {
      /* storage unavailable */
    }
  }, [tool, settings, color, recent, smoothing, pressure]);

  useEffect(() => {
    persist();
  }, [paper, shape, persist]);

  // online: a new round (a table just filled) starts a fresh log; tell the table what we have
  useEffect(() => {
    if (!playing || !view || !lv) return;
    const key = `${table.code}:${view.round}`;
    if (lastRound.current === key) return;
    lastRound.current = key;
    const c = carry.current;
    carry.current = null;
    const sh = c?.shape ?? lv.shape;
    makePainting(isShape(sh) ? sh : "square");
    table.send({ t: "live", d: { h: 0, f: 1 } });
    say("happy", them ? t.hopsJoined(them) : t.hopsOnline);
    if (c && view.you === 0 && lv.n === 0) {
      // bring the painting from before to the new table
      if (c.shape !== lv.shape) table.send({ t: "live", d: { sh: c.shape } });
      if (c.paper !== lv.paper) table.send({ t: "live", d: { pp: c.paper } });
      // whole strokes in batches under the table's message limit; a long stroke goes in parts (m: 1 = more to come)
      type SeedItem = { i: string; hd?: Head; p: string; s?: number; x?: number[]; m?: 1 };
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
          if (k === 0) Object.assign(item, { hd: st.hd, s: st.s === 1 ? 1 : 0, ...(st.x ? { x: st.x } : {}) });
          if (chars + part.length + 200 > SEND_CHARS || batch.length >= 40) flush();
          batch.push(item);
          chars += part.length + 200;
        });
      }
      flush();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, view?.round, table.code]);

  // the canvas shape and paper chosen at the table
  useEffect(() => {
    if (!lv) return;
    if (isPaper(lv.paper) && lv.paper !== paper) setPaper(lv.paper);
    const pt = painting.current;
    if (isShape(lv.shape) && (!pt || SHAPES[lv.shape][0] !== pt.W || SHAPES[lv.shape][1] !== pt.H) && lv.n <= 1) {
      setShape(lv.shape);
      makePainting(lv.shape);
      table.send({ t: "live", d: { h: 0, f: 1 } });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lv?.paper, lv?.shape, lv?.n]);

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
      // (we're centred in it, so our own top depends on our size)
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
  const pt = painting.current;
  const W = pt?.W ?? 1024, H = pt?.H ?? 1024;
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
  const around = side ? 12 : wide ? 70 : 186;
  const maxH = box.room
    ? Math.max(side ? 160 : 240, box.room - around)
    : Math.max(side ? 160 : 260, Math.min(900, box.avail - (side ? 16 : wide ? 300 : 360)));
  const scale = Math.min(maxW / W, maxH / H);
  const dispW = Math.round(W * scale), dispH = Math.round(H * scale);

  // paper under the paint
  useEffect(() => {
    const c = paperRef.current;
    if (!c || !pt) return;
    c.width = pt.W;
    c.height = pt.H;
    paintPaper(c.getContext("2d")!, pt.W, pt.H, paper);
  }, [paper, pver, pt]);

  /* ---------- drawing loop ---------- */
  useEffect(() => {
    let raf = 0;
    let lastTidy = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const p = painting.current;
      const c = viewRef.current;
      if (!p || !c) return;
      if (c.width !== p.W || c.height !== p.H) {
        c.width = p.W;
        c.height = p.H;
        p.dirty = p.fullDirty = true;
      }
      if (p.busy) p.pump(9);
      if (now - lastTidy > 1000) {
        lastTidy = now;
        p.tidyPreviews(performance.now());
      }
      const d = draw.current;
      if (p.dirty) {
        const lock = online && lv ? lv.lock : [false, false];
        p.present(c.getContext("2d")!, d?.painter ?? null, d && d.hd.b === "eraser" && lock[other] ? [other] : []);
      }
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
        } else tag.style.display = "none";
      }
      const ld = loadRef.current;
      if (ld) {
        const behind = p.total - p.rendered;
        if (behind > 30) {
          ld.style.display = "flex";
          ld.textContent = t.loading(Math.round((p.rendered / Math.max(1, p.total)) * 100));
        } else ld.style.display = "none";
      }
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [online, lv, other, t]);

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
  const head = (tl: ToolId): Head => {
    const st = settings[tl];
    return { b: tl, c: color, w: st.w, o: st.o, h: st.h, g: st.g, wet: st.wet, tp: st.tp, ...(mirror && tl !== "fill" ? { m: mirror } : {}) };
  };
  const send = useCallback((d: unknown) => tableRef.current.send({ t: "live", d }), []);
  const canPaint = !online || (playing && table.connected && !lv?.full);

  const flushDraw = useCallback(
    (endIt: boolean) => {
      const d = draw.current;
      if (!d) return;
      // the table takes up to ~6000 characters per piece: long lines and shapes go in several
      const parts: string[] = [];
      for (let i = 0; i < d.unsent.length; i += 1200) parts.push(encodePts(d.unsent.slice(i, i + 1200)));
      d.unsent = [];
      d.chunks.push(...parts);
      if (!online) return;
      if (!parts.length && !endIt && d.headSent) return;
      if (!parts.length) parts.push("");
      parts.forEach((chunk, k) => {
        const last = k === parts.length - 1;
        const pc: Piece = { i: d.id, p: chunk, ...(d.headSent ? {} : { hd: d.hd }), ...(endIt && last ? { e: 1 as const } : {}) };
        d.headSent = true;
        send({ a: [pc] });
      });
    },
    [online, send],
  );

  // while drawing online, send the new points in batches
  useEffect(() => {
    if (!online) return;
    const id = setInterval(() => draw.current && flushDraw(false), FLUSH_MS);
    return () => clearInterval(id);
  }, [online, flushDraw]);

  /** Mirror lines and the shape being dragged, drawn over the painting (never part of it). */
  const drawGuides = () => {
    const c = guideRef.current;
    const p = painting.current;
    if (!c || !p) return;
    if (c.width !== p.W || c.height !== p.H) {
      c.width = p.W;
      c.height = p.H;
    }
    const g = c.getContext("2d")!;
    g.clearRect(0, 0, c.width, c.height);
    const unit = p.W / Math.max(1, dispW);
    if (mirror) {
      g.save();
      g.setLineDash([8 * unit, 8 * unit]);
      g.lineWidth = Math.max(1, unit * 1.2);
      g.strokeStyle = "rgba(29, 84, 112, 0.35)";
      g.beginPath();
      g.moveTo(p.W / 2, 0);
      g.lineTo(p.W / 2, p.H);
      if (mirror >= 2) {
        g.moveTo(0, p.H / 2);
        g.lineTo(p.W, p.H / 2);
      }
      if (mirror === 3) {
        const r = Math.min(p.W, p.H) / 2;
        g.moveTo(p.W / 2 - r, p.H / 2 - r);
        g.lineTo(p.W / 2 + r, p.H / 2 + r);
        g.moveTo(p.W / 2 + r, p.H / 2 - r);
        g.lineTo(p.W / 2 - r, p.H / 2 + r);
      }
      g.stroke();
      g.restore();
    }
    const sd = shapeDraft.current;
    if (sd && shapeTool !== "free") {
      const pts = shapePoints(shapeTool, sd.a, sd.b, sd.keep);
      const st = settings[tool];
      g.save();
      g.lineCap = "round";
      g.lineJoin = "round";
      g.globalAlpha = 0.7;
      g.strokeStyle = tool === "eraser" ? "#ffffff" : color;
      g.lineWidth = Math.max(unit, st.w * 0.8);
      if (tool === "eraser") g.setLineDash([6 * unit, 6 * unit]);
      g.beginPath();
      pts.forEach((q, i) => (i ? g.lineTo(q.x, q.y) : g.moveTo(q.x, q.y)));
      g.stroke();
      g.restore();
    }
  };
  useEffect(() => {
    drawGuides();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mirror, pver, dispW]);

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
    const op: StrokeOp = { k: "s", id: d.id, s: seat, hd: d.hd, p: d.chunks.join(".") };
    if (d.hd.b === "eraser" && online && lv?.lock[other]) op.x = [other];
    p.end(d.painter, op);
    redo.current = [];
    if (!online) {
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
        if (performance.now() - d.at < 260 || d.all.length < 8) cancelStroke();
        else finishStroke();
      }
      const [a, b] = [...pointers.current.values()];
      const z = zoomRef.current;
      pinch.current = { d: Math.hypot(a.x - b.x, a.y - b.y), cx: (a.x + b.x) / 2, cy: (a.y + b.y) / 2, k: z.k, x: z.x, y: z.y };
      return;
    }
    if (pointers.current.size > 2 || e.button === 1 || e.button === 2) return;
    const q = toCanvas(e.clientX, e.clientY);
    if (picking) {
      const c = p.pick(q.x, q.y) ?? PAPER_LOOK[paper].bg;
      pickColour(c);
      setPicking(false);
      sfx.pop(2);
      return;
    }
    if (!canPaint) return;
    const hd = head(tool);
    const id = newId();
    const pr = pressure && e.pointerType === "pen" ? Math.max(0.05, e.pressure || 0.5) : 1;
    if (tool === "fill") {
      const op: StrokeOp = { k: "s", id, s: seat, hd, p: encodePts([{ x: q.x, y: q.y, p: 1 }]) };
      redo.current = [];
      if (online) {
        send({ a: [{ i: id, hd, p: op.p, e: 1 }] });
        p.pending.push(op);
        p.markWorkStale();
      } else {
        p.push(p.total, op);
        persist();
      }
      haptic(8);
      return;
    }
    if (shapeTool !== "free") {
      shapeDraft.current = { a: q, b: q, keep: e.shiftKey, pointer: e.pointerId };
      drawGuides();
      return;
    }
    const painter = p.begin(hd, id);
    const first = { x: q.x, y: q.y, p: pr };
    draw.current = { id, hd, painter, pointer: e.pointerId, at: performance.now(), all: [first], unsent: [first], chunks: [], headSent: false, sx: q.x, sy: q.y };
    painter.add([first]);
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
    const sd = shapeDraft.current;
    if (sd && sd.pointer === e.pointerId) {
      sd.b = toCanvas(e.clientX, e.clientY);
      sd.keep = e.shiftKey;
      drawGuides();
      return;
    }
    const d = draw.current;
    if (!d || d.pointer !== e.pointerId) return;
    const evs = (e.nativeEvent as PointerEvent).getCoalescedEvents?.() ?? [e.nativeEvent];
    const k = 1 - (smoothing / 100) * 0.88;
    const add: { x: number; y: number; p: number }[] = [];
    for (const ev of evs.length ? evs : [e.nativeEvent]) {
      const q = toCanvas(ev.clientX, ev.clientY);
      d.sx += (q.x - d.sx) * k;
      d.sy += (q.y - d.sy) * k;
      const pr = pressure && ev.pointerType === "pen" ? Math.max(0.05, ev.pressure || 0.5) : 1;
      const last = d.all[d.all.length - 1];
      if (Math.hypot(d.sx - last.x, d.sy - last.y) < 0.6) continue;
      add.push({ x: d.sx, y: d.sy, p: pr });
    }
    if (!add.length) return;
    d.all.push(...add);
    d.unsent.push(...add);
    d.painter.add(add);
  };

  const onUp = (e: RPointerEvent<HTMLDivElement>) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) pinch.current = null;
    const sd = shapeDraft.current;
    if (sd && sd.pointer === e.pointerId && shapeTool !== "free") {
      shapeDraft.current = null;
      const p = painting.current;
      const pts = shapePoints(shapeTool, sd.a, toCanvas(e.clientX, e.clientY), sd.keep || e.shiftKey);
      drawGuides();
      if (!p || e.type === "pointercancel" || Math.hypot(pts[pts.length - 1].x - pts[0].x, pts[pts.length - 1].y - pts[0].y) + pts.length < 6) return;
      // a line or shape is painted with the brush in hand, all at once
      const hd = head(tool);
      const id = newId();
      const painter = p.begin(hd, id);
      painter.add(pts);
      draw.current = { id, hd, painter, pointer: e.pointerId, at: performance.now(), all: pts, unsent: [...pts], chunks: [], headSent: false, sx: 0, sy: 0 };
      finishStroke();
      return;
    }
    const d = draw.current;
    if (!d || d.pointer !== e.pointerId) return;
    // finish exactly where the pen lifted
    const q = toCanvas(e.clientX, e.clientY);
    const last = d.all[d.all.length - 1];
    if (smoothing > 0 && Math.hypot(q.x - last.x, q.y - last.y) > 1) {
      const pq = { x: q.x, y: q.y, p: last.p };
      d.all.push(pq);
      d.unsent.push(pq);
      d.painter.add([pq]);
    }
    finishStroke();
  };

  // the canvas lost the pen without a lift (another window or app took it): finish the stroke as drawn so far
  const onLost = (e: RPointerEvent<HTMLDivElement>) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) pinch.current = null;
    if (draw.current?.pointer === e.pointerId) finishStroke();
    // a line or shape whose lift never came is dropped (its outline was only a guide)
    if (shapeDraft.current?.pointer === e.pointerId) {
      shapeDraft.current = null;
      drawGuides();
    }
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
      shapeDraft.current = null;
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
    const minX = dispW - dispW * k, minY = dispH - dispH * k;
    return { k, x: Math.max(minX - dispW * 0.3, Math.min(dispW * 0.3, z.x)), y: Math.max(minY - dispH * 0.3, Math.min(dispH * 0.3, z.y)) };
  };
  const zoomBy = (f: number, cx = dispW / 2, cy = dispH / 2) =>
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
  }, [dispW, dispH]);

  /* ---------- actions ---------- */
  const pickColour = (c: string) => {
    setColor(c);
    setRecent((r) => [c, ...r.filter((x) => x !== c)].slice(0, 8));
  };
  const chooseTool = (tl: ToolId) => {
    setTool(tl);
    setPicking(false);
    if (hint === tl) setHint(null);
  };
  const setOpt = (k: keyof Settings, v: number) => setSettings((st) => ({ ...st, [tool]: { ...st[tool], [k]: v } }));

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

  // keyboard: Ctrl+Z / Ctrl+Shift+Z, [ and ] for size, B brushes, E eraser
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
      } else if (!mod && e.key === "[") setOpt("w", Math.max(1, settings[tool].w - 2));
      else if (!mod && e.key === "]") setOpt("w", Math.min(160, settings[tool].w + 2));
      else if (!mod && e.key.toLowerCase() === "e") chooseTool("eraser");
      else if (!mod && e.key.toLowerCase() === "b") setSheet((x) => (x === "brush" ? null : "brush"));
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
    sfx.pop(3);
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
    if (online) {
      send({ ask: true });
      setFreshConfirm(false);
      setSheet(null);
      return;
    }
    setFreshConfirm(false);
    setSheet(null);
    makePainting(shape);
    void saveLocal({ shape, paper, strokes: [] });
  };

  const changeShape = (sh: ShapeId) => {
    const p = painting.current;
    if (online) {
      if (p && p.isEmpty) send({ sh });
      return;
    }
    setShape(sh);
    if (!p || p.isEmpty) makePainting(sh);
  };
  const changePaper = (pp: PaperId) => {
    setPaper(pp);
    if (online) send({ pp });
  };

  const openSave = async () => {
    const p = painting.current;
    if (!p) return;
    setSheet("save");
    setSavedNote(false);
    renderPreview();
  };
  const byline = () => {
    const date = new Date().toLocaleDateString(locale, { day: "numeric", month: "short", year: "numeric" });
    return online && them ? `${t.you} & ${them} · ${date}` : date;
  };
  const finishNow = (): Finish => ({ ...finish, byline: finish.frame === "snapshot" ? byline() : "" });
  /** The preview on the Save sheet, redrawn (gently) as the finishing touches change. */
  const previewTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const renderPreview = () => {
    if (previewTimer.current) clearTimeout(previewTimer.current);
    previewTimer.current = setTimeout(() => {
      const p = painting.current;
      if (!p) return;
      const c = framedPicture(p, paper, finishNow());
      // a small copy is plenty for the preview
      const k = Math.min(1, 640 / Math.max(c.width, c.height));
      const sm = document.createElement("canvas");
      sm.width = Math.round(c.width * k);
      sm.height = Math.round(c.height * k);
      sm.getContext("2d")!.drawImage(c, 0, 0, sm.width, sm.height);
      sm.toBlob((b) => b && setSaveUrl((u) => (u && URL.revokeObjectURL(u), URL.createObjectURL(b))), "image/png");
    }, 120);
  };
  useEffect(() => {
    if (sheet === "save") renderPreview();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finish, paper]);
  const doSave = async (share: boolean) => {
    const p = painting.current;
    if (!p) return;
    const b = await exportPicture(p, paper, finishNow());
    if (!b) return;
    const name = `gamelake-painting-${new Date().toISOString().slice(0, 10)}.png`;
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
      sfx.win();
      haptic([20, 40, 20]);
      say("win", t.hopsSaved);
      // a painting counts once as a game played together, however often it's saved or shared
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
      table.setProblem(null);
      setMode("online");
      lastRound.current = "";
      makePainting("square");
      say("happy", t.hopsOnline);
    } else toHere();
  };
  const modes = [{ id: "here", label: t.here }, ...(onlineMode(table, embedded, "online", o.online) as { id: string; label: string }[])];

  /* ---------- sheets ---------- */
  const st = settings[tool];
  const shows = SHOWS[tool];
  const sliders = (
    <>
      {shows.includes("w") && <Range label={t.sliders.size} value={st.w} min={1} max={160} onChange={(v) => setOpt("w", v)} />}
      {shows.includes("o") && <Range label={tool === "blend" ? t.sliders.strength : t.sliders.opacity} value={st.o} min={1} max={100} onChange={(v) => setOpt("o", v)} show={`${st.o}%`} />}
      {shows.includes("h") && <Range label={tool === "fill" ? t.sliders.tolerance : t.sliders.softness} value={st.h} min={0} max={100} onChange={(v) => setOpt("h", v)} show={`${st.h}%`} />}
      {shows.includes("g") && <Range label={t.sliders.grain} value={st.g} min={0} max={100} onChange={(v) => setOpt("g", v)} show={`${st.g}%`} />}
      {shows.includes("wet") && <Range label={t.sliders.wetness} value={st.wet} min={0} max={100} onChange={(v) => setOpt("wet", v)} show={`${st.wet}%`} />}
      {tool !== "fill" && <Range label={t.sliders.smoothing} value={smoothing} min={0} max={100} onChange={setSmoothing} show={`${smoothing}%`} />}
      {shows.includes("tp") && <Toggle label={t.taper} checked={!!st.tp} onChange={(v) => setOpt("tp", v ? 1 : 0)} />}
      {tool !== "fill" && <Toggle label={t.pressure} checked={pressure} onChange={setPressure} />}
    </>
  );
  const brushList: ToolId[] = wide ? [...BRUSHES, "eraser", "fill"] : [...BRUSHES];
  const brushSheet = (
    <>
      <div className={s.bgrid}>
        {brushList.map((b) => (
          <button key={b} type="button" className={`${s.bt} ${tool === b ? s.on : ""} ${hint === b ? s.hint : ""}`} aria-pressed={tool === b} onClick={() => chooseTool(b)}>
            <BrushSample tool={b} color={color} />
            <span>{t.brushes[b]}</span>
          </button>
        ))}
      </div>
      <div className={s.lbl}>
        {t.brushes[tool]}
        {t.brushNotes[tool] ? ` · ${t.brushNotes[tool]}` : ""}
      </div>
      {sliders}
    </>
  );
  const partnerColour = online && painting.current?.partnerPen ? painting.current.partnerPen.hd.c : null;
  const colourSheet = (
    <>
      <div className={s.seg} role="tablist">
        <button type="button" role="tab" aria-selected={colourTab === "wheel"} className={colourTab === "wheel" ? s.on : ""} onClick={() => setColourTab("wheel")}>
          {t.wheel}
        </button>
        <button type="button" role="tab" aria-selected={colourTab === "palettes"} className={colourTab === "palettes" ? s.on : ""} onClick={() => setColourTab("palettes")}>
          {t.palettes}
        </button>
      </div>
      {colourTab === "wheel" ? (
        <div className={s.wheelRow}>
          <Wheel color={color} onPick={(c) => setColor(c)} label={t.wheel} />
          <div className={s.cside}>
            <div className={s.now}>
              <i style={{ background: color }} />
            </div>
            <label>
              <span className="sr-only">{t.hex}</span>
              <input
                className={s.hex}
                key={color}
                defaultValue={color.toUpperCase()}
                maxLength={7}
                onBlur={(e) => /^#?[0-9a-f]{6}$/i.test(e.target.value) && pickColour(("#" + e.target.value.replace("#", "")).toLowerCase())}
                onKeyDown={(e) => e.key === "Enter" && (e.target as HTMLInputElement).blur()}
              />
            </label>
            <button
              type="button"
              className={`${s.pickBtn} ${hint === "colour" ? s.hint : ""}`}
              onClick={() => {
                setPicking(true);
                setSheet(null);
                say("think", t.pickHint);
              }}
            >
              <Icon d={P.drop} size={18} /> {t.pick}
            </button>
          </div>
        </div>
      ) : (
        <div className={s.chips} style={{ flexDirection: "column", alignItems: "stretch" }}>
          {(Object.keys(PALETTES) as PaletteId[]).map((id) => (
            <div key={id} className={s.pal}>
              <span>{t.paletteNames[id]}</span>
              <div>
                {PALETTES[id].map((c) => (
                  <button key={c} type="button" style={{ background: c, boxShadow: c === color ? "0 0 0 2px #c8f53b" : "inset 0 0 0 1px #2b4a57" }} aria-label={c} onClick={() => pickColour(c)} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
      <div className={s.lbl}>{t.recent}</div>
      <div className={s.chips}>
        {recent.map((c) => (
          <button key={c} type="button" className={s.dot} style={{ background: c }} aria-label={c} onClick={() => pickColour(c)} />
        ))}
        {partnerColour && (
          <button type="button" className={`${s.dot} ${s.partner}`} style={{ background: partnerColour }} aria-label={t.partnerColour(them)} title={t.partnerColour(them)} onClick={() => pickColour(partnerColour)} />
        )}
      </div>
    </>
  );
  const pEmpty = !!painting.current?.isEmpty;
  const canvasSheet = (
    <>
      {online && (
        <Toggle
          label={cap(t.lock(them || t.partner))}
          note={t.lockNote(them || t.partner)}
          checked={!(lv?.lock[seat] ?? false)}
          onChange={(v) => send({ l: !v })}
        />
      )}
      <div className={s.lbl}>{t.mirror}</div>
      <div className={s.seg} role="radiogroup" aria-label={t.mirror}>
        {t.mirrorNames.map((nm, k) => (
          <button key={k} type="button" role="radio" aria-checked={mirror === k} className={mirror === k ? s.on : ""} onClick={() => setMirror(k as Mirror)}>
            {nm}
          </button>
        ))}
      </div>
      <div className={s.lbl}>{t.shapes}</div>
      <div className={s.seg} role="radiogroup" aria-label={t.shapes}>
        {(["free", "line", "rect", "ellipse"] as const).map((k) => (
          <button key={k} type="button" role="radio" aria-checked={shapeTool === k} className={shapeTool === k ? s.on : ""} onClick={() => setShapeTool(k)}>
            {t.shapeTools[k]}
          </button>
        ))}
      </div>
      {shapeTool !== "free" && <span className={s.small}>{t.shapeHint}</span>}
      <div className={s.lbl}>{t.paper}</div>
      <div className={s.papers}>
        {PAPERS.map((pp) => (
          <button key={pp} type="button" className={`${s.pp} ${paper === pp ? s.on : ""}`} aria-pressed={paper === pp} onClick={() => changePaper(pp)}>
            <i style={{ background: PAPER_LOOK[pp].bg }} />
            {t.paperNames[pp]}
          </button>
        ))}
      </div>
      <div className={s.lbl}>{t.shape}</div>
      <div className={s.seg}>
        {SHAPE_IDS.map((sh) => (
          <button key={sh} type="button" className={(online ? lv?.shape : shape) === sh ? s.on : ""} disabled={!pEmpty} onClick={() => changeShape(sh)}>
            {t.shapeNames[sh]}
          </button>
        ))}
      </div>
      {!pEmpty && <span className={s.small}>{t.shapeNote}</span>}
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
  const saveSheet = (
    <>
      <div className={s.preview}>
        {saveUrl ? (
          // a blob made on this device: next/image can't optimise it
          // eslint-disable-next-line @next/next/no-img-element
          <img src={saveUrl} alt={t.yourPainting} />
        ) : (
          <div style={{ aspectRatio: `${W} / ${H}` }} />
        )}
      </div>
      <div className={s.lbl}>{t.finish}</div>
      <Range label={t.warmCool} value={finish.warm} min={-100} max={100} onChange={(v) => setFinish((f) => ({ ...f, warm: v }))} show={finish.warm > 0 ? `+${finish.warm}` : `${finish.warm}`} />
      <Range label={t.glow} value={finish.glow} min={0} max={100} onChange={(v) => setFinish((f) => ({ ...f, glow: v }))} show={`${finish.glow}%`} />
      <Range label={t.vignette} value={finish.vignette} min={0} max={100} onChange={(v) => setFinish((f) => ({ ...f, vignette: v }))} show={`${finish.vignette}%`} />
      <div className={s.lbl}>{t.frame}</div>
      <div className={s.seg} role="radiogroup" aria-label={t.frame}>
        {FRAMES.map((fr) => (
          <button key={fr} type="button" role="radio" aria-checked={finish.frame === fr} className={finish.frame === fr ? s.on : ""} onClick={() => setFinish((f) => ({ ...f, frame: fr }))}>
            {t.frameNames[fr]}
          </button>
        ))}
      </div>
      {finish.frame === "snapshot" && (
        <label className={s.sl} style={{ gridTemplateColumns: "100px 1fr" }}>
          <span>{t.titleLabel}</span>
          <input className={s.hex} value={finish.title} maxLength={48} placeholder={t.titlePlaceholder} onChange={(e) => setFinish((f) => ({ ...f, title: e.target.value }))} />
        </label>
      )}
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
  const titles: Record<Exclude<Sheet, null>, string> = { brush: t.sheets.brushes, colour: t.sheets.colours, canvas: t.sheets.canvas, save: t.sheets.save };
  const body: Record<Exclude<Sheet, null>, React.ReactNode> = { brush: brushSheet, colour: colourSheet, canvas: canvasSheet, save: saveSheet };
  // wide screens: the panel is always open, on brushes unless something else is picked
  const sideSheet: Exclude<Sheet, null> = sheet ?? "brush";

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

  const dockTool = (tl: ToolId, d: string, label: string) => (
    <button type="button" className={`${s.tool} ${tool === tl && !picking ? s.on : ""} ${hint === tl ? s.hint : ""}`} aria-label={label} aria-pressed={tool === tl} onClick={() => chooseTool(tl)}>
      <Icon d={d} />
    </button>
  );
  const isBrush = (BRUSHES as readonly string[]).includes(tool);

  // phones: tools open in a sheet over the canvas (upright) or over the right side of the game (on its side)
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
        {body[sheet]}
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
  const brushBtn = (
    <button
      type="button"
      className={`${s.tool} ${isBrush && !picking ? s.on : ""} ${hint && (BRUSHES as readonly string[]).includes(hint) ? s.hint : ""}`}
      aria-label={t.tools.brush}
      aria-expanded={sheet === "brush"}
      onClick={() => {
        if (!isBrush) setTool("water");
        setSheet((x) => (x === "brush" ? null : "brush"));
      }}
    >
      <Icon d={P.brush} />
    </button>
  );
  const moreBtn = (
    <button type="button" className={`${s.tool} ${hint === "more" ? s.hint : ""}`} aria-label={t.tools.more} aria-expanded={sheet === "canvas"} onClick={() => setSheet((x) => (x === "canvas" ? null : "canvas"))}>
      <Icon d={P.more} />
    </button>
  );
  const swatchBtn = (
    <button
      type="button"
      className={`${s.swatch} ${hint === "colour" ? s.hint : ""}`}
      style={{ background: color }}
      aria-label={t.tools.colour}
      aria-expanded={sheet === "colour"}
      onClick={() => setSheet((x) => (x === "colour" ? null : "colour"))}
    />
  );
  // small zoom control in the canvas corner: − and +, and the percentage puts the whole picture back
  const zoomCtl = (
    <div className={s.zoomCtl} onPointerDown={(e) => e.stopPropagation()}>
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
      help={t.help}
      lesson={lesson}
      teach={online ? null : { onClick: teach }}
      together
      overlay={online && !end ? <OnlineOverlay table={table} locale={locale} game="drawtogether" intro={t.onlineIntro} /> : undefined}
      below={online ? <OnlineBar table={table} locale={locale} colors={["#C8F53B", "#FFB8C9"]} showTurn={false} /> : undefined}
    >
      <div ref={wrapRef} className={s.wrap} data-pver={pver}>
        <div className={`${s.layout} ${side ? s.sideLayout : ""}`}>
          {side && (
            <div className={s.rail}>
              {undoBtn}
              {redoBtn}
              <button type="button" className={s.tool} aria-label={t.tools.idea} title={t.tools.idea} onClick={idea}>
                <Icon d={P.idea} />
              </button>
              <button type="button" className={`${s.tool} ${s.toolGo}`} aria-label={t.tools.save} onClick={() => void openSave()}>
                <Icon d={P.save} />
              </button>
            </div>
          )}
          <div className={s.main}>
            {!side && (
            <div className={s.bar} style={{ maxWidth: dispW }}>
              {undoBtn}
              {redoBtn}
              {dispW >= 420 ? (
                <button type="button" className={s.pill} onClick={idea}>
                  <Icon d={P.idea} size={20} /> {t.tools.idea}
                </button>
              ) : (
                <button type="button" className={s.ib} aria-label={t.tools.idea} title={t.tools.idea} onClick={idea}>
                  <Icon d={P.idea} />
                </button>
              )}
              <span className={s.grow} />
              <button type="button" className={`${s.pill} ${s.go}`} onClick={() => void openSave()}>
                <Icon d={P.save} size={20} /> {t.tools.save}
              </button>
            </div>
            )}
            {askBanner}
            <div
              ref={stageRef}
              className={`${s.stage} ${picking ? s.picking : ""}`}
              style={{ width: dispW, height: dispH }}
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
              onLostPointerCapture={onLost}
              onContextMenu={(e) => e.preventDefault()}
            >
              <div className={s.zoomer} style={{ width: dispW, height: dispH, transform: `translate(${zoom.x}px, ${zoom.y}px) scale(${zoom.k})` }}>
                <canvas ref={paperRef} aria-hidden="true" />
                {sponsorLogo && (
                  // the sponsor's logo printed faintly in the paper's corner, under the paint (not on saved pictures)
                  // eslint-disable-next-line @next/next/no-img-element -- sponsor picture served by the API
                  <img className={s.paperMark} src={sponsorLogo.src} alt={SPONSOR_LOGO_ALT[locale]} aria-hidden="true" />
                )}
                <canvas ref={viewRef} className={s.view} role="img" aria-label={online && them ? t.paintingWith(them) : t.yourPainting} />
                <canvas ref={guideRef} className={s.guides} aria-hidden="true" />
                <div ref={tagRef} className={s.tag}>
                  <i />
                  {them}
                </div>
              </div>
              {!(sheet && !wide) && zoomCtl}
              {(mirror > 0 || shapeTool !== "free") && (
                <button type="button" className={s.modeTag} onClick={() => setSheet("canvas")}>
                  {[mirror ? `${t.mirror}: ${t.mirrorNames[mirror]}` : "", shapeTool !== "free" ? t.shapeTools[shapeTool] : ""].filter(Boolean).join(" · ")}
                </button>
              )}
              <div ref={loadRef} className={s.loading} />
              {online && lv?.full && <div className={s.note}>{t.full}</div>}
              {online && !playing && table.phase === "live" && view?.status === "waiting" && <div className={s.note}>{t.waiting}</div>}
              {!wide && !side && sheetEl}
            </div>
            {!wide && !side && (
              <>
                <div className={s.dock}>
                  {brushBtn}
                  {dockTool("eraser", P.eraser, t.brushes.eraser)}
                  {dockTool("fill", P.fill, t.brushes.fill)}
                  {moreBtn}
                  {swatchBtn}
                </div>
                <div className={s.quick}>
                  {tool !== "fill" && (
                    <label className={s.qs}>
                      {t.sliders.size}
                      <input className={s.range} type="range" min={1} max={160} value={st.w} style={{ ["--p" as string]: `${((st.w - 1) / 159) * 100}%` }} onChange={(e) => setOpt("w", Number(e.target.value))} />
                      <b>{st.w}</b>
                    </label>
                  )}
                  <label className={s.qs}>
                    {tool === "blend" ? t.sliders.strength : t.sliders.opacity}
                    <input className={s.range} type="range" min={1} max={100} value={st.o} style={{ ["--p" as string]: `${st.o}%` }} onChange={(e) => setOpt("o", Number(e.target.value))} />
                    <b>{st.o}%</b>
                  </label>
                </div>
              </>
            )}
          </div>
          {side && (
            <div className={s.rail}>
              {brushBtn}
              {dockTool("eraser", P.eraser, t.brushes.eraser)}
              {dockTool("fill", P.fill, t.brushes.fill)}
              {moreBtn}
              {swatchBtn}
            </div>
          )}
          {side && sheetEl}
          {wide && (
            <aside className={s.side} aria-label={titles[sideSheet]}>
              <div className={s.seg} role="tablist">
                {(["brush", "colour", "canvas"] as const).map((k) => (
                  <button key={k} type="button" role="tab" aria-selected={sideSheet === k} className={`${sideSheet === k ? s.on : ""} ${(k === "colour" && hint === "colour") || (k === "canvas" && hint === "more") ? s.hint : ""}`} onClick={() => setSheet(k)}>
                    {k === "brush" ? t.tools.brush : k === "colour" ? t.tools.colour : t.sheets.canvas}
                  </button>
                ))}
              </div>
              {sideSheet === "save" && (
                <div className={s.sh}>
                  <h2>{titles.save}</h2>
                  <button type="button" className={s.ib} aria-label={t.sheets.close} onClick={() => setSheet(null)}>
                    <Icon d={P.close} size={20} />
                  </button>
                </div>
              )}
              {body[sideSheet]}
            </aside>
          )}
        </div>
      </div>
    </GameShell>
  );
}

